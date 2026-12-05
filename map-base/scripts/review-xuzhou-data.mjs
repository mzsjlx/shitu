import { readFile, writeFile, mkdtemp, mkdir, cp, rm, readdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFoodRoadRouter, findFoodRoadRoute, nearestRoadSnaps } from '../src/food-road-router.js';
import { allCityCatalogs } from './city-catalogs.mjs';
import { mediaKey } from './video-library-common.mjs';
import { importBundle } from './media-bundles.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const p = (...parts) => path.join(root, ...parts);
const sha256Of = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const checks = [];

async function check(name, fn) {
  try {
    const result = await fn();
    checks.push({ name, passed: true, details: result || 'OK' });
    console.log(`[PASS] ${name}`);
  } catch (error) {
    checks.push({ name, passed: false, error: error.message });
    console.error(`[FAIL] ${name}: ${error.message}`);
  }
}

// 1. Config check
await check('1. config/cities.json includes valid xuzhou entry and retains all 15 prior cities', async () => {
  const content = JSON.parse(await readFile(p('config/cities.json'), 'utf8'));
  const keys = Object.keys(content.cities).sort();
  const required = ['anshun', 'changsha', 'chaoshan', 'chengdu', 'chongqing', 'guangzhou', 'hangzhou', 'harbin', 'kunming', 'liuzhou', 'nanjing', 'quanzhou', 'wuhan', 'xuzhou', 'yangzhou', 'zhengzhou'];
  for (const cid of required) {
    assert(keys.includes(cid), `Missing required city in config/cities.json: ${cid}`);
  }
  assert(keys.length >= 16, `Expected >= 16 cities, got ${keys.length}`);
  assert.equal(content.activeCity, 'chongqing');
  const xz = content.cities.xuzhou;
  assert.equal(xz.name, '徐州');
  assert.equal(xz.amapCityCode, '320300');
  assert.deepEqual(xz.bounds, [117.08, 34.12, 117.36, 34.34]);
  assert.deepEqual(xz.center, [117.185, 34.261]);
  assert.equal(xz.tiles, 'data/cities/xuzhou/xuzhou.pmtiles');
  assert.equal(xz.demTiles, 'data/cities/xuzhou/terrain/{z}/{x}/{y}.png');
  return { cityCount: keys.length, xuzhouBounds: xz.bounds, amapCityCode: xz.amapCityCode };
});

// 2. PMTiles file check
await check('2. data/cities/xuzhou/xuzhou.pmtiles bytes and SHA256 match source-manifest.json', async () => {
  const bytes = await readFile(p('data/cities/xuzhou/xuzhou.pmtiles'));
  const manifest = JSON.parse(await readFile(p('data/cities/xuzhou/source-manifest.json'), 'utf8'));
  const sha256 = sha256Of(bytes);
  assert.equal(bytes.length, manifest.bytes);
  assert.equal(sha256, manifest.sha256);
  return { bytes: bytes.length, sha256, upstreamBuild: manifest.upstreamBuild?.key };
});

// 3. Data audit & terrain check
await check('3. data-audit.json (675/675 tiles) and terrain-manifest.json (137 DEM PNGs) verified on disk', async () => {
  const audit = JSON.parse(await readFile(p('data/cities/xuzhou/data-audit.json'), 'utf8'));
  assert.equal(audit.counters.requestedTiles, 675);
  assert.equal(audit.counters.presentTiles, 675);
  assert.equal(Object.values(audit.checks).every(Boolean), true);
  const terrain = JSON.parse(await readFile(p('data/cities/xuzhou/terrain-manifest.json'), 'utf8'));
  assert.equal(terrain.tiles.length, 137);
  for (const tile of terrain.tiles) {
    const raw = await readFile(p(`data/cities/xuzhou/terrain/${tile.z}/${tile.x}/${tile.y}.png`));
    assert.equal(raw.length, tile.bytes);
    assert.equal(sha256Of(raw), tile.sha256);
  }
  return { vectorTiles: audit.counters.presentTiles, terrainTiles: terrain.tiles.length };
});

// 4. Roads index check
await check('4. roads-index.json has valid Xuzhou road groups within bounds', async () => {
  const roads = JSON.parse(await readFile(p('data/cities/xuzhou/roads-index.json'), 'utf8'));
  assert.equal(roads.city, 'xuzhou');
  assert(roads.roads.length >= 300, `Expected >= 300 named road groups, got ${roads.roads.length}`);
  assert.deepEqual(roads.bounds, [117.08, 34.12, 117.36, 34.34]);
  for (const r of ['中山南路', '淮海西路', '解放南路', '上海路', '富国街', '奔腾大道', '平山北路', '南京路', '二环西路']) {
    assert(roads.roads.some(item => item.name === r), `Missing key road in index: ${r}`);
  }
  return { roadGroups: roads.roads.length };
});

// 5. Road network frozen bytes/SHA256 (LF integrity)
await check('5. food-road-network.json bytes and SHA256 match manifest (LF-stable)', async () => {
  const bytes = await readFile(p('data/cities/xuzhou/food-road-network.json'));
  const manifest = JSON.parse(await readFile(p('data/cities/xuzhou/food-road-network-manifest.json'), 'utf8'));
  const sha256 = sha256Of(bytes);
  assert.equal(bytes.length, manifest.bytes, `Byte mismatch (CRLF conversion?): got ${bytes.length}, expected ${manifest.bytes}`);
  assert.equal(sha256, manifest.networkSHA256);
  assert.equal(bytes.includes(0x0d), false, 'Unexpected CR byte in LF-locked food-road-network.json');
  const net = JSON.parse(bytes.toString('utf8'));
  assert.equal(net.city, 'xuzhou');
  assert.equal(net.nodes.length, manifest.nodes);
  assert.equal(net.ways.length, manifest.ways);
  return { bytes: bytes.length, sha256, nodes: net.nodes.length, ways: net.ways.length };
});

// 6. Real shop-to-shop routing across all 59 unique on-map places (1711 pairs)
await check('6. food-road-router validates all 60 numeric OSM anchors (<= 300m), snaps <= 250m, and routes all 1711 pairs (59 places)', async () => {
  const net = JSON.parse(await readFile(p('data/cities/xuzhou/food-road-network.json'), 'utf8'));
  const lib = JSON.parse(await readFile(p('data/cities/xuzhou/video-library.json'), 'utf8'));
  const router = buildFoodRoadRouter(net);
  const located = lib.sources.flatMap(s => s.segments).filter(s => Array.isArray(s.coordinates));
  assert.equal(located.length, 60);
  const wayMap = new Map(net.ways.map(w => [w.id, w]));
  const nodeMap = new Map(net.nodes.map(n => [n[0], n]));
  const distMetres = (a, b) => {
    const R = 6371008.8, toRad = Math.PI / 180;
    return Math.hypot((b[0] - a[0]) * toRad * Math.cos(((a[1] + b[1]) / 2) * toRad), (b[1] - a[1]) * toRad) * R;
  };
  let maxSnap = 0;
  let maxAnchorDist = 0;
  for (const seg of located) {
    const a = seg.planningLocation?.anchor;
    assert(a && a.kind === 'osm-way' && typeof a.id === 'number' && typeof a.nodeId === 'number', `Invalid numeric osm-way anchor for ${seg.id}`);
    assert.notEqual(a.id, a.nodeId, `wayId must not equal nodeId for ${seg.id}`);
    const way = wayMap.get(a.id);
    assert(way && way.nodes.includes(a.nodeId), `nodeId ${a.nodeId} must belong to way ${a.id} for ${seg.id}`);
    assert(router.graph.nodes.has(a.nodeId), `nodeId ${a.nodeId} must be in road router graph for ${seg.id}`);
    const nd = nodeMap.get(a.nodeId);
    const ad = distMetres(seg.coordinates, [nd[1], nd[2]]);
    assert(ad <= 300, `Anchor node too far (${ad.toFixed(1)}m > 300m) for ${seg.id}`);
    if (ad > maxAnchorDist) maxAnchorDist = ad;

    const snaps = nearestRoadSnaps(router, seg.coordinates, 250);
    assert(snaps.length > 0, `No road snap <= 250m for ${seg.id}`);
    if (snaps[0].offsetMetres > maxSnap) maxSnap = snaps[0].offsetMetres;
  }
  const uniqueStopCoords = [...new Map(located.map(s => [s.placeId || s.id, s.coordinates])).values()];
  assert.equal(uniqueStopCoords.length, 59);
  let readyPairs = 0;
  for (let i = 0; i < uniqueStopCoords.length; i++) {
    for (let j = i + 1; j < uniqueStopCoords.length; j++) {
      const rt = findFoodRoadRoute(router, uniqueStopCoords[i], uniqueStopCoords[j]);
      assert.equal(rt.status, 'ready', `Disconnected stop pair ${i} -> ${j}`);
      readyPairs++;
    }
  }
  assert.equal(readyPairs, 1711);
  const byId = Object.fromEntries(located.map(s => [s.id, s.coordinates]));
  const rRanranToQiaomei = findFoodRoadRoute(router, byId['xz-ranranjie-zhangyuxiaowanzi-stall'], byId['xz-qiaomei-xianghe-xiaocai-stall']);
  const rAchenToLatiao = findFoodRoadRoute(router, byId['xz-achenluroufan-baolong-stall'], byId['xz-latiaoayi-fuguojie-latiao-stall']);
  const rZaoxiaoyuToXiaowen = findFoodRoadRoute(router, byId['xz-zaoxiaoyu-donggejie-stall'], byId['xz-xiaowen-tanghulu-stall']);
  assert.equal(rRanranToQiaomei.status, 'ready');
  assert.equal(rAchenToLatiao.status, 'ready');
  assert.equal(rZaoxiaoyuToXiaowen.status, 'ready');
  const rOut = findFoodRoadRoute(router, [118.5, 35.2], byId['xz-ranranjie-zhangyuxiaowanzi-stall']);
  assert.equal(rOut.status, 'unavailable');
  assert.equal(rOut.reason, 'outside-network');
  return {
    locatedSegments: located.length,
    onMapPlaces: uniqueStopCoords.length,
    connectedPairs: readyPairs,
    maxSnapMetres: Number(maxSnap.toFixed(1)),
    maxAnchorDistMetres: Number(maxAnchorDist.toFixed(1)),
    ranranToQiaomei: `${Math.round(rRanranToQiaomei.distanceMetres)}m`,
    achenToLatiao: `${Math.round(rAchenToLatiao.distanceMetres)}m`,
    zaoxiaoyuToXiaowen: `${Math.round(rZaoxiaoyuToXiaowen.distanceMetres)}m`
  };
});

// 7. Multi-city catalog & anchor consistency + real file SHA256 verification
await check('7. allCityCatalogs loads >= 16 cities with 0 duplicate IDs; Xuzhou 49 sources / 61 segments / 59 places', async () => {
  const catalogs = await allCityCatalogs(root);
  assert(catalogs.length >= 16, `Expected >= 16 cities, got ${catalogs.length}`);
  const globalSrcIds = new Set();
  const globalSegIds = new Set();
  for (const ctx of catalogs) {
    for (const s of ctx.catalog.sources) {
      assert(!globalSrcIds.has(s.id), `Duplicate sourceId across cities: ${s.id}`);
      globalSrcIds.add(s.id);
      for (const seg of s.segments) {
        assert(!globalSegIds.has(seg.id), `Duplicate segmentId across cities: ${seg.id}`);
        globalSegIds.add(seg.id);
      }
    }
  }
  const xzCat = catalogs.find(c => c.cityId === 'xuzhou').catalog;
  assert.equal(xzCat.sources.length, 49);
  const authors = new Set(xzCat.sources.map(s => s.author));
  assert.equal(authors.size, 49);
  const segs = xzCat.sources.flatMap(s => s.segments);
  assert.equal(segs.length, 61);
  const located = segs.filter(s => s.coordinates !== null);
  const uniqueLocatedPlaces = new Set(located.map(s => s.placeId || s.id));
  const merged = segs.filter(s => Boolean(s.placeId));
  const mergedTargets = new Set(merged.map(s => s.placeId));
  const unlocated = segs.filter(s => s.locationStatus === 'unlocated');
  assert.equal(located.length, 60);
  assert.equal(uniqueLocatedPlaces.size, 59);
  assert.equal(merged.length, 1);
  assert.deepEqual([...mergedTargets], ['xz-ichrislee-yuanjie-shaokao']);
  assert.equal(unlocated.length, 1);

  const posters = JSON.parse(await readFile(p('data/cities/xuzhou/video-posters.json'), 'utf8'));
  assert.equal(Object.keys(posters.segments).length, 61);
  for (const source of xzCat.sources) {
    for (const seg of source.segments) {
      const entry = posters.segments[seg.id];
      assert(entry, `Missing poster manifest entry for ${seg.id}`);
      assert.equal(entry.mediaKey, mediaKey(source, seg));
      const raw = await readFile(p(entry.path));
      assert.equal(raw.length, entry.bytes);
      assert.equal(sha256Of(raw), entry.sha256);
    }
  }
  const anchors = JSON.parse(await readFile(p('data/cities/xuzhou/location-anchors.json'), 'utf8'));
  assert.equal(anchors.anchors.length, 60);
  return { totalCities: catalogs.length, sources: 49, authors: authors.size, segments: 61, locatedSegments: 60, onMapPlaces: 59, mergedPlaces: 1, unlocated: 1 };
});

// 8. Global posters & dist assets preservation
await check('8. Global video-posters.json (>= 1664) and dist/data/video-library-assets.json preserve all 15 prior cities', async () => {
  const globalPosters = JSON.parse(await readFile(p('data/video-posters.json'), 'utf8'));
  const gCount = Object.keys(globalPosters.segments).length;
  assert(gCount >= 1664, `Expected >= 1664 (1603 existing 15-city + 61 Xuzhou), got ${gCount}`);
  const distAssets = JSON.parse(await readFile(p('dist/data/video-library-assets.json'), 'utf8'));
  const dCount = Object.keys(distAssets.segments).length;
  assert(dCount >= gCount, `Expected dist assets >= ${gCount}, got ${dCount}`);
  const xzPosters = Object.entries(distAssets.segments).filter(([id, v]) => id.startsWith('xz-') && v.poster).length;
  assert.equal(xzPosters, 61, `Expected 61 compiled Xuzhou posters, got ${xzPosters}`);
  let hasLocalReport = false;
  try {
    const rep = JSON.parse(await readFile(p('.local/video-clips/report.json'), 'utf8'));
    hasLocalReport = Array.isArray(rep.records) && rep.records.some(r => String(r.sourceId || '').startsWith('xz-'));
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
  const xzClips = Object.entries(distAssets.segments).filter(([id, v]) => id.startsWith('xz-') && v.clip).length;
  const expectedClips = hasLocalReport ? 61 : 0;
  assert.equal(xzClips, expectedClips, `Expected ${expectedClips} compiled Xuzhou clips (hasLocalReport=${hasLocalReport}), got ${xzClips}`);
  return { mode: hasLocalReport ? 'local-media-present' : 'code-only-no-local-media', globalPosters: gCount, distAssetsTotal: dCount, xuzhouPosters: xzPosters, xuzhouClips: xzClips };
});

// 9. Built pages, merged cross-links, and single-file preview
await check('9. Built HTML pages, 61 shop pages (incl. 2-video merged cross-links & all B7 Street Stalls), and preview-xuzhou.html are valid', async () => {
  const preview = await readFile(p('dist/preview-xuzhou.html'), 'utf8');
  assert(preview.includes('window.__FOOD_CITY_BUNDLE__'));
  assert(preview.includes('"cityId":"xuzhou"'));
  const places = await readFile(p('dist/places-xuzhou.html'), 'utf8');
  assert(places.includes('徐州 · 视频里的门店'));
  assert(places.includes('?city=xuzhou&amp;view=food'));
  assert(places.includes('2条同店视频'), 'Expected merged 2-video badge on places-xuzhou.html');
  assert(places.includes('然然姐爆浆章鱼小丸子摊') && places.includes('阿晨卤肉饭摊') && places.includes('糟小鱼夫妇糟鱼小摊') && places.includes('江好好菜市地摊火锅') && places.includes('小稳家花样冰糖葫芦推车') && places.includes('巧妹小菜') && places.includes('60后老阿姨手工辣条摊'));
  const videos = await readFile(p('dist/videos-xuzhou.html'), 'utf8');
  assert(videos.includes('徐州 · 探店视频来源'));
  const lib = JSON.parse(await readFile(p('data/cities/xuzhou/video-library.json'), 'utf8'));
  const allSegs = lib.sources.flatMap(s => s.segments);
  for (const seg of allSegs) {
    const html = await readFile(p(`dist/places/video-${seg.id}.html`), 'utf8');
    assert(html.includes(seg.name));
  }
  const yj1 = await readFile(p('dist/places/video-xz-cange-yuanjie-shaokao.html'), 'utf8');
  const yj2 = await readFile(p('dist/places/video-xz-ichrislee-yuanjie-shaokao.html'), 'utf8');
  assert(yj1.includes('video-xz-ichrislee-yuanjie-shaokao.html'), 'Expected secondary 袁姐烧烤 page to cross-link primary');
  assert(yj2.includes('video-xz-cange-yuanjie-shaokao.html'), 'Expected primary 袁姐烧烤 page to cross-link secondary');
  return { previewBytes: Buffer.byteLength(preview), shopPages: allSegs.length };
});

// 10. Media bundles index (49 sources / 61 clips) & isolated import verification
await check('10. Media bundle index (49 sources / 61 clips) & isolated import, idempotent repeat import, and wrong-city rejection', async () => {
  const lib = JSON.parse(await readFile(p('data/cities/xuzhou/video-library.json'), 'utf8'));
  const xzSourceIds = lib.sources.map(s => s.id);

  // Always verify global data/media-bundles.json integrity (works both with and without .local)
  const bundleIndex = JSON.parse(await readFile(p('data/media-bundles.json'), 'utf8'));
  assert(
    bundleIndex.releases.some(r => r.tag === 'media-2026-12-03-xuzhou' && r.url === 'https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-03-xuzhou'),
    'Missing media-2026-12-03-xuzhou release entry in data/media-bundles.json'
  );
  const globalBundleIds = new Set();
  for (const s of bundleIndex.sources) {
    assert(!globalBundleIds.has(s.sourceId), `Duplicate sourceId in data/media-bundles.json: ${s.sourceId}`);
    globalBundleIds.add(s.sourceId);
  }
  const xzIndexed = bundleIndex.sources.filter(s => s.city === 'xuzhou');
  assert.equal(xzIndexed.length, 49, `Expected 49 Xuzhou entries in data/media-bundles.json, got ${xzIndexed.length}`);
  const xzIndexedById = new Map(xzIndexed.map(s => [s.sourceId, s]));
  let indexedTotalBytes = 0;
  let indexedTotalClips = 0;
  for (const src of lib.sources) {
    const entry = xzIndexedById.get(src.id);
    assert(entry, `Missing Xuzhou entry in data/media-bundles.json for ${src.id}`);
    assert.equal(entry.clips, src.segments.length, `Clip count mismatch in media-bundles.json for ${src.id}`);
    assert(typeof entry.bytes === 'number' && entry.bytes > 0, `Invalid bytes in media-bundles.json for ${src.id}`);
    assert(/^[0-9a-f]{64}$/.test(entry.sha256), `Invalid sha256 in media-bundles.json for ${src.id}`);
    assert.equal(
      entry.url,
      `https://github.com/mzsjlx/shitu/releases/download/media-2026-12-03-xuzhou/${entry.name}`,
      `Invalid download URL in media-bundles.json for ${src.id}`
    );
    indexedTotalBytes += entry.bytes;
    indexedTotalClips += entry.clips;
  }
  assert.equal(indexedTotalClips, 61);

  let allBundles = null;
  try {
    allBundles = await readdir(p('.local/media-bundles'));
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }

  if (!allBundles) {
    const posters = JSON.parse(await readFile(p('data/cities/xuzhou/video-posters.json'), 'utf8'));
    for (const seg of lib.sources.flatMap(s => s.segments)) {
      const entry = posters.segments[seg.id];
      const distRaw = await readFile(p('dist', entry.path));
      assert.equal(distRaw.length, entry.bytes);
      assert.equal(sha256Of(distRaw), entry.sha256);
    }
    return {
      mode: 'code-only-clean-checkout',
      verifiedDistPosters: 61,
      indexedXuzhouBundles: xzIndexed.length,
      indexedTotalClips,
      indexedTotalBytes
    };
  }

  const report = JSON.parse(await readFile(p('.local/video-clips/report.json'), 'utf8'));
  const xzRecords = report.records.filter(r => xzSourceIds.includes(r.sourceId));
  assert.equal(xzRecords.length, 61, `Expected 61 Xuzhou clip records, got ${xzRecords.length}`);

  const bundles = [];
  for (const src of lib.sources) {
    const matches = allBundles.filter(f => f.startsWith(`shitu-media-${src.id}-`) && f.endsWith('.zip'));
    assert.equal(matches.length, 1, `Expected 1 bundle ZIP for ${src.id}, found ${matches.length}`);
    const zipPath = p('.local/media-bundles', matches[0]);
    const summary = JSON.parse(await readFile(zipPath + '.json', 'utf8'));
    const zipRaw = await readFile(zipPath);
    assert.equal(zipRaw.length, summary.bytes, `Byte mismatch for ${matches[0]}`);
    assert.equal(sha256Of(zipRaw), summary.sha256, `SHA256 mismatch for ${matches[0]}`);
    const idxEntry = xzIndexedById.get(src.id);
    assert.equal(matches[0], idxEntry.name, `Filename mismatch vs media-bundles.json for ${src.id}`);
    assert.equal(zipRaw.length, idxEntry.bytes, `Bytes mismatch vs media-bundles.json for ${src.id}`);
    assert.equal(sha256Of(zipRaw), idxEntry.sha256, `SHA256 mismatch vs media-bundles.json for ${src.id}`);
    bundles.push({ sourceId: src.id, segCount: src.segments.length, zipPath, summary });
  }

  const tmp = await mkdtemp(path.join(os.tmpdir(), 'shitu-xz-import-'));
  try {
    await mkdir(path.join(tmp, 'config'), { recursive: true });
    await cp(p('config/cities.json'), path.join(tmp, 'config/cities.json'));
    const cfg = JSON.parse(await readFile(p('config/cities.json'), 'utf8'));
    for (const c of Object.values(cfg.cities)) {
      const src = p(c.foodContent.videoLibrary);
      const dst = path.join(tmp, c.foodContent.videoLibrary);
      await mkdir(path.dirname(dst), { recursive: true });
      await cp(src, dst);
    }

    let totalClips = 0;
    let totalFirstNewFiles = 0;
    let totalRepeatNewFiles = 0;
    for (const b of bundles) {
      const first = await importBundle(tmp, b.zipPath);
      assert.equal(first.city, 'xuzhou');
      assert.equal(first.clips, b.segCount);
      assert.equal(first.newFiles, b.segCount * 2 + 1);
      totalClips += first.clips;
      totalFirstNewFiles += first.newFiles;

      const second = await importBundle(tmp, b.zipPath);
      assert.equal(second.clips, b.segCount);
      assert.equal(second.newFiles, 0);
      totalRepeatNewFiles += second.newFiles;
    }
    assert.equal(totalClips, 61);
    assert.equal(totalFirstNewFiles, 171);
    assert.equal(totalRepeatNewFiles, 0);

    let wrongCityRejected = false;
    try {
      await importBundle(tmp, bundles[bundles.length - 1].zipPath, { cityId: 'chongqing' });
    } catch {
      wrongCityRejected = true;
    }
    assert.equal(wrongCityRejected, true, 'Expected wrong --city to be rejected');
    return {
      mode: 'local-bundles-isolated-import',
      bundleCount: bundles.length,
      totalClips,
      totalFirstNewFiles,
      totalRepeatNewFiles,
      wrongCityRejected,
      bundles: bundles.map(b => ({ name: b.summary.name, bytes: b.summary.bytes, sha256: b.summary.sha256 }))
    };
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
});

console.log(`\nVerification finished: ${checks.filter(c => c.passed).length}/${checks.length} passed.`);
const reportArgIdx = process.argv.indexOf('--report');
const outPath = reportArgIdx >= 0 && process.argv[reportArgIdx + 1]
  ? path.resolve(process.argv[reportArgIdx + 1])
  : path.join(root, '../output/research/xuzhou/xuzhou-data-qa-20261204.json');
await mkdir(path.dirname(outPath), { recursive: true });
await writeFile(outPath, JSON.stringify({ verifiedOn: new Date().toISOString().slice(0, 10), passed: checks.every(c => c.passed), checks }, null, 2) + '\n', 'utf8');

if (checks.some(c => !c.passed)) {
  process.exitCode = 1;
}
