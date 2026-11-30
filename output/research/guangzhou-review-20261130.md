# 广州 PR #19 接收端独立复核与合并记录（2026-11-30）

## 结论与合并状态

广州分支 `codex/city-guangzhou-prep`（单提交 `650734def28b089133783f22a39249cad422ffc1`，[PR #19](https://github.com/mzsjlx/shitu/pull/19)）经接收端独立全项复核一次通过（0 阻塞项、0 冲突），已在独立集成 worktree 以标准非快进合并（`7b68042`）合入 `origin/main`。

合入后主线包含 **13 座城市**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州、广州。根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 独立复核证据（`650734d`）

1. **基线同步、源码隔离与历史清洁度**：
   - 基于最新 12 城 `origin/main`（`f0513b0`，含扬州 PR #17），GitHub 实测 `mergeable: true / clean`，本地 `git merge-tree` `0` 冲突；仅 1 个提交、`225` 个新 Git 对象，`output/research/guangzhou/` 仅 10 个文件、`5.23 MB`（0 抽帧/过程脚本残留）；
   - `map-base/src/*`、公共脚本与既往 12 城文件 `0` 改动；`cities.json` 保持 `activeCity: "chongqing"` 且完整保留既有 12 城；`media-bundles.json` 由 `480 → 487`（15 套 Release，0 丢失/0 篡改）；`video-posters.json` 由 `1,282 → 1,346`（0 丢失/0 篡改）；13 城累计 `700` 个 `sourceId`、`1,346` 个 `segmentId` 全局唯一（0 冲突）；`.gitattributes` 锁定广州路网 LF 且完整保留既往 12 城规则，`PROJECT-STATUS.md` 纯净 UTF-8 无控制字符。
2. **跨珠江冻结路网、OSM 锚点与目录元数据**：
   - `map-base/data/cities/guangzhou/food-road-network.json` 精确 `11,217,190` 字节（strict LF，SHA256 `6c76f9a4aac239c6f4429e8b9d6f1b6dd51d37548274c974a6d88bc71ffa7cb5`，159,807 节点 / 34,170 条道路，跨珠江桥梁连通）；
   - 第一批涵盖 **7 作品 / 7 位独立作者 / 64 段切片 / 63 处去重地点**：**61 条在图片段（60 处在图点，含 `岭南颂·手工点心茶楼` 双博主同店归并）** 100% 绑定有效整型 OSM `way`/`nodeId`，节点最大偏距 `86.1m`（路段投影偏距 ≤ `14.2m`），**61/61 落入同一跨珠江主连通分量 `76029375`**（`1,770/1,770` 对双向全通）；0 范围外，3 段未露店名门牌诚实标 `coordinates: null` 留库；
   - 7/7 来源发布日期与抖音 ID 时间戳 0 跨年偏差，2025 往年原片（`快乐小鸭梨` 7 段）`footageNote` 100% 覆盖；64/64 封面与索引哈希全匹配且 0 孤立封面，`video-library-assets.json` 的 `catalogSHA256` 与 LF 归一化目录一致；无 `.local` 媒体 13 城干净构建通过（`0 local clips, 1,346 posters`，13 份 `preview-*.html` 齐全，0 脏文件）。
3. **公开 Release 14/14 比对与远端 3 包抽样实测**：
   - 分页核对 [media-2026-11-29-guangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-guangzhou)（ID `462385214`），**14/14** 附件（7 ZIP + 7 `.zip.json`，精确总计 **`1,646,416,852` 字节 ≈ `1.53 GiB`**，全部单包 `< 1 GiB`）全部 `uploaded`、0 `starter`，7/7 单包字节、服务端 SHA256 digest、URL 与片段数与 `media-bundles.json` 0 偏差；
   - 接收端从公网 Release 完整下载 3 个代表性 ZIP（`gz-panini` 5 段、`gz-miaojiangele` 8 段、`gz-zhizhi` 17 段，共 30 段切片 / 约 366 MB），3/3 本地 SHA256 精确一致，30/30 MP4 经 FFprobe 实测均为 `h264 + aac` 且与 `video-library-assets.json` 时长偏差 `0.000s`；隔离导入（`newFiles: 17 / 11 / 35`）、重复导入幂等（`newFiles: 0`）、错城 `--city chongqing` 拒绝（退出码 1）及带媒体构建（`0` 脏文件）全部通过。
4. **独立浏览器 E2E 强断言（11/11 PASS）**：
   - 60 张初始折叠 48px 圆点卡片、`amapCityCode: "440100"`、13 城下拉齐全；`岭南颂·手工点心茶楼` 双博主实播切换（`喵酱饿了` `+0.802s` → `汁汁冰激凌` `+0.855s`）+ 切店至 `顺心知味（佳兆业店）`（`+0.856s`）+ `Escape` 关闭，三次均通过旧 `<video>` 引用 `paused === true && !hasSrc` 强断言；未导入 2025 门店 `阿婆牛杂（北京路南胜东里店）` 正常展示 `视频待同步` 与 `2025` 提示（`0.6949`）；
   - 搜索 `西华路` 命中；跨珠江 3 站行程切换 `直线约 9.0 公里` → `沿路约 11.1 公里`；四视口（`1440×960` `0.6676`、`390×844` `0.6668`、`320×680` `0.6668`、`736×414` `0.6684`）及重庆（81 卡）/杭州（82 卡）/泉州（66 卡）/扬州（46 卡）跨城抽检均严格满足 `>= 2/3` 且 `saved` 零串台；`preview-guangzhou.html`（60 卡）及 `places/videos-guangzhou.html` 正常，`0 pageerror`。
5. **合并后顺手收口**：修正 `map-base/scripts/review-guangzhou-data.mjs` 第 9 项对 `video-library.json` 做跨平台 `\r\n → \n` 归一化后再计算 `catalogSHA256`，确保 Windows `core.autocrlf=true` 新检出下同样 `10/10 PASS`（冻结路网仍严格校验纯 LF）。

## 验证范围边界

- Release `media-2026-11-29-guangzhou` 的全部 **7 个 ZIP 与 7 份 `.zip.json`**（14/14 `uploaded`）完成了 GitHub API 分页枚举与服务端 SHA256 / 字节数 / 片段集合比对。
- 本地实际远端下载、重算 SHA256、FFprobe 流核验、隔离导入（含重复导入 `newFiles: 0` 与错城拒绝）与浏览器实播覆盖上述 **3 个代表性来源包（30 段切片）**，不冒充对全部 `1.53 GiB` / 7 包完成全量本地下载。
- 接收端临时审计脚本、下载样本与截图留存于本机 `.local/reviews/audit-20261130-gz/`，不随 Git 提交。
