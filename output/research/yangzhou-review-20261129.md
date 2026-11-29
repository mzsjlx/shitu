# 扬州 PR #17 接收端独立复核与合并记录（2026-11-29）

## 结论与合并状态

扬州分支 `codex/city-yangzhou-prep`（单提交 `13207206af609473c946aa6eaec62ff32875fbb1`，[PR #17](https://github.com/mzsjlx/shitu/pull/17)）经接收端独立全项复核一次通过（0 阻塞项、0 冲突），已在独立集成 worktree 以标准非快进合并（`d66fa55`）合入 `origin/main`。

合入后主线包含 **12 座城市**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州。根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 独立复核证据（`1320720`）

1. **基线同步、源码隔离与历史清洁度**：
   - 基于最新 11 城 `origin/main`（`c1264bd`，含泉州 PR #15），GitHub 实测 `mergeable: true / clean`，本地 `git merge-tree` `0` 冲突；仅 1 个提交、`229` 个新 Git 对象，`output/research/yangzhou/` 仅 10 个文件、`4.72 MB`（0 抽帧/过程脚本残留）；
   - `map-base/src/*`、公共脚本与既往 11 城文件 `0` 改动；`cities.json` 保持 `activeCity: "chongqing"` 且完整保留既有 11 城；`media-bundles.json` 由 `473 → 480`（14 套 Release，0 丢失/0 篡改）；`video-posters.json` 由 `1,202 → 1,282`（0 丢失/0 篡改）；12 城累计 `693` 个 `sourceId`、`1,282` 个 `segmentId` 全局唯一（0 冲突）；`.gitattributes` 锁定扬州 LF 且完整保留既往 11 城规则，`PROJECT-STATUS.md` 纯净 UTF-8 无控制字符。
2. **冻结路网、OSM 锚点与目录元数据**：
   - `map-base/data/cities/yangzhou/food-road-network.json` 精确 `1,025,110` 字节（strict LF，SHA256 `b08e878c7bf43e71fae5dc4a9d827f001233fea00db139d647b71fad014b876b`，13,856 节点 / 3,447 条道路，基于 `jiangsu-261125.osm.pbf`）；
   - 第一批涵盖 **7 作品 / 7 位独立作者 / 80 段切片 / 56 处去重地点**：**70 条在图片段（46 处在图点，含 21 处跨博主归并及永兴炸鸡/玉器街豆腐卷/樊记火烧店 3 处三博主同店）** 100% 绑定有效整型 OSM `way`/`nodeId`，最大锚点偏距 `218.5m`（≤ 250m），**70/70 落入同一主连通分量 `269646622`**；0 范围外，10 段未露完整店名/流动摊诚实标 `coordinates: null` 留库；
   - 7/7 来源发布日期与抖音 ID 时间戳 0 跨年偏差，3 部 2025 往年原片全部分段补齐 `2025年原视频` `footageNote`；80/80 封面与索引哈希全匹配且 0 孤立封面，`video-library-assets.json` 的 `catalogSHA256` 与 LF 归一化目录一致；无 `.local` 媒体 12 城干净构建（`0 local clips, 1,282 posters`，12 份 `preview-*.html` 齐全，0 脏文件）与 `review-yangzhou-data.mjs` **10/10 PASS**。
3. **公开 Release 14/14 比对与远端抽样实测**：
   - 分页核对 [media-2026-11-29-yangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-yangzhou)（ID `462141344`），**14/14** 附件（7 ZIP + 7 `.zip.json`，7 个 ZIP 精确总计 **`2,390,655,012` 字节 ≈ `2.23 GiB`**，均 `< 1 GiB`）全部 `uploaded`、0 `starter`，7/7 单包字节、服务端 SHA256 digest、URL 与片段数与 `media-bundles.json` 0 偏差；
   - 接收端从公网 Release 完整下载 2 个代表性 ZIP（`yz-pingguoweixingxing` `48.7 MB` / 1 段、`yz-enendeditu` `133.7 MB` / 3 段，共 4 段切片），本地 SHA256 精确一致，4/4 MP4 经 FFprobe 实测均为 `h264 + aac` 且与 `video-library-assets.json` 时长偏差 `0.000s`；隔离导入（`newFiles: 3 / 7`）、重复导入幂等（`newFiles: 0`）、错城 `--city chongqing` 拒绝、断包 SHA256 校验拦截及带媒体构建（`0` 脏文件）全部通过。
4. **独立浏览器 E2E 强断言（11/11 PASS）**：
   - 46 张初始折叠 48px 圆点卡片、`amapCityCode: "321000"`、12 城下拉齐全；`德林玺园` 博主页签切换（`恩恩的地图` `+0.826s` → 切至未导入 `记得按吃饭洛` 停播且展示 `视频待同步`）+ 切店至 `大毛淮扬菜`（`+0.856s`）→ `彩衣街 · 大东门美食街区合集`（`+0.858s`）+ `Escape` 关闭，三次均通过旧 `<video>` 引用 `paused === true && !hasSrc` 强断言；未导入 2025 门店 `香园茶社（红园店）` 正确显示 `视频待同步` 与 `2025` 提示，`永兴炸鸡` 正确显示 3 博主页签；
   - 搜索 `文昌中路` 命中；3 站行程切换 `直线约 2.6 公里` → `沿路约 3.6 公里`；四视口（`1440×960` `0.6677`、`390×844` `0.6667`、`320×680` `0.6667`、`736×414` `0.6684`）及重庆（81 卡）/成都（71 卡）/杭州（82 卡）/泉州（66 卡）跨城抽检均严格满足 `>= 2/3` 且 `saved` 零串台；`preview-yangzhou.html`（46 卡）及 `places/videos-yangzhou.html` 正常，`0 pageerror`。
5. **合并后顺手收口**：修正扬州交接文档与阶段说明中 7 包总字节的算术合计数笔误（`2,450,654,995` → 精确合计 `2,390,655,012` 字节 / `2.23 GiB`，各单包字节数原本已全部准确）。

## 验证范围边界

- Release `media-2026-11-29-yangzhou` 的全部 **7 个 ZIP 与 7 份 `.zip.json`**（14/14 `uploaded`）完成了 GitHub API 分页枚举与服务端 SHA256 / 字节数 / 片段集合比对。
- 本地实际远端下载、重算 SHA256、FFprobe 流核验、隔离导入（含重复导入 `newFiles: 0` 与错城拒绝）与浏览器实播覆盖上述 **2 个代表性来源包（4 段切片）**，不冒充对全部 `2.23 GiB` / 7 包完成全量本地下载。
- 接收端临时审计脚本、下载样本与截图留存于本机 `.local/reviews/audit-20261129-yz/`，不随 Git 提交。
