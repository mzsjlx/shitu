"""Verify Anshun 3D map, 53 on-map food cards, video popover ratio >= 2/3 across 4 viewports,
real playback + strict retained-video audio-stop, 6-creator co-point switcher, on-road distance routing,
road search, video library search, standalone preview-anshun.html, and cross-city isolation."""
import json
import os
import socket
import subprocess
import sys
import time
import urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
output_dir = Path(os.environ.get('SCREENSHOT_DIR', str(root / '../output/research/anshun/screenshots')))
output_dir.mkdir(parents=True, exist_ok=True)
report_path = Path(os.environ.get('REPORT_PATH', str(root / '../output/research/anshun/anshun-browser-qa-20261202.json')))
report_path.parent.mkdir(parents=True, exist_ok=True)

def find_free_preview_port():
    for port in range(8793, 8800):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(('127.0.0.1', port))
                return port
            except OSError:
                continue
    raise RuntimeError('No free port available in 8793..8799 for serve.mjs')

def wait_server(url, timeout=20.0):
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=2) as resp:
                if resp.status == 200:
                    return True
        except Exception:
            time.sleep(0.25)
    raise RuntimeError(f'Preview server did not become ready at {url}')

server_proc = None
base_url = os.environ.get('PREVIEW_URL')
if not base_url:
    port = find_free_preview_port()
    base_url = f'http://127.0.0.1:{port}'
    server_proc = subprocess.Popen(
        ['node', str(root / 'scripts/serve.mjs'), '--port', str(port)],
        cwd=str(root),
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    wait_server(f'{base_url}/preview-anshun.html')

checks = []
def check(name, passed, details=None):
    entry = {'name': name, 'passed': bool(passed)}
    if details is not None:
        entry['details'] = details
    checks.append(entry)
    print(f"[{'PASS' if passed else 'FAIL'}] {name}")

def open_first_visible_popover(target_page, keyword=None):
    target_page.evaluate("""(kw) => {
        const cards = Array.from(document.querySelectorAll('.food-card'));
        const pick = (kw ? cards.find(c => (c.textContent || '').includes(kw) || (c.getAttribute('aria-label') || '').includes(kw)) : null)
            || cards.find(c => {
                const r = c.getBoundingClientRect();
                return r.left >= -10 && r.right <= window.innerWidth + 10 && r.top >= -10 && r.bottom <= window.innerHeight + 10;
            }) || cards[0];
        if (pick) {
            const btn = pick.querySelector('.food-open') || pick;
            btn.click();
        }
    }""", keyword)
    target_page.wait_for_selector('.food-inline-popover:not([hidden])', timeout=10000)
    time.sleep(0.5)

def measure_popover_ratio(target_page):
    return target_page.evaluate('''() => {
        const popover = document.querySelector('.food-inline-popover:not([hidden])');
        const media = popover?.querySelector('.food-popover-media');
        if (!popover || !media) return null;
        const pRect = popover.getBoundingClientRect();
        const mRect = media.getBoundingClientRect();
        const pArea = pRect.width * pRect.height;
        const mArea = mRect.width * mRect.height;
        return {
            popoverWidth: Math.round(pRect.width),
            popoverHeight: Math.round(pRect.height),
            mediaWidth: Math.round(mRect.width),
            mediaHeight: Math.round(mRect.height),
            ratio: pArea > 0 ? mArea / pArea : 0,
            inViewport: pRect.left >= -2 && pRect.top >= -2 &&
                        pRect.right <= window.innerWidth + 2 &&
                        pRect.bottom <= window.innerHeight + 2
        };
    }''')

def launch_browser(pw):
    chrome_exe = Path(r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    try:
        return pw.chromium.launch(headless=True)
    except Exception:
        if chrome_exe.exists():
            return pw.chromium.launch(headless=True, executable_path=str(chrome_exe))
        return pw.chromium.launch(headless=True, channel='chrome')

print(f"=== Starting Anshun Browser Verification against {base_url} ===\n")

page_errors = []
console_errors = []
http_404s = []

def attach_error_listeners(p):
    p.on('pageerror', lambda e: page_errors.append(str(e)))
    p.on('response', lambda r: http_404s.append(f"{r.status} {r.url}") if r.status >= 400 and not r.url.endswith('/favicon.ico') else None)
    p.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' and 'favicon.ico' not in m.text else None)

try:
    with sync_playwright() as pw:
        browser = launch_browser(pw)

        # 1. Desktop 1440x960 in Food Mode
        ctx = browser.new_context(viewport={'width': 1440, 'height': 960}, device_scale_factor=1.0, locale='zh-CN')
        page = ctx.new_page()
        attach_error_listeners(page)

        page.goto(f"{base_url}/?city=anshun&view=food", wait_until='networkidle', timeout=30000)
        page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)

        status_text = page.locator('#status').inner_text()
        title = page.title()
        check('1. Map readiness signal and Anshun title',
              '食途 · 安顺地图' in title and '安顺地图已展开' in status_text,
              {'title': title, 'statusText': status_text})

        page.wait_for_selector('.food-card', timeout=10000)
        card_count = page.locator('.food-card').count()
        check('2. Exact 53 on-map food cards rendered for Anshun',
              card_count == 53, {'cardCount': card_count})

        card_names = page.evaluate("() => Array.from(document.querySelectorAll('.food-card strong')).map(el => el.textContent)")
        check('3. Authentic Anshun Batch 1 & Batch 2 shop names present across districts',
              any('何记裹卷' in n for n in card_names) and
              any('龙老太味全夺夺粉' in n for n in card_names) and
              any('杜记红祥破酥包' in n for n in card_names) and
              any('林记甜品' in n for n in card_names) and
              any('王敏小锅凉粉' in n for n in card_names) and
              any('段记破酥包' in n for n in card_names) and
              any('支记牛肉粉馆' in n for n in card_names) and
              any('程汤圆' in n for n in card_names),
              {'sampleNames': card_names[:10], 'totalCards': len(card_names)})

        open_first_visible_popover(page)
        check('4. Video popover opens on card click', page.locator('.food-inline-popover').is_visible())

        ratio_1440 = measure_popover_ratio(page)
        check('5. Desktop 1440x960 popover media area >= 2/3 and inside viewport',
              bool(ratio_1440 and ratio_1440['ratio'] >= (2.0 / 3.0) and ratio_1440['inViewport']),
              ratio_1440)

        shot_1440 = output_dir / 'anshun-desktop-1440.png'
        page.screenshot(path=str(shot_1440), full_page=False)
        check('6. Desktop 1440x960 screenshot saved',
              shot_1440.exists() and shot_1440.stat().st_size > 10000,
              {'bytes': shot_1440.stat().st_size})

        # 7-8. Two-sample playback advance + strict retained-video audio-stop on shop switch & Escape
        play_btn = page.locator('.food-popover-play')
        if play_btn.is_visible():
            play_btn.click()
            page.wait_for_selector('video.food-popover-video', timeout=8000)
            page.evaluate("() => { window.__asVideo1 = document.querySelector('video.food-popover-video'); }")
            time.sleep(0.4)
            t1 = page.evaluate("() => ({ t: window.__asVideo1.currentTime, paused: window.__asVideo1.paused })")
            time.sleep(1.0)
            t2 = page.evaluate("() => ({ t: window.__asVideo1.currentTime, paused: window.__asVideo1.paused })")
            adv = (t2['t'] - t1['t']) if (t1 and t2) else 0
            check('7. Video mounts and advances across two samples (dt >= 0.3s && !paused)',
                  bool(adv >= 0.3 and not t2['paused']),
                  {'t1': t1, 't2': t2, 'advance': round(adv, 3)})

            # Shop-to-shop switch
            page.evaluate('''() => {
                const cards = Array.from(document.querySelectorAll('.food-card'));
                const openTitle = document.querySelector('.food-inline-popover h3, .food-inline-popover strong')?.textContent || '';
                const other = cards.find(c => {
                    const name = c.querySelector('strong')?.textContent || '';
                    return name && !openTitle.includes(name);
                });
                if (other) (other.querySelector('.food-open') || other).click();
            }''')
            time.sleep(0.5)
            after_shop_switch = page.evaluate('''() => {
                const v = window.__asVideo1;
                return {
                    hasRef: !!v,
                    paused: v ? v.paused : false,
                    hasSrc: v ? (v.hasAttribute('src') && v.getAttribute('src') !== '') : true
                };
            }''')

            if page.locator('.food-popover-play').is_visible():
                page.locator('.food-popover-play').click()
                page.wait_for_selector('video.food-popover-video', timeout=8000)
                page.evaluate("() => { window.__asVideo2 = document.querySelector('video.food-popover-video'); }")
                time.sleep(0.5)
            page.keyboard.press('Escape')
            time.sleep(0.5)
            after_esc = page.evaluate('''() => {
                const v = window.__asVideo2 || window.__asVideo1;
                const p = document.querySelector('.food-inline-popover');
                return {
                    popoverHidden: p ? p.hidden : true,
                    hasRef: !!v,
                    paused: v ? v.paused : false,
                    hasSrc: v ? (v.hasAttribute('src') && v.getAttribute('src') !== '') : true
                };
            }''')
            check('8. Strict retained old video stops and removes src on shop switch AND Escape close',
                  bool(after_shop_switch['hasRef'] and after_shop_switch['paused'] and not after_shop_switch['hasSrc']
                       and after_esc['popoverHidden'] and after_esc['hasRef'] and after_esc['paused'] and not after_esc['hasSrc']),
                  {'afterShopSwitch': after_shop_switch, 'afterEscape': after_esc})
        else:
            check('7. Video play button visible', False)
            check('8. Retained video stop on Escape', False)

        # 9. Six-creator co-point switcher (何记裹卷（小十字分店）)
        multi = page.evaluate('''() => {
            const cards = Array.from(document.querySelectorAll('.food-card'));
            const target = cards.find(c => (c.textContent || '').includes('何记裹卷'));
            if (!target) return { found: false };
            (target.querySelector('.food-open') || target).click();
            const clips = Array.from(document.querySelectorAll('.food-popover-clip'));
            return { found: true, clipCount: clips.length, labels: clips.map(b => b.textContent.trim()) };
        }''')
        if multi['found'] and multi['clipCount'] >= 6:
            page.wait_for_selector('.food-inline-popover:not([hidden])', timeout=5000)
            if page.locator('.food-popover-play').is_visible():
                page.locator('.food-popover-play').click()
            page.wait_for_selector('video.food-popover-video', timeout=8000)
            page.evaluate("() => { window.__asCreator1 = document.querySelector('video.food-popover-video'); }")
            time.sleep(0.4)
            c1_t1 = page.evaluate("() => ({ t: window.__asCreator1.currentTime, paused: window.__asCreator1.paused })")
            time.sleep(0.9)
            c1_t2 = page.evaluate("() => ({ t: window.__asCreator1.currentTime, paused: window.__asCreator1.paused })")

            page.locator('.food-popover-clip').nth(1).click()
            time.sleep(0.4)
            c1_after = page.evaluate('''() => {
                const v = window.__asCreator1;
                return { hasRef: !!v, paused: v ? v.paused : false, hasSrc: v ? (v.hasAttribute('src') && v.getAttribute('src') !== '') : true };
            }''')
            if page.locator('.food-popover-play').is_visible():
                page.locator('.food-popover-play').click()
                page.wait_for_selector('video.food-popover-video', timeout=8000)
            page.evaluate("() => { window.__asCreator2 = document.querySelector('video.food-popover-video'); }")
            time.sleep(0.4)
            c2_t1 = page.evaluate("() => ({ t: window.__asCreator2.currentTime, paused: window.__asCreator2.paused })")
            time.sleep(0.9)
            c2_t2 = page.evaluate("() => ({ t: window.__asCreator2.currentTime, paused: window.__asCreator2.paused })")

            page.keyboard.press('Escape')
            time.sleep(0.4)
            c2_after = page.evaluate('''() => {
                const v = window.__asCreator2;
                return { hasRef: !!v, paused: v ? v.paused : false, hasSrc: v ? (v.hasAttribute('src') && v.getAttribute('src') !== '') : true };
            }''')
            c1_adv = c1_t2['t'] - c1_t1['t']
            c2_adv = c2_t2['t'] - c2_t1['t']
            check('9. Six-creator shop switcher (何记裹卷): creator1 plays & stops on switch, creator2 plays & stops on close',
                  bool(c1_adv >= 0.3 and not c1_t2['paused'] and c1_after['hasRef'] and c1_after['paused'] and not c1_after['hasSrc']
                       and c2_adv >= 0.3 and not c2_t2['paused'] and c2_after['hasRef'] and c2_after['paused'] and not c2_after['hasSrc']),
                  {'clipCount': multi['clipCount'], 'c1Adv': round(c1_adv, 3), 'c1After': c1_after, 'c2Adv': round(c2_adv, 3), 'c2After': c2_after})
        else:
            check('9. Six-creator shop switcher (何记裹卷)', False, multi)

        # 10. Trip planner straight-line <-> on-road distance toggle (3 real Anshun stops)
        added = page.evaluate('''() => {
            const want = ['何记裹卷', '朋来干面馆', '龙老太味全夺夺粉'];
            const cards = Array.from(document.querySelectorAll('.food-card'));
            const picked = [];
            for (const w of want) {
                const c = cards.find(el => (el.textContent || '').includes(w));
                const btn = c?.querySelector('.food-quick-save');
                if (btn) {
                    if (btn.getAttribute('aria-pressed') !== 'true') btn.click();
                    picked.push(w);
                }
            }
            return picked;
        }''')
        time.sleep(0.8)
        direct_caption = page.locator('#trip-dock-caption').inner_text()
        road_btn = page.locator('#trip-distance-modes button[data-route-mode="road"]')
        road_btn.wait_for(state='visible', timeout=5000)
        road_btn.click()
        page.wait_for_function("() => (document.getElementById('trip-dock-caption')?.textContent || '').includes('沿路约')", timeout=15000)
        time.sleep(0.6)
        route_state = page.evaluate('''() => {
            const caption = (document.getElementById('trip-dock-caption')?.textContent || '').trim();
            const badges = Array.from(document.querySelectorAll('.food-distance-badge')).map(el => el.textContent.trim()).filter(Boolean);
            return {
                caption,
                badges,
                roadReady: caption.includes('沿路约') && badges.length >= 2 && badges.every(b => b.includes('沿路约')),
                hasErrorText: caption.includes('暂不可用') || caption.includes('无法连通')
            };
        }''')
        route_shot = output_dir / 'anshun-road-route.png'
        page.screenshot(path=str(route_shot), full_page=False)
        check('10. Trip route straight-line <-> on-road toggle computes real Anshun road legs without disconnection',
              bool(len(added) == 3 and '直线约' in direct_caption and route_state['roadReady'] and not route_state['hasErrorText']),
              {'added': added, 'directCaption': direct_caption, **route_state})

        # 11. Video library creator tabs & search (including out-of-bounds & unlocated items)
        page.click('#food-pick-open')
        page.wait_for_selector('#food-pick-dialog[open]', timeout=5000)
        page.click('#video-library-open')
        page.wait_for_selector('#video-library-dialog[open]', timeout=5000)
        page.wait_for_selector('#video-library-grid .video-clip-card', timeout=10000)
        tab_count = page.locator('#video-library-sources .video-source-tab').count()
        page.locator('#video-library-sources .video-source-tab', has_text='你的大馋猪').click()
        time.sleep(0.3)
        page.fill('#video-library-search', '平坝')
        time.sleep(0.4)
        pingba = page.evaluate("() => Array.from(document.querySelectorAll('#video-library-grid .video-clip-card strong')).map(e => e.textContent.trim())")
        check('11. Video library shows all 14 creators and search filters "平坝" (out-of-bounds retained honestly)',
              bool(tab_count >= 14 and any('平坝红艳' in x for x in pingba)),
              {'tabCount': tab_count, 'results': pingba})
        page.click('#video-library-close')
        page.evaluate("() => { const d = document.getElementById('food-pick-dialog'); if (d && d.open) d.close(); }")
        time.sleep(0.3)

        # 12. Multi-city switcher isolation (anshun -> chongqing -> guangzhou -> anshun)
        page.select_option('.city-chip select', 'chongqing')
        page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready && window.foodCityMap.city.name === '重庆'", timeout=30000)
        page.wait_for_selector('.food-card', timeout=15000)
        cq_state = page.evaluate("() => ({ name: window.foodCityMap.city.name, cards: document.querySelectorAll('.food-card').length, wants: document.getElementById('wants-count')?.textContent || '0' })")
        page.select_option('.city-chip select', 'guangzhou')
        page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready && window.foodCityMap.city.name === '广州'", timeout=30000)
        page.wait_for_selector('.food-card', timeout=15000)
        gz_state = page.evaluate("() => ({ name: window.foodCityMap.city.name, cards: document.querySelectorAll('.food-card').length, wants: document.getElementById('wants-count')?.textContent || '0' })")
        page.select_option('.city-chip select', 'anshun')
        page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready && window.foodCityMap.city.name === '安顺'", timeout=30000)
        page.wait_for_selector('.food-card', timeout=15000)
        as_state = page.evaluate("() => ({ name: window.foodCityMap.city.name, cards: document.querySelectorAll('.food-card').length })")
        check('12. Multi-city switching preserves Chongqing, Guangzhou & Anshun isolation with 0 wants leak',
              cq_state['name'] == '重庆' and cq_state['cards'] >= 70 and cq_state['wants'] == '0'
              and gz_state['name'] == '广州' and gz_state['cards'] == 60 and gz_state['wants'] == '0'
              and as_state['name'] == '安顺' and as_state['cards'] == 53,
              {'cq': cq_state, 'gz': gz_state, 'as': as_state})
        ctx.close()

        # 13. Road search in base street mode (?city=anshun)
        ctx_st = browser.new_context(viewport={'width': 1440, 'height': 960}, locale='zh-CN')
        p_st = ctx_st.new_page()
        p_st.on('pageerror', lambda e: page_errors.append(str(e)))
        p_st.goto(f"{base_url}/?city=anshun", wait_until='networkidle', timeout=30000)
        p_st.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
        p_st.fill('#search-input', '顾府')
        p_st.wait_for_selector('#search-results button', timeout=5000)
        road_hits = p_st.evaluate("() => Array.from(document.querySelectorAll('#search-results button span')).map(e => e.textContent.trim()).filter(Boolean)")
        check('13. Street mode road search returns genuine Anshun roads matching "顾府"',
              bool(len(road_hits) > 0 and any('顾府' in r for r in road_hits)),
              {'results': road_hits[:5]})
        ctx_st.close()

        # 14. Standalone preview-anshun.html + videos-anshun.html + places-anshun.html entries
        ctx_sa = browser.new_context(viewport={'width': 1440, 'height': 960}, locale='zh-CN')
        p_sa = ctx_sa.new_page()
        p_sa.on('pageerror', lambda e: page_errors.append(str(e)))
        p_sa.goto(f"{base_url}/preview-anshun.html", wait_until='networkidle', timeout=30000)
        p_sa.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
        sa_city = p_sa.evaluate("() => window.foodCityMap.city.name")
        shot_sa = output_dir / 'anshun-standalone-preview.png'
        p_sa.screenshot(path=str(shot_sa), full_page=False)
        p_sa.goto(f"{base_url}/preview-anshun.html?view=food", wait_until='networkidle', timeout=30000)
        p_sa.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
        p_sa.wait_for_selector('.food-card', timeout=10000)
        sa_cards = p_sa.locator('.food-card').count()
        p_sa.goto(f"{base_url}/videos-anshun.html", wait_until='networkidle', timeout=20000)
        videos_text = p_sa.evaluate("() => document.body.innerText || ''")
        p_sa.goto(f"{base_url}/places-anshun.html", wait_until='networkidle', timeout=20000)
        places_text = p_sa.evaluate("() => document.body.innerText || ''")
        check('14. Standalone preview-anshun.html, videos-anshun.html & places-anshun.html render Anshun content',
              sa_city == '安顺' and sa_cards == 53 and shot_sa.exists()
              and '安顺' in videos_text and '盗月社食遇记' in videos_text and '大伟很忙' in videos_text and '重庆' not in videos_text[:200]
              and '安顺' in places_text and '何记裹卷' in places_text and '林记甜品' in places_text,
              {'city': sa_city, 'cardCount': sa_cards, 'videosLen': len(videos_text), 'placesLen': len(places_text)})
        ctx_sa.close()

        # 15-17. Responsive viewports: 390x844, 320x680, 736x414
        viewports = [
            ('15. Mobile 390x844', 390, 844, 2.0, True, 'anshun-mobile-390.png'),
            ('16. Small 320x680', 320, 680, 1.0, True, 'anshun-small-320.png'),
            ('17. Landscape 736x414', 736, 414, 1.0, True, 'anshun-landscape-736.png'),
        ]
        for label, vw, vh, dpr, is_mob, fname in viewports:
            c_vp = browser.new_context(
                viewport={'width': vw, 'height': vh},
                device_scale_factor=dpr,
                is_mobile=is_mob,
                has_touch=is_mob,
                locale='zh-CN'
            )
            p_vp = c_vp.new_page()
            p_vp.on('pageerror', lambda e: page_errors.append(str(e)))
            p_vp.goto(f"{base_url}/?city=anshun&view=food", wait_until='networkidle', timeout=30000)
            p_vp.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
            p_vp.wait_for_selector('.food-card', timeout=10000)
            open_first_visible_popover(p_vp)
            r_vp = measure_popover_ratio(p_vp)
            shot = output_dir / fname
            p_vp.screenshot(path=str(shot), full_page=False)
            check(f'{label} popover media area >= 2/3, inside viewport & screenshot saved',
                  bool(r_vp and r_vp['ratio'] >= (2.0 / 3.0) and r_vp['inViewport'] and shot.exists() and shot.stat().st_size > 8000),
                  {**(r_vp or {}), 'bytes': shot.stat().st_size if shot.exists() else 0})
            c_vp.close()

        # 18. Zero runtime/console/HTTP errors (excluding favicon.ico)
        check('18. Zero uncaught page errors, zero console errors, and zero HTTP 4xx/5xx asset errors',
              len(page_errors) == 0 and len(console_errors) == 0 and len(http_404s) == 0,
              {'pageErrors': page_errors, 'consoleErrors': console_errors, 'httpErrors': http_404s})

        browser.close()
finally:
    if server_proc is not None:
        server_proc.terminate()
        try:
            server_proc.wait(timeout=5)
        except Exception:
            server_proc.kill()

summary = {
    'baseUrl': base_url,
    'passed': sum(1 for c in checks if c['passed']),
    'total': len(checks),
    'checks': checks,
}
report_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f"\nSummary: {summary['passed']}/{summary['total']} checks passed. Report: {report_path}")
if summary['passed'] != summary['total']:
    sys.exit(1)
