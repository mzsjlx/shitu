import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFoodRoadRouter, findFoodRoadRoute, nearestRoadSnaps } from '../src/food-road-router.js';
import { distanceMetres } from '../src/walk-graph.js';
import { validateVideoLibrary } from '../src/video-library-model.js';
import { validateVideoMapContexts } from '../src/video-map-context-model.js';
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

const BOUNDS = [105.86, 26.19, 106.0, 26.29];
const CENTER = [105.9325, 26.2485];

await check('1. config/cities.json includes valid anshun entry preserving activeCity and all 13 existing cities', async () => {
  const content = JSON.parse(await readFile(path.join(root, 'config/cities.json'), 'utf8'));
  const asCity = content.cities.anshun;
  assert(asCity, 'anshun key exists');
  assert.equal(asCity.name, '安顺');
  assert.equal(asCity.amapCityCode, '520400');
  assert.deepEqual(asCity.bounds, BOUNDS);
  assert.deepEqual(asCity.center, CENTER);
  assert.equal(asCity.tiles, 'data/cities/anshun/anshun.pmtiles');
  assert.equal(content.activeCity, 'chongqing', 'activeCity must stay chongqing');
  for (const cid of [
    'chongqing', 'changsha', 'liuzhou', 'nanjing', 'chaoshan',
    'wuhan', 'zhengzhou', 'harbin', 'chengdu', 'hangzhou',
    'quanzhou', 'yangzhou', 'guangzhou'
  ]) {
    assert(content.cities[cid], `${cid} must be preserved`);
  }
  return { totalCities: Object.keys(content.cities).length };
});

await check('2. data/cities/anshun/anshun.pmtiles size and sha256 match source-manifest.json', async () => {
  const bytes = await readFile(path.join(root, 'data/cities/anshun/anshun.pmtiles'));
  const meta = JSON.parse(await readFile(path.join(root, 'data/cities/anshun/source-manifest.json'), 'utf8'));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, meta.bytes);
  assert.equal(sha256, meta.sha256);
  assert.equal(bytes.length, 1366471);
  assert.equal(sha256, 'd999e5380a1b81b3c84e80d0b6d46761cf9afa4f34f5b692dc18e4fd7ef80926');
  return { bytes: bytes.length, sha256 };
});

await check('3. data/cities/anshun/data-audit.json verifies all 154 z15 tiles extracted', async () => {
  const audit = JSON.parse(await readFile(path.join(root, 'data/cities/anshun/data-audit.json'), 'utf8'));
  assert.equal(audit.counters.requestedTiles, 154);
  assert.equal(audit.counters.presentTiles, 154);
  assert(audit.counters.roadLineFragments >= 700);
  assert(audit.counters.buildingPolygonFragments >= 100);
  assert.equal(audit.checks.everyRequestedTilePresent, true);
  assert.equal(audit.checks.finiteAndClippedSearchBoundsAndAnchors, true);
  return audit.counters;
});

await check('4. data/cities/anshun/roads-index.json has >= 70 named road groups and core Anshun roads', async () => {
  const roads = JSON.parse(await readFile(path.join(root, 'data/cities/anshun/roads-index.json'), 'utf8'));
  assert(roads.roads.length >= 70, `Expected >=70 roads, got ${roads.roads.length}`);
  assert.deepEqual(roads.bounds, BOUNDS);
  const names = new Set(roads.roads.map((r) => r.name));
  for (const sample of ['儒林路', '顾府街', '中华东路', '黄果树大街']) {
    assert(names.has(sample), `Missing road sample: ${sample}`);
  }
  return { roadCount: roads.roads.length };
});

await check('5. data/cities/anshun/food-road-network.json strict LF, SHA256, node/way counts match manifest', async () => {
  const bytes = await readFile(path.join(root, 'data/cities/anshun/food-road-network.json'));
  const manifestBytes = await readFile(path.join(root, 'data/cities/anshun/food-road-network-manifest.json'));
  assert(!bytes.includes(Buffer.from('\r\n')), 'food-road-network.json must be pure LF');
  assert(!manifestBytes.includes(Buffer.from('\r\n')), 'food-road-network-manifest.json must be pure LF');
  const manifest = JSON.parse(manifestBytes.toString('utf8'));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, manifest.bytes);
  assert.equal(sha256, manifest.networkSHA256);
  assert.equal(bytes.length, 545419);
  assert.equal(sha256, '596b2ff0b19d09793087342827f8412dd89a956eb2c544de4888214ef563fbbd');
  const net = JSON.parse(bytes.toString('utf8'));
  assert.equal(net.city, 'anshun');
  assert.equal(net.nodes.length, 8646);
  assert.equal(net.ways.length, 1034);
  return { nodes: net.nodes.length, ways: net.ways.length, bytes: bytes.length, sha256 };
});

await check('6. data/cities/anshun/terrain-manifest.json and all 83 DEM tiles pass SHA256', async () => {
  const manifest = JSON.parse(await readFile(path.join(root, 'data/cities/anshun/terrain-manifest.json'), 'utf8'));
  assert.equal(manifest.tiles.length, 83);
  let totalBytes = 0;
  for (const t of manifest.tiles) {
    const b = await readFile(path.join(root, `data/cities/anshun/terrain/${t.z}/${t.x}/${t.y}.png`));
    totalBytes += b.length;
    assert.equal(crypto.createHash('sha256').update(b).digest('hex'), t.sha256, `DEM tile sha mismatch ${t.z}/${t.x}/${t.y}`);
  }
  return { tiles: manifest.tiles.length, totalBytes };
});

await check('7. food-road-router computes real Anshun A* routes and rejects out-of-bounds snaps', async () => {
  const net = JSON.parse(await readFile(path.join(root, 'data/cities/anshun/food-road-network.json'), 'utf8'));
  const router = buildFoodRoadRouter(net);
  assert(router.segments.length > 8000);
  const r1 = findFoodRoadRoute(router, [105.93245, 26.24915], [105.94239, 26.24083]); // 何记裹卷 -> 龙老太夺夺粉
  assert.equal(r1.status, 'ready');
  assert(r1.distanceMetres > 800 && r1.distanceMetres < 3500, `Unexpected r1: ${r1.distanceMetres}`);
  const r2 = findFoodRoadRoute(router, [105.9138, 26.2466], [105.939, 26.2509]); // 黔府豆米 -> 伍毛烧烤
  assert.equal(r2.status, 'ready');
  assert(r2.distanceMetres > 2000 && r2.distanceMetres < 5000, `Unexpected r2: ${r2.distanceMetres}`);
  assert.equal(nearestRoadSnaps(router, [105.67, 25.99], 250).length, 0, 'Huangguoshu waterfall must not snap');
  assert.equal(nearestRoadSnaps(router, [106.252, 26.422], 250).length, 0, 'Pingba must not snap');
  return { hejiToLonglaotai: Math.round(r1.distanceMetres), qianfuToWumao: Math.round(r2.distanceMetres) };
});

await check('8. video-library.json, OSM integer anchors, 1378/1378 A* pairs, video-map-contexts, and media-bundles parity', async () => {
  const catalog = JSON.parse(await readFile(path.join(root, 'data/cities/anshun/video-library.json'), 'utf8'));
  const validated = validateVideoLibrary(catalog, 'anshun');
  assert.equal(validated.sources.length, 14);
  const authors = new Set(validated.sources.map((s) => s.author));
  assert.equal(authors.size, 14);

  const ctx = JSON.parse(await readFile(path.join(root, 'data/cities/anshun/video-map-contexts.json'), 'utf8'));
  validateVideoMapContexts(ctx, validated, BOUNDS, 'anshun');

  const allSegments = validated.sources.flatMap((s) => s.segments);
  assert.equal(allSegments.length, 128);

  // Verify 2025 footageNote rule
  for (const src of validated.sources) {
    if ((src.publishedOn || '').startsWith('2025-')) {
      for (const seg of src.segments) {
        assert(
          typeof seg.footageNote === 'string' && seg.footageNote.includes('2025') && seg.footageNote.includes('待确认'),
          `Missing 2025 footageNote on ${seg.id}`
        );
      }
    }
  }

  const groups = groupVideoPlaces(validated);
  assert.equal(groups.length, 92, `Expected 92 deduped places, got ${groups.length}`);
  const inBoundsGroups = groups.filter((g) => withinMapBounds(g.primary.segment, BOUNDS));
  assert.equal(inBoundsGroups.length, 53, `Expected 53 on-map stops, got ${inBoundsGroups.length}`);
  const oobSegments = allSegments.filter((s) => s.coordinates !== null && !withinMapBounds(s, BOUNDS));
  assert.equal(oobSegments.length, 1, `Expected 1 out-of-bounds segment, got ${oobSegments.length}`);
  const unmappedSegments = allSegments.filter((s) => s.coordinates === null);
  assert.equal(unmappedSegments.length, 38, `Expected 38 unlocated segments, got ${unmappedSegments.length}`);

  const multiGroups = groups.filter((g) => g.clips.length >= 2);
  const threePlusGroups = groups.filter((g) => g.clips.length >= 3);
  const sixGroups = groups.filter((g) => g.clips.length >= 6);
  assert.equal(multiGroups.length, 17, `Expected 17 multi-creator places, got ${multiGroups.length}`);
  assert.equal(threePlusGroups.length, 10, `Expected 10 three+-creator places, got ${threePlusGroups.length}`);
  assert.equal(sixGroups.length, 1, `Expected 1 six-creator place, got ${sixGroups.length}`);

  const net = JSON.parse(await readFile(path.join(root, 'data/cities/anshun/food-road-network.json'), 'utf8'));
  const router = buildFoodRoadRouter(net);
  const wayMap = new Map(net.ways.map((w) => [w.id, w]));
  const nodeMap = new Map(net.nodes.map((n) => [n[0], [n[1], n[2]]]));

  const onMapSegs = allSegments.filter((s) => withinMapBounds(s, BOUNDS));
  for (const s of onMapSegs) {
    const a = s.planningLocation?.anchor;
    assert(a && a.kind === 'osm-way' && Number.isInteger(a.id) && Number.isInteger(a.nodeId), `Invalid anchor on ${s.id}`);
    assert.notEqual(a.id, a.nodeId, `wayId == nodeId on ${s.id}`);
    const w = wayMap.get(a.id);
    assert(w && w.nodes.includes(a.nodeId), `nodeId ${a.nodeId} not in way ${a.id} for ${s.id}`);
    assert(router.graph.nodes.has(a.nodeId), `nodeId ${a.nodeId} not in router graph for ${s.id}`);
    const anchorDist = distanceMetres(s.coordinates, nodeMap.get(a.nodeId));
    assert(anchorDist <= 250, `Anchor too far (${anchorDist.toFixed(1)}m) for ${s.id}`);
  }

  let pairCount = 0;
  for (let i = 0; i < inBoundsGroups.length; i++) {
    for (let j = i + 1; j < inBoundsGroups.length; j++) {
      const rFwd = findFoodRoadRoute(router, inBoundsGroups[i].primary.segment.coordinates, inBoundsGroups[j].primary.segment.coordinates);
      const rBack = findFoodRoadRoute(router, inBoundsGroups[j].primary.segment.coordinates, inBoundsGroups[i].primary.segment.coordinates);
      assert.equal(rFwd.status, 'ready', `Disconnected fwd ${inBoundsGroups[i].id} -> ${inBoundsGroups[j].id}`);
      assert.equal(rBack.status, 'ready', `Disconnected rev ${inBoundsGroups[j].id} -> ${inBoundsGroups[i].id}`);
      pairCount++;
    }
  }
  assert.equal(pairCount, 1378);

  const bundles = JSON.parse(await readFile(path.join(root, 'data/media-bundles.json'), 'utf8'));
  const rel1 = bundles.releases.find((r) => r.tag === 'media-2026-12-01-anshun');
  const rel2 = bundles.releases.find((r) => r.tag === 'media-2026-12-02-anshun-batch2');
  assert(rel1 && rel1.url.includes('/releases/tag/media-2026-12-01-anshun'), 'Anshun batch 1 release entry present in media-bundles.json');
  assert(rel2 && rel2.url.includes('/releases/tag/media-2026-12-02-anshun-batch2'), 'Anshun batch 2 release entry present in media-bundles.json');
  for (const src of validated.sources) {
    const b = bundles.sources.find((item) => item.city === 'anshun' && item.sourceId === src.id);
    assert(b && b.clips === src.segments.length, `Bundle clips parity for ${src.id}`);
    assert(b.bytes > 0 && b.bytes < 1024 * 1024 * 1024, `Bundle size < 1 GiB for ${src.id}`);
    assert(/^[a-f0-9]{64}$/.test(b.sha256), `Bundle sha256 format for ${src.id}`);
  }

  return {
    sources: validated.sources.length,
    segments: allSegments.length,
    dedupedPlaces: groups.length,
    onMapStops: inBoundsGroups.length,
    outOfBoundsSegments: oobSegments.length,
    unmappedSegments: unmappedSegments.length,
    multiCreatorPlaces: multiGroups.length,
    verifiedRoutePairs: pairCount
  };
});

await check('9. video-posters.json, global data/video-posters.json, and video-library-assets.json match all 128 posters & catalogSHA256', async () => {
  const catalogText = (await readFile(path.join(root, 'data/cities/anshun/video-library.json'), 'utf8')).replace(/\r\n/g, '\n');
  const catalogSHA = crypto.createHash('sha256').update(catalogText, 'utf8').digest('hex');
  const catalog = JSON.parse(catalogText);
  const segs = catalog.sources.flatMap((s) => s.segments);

  const asPosters = JSON.parse(await readFile(path.join(root, 'data/cities/anshun/video-posters.json'), 'utf8'));
  const globalPosters = JSON.parse(await readFile(path.join(root, 'data/video-posters.json'), 'utf8'));
  assert.equal(Object.keys(asPosters.segments).length, segs.length);
  for (const s of segs) {
    const entry = asPosters.segments[s.id];
    assert(entry, `Missing poster entry for ${s.id}`);
    assert(globalPosters.segments[s.id], `Missing global poster entry for ${s.id}`);
    const b = await readFile(path.join(root, entry.path));
    assert.equal(b.length, entry.bytes, `Poster bytes mismatch for ${s.id}`);
    assert.equal(crypto.createHash('sha256').update(b).digest('hex'), entry.sha256, `Poster sha mismatch for ${s.id}`);
  }

  const assetsData = JSON.parse(await readFile(path.join(root, 'data/cities/anshun/video-library-assets.json'), 'utf8'));
  assert.equal(assetsData.catalogSHA256, catalogSHA, 'video-library-assets.json catalogSHA256 must match LF-normalized video-library.json');
  assert.equal(Object.keys(assetsData.segments).length, segs.length, `Expected ${segs.length} asset entries`);
  return { posterCount: segs.length, globalPostersCount: Object.keys(globalPosters.segments).length, catalogSHA256: catalogSHA };
});

await check('10. allCityCatalogs passes without duplicate source or segment IDs across all 14 cities', async () => {
  const catalogs = await allCityCatalogs(root);
  const asCat = catalogs.find((c) => c.cityId === 'anshun');
  assert(asCat, 'anshun catalog loaded');
  assert.equal(catalogs.length, 14, `Expected 14 cities, got ${catalogs.length}`);
  return { cities: catalogs.map((c) => c.cityId) };
});

const passed = checks.filter((c) => c.passed).length;
console.log(`\nAnshun Data Review Summary: ${passed}/${checks.length} passed.`);
if (passed !== checks.length) {
  process.exitCode = 1;
}
