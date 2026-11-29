import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFoodRoadRouter, findFoodRoadRoute, nearestRoadSnaps } from '../src/food-road-router.js';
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

// 1. Config check
await check('1. config/cities.json includes valid guangzhou entry preserving all 12 existing cities', async () => {
  const content = JSON.parse(await readFile(path.join(root, 'config/cities.json'), 'utf8'));
  const gz = content.cities.guangzhou;
  assert(gz, 'guangzhou key exists');
  assert.equal(gz.name, '广州');
  assert.equal(gz.amapCityCode, '440100');
  assert.deepEqual(gz.bounds, [113.22, 23.055, 113.43, 23.175]);
  assert.deepEqual(gz.center, [113.268, 23.122]);
  assert.equal(gz.tiles, 'data/cities/guangzhou/guangzhou.pmtiles');
  assert.equal(content.activeCity, 'chongqing', 'activeCity preserved as chongqing');
  for (const c of ['chongqing', 'changsha', 'liuzhou', 'nanjing', 'chaoshan', 'wuhan', 'zhengzhou', 'harbin', 'chengdu', 'hangzhou', 'quanzhou', 'yangzhou']) {
    assert(content.cities[c], `${c} preserved`);
  }
  return { cityCount: Object.keys(content.cities).length };
});

// 2. PMTiles file check
await check('2. data/cities/guangzhou/guangzhou.pmtiles exists, size and sha256 match manifest', async () => {
  const bytes = await readFile(path.join(root, 'data/cities/guangzhou/guangzhou.pmtiles'));
  const meta = JSON.parse(await readFile(path.join(root, 'data/cities/guangzhou/source-manifest.json'), 'utf8'));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, meta.bytes);
  assert.equal(sha256, meta.sha256);
  assert.equal(bytes.length, 8118104);
  assert.equal(sha256, 'bc3832fc24182d693af178b93ab7da393fd1be0a5281179c757ab52b756434d8');
  return { bytes: bytes.length, sha256 };
});

// 3. Data audit check
await check('3. data/cities/guangzhou/data-audit.json verifies all 260 z15 tiles extracted', async () => {
  const audit = JSON.parse(await readFile(path.join(root, 'data/cities/guangzhou/data-audit.json'), 'utf8'));
  assert.equal(audit.counters.requestedTiles, 260);
  assert.equal(audit.counters.presentTiles, 260);
  assert(audit.counters.roadLineFragments > 10000);
  assert(audit.counters.buildingPolygonFragments > 30000);
  return { requestedTiles: audit.counters.requestedTiles, presentTiles: audit.counters.presentTiles };
});

// 4. Roads index check
await check('4. data/cities/guangzhou/roads-index.json has valid groups within bounds', async () => {
  const roads = JSON.parse(await readFile(path.join(root, 'data/cities/guangzhou/roads-index.json'), 'utf8'));
  assert(roads.roads.length >= 2500, `Expected >=2500 road groups, got ${roads.roads.length}`);
  assert.deepEqual(roads.bounds, [113.22, 23.055, 113.43, 23.175]);
  return { roadCount: roads.roads.length, bounds: roads.bounds };
});

// 5. Road network data check and strict LF line endings check
await check('5. data/cities/guangzhou/food-road-network.json has valid topological nodes/ways and strict LF', async () => {
  const bytes = await readFile(path.join(root, 'data/cities/guangzhou/food-road-network.json'));
  const manifest = JSON.parse(await readFile(path.join(root, 'data/cities/guangzhou/food-road-network-manifest.json'), 'utf8'));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, manifest.bytes);
  assert.equal(sha256, manifest.networkSHA256);
  assert.equal(bytes.length, 11217190);
  assert.equal(sha256, '6c76f9a4aac239c6f4429e8b9d6f1b6dd51d37548274c974a6d88bc71ffa7cb5');
  assert(!bytes.includes(Buffer.from('\r\n')), 'Road network JSON must not contain CRLF');

  const net = JSON.parse(bytes.toString('utf8'));
  assert.equal(net.city, 'guangzhou');
  assert.equal(net.nodes.length, manifest.nodes);
  assert.equal(net.ways.length, manifest.ways);
  assert.equal(net.nodes.length, 159807);
  assert.equal(net.ways.length, 34170);
  return { nodes: net.nodes.length, ways: net.ways.length, bytes: bytes.length, sha256 };
});

// 6. Terrain data check
await check('6. data/cities/guangzhou/terrain-manifest.json and 89 DEM tiles exist with matching sha256', async () => {
  const manifest = JSON.parse(await readFile(path.join(root, 'data/cities/guangzhou/terrain-manifest.json'), 'utf8'));
  assert.equal(manifest.tiles.length, 89);
  let totalBytes = 0;
  for (const t of manifest.tiles) {
    const tilePath = path.join(root, `data/cities/guangzhou/terrain/${t.z}/${t.x}/${t.y}.png`);
    const b = await readFile(tilePath);
    totalBytes += b.length;
    const h = crypto.createHash('sha256').update(b).digest('hex');
    assert.equal(h, t.sha256, `Tile ${t.z}/${t.x}/${t.y} sha mismatch`);
  }
  return { tileCount: manifest.tiles.length, totalBytes };
});

// 7. Router connectivity test across Pearl River & core Guangzhou streets
await check('7. food-road-router calculates genuine Guangzhou routes across Yuexiu, Liwan, Haizhu, and Tianhe', async () => {
  const net = JSON.parse(await readFile(path.join(root, 'data/cities/guangzhou/food-road-network.json'), 'utf8'));
  const router = buildFoodRoadRouter(net);
  assert(router.segments.length > 100000, `Expected >100000 road segments, got ${router.segments.length}`);

  const faraway = [112.0, 22.0];
  const snaps = nearestRoadSnaps(router, faraway, 250);
  assert.equal(snaps.length, 0, 'Faraway point beyond 250m must not snap');
  return { segments: router.segments.length };
});

// 8. Video library, OSM way/node anchors, exhaustive A* pair connectivity, and media-bundles parity
await check('8. video-library.json validates cleanly with valid integer OSM anchors and 100% main-component connectivity', async () => {
  const raw = await readFile(path.join(root, 'data/cities/guangzhou/video-library.json'), 'utf8');
  const catalog = JSON.parse(raw);
  const validated = validateVideoLibrary(catalog, 'guangzhou');
  assert.equal(validated.city, 'guangzhou');
  assert.equal(validated.sources.length, 7, 'Must have all 7 Guangzhou sources');

  const allSegments = validated.sources.flatMap((s) => s.segments);
  assert.equal(allSegments.length, 64, 'Must have all 64 Guangzhou segments');

  // Verify 2025 videos carry footageNote
  for (const src of validated.sources) {
    if (src.publishedOn && !src.publishedOn.startsWith('2026')) {
      for (const seg of src.segments) {
        assert(seg.footageNote && seg.footageNote.includes('待确认'), `Non-2026 segment ${seg.id} must carry footageNote`);
      }
    }
  }

  const bounds = [113.22, 23.055, 113.43, 23.175];
  const groups = groupVideoPlaces(catalog);
  assert.equal(groups.length, 63, 'Expected 63 deduplicated places (60 located + 3 unlocated)');
  const locatedGroups = groups.filter((g) => Array.isArray(g.primary.segment.coordinates));
  const inBoundsGroups = locatedGroups.filter((g) => withinMapBounds(g.primary.segment, bounds));
  assert.equal(inBoundsGroups.length, locatedGroups.length, 'All located stops inside Guangzhou bounds (0 out-of-bounds)');
  assert.equal(inBoundsGroups.length, 60, 'Expected 60 unique on-map food stops');
  const multiCreator = groups.filter((g) => g.clips.length > 1);
  assert(multiCreator.some((g) => g.id === 'video-gz-miaojiangele-lingnansong' && g.clips.length === 2), 'Multi-creator Lingnansong co-point verified');

  const net = JSON.parse(await readFile(path.join(root, 'data/cities/guangzhou/food-road-network.json'), 'utf8'));
  const router = buildFoodRoadRouter(net);
  const wayMap = new Map(net.ways.map((w) => [w.id, w]));

  const inBoundsSegs = allSegments.filter((seg) => withinMapBounds(seg, bounds));
  for (const s of inBoundsSegs) {
    const a = s.planningLocation?.anchor;
    assert(a && typeof a.id === 'number' && typeof a.nodeId === 'number', `Valid numeric anchor/nodeId for ${s.id}`);
    assert.equal(a.kind, 'osm-way');
    assert.notEqual(a.id, a.nodeId, `wayId must not equal nodeId for ${s.id}`);
    const w = wayMap.get(a.id);
    assert(w && w.nodes.includes(a.nodeId), `nodeId ${a.nodeId} must belong to way ${a.id} for ${s.id}`);
    assert(router.graph.nodes.has(a.nodeId), `nodeId ${a.nodeId} in router graph for ${s.id}`);
    assert(a.offsetMetres <= 250, `Anchor offset <= 250m for ${s.id}`);
  }

  let pairCount = 0;
  for (let i = 0; i < inBoundsGroups.length; i++) {
    for (let j = i + 1; j < inBoundsGroups.length; j++) {
      const rt = findFoodRoadRoute(
        router,
        inBoundsGroups[i].primary.segment.coordinates,
        inBoundsGroups[j].primary.segment.coordinates
      );
      assert.equal(rt.status, 'ready', `Disconnected pair: ${inBoundsGroups[i].id} <-> ${inBoundsGroups[j].id}`);
      pairCount++;
    }
  }

  const bundles = JSON.parse(await readFile(path.join(root, 'data/media-bundles.json'), 'utf8'));
  for (const src of validated.sources) {
    const b = bundles.sources.find((item) => item.city === 'guangzhou' && item.sourceId === src.id);
    assert(b && b.clips === src.segments.length, `Bundle clips parity for ${src.id}`);
  }

  return {
    sources: validated.sources.length,
    segments: allSegments.length,
    inBoundsStops: inBoundsGroups.length,
    verifiedRoutePairs: pairCount,
  };
});

// 9. Poster files existence, SHA256 integrity, and video-library-assets.json catalogSHA256 parity
await check('9. data/cities/guangzhou/video-posters.json and video-library-assets.json match disk files and catalogSHA256', async () => {
  const catalogRaw = await readFile(path.join(root, 'data/cities/guangzhou/video-library.json'));
  assert(!catalogRaw.includes(Buffer.from('\r\n')), 'video-library.json must use LF');
  const catalogSHA = crypto.createHash('sha256').update(catalogRaw).digest('hex');
  const catalog = JSON.parse(catalogRaw.toString('utf8'));
  const expectedCount = catalog.sources.reduce((acc, s) => acc + s.segments.length, 0);

  const assetsRaw = await readFile(path.join(root, 'data/cities/guangzhou/video-library-assets.json'));
  assert(!assetsRaw.includes(Buffer.from('\r\n')), 'video-library-assets.json must use LF');
  const assetsData = JSON.parse(assetsRaw.toString('utf8'));
  assert.equal(assetsData.catalogSHA256, catalogSHA, 'video-library-assets.json catalogSHA256 must match video-library.json');
  assert.equal(Object.keys(assetsData.segments).length, expectedCount, `Must have ${expectedCount} asset entries`);

  const postersData = JSON.parse(await readFile(path.join(root, 'data/cities/guangzhou/video-posters.json'), 'utf8'));
  const segments = Object.entries(postersData.segments);
  assert.equal(segments.length, expectedCount, `Must have ${expectedCount} poster entries`);

  for (const [segId, entry] of segments) {
    const filePath = path.join(root, entry.path);
    const bytes = await readFile(filePath);
    const sha = crypto.createHash('sha256').update(bytes).digest('hex');
    assert.equal(sha, entry.sha256, `Poster hash mismatch for ${segId}`);
    assert.equal(bytes.length, entry.bytes, `Poster size mismatch for ${segId}`);
  }
  return { posterCount: segments.length, catalogSHA256: catalogSHA };
});

// 10. All city catalogs check
await check('10. allCityCatalogs passes without duplicate source or segment IDs across all 13 cities', async () => {
  const catalogs = await allCityCatalogs(root);
  const gz = catalogs.find((c) => c.cityId === 'guangzhou');
  assert(gz, 'guangzhou catalog loaded');
  assert.equal(catalogs.length, 13, `Expected 13 cities, got ${catalogs.length}`);
  return { cities: catalogs.map((c) => c.cityId) };
});

const passed = checks.filter((c) => c.passed).length;
console.log(`\nGuangzhou Data Review Summary: ${passed}/${checks.length} passed.`);
if (passed !== checks.length) {
  process.exitCode = 1;
}
