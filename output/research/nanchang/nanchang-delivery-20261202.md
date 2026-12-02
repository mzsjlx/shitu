# 南昌（`nanchang`）美食地图扩充交付记录（2026-12-02 六期汇总）

## 1. 城市配置与合并规模（一至六期全量）
- **分支 / 基线 / PR**：`codex/city-nanchang-prep`（基于 `origin/main` 9 城基线 `a13549f`），交付 [PR #16](https://github.com/mzsjlx/shitu/pull/16)
- **城市标识**：`cityId: "nanchang"`，`sourceId` 前缀 `nc-`，`amapCityCode: "360100"`，`activeCity` 保持 `chongqing`
- **底图范围**：`[115.77, 28.58, 116.01, 28.76]`，`center: [115.89, 28.68]`（横跨东湖/西湖/青山湖/青云谱老城与新建区/红谷滩赣江两岸）
- **六期新增、归并与核实剔除说明**：
  - **有效入库 3 作品 / 28 片段**（均保留原作者、原页与 2026 年实际发布日期）：
    - `南昌李知恩`（`nc-nanchanglizhien-7602561817177443249`，2026-02-03）：`云境·豫章宴（豫章食礼）`（1 段，新建区长堎镇文化大道红谷峰尚东侧约 240 米，原片 36s 灯箱“豫章宴”与 60s 膳单“豫章食禮”相互印证）。
    - `爱吃西瓜的欢乐`（`nc-aichixigua-7634847051235487411`，2026-05-01）：4 段均具清晰路牌/地图卡片定位：
      - `品之味餐厅（南京东路店）`（16s 点评地址卡“青山湖区南京东路天健苑住宅小区门面”）
      - `飞哥烧烤店（系马桩店）`（52s 字幕明示“一定要去系马桩店”）
      - `味徕地道南昌味（墅溪路店）`（85s 实拍门头与点评地址卡“青云谱区墅溪路与洪都南大道交叉口东南 60 米”）
      - `湖边人家（南湖路店）`（116s 点评定位“东湖区南湖路 23 号（状元桥旁边）”及 142s “南湖停车场”路牌）
    - `迈扣来了`（`nc-maikoulaile-7659253474655535336`，2026-07-06）：23 段（全片左下角实拍店名角标）：
      - **13 处新在图店**：`超越猪血粉（桃苑西路店）`、`董胖子煎包店（桃苑/邓家巷）`、`鲟阳渔村（青山湖店）`（贤士湖中大路）、`香香园炸鸡·洪都大拇指烤肠（鸿鹏福邸店）`（386s 背景“新溪…”路牌 + 袁记云饺）、`牛魔王牛肉粉面饭（洪都店）`（新溪桥东一路鸿鹏福邸 3 栋）、`幸福小吃（羊子巷店）`、`美康饮品（羊子巷店）`（205 号）、`沈字坊臭豆腐（羊子巷总店）`（102 号）、`蜀韵冰社（羊子街店）`、`周记生煎（筷子巷 / 船山路店）`（802s 电线杆路牌“筷子巷”与“英子水果店”）、`六朝门（保赤仓店）`（中山路保赤仓 1 号）、`小袁臭豆腐（中山路店）`（846s 实拍“DAY纪念日百货”中山路 99 号旁）、`芹芹水煮（船山路店）`。
      - **3 处跨博主归并 + 1 处同店二访合并**：归并入`江鹰包行（大士院店）`、`老南昌白糖糕（大士院）`、`梅梅小吃店（大士院）`；第 13 段回访`超越猪血粉`品尝肥肠炸酱面以同 `placeId` 合并至该点。
      - **6 处诚实标为 `unlocated`**：`老字号胖子早点`、`南柴油炸小吃`、`谭十三`（多门店未明示分店）、`周魏早餐`、`红歌烧饼（分店待核）`、`卢记向塘板鸭`（多点分销未标分店）。
  - **实测核实剔除 1 条跨城链接**：
    - `庞师不是师`（`https://v.douyin.com/Zu7vh9bfErU/`，视频 ID `7623269688767754482`）：下载并检查拼接图与全片音频后确认全程实拍于**江西景德镇**（片头 20s 实景“景德镇北站”、片尾口播“拜拜，景德镇”），并非南昌探店，已诚实剔除并清理 `.local` 暂存原片，未混入南昌图面。
- **全量规模统计（一至六期）**：
  - **作品数**：23（一期 4 + 二期 4 + 三期 3 + 四期 4 + 五期 5 + 六期 3）
  - **独立作者数**：21（`演员王迅` 2 部、`TC在中国` 2 部均保留独立来源）
  - **片段数**：124（全部实测 FFprobe H.264 + AAC，仓库封面共 124 张；2024/2025 年老片共 8 来源 26 段已全量补齐 `footageNote`）
  - **去重点数**：93（其中 **18 处多切片合并点**：含 **17 处跨博主同店 `placeId` 归并** + 1 处`超越猪血粉（桃苑西路店）`同作品二访双切片合并）
  - **在图点数**：69 处去重地点（对应 99 条在图切片，100% 绑定真实整型 OSM `way` 与所属 `nodeId` 并连通主分量）
  - **范围外与未定位段数**：25（2 段范围外：`熊庆彬小锅小灶（莲塘力高总店）` 2 博主合用；23 段未定位诚实标 `coordinates: null` / `unlocated`）

## 2. 冻结底图与 OSM 真实路网
- **Protomaps 矢量底图**：`map-base/data/cities/nanchang/nanchang.pmtiles`（`7,251,348` 字节，SHA256 `0da549788f5905b081cdc5b9264dbc1d247a2073bf6ee7eabae9a7968597f28f`），z15 共 `460/460` 瓦片、`2,449` 命名道路分组。
- **Geofabrik 江西省原始 OSM 路网**：来源 `jiangxi-latest.osm.pbf`（快照 `2026-11-25`），`food-road-network.json`（`8,882,983` 字节，LF，SHA256 `53f64576bcc2a709a22c17cfacbabdcf408067e3f31067b4a8f9c0ce4707852d`，`128,151` 节点 / `25,276` way），`.gitattributes` 已锁定 LF。

## 3. Release 素材包与核验边界
- **一期 Release**：[media-2026-11-27-nanchang](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-27-nanchang)（ID `460853689`，8/8 `uploaded`，`1,186,760,911` B）
- **二期 Release**：[media-2026-11-28-nanchang-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-28-nanchang-batch2)（ID `461638914`，8/8 `uploaded`，`811,183,783` B）
- **三期 Release**：[media-2026-11-29-nanchang-batch3](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-nanchang-batch3)（ID `462826665`，6/6 `uploaded`，`1,096,138,328` B）
- **四期 Release**：[media-2026-11-30-nanchang-batch4](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-nanchang-batch4)（ID `462986669`，8/8 `uploaded`，`853,248,264` B，[release-assets-batch4-20261130.json](release-assets-batch4-20261130.json)）
- **五期 Release**：[media-2026-11-30-nanchang-batch5](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-nanchang-batch5)（ID `463293693`，10/10 `uploaded`，`1,383,352,806` B，[release-assets-batch5-20261130.json](release-assets-batch5-20261130.json)）
- **六期 Release**：[media-2026-12-02-nanchang-batch6](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-02-nanchang-batch6)（ID `466154004`，6/6 附件均 `uploaded`、0 `starter`，见 [release-assets-batch6-20261202.json](release-assets-batch6-20261202.json)，ZIP 共 `758,965,334` B）：
  - `nc-nanchanglizhien-7602561817177443249`：`81,252,095` B（`FOODCITY_CRF=28`，SHA256 `5decc2913dadf08085247f42126daef79cd5c770c63ab7758f50352511d38db3`，`clips: 1`）
  - `nc-aichixigua-7634847051235487411`：`96,400,385` B（`FOODCITY_CRF=28`，SHA256 `09e8820e0c8dec4a7fbd930db0db873ddbdb5b31f460f3316a4d427ba04028da`，`clips: 4`）
  - `nc-maikoulaile-7659253474655535336`：`581,312,854` B（`FOODCITY_CRF=32`，SHA256 `214adfdcf4b28a02828ce56c9579480d0c4542366e2bd3f90005d7e277d0001b`，`clips: 23`）
- **实际远端下载与隔离导入抽样范围**：在无 `.local` 隔离临时目录中实际从六期 Release 远端下载 `nc-nanchanglizhien-7602561817177443249`（`81,252,095` B）与 `nc-aichixigua-7634847051235487411`（`96,400,385` B），本地重算 SHA256 与索引 100% 一致；两包首轮 `npm run media:import` 分别写入 `clips: 1, newFiles: 3` 与 `clips: 4, newFiles: 9`，重复导入均为 `newFiles: 0`。`nc-maikoulaile`（`581,312,854` B）已完成全量服务端 digest 核对与本机 `CRF 32` 全量转码实播验证，未在临时隔离目录重下该单包。

## 4. 自动化与端到端验证结果
- `node scripts/review-nanchang-data.mjs --require-bundles`：**8/8 PASS**（含 `media-bundles.json` 全库 `370` 条 / 南昌 `23` 条 / `17` Release 校验）
- `python scripts/review-nanchang-browser.py`（[nanchang-browser-qa-20261202.json](nanchang-browser-qa-20261202.json)）：**19/19 PASS**
  - 本机完整媒体目录下完成双采样播放推进（`dt >= 0.3s && !paused`）、切店与 `Escape` 保留旧 `<video>` 引用 `&&` 强断言停音、**`老南昌白糖糕（大士院）` 5 博主同店切换实播与停音**、跨赣江 3 站「直线 ↔ 沿路」切换、`1440×960` / `390×844` / `320×680` / `736×414` 四视口在屏内且媒体占比 `>= 2/3`、`preview-nanchang.html`（69 卡片）、`videos-nanchang.html`（124 卡片）/ `places-nanchang.html`（93 卡片）及重庆/武汉/郑州跨城零串城验证。
- 无 `.local` 媒体干净临时检出构建（`npm ci && npm run build`）：10 城通过，`1,137` 张封面 0 丢失、0 脏文件。
