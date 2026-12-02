"""Verify Kunming 3D map, 84 on-map food cards, video popover ratio >= 2/3 across 4 viewports,
real playback + strict retained-video audio-stop, multi-creator switcher, on-road distance routing,
road search, video library search, standalone preview-kunming.html, and cross-city isolation."""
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
output_dir = root / '../output/research/kunming/screenshots'
output_dir.mkdir(parents=True, exist_ok=True)
report_path = root / '../output/research/kunming/kunming-browser-qa-20261130.json'
report_path.parent.mkdir(parents=True, exist_ok=True)

def find_free_preview_port():
    # Reserve 8791 for sibling workspace; use 8792..8799 for Kunming
    for port in range(8792, 8800):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(('127.0.0.1', port))
                return port
            except OSError:
                continue
    raise RuntimeError('No free port available in 8792..8799 for serve.mjs')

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
    wait_server(f'{base_url}/preview-kunming.html')

checks = []
def check(name, passed, details=None):
    entry = {'name': name, 'passed': bool(passed)}
    if details is not None:
        entry['details'] = details
    checks.append(entry)
    print(f"[{'PASS' if passed else 'FAIL'}] {name}")

def open_first_visible_popover(target_page):
    target_page.evaluate("""() => {
        const visibleCard = Array.from(document.querySelectorAll('.food-card')).find(c => {
            const r = c.getBoundingClientRect();
            return r.left >= -10 && r.right <= window.innerWidth + 10 && r.top >= -10 && r.bottom <= window.innerHeight + 10;
        }) || document.querySelector('.food-card');
        if (visibleCard) {
            const btn = visibleCard.querySelector('.food-open') || visibleCard;
            btn.click();
        }
    }""")
    target_page.wait_for_selector('.food-inline-popover:not([hidden])', timeout=10000)
    time.sleep(0.5)

def measure_popover_ratio(target_page):
    return target_page.evaluate('''() => {
        const popover = document.querySelector('.food-inline-popover');
        const media = document.querySelector('.food-popover-media');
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

print(f"=== Starting Kunming Browser Verification against {base_url} ===\n")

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

        page.goto(f"{base_url}/?city=kunming&view=food", wait_until='networkidle', timeout=30000)
        page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)

        status_text = page.locator('#status').inner_text()
        title = page.title()
        check('1. Map readiness signal and Kunming title',
              '食途 · 昆明地图' in title and '昆明地图已展开' in status_text,
              {'title': title, 'statusText': status_text})

        page.wait_for_selector('.food-card', timeout=10000)
        card_count = page.locator('.food-card').count()
        check('2. Exact 84 on-map food cards rendered for Kunming',
              card_count == 84, {'cardCount': card_count})

        card_names = page.evaluate("() => Array.from(document.querySelectorAll('.food-card strong')).map(el => el.textContent)")
        check('3. Authentic Kunming shop & street names present across districts (Batch 1 + Batch 2)',
              any('花满楼' in n for n in card_names) and
              any('云平风味园' in n for n in card_names) and
              any('双桥夜市' in n for n in card_names) and
              any('篆新农贸市场' in n for n in card_names) and
              any('桂春小吃' in n for n in card_names) and
              any('太小食堂' in n for n in card_names) and
              any('五里多农贸市场' in n for n in card_names) and
              any('月牙潭公园拽豆腐' in n for n in card_names),
              {'sampleNames': card_names[:10]})

        open_first_visible_popover(page)
        check('4. Video popover opens on card click', page.locator('.food-inline-popover').is_visible())

        ratio_1440 = measure_popover_ratio(page)
        check('5. Desktop 1440x960 popover media area >= 2/3 and inside viewport',
              bool(ratio_1440 and ratio_1440['ratio'] >= (2.0 / 3.0) and ratio_1440['inViewport']),
              ratio_1440)

        shot_1440 = output_dir / 'kunming-desktop-1440.png'
        page.screenshot(path=str(shot_1440), full_page=False)
        check('6. Desktop 1440x960 screenshot saved',
              shot_1440.exists() and shot_1440.stat().st_size > 10000,
              {'bytes': shot_1440.stat().st_size})

        # Two-sample playback advance + strict retained-video shop switch & Escape audio-stop
        play_btn = page.locator('.food-popover-play')
        if play_btn.is_visible():
            play_btn.click()
            page.wait_for_selector('video.food-popover-video', timeout=8000)
            page.evaluate("() => { window.__kmVideo1 = document.querySelector('video.food-popover-video'); }")
            time.sleep(0.4)
            t1 = page.evaluate("() => ({ t: window.__kmVideo1.currentTime, paused: window.__kmVideo1.paused })")
            time.sleep(1.0)
            t2 = page.evaluate("() => ({ t: window.__kmVideo1.currentTime, paused: window.__kmVideo1.paused })")
            adv = (t2['t'] - t1['t']) if (t1 and t2) else 0
            check('7. Video mounts and advances across two samples (dt >= 0.3s && !paused)',
                  bool(adv >= 0.3 and not t2['paused']),
                  {'t1': t1, 't2': t2, 'advance': round(adv, 3)})

            # Shop-to-shop switch: open a different card and assert old video stopped & src cleared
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
                const v = window.__kmVideo1;
                return {
                    hasRef: !!v,
                    paused: v ? v.paused : false,
                    hasSrc: v ? (v.hasAttribute('src') && v.getAttribute('src') !== '') : true
                };
            }''')
            if page.locator('.food-popover-play').is_visible():
                page.locator('.food-popover-play').click()
                page.wait_for_selector('video.food-popover-video', timeout=8000)
                page.evaluate("() => { window.__kmVideo2 = document.querySelector('video.food-popover-video'); }")
                time.sleep(0.5)
            page.keyboard.press('Escape')
            time.sleep(0.5)
            after_esc = page.evaluate('''() => {
                const v = window.__kmVideo2 || window.__kmVideo1;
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

        # 9. Multi-creator switcher (双桥夜市: 给小刘留一口 + 小兰的云南旅行日记)
        multi = page.evaluate('''() => {
            const cards = Array.from(document.querySelectorAll('.food-card'));
            const target = cards.find(c => (c.textContent || '').includes('双桥夜市'));
            if (!target) return { found: false };
            (target.querySelector('.food-open') || target).click();
            const clips = Array.from(document.querySelectorAll('.food-popover-clip'));
            return { found: true, clipCount: clips.length, labels: clips.map(b => b.textContent.trim()) };
        }''')
        if multi['found'] and multi['clipCount'] >= 2:
            page.wait_for_selector('.food-inline-popover:not([hidden])', timeout=5000)
            if page.locator('.food-popover-play').is_visible():
                page.locator('.food-popover-play').click()
            page.wait_for_selector('video.food-popover-video', timeout=8000)
            page.evaluate("() => { window.__kmCreator1 = document.querySelector('video.food-popover-video'); }")
            time.sleep(0.4)
            c1_t1 = page.evaluate("() => ({ t: window.__kmCreator1.currentTime, paused: window.__kmCreator1.paused })")
            time.sleep(0.9)
            c1_t2 = page.evaluate("() => ({ t: window.__kmCreator1.currentTime, paused: window.__kmCreator1.paused })")

            page.locator('.food-popover-clip').nth(1).click()
            time.sleep(0.4)
            c1_after = page.evaluate('''() => {
                const v = window.__kmCreator1;
                return { hasRef: !!v, paused: v ? v.paused : false, hasSrc: v ? (v.hasAttribute('src') && v.getAttribute('src') !== '') : true };
            }''')
            if page.locator('.food-popover-play').is_visible():
                page.locator('.food-popover-play').click()
                page.wait_for_selector('video.food-popover-video', timeout=8000)
            page.evaluate("() => { window.__kmCreator2 = document.querySelector('video.food-popover-video'); }")
            time.sleep(0.4)
            c2_t1 = page.evaluate("() => ({ t: window.__kmCreator2.currentTime, paused: window.__kmCreator2.paused })")
            time.sleep(0.9)
            c2_t2 = page.evaluate("() => ({ t: window.__kmCreator2.currentTime, paused: window.__kmCreator2.paused })")

            page.keyboard.press('Escape')
            time.sleep(0.4)
            c2_after = page.evaluate('''() => {
                const v = window.__kmCreator2;
                return { hasRef: !!v, paused: v ? v.paused : false, hasSrc: v ? (v.hasAttribute('src') && v.getAttribute('src') !== '') : true };
            }''')
            c1_adv = c1_t2['t'] - c1_t1['t']
            c2_adv = c2_t2['t'] - c2_t1['t']
            check('9. Multi-creator switcher (双桥夜市): creator1 plays & stops on switch, creator2 plays & stops on close',
                  bool(c1_adv >= 0.3 and not c1_t2['paused'] and c1_after['hasRef'] and c1_after['paused'] and not c1_after['hasSrc']
                       and c2_adv >= 0.3 and not c2_t2['paused'] and c2_after['hasRef'] and c2_after['paused'] and not c2_after['hasSrc']),
                  {'clipCount': multi['clipCount'], 'c1Adv': round(c1_adv, 3), 'c1After': c1_after, 'c2Adv': round(c2_adv, 3), 'c2After': c2_after})
        else:
            check('9. Multi-creator switcher (双桥夜市)', False, multi)

        # 10. Trip planner straight-line <-> on-road distance toggle (3 real Kunming stops)
        added = page.evaluate('''() => {
            const want = ['花满楼鲜花饼甄选工坊', '云平风味园', '篆新农贸市场'];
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
        route_shot = output_dir / 'kunming-road-route.png'
        page.screenshot(path=str(route_shot), full_page=False)
        check('10. Trip route straight-line <-> on-road toggle computes real Kunming road legs without disconnection',
              bool(len(added) == 3 and '直线约' in direct_caption and route_state['roadReady'] and not route_state['hasErrorText']),
              {'added': added, 'directCaption': direct_caption, **route_state})

        # 11. Video library creator tabs & search (including unmapped & out-of-bounds items)
        page.click('#food-pick-open')
        page.wait_for_selector('#food-pick-dialog[open]', timeout=5000)
        page.click('#video-library-open')
        page.wait_for_selector('#video-library-dialog[open]', timeout=5000)
        page.wait_for_selector('#video-library-grid .video-clip-card', timeout=10000)
        tab_count = page.locator('#video-library-sources .video-source-tab').count()
        page.fill('#video-library-search', '米线')
        time.sleep(0.4)
        mixian = page.evaluate("() => Array.from(document.querySelectorAll('#video-library-grid .video-clip-card strong')).map(e => e.textContent.trim())")
        page.locator('#video-library-sources .video-source-tab').nth(1).click()
        time.sleep(0.4)
        mixian_tab2 = page.evaluate("() => Array.from(document.querySelectorAll('#video-library-grid .video-clip-card strong')).map(e => e.textContent.trim())")
        check('11. Video library shows all 22 sources, searches "米线", and switches creator tabs',
              bool(tab_count >= 22 and any('小锅米线' in x for x in mixian) and any('春燕' in x for x in mixian_tab2)),
              {'tabCount': tab_count, 'tab1Results': mixian[:6], 'tab2Results': mixian_tab2[:6]})
        page.click('#video-library-close')
        page.evaluate("() => { const d = document.getElementById('food-pick-dialog'); if (d && d.open) d.close(); }")
        time.sleep(0.3)

        # 12. Multi-city switcher isolation (kunming -> chongqing -> yangzhou -> guangzhou -> kunming)
        page.select_option('.city-chip select', 'chongqing')
        page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready && window.foodCityMap.city.name === '重庆'", timeout=30000)
        cq_name = page.evaluate("() => window.foodCityMap.city.name")
        page.select_option('.city-chip select', 'yangzhou')
        page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready && window.foodCityMap.city.name === '扬州'", timeout=30000)
        yz_name = page.evaluate("() => window.foodCityMap.city.name")
        page.select_option('.city-chip select', 'guangzhou')
        page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready && window.foodCityMap.city.name === '广州'", timeout=30000)
        gz_name = page.evaluate("() => window.foodCityMap.city.name")
        page.select_option('.city-chip select', 'kunming')
        page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready && window.foodCityMap.city.name === '昆明'", timeout=30000)
        km_name = page.evaluate("() => window.foodCityMap.city.name")
        check('12. Multi-city switching preserves Chongqing, Yangzhou, Guangzhou & Kunming isolation',
              cq_name == '重庆' and yz_name == '扬州' and gz_name == '广州' and km_name == '昆明',
              {'cq': cq_name, 'yz': yz_name, 'gz': gz_name, 'km': km_name})
        ctx.close()

        # 13. Road search in base street mode (?city=kunming)
        ctx_st = browser.new_context(viewport={'width': 1440, 'height': 960}, locale='zh-CN')
        p_st = ctx_st.new_page()
        p_st.on('pageerror', lambda e: page_errors.append(str(e)))
        p_st.goto(f"{base_url}/?city=kunming", wait_until='networkidle', timeout=30000)
        p_st.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
        p_st.fill('#search-input', '北京')
        p_st.wait_for_selector('#search-results button', timeout=5000)
        road_hits = p_st.evaluate("() => Array.from(document.querySelectorAll('#search-results button span')).map(e => e.textContent.trim()).filter(Boolean)")
        check('13. Street mode road search returns genuine Kunming roads matching "北京"',
              bool(len(road_hits) > 0 and any('北京' in r for r in road_hits)),
              {'results': road_hits[:5]})
        ctx_st.close()

        # 14. Standalone preview-kunming.html + videos-kunming.html + places-kunming.html entries
        ctx_sa = browser.new_context(viewport={'width': 1440, 'height': 960}, locale='zh-CN')
        p_sa = ctx_sa.new_page()
        p_sa.on('pageerror', lambda e: page_errors.append(str(e)))
        p_sa.goto(f"{base_url}/preview-kunming.html", wait_until='networkidle', timeout=30000)
        p_sa.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
        sa_city = p_sa.evaluate("() => window.foodCityMap.city.name")
        shot_sa = output_dir / 'kunming-standalone-preview.png'
        p_sa.screenshot(path=str(shot_sa), full_page=False)
        p_sa.goto(f"{base_url}/preview-kunming.html?view=food", wait_until='networkidle', timeout=30000)
        p_sa.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
        p_sa.wait_for_selector('.food-card', timeout=10000)
        sa_cards = p_sa.locator('.food-card').count()
        p_sa.goto(f"{base_url}/videos-kunming.html", wait_until='networkidle', timeout=20000)
        videos_text = p_sa.evaluate("() => document.body.innerText || ''")
        p_sa.goto(f"{base_url}/places-kunming.html", wait_until='networkidle', timeout=20000)
        places_text = p_sa.evaluate("() => document.body.innerText || ''")
        check('14. Standalone preview-kunming.html, videos-kunming.html & places-kunming.html render Kunming content',
              sa_city == '昆明' and sa_cards == 84 and shot_sa.exists()
              and '昆明' in videos_text and '桂春小吃' in videos_text and '太小食堂' in videos_text and '重庆' not in videos_text[:200]
              and '昆明' in places_text and '双桥夜市' in places_text and '五里多农贸市场' in places_text,
              {'city': sa_city, 'cardCount': sa_cards, 'videosLen': len(videos_text), 'placesLen': len(places_text)})
        ctx_sa.close()

        # 15-17. Responsive viewports: 390x844, 320x680, 736x414
        viewports = [
            ('15. Mobile 390x844', 390, 844, 2.0, True, 'kunming-mobile-390.png'),
            ('16. Small 320x680', 320, 680, 1.0, True, 'kunming-small-320.png'),
            ('17. Landscape 736x414', 736, 414, 1.0, True, 'kunming-landscape-736.png'),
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
            p_vp.goto(f"{base_url}/?city=kunming&view=food", wait_until='networkidle', timeout=30000)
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
report_path.write_bytes((json.dumps(summary, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))
print(f"\nSummary: {summary['passed']}/{summary['total']} checks passed. Report: {report_path}")
if summary['passed'] != summary['total']:
    sys.exit(1)
