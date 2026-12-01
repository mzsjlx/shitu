# 安顺（`anshun`）阶段 1+2 闭环交付与验收记录（2026-12-01）

## 1. 工作区、主线同步与交付状态

- **独立隔离工作树**：`e:\antigravty项目\美食地图\map-base\.local\worktrees\anshun`（严守同目录多窗口隔离约定，未改动根目录工作区与昆明 worktree，预览端口固定 `8793`）
- **工作分支**：`codex/city-anshun-prep`（基于最新 13 城 `origin/main` 提交 `1f4f255`，含广州 PR #19）
- **城市 ID 与来源前缀约定**：
  - `cityId`：`anshun`
  - `sourceId` 前缀：`as-`（格式：`as-<作者拼音>-<作品数字ID>`）
  - 高德城市代码（`amapCityCode`）：`520400`
- **当前状态**：**第一批 7 份用户提供的抖音安顺探店作品已通过全部 10 条 PR 准入红线核验**，完成主仓独立公开 Release `media-2026-12-01-anshun` 14/14 附件上线与全量服务端 SHA256 digest 校验、双代表包远端真实下载与隔离空目录导入复测、14 城无 `.local` 干净新检出构建（1,405 张封面 0 丢失、0 脏文件）、10/10 数据校验与 18/18 真实浏览器端到端强断言，提交正式 PR 等待主线审阅。

---

## 2. 第一批内容统计（按规范分开列明）

| 统计维度 | 数值 | 说明 |
| --- | ---: | --- |
| 作品数（`sources`） | **7** | 全部来自用户提供的 7 条抖音分享链接，原片均已核实 1080p `H.264 + AAC` 并固化本地 SHA256 |
| 独立作者数 | **7** | 盗月社食遇记、你的大馋猪、卷毛尼莫、记得按吃饭洛、章鱼zy、AAA阿珅在干饭、wow醒哥 |
| 非 2026 年旧片数量 | **2** | 盗月社食遇记（`2025-11-28`，9 段）与 AAA阿珅在干饭（`2025-12-20`，5 段），全部 14 个分段均已补齐 `原片发布于 2025-...（非今年拍摄）...（待确认）` `footageNote` |
| 单店分段总数（`segments`） | **59** | 全部按回看门头/字幕/地址卡的真实门店精准切分，59/59 经 FFprobe 实测 `H.264 + AAC`；59 张实拍原片封面经整图目视审查后入仓 |
| 去重后地点总数 | **46** | 含 27 个在图去重点位 + 1 个范围外定位点 + 18 个无明确地址的纯视频库条目 |
| 在图点位数（`bounds` 内） | **27** | 40 个在图分段经 `placeId` 归并为 27 个地图点位，100% 绑定同一主连通分量真实整型 OSM `way`/`nodeId`（`nodeId !== wayId`、`way.nodes.includes(nodeId)`，最大节点偏距 `150.4m <= 250m`，`351/351` 点对双向 A* 100% 全连通） |
| 范围外分段数（`out-of-bounds`） | **1** | **平坝红艳清真餐馆（红豆牛肉火锅）**（平坝区 `[106.252, 26.422]`），按规范保留真实 WGS84 坐标留视频库不强行夹回 |
| 未定位纯视频库分段数（`unlocated`） | **18** | 未露明确门店地址或流动摊（如凤翥酒楼、无名烧烤、莫姨妈卷粉、活油烙锅、36.8元自助烤小肠、屯堡灌汤猪脚、刘二牛旁烤鸡皮等），诚实设 `coordinates: null` 留视频库不造点 |
| 跨博主同店归并处数 | **8** | 4 博主共点 **1** 处（**何记裹卷（小十字分店）**）；3 博主共点 **3** 处（**杨记牛杂（花鸟市场小卖铺内）**、**黔府豆米火锅野菜馆（南马店）**、**龙老太味全夺夺粉（国际佳缘总店）**）；2 博主共点 **4** 处（小芳砂锅凉粉、旺客隆吴先生油炸小吃、陈记小吃油炸鸡蛋糕与隔壁油炸粑稀饭、宫鼎茶（小十字顾府街店）） |

---

## 3. 安顺地理底座与冻结路网清单

- **城市边界 (`bounds`)**：`[105.86, 26.19, 106.0, 26.29]`，初始 3D 镜头中心 `[105.9325, 26.2485]`、`zoom: 15.5`、`pitch: 52`、`bearing: -15`，覆盖安顺西秀主城（安顺古城/儒林路/顾府街好吃街、文庙、虹山湖、民主路、中华东西南北路、南水路、南马广场、塔山广场、黄果树大街、花鸟市场及学院路片区）
- **3D 矢量底图 (`anshun.pmtiles`)**：Protomaps 提取，`1,366,471` 字节，SHA256 `d999e5380a1b81b3c84e80d0b6d46761cf9afa4f34f5b692dc18e4fd7ef80926`，`pmtiles verify` 通过，z15 瓦片 `154/154` 完整，`72` 条命名道路分组（含儒林路、顾府街、中华东路、黄果树大街等）
- **地形高程 (`terrain/`)**：Tilezen Terrarium DEM `z11`–`z13`，`83` 张 PNG 瓦片（`3,658,663` 字节），83/83 SHA256 全量匹配 `terrain-manifest.json`
- **原始 OSM 拓扑沿路路网 (`food-road-network.json`)**：
  - 源文件：Geofabrik 贵州省原始 OSM PBF `guizhou-261129.osm.pbf`（`29,273,578` 字节，MD5 `50057e47c29f8a8f5544843857d4ed06` 官方匹配，SHA256 `6d0a72b2d680597633d3e63e1bd6ce029f3bf4bf33b6cdb67a7e502b6fba655b`）
  - 产物：`545,419` 字节，严格 **LF**（`.gitattributes` 显式锁定 `text eol=lf`），SHA256 `596b2ff0b19d09793087342827f8412dd89a956eb2c544de4888214ef563fbbd`；`8,646` 节点、`1,034` 条道路，主连通分量 `6,943/7,751`（`89.58%`）
  - 清单：`food-road-network-manifest.json`（`891` 字节，严格 **LF**，SHA256 `7289cd9fa9f1e424ac05b36e027d1c20b8b5d59349281eac56e3757a830e2afc`）
- **周边上下文**：`map-base/data/cities/anshun/video-map-contexts.json`（合规空集，零 404 请求）

---

## 4. 公开 Release 核验与验收范围边界

- **公开 Release**：[media-2026-12-01-anshun](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-01-anshun)（Release ID：`464786459`）
- **全量服务端 API 分页核对范围**：分页拉取全部 **14/14 附件**（7 个 `.zip` + 7 个 `.zip.json`，7 个 ZIP 精确总计 **`2,596,715,495` 字节 ≈ `2.42 GiB`**，全部单包严格 `< 1 GiB`），14/14 确认 `state = uploaded`、0 `starter`，服务端 `sha256` digest、精确字节数、片段数与 [media-bundles.json](../../../map-base/data/media-bundles.json)（现 **16 套 Release / 494 条来源**）0 偏差（详见 [anshun-release-audit-20261201.json](anshun-release-audit-20261201.json)）。
- **远端实际下载与隔离导入抽样范围**：从公开 Release 下载链接实际下载 **2 个代表性 ZIP**（`as-zhangyuzy-7666086654034167205` `47,213,650` 字节 / 1 段、`as-aaaashenzaiganfan-7585848895294754091` `177,055,193` 字节 / 5 段，共 6 段切片），重新计算本地字节数与 SHA256 与索引精确一致；对全部 6 段 MP4 执行 FFprobe 流核验（6/6 均为 `h264 + aac` 且与 `video-library-assets.json` 时长偏差 `0.000s`）；在全新无 `.local` 隔离工作树实测 `media:import --city anshun` 首次新增（`newFiles: 3 / 11`）、重复导入幂等（`newFiles: 0`）、错城 `--city chongqing` 拒绝与截断断包拒绝（详见 [anshun-remote-import-qa-20261201.json](anshun-remote-import-qa-20261201.json)）。**核验边界说明**：以上代表全量 14/14 服务端 digest 核验 + 2 包（6 段）远端真实下载导入，不冒充对全部 `2.42 GiB` / 7 包完成全量回拉或验证旧包自动升级。

| `sourceId` | 作者 | 发布日期 | 片段数 | ZIP 字节数 | SHA256（前 16 位） | Release 状态 |
| --- | --- | --- | ---: | ---: | --- | --- |
| `as-aaaashenzaiganfan-7585848895294754091` | AAA阿珅在干饭 | 2025-12-20 | 5 | 177,055,193 | `fef2dcfad5b36193` | `uploaded` |
| `as-daoyuesheshiyuji-7577614489533680959` | 盗月社食遇记 | 2025-11-28 | 9 | 811,412,716 | `b2bcb6bf9d00a293` | `uploaded` |
| `as-jideanchifanluo-7590600558592874664` | 记得按吃饭洛 | 2026-01-02 | 15 | 472,520,881 | `9b0c3d4632295fdf` | `uploaded` |
| `as-juanmaonimo-7663108553414275505` | 卷毛尼莫 | 2026-07-16 | 18 | 356,989,172 | `ac81d33980a86850` | `uploaded` |
| `as-nidedachanzhu-7628930459170567626` | 你的大馋猪 | 2026-04-15 | 10 | 298,457,194 | `096913016473ca08` | `uploaded` |
| `as-wowxingge-7648901355326803234` | wow醒哥 | 2026-06-08 | 1 | 433,066,689 | `5e56634282611d21` | `uploaded` |
| `as-zhangyuzy-7666086654034167205` | 章鱼zy | 2026-07-24 | 1 | 47,213,650 | `88c5aa3c7575ffd1` | `uploaded` |

---

## 5. 实际执行的验收命令与结果

1. **14 城全量构建与跨城零污染**：`npm.cmd run build`、`git diff --name-only origin/main` → 安顺 `59 local clips, 59 posters`，全站 `1,405 posters`（既有 13 城 1,346 张零丢失，全库 `14` 城目录 ID 零冲突），保持 `activeCity: "chongqing"`，公共源码 `map-base/src/*` 与既往 13 城 `video-library-assets.json` 0 改动。
2. **数据与全连通校验**：`node scripts/review-anshun-data.mjs` → **10/10 PASS**（含 14 城目录无冲突、`video-library-assets.json` LF 归一化 `catalogSHA256` 一致性、40/40 整型 OSM 锚点与 `351/351` 点对双向 A* 路由全通、`media-bundles.json` 7/7 一致性）。
3. **真实浏览器 4 视口端到端强断言**：`PREVIEW_URL=http://127.0.0.1:8793 python scripts/review-anshun-browser.py` → **18/18 PASS**（报告 [anshun-browser-qa-20261201.json](anshun-browser-qa-20261201.json)，全部 6 张截图已保存至 `screenshots/` 并目视核验）：
   - `1440×960`（`0.6673`）、`390×844`（`0.6667`）、`320×680`（`0.6667`）、`736×414`（`0.6684`）四视口浮窗均在视口内且媒体面积占比严格 **≥ 2/3**；
   - 首播双采样实播推进（`dt = 0.888s && !paused`），切店与 `Escape` 关闭均严格通过旧 `<video>` 引用 `paused && !hasSrc` 断言；
   - 四博主同店 **何记裹卷（小十字分店）**（4 博主页签）博主 1 实播推进（`0.895s`）→ 切博主 2 后旧引用严格停音去源 → 博主 2 实播推进（`0.907s`）→ `Escape` 关闭后严格停音去源；
   - 3 站路线（何记裹卷 → 朋来干面馆 → 龙老太味全夺夺粉）「直线约 2.0 公里 ↔ 沿路约 2.2 公里（分段徽标 1.5 公里 + 710 米）」零断路切换；
   - 视频库 7 博主页签与搜索「平坝」（范围外条目诚实保留）、街道模式搜索「顾府」（顾府街）、离线单页 `preview-anshun.html`（27 卡）/`videos-anshun.html`/`places-anshun.html`、安顺 ↔ 重庆（81 卡 / `wants=0`）↔ 广州（60 卡 / `wants=0`）↔ 安顺（27 卡）零串台，0 页面/控制台/HTTP 4xx/5xx 错误。
4. **无 `.local` 媒体的全新 detached worktree 复测**：在不含 `.local` 的全新临时 `git worktree`（基线 `5c265c0`）中校验冻结路网 `0 CRLF` 与字节/SHA256，执行 `npm.cmd ci && npm.cmd run build` 验证 14 城 `1,405` 张封面 0 丢失、工作区 0 脏文件、`review-anshun-data.mjs` **10/10 PASS**，并在 Chrome 烟测验证 27 张美食卡片封面全加载且浮窗正常提示「视频待同步」，随后清理临时 worktree。
