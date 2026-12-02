# 昆明（`kunming`）阶段 1 闭环交付与验收记录（2026-11-29）

## 1. 工作区、主线同步与交付状态

- **独立工作树**：`e:\antigravty项目\美食地图\map-base\.local\worktrees\kunming`（全程与主工作区 `codex/city-yangzhou-prep` 及 `8791` 端口严格隔离，本地验证使用 `8792`–`8793` 端口）
- **工作分支**：`codex/city-kunming-prep`（基于最新 12 城 `origin/main` 提交 `f0513b0`，含扬州 PR #17）
- **城市 ID 与来源前缀约定**：
  - `cityId`：`kunming`
  - `sourceId` 前缀：`km-`（格式：`km-<作者拼音>-<作品数字ID>`）
  - 高德城市代码（`amapCityCode`）：`530100`
- **当前状态**：**首批 8 份用户提供的昆明抖音探店作品已通过全部 10 条 PR 准入红线核验**，完成公开 Release 16/16 附件上线与全量服务端 digest 分页核对、2 份代表性远端下载与隔离空目录导入幂等实测、13 城无 `.local` 干净新检出构建与浏览器 UI 复测、10/10 数据校验与 18/18 浏览器端到端强断言，准备通过正式 PR 合入 `mzsjlx/shitu` `main`（分支待审阅合入，尚未宣称已合入主线）。

---

## 2. 首批内容统计（按规范分开列明）

| 统计维度 | 数值 | 说明 |
| --- | ---: | --- |
| 作品数（`sources`） | **8** | 全部来自用户提供的 8 条抖音分享链接，原片字节数与上游 `data_size` 100% 一致（记录见 [batch1_intake.json](batch1_intake.json)） |
| 独立作者数 | **8** | 喵酱饿了、盈盈吃不饱🍖、逛吃小猪猪、迪迪仔didi、给小刘留一口、小兰的云南旅行日记、智哥-、老饕尝江湖 |
| 2025 年旧片数量 | **2** | 逛吃小猪猪（2025-10-08）、迪迪仔didi（2025-12-09），全部分段均已补齐 `2025年原视频` `footageNote` |
| 单店分段总数（`segments`） | **70** | 全部按真实门店/街区内容精准切分，实测 FFprobe `h264 + aac`，70 张实拍原片封面全部入仓（全站封面库增至 **1,352 张**） |
| 去重后地点总数 | **68** | 49 个在图去重点位 + 1 个范围外去重点位 + 18 个未露完整店名/流动摊的纯视频库条目 |
| 在图点位数（`bounds` 内） | **49** | 51 个在图分段归并为 49 个地图点位，51/51（100%）绑定同一主连通分量（`13354085086`）真实整型 OSM `way`/`nodeId`（最大锚点距 `156.9 m`，0 孤立断路） |
| 范围外分段数 | **1** | 邱记老坛酸菜牛肉火锅（马金铺总店）（`[102.804355, 24.788485]`，位于呈贡马金铺，超当前主城南界，诚实标 `locationStatus: "out-of-bounds"` 留存视频库，不强行夹回边界） |
| 未定位纯视频库分段数 | **18** | `coordinates: null`（`locationStatus: "unmapped-no-address"`：喵酱饿了 12 段、盈盈吃不饱🍖 5 段、智哥- 流动地摊 1 段），诚实留存视频库不造点 |
| 跨博主归并处数 | **2** | 双桥夜市（给小刘留一口 + 小兰的云南旅行日记）、董家湾小吃街（喵酱饿了 + 小兰的云南旅行日记），按 `placeId` 共点并保留各自原片片段 |

---

## 3. 昆明地理底座与冻结路网清单

- **城市边界 (`bounds`)**：`[102.61, 24.94, 102.8, 25.1]`（涵盖翠湖/文化巷、昆明老街、南屏街、南强街巷、篆新农贸市场、大观、茶马花街、双桥夜市、官渡古镇、滇池海埂及东城商圈），中心 `[102.7088, 25.0415]`，`zoom: 15.5`，`pitch: 52°`，`bearing: -15°`
- **3D 矢量底图 (`kunming.pmtiles`)**：Protomaps `20261129.pmtiles`，`5,437,600` 字节，SHA256 `439372363f6fd239824daa3cbb5cc27bfc1b88d54f95cd96129e4d583639d4f1`，z15 瓦片 `323/323`（`988` 组命名道路、`10,351` 建筑多边形片段、其中 `1,456` 含正向高度）
- **地形高程 (`terrain/`)**：Tilezen Terrarium DEM `z11`–`z13`，`97` 张 PNG 共 `3,736,650` 字节，97/97 逐张 SHA256 核验通过
- **原始 OSM 拓扑沿路路网 (`food-road-network.json`)**：
  - 源文件：Geofabrik `yunnan-261128.osm.pbf`（`95,204,938` 字节，MD5 `594da229ee479acbee752c3a10e48522`，SHA256 `2187384799b8da9029d1e0a0081e2dfb5d23e410d2b9a24c40d433068d8ea661`）
  - 产物：`8,947,110` 字节，严格 **LF**（`.gitattributes` 显式锁定 `text eol=lf`），SHA256 `4d052bb1dea8af47172f0cb44093a5a30cfc3c7791e4c94934d17028ce4ed3cc`；`134,886` 节点，`22,544` 条道路，`115,836` 路由分段（主连通分量 `13354085086` 含 `106,468` 段）
- **周边上下文**：`map-base/data/cities/kunming/video-map-contexts.json`（合规空集，零 404 请求）

---

## 4. 公开 Release 核验与验收范围边界

- **公开 Release**：[media-2026-11-29-kunming](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-kunming)（Release ID：`462317722`）
- **全量服务端 API 分页核对范围**：分页核对全部 **16/16 附件**（8 个 `.zip` + 8 个 `.zip.json`，ZIP 精确总计 `1,229,230,971` 字节，约 `1.14 GiB`，全部单包 `< 1 GiB`，其中超长 4K 源 `yingyingchibubao` 使用 `FOODCITY_CRF=26` 压制至 `343,731,343` 字节），均确认 `state = uploaded`、0 `starter`，且 16/16 附件的服务端 `sha256` digest、精确字节数、片段数与 [media-bundles.json](../../../map-base/data/media-bundles.json)（全库现 15 套 Release / 488 条来源）0 偏差（完整审计见 [release-audit-20261129.json](release-audit-20261129.json)）。
- **远端实际下载与隔离导入抽样范围**：从公开 Release 链接实际下载 2 个代表性 ZIP（`km-laotaochangjianghu-7686060104436717033` `47,705,130 B` / 10 片段；`km-xiaolanyunnan-7621752106882524539` `78,828,374 B` / 8 片段），重新计算本地字节数与 SHA256 与清单 100% 一致，并在全新隔离空媒体目录实测 `media:import --city kunming` 首次导入（`newFiles: 21` / `17`）、重复导入幂等（`newFiles: 0` / `0`）以及错城导入 `--city chongqing` 被明确拒绝（完整记录见 [remote-import-test-20261129.json](remote-import-test-20261129.json)）。**核验边界说明**：以上代表全量 16/16 服务端 digest 核验 + 2 包（18 段切片）远端实际下载与全新空目录隔离导入，不等同于重新从公网全量回拉全部 `1.14 GiB` 或测试历史旧版素材升级。

| `sourceId` | 作者 | 发布日期 | 片段数 | ZIP 字节数 | SHA256（前 16 位） | Release 状态 |
| --- | --- | --- | ---: | ---: | --- | --- |
| `km-miaojiangele-7700587903411481061` | 喵酱饿了 | 2026-10-25 | 14 | 127,552,046 | `af557e17ba77456e` | `uploaded` |
| `km-yingyingchibubao-7625988609283849123` | 盈盈吃不饱🍖 | 2026-04-07 | 25 | 343,731,343 | `faca00796cd0df4d` | `uploaded` |
| `km-guangchixiaozhuzhu-7558678990500777242` | 逛吃小猪猪 | 2025-10-08 | 1 | 222,290,942 | `d71de0083f8a89ba` | `uploaded` |
| `km-didizaididi-7581801731781807418` | 迪迪仔didi | 2025-12-09 | 10 | 107,194,889 | `1b36762d8ec0ff5e` | `uploaded` |
| `km-geixiaoliuliuyikou-7636280004591053243` | 给小刘留一口 | 2026-05-08 | 1 | 196,749,954 | `348fbbe66662a907` | `uploaded` |
| `km-xiaolanyunnan-7621752106882524539` | 小兰的云南旅行日记 | 2026-03-27 | 8 | 78,828,374 | `69cfc32cc9a5f5e8` | `uploaded` |
| `km-zhige-7657096271396502777` | 智哥- | 2026-06-30 | 1 | 105,178,293 | `fd7599a6276994f0` | `uploaded` |
| `km-laotaochangjianghu-7686060104436717033` | 老饕尝江湖 | 2026-09-16 | 10 | 47,705,130 | `759a9dd4dcc8e29f` | `uploaded` |

---

## 5. 实际执行的验收命令与结果

1. **13 城全量构建与跨城零污染**：`npm.cmd run build`、`git diff --name-only origin/main` → 昆明 `70 local clips, 70 posters`，全站 13 城 `701` 个来源 / `1,352` 张封面（既有 12 城 1,282 张零丢失），`activeCity` 保持 `"chongqing"`，公共源码 `map-base/src/*` 与其他 12 城 `video-library-assets.json` 0 改动。
2. **数据与全连通校验**：`node scripts/review-kunming-data.mjs` → **10/10 PASS**（含 13 城全局 ID 无冲突、51/51 在图片段整型 OSM 锚点与双向 A* 路由、70/70 封面 SHA256、`media-bundles.json` 8/8 一致性）。
3. **真实浏览器端到端强断言**：`python scripts/review-kunming-browser.py`（端口 `8792`）→ **18/18 PASS**（报告 [kunming-browser-qa-20261129.json](kunming-browser-qa-20261129.json) 与 6 张截图已逐张人工目视确认）：
   - `1440×960`（`0.6683`）、`390×844`（`0.6673`）、`320×680`（`0.6673`）、`736×414`（`0.6684`）四视口浮窗均严格在视口内且媒体占比 **≥ 2/3**；
   - 双采样实播时间推进（`dt >= 0.3s && !paused`），切店、双博主切换（双桥夜市 2 片段）、`Escape` 关闭均严格通过旧 `<video>` 引用 `hasRef && paused && !hasSrc` 断言；
   - 3 站「直线（`14.7 公里`）↔ 沿路（`18.1 公里`）」真实切换与 5 枚沿路距离徽标通过，离线单页 `preview-kunming.html`、`videos-kunming.html`、`places-kunming.html`、道路搜索（`北京`）、视频库 8 博主标签与搜索（`米线`）及重庆/扬州/昆明跨城切换全数通过，0 页面/控制台/HTTP 4xx-5xx 错误。
4. **无 `.local` 媒体的干净新检出构建与 UI 复测**：在不含 `.local` 原片/剪辑的全新临时 detached worktree 检出中校验 `food-road-network.json` 严格 LF（`8,947,110` 字节，SHA256 `4d052bb1...`），执行 `npm.cmd ci && npm.cmd run build` 验证 13 城 `1,352` 张封面 0 丢失、工作区 0 脏文件、`review-kunming-data.mjs` 10/10 PASS，并以真实 Chrome 访问验证 49 张在图卡片渲染、0 破损封面、无本地视频时诚实展示待同步提示（不显示假播放按钮）、0 HTTP 错误。
