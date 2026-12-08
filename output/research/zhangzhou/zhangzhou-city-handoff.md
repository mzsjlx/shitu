# 食途 · 福建漳州交付与验证记录（2026-12-07 第十三批更新）

- **工作分支**：`codex/city-zhangzhou-prep`（基于最新 `origin/main` `682b533` 17 城基线）
- **独立 worktree**：`.local/worktrees/zhangzhou-prep`
- **cityId / sourceId 前缀**：`zhangzhou` / `zhangzhou-`（避开郑州 `zz-`）
- **地图范围**：`[117.59, 24.47, 117.72, 24.55]`（中心 `[117.651, 24.509]`，覆盖芗城漳州古城、新华西/东/北/南路、延安北/南路、青年路、大通北路/太古桥、菜市路、腾飞路、苍园路、鑫荣美食街、县后路、博爱道、芳华横/北路、香港路、打锡巷、平等路、柑仔市、建元路、漳华中路/古塘路/南坑路/南坑北路、诗浦路/悦港路、胜利东/西路、修文东/西路、新浦路、元光南路、芝山路及龙文碧湖/万达/九龙大道片区）

## 统计口径

- **作品数**：42 条不重复作品（第一至十三批累计；第二批庞师不是师重复短链 `guClEwuYjEU` 已去重跳过）
- **独立作者数**：36 位（第十三批新增 `CK不暴躁`、`11很爱买`、`小饭熊不正常`）
- **片段数**：202 段（全部 H.264 + AAC 编码与 FFprobe 实测通过；202 张封面）
- **去重点数**：145 处（含 26 处跨博主同店归并：`当凤宫卤面` 7 位、`党校牛肉粉丝` 7 位、`天添锅边糊` 5 位、`建国蚵煎·古城海蛎煎` 5 位、`漳州古城片仔癀草甘蔗汁` 5 位、`孙氏麻糍（漳州古城）` 4 位、`公园四果汤（青年路二十年老店）` 4 位、`陈东华豆花（鑫荣店）` 4 位、`章记美味鸡饭（通北店）` 4 位、`17 Infiletea 茵菲乐（人民新村店）` 4 位、`春平牛肉店（诏安四都）` 3 位、`老国三角粿（太古桥8-10号）` 3 位、`青年路锅边糊` 3 位、`达聪小巷五香面` 3 位、`圆圈松跃生烫` 3 位、`丽琴豆花粉丝` 2 位、`小凤沙嗲` 2 位、`阿君豆花（青年路）` 2 位、`顺德五香卤面（石码）` 2 位、`松树干拌面（漳州古城）` 2 位、`宝珠园老牌沙嗲面（大通北路）` 2 位、`南江滨牛肉面（江景店）` 2 位、`公园小说咖啡（新浦花园）` 2 位、`正宗台湾牛肉面（原三中后门）` 2 位、`麻糍顺（青年路店）` 2 位、`公园和尚豆干面` 2 位）
- **在图点数 / 范围外点 / 未定位段**：108 个去重在图点（对应 165 段，主城区 0 断路）/ 26 个去重范围外点（对应 29 段：角美 ×10、诏安 ×8、龙海石码 ×6、东山铜陵 ×3、漳浦 ×2，均保留真实县域/乡镇 WGS84 坐标并标 `locationStatus: "out-of-bounds"`）/ 8 段未定位留视频库（前十二批 5 段 + 第十三批 `麻辣烫（11很爱买探访小店）`、`片仔癀草甘蔗汁（11很爱买街边摊）`、`锦春面坊（枸杞馄饨面）`，`coordinates: null`，`locationStatus: "unlocated"`）
- **OSM 路网**：24,560 nodes / 4,909 ways（1,711,278 bytes，LF 换行锁定，SHA256 `6a5e87be36fabda41c6d660407b50e81994c2bd551c5f7859df548e2a1dace21`）
- **地图与地形**：`zhangzhou.pmtiles`（189 瓦片，2,103,042 bytes）；Terrarium DEM（66 瓦片，2,722,773 bytes）

## GitHub Release 素材包（84 / 84 全部 `uploaded`）

- **公开 Release**：https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-07-zhangzhou （Release ID: `472148540`，共 **42 个来源 `.zip` + 42 份 `.zip.json` 校验摘要**，总计 `13,868,611,047 bytes` / 约 12.92 GiB）
- **全量分页 API 核验**（[zhangzhou-release-audit-20261207.json](zhangzhou-release-audit-20261207.json)）：`84 / 84` 附件均为 `uploaded`（0 `starter`），与 `map-base/data/media-bundles.json` 的文件名、字节数、`clips` 与远端 `sha256` digest 100% 一致。
- 第十三批新增 3 个包（1–39 见前序批次及 `media-bundles.json`）：
  40. `shitu-media-zhangzhou-ckbubaozao-7692370191187147369-e6cc84873265eef2.zip`（331,803,465 bytes，SHA256 `5cf30c246b45158d39a203725f6ceaea2b47cbe1733ee8c9764c9e4104020003`，4 段）
  41. `shitu-media-zhangzhou-11henaimai-7700182151228607651-48bf3a2c77ee15fb.zip`（178,655,475 bytes，SHA256 `1e5706f7a3f7ee06d9082bce445cdadd4d00634576b73fd7ca273eaf8e1c902d`，7 段）
  42. `shitu-media-zhangzhou-xiaofanxiong-7620744113872748389-0df476022e9c4b48.zip`（461,120,836 bytes，SHA256 `45cf9deeab0c2ea968cef02f7355eda12bc36378565b789c1a8984784a1b5080`，28 段）

## 验证结果

- **数据与全连通校验**（`map-base/scripts/review-zhangzhou-data.mjs`）：**7/7 通过**（全 165 在图片段整型 OSM 锚点校验通过、13,530 对路由 0 断路、29 范围外片段、8 未定位留视频库段与 26 处跨博主同店归并校验通过、0 CRLF）。
- **无 `.local` 媒体干净构建**（`HEAD` 隔离副本，`npm.cmd run build`）：`0 local clips, 2055 posters`（其中漳州 `202` 封面 0 丢失，`preview-zhangzhou.html` 11,936,889 bytes），同时通过 `review-zhangzhou-data.mjs` **7/7**。
- **远端抽样下载与隔离空目录导入**（[zhangzhou-remote-import-qa-20261207.json](zhangzhou-remote-import-qa-20261207.json)）：从公开 Release 实际下载 3 个代表性 ZIP（`ckbubaozao` 331.8 MB / 4 段、`wulala` 263.0 MB / 1 段、`xiaofanxiong` 461.1 MB / 28 段），重新计算 SHA256 与字节数完全匹配；在空 `.local` 隔离目录首次执行 `media:import` 分别新增 `9 / 3 / 57` 个文件，重复导入全部 `newFiles: 0`，随后隔离构建输出 `Video library (zhangzhou): 33 local clips, 202 posters.`。
- **浏览器端到端强断言**（`map-base/scripts/review-zhangzhou-browser.py`）：**12/12 通过**（`http://127.0.0.1:8799/index.html?city=zhangzhou` 实测 108 张在图美食卡片、桌面端与 3 套移动端视口浮窗 `>= 2/3`、视频播放推进与切店/关闭停音、直线/沿路切换、`preview-zhangzhou.html` 及跨城重庆/郑州 0 报错）。
