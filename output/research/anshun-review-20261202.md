# 安顺 PR #20 接收端独立复核与合并记录（2026-12-02）

## 结论与合并状态

安顺分支 `codex/city-anshun-prep`（两批累计交付提交 `eea4c38afd94808ebf33c400cb3e9b7f08a01e29`，[PR #20](https://github.com/mzsjlx/shitu/pull/20)）经接收端独立全项复核一次通过（0 阻塞项、与 13 城基线 `1f4f255` 0 冲突），并在独立集成 worktree 顺次合入昆明 PR #18（`62a5ba2`）后，按城市/ID 无损合并 5 处多城增量文件以标准非快进合并（`e5910c7`）合入 `origin/main`，成为主线第 **15 座城市**。

合入后主线包含 **15 座城市**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州、广州、昆明、安顺。根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 独立复核证据（`eea4c38`）

1. **基线同步、源码隔离与 15 城全局去重**：
   - 基于 13 城 `origin/main`（`1f4f255`）共 5 个提交，GitHub 实测 `mergeable: true / clean`，本地 `git merge-tree` `0` 冲突；新增 `341` 个 Git 对象，`output/research/anshun/` 共 13 文件、`4.71 MB`（0 原始 MP4 / Cookie / 垃圾文件）；
   - `map-base/src/*`、公共脚本与既往 13 城文件 `0` 改动；`cities.json` 保持 `activeCity: "chongqing"`；14 城及叠加昆明后的 **15 城全局 ID**（`736` 个 `sourceId`、`1,603` 个 `segmentId`）`0` 冲突；`.gitattributes` 锁定安顺路网 LF 且完整保留既有规则，`PROJECT-STATUS.md` 纯净 UTF-8 无控制字符。
2. **冻结路网、OSM 锚点与目录元数据**：
   - `map-base/data/cities/anshun/food-road-network.json` 精确 `545,419` 字节（strict LF，SHA256 `596b2ff0b19d09793087342827f8412dd89a956eb2c544de4888214ef563fbbd`，8,646 节点 / 1,034 条道路）；
   - 两批累计涵盖 **14 作品 / 14 位独立作者 / 128 段切片 / 92 处去重地点**：**89 条在图片段（53 处在图点，含 17 处跨博主同店归并，其中何记裹卷 6 博主、杜记红祥破酥包与宫鼎茶 5 博主、龙老太味全夺夺粉与黔府豆米火锅 4 博主）** 100% 绑定同一主连通分量真实整型 OSM `way`/`nodeId`（最大节点偏距 `150.4m`，`1,378/1,378` 对双向 A* 全通）；**1 处范围外**（`平坝红艳清真餐馆`，`routeEligible: false`）与 **38 段待定位**（`coordinates: null`）均如实保留在视频库、不造点；
   - 14/14 来源发布日期与抖音 ID 时间戳 0 跨年偏差，3 条 2025 年老片全部分段补齐年份 `footageNote`；128/128 封面与索引哈希全匹配且 0 孤立封面；无 `.local` 媒体 14 城干净构建与 `review-anshun-data.mjs`（Windows 下直接 `10/10 PASS`）全部通过（合入 15 城主线后已将第 10 项城市数断言放宽为 `>= 14`）。
3. **两套公开 Release 28/28 分页核对与远端 3 包抽样实测**：
   - 分页核对 [media-2026-12-01-anshun](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-01-anshun)（ID `464786459`，14/14 `uploaded`，`2,596,715,495` B）与 [media-2026-12-02-anshun-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-02-anshun-batch2)（ID `465651627`，14/14 `uploaded`，`1,797,916,051` B），合计 **28/28** 附件（14 ZIP + 14 `.zip.json`，精确总计 **`4,394,631,546` 字节 ≈ `4.09 GiB`**，单包均 `< 1 GiB`）全部 `uploaded`、0 `starter`，14/14 与 `media-bundles.json` 0 偏差；
   - 接收端从两套公网 Release 实测下载 **3 个跨批次代表性 ZIP**（`as-zhangyuzy` 45.0 MB / 1 段、`as-aaaashenzaiganfan` 168.9 MB / 5 段、`as-niuyouguoderichang` 143.3 MB / 12 段，共 `374,534,940` 字节 ≈ `357.2 MiB` / 18 段），3/3 本地 SHA256 精确一致，18/18 MP4 经 FFprobe 实测均为 `h264 + aac`（`bundle.json` 含真实 `probe` 输出，实测时长误差 ≤ `0.005s`）；空目录首次隔离导入（`newFiles: 3 / 11 / 25`）、重复导入幂等（`newFiles: 0`）、错城 `--city chongqing` 拒绝及带媒体构建（`18 local clips, 128 posters`，0 脏文件）全部通过。
4. **独立浏览器 E2E 强断言与实播目视复核**：
   - 53 张安顺在图卡片、`amapCityCode: "520400"`；跨批次双博主实播切换（`龙老太味全夺夺粉` 4 博主：Batch 1 `AAA阿珅在干饭` `+1.003s` → Batch 2 `🥑牛油果的日常` `+1.003s`）、切店至 `顺顺食堂`（`+1.005s`）、6 博主 `何记裹卷`（已导入 → 未导入 2025 `盗月社食遇记`）与 `Escape` 关闭，四次均严格通过旧 `<video>` 引用 `hasRef && paused && !hasSrc` 断言；未导入店铺 `黔府豆米火锅野菜馆` 正常降级 `视频待同步` + 真封面（`0.6676 >= 2/3`）；
   - 四视口（`1440×960` `0.6673`、`390×844` `0.6667`、`320×680` `0.6667`、`736×414` `0.6684`）均严格满足 `>= 2/3` 且在视口内；直线（`5.8 公里`）↔ 沿路（`6.9 公里`）切换、视频库 14 源 + 「平坝」检索、街道模式「顾府街」检索、跨城隔离（重庆 81 / 扬州 46 / 广州 60 / 安顺 53，0 想去泄漏）及 `preview-anshun.html` / `videos-anshun.html` / `places-anshun.html` 全数通过；`0 pageerror`、`0 HTTP 4xx/5xx`，净页静置验证 `0` 控制台错误与 `0` 失败请求。

## 验证范围边界

- 两套 Release 的全部 **14 个 ZIP 与 14 份 `.zip.json`**（28/28 `uploaded`）完成了 GitHub API 分页枚举与服务端 SHA256 / 字节数 / 片段集合比对。
- 本地实际远端下载、重算 SHA256、FFprobe 流核验、隔离导入（含重复导入 `newFiles: 0` 与错城拒绝）与浏览器实播覆盖上述 **3 个跨批次代表包（18 段切片 / `357.2 MiB`）**，不冒充对全部 `4.09 GiB` / 14 包完成全量本地下载。
- 接收端临时审计脚本、下载样本与实播截图留存于本机 `.local/reviews/audit-20261202-as/`，不随 Git 提交。
