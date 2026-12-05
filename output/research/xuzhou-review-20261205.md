# 徐州 PR #21 接收端独立复核与合并记录（2026-12-05）

## 结论与合并状态

徐州分支 `codex/city-xuzhou-prep`（全 7 批交付提交 `0a1787800a1b860d4371511538d9b182cad5380e`，[PR #21](https://github.com/mzsjlx/shitu/pull/21)）经接收端独立全项复核一次通过（0 阻塞项、0 索引瑕疵），并在独立集成 worktree 基于最新 16 城 `origin/main`（`79bc2ee`，含南昌 PR #16）按城市/ID 无损合并 5 处多城增量文件，以标准非快进合并（`e5f5e92`）合入 `origin/main`，成为主线第 **17 座城市**。

合入后主线包含 **17 座城市**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州、广州、昆明、安顺、南昌、徐州。根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 独立复核证据（`0a17878`）

1. **基线同步、源码隔离与 17 城全局去重**：
   - 基于 15 城 `046ce20` 仅 3 笔干净提交（新增 `346` 个 Git 对象），`map-base/src/*`、公共脚本与其余 15 城数据/封面 `0` 改动，`activeCity: "chongqing"` 保持不变；与刚更新的 16 城 `origin/main`（`79bc2ee`）仅在 5 个多城共享追加文件（`.gitattributes`、`PROJECT-STATUS.md`、`cities.json`、`media-bundles.json`、`video-posters.json`）存在预期冲突；
   - 预核并实测 **17 城全局 ID**（`829` 个 `sourceId`、`1,853` 个 `segmentId`）**`0` 冲突**；`output/research/xuzhou/` 共 25 文件、`5.19 MB`（0 原始 MP4 / Cookie / 垃圾文件），`PROJECT-STATUS.md` 纯净 UTF-8 无控制字符。
2. **冻结路网、OSM 锚点与目录元数据**：
   - `map-base/data/cities/xuzhou/food-road-network.json` 精确 `2,415,005` 字节（strict LF，SHA256 `b167f9acb3124c135253fa66f0121244445a78d9c69eaa2f38cda8ead8e6fa44`，`35,147` 节点 / `6,911` 条道路），`.gitattributes` 锁定两条徐州路网 LF；`xuzhou.pmtiles`（675/675 瓦片）与 137 张 Terrarium DEM 瓦片全部 SHA256 一致；
   - 全 7 批累计涵盖 **49 作品 / 49 位独立作者 / 61 段切片 / 61 张实拍封面 / 60 处去重地点**：**60 条在图片段（59 处在图点，含 `袁姐烧烤（津浦东路店）` 双博主同店归并）** 100% 绑定同一主连通分量（`14318671654`）真实整型 OSM `way`/`nodeId`（最大节点偏距仅 **`0.1m`**，`1,711/1,711` 对双向 A* 全连通）；**1 段待定位**（`一方晶点烧烤`，诚实标 `coordinates: null` 留库）+ `0` 范围外；
   - 49/49 来源发布日期与抖音 ID 时间戳 0 跨年偏差，2025 往年原片 `footageNote` 0 遗漏；61/61 封面与索引哈希全匹配、0 孤立封面。
3. **公开 Release 98/98 分页核对与远端 4 包抽样实测**：
   - 分页核对 [media-2026-12-03-xuzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-03-xuzhou)（ID `467910789`），**98/98 附件**（49 ZIP + 49 `.zip.json`，精确总计 **`6,311,444,598` 字节 ≈ `5.88 GiB`**，全部单包 `< 1 GiB`）全部 **`uploaded`**、0 `starter`，49/49 条目 `name` / 字节数 / 服务端 SHA256 digest / 片段数 / URL 与 `media-bundles.json` 0 偏差；
   - 接收端从公网 Release 实测下载 **4 个代表性 ZIP**（`xz-zaoxiaoyu21` 七批摆摊 11.7 MB / 1 段、`xz-zhangtongxue` 2025 老片 28.6 MB / 1 段、`xz-cange` 袁姐烧烤博主 2 80.4 MB / 1 段、`xz-ichrislee` 袁姐烧烤博主 1 含 10 店合集 215.4 MB / 10 段，共 `352,464,312` 字节 ≈ `336.1 MiB` / 13 段），4/4 本地 SHA256 精确一致，13/13 MP4 经 FFprobe 实测均为 `h264 + aac`（`bundle.json` 含实测 `probe` 输出，时长偏差 `0.000s`）；空目录首次隔离导入（`newFiles: 3 / 3 / 3 / 21`）、重复导入幂等（`newFiles: 0`）、错城 `--city chongqing` 拒绝及带媒体重建（`13 local clips, 61 posters`，0 脏文件）全部通过。
4. **独立浏览器 E2E 强断言（9/9 PASS）与实播目视复核**：
   - 59 张徐州在图卡片、`amapCityCode: "320300"`；双博主共点 `袁姐烧烤（津浦东路店）` `iChris-Lee` 实播 `+1.003s` → `灿哥逛徐州` 实播 `+1.004s` → 切店 2025 老片 `路家棉布地锅鸡`（2025 提示可见，`+1.003s`）→ 七批摆摊 `糟小鱼`（`+1.002s`）→ `Escape` 关闭，全部严格通过旧 `<video>` 引用 `hasRef && paused && !hasSrc` 断言；未导入店铺 `然然姐` 正常降级（`0.6683 >= 2/3`）；
   - 跨区 3 站行程切换 `直线约 26.8 公里` ↔ `沿路约 31.6 公里`；四视口（`1440×960` `0.6677`、`390×844` `0.6667`、`320×680` `0.6667`、`736×414` `0.6684`）严格满足 `>= 2/3` 且在视口内；跨城隔离（重庆 81 / 安顺 53 / 昆明 84 / 徐州 59，0 想去泄漏）；视频库 49 源 + 未定位「一方晶点烧烤」检索、街道模式「奔腾大道」检索及 `preview-xuzhou.html` / `videos-xuzhou.html` / `places-xuzhou.html` 全数通过；`0 pageerror`、`0 console_error`、`0` 真实 HTTP 4xx/5xx。
5. **17 城主线合入复验**：无 `.local` 媒体的 **17 城干净构建**（`0 local clips, 1,853 posters`，17 份 `preview-*.html` 齐全、工作区 0 脏文件）下，`review-xuzhou-data.mjs`（10/10）、`review-nanchang-data.mjs --require-bundles`（8/8）、`review-anshun-data.mjs`（10/10）全数通过。

## 验证范围边界

- Release `media-2026-12-03-xuzhou` 的全部 **49 个 ZIP 与 49 份 `.zip.json`**（98/98 `uploaded`）完成了 GitHub API 分页枚举与服务端 SHA256 / 字节数 / 片段集合比对。
- 本地实际远端下载、重算 SHA256、FFprobe 流核验、隔离导入（含重复导入 `newFiles: 0` 与错城拒绝）与浏览器实播覆盖上述 **4 个代表性来源包（13 段切片 / `336.1 MiB`）**，不冒充对全部 `5.88 GiB` / 49 包完成全量本地下载。
- 接收端临时审计脚本、下载样本与实播截图留存于本机 `.local/reviews/audit-20261205-xz/`，不随 Git 提交。
