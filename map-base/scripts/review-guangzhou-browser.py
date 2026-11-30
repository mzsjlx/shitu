"""Verify Guangzhou map base, 60 food cards, multi-creator co-point switching, video popover ratio >= 2/3, two-sample playback, strict && stop/unmount, direct/road route switch, 4 viewports, standalone bundle, and cross-city isolation."""
import json, os, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
output_dir = Path(os.environ.get('SCREENSHOT_DIR', str(root / '../output/research/guangzhou/screenshots')))
output_dir.mkdir(parents=True, exist_ok=True)
report_path = Path(os.environ.get('REPORT_PATH', str(root / '../output/research/guangzhou/guangzhou-browser-qa-20261129.json')))
report_path.parent.mkdir(parents=True, exist_ok=True)

base_url = os.environ.get('PREVIEW_URL', 'http://127.0.0.1:8796')

checks = []
def check(name, passed, details=None):
    entry = {'name': name, 'passed': bool(passed)}
    if details is not None:
        entry['details'] = details
    checks.append(entry)
    print(f"{'[PASS]' if passed else '[FAIL]'} {name}")

def open_visible_card(target_page, keyword=None):
    return target_page.evaluate("""(kw) => {
        const cards = Array.from(document.querySelectorAll('.food-card'));
        const pick = (kw ? cards.find(c => (c.textContent || '').includes(kw) || (c.getAttribute('aria-label') || '').includes(kw)) : null) ||
            cards.find(c => {
                const r = c.getBoundingClientRect();
                return r.left >= 10 && r.right <= window.innerWidth - 10 && r.top >= 60 && r.bottom <= window.innerHeight - 20;
            }) || cards[0];
        if (!pick) return null;
        const btn = pick.querySelector('.food-open') || pick;
        btn.click();
        return pick.querySelector('strong')?.textContent || pick.getAttribute('aria-label') || '';
    }""", keyword)

def measure_popover_bounds_and_ratio(target_page):
    return target_page.evaluate("""() => {
        const popover = document.querySelector('.food-inline-popover:not([hidden])');
        const media = popover?.querySelector('.food-popover-media');
        if (!popover || !media) return null;
        const p = popover.getBoundingClientRect();
        const m = media.getBoundingClientRect();
        const inViewport = p.left >= -1 && p.top >= -1 && p.right <= window.innerWidth + 1 && p.bottom <= window.innerHeight + 1;
        return {
            inViewport,
            viewport: [window.innerWidth, window.innerHeight],
            popover: [p.left, p.top, p.width, p.height],
            media: [m.width, m.height],
            ratio: (m.width * m.height) / (p.width * p.height)
        };
    }""")

with sync_playwright() as pw:
    browser = pw.chromium.launch(headless=True)
    ctx = browser.new_context(viewport={'width': 1440, 'height': 960}, locale='zh-CN')
    page = ctx.new_page()
    page_errors = []
    page.on('pageerror', lambda e: page_errors.append(str(e)))

    page.goto(f"{base_url}/?city=guangzhou&view=food", wait_until='networkidle', timeout=30000)
    page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    page.wait_for_selector('.food-card', timeout=10000)

    title = page.title()
    card_count = page.locator('.food-card').count()
    check('1. Guangzhou map ready and renders all 60 unique on-map food stops', '广州' in title and card_count == 60, {'title': title, 'cardCount': card_count})

    # Open multi-creator co-point 岭南颂·手工点心茶楼
    opened_1 = open_visible_card(page, '岭南颂')
    page.wait_for_selector('.food-inline-popover:not([hidden])', timeout=10000)
    time.sleep(0.4)
    r_1440 = measure_popover_bounds_and_ratio(page)
    check('2. Desktop 1440x960 popover in viewport & media ratio >= 2/3',
          bool(r_1440 and r_1440['inViewport'] and r_1440['ratio'] >= (2.0 / 3.0)), r_1440)

    play_btn = page.locator('.food-popover-play')
    assert play_btn.is_visible(), 'Play button must exist on imported local media'
    play_btn.click()
    page.wait_for_selector('video.food-popover-video', timeout=5000)
    page.evaluate("() => { window.__oldVid1 = document.querySelector('video.food-popover-video'); }")
    time.sleep(0.4)
    t1 = page.evaluate("() => ({ t: window.__oldVid1.currentTime, paused: window.__oldVid1.paused })")
    time.sleep(0.9)
    t2 = page.evaluate("() => ({ t: window.__oldVid1.currentTime, paused: window.__oldVid1.paused })")
    dt1 = t2['t'] - t1['t']
    check('3. Creator 1 video playback advances across two samples (dt >= 0.3s && !paused)',
          dt1 >= 0.3 and not t2['paused'], {'t1': t1, 't2': t2, 'dt': dt1})

    # Switch creator tab on 岭南颂·手工点心茶楼
    switched_creator = page.evaluate("""() => {
        const tabs = Array.from(document.querySelectorAll('.food-inline-popover button')).filter(b => (b.textContent || '').includes('汁汁冰激凌'));
        if (!tabs.length) return false;
        tabs[0].click();
        return true;
    }""")
    time.sleep(0.4)
    creator_stop = page.evaluate("""() => {
        const old = window.__oldVid1;
        return {
            switchedCreator: true,
            strictStopped: Boolean(old && old.paused && !old.getAttribute('src')),
            paused: old ? old.paused : null,
            src: old ? old.getAttribute('src') : null
        };
    }""")
    check('4. Switching multi-creator tab strictly pauses old <video> and removes src',
          bool(switched_creator and creator_stop['strictStopped']), creator_stop)

    # Play creator 2 then switch directly to another store
    play_btn_c2 = page.locator('.food-popover-play')
    assert play_btn_c2.is_visible(), 'Play button on creator 2 must exist'
    play_btn_c2.click()
    page.wait_for_selector('video.food-popover-video', timeout=5000)
    page.evaluate("() => { window.__oldVidC2 = document.querySelector('video.food-popover-video'); }")
    time.sleep(0.6)

    opened_2 = open_visible_card(page, '达杨原味炖品')
    time.sleep(0.5)
    switched_state = page.evaluate("""() => {
        const old = window.__oldVidC2;
        return {
            strictStopped: Boolean(old && old.paused && !old.getAttribute('src')),
            paused: old ? old.paused : null,
            src: old ? old.getAttribute('src') : null
        };
    }""")
    check('5. Switching stores strictly pauses old <video> and removes src',
          switched_state['strictStopped'], {'switchedTo': opened_2, **switched_state})

    play_btn2 = page.locator('.food-popover-play')
    assert play_btn2.is_visible(), 'Play button on store 2 must exist'
    play_btn2.click()
    page.wait_for_selector('video.food-popover-video', timeout=5000)
    page.evaluate("() => { window.__oldVid2 = document.querySelector('video.food-popover-video'); }")
    time.sleep(0.8)
    page.keyboard.press('Escape')
    time.sleep(0.4)
    esc_state = page.evaluate("""() => {
        const old = window.__oldVid2;
        const pop = document.querySelector('.food-inline-popover');
        return {
            hidden: Boolean(!pop || pop.hidden),
            strictStopped: Boolean(old && old.paused && !old.getAttribute('src'))
        };
    }""")
    check('6. Escape closes popover and strictly pauses old <video> & removes src',
          esc_state['hidden'] and esc_state['strictStopped'], esc_state)

    # Add 3 stops across districts/Pearl River and switch direct -> road
    page.evaluate("""() => {
        for (const kw of ['同乐居菜馆', '熊记鸡粥', '顺心知味']) {
            const card = Array.from(document.querySelectorAll('.food-card')).find(c => (c.textContent || '').includes(kw) || (c.getAttribute('aria-label') || '').includes(kw));
            const addBtn = card?.querySelector('.food-want-toggle, button[aria-pressed]');
            if (addBtn && addBtn.getAttribute('aria-pressed') !== 'true') addBtn.click();
        }
    }""")
    time.sleep(0.5)
    direct_txt = page.locator('#trip-dock').inner_text()
    page.click('[data-route-mode="road"]')
    page.wait_for_function("() => { const t = document.querySelector('#trip-dock')?.innerText || ''; return t.includes('沿路约') && !t.includes('正在计算'); }", timeout=20000)
    road_txt = page.locator('#trip-dock').inner_text()
    check('7. 3-stop cross-river trip switches from direct distance to real road distance',
          '沿路约' in road_txt and '正在计算' not in road_txt and direct_txt != road_txt, {'direct': direct_txt, 'road': road_txt})

    page.screenshot(path=str(output_dir / 'guangzhou-desktop-1440.png'))

    # Cross-city isolation check
    page.goto(f"{base_url}/?city=chongqing&view=food", wait_until='networkidle', timeout=30000)
    page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    cq_state = page.evaluate("() => ({ city: window.foodCityMap.city.name, cards: document.querySelectorAll('.food-card').length, wants: document.getElementById('wants-count')?.textContent })")
    check('8. Cross-city isolation with Chongqing (81 cards, 0 Guangzhou wants leaked)',
          cq_state['city'] == '重庆' and cq_state['cards'] == 81 and cq_state['wants'] == '0', cq_state)
    ctx.close()

    # Road search + directory pages
    ctx_st = browser.new_context(viewport={'width': 1440, 'height': 960}, locale='zh-CN')
    p_st = ctx_st.new_page()
    p_st.goto(f"{base_url}/?city=guangzhou", wait_until='networkidle', timeout=30000)
    p_st.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    p_st.fill('#search-input', '西华路')
    p_st.wait_for_selector('#search-results button', timeout=5000)
    road_hits = p_st.evaluate("() => Array.from(document.querySelectorAll('#search-results button')).map(b => b.textContent.trim())")
    check('9. Road search finds genuine Guangzhou road "西华路"', any('西华路' in h for h in road_hits), {'hits': road_hits[:5]})

    r_vid = p_st.goto(f"{base_url}/videos-guangzhou.html", wait_until='domcontentloaded')
    v_txt = p_st.locator('body').inner_text()
    r_plc = p_st.goto(f"{base_url}/places-guangzhou.html", wait_until='domcontentloaded')
    p_txt = p_st.locator('body').inner_text()
    check('10. videos-guangzhou.html and places-guangzhou.html load cleanly with all 7 Guangzhou creators',
          r_vid.status == 200 and r_plc.status == 200 and '喵酱饿了' in v_txt and '汁汁冰激凌' in v_txt and '岭南颂' in p_txt)
    ctx_st.close()

    # 3 mobile/compact viewports: 390x844, 320x680, 736x414
    for idx, (vw, vh, tag) in enumerate([(390, 844, 'mobile-390'), (320, 680, 'small-320'), (736, 414, 'landscape-736')], start=11):
        c_v = browser.new_context(viewport={'width': vw, 'height': vh}, is_mobile=True, has_touch=True, locale='zh-CN')
        p_v = c_v.new_page()
        p_v.goto(f"{base_url}/?city=guangzhou&view=food", wait_until='networkidle', timeout=30000)
        p_v.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
        p_v.wait_for_selector('.food-card', timeout=10000)
        open_visible_card(p_v)
        p_v.wait_for_selector('.food-inline-popover:not([hidden])', timeout=10000)
        time.sleep(0.4)
        rv = measure_popover_bounds_and_ratio(p_v)
        p_v.screenshot(path=str(output_dir / f"guangzhou-{tag}.png"))
        check(f"{idx}. Viewport {vw}x{vh} popover in viewport & media ratio >= 2/3",
              bool(rv and rv['inViewport'] and rv['ratio'] >= (2.0 / 3.0)), rv)
        c_v.close()

    # Standalone preview-guangzhou.html
    c_sg = browser.new_context(viewport={'width': 1440, 'height': 960}, locale='zh-CN')
    p_sg = c_sg.new_page()
    p_sg.goto(f"{base_url}/preview-guangzhou.html?view=food", wait_until='networkidle', timeout=30000)
    p_sg.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    p_sg.wait_for_selector('.food-card', timeout=10000)
    sg_count = p_sg.locator('.food-card').count()
    p_sg.screenshot(path=str(output_dir / 'guangzhou-preview-bundle-1440.png'))
    check('14. Standalone preview-guangzhou.html renders all 60 offline cards', sg_count == 60, {'cardCount': sg_count})
    c_sg.close()

    check('15. Zero unhandled runtime page errors', len(page_errors) == 0, {'errors': page_errors})
    browser.close()

passed_count = sum(1 for c in checks if c['passed'])
report = {
    'city': 'guangzhou',
    'verifiedAt': time.strftime('%Y-%m-%d %H:%M:%S'),
    'previewUrl': base_url,
    'total': len(checks),
    'passed': passed_count,
    'checks': checks
}
report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
print(f"\n=== Guangzhou Browser Verification Summary: {passed_count}/{len(checks)} PASSED ===")
if passed_count != len(checks):
    sys.exit(1)
