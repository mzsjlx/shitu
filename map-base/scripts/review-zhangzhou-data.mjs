import { readFile, writeFile, mkdir } from 'node:fs/promises';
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

function haversineMeters([lng1, lat1], [lng2, lat2]) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

await check('1. config/cities.json includes valid zhangzhou entry preserving existing 17 cities', async () => {
  const content = JSON.parse(await readFile(path.join(root, 'config/cities.json'), 'utf8'));
  const zz = content.cities.zhangzhou;
  assert(zz, 'zhangzhou key exists');
  assert.equal(zz.name, '漳州');
  assert.equal(zz.amapCityCode, '350600');
  assert.deepEqual(zz.bounds, [117.59, 24.47, 117.72, 24.55]);
  assert.deepEqual(zz.center, [117.651, 24.509]);
  assert.equal(zz.tiles, 'data/cities/zhangzhou/zhangzhou.pmtiles');
  assert.equal(content.activeCity, 'chongqing', 'activeCity preserved as chongqing');
  for (const prev of ['chongqing', 'changsha', 'liuzhou', 'nanjing', 'chaoshan', 'wuhan', 'zhengzhou', 'harbin', 'chengdu', 'hangzhou', 'quanzhou', 'yangzhou', 'guangzhou', 'kunming', 'anshun', 'nanchang', 'xuzhou']) {
    assert(content.cities[prev], `${prev} preserved`);
  }
  return { bounds: zz.bounds, center: zz.center };
});

await check('2. data/cities/zhangzhou/zhangzhou.pmtiles exists and matches manifest', async () => {
  const bytes = await readFile(path.join(root, 'data/cities/zhangzhou/zhangzhou.pmtiles'));
  const meta = JSON.parse(await readFile(path.join(root, 'data/cities/zhangzhou/source-manifest.json'), 'utf8'));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, meta.bytes);
  assert.equal(sha256, meta.sha256);
  return { bytes: bytes.length, sha256 };
});

await check('3. data/cities/zhangzhou/data-audit.json verifies all 117 tiles extracted', async () => {
  const audit = JSON.parse(await readFile(path.join(root, 'data/cities/zhangzhou/data-audit.json'), 'utf8'));
  assert.equal(audit.counters.requestedTiles, audit.counters.presentTiles);
  assert(audit.counters.presentTiles > 0);
  return { tiles: audit.counters.presentTiles, namedRoads: audit.counters.namedRoadGroups };
});

await check('4. data/cities/zhangzhou/roads-index.json has valid groups within bounds', async () => {
  const roads = JSON.parse(await readFile(path.join(root, 'data/cities/zhangzhou/roads-index.json'), 'utf8'));
  assert(roads.roads.length >= 100, `Expected >=100 road groups, got ${roads.roads.length}`);
  assert.deepEqual(roads.bounds, [117.59, 24.47, 117.72, 24.55]);
  return { roadCount: roads.roads.length };
});

await check('5. food-road-network.json matches manifest with strict LF line endings', async () => {
  const bytes = await readFile(path.join(root, 'data/cities/zhangzhou/food-road-network.json'));
  const manifest = JSON.parse(await readFile(path.join(root, 'data/cities/zhangzhou/food-road-network-manifest.json'), 'utf8'));
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, manifest.bytes);
  assert.equal(sha256, manifest.networkSHA256);
  assert(!bytes.includes(Buffer.from('\r\n')), 'Road network JSON must not contain CRLF');
  const net = JSON.parse(bytes.toString('utf8'));
  assert.equal(net.city, 'zhangzhou');
  assert.equal(net.nodes.length, manifest.nodes);
  assert.equal(net.ways.length, manifest.ways);
  return { nodes: net.nodes.length, ways: net.ways.length, sha256 };
});

await check('6. terrain-manifest.json and all 66 DEM tiles exist and match SHA256', async () => {
  const manifest = JSON.parse(await readFile(path.join(root, 'data/cities/zhangzhou/terrain-manifest.json'), 'utf8'));
  assert.equal(manifest.tiles.length, 66);
  let totalBytes = 0;
  for (const t of manifest.tiles) {
    const b = await readFile(path.join(root, `data/cities/zhangzhou/terrain/${t.z}/${t.x}/${t.y}.png`));
    totalBytes += b.length;
    assert.equal(crypto.createHash('sha256').update(b).digest('hex'), t.sha256);
  }
  return { tileCount: manifest.tiles.length, totalBytes };
});

await check('7. video-library.json, posters, and OSM integer anchors + main-component routing pass 100%', async () => {
  const lib = JSON.parse(await readFile(path.join(root, 'data/cities/zhangzhou/video-library.json'), 'utf8'));
  const posters = JSON.parse(await readFile(path.join(root, 'data/cities/zhangzhou/video-posters.json'), 'utf8'));
  const net = JSON.parse(await readFile(path.join(root, 'data/cities/zhangzhou/food-road-network.json'), 'utf8'));
  const config = JSON.parse(await readFile(path.join(root, 'config/cities.json'), 'utf8'));
  const bounds = config.cities.zhangzhou.bounds;

  const validated = validateVideoLibrary(lib);
  assert.equal(validated.sources.length, 42);
  const allSegs = validated.sources.flatMap((s) => s.segments);
  assert.equal(allSegs.length, 202);

  // Cross-creator place merge checks (26 places)
  const chunping = allSegs.filter((s) => s.name === '春平牛肉店（诏安四都）');
  assert.equal(chunping.length, 3);
  assert.equal(chunping.filter((s) => s.placeId === 'zhangzhou-dage-chunping-niurou').length, 2);

  const dangfenggong = allSegs.filter((s) => s.name === '当凤宫卤面');
  assert.equal(dangfenggong.length, 7);
  assert.equal(dangfenggong.find((s) => s.placeId)?.placeId, 'zhangzhou-pangshi-dangfenggong-lumian');

  const sunshi = allSegs.filter((s) => s.name === '孙氏麻糍（漳州古城）');
  assert.equal(sunshi.length, 4);
  assert.equal(sunshi.find((s) => s.placeId)?.placeId, 'zhangzhou-pangshi-sunshi-maci');

  const laoguo = allSegs.filter((s) => s.name === '老国三角粿（太古桥8-10号）');
  assert.equal(laoguo.length, 3);
  assert.equal(laoguo.find((s) => s.placeId)?.placeId, 'zhangzhou-pangshi-taiguqiao-sanjiaoguo');

  const dangxiao = allSegs.filter((s) => s.name === '党校牛肉粉丝');
  assert.equal(dangxiao.length, 7);
  assert.equal(dangxiao.find((s) => s.placeId)?.placeId, 'zhangzhou-wulala-dangxiao-niurofensi');

  const jianguo = allSegs.filter((s) => s.name === '建国蚵煎·古城海蛎煎');
  assert.equal(jianguo.length, 5);
  assert.equal(jianguo.find((s) => s.placeId)?.placeId, 'zhangzhou-pangshi-haizaijian');

  const qingnianlu = allSegs.filter((s) => s.name === '青年路锅边糊');
  assert.equal(qingnianlu.length, 3);
  assert.equal(qingnianlu.find((s) => s.placeId)?.placeId, 'zhangzhou-ashen-qingnianlu-guobianhu');

  const liqin = allSegs.filter((s) => s.name === '丽琴豆花粉丝');
  assert.equal(liqin.length, 2);
  assert.equal(liqin.find((s) => s.placeId)?.placeId, 'zhangzhou-dabiaoge-liqin-douhua');

  const ganzhezhi = allSegs.filter((s) => s.name === '漳州古城片仔癀草甘蔗汁');
  assert.equal(ganzhezhi.length, 5);
  assert.equal(ganzhezhi.find((s) => s.placeId)?.placeId, 'zhangzhou-liuyuxin-ganzhezhi');

  const tiantian = allSegs.filter((s) => s.name === '天添锅边糊');
  assert.equal(tiantian.length, 5);
  assert.equal(tiantian.find((s) => s.placeId)?.placeId, 'zhangzhou-linyaya-tiantian-guobianhu');

  const xiaofeng = allSegs.filter((s) => s.name === '小凤沙嗲');
  assert.equal(xiaofeng.length, 2);
  assert.equal(xiaofeng.find((s) => s.placeId)?.placeId, 'zhangzhou-linyaya-xiaofeng-shadie');

  const donghua = allSegs.filter((s) => s.name === '陈东华豆花（鑫荣店）');
  assert.equal(donghua.length, 4);
  assert.equal(donghua.find((s) => s.placeId)?.placeId, 'zhangzhou-ashen-donghua-douhua');

  const dacong = allSegs.filter((s) => s.name === '达聪小巷五香面');
  assert.equal(dacong.length, 3);
  assert.equal(dacong.find((s) => s.placeId)?.placeId, 'zhangzhou-danniushi2-dacong-wuxiangmian');

  const ajun = allSegs.filter((s) => s.name === '阿君豆花（青年路）');
  assert.equal(ajun.length, 2);
  assert.equal(ajun.find((s) => s.placeId)?.placeId, 'zhangzhou-liuyuxin-ajun-douhua');

  const shunde = allSegs.filter((s) => s.name === '顺德五香卤面（石码）');
  assert.equal(shunde.length, 2);
  assert.equal(shunde.find((s) => s.placeId)?.placeId, 'zhangzhou-mixue2-shunde-wuxianglumian');

  const gongyuanSiguotang = allSegs.filter((s) => s.name === '公园四果汤（青年路二十年老店）');
  assert.equal(gongyuanSiguotang.length, 4);
  assert.equal(gongyuanSiguotang.find((s) => s.placeId)?.placeId, 'zhangzhou-meiqiu-gongyuan-siguotang');

  const zhangjiJifan = allSegs.filter((s) => s.name === '章记美味鸡饭（通北店）');
  assert.equal(zhangjiJifan.length, 4);
  assert.equal(zhangjiJifan.find((s) => s.placeId)?.placeId, 'zhangzhou-ashen-zhangji-jifan');

  const infiletea = allSegs.filter((s) => s.name === '17 Infiletea 茵菲乐（人民新村店）');
  assert.equal(infiletea.length, 4);
  assert.equal(infiletea.find((s) => s.placeId)?.placeId, 'zhangzhou-ashen-infiletea');

  const yuanquan = allSegs.filter((s) => s.name === '圆圈松跃生烫');
  assert.equal(yuanquan.length, 3);
  assert.equal(yuanquan.find((s) => s.placeId)?.placeId, 'zhangzhou-meiqiu-yuanquan-shengtang');

  const songshu = allSegs.filter((s) => s.name === '松树干拌面（漳州古城）');
  assert.equal(songshu.length, 2);
  assert.equal(songshu.find((s) => s.placeId)?.placeId, 'zhangzhou-linyaya-songshu-banmian');

  const baozhuyuan = allSegs.filter((s) => s.name === '宝珠园老牌沙嗲面（大通北路）');
  assert.equal(baozhuyuan.length, 2);
  assert.equal(baozhuyuan.find((s) => s.placeId)?.placeId, 'zhangzhou-jiaoshenmeliao-baozhuyuan-shadiemian');

  const nanjiangbin = allSegs.filter((s) => s.name === '南江滨牛肉面（江景店）');
  assert.equal(nanjiangbin.length, 2);
  assert.equal(nanjiangbin.find((s) => s.placeId)?.placeId, 'zhangzhou-ashen-nanjiangbin-niuroumian');

  const xiaoshuo = allSegs.filter((s) => s.name === '公园小说咖啡（新浦花园）');
  assert.equal(xiaoshuo.length, 2);
  assert.equal(xiaoshuo.find((s) => s.placeId)?.placeId, 'zhangzhou-jiaoshenmeliao-gongyuan-xiaoshuo');

  const taiwanNiurou = allSegs.filter((s) => s.name === '正宗台湾牛肉面（原三中后门）');
  assert.equal(taiwanNiurou.length, 2);
  assert.equal(taiwanNiurou.find((s) => s.placeId)?.placeId, 'zhangzhou-ashen-taiwan-niuroumian');

  const macishun = allSegs.filter((s) => s.name === '麻糍顺（青年路店）');
  assert.equal(macishun.length, 2);
  assert.equal(macishun.find((s) => s.placeId)?.placeId, 'zhangzhou-naicha-macishun');

  const heshang = allSegs.filter((s) => s.name === '公园和尚豆干面');
  assert.equal(heshang.length, 2);
  assert.equal(heshang.find((s) => s.placeId)?.placeId, 'zhangzhou-naicha-heshang-douganmian');

  const wayMap = new Map(net.ways.map((w) => [w.id, w]));
  const nodeMap = new Map(net.nodes.map((n) => [n[0], [n[1], n[2]]]));
  const router = buildFoodRoadRouter(net);

  const onMapPlaces = [];
  const outOfBoundsSegs = [];
  const unlocatedSegs = [];
  for (const seg of allSegs) {
    const pMeta = posters.segments[seg.id];
    assert(pMeta, `Poster metadata missing for ${seg.id}`);
    const pBytes = await readFile(path.join(root, pMeta.path));
    assert.equal(crypto.createHash('sha256').update(pBytes).digest('hex'), pMeta.sha256);

    if (seg.coordinates === null) {
      assert.equal(seg.locationStatus, 'unlocated', `${seg.id} unlocated must set locationStatus`);
      unlocatedSegs.push(seg.id);
      continue;
    }
    if (!withinMapBounds(seg, bounds)) {
      assert.equal(seg.locationStatus, 'out-of-bounds', `${seg.id} out-of-bounds must set locationStatus`);
      outOfBoundsSegs.push(seg.id);
      continue;
    }
    const anchor = seg.planningLocation?.anchor;
    assert(anchor, `${seg.id} missing anchor`);
    assert.equal(typeof anchor.id, 'number', `${seg.id} anchor.id must be number`);
    assert.equal(typeof anchor.nodeId, 'number', `${seg.id} anchor.nodeId must be number`);
    assert.notEqual(anchor.nodeId, anchor.id, `${seg.id} nodeId !== wayId`);
    const way = wayMap.get(anchor.id);
    assert(way, `${seg.id} way ${anchor.id} exists in frozen network`);
    assert(way.nodes.includes(anchor.nodeId), `${seg.id} nodeId ${anchor.nodeId} belongs to way ${anchor.id}`);
    const nodeCoord = nodeMap.get(anchor.nodeId);
    assert(nodeCoord, `${seg.id} nodeCoord exists`);
    const dist = haversineMeters(seg.coordinates, nodeCoord);
    assert(dist <= 300, `${seg.id} anchor distance ${dist.toFixed(1)}m > 300m`);

    assert(router.graph.nodes.has(anchor.nodeId), `${seg.id} nodeId ${anchor.nodeId} in router graph`);
    const snaps = nearestRoadSnaps(router, seg.coordinates, 250);
    assert(snaps.length > 0, `${seg.id} must snap to road within 250m`);
    onMapPlaces.push({ id: seg.id, coordinates: seg.coordinates });
  }

  assert.equal(onMapPlaces.length, 165, '165 on-map segments (108 unique map stops)');
  assert.equal(outOfBoundsSegs.length, 29, '29 out-of-bounds segments (诏安x8 + 石码x6 + 漳浦x2 + 东山x3 + 角美x10)');
  assert.equal(unlocatedSegs.length, 8, '8 unlocated segments');

  // All-pairs route check across all 18 on-map places
  let routedPairs = 0;
  for (let i = 0; i < onMapPlaces.length; i++) {
    for (let j = i + 1; j < onMapPlaces.length; j++) {
      const route = findFoodRoadRoute(router, onMapPlaces[i].coordinates, onMapPlaces[j].coordinates);
      assert.equal(route && route.status, 'ready', `Route failed between ${onMapPlaces[i].id} and ${onMapPlaces[j].id}`);
      routedPairs++;
    }
  }

  const catalogs = await allCityCatalogs(root);
  assert(catalogs.some((c) => c.cityId === 'zhangzhou'), 'zhangzhou in allCityCatalogs');

  return { sources: validated.sources.length, segments: allSegs.length, onMap: onMapPlaces.length, outOfBounds: outOfBoundsSegs.length, routedPairs, totalCities: catalogs.length };
});

const outPath = path.join(root, '../output/research/zhangzhou/zhangzhou-data-qa-20261205.json');
await mkdir(path.dirname(outPath), { recursive: true });
const passedCount = checks.filter((c) => c.passed).length;
await writeFile(outPath, JSON.stringify({ checkedAt: new Date().toISOString(), passed: passedCount, total: checks.length, checks }, null, 2) + '\n');
console.log(`\nSummary: ${passedCount}/${checks.length} checks passed.`);
if (passedCount !== checks.length) process.exit(1);
