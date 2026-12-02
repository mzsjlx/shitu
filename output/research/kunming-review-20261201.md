# 昆明 PR #18 接收端独立复核与合并记录（2026-12-01 / 2026-12-02 合入）

## 结论与合并状态

昆明分支 `codex/city-kunming-prep`（两批累计交付提交 `e06f90c73803c0b1dcffff35b9c2f47c329aa582`，[PR #18](https://github.com/mzsjlx/shitu/pull/18)）经接收端独立全项复核一次通过（0 阻塞项、0 冲突），已在独立集成 worktree 以标准非快进合并（`62a5ba2`）合入 `origin/main`，成为主线第 **14 座城市**（同日顺次集成第 15 城安顺 PR #20 后构成 15 城基线）。根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 独立复核证据（`e06f90c`）

1. **基线同步、源码隔离与历史清洁度**：
   - 基于 13 城 `origin/main`（`1f4f255`，含广州 PR #19），GitHub 实测 `mergeable: true / clean`，本地 `git merge-tree` `0` 冲突；新增 `419` 个 Git 对象，`output/research/kunming/` 共 19 文件、`6.93 MB`（0 原始 MP4 / Cookie / 垃圾文件）；
   - `map-base/src/*`、公共脚本与既往 13 城文件 `0` 改动；`cities.json` 保持 `activeCity: "chongqing"` 且完整保留既有 13 城；`media-bundles.json` 追加 2 套 Release 与 22 条昆明来源（0 丢失/0 篡改）；`video-posters.json` 追加 129 张昆明实拍封面（`1,346 → 1,475`，0 丢失/0 篡改）；14 城全局 ID 0 冲突（并与安顺 PR #20 预核 15 城 0 冲突）；`.gitattributes` 锁定昆明路网 LF 且完整保留既有规则。
2. **冻结路网、OSM 锚点与目录元数据**：
   - `map-base/data/cities/kunming/food-road-network.json` 精确 `8,947,110` 字节（strict LF，SHA256 `4d052bb1dea8af47172f0cb44093a5a30cfc3c7791e4c94934d17028ce4ed3cc`，134,886 节点 / 22,544 条道路）；
   - 两批累计涵盖 **22 作品 / 20 位独立作者 / 129 段切片 / 118 处去重地点**：**95 条在图片段（84 处在图点，含 10 处跨博主同店归并）** 100% 绑定有效整型 OSM `way`/`nodeId`（最大节点偏距 `156.9m`），**95/95 落入同一主连通分量**；**2 处范围外**（`routeEligible: false`）与 **32 段未定位**（`coordinates: null`）均如实保留在视频库、不造点不夹边界；
   - 2024/2025 往年原片全部 13/13 分段补齐对应年份 `footageNote`；129/129 封面与索引哈希全匹配且 0 孤立封面；无 `.local` 媒体 14 城干净构建通过（`0 local clips, 1,475 posters`，0 脏文件），Windows 下 `review-kunming-data.mjs` `10/10 PASS`（合入 15 城主线后已将第 10 项城市数断言放宽为 `>= 14`）。
   - *非阻塞注记*：受框架 `build-video-library.mjs` 的 `!exists` 守卫影响，仓库内跟踪的 `map-base/data/cities/kunming/video-library-assets.json` 停留在首批 70 段快照，而 `npm run build` 每次都会动态生成完整 129 段的 `dist/data/cities/kunming/video-library-assets.json`，不影响运行与构建。
3. **两套公开 Release 44/44 分页核对与远端 4 包抽样实测**：
   - 分页核对 [media-2026-11-29-kunming](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-kunming)（ID `462317722`，16/16 `uploaded`，`1,229,230,971` B）与 [media-2026-11-30-kunming-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-kunming-batch2)（ID `463111184`，28/28 `uploaded`，`1,535,982,389` B），合计 **44/44** 附件（22 ZIP + 22 `.zip.json`，精确总计 **`2,765,213,360` 字节 ≈ `2.58 GiB`**）全部 `uploaded`、0 `starter`，22/22 与 `media-bundles.json` 0 偏差；
   - 接收端从两套公网 Release 实测下载 **4 个代表性 ZIP**（`km-laotaochangjianghu`、`km-dianbaojunjuncai`、`km-yuncheng`、`km-dachiyikou`，共 13 段切片 / 约 126 MB），4/4 本地 SHA256 精确一致，13/13 MP4 经 FFprobe 实测均为 `h264 + aac`；空目录首次隔离导入（`newFiles: 3 / 3 / 21 / 3`）、重复导入幂等（`newFiles: 0`）、错城 `--city chongqing` 拒绝及带媒体构建（`0` 脏文件）全部通过。
4. **独立浏览器 E2E 强断言（11/11 PASS）**：
   - 84 张昆明在图美食卡、`amapCityCode: "530100"`；跨批次双博主实播切换（`昆明君悦酒店·烁庭自助餐厅`）、切店与 `Escape` 关闭均严格通过旧 `<video>` 引用 `paused && !hasSrc` 断言；2024 年老片提示正常呈现；4 视口浮窗媒体占比均 `>= 2/3` 且在视口内；直线 ↔ 沿路切换、离线单页 `preview-kunming.html`（84 卡）与既往 4 城跨城切换零串台，`0 pageerror`。

## 验证范围边界

- 两套 Release 的全部 **22 个 ZIP 与 22 份 `.zip.json`**（44/44 `uploaded`）完成了 GitHub API 分页枚举与服务端 SHA256 / 字节数 / 片段集合比对。
- 本地实际远端下载、重算 SHA256、FFprobe 流核验、隔离导入（含重复导入 `newFiles: 0` 与错城拒绝）与浏览器实播覆盖上述 **4 个跨批次代表包（13 段切片）**，不冒充对全部 `2.58 GiB` / 22 包完成全量本地下载。
- 接收端临时审计脚本与下载样本留存于本机 `.local/reviews/`，不随 Git 提交。
