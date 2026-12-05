# 南昌 PR #16 接收端独立复核与合并记录（2026-12-05）

## 结论与合并状态

南昌分支 `codex/city-nanchang-prep`（累计 12 期扩充交付提交 `6dd2491c22ec78e15a8f3e0a4b1f18affee0e39d`，[PR #16](https://github.com/mzsjlx/shitu/pull/16)）经接收端独立全项复核通过（0 阻塞项），已在独立集成 worktree 基于最新 15 城 `origin/main`（`046ce20`）按城市/ID 无损合并 6 处多城/文档追加冲突，并以标准非快进合并（`97866e0`）合入 `origin/main`，成为主线第 **16 座城市**。

合入后主线包含 **16 座城市**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州、广州、昆明、安顺、南昌。根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 独立复核证据（`6dd2491`）

1. **基线集成、源码隔离与 16 城全局去重**：
   - 原分支基于旧 9 城基线 `a13549f`（27 提交、239 变更文件、`702` 个新 Git 对象），`map-base/src/*`、公共脚本与既往城市数据/封面 `0` 改动，`activeCity: "chongqing"` 保持不变；与当前 15 城 `origin/main`（`046ce20`）仅存在 6 处纯多城/文档追加冲突（`.gitattributes`、`CITY-AGENT-STARTER.md`、`PROJECT-STATUS.md`、`cities.json`、`media-bundles.json`、`video-posters.json`）；
   - 预核并实测 **16 城全局 ID**（`780` 个 `sourceId`、`1,792` 个 `segmentId`）**`0` 冲突**；`output/research/nanchang/` 27 文件 / `0.15 MB`（另 `output/playwright/nanchang/` 4 张多视口截图），0 原始 MP4 / Cookie / 过程垃圾残留，`PROJECT-STATUS.md` 纯净 UTF-8 无控制字符。
2. **跨赣江冻结路网、OSM 锚点与目录元数据**：
   - `map-base/data/cities/nanchang/food-road-network.json` 精确 `8,882,983` 字节（strict LF，SHA256 `53f64576bcc2a709a22c17cfacbabdcf408067e3f31067b4a8f9c0ce4707852d`，128,151 节点 / 25,276 条道路），`.gitattributes` 已固定两条南昌路网 LF；
   - 十二期累计涵盖 **44 作品 / 37 位独立作者 / 189 段切片 / 132 处去重地点**：**145 条在图片段（89 处在图点，含 31 处多切片归并 = 30 处跨博主 + 1 处同店复访，其中小罗子汤店、老南昌白糖糕各 8 博主共点）** 100% 绑定同一跨赣江主连通分量（`14416649192`）真实整型 OSM `way`/`nodeId`，最大节点偏距 `174.3m`（≤ 250m）；**1 处范围外点位**（`熊庆彬小锅小灶（莲塘力高总店）`，含 2 条跨博主 `out-of-bounds` 片段，`routeEligible: false`）与 **42 段待定位**（`coordinates: null` / `unlocated`）均如实留库不造点；
   - 44/44 来源发布日期与抖音 ID 时间戳 0 跨年偏差，2024/2025 往年原片全部分段补齐对应年份 `footageNote`；189/189 实拍封面与索引哈希全匹配、0 孤立封面；
   - *非阻塞注记*：受框架 `build-video-library.mjs` 的 `!exists` 守卫影响，仓库跟踪的 `data/cities/nanchang/video-library-assets.json` 停留在 136 段快照，而 `npm run build` 每次均动态生成完整 189 段的 `dist/data/cities/nanchang/video-library-assets.json`，不影响运行与构建。
3. **全部 12 期公开 Release 88/88 分页核对与远端 4 包抽样实测**：
   - 分页核对 `media-2026-11-27-nanchang` 至 `media-2026-12-05-nanchang-batch12` 共 **12 套公开 Release / 88 个附件**（44 ZIP + 44 `.zip.json`，精确总计 **`9,102,061,268` 字节 ≈ `8.48 GiB`**，全部单包 `< 1 GiB`）**88/88 全部 `uploaded`**、0 `starter`，44/44 单包字节、服务端 SHA256 digest、片段数与 URL 与 `media-bundles.json` 0 偏差；
   - 接收端从 3 期公网 Release（Batch 8 / 11 / 12）实测下载 **4 个代表性 ZIP**（`nc-dada` 23.4 MB / 1 段、`nc-xiaozhuntongxue` 20.8 MB / 1 段、`nc-xiaoyangchanchan` 68.8 MB / 13 段、`nc-woshishiershiwo` 98.9 MB / 9 段，共 `222,231,602` 字节 ≈ `211.9 MiB` / 24 段），4/4 本地 SHA256 精确一致，24/24 MP4 经 FFprobe 实测均为 `h264 + aac`（`bundle.json` 含实测 `probe` 输出，时长偏差 `0.000s`）；空目录首次隔离导入（`newFiles: 3 / 3 / 27 / 19`）、重复导入幂等（`newFiles: 0`）、错城 `--city chongqing` 拒绝及带媒体重建（`24 local clips, 189 posters`，0 脏文件）全部通过。
4. **独立浏览器 E2E 强断言与实播目视复核**：
   - 89 张南昌在图卡片、`amapCityCode: "360100"`；8 博主共点 `老南昌白糖糕（大士院）` 未导入降级（`0.6676`）→ Batch 8 `小羊馋馋` 实播 `+1.003s` → Batch 12 `我是十二是我`（2025 提示）实播 `+1.001s` → 跨江切店 `NEED创意韩国料理（南昌万象天地店）`（Batch 12 `哒哒`）`+1.005s` → `Escape` 关闭，三次均严格通过旧 `<video>` 引用 `hasRef && paused && !hasSrc` 断言；
   - 跨赣江 3 站行程切换 `直线约 6.5 公里` ↔ `沿路约 10.1 公里`（`沿路约 5.0 公里` + `沿路约 5.1 公里`）；四视口（`1440×960` `0.6676`、`390×844` `0.6668`、`320×680` `0.6668`、`736×414` `0.6684`）严格满足 `>= 2/3` 且在视口内；跨城隔离（重庆 81 / 武汉 104 / 南昌 89，0 想去泄漏）；视频库 44 源 + 范围外「熊庆彬」检索、街道模式「大士院街」检索、`preview-nanchang.html` / `videos-nanchang.html` / `places-nanchang.html` 全数通过；`0 pageerror`、`0 console_error`。
5. **集成合入顺手收口**：
   - 在 `map-base/data/media-bundles.json` 补全原 PR 遗漏的第 9–12 期 4 个顶部 `releases` 入口（全站增至 **31 套 Release / 567 条来源**）及第 12 期 5 条来源的 `"name"` 字段（恢复 `media:import` 外层 ZIP 摘要反查）；
   - 放宽 `map-base/scripts/review-nanchang-data.mjs` 第 8 项城市数断言为 `>= 10`，并在无 `.local` 媒体的 **16 城干净构建**（`0 local clips, 1,792 posters`，16 份 `preview-*.html` 齐全，0 脏文件）下验证 `review-nanchang-data.mjs --require-bundles`（8/8）、`review-anshun-data.mjs`（10/10）、`review-kunming-data.mjs`（10/10）全数通过。

## 验证范围边界

- 全部 **12 套公开 Release 的 44 个 ZIP 与 44 份 `.zip.json`**（88/88 `uploaded`）完成了 GitHub API 分页枚举与服务端 SHA256 / 字节数 / 片段集合比对。
- 本地实际远端下载、重算 SHA256、FFprobe 流核验、隔离导入（含重复导入 `newFiles: 0` 与错城拒绝）与浏览器实播覆盖上述 **4 个跨期代表包（24 段切片 / `211.9 MiB`）**，不冒充对全部 `8.48 GiB` / 44 包完成全量本地下载。
- 接收端临时审计脚本、下载样本与实播截图留存于本机 `.local/reviews/audit-20261205-nc/`，不随 Git 提交。
