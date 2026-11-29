# 昆明（`kunming`）前置地理与路网底座核验记录（2026-11-29）

## 1. 工作区隔离与基础约定

- **独立 worktree 路径**：`map-base/.local/worktrees/kunming`（主工作区保留给扬州并行任务与 8791 端口，零触碰）
- **工作分支**：`codex/city-kunming-prep`（基于最新 12 城主线 `origin/main` 提交 `f0513b0`，含扬州 PR #17）
- **城市 ID（`cityId`）**：`kunming`
- **来源前缀（`sourceId`）**：`km-`（格式：`km-<作者拼音>-<作品数字ID>`，仅限小写字母/数字/连字符）
- **高德城市代码（`amapCityCode`）**：`530100`
- **说明**：在接入首批 8 条探店视频核对 OSM 坐标时，发现西山脚下「茶马花街」（`102.619792`）与经开区「昆明喜来登酒店」（`102.79058`）紧邻初版边界外仅 20m / 58m，遂将主城边界由 `[102.62, 24.94, 102.79, 25.1]` 同步微扩至 **`[102.61, 24.94, 102.8, 25.1]`** 并刷新全套底图、地形与 OSM 拓扑路网（呈贡区马金铺总店仍保留真实坐标标为范围外）。

---

## 2. 昆明主城边界与初始 3D 镜头参数

配置文件：[city-profile.json](../../../map-base/data/cities/kunming/city-profile.json)

- **边界（`bounds`，WGS84）**：`[102.61, 24.94, 102.8, 25.1]`（东西约 19.2 km × 南北约 17.8 km）
- **初始中心（`center`）**：`[102.7088, 25.0415]`（昆明老街 · 南屏街核心区）
- **3D 镜头**：`zoom: 15.5`，`pitch: 52°`，`bearing: -15°`，`minZoom: 11.5`，`maxZoom: 19`
- **区域标签**：`春城主城 · 翠湖滇池`
- **覆盖范围**：翠湖/文化巷/圆西路、昆明老街/景星街、南屏街、南强街巷、篆新农贸市场、大观商业城/大观楼、茶马花街、双桥夜市（关上双桥村）、董家湾、官渡古镇、小板桥、牛街庄、滇池海埂大坝/海埂公园/民族村、昆明站及同德广场等核心片区。

---

## 3. 3D 矢量底图、道路索引与地形高程清单（最终微扩版）

### 3.1 Protomaps 3D 矢量底图（`kunming.pmtiles`）
- **上游构建**：`https://build.protomaps.com/20261129.pmtiles`（版本 `4.15.2`，`osmReplicationTime: 2026-11-29T04:00:00Z`）
- **本地产物**：[kunming.pmtiles](../../../map-base/data/cities/kunming/kunming.pmtiles)（经 `pmtiles verify` 通过）
- **精确字节数**：`5,437,600` 字节（约 5.19 MiB）
- **SHA256**：`439372363f6fd239824daa3cbb5cc27bfc1b88d54f95cd96129e4d583639d4f1`
- **清单与元数据**：[source-manifest.json](../../../map-base/data/cities/kunming/source-manifest.json)、[tile-metadata.json](../../../map-base/data/cities/kunming/tile-metadata.json)

### 3.2 道路搜索索引与瓦片审计（`roads-index.json` / `data-audit.json`）
- **生成命令**：`node scripts/index-roads.mjs --city kunming`
- **z15 瓦片完整率**：`323 / 323`（`everyRequestedTilePresent: true`）
- **道路片段**：`6,987` 条（命名 `3,050`，未命名 `3,937`），归并为 **`988` 组命名道路**
- **3D 建筑多边形片段**：`10,351` 个（其中含正向高度属性 `1,456` 个）
- **代表性道路抽检**：`北京路`、`人民中路`、`东风西路`、`南屏街`、`护国路`、`滇池路` 全部精确命中，4/4 审计项通过。

### 3.3 Tilezen Terrarium DEM 地形瓦片（`terrain/`）
- **生成命令**：`python scripts/prepare-terrain.py --city kunming`
- **缩放层级**：`z11`–`z13`，共 **`97` 张 PNG 瓦片**，总计 `3,736,650` 字节（约 3.56 MiB）
- **清单校验**：[terrain-manifest.json](../../../map-base/data/cities/kunming/terrain-manifest.json)，97/97 张瓦片精确字节数与 SHA256 全部复核通过。

---

## 4. 真实 OSM 拓扑沿路路网与 A* 连通性实测

- **原始数据**：Geofabrik 云南省 `yunnan-261128.osm.pbf`（`https://download.geofabrik.de/asia/china/yunnan.html`，留存 `.local/` 不进 Git）
  - 精确字节数：`95,204,938` 字节，官方 MD5 `594da229ee479acbee752c3a10e48522`，SHA256 `2187384799b8da9029d1e0a0081e2dfb5d23e410d2b9a24c40d433068d8ea661`
- **生成命令**：`python scripts/prepare-food-road-network.py --city kunming --pbf .local/yunnan-261128.osm.pbf --source-date 2026-11-28 --sha256 2187384799b8da9029d1e0a0081e2dfb5d23e410d2b9a24c40d433068d8ea661 --url https://download.geofabrik.de/asia/china/yunnan.html`
- **冻结路网产物**：[food-road-network.json](../../../map-base/data/cities/kunming/food-road-network.json)
  - 精确字节数：`8,947,110` 字节（约 8.53 MiB）
  - SHA256：`4d052bb1dea8af47172f0cb44093a5a30cfc3c7791e4c94934d17028ce4ed3cc`
  - 原始 OSM 节点数：`134,886`，原始 OSM 道路数：`22,544`
  - `.gitattributes` 已显式锁定 `food-road-network.json` 与 `food-road-network-manifest.json` 为 `text eol=lf`（0 CRLF）
- **A* 连通性实测**：首批 51 个在图分段（49 处去重在图点位）100% 绑定主连通分量真实整型 OSM `way`/`nodeId`（最大锚点距 `157 m`），与主城中心双向 A* 路由 100% `ready`、0 断路点；网外点 `[100.0, 24.0]` 返回 `0` 吸附。完整首批视频接入与验收记录见 [kunming-city-prep-20261129.md](kunming-city-prep-20261129.md)。
