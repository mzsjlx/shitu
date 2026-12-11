# 漳州 PR #22 接收端独立复核与合并记录（2026-12-11）

## 结论与合并状态

漳州分支 `codex/city-zhangzhou-prep`（第 1–13 批全量交付提交 `8418cee76b8eb051301fd3253c8503cd019385f6`，[PR #22](https://github.com/mzsjlx/shitu/pull/22)）经接收端独立全项复核一次通过（0 阻塞项、0 冲突），已在独立集成 worktree 基于最新 17 城 `origin/main`（`682b533`）以标准非快进合并（`2d3cb28`）合入 `origin/main`，成为主线第 **18 座城市**。

合入后主线包含 **18 座城市**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州、广州、昆明、安顺、南昌、徐州、漳州。根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 独立复核证据（`8418cee`）

1. **基线同步、源码隔离与 18 城防撞查重**：
   - 基于最新 17 城 `origin/main`（`682b533`，含徐州 PR #21）仅 2 笔干净提交（新增 `377` 个 Git 对象），GitHub 实测 `mergeable: true / clean`，本地 `git merge-tree` `0` 冲突；
   - `map-base/src/*`、公共脚本与其余 17 城数据/封面 `0` 改动，`activeCity: "chongqing"` 保持不变；来源 ID 统一采用 **`zhangzhou-`** 前缀，与郑州 `zz-` 彻底隔离；**18 城全局 ID**（`871` 个 `sourceId`、`2,055` 个 `segmentId`）**`0` 冲突**；`output/research/zhangzhou/` 共 10 文件 / `3.57 MB`（0 原始 MP4 / Cookie / 垃圾残留）。
2. **冻结路网、OSM 锚点与目录元数据**：
   - `map-base/data/cities/zhangzhou/food-road-network.json` 精确 `1,711,278` 字节（strict LF，SHA256 `6a5e87be36fabda41c6d660407b50e81994c2bd551c5f7859df548e2a1dace21`，`24,560` 节点 / `4,909` 条道路），`.gitattributes` 锁定两条漳州路网 LF；`zhangzhou.pmtiles`（117/117 瓦片）与 66 张 Terrarium DEM 瓦片全部 SHA256 一致；
   - 第 1–13 批累计涵盖 **42 作品 / 36 位独立作者 / 202 段切片 / 202 张实拍封面 / 142 处去重地点**（注：原交接说明笔误写成 145 处，实测按 `placeId` 去重精确为 `108 + 26 + 8 = 142` 处）：**165 条在图片段（108 处在图点，含 26 处跨博主同店归并，其中党校牛肉粉丝与当凤宫卤面各 7 博主共点、建国蚵煎/天添锅边糊/片仔癀草甘蔗汁各 5 博主共点）** 100% 绑定同一主连通分量（`14435400504`）真实整型 OSM `way`/`nodeId`（最大节点偏距 `144.5m`，`13,530` 对在图片段两两 A* 全通）；**26 处范围外县镇点位**（29 段，`locationStatus: "out-of-bounds"` 且 `routeEligible: false`）与 **8 段待定位**（`coordinates: null` / `unlocated`）均如实留库不造点；
   - 42/42 来源发布日期与抖音 ID 时间戳 0 跨年偏差，2023/2024/2025 往年原片全部分段补齐对应年份 `footageNote`；202/202 封面与索引哈希全匹配、0 孤立封面；`video-library-assets.json` 含 202 段且 LF 归一化 `catalogSHA256` 精确匹配。
3. **公开 Release 84/84 分页核对与远端 4 包抽样实测**：
   - 分页核对 [media-2026-12-07-zhangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-07-zhangzhou)（ID `472148540`），**84/84 附件**（42 ZIP + 42 `.zip.json`，精确总计 **`13,868,611,047` 字节 ≈ `12.92 GiB`**，全部单包 `< 1 GiB`）全部 **`uploaded`**、0 `starter`，42/42 条目 `name` / 字节数 / 服务端 SHA256 digest / 片段数 / URL 与 `media-bundles.json` 0 偏差；
   - 接收端从公网 Release 实测下载 **4 个跨年份代表性 ZIP**（`zhangzhou-kkkkki` 37.1 MB / 12 段 / 2025、`zhangzhou-yilishazi` 68.9 MB / 4 段 / 2023、`zhangzhou-jiaoshenmeliao` 119.4 MB / 7 段 / 2026、`zhangzhou-jideanchifanluo` 127.0 MB / 4 段 / 2024，共 `369,450,703` 字节 ≈ `352.4 MiB` / 27 段），4/4 本地 SHA256 精确一致，27/27 MP4 经 FFprobe 实测均为 `h264 + aac`（`bundle.json` 含实测 `probe` 输出，时长偏差 `0.000s`）；空目录首次隔离导入（`newFiles: 25 / 9 / 15 / 9`）、重复导入幂等（`newFiles: 0`）、错城 `--city chongqing` 拒绝及带媒体重建（`27 local clips, 202 posters`，0 脏文件）全部通过。
4. **独立浏览器 E2E 强断言（9/9 PASS）与实播目视复核**：
   - 108 张漳州在图卡片、`amapCityCode: "350600"`、18 城下拉齐全；5 博主共点 `漳州古城片仔癀草甘蔗汁` 未导入降级（`0.6677`）→ 2023 `一栗莎子` 实播 `+1.003s` → 2024 `记得按吃饭洛` 实播 `+1.003s` → 切店 2 博主 `宝珠园老牌沙嗲面` 2026 `叫什么廖`（`+1.006s`）→ 2025 `kkkkki`（`+1.002s`）→ `Escape` 关闭，四次切换/关闭均严格通过旧 `<video>` 引用 `hasRef && paused && !hasSrc` 断言；
   - 多站行程切换 `直线约 4.7 公里` ↔ `沿路约 6.5 公里`；四视口（`1440×960` `0.6677`、`390×844` `0.6667`、`320×680` `0.6667`、`736×414` `0.6684`）严格满足 `>= 2/3` 且在视口内；跨城隔离（重庆 81 / 郑州 140 / 南昌 89 / 徐州 59 / 漳州 108，0 想去泄漏）；视频库 42 源 + 范围外「石码」检索、街道模式「延安北路 / 延安南路」检索及 `preview-zhangzhou.html` / `videos-zhangzhou.html` / `places-zhangzhou.html` 全数通过；`0 pageerror`、`0 console_error`、`0` 真实 HTTP 4xx/5xx。
5. **18 城主线合入复验**：无 `.local` 媒体的 **18 城干净构建**（`0 local clips, 2,055 posters`，18 份 `preview-*.html` 齐全、工作区 0 脏文件）下，`review-zhangzhou-data.mjs`（7/7）、`review-xuzhou-data.mjs`（10/10）、`review-nanchang-data.mjs --require-bundles`（8/8）全数通过。

## 验证范围边界

- Release `media-2026-12-07-zhangzhou` 的全部 **42 个 ZIP 与 42 份 `.zip.json`**（84/84 `uploaded`）完成了 GitHub API 分页枚举与服务端 SHA256 / 字节数 / 片段集合比对。
- 本地实际远端下载、重算 SHA256、FFprobe 流核验、隔离导入（含重复导入 `newFiles: 0` 与错城拒绝）与浏览器实播覆盖上述 **4 个跨年份代表包（27 段切片 / `352.4 MiB`）**，不冒充对全部 `12.92 GiB` / 42 包完成全量本地下载。
- 接收端临时审计脚本、下载样本与实播截图留存于本机 `.local/reviews/audit-20261211-zz/`，不随 Git 提交。
