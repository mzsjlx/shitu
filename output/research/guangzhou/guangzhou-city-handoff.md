# 广州（`guangzhou`）阶段 1 闭环交付与验收记录（2026-11-29）

## 1. 工作区、主线同步与交付状态

- **工作目录**：`C:\Users\ASUS\.gemini\antigravity\scratch\shitu`
- **工作分支**：`codex/city-guangzhou-prep`（已无冲突同步至最新 12 城 `origin/main` 提交 `f0513b0`，含扬州 PR #17）
- **城市 ID 与来源前缀约定**：
  - `cityId`：`guangzhou`
  - `sourceId` 前缀：`gz-`（格式：`gz-<作者拼音>-<作品数字ID>`）
  - 高德城市代码（`amapCityCode`）：`440100`
- **当前状态**：**第一批 7 份抖音探店作品已通过全部 10 条 PR 准入红线核验**，完成主仓公开 Release 14/14 附件上线与服务端 SHA256 digest 校验、远端抽样下载与隔离导入幂等实测、13 城无 `.local` 干净构建、10/10 数据校验与 15/15 真实浏览器端到端强断言，准备通过正式 PR 合入 `mzsjlx/shitu` `main`。

---

## 2. 第一批内容统计（按规范分开列明）

| 统计维度 | 数值 | 说明 |
| --- | ---: | --- |
| 作品数（`sources`） | **7** | 全部来自用户提供的 7 条抖音分享链接，原片已完整固化本地 SHA256 |
| 独立作者数 | **7** | 大兵饿了、西蛮几ozz、妮妮吃饭记、喵酱饿了、帕尼尼🥪（YAYA）、汁汁冰激凌、快乐小鸭梨 |
| 2025 年旧片数量 | **1** | 快乐小鸭梨（`2025-03-14`），全部 7 个分段均已补齐 `2025年视频 · 营业情况待确认` `footageNote` |
| 单店分段总数（`segments`） | **64** | 全部按真实门店内容切分，含 `H.264 + AAC` 编码切片与 64 张实拍原片封面 |
| 去重后地点总数 | **63** | 含 60 个在图去重点位 + 3 个未公开确切店名门牌的纯视频库条目 |
| 在图点位数（`bounds` 内） | **60** | 61 个在图分段归并为 60 个地图点位，100% 绑定主连通分量真实整型 OSM `way`/`nodeId`（最大锚点距 `14.2m`，`1,770/1,770` 点对双向全连通） |
| 范围外分段数 | **0** | 第一批已定位门店均位于广州核心城区 `bounds` 内 |
| 未定位纯视频库分段数 | **3** | `gz-zhizhi-7711684160512335077` 中 3 段未露明确店名/门牌（村里夜茶排档、海鲈鱼鱼生店、脆皮烧鹅店），诚实设 `coordinates: null` 留存视频库不造点 |
| 跨博主归并处数 | **1** | **岭南颂·手工点心茶楼**（`喵酱饿了` + `汁汁冰激凌` 双博主同店归并共点） |

---

## 3. 广州地理底座与冻结路网清单

- **城市边界 (`bounds`)**：`[113.22, 23.055, 113.43, 23.175]`，中心 `[113.268, 23.122]`（越秀北京路/文明路核心区），涵盖荔湾西关上下九/西华路/陈家祠、越秀北京路/惠福路/德政路/小北、海珠江南西/昌岗/南洲/琶洲、天河体育西/珠江新城/粤垦路至三溪商圈
- **3D 矢量底图 (`guangzhou.pmtiles`)**：Protomaps `20261123.pmtiles`，`8,118,104` 字节，SHA256 `bc3832fc24182d693af178b93ab7da393fd1be0a5281179c757ab52b756434d8`，z15 瓦片 `260/260`
- **地形高程 (`terrain/`)**：Tilezen Terrarium DEM `z11`–`z13`，`89` 张 PNG 瓦片，SHA256 全量匹配 `terrain-manifest.json`
- **原始 OSM 拓扑沿路路网 (`food-road-network.json`)**：
  - 源文件：Geofabrik 广东 OSM PBF 广州裁切源 `guangzhou-osm.pbf`（SHA256 `15b7008111f4c16aaf300f366ae25cfeee17b430a3c270ea931295ce406be23b`）
  - 产物：`11,217,190` 字节，严格 **LF**（`.gitattributes` 显式锁定），SHA256 `6c76f9a4aac239c6f4429e8b9d6f1b6dd51d37548274c974a6d88bc71ffa7cb5`；`159,807` 节点、`34,170` 条道路，跨珠江桥梁拓扑真实接通
- **周边上下文**：`map-base/data/cities/guangzhou/video-map-contexts.json`（合规空集，零 404 请求）

---

## 4. 公开 Release 核验与验收范围边界

- **公开 Release**：[media-2026-11-29-guangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-guangzhou)（Release ID：`462385214`）
- **全量服务端 API 分页核对范围**：分页核对全部 **14/14 附件**（7 个 `.zip` + 7 个 `.zip.json`，7 个 ZIP 精确总计 **`1,646,416,852` 字节 ≈ `1.53 GiB`**，全部单包 `< 1 GiB`），均确认 `state = uploaded`、0 `starter`，且 14/14 附件的服务端 `sha256` digest、精确字节数、片段数与 [media-bundles.json](../../../map-base/data/media-bundles.json)（现 15 套 Release / 487 条来源）0 偏差（完整审计见 [guangzhou-release-audit-20261129.json](guangzhou-release-audit-20261129.json)）。
- **远端实际下载与隔离导入抽样范围**：从公开 Release 下载链接实际下载 **2 个代表性 ZIP**（`gz-panini-7692782965358093290` `79,107,677` 字节 / 5 段、`gz-miaojiangele-7674957630279914481` `86,120,798` 字节 / 8 段，共 13 段切片），重新计算本地字节数与 SHA256 与清单精确一致，对全部 13 段 MP4 执行 FFprobe 流核验（均为 `h264 + aac` 且与 `video-library-assets.json` 时长一致），并在全新无 `.local` 隔离工作树实测 `media:import --city guangzhou` 首次导入（`newFiles: 11 / 17`）、重复导入幂等（`newFiles: 0`）、错城 `--city chongqing` 拒绝与断包 SHA256 校验拦截（详见 [guangzhou-remote-import-qa-20261129.json](guangzhou-remote-import-qa-20261129.json)）。**核验边界说明**：以上代表全量 14/14 服务端 digest 核验 + 2 包（13 段）远端真实下载导入，不冒充对全部 `1.53 GiB` / 7 包完成全量本地回拉或验证历史旧版自动升级。

| `sourceId` | 作者 | 片段数 | ZIP 字节数 | SHA256（前 16 位） | Release 状态 |
| --- | --- | ---: | ---: | --- | --- |
| `gz-dabingele-7699435161259712675` | 大兵饿了 | 25 | 955,335,445 | `aaeb5d8c8cb0e6bc` | `uploaded` |
| `gz-ximanjiozz-7711007605205004361` | 西蛮几ozz | 1 | 103,996,004 | `bc79f2f227bdd7a5` | `uploaded` |
| `gz-ninichifanji-7711591007457009894` | 妮妮吃饭记 | 1 | 118,556,939 | `6c042850772a5863` | `uploaded` |
| `gz-miaojiangele-7674957630279914481` | 喵酱饿了 | 8 | 86,120,798 | `5b0c92dc51589098` | `uploaded` |
| `gz-panini-7692782965358093290` | 帕尼尼🥪（YAYA） | 5 | 79,107,677 | `63695a492917e144` | `uploaded` |
| `gz-zhizhi-7711684160512335077` | 汁汁冰激凌 | 17 | 218,993,126 | `e78d8a0bc2d4be33` | `uploaded` |
| `gz-kuailexiaoyali-7481591797471382842` | 快乐小鸭梨 | 7 | 84,306,863 | `33b1133ad2e31d84` | `uploaded` |

---

## 5. 实际执行的验收命令与结果

1. **13 城全量构建与跨城零污染**：`npm.cmd run build`、`git diff --name-only origin/main` → 广州 `64 local clips, 64 posters`，全站 `1,346 posters`（既有 12 城 1,282 张零丢失，全库 `700` 个 `sourceId` 零冲突），保持 `activeCity: "chongqing"`，公共源码 `map-base/src/*` 与既往 12 城文件 0 改动。
2. **数据与全连通校验**：`node scripts/review-guangzhou-data.mjs` → **10/10 PASS**（含 13 城目录无冲突、`video-library-assets.json` `catalogSHA256` 一致性、61/61 整型 OSM 锚点与 `1,770/1,770` 点对双向路由全通、`media-bundles.json` 7/7 一致性）。
3. **真实浏览器端到端强断言（`ego-browser`）**：**15/15 PASS**（报告 [guangzhou-browser-qa-20261129.json](guangzhou-browser-qa-20261129.json)）：
   - `1440×960`、`390×844`、`320×680`、`736×414` 四视口浮窗均在视口内且媒体面积占比严格 **≥ 2/3**；
   - `岭南颂·手工点心茶楼` 双博主页签（`喵酱饿了` / `汁汁冰激凌`）双采样实播推进（`dt >= 0.3s && !paused`），切博主、切店至 `达杨原味炖品`、`Escape` 关闭三次均严格通过旧 `<video>` 引用 `paused && !hasSrc` 断言；
   - 跨珠江多站「直线 ↔ 沿路」真实切换显示具体沿路公里数，离线单页 `preview-guangzhou.html`（60 卡）、`videos-guangzhou.html`（含未定位条目留库展示）、`places-guangzhou.html`、道路搜索（`西华路`）及重庆（81 卡）/成都（71 卡）/泉州（66 卡）/扬州（46 卡）跨城隔离全数通过。
4. **无 `.local` 媒体的干净新检出构建**：在不含 `.local` 原片/剪辑的全新隔离 `git worktree` 中校验 `food-road-network.json` LF 字节与 SHA256，执行 `npm.cmd run build` 验证 13 城 `1,346` 张封面 0 丢失且工作区 0 脏文件。
