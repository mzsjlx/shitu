# 南昌（`nanchang`）美食地图扩充交付记录（2026-12-03 七期汇总）

## 1. 城市配置与合并规模（一至七期全量）
- **分支 / 基线 / PR**：`codex/city-nanchang-prep`（基于 `origin/main` 9 城基线 `a13549f`），更新 [PR #16](https://github.com/mzsjlx/shitu/pull/16)
- **城市标识**：`cityId: "nanchang"`，`sourceId` 前缀 `nc-`，`amapCityCode: "360100"`，`activeCity` 保持 `chongqing`
- **底图范围**：`[115.77, 28.58, 116.01, 28.76]`，`center: [115.89, 28.68]`（横跨东湖/西湖/青山湖/青云谱老城与新建区/红谷滩赣江两岸）
- **七期新增、跨博主归并与诚实留白**：
  - **有效入库 3 作品 / 12 片段**（全部实拍验证并保留原作者、原页与真实发布日期）：
    - `章余飞不是章鱼飞`（`nc-zhangyufei-7536061318390910260`，2025-08-08，4 段全部标注跨年实拍说明 `footageNote`）：
      - `又一家烧烤（红谷店）`（194s 实拍双层夜景门头与红谷滩桌垫，红谷滩区怡园路与凤凰中大道交叉口名门世家西门，OSM 锚点 `way/206695803` / `node/3724007130`，偏移 `15.2m`）。
      - **3 处跨博主归并**：`秦胖子肉陀良心店`（西湖区石头街 108 号）、`打平伙·鲜辣小炒`（98s 实拍“打平伙 鲜辣小炒”红牌与邻侧“汉昀 / 洪城商管”大厦，归并至红谷滩区江报路 499 巷第一街区）、`春字号·乡野江西菜`（284s 万寿宫街区竖招，归并至西湖区万寿宫 C5 栋）。
    - `黄奇怪`（`nc-huangqiguai-7675001763715741044`，2026-08-17，1 段）：
      - `居民楼夜宵私房菜（铁板八爪鱼/捞汁海鲜）`：15 秒短片全程为居民楼院落摆桌夜宵，未出现店招或路牌线索，诚实标为 `unlocated`（`coordinates: null`）。
    - `迟子咕噜噜`（`nc-chizigululu-7690520147135663370`，2026-09-28，7 段）：
      - **3 处新在图店**：`下午1点半美味肉饼（翠苑路店）`（62s 实拍门头及电话 `15088622706`，红谷滩区翠苑路 `way/229566652` / `node/2381408554`，偏移 `6.5m`）、`老字号百味水煮（羊子街店）`（220s 实拍转角“老字号 百味水煮”店招与“羊子街”蓝路牌，西湖区羊子街 `way/217395776` / `node/8313591580`，偏移 `20.9m`）、`春洪猪血店（包家巷店）`（290s 实拍红招与 300s《春洪猪血店赋》，西湖区包家巷 89 号 `way/231335584` / `node/13037247535`，偏移 `3.7m`）。
      - **1 处跨博主归并**：`昌大南号·老南昌土特产`（164s 万寿宫对面整栋门头，归并至西湖区中山路老点）。
      - **3 处诚实标为 `unlocated`**：`社区老式拌粉瓦罐汤（老五便利旁）`、`社区小炒馆（文…社区对面待核）`、`巷弄原浆水酒铺（10元/斤）`。
- **全量规模统计（一至七期）**：
  - **作品数**：26（一期 4 + 二期 4 + 三期 3 + 四期 4 + 五期 5 + 六期 3 + 七期 3）
  - **独立作者数**：24（`演员王迅` 2 部、`TC在中国` 2 部均保留独立来源）
  - **片段数**：136（全部实测 FFprobe H.264 + AAC，仓库封面共 136 张；2024/2025 年老片共 9 来源 30 段均已全量补齐 `footageNote`）
  - **去重点数**：101（其中 **20 处多切片合并点**：含 **19 处跨博主同店 `placeId` 归并** + 1 处`超越猪血粉（桃苑西路店）`同作品二访双切片合并）
  - **在图点数**：73 处去重地点（对应 107 条在图切片，100% 绑定真实整型 OSM `way` 与所属 `nodeId` 并连通主分量）
  - **范围外与未定位段数**：29（2 段范围外：`熊庆彬小锅小灶（莲塘力高总店）` 2 博主合用；27 段未定位诚实标 `coordinates: null` / `unlocated`）

## 2. 冻结底图与 OSM 真实路网
- **Protomaps 矢量底图**：`map-base/data/cities/nanchang/nanchang.pmtiles`（`7,251,348` 字节，SHA256 `0da549788f5905b081cdc5b9264dbc1d247a2073bf6ee7eabae9a7968597f28f`），z15 共 `460/460` 瓦片、`2,449` 命名道路分组。
- **Geofabrik 江西省原始 OSM 路网**：来源 `jiangxi-latest.osm.pbf`（快照 `2026-11-25`），`food-road-network.json`（`8,882,983` 字节，LF，SHA256 `53f64576bcc2a709a22c17cfacbabdcf408067e3f31067b4a8f9c0ce4707852d`，`128,151` 节点 / `25,276` way），`.gitattributes` 已锁定 LF。

## 3. Release 素材包与核验边界
- **一期至六期 Release**：
  - 一期 [media-2026-11-27-nanchang](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-27-nanchang)（ID `460853689`，8/8 `uploaded`，`1,186,760,911` B）
  - 二期 [media-2026-11-28-nanchang-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-28-nanchang-batch2)（ID `461638914`，8/8 `uploaded`，`811,183,783` B）
  - 三期 [media-2026-11-29-nanchang-batch3](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-nanchang-batch3)（ID `462826665`，6/6 `uploaded`，`1,096,138,328` B）
  - 四期 [media-2026-11-30-nanchang-batch4](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-nanchang-batch4)（ID `462986669`，8/8 `uploaded`，`853,248,264` B，[release-assets-batch4-20261130.json](release-assets-batch4-20261130.json)）
  - 五期 [media-2026-11-30-nanchang-batch5](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-nanchang-batch5)（ID `463293693`，10/10 `uploaded`，`1,383,352,806` B，[release-assets-batch5-20261130.json](release-assets-batch5-20261130.json)）
  - 六期 [media-2026-12-02-nanchang-batch6](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-02-nanchang-batch6)（ID `466154004`，6/6 `uploaded`，`758,965,334` B，[release-assets-batch6-20261202.json](release-assets-batch6-20261202.json)）
- **七期 Release**：[media-2026-12-03-nanchang-batch7](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-03-nanchang-batch7)（ID `467307359`，6/6 附件均 `uploaded`、0 `starter`，见 [release-assets-batch7-20261203.json](release-assets-batch7-20261203.json)，ZIP 共 `645,861,463` B）：
  - `nc-zhangyufei-7536061318390910260`：`295,765,629` B（`FOODCITY_CRF=28`，SHA256 `33be7db90cc1ce04fa246f290e8c00c144f1b6601a61c4a3604cffacdc954f2b`，`clips: 4`）
  - `nc-huangqiguai-7675001763715741044`：`36,793,724` B（`FOODCITY_CRF=28`，SHA256 `7ec01f0f0db9703dc47cbfa8a6b793015c4d61cd5c2da9581bd6bbe6d81eca7f`，`clips: 1`）
  - `nc-chizigululu-7690520147135663370`：`313,302,110` B（`FOODCITY_CRF=28`，SHA256 `e68c4f38c7e9db35748facc718dc53d9999ca5eff4ccb0368d4b8d03656d4ea`，`clips: 7`）
- **实际远端下载与隔离导入抽样范围**：在无 `.local` 隔离临时目录（`shitu-clean-batch7-*`）中实际从七期 Release 远端下载样本包 `shitu-media-nc-huangqiguai-7675001763715741044-74fdddfe741aa67f.zip`（`36,793,724` B），本地重算 SHA256 与清单 `7ec01f0f0db9703dc47cbfa8a6b793015c4d61cd5c2da9581bd6bbe6d81eca7f` 一致；首轮 `npm run media:import` 写入 `clips: 1, newFiles: 3`，重复导入输出 `newFiles: 0`。其余七期大包（`nc-zhangyufei` `295,765,629` B 与 `nc-chizigululu` `313,302,110` B）已完成全量 Release API 服务端 `digest` 与包体大小核对，以及本机转码全量实播验证，未在临时隔离目录全量重下该两包。

## 4. 自动化与端到端验证结果
- `node scripts/review-nanchang-data.mjs --require-bundles`：**8/8 PASS**（含 `media-bundles.json` 全库 `373` 条 / 南昌 `26` 条 / `18` Release 校验）
- `python scripts/review-nanchang-browser.py`（[nanchang-browser-qa-20261203.json](nanchang-browser-qa-20261203.json)）：**19/19 PASS**
  - 本机完整媒体目录下完成双采样播放推进（`dt = 0.719s && !paused`）、切店与 `Escape` 保留旧 `<video>` 引用 `&&` 强断言停音、`老南昌白糖糕（大士院）` 5 博主同店切换实播与停音（`dt1 = 0.809s` / `dt2 = 0.804s`）、跨赣江 3 站「直线 ↔ 沿路」切换（`5146.9m` ↔ `6344.9m`，路牌 `沿路约 1.5 公里` / `沿路约 4.9 公里`）、`1440×960` / `390×844` / `320×680` / `736×414` 四视口在屏内且媒体占比 `>= 2/3`、`preview-nanchang.html`（`73` 卡片）、`videos-nanchang.html`（`136` 卡片）/ `places-nanchang.html`（`101` 卡片）及重庆（`81`）/ 武汉（`104`）/ 郑州（`140`）跨城零串城验证。
- 无 `.local` 媒体干净临时检出构建（`npm ci && npm run build`）：10 城通过，全库 `1,149` 张封面（含南昌 `136` 张）0 丢失。
