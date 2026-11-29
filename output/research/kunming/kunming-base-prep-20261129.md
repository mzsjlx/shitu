# 昆明（`kunming`）前置地理与路网底座核验记录（2026-11-29）

## 1. 工作区隔离与基础约定

- **独立 worktree 路径**：`map-base/.local/worktrees/kunming`（主工作区保留给扬州并行任务与 8791 端口，零触碰）
- **工作分支**：`codex/city-kunming-prep`（基于最新 12 城主线 `origin/main` 提交 `f0513b0`，含扬州 PR #17）
- **城市 ID（`cityId`）**：`kunming`
- **来源前缀（`sourceId`）**：`km-`（格式：`km-<作者拼音>-<作品数字ID>`，仅限小写字母/数字/连字符）
- **高德城市代码（`amapCityCode`）**：`530100`
- **当前阶段状态**：**昆明前置 3D 底图、地形、真实 OSM 拓扑路网与空骨架全部就绪**；尚未收到用户探店视频链接，`video-library.json` 保持 `rights.status: "pending-user-confirmation"` 与 `sources: []`，且暂未写入 `map-base/config/cities.json`。

---

## 2. 昆明主城边界与初始 3D 镜头参数

配置文件：[city-profile.json](../../../map-base/data/cities/kunming/city-profile.json)

- **边界（`bounds`，WGS84）**：`[102.62, 24.94, 102.79, 25.1]`（东西约 17.1 km × 南北约 17.8 km）
- **初始中心（`center`）**：`[102.7088, 25.0415]`（昆明老街 · 南屏街核心区）
- **3D 镜头**：`zoom: 15.5`，`pitch: 52°`，`bearing: -15°`，`minZoom: 11.5`，`maxZoom: 19`
- **区域标签**：`春城主城 · 翠湖滇池`
- **覆盖范围**：翠湖/文化巷/圆西路、昆明老街/景星街、南屏街、南强街巷、篆新农贸市场、大观商业城/大观楼、双桥夜市（关上双桥村）、官渡古镇、滇池海埂大坝/海埂公园/民族村、昆明站及同德广场等核心片区。

### 核心片区 OSM WGS84 坐标对照（Nominatim 实测）

| 核心片区 / 地标 | WGS84 经纬度 `[lon, lat]` | 是否在 `bounds` 内 |
| --- | --- | :---: |
| 翠湖公园 | `[102.702518, 25.051492]` | 是 |
| 文化巷 | `[102.697163, 25.055962]` | 是 |
| 圆西路 | `[102.703263, 25.057498]` | 是 |
| 昆明老街 | `[102.707512, 25.042855]` | 是 |
| 景星街 | `[102.706909, 25.040975]` | 是 |
| 南屏街 | `[102.708505, 25.039005]` | 是 |
| 南强街 | `[102.712610, 25.037748]` | 是 |
| 篆新农贸市场 | `[102.690951, 25.039813]` | 是 |
| 大观商业城 | `[102.695752, 25.045387]` | 是 |
| 大观楼 | `[102.674361, 25.030281]` | 是 |
| 昆明站 | `[102.720287, 25.018662]` | 是 |
| 双桥村（双桥夜市） | `[102.732269, 25.007660]` | 是 |
| 官渡古镇 | `[102.755470, 24.959934]` | 是 |
| 海埂大坝 | `[102.649460, 24.975857]` | 是 |
| 海埂公园 | `[102.659173, 24.962730]` | 是 |
| 云南民族村 | `[102.658099, 24.969155]` | 是 |
| 同德昆明广场 | `[102.721006, 25.071486]` | 是 |

---

## 3. 3D 矢量底图、道路索引与地形高程清单

### 3.1 Protomaps 3D 矢量底图（`kunming.pmtiles`）
- **上游构建**：`https://build.protomaps.com/20261129.pmtiles`（版本 `4.15.2`，`osmReplicationTime: 2026-11-29T04:00:00Z`）
- **本地产物**：[kunming.pmtiles](../../../map-base/data/cities/kunming/kunming.pmtiles)（经 `pmtiles verify` 通过）
- **精确字节数**：`5,223,002` 字节（约 4.98 MiB）
- **SHA256**：`d3531c0996bf1911c32191c6e7140f9e0ea1c5b1f2c1f66c529b6a72258732d2`
- **清单与元数据**：[source-manifest.json](../../../map-base/data/cities/kunming/source-manifest.json)、[tile-metadata.json](../../../map-base/data/cities/kunming/tile-metadata.json)

### 3.2 道路搜索索引与瓦片审计（`roads-index.json` / `data-audit.json`）
- **生成命令**：`node scripts/index-roads.mjs --city kunming`
- **z15 瓦片完整率**：`289 / 289`（`everyRequestedTilePresent: true`）
- **道路片段**：`6,643` 条（命名 `2,930`，未命名 `3,713`），归并为 **`953` 组命名道路**
- **3D 建筑多边形片段**：`9,695` 个（其中含正向高度属性 `1,453` 个）
- **代表性道路抽检**：`北京路`、`人民中路`、`东风西路`（另有 `南屏街`、`景星街`、`翠湖南路`、`滇池路`、`广福路` 均已验证存在），4/4 审计项全部通过。

### 3.3 Tilezen Terrarium DEM 地形瓦片（`terrain/`）
- **生成命令**：`python scripts/prepare-terrain.py --city kunming`
- **缩放层级**：`z11`–`z13`，共 **`90` 张 PNG 瓦片**，总计 `3,485,815` 字节（约 3.32 MiB）
- **清单校验**：[terrain-manifest.json](../../../map-base/data/cities/kunming/terrain-manifest.json)，90/90 张瓦片精确字节数与 SHA256 全部复核通过。

---

## 4. 真实 OSM 拓扑沿路路网与 A* 连通性实测

### 4.1 原始 PBF 来源与路网产物
- **原始数据**：Geofabrik 云南省 `yunnan-261128.osm.pbf`（`https://download.geofabrik.de/asia/china/yunnan.html`，保存在工作区 `.local/yunnan-261128.osm.pbf`，不进 Git）
  - 精确字节数：`95,204,938` 字节
  - 官方 MD5：`594da229ee479acbee752c3a10e48522`（校验一致）
  - SHA256：`2187384799b8da9029d1e0a0081e2dfb5d23e410d2b9a24c40d433068d8ea661`
- **生成命令**：`python scripts/prepare-food-road-network.py --city kunming --pbf .local/yunnan-261128.osm.pbf --source-date 2026-11-28 --sha256 2187384799b8da9029d1e0a0081e2dfb5d23e410d2b9a24c40d433068d8ea661 --url https://download.geofabrik.de/asia/china/yunnan.html`
- **冻结路网产物**：[food-road-network.json](../../../map-base/data/cities/kunming/food-road-network.json)
  - 精确字节数：`8,318,020` 字节（约 7.93 MiB）
  - SHA256：`efec9c5874c56443a9d06b4a9a1cc3369a2d19e33c86822553ae6676cc65ac74`
  - 原始 OSM 节点数：`124,172`，原始 OSM 道路数：`21,424`（真实正整型 `way.id` 与所属 `nodeId`）
  - 路由图规模：`107,867` 条路由分段，主连通分量占比 **`92.41%`**（`99,679` 段）
- **LF 行尾锁定**：根目录 `.gitattributes` 已显式添加 `food-road-network.json` 与 `food-road-network-manifest.json` 的 `text eol=lf` 规则，两份文件已实测 **0 CRLF** 且字节数与 SHA256 与清单 100% 一致。

### 4.2 跨片区双向 A* 沿路路由实测（10/10 双向通过）

| 起点 | 终点 | 去程沿路距离 | 回程沿路距离 | 起/终点垂足吸附 |
| --- | --- | ---: | ---: | --- |
| 翠湖公园 | 南屏街 | `2,109 m` | `2,109 m` | `2 m / 0 m` |
| 昆明老街 | 篆新农贸市场 | `2,251 m` | `2,251 m` | `6 m / 2 m` |
| 篆新农贸市场 | 大观楼 | `2,163 m` | `2,163 m` | `2 m / 4 m` |
| 南强街 | 双桥夜市（双桥村） | `4,564 m` | `4,564 m` | `0 m / 28 m` |
| 双桥夜市（双桥村） | 官渡古镇 | `7,683 m` | `7,683 m` | `28 m / 3 m` |
| 大观楼 | 滇池海埂大坝 | `7,568 m` | `7,568 m` | `4 m / 2 m` |
| 滇池海埂大坝 | 官渡古镇 | `12,028 m` | `12,028 m` | `2 m / 3 m` |
| 文化巷 | 同德昆明广场 | `3,711 m` | `3,711 m` | `0 m / 78 m` |
| 翠湖公园 | 滇池海埂大坝 | `11,247 m` | `11,247 m` | `2 m / 2 m` |
| 翠湖公园 | 官渡古镇 | `13,836 m` | `13,836 m` | `2 m / 3 m` |

- 网外点 `[100.0, 24.0]`（250 m 阈值内）实测返回 `0` 吸附，符合不跨网臆造连线的约束。

---

## 5. 空骨架文件清单与后续待办

- [food-records.json](../../../map-base/data/cities/kunming/food-records.json)：`records: []`
- [video-library.json](../../../map-base/data/cities/kunming/video-library.json)：`rights.status: "pending-user-confirmation"`，`confirmedOn: null`，`sources: []`
- [video-map-contexts.json](../../../map-base/data/cities/kunming/video-map-contexts.json)：`contexts: []`，`reviews: []`（已通过 `validateVideoMapContexts` 校验）
- [video-posters.json](../../../map-base/data/cities/kunming/video-posters.json)：`segments: {}`
- `map-base/config/cities.json`：保持未修改（`activeCity: "chongqing"`，暂不注册空城市骨架）
- **下一步（待用户发送昆明抖音探店链接）**：逐条核验原片、精准分店切分与实测 FFprobe、绑定主连通分量真实 OSM 锚点、截取实拍封面、注册 `config/cities.json`、按源打包 `< 1 GiB` 并上传公开 Release、完成无 `.local` 干净构建与 4 视口（1440/390/320/736）浏览器端到端强断言后提交正式 PR。
