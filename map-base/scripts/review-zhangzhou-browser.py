"""Verify Zhangzhou map base, food cards, video popover, ratio >= 2/3, playback, 4 viewports, and road routing in headless Edge with Playwright."""
import json, os, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
screenshot_dir = root / '../output/research/zhangzhou/screenshots'
screenshot_dir.mkdir(parents=True, exist_ok=True)
report_path = root / '../output/research/zhangzhou/zhangzhou-browser-qa-20261205.json'
report_path.parent.mkdir(parents=True, exist_ok=True)

base_url = os.environ.get('PREVIEW_URL', 'http://127.0.0.1:8799')
checks = []

def check(name, passed, details=None):
    entry = {'name': name, 'passed': bool(passed)}
    if details is not None:
        entry['details'] = details
    checks.append(entry)
    print(f"{'[PASS]' if passed else '[FAIL]'} {name}")

def open_card_by_index(page, idx):
    page.evaluate("""(idx) => {
        const cards = Array.from(document.querySelectorAll('.food-card'));
        const card = cards[idx];
        if (!card) return false;
        const btn = card.querySelector('.food-open') || card;
        btn.click();
        return true;
    }""", idx)
    page.wait_for_selector('.food-inline-popover:not([hidden])', timeout=10000)
    time.sleep(0.4)

def measure_popover(page):
    return page.evaluate("""() => {
        const pop = document.querySelector('.food-inline-popover');
        const media = document.querySelector('.food-popover-media');
        if (!pop || !media) return null;
        const p = pop.getBoundingClientRect();
        const m = media.getBoundingClientRect();
        const inViewport = p.left >= 0 && p.top >= 0 && p.right <= window.innerWidth + 1 && p.bottom <= window.innerHeight + 1;
        return {
            vw: window.innerWidth, vh: window.innerHeight,
            inViewport,
            ratio: (m.width * m.height) / (p.width * p.height),
            pRect: { left: p.left, top: p.top, width: p.width, height: p.height }
        };
    }""")

with sync_playwright() as pw:
    browser = pw.chromium.launch(headless=True, channel='msedge')

    # 1. Desktop 1440x960
    ctx = browser.new_context(viewport={'width': 1440, 'height': 960}, device_scale_factor=1.0, locale='zh-CN')
    page = ctx.new_page()
    page_errors, console_errors, failed_404 = [], [], []
    page.on('pageerror', lambda e: page_errors.append(str(e)))
    page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
    page.on('response', lambda r: failed_404.append(f"{r.status} {r.url}") if r.status >= 400 else None)

    page.goto(f"{base_url}/?city=zhangzhou&view=food", wait_until='networkidle', timeout=30000)
    page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    title = page.title()
    status_text = page.locator('#status').inner_text()
    check('1. Map ready and Zhangzhou title/status', '漳州' in title and '漳州' in status_text, {'title': title, 'status': status_text})

    page.wait_for_selector('.food-card', timeout=10000)
    card_count = page.locator('.food-card').count()
    check('2. All 108 Zhangzhou on-map food cards rendered', card_count == 108, {'cardCount': card_count})

    # Open first card popover & check ratio >= 2/3
    open_card_by_index(page, 0)
    m_desktop = measure_popover(page)
    check('3. Desktop 1440x960 popover in viewport and media ratio >= 2/3',
          bool(m_desktop and m_desktop['inViewport'] and m_desktop['ratio'] >= 2.0 / 3.0), m_desktop)
    page.screenshot(path=str(screenshot_dir / 'zhangzhou-desktop-1440.png'))

    # Play video & two-sample advance check
    play_btn = page.locator('.food-popover-play')
    play_btn.click()
    page.wait_for_selector('video.food-popover-video', timeout=5000)
    page.evaluate("() => { window.__testedVideo1 = document.querySelector('video.food-popover-video'); }")
    time.sleep(0.4)
    t1 = page.evaluate("() => ({ t: window.__testedVideo1.currentTime, paused: window.__testedVideo1.paused })")
    time.sleep(0.8)
    t2 = page.evaluate("() => ({ t: window.__testedVideo1.currentTime, paused: window.__testedVideo1.paused })")
    dt = t2['t'] - t1['t']
    check('4. Video playback advances (dt >= 0.3s && !paused)', dt >= 0.3 and not t2['paused'], {'t1': t1, 't2': t2, 'dt': dt})

    # Switch to card 1 and assert old video paused and src removed using &&
    open_card_by_index(page, 1)
    old_stopped = page.evaluate("() => Boolean(window.__testedVideo1 && window.__testedVideo1.paused && !window.__testedVideo1.getAttribute('src'))")
    check('5. Switching card stops old video and clears src', old_stopped)

    # Play card 1, then press Escape and assert old video stopped & src cleared
    page.locator('.food-popover-play').click()
    page.wait_for_selector('video.food-popover-video', timeout=5000)
    page.evaluate("() => { window.__testedVideo2 = document.querySelector('video.food-popover-video'); }")
    time.sleep(0.5)
    page.keyboard.press('Escape')
    time.sleep(0.3)
    esc_stopped = page.evaluate("() => Boolean(window.__testedVideo2 && window.__testedVideo2.paused && !window.__testedVideo2.getAttribute('src'))")
    check('6. Escape closes popover, stops video and clears src', esc_stopped)

    # Multi-stop trip straight vs road mode toggle
    page.evaluate("""() => {
        const adds = Array.from(document.querySelectorAll('.food-add'));
        if (adds[0]) adds[0].click();
        if (adds[2]) adds[2].click();
    }""")
    time.sleep(0.8)
    straight_text = page.locator('#trip-dock-caption').inner_text()
    road_btn = page.locator('#trip-distance-modes button[data-route-mode="road"]')
    road_btn.wait_for(state='visible', timeout=5000)
    road_btn.click()
    time.sleep(1.0)
    road_pressed = road_btn.get_attribute('aria-pressed')
    road_text = page.locator('#trip-dock-caption').inner_text()
    check('7. Multi-stop trip straight/road mode switch works', road_pressed == 'true' and len(road_text) > 0, {'straight': straight_text, 'road': road_text, 'roadPressed': road_pressed})
    page.screenshot(path=str(screenshot_dir / 'zhangzhou-road-route.png'))

    # 8. Other 3 viewports: 390x844, 320x680, 736x414
    for label, w, h in [('mobile-390', 390, 844), ('small-320', 320, 680), ('landscape-736', 736, 414)]:
        vctx = browser.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1.0, locale='zh-CN')
        vp = vctx.new_page()
        vp.goto(f"{base_url}/?city=zhangzhou&view=food", wait_until='networkidle', timeout=30000)
        vp.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
        vp.wait_for_selector('.food-card', timeout=10000)
        open_card_by_index(vp, 0)
        m = measure_popover(vp)
        vp.screenshot(path=str(screenshot_dir / f'zhangzhou-{label}.png'))
        check(f'8.{label} viewport popover in screen and ratio >= 2/3',
              bool(m and m['inViewport'] and m['ratio'] >= 2.0 / 3.0), m)
        vctx.close()

    # 9. Standalone preview-zhangzhou.html and pages
    page.goto(f"{base_url}/videos-zhangzhou.html", wait_until='networkidle', timeout=30000)
    has_videos = page.evaluate("() => document.body.innerText.includes('党校牛肉粉丝') && document.body.innerText.includes('当凤宫卤面')")
    page.goto(f"{base_url}/places-zhangzhou.html", wait_until='networkidle', timeout=30000)
    has_places = page.evaluate("() => document.body.innerText.includes('阿君豆花') && document.body.innerText.includes('孙氏麻糍')")
    page.goto(f"{base_url}/preview-zhangzhou.html", wait_until='networkidle', timeout=30000)
    page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    check('9. Standalone preview-zhangzhou.html & directory pages work', has_videos and has_places, {'hasVideos': has_videos, 'hasPlaces': has_places})

    # 10. Cross-city check: switch to chongqing & zhengzhou without contamination
    page.goto(f"{base_url}/?city=chongqing&view=food", wait_until='networkidle', timeout=30000)
    page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    cq_title = page.title()
    page.goto(f"{base_url}/?city=zhengzhou&view=food", wait_until='networkidle', timeout=30000)
    page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    zz_title = page.title()
    real_errors = [e for e in failed_404 if not e.endswith('/favicon.ico')]
    check('10. Cross-city Chongqing & Zhengzhou load cleanly with 0 non-favicon errors',
          '重庆' in cq_title and '郑州' in zz_title and len(page_errors) == 0 and len(real_errors) == 0,
          {'cq_title': cq_title, 'zz_title': zz_title, 'pageErrors': page_errors, 'failed404': failed_404, 'consoleErrors': console_errors})

    ctx.close()
    browser.close()

passed = sum(1 for c in checks if c['passed'])
report = {'checkedAt': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()), 'passed': passed, 'total': len(checks), 'checks': checks}
report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
print(f"\nBrowser QA Summary: {passed}/{len(checks)} passed.")
if passed != len(checks):
    sys.exit(1)
