# 南昌（`nanchang`）美食地图扩充交付记录（2026-12-01 四期 + 五期汇总）

## 1. 城市配置与合并规模（一至五期全量）
- **分支 / 基线 / PR**：`codex/city-nanchang-prep`（基于 `origin/main` 9 城基线 `a13549f`），交付 [PR #16](https://github.com/mzsjlx/shitu/pull/16)
- **城市标识**：`cityId: "nanchang"`，`sourceId` 前缀 `nc-`，`amapCityCode: "360100"`，`activeCity` 保持 `chongqing`
- **底图范围**：`[115.77, 28.58, 116.01, 28.76]`，`center: [115.89, 28.68]`（横跨东湖/西湖老城与红谷滩赣江两岸）
- **四/五期新增与归并说明**：
  - **四期（4 作品 / 4 片段）**：
    - `老王在中国`（`nc-laowang-7381381901979749673`，2024-06-17）：`堂瓦里·传统赣菜（建德观店）`（与首期归并，含 `footageNote`）
    - `特别乌啦啦`（`nc-wulala-7330113636091825462`，2024-01-31）：`小罗子汤店（大士院总店）`（与首期归并，含 `footageNote`）
    - `芋泥脑袋不装了`（`nc-yuninaodai-7661458422240394929`，2026-07-12）：`南昌海鲜夜宵“六件套”合集`（无固定门店线索，诚实标 `unlocated`）
    - `达哥在上海`（`nc-dage-7560660487492521254`，2025-10-13）：`秦胖子肉陀良心店（石头街店）`（与二期归并，含 `footageNote`）
  - **五期（5 作品 / 19 片段）**：
    - `嘴馋小迟`（`nc-zuichanxiaochi-7656848782604176675`，2026-06-30）：9 段，其中 6 段在图（新增 `梅梅小吃店（大士院）` + 归并`小罗子汤店`、`无矾鸡蛋油条`、`老南昌白糖糕`、`江鹰包行`、`大士院路边热罩子（老爷爷冰糖糕）`）、3 段无明确店招摊位诚实标 `unlocated`
    - `寻味中国`（`nc-xunweizhongguo-7602642016060722438`，2026-02-03）：`秦胖子肉陀良心店（石头街店）`（42s 门头与缪叔/秦姨旁白实证，3 博主合并）
    - `TC在中国` 穷游篇（`nc-tczhongguo-7633005547062594850`，2026-04-26）：7 段食铺（新增`小程鸡蛋烧饼（大士院）`、`红歌烧饼店（大士院店）`、`绝味水煮油炸（大士院店）`、`小柴米·传统江西菜（八一广场恒茂店）` + 归并`无矾鸡蛋油条`、`江鹰包行`、`小罗子汤店`；跳过中后段纯景区参观镜头）
    - `密子君`（`nc-mizijun-7553581888410078516`，2025-09-24）：新增`鑫郭氏·南昌20年大排档（绳金塔总店）`（16s 绳金塔夜景 + 36s 镜面灯牌“独门羊蝎子”，含 `footageNote`）
    - `朱孝天`（`nc-zhuxiaotian-7497916394617982223`，2025-05-03）：`堂瓦里·传统赣菜（建德观店）`（4-10s 门头 + 桌布实证，3 博主合并，含 `footageNote`）
- **全量规模统计**：
  - **作品数**：20（一期 4 + 二期 4 + 三期 3 + 四期 4 + 五期 5）
  - **独立作者数**：18（`演员王迅` 2 部不同作品、`TC在中国` 2 部不同作品均保留独立来源）
  - **片段数**：96（全部实测 FFprobe H.264 + AAC，仓库封面共 96 张；2024/2025 年老片共 8 来源 26 段已全量补齐 `footageNote`）
  - **去重点数**：69（其中 **16 处跨博主同店 `placeId` 归并**：`小罗子汤店（大士院总店）` [5博主]、`老南昌白糖糕（大士院）` [4博主]、`无矾鸡蛋油条（大士院）` [4博主]、`堂瓦里·传统赣菜（建德观店）` [3博主]、`杨大娘粽子（带子街店）` [3博主]、`秦胖子肉陀良心店（石头街店）` [3博主]、`江鹰包行（大士院店）` [3博主]、`大士院路边热罩子（老爷爷冰糖糕）` [2博主]、`徐氏姐妹老糊羹（带子街珠宝路口）` [2博主]、`羊子巷199号咖啡` [2博主]、`羊子巷鸡蛋汉堡` [2博主]、`细英水酒店（大士院店）` [2博主]、`春字号·乡野江西菜（万寿宫店）` [2博主]、`周记生煎（船山店）` [2博主]、`酥合太·陈记手工绿豆饼（珠宝街店）` [2博主]、`熊庆彬小锅小灶（莲塘力高总店）` [2博主范围外]）
  - **在图点数**：51 处去重地点（对应 77 条在图切片，100% 绑定真实整型 OSM `way` 与所属 `nodeId` 并连通主分量；四/五期新增 6 处：`梅梅小吃店（大士院）`、`小程鸡蛋烧饼（大士院）`、`红歌烧饼店（大士院店）`、`绝味水煮油炸（大士院店）`、`小柴米·传统江西菜（八一广场恒茂店）`、`鑫郭氏·南昌20年大排档（绳金塔总店）`）
  - **范围外与未定位段数**：19（2 段范围外：`熊庆彬小锅小灶（莲塘力高总店）` 2 博主合用；17 段未定位诚实标 `coordinates: null` / `unlocated`）

## 2. 冻结底图与 OSM 真实路网
- **Protomaps 矢量底图**：`map-base/data/cities/nanchang/nanchang.pmtiles`（`7,251,348` 字节，SHA256 `0da549788f5905b081cdc5b9264dbc1d247a2073bf6ee7eabae9a7968597f28f`），z15 共 `460/460` 瓦片、`2,449` 命名道路分组。
- **Geofabrik 江西省原始 OSM 路网**：来源 `jiangxi-latest.osm.pbf`（快照 `2026-11-25`），`food-road-network.json`（`8,882,983` 字节，LF，SHA256 `53f64576bcc2a709a22c17cfacbabdcf408067e3f31067b4a8f9c0ce4707852d`，`128,151` 节点 / `25,276` way），`.gitattributes` 已锁定 LF。

## 3. Release 素材包与核验边界
- **一期 Release**：[media-2026-11-27-nanchang](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-27-nanchang)（ID `460853689`，8/8 `uploaded`，`1,186,760,911` B）
- **二期 Release**：[media-2026-11-28-nanchang-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-28-nanchang-batch2)（ID `461638914`，8/8 `uploaded`，`811,183,783` B）
- **三期 Release**：[media-2026-11-29-nanchang-batch3](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-nanchang-batch3)（ID `462826665`，6/6 `uploaded`，`1,096,138,328` B）
- **四期 Release**：[media-2026-11-30-nanchang-batch4](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-nanchang-batch4)（ID `462986669`，8/8 附件均 `uploaded`、0 `starter`，见 [release-assets-batch4-20261130.json](release-assets-batch4-20261130.json)，ZIP 共 `853,248,264` B）
  - `nc-yuninaodai-7661458422240394929`：`39,140,287` B（SHA256 `518484957dc8772a9b485447b18138cc10b1dc80eb403da068525457c74ccdad`）
  - `nc-wulala-7330113636091825462`：`223,699,050` B（SHA256 `672f1c0811bd6cc969a0aba4fccd9da390c921203d2a4bbce7caf3d8e6c1fc74`）
  - `nc-dage-7560660487492521254`：`265,979,530` B（`FOODCITY_CRF=28`，SHA256 `5ff8b705a656e549b00de240bcd99442fa28553168f7bd7c2eb3eebb90815ee9`）
  - `nc-laowang-7381381901979749673`：`324,429,397` B（`FOODCITY_CRF=28`，SHA256 `906db5b7390b721dffbd5598d4b545a1229b521a0f349c47639c5c4492c4042b`）
- **五期 Release**：[media-2026-11-30-nanchang-batch5](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-nanchang-batch5)（ID `463293693`，10/10 附件均 `uploaded`、0 `starter`，见 [release-assets-batch5-20261130.json](release-assets-batch5-20261130.json)，ZIP 共 `1,383,352,806` B）
  - `nc-xunweizhongguo-7602642016060722438`：`76,131,042` B（SHA256 `762376393c006d4fb9c989c352ff4c4f4fc7f68163ea6420ea9faba4b5bbc699`）
  - `nc-mizijun-7553581888410078516`：`192,995,938` B（SHA256 `110599b8a7f0b19256ab4d4a8eef9506d550d8aefdd07991d8c6b82f451af9d8`）
  - `nc-zuichanxiaochi-7656848782604176675`：`335,274,420` B（SHA256 `73088245cc99c0871f29bf49733c81c9ae63b1b32ffaf0ec56da46de2600ef64`）
  - `nc-zhuxiaotian-7497916394617982223`：`344,595,265` B（SHA256 `35fb231019ff659efbc8b65c98f48e2a84f1aafb51e786b8c0f13bd347336b68`）
  - `nc-tczhongguo-7633005547062594850`：`434,356,141` B（`FOODCITY_CRF=30`，SHA256 `85292d1e614963fa1aa591db3010c1be432c3aa496f07764b6eaa8f4fa0e077c`）
- **实际远端下载与隔离导入抽样范围**：在无 `.local` 隔离临时目录中实际从四/五期 Release 远端下载四期 `nc-yuninaodai-7661458422240394929`（`39,140,287` B）与五期 `nc-xunweizhongguo-7602642016060722438`（`76,131,042` B），本地重算 SHA256 与索引 100% 一致；两包首轮 `media:import -- --city nanchang` 各写入 `clips: 1, newFiles: 3`，重复导入均为 `newFiles: 0`。其余四/五期 7 包已完成全量服务端 digest 核对与本机全量转码实播验证，未执行全量远端重下载。

## 4. 自动化与端到端验证结果
- `node scripts/review-nanchang-data.mjs --require-bundles`：**8/8 PASS**（含 `media-bundles.json` 全库 `367` 条 / 南昌 `20` 条校验）
- `python scripts/review-nanchang-browser.py`（[nanchang-browser-qa-20261130.json](nanchang-browser-qa-20261130.json)）：**19/19 PASS**
  - 本机完整媒体目录下完成双采样播放推进（`dt >= 0.3s && !paused`）、切店与 `Escape` 保留旧 `<video>` 引用 `&&` 强断言停音、**`老南昌白糖糕（大士院）` 4 博主同店切换实播与停音**、跨赣江 3 站「直线 ↔ 沿路」切换、`1440×960` / `390×844` / `320×680` / `736×414` 四视口在屏内且媒体占比 `>= 2/3`、`preview-nanchang.html`（51 卡片）、`videos-nanchang.html`（96 卡片）/ `places-nanchang.html`（69 卡片）及重庆/武汉/郑州跨城零串城验证。
- 无 `.local` 媒体干净临时检出构建（`npm.cmd ci && npm.cmd run build`）：10 城通过，`1,109` 张封面 0 丢失、0 脏文件。
