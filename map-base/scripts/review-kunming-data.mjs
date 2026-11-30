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

const BOUNDS = [102.61, 24.94, 102.8, 25.1];
const CENTER = [102.7088, 25.0415];

await check('1. config/cities.json includes valid kunming entry preserving activeCity and all 13 existing cities', async () => {
  const content = JSON.parse(await readFile(path.join(root, 'config/cities.json'), 'utf8'));
  const km = content.cities.kunming;
  assert(km, 'kunming key exists');
  assert.equal(km.name, '昆明');
  assert.equal(km.amapCityCode, '530100');
  assert.deepEqual(km.bounds, BOUNDS);
  assert.deepEqual(km.center, CENTER);
  assert.equal(km.tiles, 'data/cities/kunming/kunming.pmtiles');
  assert.equal(content.activeCity, 'chongqing', 'activeCity must stay chongqing');
  for (const cid of ['chongqing', 'changsha', 'liuzhou', 'nanjing', 'chaoshan', 'wuhan', 'zhengzhou', 'harbin', 'chengdu', 'hangzhou', 'quanzhou', 'yangzhou', 'guangzhou']) {
    assert(content.cities[cid], `${cid} must be preserved`);
  }
  return { totalCities: Object.keys(content.cities).length };
});

await check('2. data/cities/kunming/kunming.pmtiles size and sha256 match source-manifest.json', async () => {
  const bytes = await readFile(path.join(root, 'data/cities/kunming/kunming.pmtiles'));
  const meta = JSON.parse(await readFile(path.join(root, 'data/cities/kunming/source-manifest.json'), 'utf8'));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, meta.bytes);
  assert.equal(sha256, meta.sha256);
  assert.equal(bytes.length, 5437600);
  assert.equal(sha256, '439372363f6fd239824daa3cbb5cc27bfc1b88d54f95cd96129e4d583639d4f1');
  return { bytes: bytes.length, sha256 };
});

await check('3. data/cities/kunming/data-audit.json verifies all 323 z15 tiles extracted', async () => {
  const audit = JSON.parse(await readFile(path.join(root, 'data/cities/kunming/data-audit.json'), 'utf8'));
  assert.equal(audit.counters.requestedTiles, 323);
  assert.equal(audit.counters.presentTiles, 323);
  assert(audit.counters.roadLineFragments > 6000);
  assert(audit.counters.buildingPolygonFragments > 10000);
  return audit.counters;
});

await check('4. data/cities/kunming/roads-index.json has >= 900 named road groups and core Kunming roads', async () => {
  const roads = JSON.parse(await readFile(path.join(root, 'data/cities/kunming/roads-index.json'), 'utf8'));
  assert(roads.roads.length >= 900, `Expected >=900 roads, got ${roads.roads.length}`);
  assert.deepEqual(roads.bounds, BOUNDS);
  const names = new Set(roads.roads.map(r => r.name));
  for (const sample of ['北京路', '人民中路', '东风西路', '南屏街', '护国路', '滇池路']) {
    assert(names.has(sample), `Missing road sample: ${sample}`);
  }
  return { roadCount: roads.roads.length };
});

await check('5. data/cities/kunming/food-road-network.json strict LF, SHA256, node/way counts match manifest', async () => {
  const bytes = await readFile(path.join(root, 'data/cities/kunming/food-road-network.json'));
  const manifestBytes = await readFile(path.join(root, 'data/cities/kunming/food-road-network-manifest.json'));
  assert(!bytes.includes(Buffer.from('\r\n')), 'food-road-network.json must be pure LF');
  assert(!manifestBytes.includes(Buffer.from('\r\n')), 'food-road-network-manifest.json must be pure LF');
  const manifest = JSON.parse(manifestBytes.toString('utf8'));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, manifest.bytes);
  assert.equal(sha256, manifest.networkSHA256);
  assert.equal(bytes.length, 8947110);
  assert.equal(sha256, '4d052bb1dea8af47172f0cb44093a5a30cfc3c7791e4c94934d17028ce4ed3cc');
  const net = JSON.parse(bytes.toString('utf8'));
  assert.equal(net.city, 'kunming');
  assert.equal(net.nodes.length, 134886);
  assert.equal(net.ways.length, 22544);
  return { nodes: net.nodes.length, ways: net.ways.length, bytes: bytes.length, sha256 };
});

await check('6. data/cities/kunming/terrain-manifest.json and all 97 DEM tiles pass SHA256', async () => {
  const manifest = JSON.parse(await readFile(path.join(root, 'data/cities/kunming/terrain-manifest.json'), 'utf8'));
  assert.equal(manifest.tiles.length, 97);
  let totalBytes = 0;
  for (const t of manifest.tiles) {
    const b = await readFile(path.join(root, `data/cities/kunming/terrain/${t.z}/${t.x}/${t.y}.png`));
    totalBytes += b.length;
    assert.equal(crypto.createHash('sha256').update(b).digest('hex'), t.sha256, `DEM tile sha mismatch ${t.z}/${t.x}/${t.y}`);
  }
  return { tiles: manifest.tiles.length, totalBytes };
});

await check('7. food-road-router computes real Kunming A* routes and rejects out-of-network snaps', async () => {
  const net = JSON.parse(await readFile(path.join(root, 'data/cities/kunming/food-road-network.json'), 'utf8'));
  const router = buildFoodRoadRouter(net);
  assert(router.segments.length > 100000);
  const r1 = findFoodRoadRoute(router, [102.707347, 25.041234], [102.690919, 25.039704]); // 花满楼昆明老街 -> 篆新农贸市场
  assert.equal(r1.status, 'ready');
  assert(r1.distanceMetres > 1200 && r1.distanceMetres < 4000, `Unexpected r1: ${r1.distanceMetres}`);
  const r2 = findFoodRoadRoute(router, [102.7136, 25.0392], [102.732269, 25.00766]); // 云平风味园 -> 双桥夜市
  assert.equal(r2.status, 'ready');
  assert(r2.distanceMetres > 3000 && r2.distanceMetres < 8000, `Unexpected r2: ${r2.distanceMetres}`);
  assert.equal(nearestRoadSnaps(router, [100.0, 24.0], 250).length, 0);
  return { laojieToZhuanxin: Math.round(r1.distanceMetres), yunpingToShuangqiao: Math.round(r2.distanceMetres) };
});

await check('8. video-library.json validates cleanly, OSM anchors belong to ways, 100% on-map stops route on main component, out-of-bounds preserved', async () => {
  const catalog = JSON.parse(await readFile(path.join(root, 'data/cities/kunming/video-library.json'), 'utf8'));
  const validated = validateVideoLibrary(catalog, 'kunming');
  assert.equal(validated.sources.length, 22);
  const authors = new Set(validated.sources.map(s => s.author));
  assert.equal(authors.size, 20);

  const allSegments = validated.sources.flatMap(s => s.segments);
  assert.equal(allSegments.length, 129);

  // Verify non-2026 old-video footageNote rule (2024 & 2025)
  for (const src of validated.sources) {
    const yr = (src.publishedOn || '').slice(0, 4);
    if (yr && yr !== '2026') {
      for (const seg of src.segments) {
        assert(typeof seg.footageNote === 'string' && seg.footageNote.includes(yr), `Missing ${yr} footageNote on ${seg.id}`);
      }
    }
  }

  const groups = groupVideoPlaces(catalog);
  assert.equal(groups.length, 118, `Expected 118 deduped places, got ${groups.length}`);
  const inBoundsGroups = groups.filter(g => withinMapBounds(g.primary.segment, BOUNDS));
  assert.equal(inBoundsGroups.length, 84, `Expected 84 on-map stops, got ${inBoundsGroups.length}`);
  const outOfBoundsSegs = allSegments.filter(s => s.coordinates !== null && !withinMapBounds(s, BOUNDS));
  assert.equal(outOfBoundsSegs.length, 2, `Expected 2 out-of-bounds segments, got ${outOfBoundsSegs.length}`);
  for (const oob of outOfBoundsSegs) assert.equal(oob.locationStatus, 'out-of-bounds');
  const unmappedSegments = allSegments.filter(s => s.coordinates === null);
  assert.equal(unmappedSegments.length, 32, `Expected 32 unmapped segments, got ${unmappedSegments.length}`);

  const multiClipGroups = groups.filter(g => g.clips.length >= 2);
  assert.equal(multiClipGroups.length, 11, `Expected 11 multi-clip places, got ${multiClipGroups.length}`);
  const multiCreatorGroups = groups.filter(g => new Set(g.clips.map(c => c.source.author)).size >= 2);
  assert.equal(multiCreatorGroups.length, 10, `Expected 10 multi-creator places, got ${multiCreatorGroups.length}`);

  // Verify every in-bounds on-map segment has authentic integer OSM anchor & bidirectional routing
  const net = JSON.parse(await readFile(path.join(root, 'data/cities/kunming/food-road-network.json'), 'utf8'));
  const router = buildFoodRoadRouter(net);
  const wayMap = new Map(net.ways.map(w => [w.id, w]));
  const nodeMap = new Map(net.nodes.map(n => [n[0], [n[1], n[2]]]));

  for (const s of allSegments.filter(seg => seg.coordinates !== null && withinMapBounds(seg, BOUNDS))) {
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
    authors: authors.size,
    segments: allSegments.length,
    onMapStops: inBoundsGroups.length,
    outOfBoundsSegments: outOfBoundsSegs.length,
    unmappedSegments: unmappedSegments.length,
    multiCreatorPlaces: multiCreatorGroups.length,
    multiClipPlaces: multiClipGroups.length,
  };
});

await check('9. video-posters.json, global data/video-posters.json & media-bundles.json have all 129 Kunming posters and 22 bundles < 1 GiB', async () => {
  const catalog = JSON.parse(await readFile(path.join(root, 'data/cities/kunming/video-library.json'), 'utf8'));
  const kmPosters = JSON.parse(await readFile(path.join(root, 'data/cities/kunming/video-posters.json'), 'utf8'));
  const globalPosters = JSON.parse(await readFile(path.join(root, 'data/video-posters.json'), 'utf8'));
  const segs = catalog.sources.flatMap(s => s.segments);
  assert.equal(Object.keys(kmPosters.segments).length, segs.length);
  for (const s of segs) {
    const entry = kmPosters.segments[s.id];
    assert(entry, `Missing poster entry for ${s.id}`);
    assert(globalPosters.segments[s.id], `Missing global poster entry for ${s.id}`);
    const b = await readFile(path.join(root, entry.path));
    assert.equal(b.length, entry.bytes, `Poster bytes mismatch for ${s.id}`);
    assert.equal(crypto.createHash('sha256').update(b).digest('hex'), entry.sha256, `Poster sha mismatch for ${s.id}`);
  }
  assert(Object.keys(globalPosters.segments).length >= 1475, `Global posters shrunk: ${Object.keys(globalPosters.segments).length}`);
  const bundles = JSON.parse(await readFile(path.join(root, 'data/media-bundles.json'), 'utf8'));
  const rel1 = bundles.releases.find(r => r.tag === 'media-2026-11-29-kunming');
  const rel2 = bundles.releases.find(r => r.tag === 'media-2026-11-30-kunming-batch2');
  assert(rel1 && rel1.url.includes('/releases/tag/media-2026-11-29-kunming'), 'Kunming Batch 1 release entry present in media-bundles.json');
  assert(rel2 && rel2.url.includes('/releases/tag/media-2026-11-30-kunming-batch2'), 'Kunming Batch 2 release entry present in media-bundles.json');
  for (const src of catalog.sources) {
    const b = bundles.sources.find(item => item.city === 'kunming' && item.sourceId === src.id);
    assert(b, `Missing media-bundles.json entry for ${src.id}`);
    assert.equal(b.clips, src.segments.length, `Bundle clips parity for ${src.id}`);
    assert(b.bytes > 0 && b.bytes < 1024 * 1024 * 1024, `Bundle bytes valid & < 1 GiB for ${src.id}`);
    assert(/^[a-f0-9]{64}$/.test(b.sha256), `Bundle sha256 valid for ${src.id}`);
    assert(
      b.url.startsWith('https://github.com/mzsjlx/shitu/releases/download/media-2026-11-29-kunming/') ||
      b.url.startsWith('https://github.com/mzsjlx/shitu/releases/download/media-2026-11-30-kunming-batch2/'),
      `Bundle URL valid for ${src.id}`
    );
  }
  return { kunmingPosters: segs.length, globalPosters: Object.keys(globalPosters.segments).length, kunmingBundles: catalog.sources.length };
});

await check('10. allCityCatalogs loads all 14 cities cleanly with 0 duplicate source/segment IDs', async () => {
  const catalogs = await allCityCatalogs(root);
  assert.equal(catalogs.length, 14, `Expected 14 cities, got ${catalogs.length}`);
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
