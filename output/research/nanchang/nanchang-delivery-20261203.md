# 南昌（`nanchang`）美食地图扩充交付记录（2026-12-03 七/八期汇总）

## 1. 城市配置与合并规模（一至八期全量）
- **分支 / 基线 / PR**：`codex/city-nanchang-prep`（基于 `origin/main` 9 城基线 `a13549f`），更新 [PR #16](https://github.com/mzsjlx/shitu/pull/16)
- **城市标识**：`cityId: "nanchang"`，`sourceId` 前缀 `nc-`，`amapCityCode: "360100"`，`activeCity` 保持 `chongqing`
- **底图范围**：`[115.77, 28.58, 116.01, 28.76]`，`center: [115.89, 28.68]`（横跨东湖/西湖/青山湖/青云谱老城与新建区/红谷滩赣江两岸）
- **七期新增（3 作品 / 12 片段）**：
  - `章余飞不是章鱼飞`（`nc-zhangyufei-7536061318390910260`，2025-08-08，4 段全部标注 `footageNote`）：新增红谷滩 `又一家烧烤（红谷店）`（`way/206695803` / `node/3724007130`）；跨博主归并 `秦胖子肉陀良心店`、`打平伙·鲜辣小炒`、`春字号·乡野江西菜`。
  - `黄奇怪`（`nc-huangqiguai-7675001763715741044`，2026-08-17，1 段）：居民楼夜宵短片无店招/路牌，诚实标为 `unlocated`。
  - `迟子咕噜噜`（`nc-chizigululu-7690520147135663370`，2026-09-28，7 段）：新增 `下午1点半美味肉饼（翠苑路店）`（`way/229566652` / `node/2381408554`）、`老字号百味水煮（羊子街店）`（`way/217395776` / `node/8313591580`）、`春洪猪血店（包家巷店）`（`way/231335584` / `node/13037247535`）；归并 `昌大南号·老南昌土特产`；其余 3 处无明确店招/路牌小店标 `unlocated`。
- **八期新增（3 作品 / 15 片段）**：
  - `Renyi毅哥`（`nc-renyiyige-7578374054466391342`，2025-11-30，标注跨年实拍 `footageNote`，独立第二作）：16s 门口“胖”字与 132–134s 玻璃门“胖子”红字、30s 墙面菜单及老小区排队实景核验，跨博主归并至 `胖子水煮店（铁路三村店）`（`nc-yizhikaizi-pangzi`）。
  - `图图吃不饱`（`nc-tutuchibubao-7621489585651314804`，2026-03-26，1 段）：15.9s 桌面牛肉大葱馅饼特写无店招、街区或门牌线索，诚实标为 `unlocated`（`coordinates: null`）。
  - `小羊馋馋`（`nc-xiaoyangchanchan-7652657914558580913`，2026-06-18，13 段，略过 0–4s 片头混剪、50–54s 过门、63.3–64.5s 红歌烧饼湖边 1.1s 镜头及 80–82s 片尾）：
    - **4 处新在图店**：`胖子小吃（京山北路店）`（青云谱区京山北路 3 号，`way/286840726` / `node/2905204878`）、`陶记绿豆饼（大士院店）`（14s 实拍“南昌陶记绿豆饼”红紫门头，东湖区大士院街 `way/170998926` / `node/13030521319`）、`老字号胖子炒粉（大士院店）`（东湖区大士院南区 23 栋 2 单元 108 室，`way/1417949854` / `node/13030521347`）、`芒树下·融合花园餐厅（珠宝街店）`（西湖区珠宝街 `way/833723091` / `node/2362600919`）。
    - **5 处跨博主归并**：`老南昌白糖糕（大士院）`（12s 红字“老南昌”门头，成为 6 博主归并店）、`虹灯笼水煮（羊子巷老店）`（28s 黑袖围裙字样）、`堂瓦里·传统赣菜（建德观店）`（46s 桌布 `TANGWALI`）、`香香园炸鸡·洪都大拇指烤肠（鸿鹏福邸店）`、`大头壳烧烤（船山路/万寿宫店）`。
    - **4 处诚实标为 `unlocated`**：`大士院细毛猪肝粉（摊位待核）`、`大士院油条包麻糍与水酒摊`、`老巷街边小吃集锦（切糕/臭豆腐/流心麻糍/辣藕）`、`铁路村老巷早点（烧饼/纸皮烧麦/刘老头青团）`。
- **全量规模统计（一至八期）**：
  - **作品数**：29（一期 4 + 二期 4 + 三期 3 + 四期 4 + 五期 5 + 六期 3 + 七期 3 + 八期 3）
  - **独立作者数**：26（`演员王迅`、`TC在中国`、`Renyi毅哥` 均保有 2 部独立来源）
  - **片段数**：151（全部实测 FFprobe H.264 + AAC，仓库封面共 151 张；2024/2025 年老片共 10 来源 31 段均已全量补齐 `footageNote`）
  - **去重点数**：110（其中 **24 处多切片合并点**：含 **23 处跨博主同店 `placeId` 归并** + 1 处`超越猪血粉（桃苑西路店）`同作品二访双切片合并）
  - **在图点数**：77 处去重地点（对应 117 条在图切片，100% 绑定真实整型 OSM `way` 与所属 `nodeId` 并连通主分量）
  - **范围外与未定位段数**：34（2 段范围外：`熊庆彬小锅小灶（莲塘力高总店）` 2 博主合用；32 段未定位诚实标 `coordinates: null` / `unlocated`）

## 2. 冻结底图与 OSM 真实路网
- **Protomaps 矢量底图**：`map-base/data/cities/nanchang/nanchang.pmtiles`（`7,251,348` 字节，SHA256 `0da549788f5905b081cdc5b9264dbc1d247a2073bf6ee7eabae9a7968597f28f`），z15 共 `460/460` 瓦片、`2,449` 命名道路分组。
- **Geofabrik 江西省原始 OSM 路网**：来源 `jiangxi-latest.osm.pbf`（快照 `2026-11-25`），`food-road-network.json`（`8,882,983` 字节，LF，SHA256 `53f64576bcc2a709a22c17cfacbabdcf408067e3f31067b4a8f9c0ce4707852d`，`128,151` 节点 / `25,276` way），`.gitattributes` 已锁定 LF。

## 3. Release 素材包与核验边界
- **一期至七期 Release**：
  - 一期 [media-2026-11-27-nanchang](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-27-nanchang)（ID `460853689`，8/8 `uploaded`，`1,186,760,911` B）
  - 二期 [media-2026-11-28-nanchang-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-28-nanchang-batch2)（ID `461638914`，8/8 `uploaded`，`811,183,783` B）
  - 三期 [media-2026-11-29-nanchang-batch3](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-nanchang-batch3)（ID `462826665`，6/6 `uploaded`，`1,096,138,328` B）
  - 四期 [media-2026-11-30-nanchang-batch4](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-nanchang-batch4)（ID `462986669`，8/8 `uploaded`，`853,248,264` B，[release-assets-batch4-20261130.json](release-assets-batch4-20261130.json)）
  - 五期 [media-2026-11-30-nanchang-batch5](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-nanchang-batch5)（ID `463293693`，10/10 `uploaded`，`1,383,352,806` B，[release-assets-batch5-20261130.json](release-assets-batch5-20261130.json)）
  - 六期 [media-2026-12-02-nanchang-batch6](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-02-nanchang-batch6)（ID `466154004`，6/6 `uploaded`，`758,965,334` B，[release-assets-batch6-20261202.json](release-assets-batch6-20261202.json)）
  - 七期 [media-2026-12-03-nanchang-batch7](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-03-nanchang-batch7)（ID `467307359`，6/6 `uploaded`，`645,861,463` B，[release-assets-batch7-20261203.json](release-assets-batch7-20261203.json)）
- **八期 Release**：[media-2026-12-03-nanchang-batch8](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-03-nanchang-batch8)（ID `467560171`，6/6 附件均 `uploaded`、0 `starter`，见 [release-assets-batch8-20261203.json](release-assets-batch8-20261203.json)，ZIP 共 `432,330,560` B）：
  - `nc-renyiyige-7578374054466391342`：`323,811,752` B（`FOODCITY_CRF=34`，SHA256 `d152df4b2646ed5389c75c265d025b59c855a565ea9050ed6f6485081048c734`，`clips: 1`）
  - `nc-tutuchibubao-7621489585651314804`：`36,342,000` B（`FOODCITY_CRF=28`，SHA256 `7f2bb5643aea438f353ca4d78e7d2d3edd2ce9cdfd096b83dbf8ecc8d90a5d0e`，`clips: 1`）
  - `nc-xiaoyangchanchan-7652657914558580913`：`72,176,808` B（`FOODCITY_CRF=28`，SHA256 `9821aa2425632060201815cea68d82f7cc81e2717b86eb2bc0fafe6587f89801`，`clips: 13`）
- **实际远端下载与隔离导入抽样范围**：七期已在无 `.local` 隔离目录远端实测下载 `nc-huangqiguai-7675001763715741044`（`36,793,724` B，`newFiles: 3` -> `newFiles: 0`）；八期亦在无 `.local` 隔离目录（`shitu-clean-batch8-*`）从八期 Release 远端下载样本包 `shitu-media-nc-tutuchibubao-7621489585651314804-810943c1dcac431c.zip`（`36,342,000` B），本地重算 SHA256 与清单 `7f2bb5643aea438f353ca4d78e7d2d3edd2ce9cdfd096b83dbf8ecc8d90a5d0e` 一致；首轮 `npm run media:import` 写入 `clips: 1, newFiles: 3`，重复导入输出 `newFiles: 0`。其余八期包（`nc-renyiyige` `323,811,752` B、`nc-xiaoyangchanchan` `72,176,808` B）已完成 Release API 服务端 `digest` 与包体大小全量核对，以及本机转码全量实播验证，未在临时隔离目录重下该两包。

## 4. 自动化与端到端验证结果
- `node scripts/review-nanchang-data.mjs --require-bundles`：**8/8 PASS**（含 `media-bundles.json` 全库 `376` 条 / 南昌 `29` 条 / `19` Release 校验）
- `python scripts/review-nanchang-browser.py`（[nanchang-browser-qa-20261203.json](nanchang-browser-qa-20261203.json)）：**19/19 PASS**
  - 本机完整媒体目录下完成双采样播放推进（`dt >= 0.3s && !paused`）、切店与 `Escape` 保留旧 `<video>` 引用 `&&` 强断言停音、`老南昌白糖糕（大士院）` **6 博主同店切换**实播与停音、跨赣江 3 站「直线 ↔ 沿路」切换、`1440×960` / `390×844` / `320×680` / `736×414` 四视口在屏内且媒体占比 `>= 2/3`、`preview-nanchang.html`（`77` 卡片）、`videos-nanchang.html`（`151` 卡片）/ `places-nanchang.html`（`110` 卡片）及重庆/武汉/郑州跨城零串城验证。
- 无 `.local` 媒体干净临时检出构建（`npm ci && npm run build`）：10 城通过，全库 `1,164` 张封面（含南昌 `151` 张）0 丢失。
