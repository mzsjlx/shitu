# 扬州（`yangzhou`）阶段 1 闭环交付与验收记录（2026-11-29）

## 1. 工作区、主线同步与交付状态

- **工作目录**：`e:\antigravty项目\美食地图`
- **工作分支**：`codex/city-yangzhou-prep`（已无冲突快进同步至最新 11 城 `origin/main` 提交 `c1264bd`，含泉州 PR #15）
- **城市 ID 与来源前缀约定**：
  - `cityId`：`yangzhou`
  - `sourceId` 前缀：`yz-`（格式：`yz-<作者拼音>-<作品数字ID>`）
  - 高德城市代码（`amapCityCode`）：`321000`
- **当前状态**：**第一批 7 份抖音探店作品已通过全部 10 条 PR 准入红线核验**，完成公开 Release 14/14 附件上线与服务端 digest 校验、远端下载与隔离导入幂等实测、12 城无 `.local` 干净构建、10/10 数据校验与 18/18 浏览器端到端强断言，准备通过正式 PR 合入 `mzsjlx/shitu` `main`。

---

## 2. 第一批内容统计（按规范分开列明）

| 统计维度 | 数值 | 说明 |
| --- | ---: | --- |
| 作品数（`sources`） | **7** | 全部来自用户提供的 7 条抖音分享链接，原片字节数与上游 `data_size` 100% 一致 |
| 独立作者数 | **7** | 记得按吃饭洛、恩恩的地图、小宇一口炫、HOLA小测佬、戚老板样子要有、苹果味星星🍏、盈盈吃不饱🍖 |
| 2025 年旧片数量 | **3** | HOLA小测佬（2025-09-21）、戚老板样子要有（2025-03-30）、盈盈吃不饱🍖（2025-07-26），全部分段已补齐 `2025年原视频` `footageNote` |
| 单店分段总数（`segments`） | **80** | 全部按真实门店内容精准切分，含 H.264+AAC 实测 FFprobe 与 80 张实拍原片封面 |
| 去重后地点总数 | **56** | 含 46 个在图去重点位 + 10 个未露完整店名/外卖/流动摊的纯视频库条目 |
| 在图点位数（`bounds` 内） | **46** | 70 个在图分段归并为 46 个地图点位，100% 绑定主连通分量真实整型 OSM `way`/`nodeId`（最大锚点距 218 m，0 孤立断路） |
| 范围外分段数 | **0** | 第一批已定位门店均位于扬州核心城区 `bounds` 内 |
| 未定位纯视频库分段数 | **10** | `coordinates: null`，诚实留存视频库不造点 |
| 跨博主归并处数 | **21** | 含 **3 处三博主合用同一点**（永兴炸鸡、玉器街豆腐卷、樊记火烧店）与 18 处双博主同店归并 |

---

## 3. 扬州地理底座与冻结路网清单

- **城市边界 (`bounds`)**：`[119.35, 32.35, 119.49, 32.44]`，中心 `[119.4316, 32.3936]`（文昌阁核心区），`zoom: 15.5`，`pitch: 52°`，`bearing: -15°`
- **3D 矢量底图 (`yangzhou.pmtiles`)**：Protomaps `20261126.pmtiles`，`2,197,955` 字节，SHA256 `ef444c915aa82bfe7ba4237b4b6e1413978cc9c5e7f04eea8077072e6deed638`，z15 瓦片 `154/154`（412 组命名道路、9,770 建筑多边形片段）
- **地形高程 (`terrain/`)**：Tilezen Terrarium DEM `z11`–`z13`，`78` 张 PNG 共 `2,050,125` 字节
- **原始 OSM 拓扑沿路路网 (`food-road-network.json`)**：
  - 源文件：Geofabrik `jiangsu-261125.osm.pbf`（`80,810,244` 字节，SHA256 `df534cfeb4c253e93b8a0a4dc177524a3fac74f6bdfb887b0c282e52fb09d10b`）
  - 产物：`1,025,110` 字节，严格 **LF**（`.gitattributes` 锁定），SHA256 `b08e878c7bf43e71fae5dc4a9d827f001233fea00db139d647b71fad014b876b`；`13,856` 节点，`3,447` 条道路，`13,378` 路由分段（主连通分量 `12,795` 段）
- **周边上下文**：`map-base/data/cities/yangzhou/video-map-contexts.json`（合规空集，零 404 请求）

---

## 4. 公开 Release 核验与验收范围边界

- **公开 Release**：[media-2026-11-29-yangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-yangzhou)（Release ID：`462141344`）
- **全量服务端 API 分页核对范围**：分页核对全部 **14/14 附件**（7 个 `.zip` + 7 个 `.zip.json`，ZIP 共 `2,450,654,995` 字节，约 `2.28 GiB`，全部单包 `< 1 GiB`），均确认 `state = uploaded`、0 `starter`，且 14/14 附件的服务端 `sha256` digest、精确字节数、片段数与 [media-bundles.json](../../../map-base/data/media-bundles.json) 0 偏差（完整审计见 [release-audit-20261129.json](release-audit-20261129.json)）。
- **远端实际下载与隔离导入抽样范围**：从公开 Release 下载链接实际抽样下载代表性 ZIP，重新计算本地字节数与 SHA256 与清单一致，并在全新隔离空媒体目录实测 `media:import --city yangzhou` 首次导入与重复导入幂等（`newFiles: 0`）。（本抽样代表远端可下载与隔离导入验证，不等同于重新从公网全量回拉 2.28 GiB 或验证历史旧版升级。）

| `sourceId` | 作者 | 片段数 | ZIP 字节数 | SHA256（前 16 位） | Release 状态 |
| --- | --- | ---: | ---: | --- | --- |
| `yz-jideanchifanluo-7687984686039190847` | 记得按吃饭洛 | 18 | 597,934,182 | `9062474d7324d426` | `uploaded` |
| `yz-enendeditu-7687540999098723252` | 恩恩的地图 | 3 | 140,222,657 | `97170312d46f87c7` | `uploaded` |
| `yz-xiaoyuyikouxuan-7624108866884880305` | 小宇一口炫 | 21 | 258,251,355 | `959fb7d5af70b8c3` | `uploaded` |
| `yz-holaxiaocelao-7552361985225100583` | HOLA小测佬 | 3 | 225,064,353 | `837f04fb28d37e31` | `uploaded` |
| `yz-qilaoban-7487374948118416680` | 戚老板样子要有 | 3 | 189,183,837 | `ad4493ce3fe84702` | `uploaded` |
| `yz-pingguoweixingxing-7665001553099707899` | 苹果味星星🍏 | 1 | 51,098,589 | `8de953ec731aeb1d` | `uploaded` |
| `yz-yingyingchibubao-7531318727658081570` | 盈盈吃不饱🍖 | 31 | 928,900,039 | `4c44a143a78fe0bc` | `uploaded` |

---

## 5. 实际执行的验收命令与结果

1. **12 城全量构建与跨城零污染**：`npm.cmd run build`、`git diff --name-only origin/main` → 扬州 `80 local clips, 80 posters`，全站 `1,282 posters`（既有 11 城 1,202 张零丢失），公共源码 `map-base/src/*` 与其他 11 城 `video-library-assets.json` 0 改动。
2. **数据与全连通校验**：`node scripts/review-yangzhou-data.mjs` → **10/10 PASS**（含 12 城目录无冲突、全量整型 OSM 锚点与双向路由、`media-bundles.json` 7/7 一致性）。
3. **真实浏览器端到端强断言**：`python scripts/review-yangzhou-browser.py` → **18/18 PASS**（报告 [yangzhou-browser-qa-20261128.json](yangzhou-browser-qa-20261128.json)）：
   - `1440×960`（`0.6677`）、`390×844`（`0.6667`）、`320×680`（`0.6667`）、`736×414`（`0.6684`）四视口浮窗均在视口内且媒体占比 **≥ 2/3**；
   - 双采样实播时间推进（`dt >= 0.3s && !paused`），切店、三博主切换（永兴炸鸡 3 片段）、`Escape` 关闭均严格通过旧 `<video>` 引用 `paused && !hasSrc` 断言；
   - 多站「直线 ↔ 沿路」真实切换通过，离线单页 `preview-yangzhou.html`、`videos-yangzhou.html`、`places-yangzhou.html`、道路搜索（`文昌`）、视频库搜索（`火烧`）及重庆/郑州/扬州跨城切换全数通过，0 控制台/网络错误。
4. **无 `.local` 媒体的干净新检出构建**：在不含 `.local` 原片/剪辑的新临时检出目录中校验 `food-road-network.json` LF 字节与 SHA256，执行 `npm.cmd ci && npm.cmd run build` 验证 12 城 1,282 张封面 0 丢失且工作区 0 脏文件。
