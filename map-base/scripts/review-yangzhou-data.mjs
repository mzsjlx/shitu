import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFoodRoadRouter, findFoodRoadRoute, nearestRoadSnaps } from '../src/food-road-router.js';
import { distanceMetres } from '../src/walk-graph.js';
import { validateVideoLibrary } from '../src/video-library-model.js';
import { withinMapBounds, groupVideoPlaces } from '../src/video-places.js';
import { allCityCatalogs } from './city-catalogs.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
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

const BOUNDS = [119.35, 32.35, 119.49, 32.44];
const CENTER = [119.4316, 32.3936];

await check('1. config/cities.json includes valid yangzhou entry preserving activeCity and all 11 existing cities', async () => {
  const content = JSON.parse(await readFile(path.join(root, 'config/cities.json'), 'utf8'));
  const yz = content.cities.yangzhou;
  assert(yz, 'yangzhou key exists');
  assert.equal(yz.name, '扬州');
  assert.equal(yz.amapCityCode, '321000');
  assert.deepEqual(yz.bounds, BOUNDS);
  assert.deepEqual(yz.center, CENTER);
  assert.equal(yz.tiles, 'data/cities/yangzhou/yangzhou.pmtiles');
  assert.equal(content.activeCity, 'chongqing', 'activeCity must stay chongqing');
  for (const cid of ['chongqing', 'changsha', 'liuzhou', 'nanjing', 'chaoshan', 'wuhan', 'zhengzhou', 'harbin', 'chengdu', 'hangzhou', 'quanzhou']) {
    assert(content.cities[cid], `${cid} must be preserved`);
  }
  return { totalCities: Object.keys(content.cities).length };
});

await check('2. data/cities/yangzhou/yangzhou.pmtiles size and sha256 match source-manifest.json', async () => {
  const bytes = await readFile(path.join(root, 'data/cities/yangzhou/yangzhou.pmtiles'));
  const meta = JSON.parse(await readFile(path.join(root, 'data/cities/yangzhou/source-manifest.json'), 'utf8'));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, meta.bytes);
  assert.equal(sha256, meta.sha256);
  assert.equal(bytes.length, 2197955);
  assert.equal(sha256, 'ef444c915aa82bfe7ba4237b4b6e1413978cc9c5e7f04eea8077072e6deed638');
  return { bytes: bytes.length, sha256 };
});

await check('3. data/cities/yangzhou/data-audit.json verifies all 154 z15 tiles extracted', async () => {
  const audit = JSON.parse(await readFile(path.join(root, 'data/cities/yangzhou/data-audit.json'), 'utf8'));
  assert.equal(audit.counters.requestedTiles, 154);
  assert.equal(audit.counters.presentTiles, 154);
  assert(audit.counters.roadLineFragments > 1000);
  assert(audit.counters.buildingPolygonFragments > 9000);
  return audit.counters;
});

await check('4. data/cities/yangzhou/roads-index.json has >= 400 named road groups and core Yangzhou roads', async () => {
  const roads = JSON.parse(await readFile(path.join(root, 'data/cities/yangzhou/roads-index.json'), 'utf8'));
  assert(roads.roads.length >= 400, `Expected >=400 roads, got ${roads.roads.length}`);
  assert.deepEqual(roads.bounds, BOUNDS);
  const names = new Set(roads.roads.map(r => r.name));
  for (const sample of ['文昌中路', '四望亭路', '甘泉路']) {
    assert(names.has(sample), `Missing road sample: ${sample}`);
  }
  return { roadCount: roads.roads.length };
});

await check('5. data/cities/yangzhou/food-road-network.json strict LF, SHA256, node/way counts match manifest', async () => {
  const bytes = await readFile(path.join(root, 'data/cities/yangzhou/food-road-network.json'));
  const manifestBytes = await readFile(path.join(root, 'data/cities/yangzhou/food-road-network-manifest.json'));
  assert(!bytes.includes(Buffer.from('\r\n')), 'food-road-network.json must be pure LF');
  assert(!manifestBytes.includes(Buffer.from('\r\n')), 'food-road-network-manifest.json must be pure LF');
  const manifest = JSON.parse(manifestBytes.toString('utf8'));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, manifest.bytes);
  assert.equal(sha256, manifest.networkSHA256);
  assert.equal(bytes.length, 1025110);
  assert.equal(sha256, 'b08e878c7bf43e71fae5dc4a9d827f001233fea00db139d647b71fad014b876b');
  const net = JSON.parse(bytes.toString('utf8'));
  assert.equal(net.city, 'yangzhou');
  assert.equal(net.nodes.length, 13856);
  assert.equal(net.ways.length, 3447);
  return { nodes: net.nodes.length, ways: net.ways.length, bytes: bytes.length, sha256 };
});

await check('6. data/cities/yangzhou/terrain-manifest.json and all 78 DEM tiles pass SHA256', async () => {
  const manifest = JSON.parse(await readFile(path.join(root, 'data/cities/yangzhou/terrain-manifest.json'), 'utf8'));
  assert.equal(manifest.tiles.length, 78);
  let totalBytes = 0;
  for (const t of manifest.tiles) {
    const b = await readFile(path.join(root, `data/cities/yangzhou/terrain/${t.z}/${t.x}/${t.y}.png`));
    totalBytes += b.length;
    assert.equal(crypto.createHash('sha256').update(b).digest('hex'), t.sha256, `DEM tile sha mismatch ${t.z}/${t.x}/${t.y}`);
  }
  return { tiles: manifest.tiles.length, totalBytes };
});

await check('7. food-road-router computes real Yangzhou A* routes and rejects out-of-network snaps', async () => {
  const net = JSON.parse(await readFile(path.join(root, 'data/cities/yangzhou/food-road-network.json'), 'utf8'));
  const router = buildFoodRoadRouter(net);
  assert(router.segments.length > 10000);
  const r1 = findFoodRoadRoute(router, [119.436771, 32.392524], [119.4282, 32.3994]); // 富春茶社 -> 怡园饭店
  assert.equal(r1.status, 'ready');
  assert(r1.distanceMetres > 800 && r1.distanceMetres < 3000, `Unexpected r1: ${r1.distanceMetres}`);
  const r2 = findFoodRoadRoute(router, [119.4282, 32.3994], [119.38061, 32.38658]); // 怡园饭店 -> 小胖子大排档
  assert.equal(r2.status, 'ready');
  assert(r2.distanceMetres > 4000 && r2.distanceMetres < 9000, `Unexpected r2: ${r2.distanceMetres}`);
  assert.equal(nearestRoadSnaps(router, [118.0, 31.0], 250).length, 0);
  return { fuchunToYiyuan: Math.round(r1.distanceMetres), yiyuanToXiaopangzi: Math.round(r2.distanceMetres) };
});

await check('8. video-library.json validates cleanly, OSM anchors belong to ways, and 100% on-map stops route on main component', async () => {
  const catalog = JSON.parse(await readFile(path.join(root, 'data/cities/yangzhou/video-library.json'), 'utf8'));
  const validated = validateVideoLibrary(catalog, 'yangzhou');
  assert.equal(validated.sources.length, 7);
  const authors = new Set(validated.sources.map(s => s.author));
  assert.equal(authors.size, 7);

  const allSegments = validated.sources.flatMap(s => s.segments);
  assert.equal(allSegments.length, 80);

  // Verify 2025 footageNote rule
  for (const src of validated.sources) {
    if ((src.publishedOn || '').startsWith('2025-')) {
      for (const seg of src.segments) {
        assert(typeof seg.footageNote === 'string' && seg.footageNote.includes('2025'), `Missing 2025 footageNote on ${seg.id}`);
      }
    }
  }

  const groups = groupVideoPlaces(catalog);
  assert.equal(groups.length, 56, `Expected 56 deduped places, got ${groups.length}`);
  const inBoundsGroups = groups.filter(g => withinMapBounds(g.primary.segment, BOUNDS));
  assert.equal(inBoundsGroups.length, 46, `Expected 46 on-map stops, got ${inBoundsGroups.length}`);
  const unmappedSegments = allSegments.filter(s => s.coordinates === null);
  assert.equal(unmappedSegments.length, 10, `Expected 10 unmapped segments, got ${unmappedSegments.length}`);

  const multiGroups = groups.filter(g => g.clips.length >= 2);
  const threeGroups = groups.filter(g => g.clips.length >= 3);
  assert.equal(multiGroups.length, 21, `Expected 21 multi-creator places, got ${multiGroups.length}`);
  assert.equal(threeGroups.length, 3, `Expected 3 three-creator places, got ${threeGroups.length}`);

  // Verify every on-map segment has authentic integer OSM anchor & bidirectional routing
  const net = JSON.parse(await readFile(path.join(root, 'data/cities/yangzhou/food-road-network.json'), 'utf8'));
  const router = buildFoodRoadRouter(net);
  const wayMap = new Map(net.ways.map(w => [w.id, w]));
  const nodeMap = new Map(net.nodes.map(n => [n[0], [n[1], n[2]]]));

  for (const s of allSegments.filter(seg => seg.coordinates !== null)) {
    assert(withinMapBounds(s, BOUNDS), `Mapped segment out of bounds: ${s.id}`);
    const a = s.planningLocation?.anchor;
    assert(a && a.kind === 'osm-way' && Number.isInteger(a.id) && Number.isInteger(a.nodeId), `Invalid anchor on ${s.id}`);
    assert.notEqual(a.id, a.nodeId, `wayId == nodeId on ${s.id}`);
    const w = wayMap.get(a.id);
    assert(w && w.nodes.includes(a.nodeId), `nodeId ${a.nodeId} not in way ${a.id} for ${s.id}`);
    assert(router.graph.nodes.has(a.nodeId), `nodeId ${a.nodeId} not in router graph for ${s.id}`);
    const anchorDist = distanceMetres(s.coordinates, nodeMap.get(a.nodeId));
    assert(anchorDist <= 250, `Anchor too far (${anchorDist.toFixed(1)}m) for ${s.id}`);
    const rFwd = findFoodRoadRoute(router, s.coordinates, CENTER);
    const rBack = findFoodRoadRoute(router, CENTER, s.coordinates);
    assert.equal(rFwd.status, 'ready', `Forward route failed for ${s.id}`);
    assert.equal(rBack.status, 'ready', `Reverse route failed for ${s.id}`);
  }

  return {
    sources: validated.sources.length,
    segments: allSegments.length,
    onMapStops: inBoundsGroups.length,
    unmappedSegments: unmappedSegments.length,
    multiCreatorPlaces: multiGroups.length,
    threeCreatorPlaces: threeGroups.length
  };
});

await check('9. video-posters.json & global data/video-posters.json have all 80 verified Yangzhou posters', async () => {
  const catalog = JSON.parse(await readFile(path.join(root, 'data/cities/yangzhou/video-library.json'), 'utf8'));
  const yzPosters = JSON.parse(await readFile(path.join(root, 'data/cities/yangzhou/video-posters.json'), 'utf8'));
  const globalPosters = JSON.parse(await readFile(path.join(root, 'data/video-posters.json'), 'utf8'));
  const segs = catalog.sources.flatMap(s => s.segments);
  assert.equal(Object.keys(yzPosters.segments).length, segs.length);
  for (const s of segs) {
    const entry = yzPosters.segments[s.id];
    assert(entry, `Missing poster entry for ${s.id}`);
    assert(globalPosters.segments[s.id], `Missing global poster entry for ${s.id}`);
    const b = await readFile(path.join(root, entry.path));
    assert.equal(b.length, entry.bytes, `Poster bytes mismatch for ${s.id}`);
    assert.equal(crypto.createHash('sha256').update(b).digest('hex'), entry.sha256, `Poster sha mismatch for ${s.id}`);
  }
  assert(Object.keys(globalPosters.segments).length >= 1282, `Global posters shrunk: ${Object.keys(globalPosters.segments).length}`);
  const bundles = JSON.parse(await readFile(path.join(root, 'data/media-bundles.json'), 'utf8'));
  const rel = bundles.releases.find(r => r.tag === 'media-2026-11-29-yangzhou');
  assert(rel && rel.url.includes('/releases/tag/media-2026-11-29-yangzhou'), 'Yangzhou release entry present in media-bundles.json');
  for (const src of catalog.sources) {
    const b = bundles.sources.find(item => item.city === 'yangzhou' && item.sourceId === src.id);
    assert(b, `Missing media-bundles.json entry for ${src.id}`);
    assert.equal(b.clips, src.segments.length, `Bundle clips parity for ${src.id}`);
    assert(b.bytes > 0 && b.bytes < 1024 * 1024 * 1024, `Bundle bytes valid & < 1 GiB for ${src.id}`);
    assert(/^[a-f0-9]{64}$/.test(b.sha256), `Bundle sha256 valid for ${src.id}`);
    assert(b.url.startsWith('https://github.com/mzsjlx/shitu/releases/download/media-2026-11-29-yangzhou/'), `Bundle URL valid for ${src.id}`);
  }
  return { yangzhouPosters: segs.length, globalPosters: Object.keys(globalPosters.segments).length, yangzhouBundles: catalog.sources.length };
});

await check('10. allCityCatalogs loads all 12 cities cleanly with 0 duplicate source/segment IDs', async () => {
  const catalogs = await allCityCatalogs(root);
  assert.equal(catalogs.length, 12, `Expected 12 cities, got ${catalogs.length}`);
  const srcIds = new Set(), segIds = new Set();
  for (const ctx of catalogs) {
    for (const s of ctx.catalog.sources) {
      assert(!srcIds.has(s.id), `Duplicate sourceId across cities: ${s.id}`);
      srcIds.add(s.id);
      for (const seg of s.segments) {
        assert(!segIds.has(seg.id), `Duplicate segmentId across cities: ${seg.id}`);
        segIds.add(seg.id);
      }
    }
  }
  return { cities: catalogs.length, totalSources: srcIds.size, totalSegments: segIds.size };
});

const failed = checks.filter(c => !c.passed);
console.log(`\nSummary: ${checks.length - failed.length}/${checks.length} checks passed.`);
if (failed.length) process.exit(1);
