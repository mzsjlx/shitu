# 南昌（`nanchang`）美食地图扩充交付记录（2026-11-29 三期汇总）

## 1. 城市配置与合并规模（一期 + 二期 + 三期全量）
- **分支 / 基线 / PR**：`codex/city-nanchang-prep`（基于 `origin/main` 9 城基线 `a13549f`），交付 [PR #16](https://github.com/mzsjlx/shitu/pull/16)
- **城市标识**：`cityId: "nanchang"`，`sourceId` 前缀 `nc-`，`amapCityCode: "360100"`，`activeCity` 保持 `chongqing`
- **底图范围**：`[115.77, 28.58, 116.01, 28.76]`，`center: [115.89, 28.68]`（横跨东湖/西湖老城与红谷滩赣江两岸）
- **来稿去重说明**：三期用户所交 4 条链接中，`https://v.douyin.com/PaORScuD060/`（`番茄酱酱.`）跳转至 `https://www.douyin.com/video/7620293280337585536`，与首期 `nc-fanqiejiangjiang-7620293280337585536` 为同一作品，已自动去重跳过；其余 3 条（`不爱做攻略的兔老师`、`演员王迅` 下水路篇、`日食记`）完整入库。
- **全量规模统计**：
  - **作品数**：11（首期 4 + 二期 4 + 三期 3；`演员王迅` 2 部不同作品均保留独立来源）
  - **独立作者数**：10（`番茄酱酱.`、`一坨小草莓`、`演员王迅`、`TC在中国`、`一支凯子`、`Renyi毅哥`、`小魔鱼`、`椰子Ryan`、`不爱做攻略的兔老师`、`日食记`）
  - **片段数**：73（全部实测 FFprobe H.264 + AAC，仓库封面共 73 张；2024/2025 年旧片共 3 来源 21 段已全量补齐 `footageNote`）
  - **去重点数**：59（其中 **12 处跨博主同店 `placeId` 归并**：`老南昌白糖糕（大士院）` [3博主]、`杨大娘粽子（带子街店）` [3博主]、`小罗子汤店（大士院总店）` [2博主]、`无矾鸡蛋油条（大士院）` [2博主]、`徐氏姐妹老糊羹（带子街珠宝路口）` [2博主]、`羊子巷199号咖啡` [2博主]、`羊子巷鸡蛋汉堡` [2博主]、`细英水酒店（大士院店）` [2博主]、`春字号·乡野江西菜（万寿宫店）` [2博主]、`周记生煎（船山店）` [2博主]、`酥合太·陈记手工绿豆饼（珠宝街店）` [2博主]、`熊庆彬小锅小灶（莲塘力高总店）` [2博主范围外]）
  - **在图点数**：45 处去重地点（对应 58 条在图切片，100% 绑定真实整型 OSM `way` 与所属 `nodeId` 并连通主分量；三期新增 5 处：`昌大南号·江西特产（万寿宫店）`、`浪琴汤店（下水路店）`、`老太婆小吃店（下水巷店）`、`老字号姐妹快餐（建德观店）`、`美味鲜牛肉火锅（永叔路直营1店）`）
  - **范围外与未定位段数**：15（2 段范围外：`熊庆彬小锅小灶（莲塘力高总店）` 2 位博主合用 `[115.929, 28.5407]` `out-of-bounds`；13 段未定位诚实标 `coordinates: null` / `unlocated`：一期 1 段 + 二期 9 段 + 三期 3 段 `小顺水煮` / `陈记正宗油条包麻糍` / `宫廷臭豆腐`）

## 2. 冻结底图与 OSM 真实路网
- **Protomaps 矢量底图**：`map-base/data/cities/nanchang/nanchang.pmtiles`（`7,251,348` 字节，SHA256 `0da549788f5905b081cdc5b9264dbc1d247a2073bf6ee7eabae9a7968597f28f`），z15 共 `460/460` 瓦片、`2,449` 命名道路分组。
- **Geofabrik 江西省原始 OSM 路网**：来源 `jiangxi-latest.osm.pbf`（快照 `2026-11-25`，SHA256 `e48e9f86a54e2c937c1f60233587e1a76b5f41ec30639cd8700a3afec64ad8cd`），生成 `food-road-network.json`（`8,882,983` 字节，LF，SHA256 `53f64576bcc2a709a22c17cfacbabdcf408067e3f31067b4a8f9c0ce4707852d`，`128,151` 节点 / `25,276` way），`.gitattributes` 已锁定 LF。

## 3. Release 素材包与核验边界
- **一期 Release**：[media-2026-11-27-nanchang](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-27-nanchang)（ID `460853689`，8/8 `uploaded`，`1,186,760,911` B，抽样下载 `nc-fanqiejiangjiang` 隔离导入 `newFiles: 35` / 重复 `0`）
- **二期 Release**：[media-2026-11-28-nanchang-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-28-nanchang-batch2)（ID `461638914`，8/8 `uploaded`，`811,183,783` B，抽样下载 `nc-yizhikaizi` 隔离导入 `newFiles: 21` / 重复 `0`）
- **三期 Release**：[media-2026-11-29-nanchang-batch3](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-nanchang-batch3)（ID `462826665`）
  - **全量 API 核对范围（6/6 附件，见 [release-assets-batch3-20261129.json](release-assets-batch3-20261129.json)）**：分页核对全部 `uploaded`（0 `starter`），总计 `1,096,138,328` 字节（单包均 `< 1 GiB`），服务端 SHA256 digest 与 `map-base/data/media-bundles.json`（全库 358 条 / 南昌 11 条）及 `.zip.json` 100% 一致：
    - `shitu-media-nc-tulaoshi-7663796810565078298-e21b635dbf4293ed.zip`（`54,479,464` B，1 段）
    - `shitu-media-nc-wangxun-7477054091148021019-c87edb1add3b38da.zip`（`141,819,302` B，1 段）
    - `shitu-media-nc-rishiji-7585041411716730148-7c128acc9317b90b.zip`（`899,839,562` B，11 段，`FOODCITY_CRF=29`）
  - **实际远端下载与隔离导入抽样范围**：从三期 Release 实际下载 `nc-wangxun-7477054091148021019` 包（`141,819,302` B，本地重算 SHA256 `1d801c2a571923a3d353e61c61c688698080805cd56ba75032d639f4dbd72bc5` 一致），在空 `.local` 隔离目录执行 `media:import -- --city nanchang`：首轮 `clips: 1, newFiles: 3`，重复导入 `newFiles: 0`。其余三期 2 包（`nc-tulaoshi`、`nc-rishiji`）已完成全量服务端 digest 核对与本地全量剪辑/实播验证，未执行全量远端重下载。

## 4. 自动化与端到端验证结果
- `node scripts/review-nanchang-data.mjs --require-bundles`：**8/8 PASS**
- `python scripts/review-nanchang-browser.py`（[nanchang-browser-qa-20261129.json](nanchang-browser-qa-20261129.json)）：**19/19 PASS**
  - 本机完整导入媒体环境下完成双采样播放推进（`dt >= 0.3s && !paused`）、切店与 `Escape` 保留旧 `<video>` 引用 `&&` 强断言停音、**3 博主同店（`老南昌白糖糕（大士院）`：`番茄酱酱.` / `小魔鱼` / `日食记`）切换实播与停音强断言**、跨赣江 3 站「直线 ↔ 沿路」切换、`1440×960` / `390×844` / `320×680` / `736×414` 四视口在屏内且媒体占比 `>= 2/3`、`preview-nanchang.html` 单页包、`videos-nanchang.html`（73 卡片）/ `places-nanchang.html`（59 卡片）及重庆/武汉/郑州跨城零串城验证。
- 无 `.local` 媒体干净临时检出构建（`npm.cmd ci && npm.cmd run build`）：10 城通过，`1,086` 张封面 0 丢失、0 脏文件。
