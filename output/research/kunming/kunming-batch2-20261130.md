# 昆明（`kunming`）第二批扩充与 14 城无损同步闭环交付记录（2026-11-30）

## 1. 工作区、主线同步与交付状态

- **独立工作树**：`e:\antigravty项目\美食地图\map-base\.local\worktrees\kunming`（全程与主工作区 `codex/city-yangzhou-prep` 及 `8791` 端口严格隔离，本地验证使用 `8792` 端口）
- **工作分支**：`codex/city-kunming-prep`（已于 `380c3b4` 无损同步最新 13 城 `origin/main` 提交 `1f4f255`，含广州 PR #19，当前为 14 城兼容状态）
- **城市 ID 与来源前缀约定**：`cityId: "kunming"`，`sourceId` 前缀 `km-`，`amapCityCode: "530100"`
- **当前状态**：在首批 8 作品（70 段、49 在图点，已发布于 `media-2026-11-29-kunming`）基础上，新增用户提供的第二批 **14 条**昆明抖音探店链接并完成增量发布（`media-2026-11-30-kunming-batch2`），累计达 **22 作品 / 20 作者 / 129 片段 / 84 在图美食点**；全部 10 条 PR 准入红线、10/10 数据校验、18/18 四视口真实浏览器端到端强断言与无 `.local` 干净新检出 14 城构建均已通过，随 [PR #18](https://github.com/mzsjlx/shitu/pull/18) 待审阅合入 `main`（尚未宣称已合入主线）。

---

## 2. 累计内容统计（首批 + 第二批，按规范分开列明）

| 统计维度 | 累计数值 | 首批 + 第二批拆分与说明 |
| --- | ---: | --- |
| 作品数（`sources`） | **22** | 首批 8 + 第二批 14（全部来自用户提供链接，原片字节与上游一致，见 [batch1_intake.json](batch1_intake.json) 与 [batch2_intake.json](batch2_intake.json)） |
| 独立作者数 | **20** | 首批 8 位 + 第二批新增 12 位（老饕尝江湖跨批 2 条，云嘬嘬第二批 2 条） |
| 非 2026 年旧片数量 | **4** | 逛吃小猪猪（2025-10-08）、迪迪仔didi（2025-12-09）、葱花儿（2025-12-16）、减肥很南耶（2024-08-26），全部 **13/13** 旧片分段均已补齐对应年份 `footageNote` |
| 单店分段总数（`segments`） | **129** | 首批 70 + 第二批 59；**129/129** 实测 FFprobe `h264 + aac`（见 [ffprobe-audit-batch2-20261130.json](ffprobe-audit-batch2-20261130.json)），129 张实拍原片封面全部入仓（全站 14 城封面库增至 **1,475 张**） |
| 去重后地点总数 | **118** | 84 个在图去重点位 + 2 个范围外去重点位 + 32 个未露完整店名/流动摊的纯视频库条目 |
| 在图点位数（`bounds` 内） | **84** | 95 个在图片段归并为 **84** 个地图点位（首批 49 → 累计 84）；**95/95（100%）** 绑定同一主连通分量（`13354085086`）真实整型 OSM `way`/`nodeId`（最大锚点距 `156.9 m`，0 孤立断路） |
| 范围外分段数 | **2** | 邱记老坛酸菜牛肉火锅（马金铺总店）（`[102.804355, 24.788485]`）+ 蒜村43年老牛菜馆（茨坝蒜村）（`[102.740573, 25.131852]`），均保留真实 WGS84 坐标并诚实标 `locationStatus: "out-of-bounds"`，不强行夹回边界 |
| 未定位纯视频库分段数 | **32** | 首批 18 + 第二批 14（`coordinates: null`、`locationStatus: "unmapped-no-address"`），诚实留存视频库不造点 |
| 跨博主同店归并处数 | **10** | 董家湾小吃街、丁记面馆（凤凰巷）、味千多烘焙（双龙商场店）、段继美炸洋芋（盘龙小学旁）、萨尔瓦多（文化巷店）、豆香园（龙翔街店）、双桥夜市、昆明君悦酒店·烁庭自助餐厅、董家湾76号越南小卷粉、太小食堂（节孝巷翠湖店）；另含老饕尝江湖两期共探 `空之介和牛放题`，合计 **11 处**多片段点位 |

---

## 3. 公开 Release 增量发布与验收范围边界

首批 8 个 ZIP 未重打包，原样保留在第一套公开 Release；第二批 14 个 ZIP 增量发布至独立公开 Release：

1. **首批公开 Release**：[media-2026-11-29-kunming](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-kunming)（ID `462317722`）
   - 分页核对 **16/16** 附件（8 ZIP + 8 `.zip.json`，ZIP 精确总计 `1,229,230,971` 字节 ≈ `1.14 GiB`）全部 `uploaded`、0 `starter`，16/16 服务端 SHA256 0 偏差（[release-audit-20261129.json](release-audit-20261129.json)）；远端实测下载 2 包（18 段）并完成隔离导入与幂等校验（[remote-import-test-20261129.json](remote-import-test-20261129.json)）。
2. **第二批公开 Release**：[media-2026-11-30-kunming-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-kunming-batch2)（ID `463111184`）
   - 分页核对 **28/28** 附件（14 ZIP + 14 `.zip.json`，ZIP 精确总计 `1,535,982,389` 字节 ≈ `1.43 GiB`，单包最大 `277,912,281` 字节 ≈ `265 MiB`，全部 `< 1 GiB`）全部 `uploaded`、0 `starter`，28/28 服务端 SHA256 digest 与本地及 [media-bundles.json](../../../map-base/data/media-bundles.json)（全站现 **17 套 Release / 509 条来源**）0 偏差（完整审计见 [release-audit-batch2-20261130.json](release-audit-batch2-20261130.json)）。
   - **远端下载与隔离导入抽样范围**：从 `media-2026-11-30-kunming-batch2` 公开链接实际下载 2 个代表性 ZIP（`km-yuncheng-7628094774880596806` `12,920,254 B` / 1 段；`km-laotaochangjianghu-7686804743506839978` `62,888,153 B` / 10 段），校验本地字节数与 SHA256 与索引 100% 一致，并在全新隔离空目录实测 `media:import --city kunming` 首次导入（`newFiles: 3` / `21`）、重复导入幂等（`newFiles: 0` / `0`）以及错城导入 `--city chongqing` 被明确拒绝（[remote-import-batch2-20261130.json](remote-import-batch2-20261130.json)）。
3. **两批合计与边界说明**：两套 Release 累计 **44/44** 附件 `uploaded`（22 ZIP 精确总计 **`2,765,213,360` 字节 ≈ `2.58 GiB`**）。以上验收覆盖全量 44/44 服务端 digest 分页核对 + 4 包（29 段切片）远端真实下载与全新空目录隔离导入，不等同于公网全量回拉全部 `2.58 GiB` 或旧版本地库升级测试。

### 第二批 14 份素材包明细

| `sourceId` | 作者 | 发布日期 | 片段数 | ZIP 字节数 | SHA256（前 16 位） | Release 状态 |
| --- | --- | --- | ---: | ---: | --- | --- |
| `km-dachiyikou-7707628809684540918` | 大吃一口 | 2026-11-13 | 1 | 19,442,078 | `0666715f664adbe0` | `uploaded` |
| `km-yunzuozuo-7686705419892552902` | 云嘬嘬 | 2026-09-18 | 6 | 193,137,528 | `b765f7448bf07ece` | `uploaded` |
| `km-baisifutanyunnan-7680400354361646821` | 白私夫探云南 | 2026-09-01 | 1 | 29,658,807 | `8545d3c4cb8faa32` | `uploaded` |
| `km-yuncheng-7628094774880596806` | 雲城 | 2026-04-13 | 1 | 12,920,254 | `b098b452f668882f` | `uploaded` |
| `km-laotaochangjianghu-7686804743506839978` | 老饕尝江湖 | 2026-09-18 | 10 | 62,888,153 | `7bc6f3b4487be06c` | `uploaded` |
| `km-conghuaer-7584452339852315910` | 葱花儿 | 2025-12-16 | 1 | 64,948,411 | `fc85deeb15972fe7` | `uploaded` |
| `km-daweihenmang-7685326450207083802` | 大伟很忙（走全国） | 2026-09-15 | 1 | 141,505,363 | `85dcee02dca59e76` | `uploaded` |
| `km-xinxinshitang-7710125412403481563` | 鑫鑫食堂（日新村店） | 2026-11-20 | 1 | 47,692,902 | `fd6f29b3412efa82` | `uploaded` |
| `km-wangyueban-7704607923386008783` | 王月半🌊 | 2026-11-05 | 1 | 111,890,681 | `fd7bb09305189fe0` | `uploaded` |
| `km-dianbaojunjuncai-7632910125510191281` | 滇宝君君菜 | 2026-04-26 | 1 | 52,103,407 | `e5c2fac5570aced0` | `uploaded` |
| `km-wuxie-7712392090830867727` | 吴鞋 | 2026-11-26 | 11 | 277,912,281 | `e41b3007962a7ee7` | `uploaded` |
| `km-yizhikaizi-7690144605764996367` | 一支凯子 | 2026-09-27 | 18 | 214,034,768 | `5c9e167d13a13cf9` | `uploaded` |
| `km-yunzuozuo-7673773985250822911` | 云嘬嘬 | 2026-08-14 | 5 | 211,232,921 | `c427c10f4e674dbc` | `uploaded` |
| `km-jianfeihennanye-7407455684448619788` | 减肥很南耶 | 2024-08-26 | 1 | 96,614,835 | `885f1651a4fb9928` | `uploaded` |

---

## 4. 实际执行的验收命令与结果

1. **14 城全量构建与跨城零污染**：`npm.cmd run build`、`git diff --numstat origin/main` → 昆明 `129 local clips, 129 posters`，全站 14 城 `722` 个来源 / `1,475` 张封面（既有 13 城 1,346 张零丢失），`activeCity` 保持 `"chongqing"`，公共源码 `map-base/src/*` 与其他 13 城 `video-library-assets.json` 0 改动，5 份共享文件均 0 误删行、0 CRLF。
2. **129/129 本地切片 FFprobe 与旧片声明复核**：全部 129 条本地 MP4 均为有效 `h264 + aac`（总计 `1,474,150,690 B`），4 条 2024/2025 年旧片全部 13/13 分段均含对应年份 `footageNote`（见 [ffprobe-audit-batch2-20261130.json](ffprobe-audit-batch2-20261130.json)）。
3. **数据与主连通全通校验**：`node scripts/review-kunming-data.mjs` → **10/10 PASS**（14 城全局 ID 无冲突、95/95 在图片段整型 OSM 锚点与主连通分量双向 A* 路由、129/129 封面 SHA256、两套 Release 22/22 条目 `< 1 GiB` 一致性）。
4. **真实浏览器 4 视口端到端强断言**：`PREVIEW_URL=http://127.0.0.1:8792 python scripts/review-kunming-browser.py` → **18/18 PASS**（报告 [kunming-browser-qa-20261130.json](kunming-browser-qa-20261130.json)，桌面/路线/手机/横屏 84 点 3D 截图已人工目视核验）：
   - `1440×960`（`0.6683`）、`390×844`（`0.6673`）、`320×680`（`0.6673`）、`736×414`（`0.6684`）四视口浮窗媒体占比均 **≥ 2/3** 且完全在视口内；
   - 精确渲染 **84 张**昆明在图美食卡片，双采样实播推进（`dt = 1.0s`），切店、双博主切换（双桥夜市 2 片段）、`Escape` 关闭均严格满足旧 `<video>` 引用 `hasRef && paused && !hasSrc`；
   - 6 站「直线（`14.7 公里`）↔ 沿路（`18.1 公里`）」真实切换与 5 枚沿路距离徽标通过，离线单页 `preview-kunming.html`（84 卡）、`videos-kunming.html`、`places-kunming.html`、道路搜索（`北京`）、视频库 **22** 博主标签与搜索（`米线`）、重庆/扬州/广州/昆明四城切换全数通过，0 页面/控制台/HTTP 4xx-5xx 错误。
5. **无 `.local` 干净新检出构建复测**：在不含 `.local/` 的全新临时 detached worktree 检出最终提交后，复核 `food-road-network.json` 严格 LF / SHA256、执行 `npm.cmd ci && npm.cmd run build` 确认 14 城 `1,475` 张封面 0 丢失、工作区 0 脏文件、`review-kunming-data.mjs` **10/10 PASS**。
