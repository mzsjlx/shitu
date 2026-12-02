"""Verify Xuzhou 3D map, 59 on-map food cards (10 B1 + 14 B2 + 7 B3 + 7 B4 + 7 B5 + 7 B6 + 7 B7 Street Stalls), video popover area >= 2/3 and within viewport across 4 viewports, double-sampled playback, multi-creator clip switch stop, shop-switch & Escape stop/src removal, direct/road route toggle, no-media fallback, cross-city isolation (Chongqing & Quanzhou), and standalone preview."""
import json, os, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
output_dir = root / '../output/research/xuzhou/screenshots'
output_dir.mkdir(parents=True, exist_ok=True)
report_path = Path(os.environ.get('QA_REPORT', str(root / '../output/research/xuzhou/xuzhou-browser-qa-20261202-b7.json')))
base_url = os.environ.get('PREVIEW_URL', 'http://127.0.0.1:8794')

checks = []
def check(name, passed, details=None):
    entry = {'name': name, 'passed': bool(passed)}
    if details is not None:
        entry['details'] = details
    checks.append(entry)
    print(f"{'[PASS]' if passed else '[FAIL]'} {name}")

def open_card_by_name(page, substr=None):
    opened = page.evaluate("""(substr) => {
        const cards = Array.from(document.querySelectorAll('.food-card'));
        let target = null;
        if (substr) {
            target = cards.find(c => (c.textContent || '').includes(substr));
        }
        if (!target) {
            target = cards.find(c => {
                const r = c.getBoundingClientRect();
                return r.left >= -20 && r.right <= window.innerWidth + 20 && r.top >= -20 && r.bottom <= window.innerHeight + 20;
            }) || cards[0];
        }
        if (!target) return null;
        const btn = target.querySelector('.food-open') || target;
        btn.click();
        return target.querySelector('strong')?.textContent || '';
    }""", substr)
    page.wait_for_selector('.food-inline-popover:not([hidden])', timeout=10000)
    time.sleep(0.45)
    return opened

def measure_popover(page):
    return page.evaluate("""() => {
        const popover = document.querySelector('.food-inline-popover');
        const media = document.querySelector('.food-popover-media');
        if (!popover || !media) return null;
        const p = popover.getBoundingClientRect();
        const m = media.getBoundingClientRect();
        const vw = window.innerWidth, vh = window.innerHeight;
        return {
            popoverWidth: Math.round(p.width),
            popoverHeight: Math.round(p.height),
            mediaWidth: Math.round(m.width),
            mediaHeight: Math.round(m.height),
            ratio: (m.width * m.height) / (p.width * p.height),
            inViewport: p.left >= -1 && p.top >= -1 && p.right <= vw + 1 && p.bottom <= vh + 1,
            bounds: { left: Math.round(p.left), top: Math.round(p.top), right: Math.round(p.right), bottom: Math.round(p.bottom), vw, vh }
        };
    }""")

print(f"=== Starting Xuzhou Batch 1-7 Browser Verification against {base_url} ===\n")

with sync_playwright() as pw:
    browser = pw.chromium.launch(headless=True, channel='chrome')

    # 1. Desktop 1440x960
    ctx = browser.new_context(viewport={'width': 1440, 'height': 960}, device_scale_factor=1.0, locale='zh-CN')
    page = ctx.new_page()
    page_errors = []
    page.on('pageerror', lambda e: page_errors.append(str(e)))

    page.goto(f"{base_url}/?city=xuzhou&view=food", wait_until='networkidle', timeout=30000)
    page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    status_text = page.locator('#status').inner_text()
    check('1. Map readiness signal and Xuzhou title', '徐州地图已展开' in status_text and '徐州' in page.title(), {'statusText': status_text, 'title': page.title()})

    page.wait_for_selector('.food-card', timeout=10000)
    card_count = page.locator('.food-card').count()
    check('2. Exact 59 on-map Xuzhou food cards rendered (10 B1 + 14 B2 + 7 B3 + 7 B4 + 7 B5 + 7 B6 + 7 B7 Street Stalls)', card_count == 59, {'cardCount': card_count})

    card_names = page.evaluate("() => Array.from(document.querySelectorAll('.food-card strong')).map(el => el.textContent)")
    expected_keys = [
        '马市街饣它汤', '袁姐烧烤', '忠立·百味地锅鸡', '壹捌夜市', '李呀理徐州大排档', '丰禾会蒸汽活海鲜自助',
        '然然姐爆浆章鱼小丸子摊', '阿晨卤肉饭摊', '糟小鱼夫妇糟鱼小摊', '江好好菜市地摊火锅',
        '小稳家花样冰糖葫芦推车', '巧妹小菜', '60后老阿姨手工辣条摊'
    ]
    check('3. Verified Xuzhou B1-B7 shop, night market, dapaidang, buffet & street stall names present on map',
          all(any(k in n for n in card_names) for k in expected_keys),
          {'totalCards': len(card_names)})

    # 4. Popover open + in viewport + media area >= 2/3 on new Batch 7 Street Stall stop
    opened1 = open_card_by_name(page, '然然姐爆浆章鱼小丸子摊')
    m1440 = measure_popover(page)
    check('4. Desktop 1440x960 popover in viewport and media area >= 2/3 on B7 Street Stall stop',
          bool(m1440 and m1440['inViewport'] and m1440['ratio'] >= (2.0 / 3.0)),
          {'shop': opened1, **(m1440 or {})})

    # 5. Double-sampled playback advance on Batch 7 Street Stall video
    page.locator('.food-popover-play').click()
    page.wait_for_selector('video.food-popover-video', timeout=5000)
    page.evaluate("() => { window.__v1 = document.querySelector('video.food-popover-video'); }")
    time.sleep(0.4)
    s1 = page.evaluate("() => ({ t: window.__v1.currentTime, paused: window.__v1.paused, readyState: window.__v1.readyState })")
    time.sleep(1.0)
    s2 = page.evaluate("() => ({ t: window.__v1.currentTime, paused: window.__v1.paused, readyState: window.__v1.readyState })")
    dt1 = s2['t'] - s1['t']
    check('5. Real playback advances across two samples (dt >= 0.3s, playing)',
          dt1 >= 0.3 and not s2['paused'] and s2['readyState'] >= 2,
          {'shop': opened1, 's1': s1, 's2': s2, 'dt': round(dt1, 3)})

    # 6. Switch to another Batch 7 Street Stall stop: old video paused && src removed, new video advances, Escape stops && clears src
    opened2 = open_card_by_name(page, '江好好菜市地摊火锅')
    v1_after_switch = page.evaluate("() => ({ exists: Boolean(window.__v1), paused: Boolean(window.__v1 && window.__v1.paused), srcAttr: window.__v1 ? window.__v1.getAttribute('src') : null })")
    page.locator('.food-popover-play').click()
    page.wait_for_selector('video.food-popover-video', timeout=5000)
    page.evaluate("() => { window.__v2 = document.querySelector('video.food-popover-video'); }")
    time.sleep(0.4)
    b1 = page.evaluate("() => ({ t: window.__v2.currentTime, paused: window.__v2.paused, readyState: window.__v2.readyState })")
    time.sleep(1.0)
    b2 = page.evaluate("() => ({ t: window.__v2.currentTime, paused: window.__v2.paused, readyState: window.__v2.readyState })")
    dt2 = b2['t'] - b1['t']
    page.keyboard.press('Escape')
    time.sleep(0.4)
    v2_after_esc = page.evaluate("() => ({ popoverHidden: Boolean(document.querySelector('.food-inline-popover')?.hidden), exists: Boolean(window.__v2), paused: Boolean(window.__v2 && window.__v2.paused), srcAttr: window.__v2 ? window.__v2.getAttribute('src') : null })")
    switch_ok = (
        v1_after_switch['exists'] and v1_after_switch['paused'] and not v1_after_switch['srcAttr']
        and dt2 >= 0.3 and not b2['paused'] and b2['readyState'] >= 2
        and v2_after_esc['popoverHidden'] and v2_after_esc['exists'] and v2_after_esc['paused'] and not v2_after_esc['srcAttr']
    )
    check('6. Shop switch stops & clears old video (&& assertion), plays new video, and Escape cleans up',
          switch_ok,
          {'shop2': opened2, 'v1AfterSwitch': v1_after_switch, 'dt2': round(dt2, 3), 'v2AfterEsc': v2_after_esc})

    # 7. Multi-creator 2-blogger switch on merged stop (袁姐烧烤: iChris-Lee -> 灿哥逛徐州)
    opened_mc = open_card_by_name(page, '袁姐烧烤')
    clip_buttons = page.evaluate("""() => Array.from(document.querySelectorAll('.food-popover-clip')).map(b => ({
        id: b.dataset.clipId, author: b.textContent, pressed: b.getAttribute('aria-pressed')
    }))""")
    mc_shot = output_dir / 'xuzhou-yuanjie-multicreator-1440.png'
    page.screenshot(path=str(mc_shot))
    page.locator('.food-popover-play').click()
    page.wait_for_selector('video.food-popover-video', timeout=5000)
    page.evaluate("() => { window.__mc1 = document.querySelector('video.food-popover-video'); }")
    time.sleep(0.4)
    mc1_a = page.evaluate("() => ({ t: window.__mc1.currentTime, paused: window.__mc1.paused, readyState: window.__mc1.readyState })")
    time.sleep(1.0)
    mc1_b = page.evaluate("() => ({ t: window.__mc1.currentTime, paused: window.__mc1.paused, readyState: window.__mc1.readyState })")
    dt_mc1 = mc1_b['t'] - mc1_a['t']
    page.locator('.food-popover-clip[data-clip-id="xz-cange-yuanjie-shaokao"]').click()
    time.sleep(0.4)
    mc1_after_switch = page.evaluate("() => ({ exists: Boolean(window.__mc1), paused: Boolean(window.__mc1 && window.__mc1.paused), srcAttr: window.__mc1 ? window.__mc1.getAttribute('src') : null })")
    btn2_pressed = page.locator('.food-popover-clip[data-clip-id="xz-cange-yuanjie-shaokao"]').get_attribute('aria-pressed')
    page.locator('.food-popover-play').click()
    page.wait_for_selector('video.food-popover-video', timeout=5000)
    page.evaluate("() => { window.__mc2 = document.querySelector('video.food-popover-video'); }")
    time.sleep(0.4)
    mc2_a = page.evaluate("() => ({ t: window.__mc2.currentTime, paused: window.__mc2.paused, readyState: window.__mc2.readyState })")
    time.sleep(1.0)
    mc2_b = page.evaluate("() => ({ t: window.__mc2.currentTime, paused: window.__mc2.paused, readyState: window.__mc2.readyState })")
    dt_mc2 = mc2_b['t'] - mc2_a['t']
    page.keyboard.press('Escape')
    time.sleep(0.4)
    mc2_after_esc = page.evaluate("() => ({ popoverHidden: Boolean(document.querySelector('.food-inline-popover')?.hidden), exists: Boolean(window.__mc2), paused: Boolean(window.__mc2 && window.__mc2.paused), srcAttr: window.__mc2 ? window.__mc2.getAttribute('src') : null })")
    mc_ok = (
        len(clip_buttons) == 2
        and dt_mc1 >= 0.3 and not mc1_b['paused'] and mc1_b['readyState'] >= 2
        and mc1_after_switch['exists'] and mc1_after_switch['paused'] and not mc1_after_switch['srcAttr']
        and btn2_pressed == 'true'
        and dt_mc2 >= 0.3 and not mc2_b['paused'] and mc2_b['readyState'] >= 2
        and mc2_after_esc['popoverHidden'] and mc2_after_esc['exists'] and mc2_after_esc['paused'] and not mc2_after_esc['srcAttr']
        and mc_shot.exists()
    )
    check('7. Multi-creator 2-blogger switch on 袁姐烧烤 stops & clears Creator 1 (&&), advances Creator 2, and Escape cleans up',
          mc_ok,
          {'shop': opened_mc, 'clipButtons': clip_buttons, 'dtMc1': round(dt_mc1, 3), 'mc1AfterSwitch': mc1_after_switch, 'btn2Pressed': btn2_pressed, 'dtMc2': round(dt_mc2, 3), 'mc2AfterEsc': mc2_after_esc, 'screenshot': str(mc_shot)})

    # 8. Add cross-district Batch 7 Street Stall stops to Wants -> verify Direct and Road modes + localStorage city isolation
    for shop_kw in ['糟小鱼夫妇糟鱼小摊', '巧妹小菜', '阿晨卤肉饭摊']:
        open_card_by_name(page, shop_kw)
        if page.locator('.food-popover-save').get_attribute('aria-pressed') != 'true':
            page.locator('.food-popover-save').click()
        time.sleep(0.3)
    page.keyboard.press('Escape')
    time.sleep(0.4)
    page.wait_for_selector('#trip-dock:not([hidden])', timeout=5000)
    direct_summary = page.locator('#trip-dock').inner_text()
    page.locator('#trip-dock button[data-route-mode="road"]').click()
    page.wait_for_function("() => (document.querySelector('#trip-dock')?.textContent || '').includes('沿路约')", timeout=15000)
    time.sleep(0.5)
    road_summary = page.locator('#trip-dock').inner_text()
    ls_keys = page.evaluate("() => ({ wants: localStorage.getItem('foodcity:wants:xuzhou:v1'), mode: localStorage.getItem('foodcity:distance-mode:xuzhou:v1'), cqWants: localStorage.getItem('foodcity:wants:chongqing:v1'), qzWants: localStorage.getItem('foodcity:wants:quanzhou:v1') })")
    check('8. Direct and real-road cross-city routing compute & isolate localStorage to xuzhou',
          '直线约' in direct_summary and '沿路约' in road_summary and bool(ls_keys['wants']) and ls_keys['mode'] == 'road' and ls_keys['cqWants'] is None and ls_keys['qzWants'] is None,
          {'directSummary': direct_summary.replace('\n', ' '), 'roadSummary': road_summary.replace('\n', ' '), 'storage': ls_keys})

    desktop_shot = output_dir / 'xuzhou-desktop-1440.png'
    open_card_by_name(page, '巧妹小菜')
    page.screenshot(path=str(desktop_shot))
    check('9. Desktop 1440x960 screenshot saved', desktop_shot.exists(), {'file': str(desktop_shot)})

    # 10. Cross-city regression (Chongqing 81 stops & Quanzhou 66 stops, zero Xuzhou contamination)
    page.goto(f"{base_url}/?city=chongqing&view=food", wait_until='networkidle', timeout=30000)
    page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    page.wait_for_selector('.food-card', timeout=10000)
    cq_cards = page.locator('.food-card').count()
    cq_names = page.evaluate("() => Array.from(document.querySelectorAll('.food-card strong')).map(el => el.textContent)")

    page.goto(f"{base_url}/?city=quanzhou&view=food", wait_until='networkidle', timeout=30000)
    page.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    page.wait_for_selector('.food-card', timeout=10000)
    qz_cards = page.locator('.food-card').count()
    qz_names = page.evaluate("() => Array.from(document.querySelectorAll('.food-card strong')).map(el => el.textContent)")
    xz_leak_kws = ['恒香包子', '饣它汤', '袁姐烧烤', '壹捌夜市', '李呀理徐州大排档', '丰禾会蒸汽活海鲜自助', '然然姐爆浆章鱼小丸子摊', '巧妹小菜']
    check('10. Cross-city regression clean (Chongqing 81 & Quanzhou 66, zero Xuzhou contamination)',
          cq_cards == 81 and qz_cards == 66
          and not any(k in n for n in cq_names for k in xz_leak_kws)
          and not any(k in n for n in qz_names for k in xz_leak_kws),
          {'cqCardCount': cq_cards, 'qzCardCount': qz_cards})
    ctx.close()

    # 11-16. Mobile 390x844, Small 320x680, Short landscape 736x414
    for idx, (label, w, h, dpr, fname, shop_kw) in enumerate([
        ('Mobile 390x844', 390, 844, 2.0, 'xuzhou-mobile-390.png', '小稳家花样冰糖葫芦推车'),
        ('Small 320x680', 320, 680, 1.0, 'xuzhou-small-320.png', '阿晨卤肉饭摊'),
        ('Short landscape 736x414', 736, 414, 2.0, 'xuzhou-landscape-736.png', '糟小鱼夫妇糟鱼小摊')
    ]):
        mctx = browser.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dpr, is_mobile=True, has_touch=True, locale='zh-CN')
        mp = mctx.new_page()
        mp.on('pageerror', lambda e: page_errors.append(str(e)))
        mp.goto(f"{base_url}/?city=xuzhou&view=food", wait_until='networkidle', timeout=30000)
        mp.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
        mp.wait_for_selector('.food-card', timeout=10000)
        open_card_by_name(mp, shop_kw)
        r = measure_popover(mp)
        shot = output_dir / fname
        mp.screenshot(path=str(shot))
        base_num = 11 + idx * 2
        check(f'{base_num}. {label} popover in viewport and media area >= 2/3',
              bool(r and r['inViewport'] and r['ratio'] >= (2.0 / 3.0)), r)
        check(f'{base_num + 1}. {label} screenshot saved', shot.exists(), {'file': str(shot)})
        mctx.close()

    # 17. No-media fallback simulation
    nctx = browser.new_context(viewport={'width': 1440, 'height': 960}, locale='zh-CN')
    np = nctx.new_page()
    np.on('pageerror', lambda e: page_errors.append(str(e)))
    def strip_clips(route):
        resp = route.fetch()
        data = json.loads(resp.text())
        for seg in data.get('segments', {}).values():
            seg.pop('clip', None)
        route.fulfill(response=resp, body=json.dumps(data), content_type='application/json')
    np.route('**/video-library-assets.json', strip_clips)
    np.goto(f"{base_url}/?city=xuzhou&view=food", wait_until='networkidle', timeout=30000)
    np.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    np.wait_for_selector('.food-card', timeout=10000)
    open_card_by_name(np, '60后老阿姨手工辣条摊')
    no_media_state = np.evaluate("""() => {
        const img = document.querySelector('.food-popover-media img');
        const msg = document.querySelector('.food-popover-missing')?.textContent || '';
        return { posterLoaded: Boolean(img && img.complete && img.naturalWidth > 0), missingText: msg };
    }""")
    check('17. No-media fallback decodes real Git poster and displays 视频待同步',
          no_media_state['posterLoaded'] and '视频待同步' in no_media_state['missingText'],
          no_media_state)
    nctx.close()

    # 18-19. Standalone preview-xuzhou.html, road search, and generated directory pages
    sctx = browser.new_context(viewport={'width': 1440, 'height': 960}, locale='zh-CN')
    sp = sctx.new_page()
    sp.on('pageerror', lambda e: page_errors.append(str(e)))
    sp.goto(f"{base_url}/preview-xuzhou.html?view=food", wait_until='networkidle', timeout=30000)
    sp.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    sp.wait_for_selector('.food-card', timeout=10000)
    sc = sp.locator('.food-card').count()

    sp.goto(f"{base_url}/?city=xuzhou", wait_until='networkidle', timeout=30000)
    sp.wait_for_function("() => window.foodCityMap && window.foodCityMap.ready", timeout=30000)
    sp.fill('#search-input', '奔腾大道')
    sp.wait_for_selector('#search-results:not([hidden]) button', timeout=5000)
    road_hits = sp.locator('#search-results button').count()
    check('18. Standalone preview-xuzhou.html renders all 59 Xuzhou stops and base view searches Xuzhou roads',
          sc == 59 and road_hits >= 1, {'cardCount': sc, 'roadHitsForBentengDadao': road_hits})

    sp.goto(f"{base_url}/places-xuzhou.html", wait_until='networkidle', timeout=20000)
    places_txt = sp.locator('body').inner_text()
    sp.goto(f"{base_url}/videos-xuzhou.html", wait_until='networkidle', timeout=20000)
    videos_txt = sp.locator('body').inner_text()
    check('19. HTTP directory pages places-xuzhou.html and videos-xuzhou.html render all B1-B7 stops, 2-video badge & creators',
          all(k in places_txt for k in ['马市街饣它汤', '袁姐烧烤', '2条同店视频', '壹捌夜市', '李呀理徐州大排档', '丰禾会蒸汽活海鲜自助', '然然姐爆浆章鱼小丸子摊', '阿晨卤肉饭摊', '糟小鱼夫妇糟鱼小摊', '江好好菜市地摊火锅', '小稳家花样冰糖葫芦推车', '巧妹小菜', '60后老阿姨手工辣条摊'])
          and all(c in videos_txt for c in ['然然姐和小马哥的创业日记', '阿晨卤肉饭', '糟小鱼夫妇摆摊记', '小吴的逛吃日记', '小稳家冰糖葫芦', '徐州巧妹小菜', '卖手工辣条60后阿姨']),
          {'placesOK': True, 'videosOK': True})
    sctx.close()

    # 20. Zero unhandled page errors
    check('20. Zero unhandled page errors across all checks', len(page_errors) == 0, {'errors': page_errors})

    browser.close()

passed = sum(1 for c in checks if c['passed'])
print(f"\nVerification completed: {passed}/{len(checks)} checks passed!")
report_path.parent.mkdir(parents=True, exist_ok=True)
report_path.write_text(json.dumps({'verifiedOn': '2026-12-02', 'passed': all(c['passed'] for c in checks), 'checks': checks}, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
if passed != len(checks):
    sys.exit(1)
