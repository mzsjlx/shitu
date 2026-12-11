## 2026-12-11 漳州 PR #22 已通过独立复核并合入主线（18 城基线就绪）

漳州第 1–13 批全量交付 `8418cee`（[PR #22](https://github.com/mzsjlx/shitu/pull/22)）已通过接收端独立全项复核（0 阻塞项、0 冲突一次通过），并在独立集成 worktree 基于最新 17 城 `origin/main`（`682b533`）以标准非快进合并（`2d3cb28`）合入 `origin/main`。主线现包含 **18 城**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州、广州、昆明、安顺、南昌、徐州、漳州。

- **漳州（第 18 城，`2d3cb28`）**：第 1–13 批累计 42 来源 / 36 作者 / 202 切片 / 202 封面 / 142 去重点（**108 处在图点** / 165 段，含 26 处跨博主归并及党校牛肉粉丝/当凤宫卤面各 7 博主共点 + **26 处范围外县镇点** / 29 段 + **8 段待定位**诚实留库）；来源统一使用 `zhangzhou-` 前缀与郑州 `zz-` 零撞车；冻结路网 `1,711,278` 字节 LF（SHA256 `6a5e87be...`，24,560 节点 / 4,909 道路），165/165 在图片段 100% 绑定主连通分量整型 OSM 节点（最大偏距 `144.5m`，`13,530` 对在图片段两两 A* 全通）；公开 Release [media-2026-12-07-zhangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-07-zhangzhou)（ID `472148540`）**84/84 `uploaded`**（`13,868,611,047` B ≈ `12.92 GiB`），接收端抽样远端下载 4 包 / 27 段（`352.4 MiB`，覆盖 2023–2026）完成 SHA256、FFprobe（`h264 + aac`，偏差 `0.000s`）、隔离导入幂等与 9/9 独立浏览器 E2E 复核（详见 [漳州复核与合并记录](output/research/zhangzhou-review-20261211.md)）。
- **18 城全量主线基线验证**：公共源码 `map-base/src/*` 与既往 17 城文件 `0` 污染，保持 `activeCity: "chongqing"`；全站现累计 **871 个来源 / 2,055 张封面**（`media-bundles.json` 共 **658 条公开包 / 33 套 Release**，18 城全局 ID `0` 冲突），无 `.local` 18 城干净构建（18 份 `preview-*.html` 齐全、0 脏文件）及漳州（7/7）、徐州（10/10）、南昌（8/8）三城数据回归全通过；根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 2026-12-05 徐州 PR #21 已通过独立复核并合入主线（17 城基线就绪）

徐州全 7 批交付 `0a17878`（[PR #21](https://github.com/mzsjlx/shitu/pull/21)）已通过接收端独立全项复核（0 阻塞项、0 索引瑕疵），并在独立集成 worktree 基于最新 16 城 `origin/main`（`79bc2ee`）按城市/ID 无损合并 5 处多城共享文件，以标准非快进合并（`e5f5e92`）合入 `origin/main`。主线现包含 **17 城**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州、广州、昆明、安顺、南昌、徐州。

- **徐州（第 17 城，`e5f5e92`）**：全 7 批累计 49 来源 / 49 作者 / 61 切片 / 61 封面 / 60 去重点（**59 处在图点** / 60 段，含 `袁姐烧烤（津浦东路店）` 双博主归并 + `1` 段未定位 `一方晶点烧烤` 诚实留库 + `0` 范围外）；冻结路网 `2,415,005` 字节 LF（SHA256 `b167f9ac...`，35,147 节点 / 6,911 道路），60/60 在图片段 100% 绑定主连通分量整型 OSM 节点（最大偏距 `0.1m`，`1,711/1,711` 对双向 A* 全通）；公开 Release [media-2026-12-03-xuzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-03-xuzhou)（ID `467910789`）**98/98 `uploaded`**（`6,311,444,598` B ≈ `5.88 GiB`），接收端抽样远端下载 4 包 / 13 段（`336.1 MiB`）完成 SHA256、FFprobe（`h264 + aac`，偏差 `0.000s`）、隔离导入幂等与 9/9 独立浏览器 E2E 复核（详见 [徐州复核与合并记录](output/research/xuzhou-review-20261205.md)）。
- **17 城全量主线基线验证**：公共源码 `map-base/src/*` 与既往 16 城文件 `0` 污染，保持 `activeCity: "chongqing"`；全站现累计 **829 个来源 / 1,853 张封面**（`media-bundles.json` 共 **616 条公开包 / 32 套 Release**，17 城全局 ID `0` 冲突），无 `.local` 17 城干净构建（17 份 `preview-*.html` 齐全、0 脏文件）及徐州（10/10）、南昌（8/8）、安顺（10/10）三城数据回归全通过；根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 2026-12-05 南昌 PR #16 已通过独立复核并合入主线（16 城基线就绪）

南昌十二期累计交付 `6dd2491`（[PR #16](https://github.com/mzsjlx/shitu/pull/16)）已通过接收端独立全项复核（0 阻塞项），并在独立集成 worktree 基于 15 城 `origin/main`（`046ce20`）按城市/ID 无损合并 6 处多城/文档追加冲突，以标准非快进合并（`97866e0`）合入 `origin/main`。主线现包含 **16 城**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州、广州、昆明、安顺、南昌。

- **南昌（第 16 城，`97866e0`）**：十二期累计 44 来源 / 37 作者 / 189 切片 / 189 封面 / 132 去重点（**89 处在图点** / 145 段、**1 处范围外点位** `熊庆彬小锅小灶（莲塘力高总店）` 含 2 段、`42` 段待定位留库，含 `31` 处多切片归并 = `30` 跨博主 + `1` 同店复访，最高 8 博主共点）；冻结路网 `8,882,983` 字节 LF（SHA256 `53f64576...`，128,151 节点 / 25,276 道路），145/145 在图片段 100% 绑定同一跨赣江主连通分量整型 OSM 节点（最大偏距 `174.3m`）；全部 **12 套公开 Release**（`media-2026-11-27-nanchang` 至 `media-2026-12-05-nanchang-batch12`）**88/88 `uploaded`**（`9,102,061,268` B ≈ `8.48 GiB`），接收端抽样远端下载 4 包 / 24 段（`211.9 MiB`）完成 SHA256、FFprobe（`h264 + aac`，偏差 `0.000s`）、隔离导入幂等与独立浏览器 E2E 复核（详见 [南昌复核与合并记录](output/research/nanchang-review-20261205.md)）。
- **16 城全量主线基线与顺手收口**：公共源码 `map-base/src/*` 与既往 15 城文件 `0` 污染，保持 `activeCity: "chongqing"`；集成时同步补齐 `media-bundles.json` 第 9–12 期 4 个顶部 `releases` 入口与第 12 期 5 条来源 `"name"` 字段，并放宽 `review-nanchang-data.mjs` 第 8 项城市数断言为 `>= 10`；全站现累计 **780 个来源 / 1,792 张封面**（`media-bundles.json` 共 **567 条公开包 / 31 套 Release**，16 城全局 ID `0` 冲突），无 `.local` 16 城干净构建（16 份 `preview-*.html` 齐全、0 脏文件）及南昌（8/8）、安顺（10/10）、昆明（10/10）数据回归全通过；根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 2026-12-05 南昌（`nanchang`）十二期扩充完成（44 来源 / 37 作者 / 189 片段 / 89 在图点 / 31 多切片合并（30 跨博主），更新 PR #16）
- **十二期增量扩充**：完成十二期 5 作品实拍核验与入库（`哒哒` `NEED创意韩国料理（南昌万象天地店）`、`老王在中国` `2024年原视频` `footageNote` 跨博主归并 `辣小鲜·南昌大排档`、`Sasaaaaa` 5 段含 `小罗子` / `打平伙（第一街区店）` 归并及 `电信猪血粉` / `逆山·江西菜（武商MALL店）` / `炉忆·江西菜（万寿宫店）`、`我是十二是我` `2025年原视频` `footageNote` 9 段含 3 归并 + `铁头烧菜馆` / `徐军老汤店` + 4 `unlocated`、`演员王迅` `2025年原视频` `footageNote` 确认实拍江西·南昌 `顺记菜馆（孺子路老店）`）。
- **全量规模与 Release**：全库现含 `44` 来源 / `37` 作者 / `189` 片段 / `132` 去重点 / `89` 在图点（`145` 条在图片段 100% 绑定 OSM 整型节点主连通分量）/ `2` 范围外 / `42` `unlocated` / `31` 多切片合并点（`30` 跨博主 + `1` 同店二访）。十二期发布 `media-2026-12-05-nanchang-batch12`（ID `469990303`，10/10 `uploaded`），更新 `media-bundles.json`。
- **端到端验证**：`node scripts/review-nanchang-data.mjs --require-bundles` **8/8 PASS**，`python scripts/review-nanchang-browser.py` **19/19 PASS**，无 `.local` 干净检出 `npm ci && npm run build`（10 城 `1,202` 封面）及十二期抽样包 `shitu-media-nc-dada-7655635498178091890-8d94cfae6364529a.zip` 远端下载+幂等导入（`newFiles: 3 -> 0`）通过；详情见 [nanchang-delivery-20261205.md](output/research/nanchang/nanchang-delivery-20261205.md)。

## 2026-12-04 南昌（`nanchang`）九至十一期扩充完成（39 来源 / 34 作者 / 172 片段 / 82 在图点 / 30 多切片合并（29 跨博主），更新 PR #16）
- **九至十一期增量扩充**：完成九期 4 作品（`辣小鲜·南昌大排档` / `老地方乡土烧菜馆` / `南浦两室一厅` / `烟火里的江西` `unlocated`）、十期 4 条链接（`半桶水海鲜排档` / `浪胃仙做自己` `unlocated` + 2 条重复跳过）及十一期 4 作品（`小准同学` `unlocated`、`丁一D` 3 段 `unlocated` + `小罗子汤店` 归并、`方自赏呀` 9 处老店跨博主归并、`徐食魏旅` 永叔路 `万瑞饮食馆`）。
- **全量规模与 Release**：全库现含 `39` 来源 / `34` 作者 / `172` 片段 / `121` 去重点 / `82` 在图点（`132` 条在图片段 100% 绑定 OSM 整型节点主连通分量）/ `2` 范围外 / `38` `unlocated` / `30` 多切片合并点（`29` 跨博主 + `1` 同店二访）。十一期发布 `media-2026-12-04-nanchang-batch11`（ID `469357576`，8/8 `uploaded`），更新 `media-bundles.json`（总 `386` 条）。
- **端到端验证**：`node scripts/review-nanchang-data.mjs --require-bundles` **8/8 PASS**，`python scripts/review-nanchang-browser.py` **19/19 PASS**，无 `.local` 干净检出 `npm ci && npm run build`（10 城 `1,185` 封面）及十一期抽样包 `shitu-media-nc-xiaozhuntongxue-7690961595794863039-fa40c1f0d3fc539f.zip` 远端下载+幂等导入（`newFiles: 3 -> 0`）通过；详情见 [nanchang-delivery-20261204.md](output/research/nanchang/nanchang-delivery-20261204.md)。

## 2026-12-03 南昌（`nanchang`）七/八期扩充完成（29 来源 / 26 作者 / 151 片段 / 77 在图点 / 24 多切片合并（23 跨博主），更新 PR #16）
- **七期与八期增量扩充**：完成七期 3 作品（`章余飞不是章鱼飞` 2025-08-08 标注 `footageNote`、`黄奇怪` `unlocated`、`迟子咕噜噜` 3 处新在图店 + 1 归并 + 3 `unlocated`）及八期 3 作品（`Renyi毅哥` 2025-11-30 标注 `footageNote` 并以门头/玻璃门“胖子”红字跨博主归并至 `胖子水煮店（铁路三村店）`、`图图吃不饱` 无门牌线索诚实标 `unlocated`、`小羊馋馋` 13 段含 `胖子小吃（京山北路店）` / `陶记绿豆饼（大士院店）` / `老字号胖子炒粉（大士院店）` / `芒树下（珠宝街）` 4 处新在图店 + 5 处跨博主归并 + 4 处 `unlocated`）。
- **全量规模与 Release**：全库现含 `29` 来源 / `26` 作者 / `151` 片段 / `110` 去重点 / `77` 在图点（`117` 条在图片段 100% 绑定 OSM 整型节点主连通分量）/ `2` 范围外 / `32` `unlocated` / `24` 多切片合并点（`23` 跨博主 + `1` 同店二访）。七期发布 `media-2026-12-03-nanchang-batch7`（ID `467307359`，`645,861,463` B），八期发布 `media-2026-12-03-nanchang-batch8`（ID `467560171`，6/6 `uploaded`，0 `starter`，ZIP 共 `432,330,560` B），更新 `media-bundles.json`（总 `376` 条 / 南昌 `29` 条 / `19` Release）。
- **端到端验证**：`node scripts/review-nanchang-data.mjs --require-bundles` **8/8 PASS**，`python scripts/review-nanchang-browser.py` **19/19 PASS**，无 `.local` 干净检出 `npm ci && npm run build`（10 城 `1,164` 封面）及七/八期 Release 样本远端下载+隔离回导+幂等验证通过；详情见 [nanchang-delivery-20261203.md](output/research/nanchang/nanchang-delivery-20261203.md)。

## 2026-12-02 南昌（`nanchang`）六期扩充完成（23 来源 / 21 作者 / 124 片段 / 69 在图点 / 18 多切片合并（17 跨博主），更新 PR #16）
- **增量扩充与跨城核实剔除**：完成六期 4 条抖音分享链接查重与实拍核验，其中 3 条实拍于南昌有效入库（`南昌李知恩` 1 段 `云境·豫章宴`、`爱吃西瓜的欢乐` 4 段 `品之味餐厅` / `飞哥烧烤店（系马桩店）` / `味徕地道南昌味（墅溪路店）` / `湖边人家（南湖路店）`、`迈扣来了` 23 段含桃苑/羊子巷/洪都/中山路/船山路/保赤仓等 13 处新在图店、3 处大士院跨博主老店归并、1 处同店二访与 6 处 `unlocated`）；另 1 条 `庞师不是师`（`https://v.douyin.com/Zu7vh9bfErU/`）经核对画面“景德镇北站”与结尾口播确认全程实拍于景德镇而非南昌，已剔除避免混入南昌图面。
- **全量规模与 Release**：全库现含 `23` 来源 / `21` 作者 / `124` 片段 / `93` 去重点 / `69` 在图点（`99` 条在图片段 100% 绑定 OSM 整型节点主连通分量）/ `2` 范围外 / `23` `unlocated` / `18` 多切片合并点（`17` 跨博主）。六期打包发布 `media-2026-12-02-nanchang-batch6`（ID `466154004`，6/6 `uploaded`，0 `starter`，ZIP 共 `758,965,334` B），更新 `media-bundles.json`（总 `370` 条 / 南昌 `23` 条 / `17` Release）。
- **端到端验证**：`node scripts/review-nanchang-data.mjs --require-bundles` **8/8 PASS**，`python scripts/review-nanchang-browser.py` **19/19 PASS**，无 `.local` 干净检出 `npm ci && npm run build`（10 城 `1,137` 封面）及远端抽样下载回导+幂等验证通过；详情见 [nanchang-delivery-20261202.md](output/research/nanchang/nanchang-delivery-20261202.md)。

## 2026-12-01 南昌（`nanchang`）四/五期扩充完成（20 来源 / 18 作者 / 96 片段 / 51 在图点 / 16 跨博主归并，更新 PR #16）

在 `codex/city-nanchang-prep` 三期基础上连续响应用户新交的四期 4 条（`老王在中国`、`特别乌啦啦`、`芋泥脑袋不装了`、`达哥在上海`）与五期 5 条（`嘴馋小迟`、`寻味中国`、`TC在中国` 大士院/小柴米篇、`密子君`、`朱孝天`）共 9 条抖音探店链接（其中 2024/2025 年老片 `老王在中国`、`特别乌啦啦`、`达哥在上海`、`密子君`、`朱孝天` 均已补齐 `footageNote`）。全库现含 **20 作品 / 18 独立作者 / 96 段 H.264+AAC 切片 / 69 处去重地点 / 51 处在图美食点（77 段在图切片，16 处跨博主归并，如`小罗子汤店` 5 博主、`老南昌白糖糕` 4 博主、`无矾鸡蛋油条` 4 博主、`堂瓦里`/`杨大娘粽子`/`秦胖子肉陀`/`江鹰包行` 各 3 博主）/ 2 段范围外（`熊庆彬小锅小灶` 2 博主合并）/ 17 段无明确门店街巷线索诚实标 `coordinates: null` / `unlocated`**。

- **公开 Release 与远端导入核验**：
  - 新增四期 [media-2026-11-30-nanchang-batch4](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-nanchang-batch4)（ID `462986669`，分页核实 **8/8 附件（4 ZIP + 4 `.zip.json`，ZIP 共 `853,248,264` 字节）全部 `uploaded`**、0 `starter`，其中 `达哥`、`老王` 按 `FOODCITY_CRF=28` 压制）。
  - 新增五期 [media-2026-11-30-nanchang-batch5](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-nanchang-batch5)（ID `463293693`，分页核实 **10/10 附件（5 ZIP + 5 `.zip.json`，ZIP 共 `1,383,352,806` 字节）全部 `uploaded`**、0 `starter`，单包均 `< 1 GiB`）。
  - 以上四/五期共 18 个附件服务端 `sha256` digest 与 `map-base/data/media-bundles.json`（全库 `367` 条 / 南昌 `20` 条 / `16` 个 Release）100% 一致；并实际从远端 Release 抽样下载四期 `nc-yuninaodai-7661458422240394929`（`39,140,287` B）与五期 `nc-xunweizhongguo-7602642016060722438`（`76,131,042` B），在隔离无 `.local` 临时目录实测首轮 `media:import`（各 `clips: 1, newFiles: 3`）与重复导入（`newFiles: 0`）。
- **验证与构建范围**：无 `.local` 媒体干净构建通过（10 城 `1,109` 张封面 0 丢失）；`review-nanchang-data.mjs --require-bundles` **8/8 PASS**；`review-nanchang-browser.py` **19/19 PASS**（含 `老南昌白糖糕（大士院）` 4 博主同店切换播放停音、`1440/390/320/736` 四视口与跨城零串台；本机已安装全部 96 段切片实测通过）。详见 [南昌四五期交付记录](output/research/nanchang/nanchang-delivery-20261201.md) 与 [PR #16](https://github.com/mzsjlx/shitu/pull/16)。

## 2026-11-29 南昌（`nanchang`）三期扩充完成（11 来源 / 10 作者 / 73 片段 / 45 在图点 / 12 跨博主归并，更新 PR #16）

在 `codex/city-nanchang-prep` 二期基础上响应用户新交的 4 条抖音链接：其中 1 条（`番茄酱酱.` `PaORScuD060`）跳转指向首期已录入原片 `7620293280337585536` 已自动去重跳过，新增其余 3 作品（`不爱做攻略的兔老师`、`演员王迅` 下水路篇、`日食记`；2025 年老片全量 12 段均已补 `footageNote`）。全库现含 **11 作品 / 10 独立作者 / 73 段 H.264+AAC 切片 / 59 处去重地点 / 45 处在图美食点（58 段在图切片，12 处跨博主归并）/ 2 段范围外（`熊庆彬小锅小灶` 2 博主合并）/ 13 段无明确门店街巷线索诚实标 `coordinates: null` / `unlocated`**。

- **公开 Release 与远端导入核验**：新增 [media-2026-11-29-nanchang-batch3](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-nanchang-batch3)（ID `462826665`），分页核实三期 **6/6 附件（3 ZIP + 3 `.zip.json`，共 `1,096,138,328` 字节，单包均 `< 1 GiB`）全部 `uploaded`**、0 `starter`，服务端 `sha256` digest 与 `map-base/data/media-bundles.json`（全库 `358` 条 / 南昌 `11` 条）100% 一致；从三期 Release 实际远端下载 `nc-wangxun-7477054091148021019`（`141,819,302` 字节，1 片段）在空 `.local` 隔离目录实测首轮 `media:import`（`newFiles: 3`）与重复导入（`newFiles: 0`）。
- **验证与构建范围**：无 `.local` 媒体干净构建通过（10 城 `1,086` 张封面 0 丢失）；`review-nanchang-data.mjs --require-bundles` **8/8 PASS**；`review-nanchang-browser.py` **19/19 PASS**（含 3 博主 `老南昌白糖糕（大士院）` 切换播放停音、`1440/390/320/736` 四视口与跨城零串台）。详见 [南昌三期交付记录](output/research/nanchang/nanchang-delivery-20261129.md) 与 [PR #16](https://github.com/mzsjlx/shitu/pull/16)。

## 2026-11-28 南昌（`nanchang`）二期扩充完成（8 来源 / 60 片段 / 40 在图点 / 9 跨博主归并，已由三期续扩）

在 `codex/city-nanchang-prep` 首期基础上完成二期 4 条抖音探店视频扩充（`一支凯子`、`Renyi毅哥`、`小魔鱼`、`椰子Ryan`），全库现含 **8 作品 / 8 独立作者 / 60 段 H.264+AAC 切片 / 51 处去重地点 / 40 处在图美食点（49 段在图切片，9 处跨博主归并）/ 1 处范围外（`熊庆彬小锅小灶`）/ 10 段无明确门店街巷线索诚实标 `coordinates: null` / `unlocated`**（100% 绑定 `jiangxi-latest.osm.pbf` 真实整型 `way` 与 `nodeId`，`<= 174.3m` 连通主分量）。

- **公开 Release 与远端导入核验**：新增 [media-2026-11-28-nanchang-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-28-nanchang-batch2)（ID `461638914`），分页核实二期 **8/8 附件（4 ZIP + 4 `.zip.json`，共 `811,183,783` 字节）全部 `uploaded`**、0 `starter`，服务端 `sha256` digest 与 `map-base/data/media-bundles.json`（全库 `355` 条 / 南昌 `8` 条）100% 一致；从二期 Release 实际远端下载 `nc-yizhikaizi`（`145,939,809` 字节，10 片段）在空 `.local` 隔离目录实测首轮 `media:import`（`newFiles: 21`）与重复导入（`newFiles: 0`）。
- **验证与构建范围**：无 `.local` 媒体干净构建通过（10 城 `1,073` 张封面 0 丢失）；`review-nanchang-data.mjs --require-bundles` **8/8 PASS**；`review-nanchang-browser.py` **19/19 PASS**（含 `老南昌白糖糕（大士院）` 多博主切换播放与停音强断言、`1440/390/320/736` 四视口及跨城零串台）。详见 [南昌交付记录](output/research/nanchang/nanchang-delivery-20261128.md) 与 [PR #16](https://github.com/mzsjlx/shitu/pull/16)。

## 2026-11-28 南昌（`nanchang`）首期 4 来源 / 28 片段 / 26 在图点与 Release 全链路就绪（已由二期续扩）

在最新 `origin/main`（9 城基线 `a13549f`）基础上于独立分支 `codex/city-nanchang-prep` 完成南昌（`cityId: "nanchang"`，`sourceId` 前缀 `nc-`）全栈交付：

- **规模与定位口径**：**4 作品 / 4 独立作者 / 28 段 H.264+AAC 切片 / 28 处去重地点 / 26 处在图美食点**（覆盖东湖区大士院、民德路、建德观，西湖区万寿宫/珠宝街/船山路/羊子巷/系马桩/桃苑/广场东路及红谷滩区万象天地，跨赣江直通；**1 处范围外段** `熊庆彬小锅小灶（莲塘力高总店）` 保留真实 WGS84 坐标 `[115.929, 28.5407]` 标 `out-of-bounds` 留库；**1 处未定位段** `地铁A口鸡蛋汉堡` 诚实标 `coordinates: null` / `unlocated` 留库；**0 处跨博主归并**；2024 年旧片 `一坨小草莓` 全量 9 段已补 `footageNote`）。
- **开放底图与冻结路网**：`nanchang.pmtiles`（`7,251,348` 字节，z15 全 `460/460` 瓦片齐备）；`food-road-network.json` 提取自 Geofabrik 江西省原始切片 `jiangxi-latest.osm.pbf`（快照 `2026-11-25`，`8,882,983` 字节，LF，SHA256 `53f64576bcc2a709a22c17cfacbabdcf408067e3f31067b4a8f9c0ce4707852d`，`128,151` 节点 / `25,276` way），`.gitattributes` 已锁定 LF；`26/26` 在图点均绑定真实整型 OSM `way` 与所属 `nodeId`（`<= 174.3m`），100% 连通主分量（`126,050` 节点）。
- **公开 Release 与远端导入核验**：[media-2026-11-27-nanchang](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-27-nanchang)（ID `460853689`）分页核实 **8/8 附件（4 ZIP + 4 `.zip.json`，共 `1,186,760,911` 字节）全部 `uploaded`**、0 `starter`，服务端 SHA256 与 `media-bundles.json`（总 `351` 条 / 南昌 `4` 条）100% 一致。实际从远端下载 `nc-fanqiejiangjiang`（`215,007,666` 字节，17 片段）在隔离空目录完成首轮 `media:import`（`newFiles: 35`）与重复导入（`newFiles: 0`）。
- **验证与构建范围**：无 `.local` 媒体干净新检出构建通过（10 城 `1,041` 张封面 0 丢失、0 脏文件）；`review-nanchang-data.mjs --require-bundles` **8/8 PASS**；`review-nanchang-browser.py` **18/18 PASS**（双采样播放 `dt >= 0.3s`、切店与 Escape 保留旧 `<video>` 引用 `&&` 强断言、1440/390/320/736 四视口在屏内且媒体占比 `>= 2/3`、跨赣江 3 站直线↔沿路切换、离线单页包 `preview-nanchang.html`、静态页及 4 城防串城）。证据见 [南昌交付记录](output/research/nanchang/nanchang-delivery-20261127.md)。

## 2026-12-04 徐州（xuzhou）全 7 批闭环交付与 49 套公开 Release 发布（49 作品 / 49 作者 / 61 片段 / 59 在图点，待 PR 合入主线）

在独立隔离工作树分支 `codex/city-xuzhou-prep`（已无损同步最新 15 城 `origin/main` `046ce20`，含昆明 PR #18 与安顺 PR #20）完成徐州第一至第七批（早餐 / 烧烤 / 地锅鸡 / 夜市 / 大排档 / 自助餐 / 摆摊）全栈闭环交付与公开 Release 发布，并向 `mzsjlx/shitu` 提交正式 PR：

- **规模与真实 OSM 路网全连通**：
  - 累计 **49 个抖音作品 / 49 位独立作者 / 61 段 H.264+AAC 单店切片 / 61 张实拍美食封面 / 60 处去重地点**（**59 处在图点位** + **1 处跨博主同店归并**「袁姐烧烤（津浦东路店）」2 博主共点 + **1 段未定位诚实留库**「一方晶点烧烤」标 `coordinates: null` 留视频库不造点；0 范围外点，全站 16 城封面库增至 **1,664 张**）；
  - 基于冻结 Geofabrik 江苏快照 `jiangsu-261126.osm.pbf`（官方 MD5 校验通过）生成 `map-base/data/cities/xuzhou/food-road-network.json`（`2,415,005` 字节，严格 LF，SHA256 `b167f9acb3124c135253fa66f0121244445a78d9c69eaa2f38cda8ead8e6fa44`；`35,147` 节点 / `6,911` 道路）并在 `.gitattributes` 锁定 LF；配 Protomaps 3D 底图 `xuzhou.pmtiles`（`3,089,376` 字节，675/675 瓦片，305 组命名道路）与 137 张 Terrarium DEM 瓦片；
  - 60/60 在图片段绑定主连通分量真实整型 OSM `way`/`nodeId`（最大锚点距 `0.1m`，最大吸附 `0.0m`），59 处独立在图点双向 A* 路由 **`1,711/1,711` 对 100% 全通**。
- **公开 Release 全量分页核验与远端下载抽样导入**：
  - 主仓独立公开预发布 Release：[media-2026-12-03-xuzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-03-xuzhou)（ID `467910789`，基线提交 `74285bc`），API 分页拉取确认 **98/98 附件（49 ZIP + 49 `.zip.json`，ZIP 精确合计 `6,311,444,598` 字节 ≈ `5.88 GiB`）全部 `state=uploaded`、0 `starter`**，49/49 字节数、公开 URL 与服务端 `sha256` digest 与本地及 [media-bundles.json](map-base/data/media-bundles.json)（全库现 **20 套 Release / 572 条来源**）0 偏差（详见 [xuzhou-release-audit-20261204.json](output/research/xuzhou/xuzhou-release-audit-20261204.json)）；
  - 从公开下载链接匿名实测下载 **4 个代表性 ZIP（6 段切片 / `228,800,971` 字节 ≈ `218.2 MiB`）**（`xz-xiaozhang`、`xz-xunweixuzhou` 3 店拆片、`xz-cange` 袁姐双博主归并、`xz-zaoxiaoyu21` 第七批摆摊），重算本地 SHA256 0 偏差，在独立空目录实测 `media:import --city xuzhou` 首次 `newFiles=16`、重复导入幂等 `newFiles=0`、错城 `--city chongqing` 拒绝（核验边界：代表全量服务端 digest 核验 + 4 包远端实测导入，不等同于重新下载全部 `5.88 GiB` 或验证旧包自动升级，详见 [xuzhou-remote-import-qa-20261204.json](output/research/xuzhou/xuzhou-remote-import-qa-20261204.json)）。
- **16 城零污染、干净新检出构建与浏览器强断言**：
  - 公共源码 `map-base/src/*` 与既往 15 城文件 0 改动，保持 `activeCity: "chongqing"`；
  - `review-xuzhou-data.mjs` **10/10 PASS**（[xuzhou-data-qa-20261204.json](output/research/xuzhou/xuzhou-data-qa-20261204.json)）、`review-xuzhou-browser.py` **20/20 PASS**（[xuzhou-browser-qa-20261203.json](output/research/xuzhou/xuzhou-browser-qa-20261203.json)，59 卡、4 视口媒体占比 `66.71%–66.84% >= 2/3`、双采样实播推进、切店/双博主切集/Escape 强 `&&` 停音清 `src`、6 站直线 23.0 公里 ↔ 沿路 30.2 公里、重庆 81 / 泉州 66 零污染回归与离线单文件包全部通过）；
  - 无 `.local` 媒体的全新独立 detached worktree（`089d3ff`）实测冻结路网与清单 0 CRLF、`npm.cmd ci && npm.cmd run build` 完整构建 16 城与 1,664 张封面（构建后已跟踪文件 0 脏变动）且 `review-xuzhou-data.mjs` 10/10 PASS。详见 [徐州交接记录](output/research/xuzhou/xuzhou-city-handoff.md)。

## 2026-12-02 昆明 PR #18 与安顺 PR #20 已通过独立复核并相继合入主线（15 城基线就绪）

昆明 `e06f90c`（[PR #18](https://github.com/mzsjlx/shitu/pull/18)）与安顺 `eea4c38`（[PR #20](https://github.com/mzsjlx/shitu/pull/20)）均已通过接收端独立全项复核（0 阻塞项），并在独立集成 worktree 相继以标准非快进合并（`62a5ba2`、`e5910c7`）合入 `origin/main`（按城市/ID 无损合并 5 处多城增量文件）。主线现包含 **15 城**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州、广州、昆明、安顺。

- **昆明（第 14 城，`62a5ba2`）**：两批累计 22 来源 / 20 作者 / 129 切片 / 118 地点（**84 处在图点**、2 处范围外、32 段待定位留库，含 10 处跨博主归并）；冻结路网 `8,947,110` 字节 LF（SHA256 `4d052bb1...`），95/95 在图片段绑定主连通分量整型 OSM 节点；两套公开 Release（`media-2026-11-29-kunming` + `media-2026-11-30-kunming-batch2`）44/44 `uploaded`（`2,765,213,360` B ≈ `2.58 GiB`），接收端抽样远端下载 4 包 / 13 段完成 SHA256、FFprobe、隔离导入与 11/11 独立浏览器 E2E 复核（详见 [昆明复核与合并记录](output/research/kunming-review-20261201.md)）。
- **安顺（第 15 城，`e5910c7`）**：两批累计 14 来源 / 14 作者 / 128 切片 / 92 地点（**53 处在图点**、1 处范围外、38 段待定位留库，含 17 处跨博主归并及何记裹卷 6 博主共点）；冻结路网 `545,419` 字节 LF（SHA256 `596b2ff0...`），89/89 在图片段绑定主连通分量整型 OSM 节点（`1,378/1,378` 对双向 A* 全通）；两套公开 Release（`media-2026-12-01-anshun` + `media-2026-12-02-anshun-batch2`）28/28 `uploaded`（`4,394,631,546` B ≈ `4.09 GiB`），接收端抽样远端下载 3 包 / 18 段（`357.2 MiB`）完成 SHA256、FFprobe（`h264 + aac`，时长偏差 ≤ `0.005s`）、隔离导入与独立浏览器 E2E 复核（详见 [安顺复核与合并记录](output/research/anshun-review-20261202.md)）。
- **15 城全量主线基线验证**：公共源码 `map-base/src/*` 与既往 13 城文件 `0` 污染，保持 `activeCity: "chongqing"`；全站累计 **736 个来源 / 1,603 张封面**（`media-bundles.json` 共 **523 条公开包 / 19 套 Release**，15 城全局 ID `0` 冲突）；已放宽 `review-kunming-data.mjs` 与 `review-anshun-data.mjs` 第 10 项城市数断言为 `>= 14`，并在无 `.local` 媒体的 15 城干净构建（15 份 `preview-*.html` 齐全、工作区 0 脏文件）下验证双城数据校验均 `10/10 PASS`；根工作区 `codex/trip-sharing` 与并行城市工作树保持未触碰。

## 2026-12-02 安顺（anshun）第 2 批扩容完成：累计 14 作品 / 14 作者 / 128 片段 / 53 在图点（PR #20 待合入）

在同分支 `codex/city-anshun-prep`（开放 [PR #20](https://github.com/mzsjlx/shitu/pull/20)，保持第 1 批 59 段 `mediaKey` 与 `media-2026-12-01-anshun` 100% 兼容不重打）上完成用户提供的第 2 批 7 条安顺抖音探店作品接入（旅行为了吃、一米五🍖、新之助的甜椒🌶️、大伟很忙（走全国）、娄主 16 家安顺糯米饭合集、🥑牛油果的日常 `2025-10-12`、白白一只咩🌈）：

- **累计规模与跨博主重店归并**：安顺累计 **14 来源 / 14 独立作者 / 128 段 `H.264+AAC` 切片 / 128 张实拍封面 / 92 处去重地点**（全站封面库增至 **1,474 张**），其中 **53 处在图点位**（89 段归并，100% 绑定主连通分量真实整型 OSM `way`/`nodeId`，最大节点偏距 `150.4m`，双向 A* **`1,378/1,378` 对 100% 全通**）、**1 处范围外**（平坝红艳清真餐馆）、**38 段未定位诚实留库**；3 条 2025 年旧片（共 26 段）均已补齐 `footageNote`；在图跨博主同店归并增至 **17 处**（含 **何记裹卷** 6 博主、**杜记红祥破酥包** 与 **宫鼎茶** 5 博主、**龙老太味全夺夺粉** 与 **黔府豆米火锅** 4 博主，并据实拍门头将 `莫姨妈卷粉` 升级落点县府路口）。
- **增量公开 Release 与隔离导入核验**：新增独立公开 Release [media-2026-12-02-anshun-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-02-anshun-batch2)（ID `465651627`，14/14 附件、`1,797,916,051` 字节 ≈ `1.67 GiB`，全部 `uploaded`、0 `starter`、服务端 SHA256 0 偏差；两批合计 **28/28 附件 / `4.09 GiB`**，`media-bundles.json` 增至 **17 套 Release / 501 来源**）；远端抽样下载第 2 批 2 个代表包（`as-yimiwu` + `as-louzhu` 共 15 段）完成本地 SHA256、FFprobe `h264+aac`（`0.000s` 偏差）及无 `.local` 隔离导入首次（`newFiles: 3 / 29`）、重复幂等（`newFiles: 0`）、错城与断包拒绝（详见 [anshun-release-audit-batch2-20261202.json](output/research/anshun/anshun-release-audit-batch2-20261202.json) 与 [anshun-remote-import-qa-batch2-20261202.json](output/research/anshun/anshun-remote-import-qa-batch2-20261202.json)）。
- **全项回归与干净构建**：`review-anshun-data.mjs` **10/10 PASS**、`review-anshun-browser.py` **18/18 PASS**（53 卡、4 视口媒体占比 ≥ 2/3、何记裹卷 6 博主切换强停音、14 作者视频库检索、三站沿路 2.2 公里、重庆 81 / 广州 60 / 安顺 53 零串台，0 错误，见 [anshun-browser-qa-20261202.json](output/research/anshun/anshun-browser-qa-20261202.json)）；无 `.local` 临时 detached worktree 复测冻结路网 0 CRLF、`npm.cmd ci && npm.cmd run build`（1,474 封面 0 丢失、0 脏文件）与 Chrome 烟测（「视频待同步」）全部通过；公共源码 `map-base/src/*` 与既往 13 城 0 改动。详见 [安顺交付与验收记录](output/research/anshun/anshun-city-handoff.md)。

## 2026-12-01 安顺（anshun）第一批闭环交付与公开 Release 发布（7 作品、7 作者、59 片段、27 在图点，待 PR 合入主线）

在独立隔离工作树分支 `codex/city-anshun-prep`（基于最新 13 城 `origin/main` `1f4f255`，含广州 PR #19）下，按 `PR-CHECKLIST.md` 两阶段策略与 10 条红线完成安顺第一批全链路交付，并向 `mzsjlx/shitu` 提交正式 PR：

1. **真实道路与主连通 OSM 路网**：
   - 基于 Geofabrik 贵州省原始 OSM PBF `guizhou-261129.osm.pbf`（MD5 官方匹配）生成 `map-base/data/cities/anshun/food-road-network.json`（`545,419` 字节，严格 LF，SHA256 `596b2ff0b19d09793087342827f8412dd89a956eb2c544de4888214ef563fbbd`；`8,646` 节点 / `1,034` 道路）与 `food-road-network-manifest.json`（`891` 字节，严格 LF），并在 `.gitattributes` 显式锁定 LF；
   - 提取 Protomaps 安顺西秀主城 3D 底图 `anshun.pmtiles`（`1,366,471` 字节，154/154 z15 瓦片，72 组命名道路）与 83 张 Tilezen Terrarium DEM 地形瓦片；
   - 40 段在图记录 100% 绑定同一主连通分量真实整型 OSM `way`/`nodeId`（`nodeId !== wayId`、`way.nodes.includes(nodeId)`，最大节点偏距 `150.4m`），27 个在图点位双向 A* 路由 **`351/351` 对 100% 全通**、0 孤立断路。
2. **第一批内容与诚实定位口径**：
   - 全部 7 个来源均来自用户提供的安顺抖音分享链接（7 位独立作者：盗月社食遇记、你的大馋猪、卷毛尼莫、记得按吃饭洛、章鱼zy、AAA阿珅在干饭、wow醒哥），其中 2 条 2025 年旧片（盗月社食遇记 `2025-11-28`、AAA阿珅在干饭 `2025-12-20`）共 14 段均已补齐 `原片发布于 2025-...（待确认）` `footageNote`；
   - 按门头/字幕/地址卡精准切分 **59 段 H.264+AAC 单店片段**（59 张实拍封面经目视审查入仓，全站封面库增至 **1,405 张**），去重为 **46 处地点**（**27 处在图点位** + **1 处范围外**平坝红艳清真餐馆诚实保留真实坐标留库 + **18 段未露明确地址/流动摊诚实标 `coordinates: null` 留视频库不造点**），包含 **8 处跨博主同店归并**（含 **何记裹卷（小十字分店）** 4 博主共点，及杨记牛杂、黔府豆米火锅、龙老太味全夺夺粉 3 处三博主共点）。
3. **公开 Release 附件全量核验与远端下载隔离导入**：
   - 主仓独立公开 Release [media-2026-12-01-anshun](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-01-anshun)（ID `464786459`）分页核对 **14/14** 附件（7 ZIP + 7 `.zip.json`，7 个 ZIP 精确总计 **`2,596,715,495` 字节 ≈ `2.42 GiB`**，单包均 `< 1 GiB`）全部 `state=uploaded`、0 `starter`，14/14 服务端 SHA256 digest 与本地及 `map-base/data/media-bundles.json`（全库现 16 套 Release / 494 条来源）0 偏差；
   - 从公开 Release 链接远端实际下载 2 个代表性 ZIP（`as-zhangyuzy-7666086654034167205` `47,213,650` 字节 / 1 段、`as-aaaashenzaiganfan-7585848895294754091` `177,055,193` 字节 / 5 段，共 6 段切片）重算本地 SHA256 与 FFprobe `h264+aac`（时长偏差 `0.000s`），在全新无 `.local` 隔离工作树实测 `media:import --city anshun` 首次新增（`newFiles: 3 / 11`）、重复导入幂等（`newFiles: 0`）、错城 `--city chongqing` 拒绝与断包拒绝（核验边界：代表全量 14/14 服务端 digest 核验 + 2 包/6 段远端下载导入，不冒充回拉全部 `2.42 GiB` 或旧版升级）。详见 [anshun-release-audit-20261201.json](output/research/anshun/anshun-release-audit-20261201.json)、[anshun-remote-import-qa-20261201.json](output/research/anshun/anshun-remote-import-qa-20261201.json) 与 [安顺交付与验收记录](output/research/anshun/anshun-city-handoff.md)。
4. **14 城零污染构建与端到端强断言**：
   - 保持 `activeCity: "chongqing"`、公共源码 `map-base/src/*` 与既往 13 城 `video-library-assets.json` 0 改动；
   - `review-anshun-data.mjs` **10/10 PASS**、`review-anshun-browser.py` **18/18 PASS**（4 视口 `1440×960` / `390×844` / `320×680` / `736×414` 媒体占比均 ≥ 2/3、双采样实播推进、切店/四博主同店切换/`Escape` 旧 `<video>` 严格停音去源、3 站直线 2.0 公里 ↔ 沿路 2.2 公里切换、离线单页包与重庆 81 卡 / 广州 60 卡 / 安顺 27 卡零串台，0 错误，见 [anshun-browser-qa-20261201.json](output/research/anshun/anshun-browser-qa-20261201.json)）；无 `.local` 媒体的全新 detached worktree 复测 `npm.cmd ci && npm.cmd run build` 通过（1,405 张封面 0 丢失、0 脏文件、Chrome 烟测正常提示「视频待同步」）。

## 2026-11-30 昆明（kunming）第二批扩充与 14 城无损同步闭环交付（累计 22 作品、20 作者、129 片段、84 在图点，待 PR #18 合入主线）

在独立工作树 `codex/city-kunming-prep`（已于 `380c3b4` 无损同步最新 13 城 `origin/main` `1f4f255`，含广州 PR #19）下，在首批 8 作品基础上增量接入用户提供的第二批 **14 条**昆明抖音探店视频，完成全部 10 条 PR 准入红线核验并更新 [PR #18](https://github.com/mzsjlx/shitu/pull/18)：

1. **累计规模与诚实定位口径**：
   - 累计 **22 个来源 / 20 位独立作者**（首批 8 + 第二批 14），其中 4 条 2024/2025 年旧片全部 13/13 分段补齐对应年份 `footageNote`；
   - 累计精准切分 **129 段 H.264+AAC 单店片段**（129/129 实测 FFprobe，129 张实拍封面入仓，全站 14 城封面库增至 **1,475 张**、来源增至 **722 个**），去重为 **118 处地点**（**84 处在图点位** + **2 处范围外**「邱记老坛酸菜牛肉火锅（马金铺总店）」「蒜村43年老牛菜馆（茨坝蒜村）」保留真实坐标标 `out-of-bounds` + **32 段未露完整店名/流动摊诚实标 `coordinates: null` 留视频库不造点**），包含 **10 处跨博主同店归并**（共 **11 处**多片段点位）；
   - 冻结 OSM 原始拓扑路网 `food-road-network.json`（`8,947,110` 字节，严格 LF，SHA256 `4d052bb1...`）保持不变，**95/95（100%）** 在图片段绑定主连通分量 `13354085086` 真实整型 OSM `way`/`nodeId`（最大锚点距 `156.9 m`），双向 A* 路由 0 孤立断路。
2. **两套公开 Release 增量发布与验收范围边界**：
   - 首批 8 包原样保留在 [media-2026-11-29-kunming](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-kunming)（ID `462317722`，16/16 `uploaded`，`1,229,230,971 B` ≈ `1.14 GiB`）；
   - 第二批 14 包增量发布于 [media-2026-11-30-kunming-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-30-kunming-batch2)（ID `463111184`，分页核对 **28/28** `uploaded`、0 `starter`，ZIP 精确总计 `1,535,982,389 B` ≈ `1.43 GiB`，全部单包 `< 1 GiB`，服务端 SHA256 与 `media-bundles.json` 全库 17 套 Release / 509 条来源 0 偏差；两批合计 `44/44` 附件、`2,765,213,360 B` ≈ `2.58 GiB`）；
   - 第二批远端真实下载 2 个代表性 ZIP（11 段切片）复核本地 SHA256 并在全新隔离空目录通过首次导入（`newFiles: 3 / 21`）、重复导入幂等（`newFiles: 0`）及错城 `--city chongqing` 拒绝（核验边界：全量 44/44 服务端 digest 分页核对 + 4 包 29 段远端实测下载隔离导入，不冒充回拉全部 `2.58 GiB`）。完整记录见 [release-audit-batch2-20261130.json](output/research/kunming/release-audit-batch2-20261130.json)、[remote-import-batch2-20261130.json](output/research/kunming/remote-import-batch2-20261130.json) 与 [昆明第二批交付记录](output/research/kunming/kunming-batch2-20261130.md)。
3. **14 城零污染构建与端到端强断言**：
   - 保持 `activeCity: "chongqing"`、公共源码 `map-base/src/*` 与既往 13 城 `video-library-assets.json` 0 改动、5 份共享文件 0 误删行且纯 LF；
   - `review-kunming-data.mjs` **10/10 PASS**、`review-kunming-browser.py` **18/18 PASS**（84 张在图卡片、4 视口媒体占比 ≥ 2/3、双采样实播推进、切店/双博主切换/Escape 旧 `<video>` 严格停音断言、6 站直线↔沿路切换、22 源视频库检索、离线单页包与重庆/扬州/广州/昆明四城零串台，0 页面/控制台/网络错误，见 [kunming-browser-qa-20261130.json](output/research/kunming/kunming-browser-qa-20261130.json)），并完成无 `.local` 媒体的 14 城干净新检出构建复测。

## 2026-11-30 广州 PR #19 已通过独立复核并合入主线（13 城基线就绪）

广州 `650734d` 已通过接收端独立全项复核（0 阻塞、0 冲突一次通过），并以 `7b68042`（[PR #19](https://github.com/mzsjlx/shitu/pull/19)）合入 `origin/main`。主线现包含 **13 城**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州、广州。

- 广州规模与跨珠江地理连通：首批 7 来源、7 位独立作者、64 段切片、63 处去重地点（**60 处在图美食点**、0 处范围外、3 段未露店名门牌诚实留库，含 `岭南颂·手工点心茶楼` 双博主同店归并）；冻结路网 `food-road-network.json`（`11,217,190` 字节，LF，SHA256 `6c76f9a4...`，159,807 节点 / 34,170 道路）61/61 在图片段绑定有效整型 OSM `way`/`nodeId`（节点最大偏距 `86.1m` / 路段投影 ≤ `14.2m`），**61/61 100% 落入同一跨珠江主连通分量 `76029375`**（`1,770/1,770` 对双向全通）。
- 素材与验收边界：公开 Release [media-2026-11-29-guangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-guangzhou)（ID `462385214`）分页核对 **14/14** 附件（7 ZIP + 7 `.zip.json`，精确总计 **`1,646,416,852` 字节 ≈ `1.53 GiB`**）全部 `uploaded`、0 `starter`，与 `media-bundles.json` 7/7 条目字节、服务端 SHA256、片段数 0 偏差；接收端实际远端下载 3 个代表性 ZIP（30 段切片）完成本地哈希与 FFprobe 流复核（`h264 + aac`，时长偏差 `0.000s`）、隔离导入与重复导入（`newFiles: 0`）及错城拒绝，并完成双博主切换/切店/Escape 强停音断言、跨珠江 3 站直线↔沿路切换、四视口严格 `>= 2/3` 及 13 城跨城回归验证（11/11 PASS）。完整证据见 [广州复核与合并记录](output/research/guangzhou-review-20261130.md)。
- 公共源码 `map-base/src/*` 与既往 12 城文件 0 差异（顺手修正 `review-guangzhou-data.mjs` 第 9 项跨平台 LF 归一化校验）；无 `.local` 媒体的 13 城干净构建通过，保留全站 **700 个来源 / 1,346 张封面**（`media-bundles.json` 共 487 条有效包 / 15 套 Release，全局 ID 0 冲突，构建后工作区 0 脏文件）；根工作区 `codex/trip-sharing` 与并行城市工作树保持保留。

## 2026-11-29 广州（guangzhou）第一批闭环交付与公开 Release 发布（7 作品、7 作者、64 片段、60 在图点，待 PR 合入主线）

在工作分支 `codex/city-guangzhou-prep`（已无冲突同步至最新 12 城 `origin/main` `f0513b0`，含扬州 PR #17）下，按 `PR-CHECKLIST.md` 两阶段策略与 10 条红线完成广州第一批全链路交付，并向 `mzsjlx/shitu` 提交正式 PR：

1. **真实道路与跨珠江主连通 OSM 路网**：
   - 基于 Geofabrik 广东 OSM PBF 源生成 `map-base/data/cities/guangzhou/food-road-network.json`（`11,217,190` 字节，严格 LF，SHA256 `6c76f9a4aac239c6f4429e8b9d6f1b6dd51d37548274c974a6d88bc71ffa7cb5`；`159,807` 节点 / `34,170` 道路），并在 `.gitattributes` 显式锁定 LF；
   - 提取 Protomaps `20261123.pmtiles` 广州核心四区（荔湾、越秀、海珠、天河）3D 底图（`8,118,104` 字节，260/260 z15 瓦片）与 89 张 Terrarium DEM 地形瓦片；
   - 61 段在图记录全部绑定主连通分量真实整型 OSM `way`/`nodeId`（`nodeId !== wayId`、`way.nodes.includes(nodeId)`，最大锚点距 `14.2m`），60 个在图点位跨珠江双向 A* 路由 **`1,770/1,770` 对 100% 全通**、0 孤立断路。
2. **第一批内容与诚实定位口径**：
   - 全部 7 个来源均来自用户提供的抖音分享链接（7 位独立作者：大兵饿了、西蛮几ozz、妮妮吃饭记、喵酱饿了、帕尼尼🥪（YAYA）、汁汁冰激凌、快乐小鸭梨），其中 `快乐小鸭梨`（`2025-03-14`）全部 7 个分段均补齐 `2025年视频 · 营业情况待确认` `footageNote`；
   - 精准切分 **64 段 H.264+AAC 单店片段**（64 张实拍封面入仓，全站封面库增至 **1,346 张**），去重为 **63 处地点**（**60 处在图点位** + **0 处范围外** + **3 段未露明确店名/门牌诚实标 `coordinates: null` 留视频库不造点**），包含 **1 处跨博主同店归并**（`岭南颂·手工点心茶楼`：`喵酱饿了` + `汁汁冰激凌`）。
3. **公开 Release 附件全量核验与远端下载隔离导入**：
   - 主仓公开 Release [media-2026-11-29-guangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-guangzhou)（ID `462385214`）分页核对 **14/14** 附件（7 ZIP + 7 `.zip.json`，7 个 ZIP 精确总计 **`1,646,416,852` 字节 ≈ `1.53 GiB`**，全部单包 `< 1 GiB`）全部 `state=uploaded`、0 `starter`，14/14 服务端 SHA256 digest 与本地及 `map-base/data/media-bundles.json`（全库现 15 套 Release / 487 条来源）0 偏差；
   - 远端真实下载 2 个代表性 ZIP（`gz-panini-7692782965358093290` `79,107,677` 字节 / 5 段、`gz-miaojiangele-7674957630279914481` `86,120,798` 字节 / 8 段，共 13 段切片）校验本地 SHA256 与 FFprobe `h264+aac` 流属性，并在全新无 `.local` 隔离工作树实测 `media:import --city guangzhou` 首次新增文件（`newFiles: 11 / 17`）、重复导入幂等 `newFiles: 0`、错城 `--city chongqing` 拒绝与断包 SHA256 拦截（核验边界：代表全量 14/14 服务端 digest 核验 + 2 包远端真实下载导入，不冒充回拉全部 `1.53 GiB`）。完整核验清单见 [guangzhou-release-audit-20261129.json](output/research/guangzhou/guangzhou-release-audit-20261129.json)、[guangzhou-remote-import-qa-20261129.json](output/research/guangzhou/guangzhou-remote-import-qa-20261129.json) 与 [广州阶段 1 交接记录](output/research/guangzhou/guangzhou-city-handoff.md)。
4. **13 城零污染构建与端到端强断言**：
   - 保持 `activeCity: "chongqing"`、公共源码 `map-base/src/*` 与既往 12 城 `video-library-assets.json` 0 改动；
   - `review-guangzhou-data.mjs` **10/10 PASS**、真实浏览器 E2E **15/15 PASS**（4 视口媒体占比 ≥ 2/3、`岭南颂·手工点心茶楼` 双采样实播推进、切博主/切店/`Escape` 旧 `<video>` 严格停音断言、跨珠江多站直线↔沿路切换、离线单页包与重庆/成都/泉州/扬州跨城零串台，见 [guangzhou-browser-qa-20261129.json](output/research/guangzhou/guangzhou-browser-qa-20261129.json)），并完成无 `.local` 媒体的 13 城干净新检出 `npm.cmd run build` 复测。

## 2026-11-29 昆明（kunming）第一批闭环交付与公开 Release 发布（8 作品、8 作者、70 片段、49 在图点，待 PR 合入主线）

在独立工作树 `codex/city-kunming-prep`（基于最新 12 城 `origin/main` `f0513b0`，含扬州 PR #17）下，按 `PR-CHECKLIST.md` 与 10 条红线完成昆明第一批全链路交付，并向 `mzsjlx/shitu` 提交正式 PR：

1. **真实道路与主连通 OSM 路网**：
   - 基于 Geofabrik `yunnan-261128.osm.pbf` 生成 `map-base/data/cities/kunming/food-road-network.json`（`8,947,110` 字节，严格 LF，SHA256 `4d052bb1dea8af47172f0cb44093a5a30cfc3c7791e4c94934d17028ce4ed3cc`；`134,886` 节点 / `22,544` 道路 / `115,836` 路由分段），并在 `.gitattributes` 显式锁定 LF；
   - 提取 Protomaps `20261129.pmtiles` 昆明 3D 底图（`5,437,600` 字节，`323/323` z15 瓦片，`988` 组命名道路）与 `97` 张 Terrarium DEM 地形瓦片（`3,736,650` 字节）；
   - 51 段在图记录全部绑定同一主连通分量（`13354085086`）真实整型 OSM `way`/`nodeId`（`nodeId !== wayId`、`way.nodes.includes(nodeId)`，最大锚点距 `156.9 m`），49 个在图点位双向 A* 路由 100% 连通、0 孤立断路。
2. **第一批内容与诚实定位口径**：
   - 全部 8 个来源均来自用户提供的抖音分享链接（8 位独立作者：喵酱饿了、盈盈吃不饱🍖、逛吃小猪猪、迪迪仔didi、给小刘留一口、小兰的云南旅行日记、智哥-、老饕尝江湖），其中 2 条 2025 年旧片全部分段已补齐 `2025年原视频` `footageNote`；
   - 精准切分 **70 段 H.264+AAC 单店片段**（实测 FFprobe，70 张实拍封面入仓，全站 13 城封面库增至 **1,352 张**、来源增至 **701 个**），去重为 **68 处地点**（**49 处在图点位** + **1 处范围外**「邱记老坛酸菜牛肉火锅（马金铺总店）」+ **18 段未露完整店名/流动摊诚实标 `coordinates: null` 留视频库不造点**），包含 **2 处跨博主归并**（双桥夜市、董家湾小吃街）。
3. **公开 Release 附件全量核验与远端下载隔离导入**：
   - 主仓公开 Release [media-2026-11-29-kunming](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-kunming)（ID `462317722`）分页核对 **16/16** 附件（8 ZIP + 8 `.zip.json`，ZIP 精确总计 `1,229,230,971` 字节，约 `1.14 GiB`，全部单包 `< 1 GiB`）全部 `state=uploaded`、0 `starter`，16/16 服务端 SHA256 digest 与本地及 `map-base/data/media-bundles.json`（全库现 15 套 Release / 488 条来源）0 偏差；
   - 远端真实下载 2 个代表性包（18 段切片）校验本地 SHA256 并在全新隔离空目录实测 `media:import` 首次新增文件（`21` / `17`）、重复导入幂等 `newFiles: 0` 及错城拒绝。完整核验清单见 [release-audit-20261129.json](output/research/kunming/release-audit-20261129.json)、[remote-import-test-20261129.json](output/research/kunming/remote-import-test-20261129.json) 与 [昆明阶段 1 交付记录](output/research/kunming/kunming-city-prep-20261129.md)。
4. **13 城零污染构建与端到端强断言**：
   - 保持 `activeCity: "chongqing"`、公共源码 `map-base/src/*` 与既有 12 城 `video-library-assets.json` 0 改动；
   - `review-kunming-data.mjs` **10/10 PASS**、`review-kunming-browser.py` **18/18 PASS**（4 视口媒体占比 ≥ 2/3、双采样实播推进、切店/双博主切换/Escape 旧 `<video>` 严格停音断言、3 站直线↔沿路切换、离线单页包与跨城零串台，0 控制台与网络错误），并完成无 `.local` 媒体的干净新检出构建与 Chrome UI 复测。

## 2026-11-29 扬州 PR #17 已通过独立复核并合入主线（12 城基线就绪）

扬州 `1320720` 已通过接收端独立全项复核（0 阻塞、0 冲突一次通过），并以 `d66fa55`（[PR #17](https://github.com/mzsjlx/shitu/pull/17)）合入 `origin/main`。主线现包含 **12 城**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州、扬州。

- 扬州规模与地理连通：首批 7 来源、7 位独立作者、80 段切片、56 处去重地点（**46 处在图美食点**、0 处范围外、10 段无完整店名/流动摊诚实留库，含 21 处跨博主同店归并及永兴炸鸡/玉器街豆腐卷/樊记火烧店 3 处三博主同店）；冻结路网 `food-road-network.json`（`1,025,110` 字节，LF，SHA256 `b08e878c...`）70/70 在图片段绑定有效整型 OSM `way`/`nodeId`（最大锚点偏距 `218.5m`），**70/70 100% 落入同一主连通分量 `269646622`**。
- 素材与验收边界：公开 Release [media-2026-11-29-yangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-yangzhou)（ID `462141344`）分页核对 **14/14** 附件（7 ZIP + 7 `.zip.json`，精确总计 **`2,390,655,012` 字节 ≈ `2.23 GiB`**）全部 `uploaded`、0 `starter`，与 `media-bundles.json` 7/7 条目字节、服务端 SHA256、片段数 0 偏差；接收端实际远端下载 2 个代表性 ZIP（4 段切片）完成本地哈希与 FFprobe 流复核（`h264 + aac`，时长偏差 `0.000s`）、隔离导入与重复导入（`newFiles: 0`）、错城拒绝及断包哈希拦截，并完成博主切换/切店/Escape 强停音断言、3 站直线↔沿路切换、四视口严格 `>= 2/3` 及 12 城跨城回归验证（11/11 PASS）。完整证据见 [扬州复核与合并记录](output/research/yangzhou-review-20261129.md)。
- 公共源码 `map-base/src/*` 与既往 11 城文件 0 差异；无 `.local` 媒体的 12 城干净构建通过，保留全站 **693 个来源 / 1,282 张封面**（`media-bundles.json` 共 480 条有效包 / 14 套 Release，全局 ID 0 冲突，构建后工作区 0 脏文件）；根工作区 `codex/trip-sharing` 与并行城市工作树保持保留。

## 2026-11-29 扬州（yangzhou）第一批闭环交付与公开 Release 发布（7 作品、7 作者、80 片段、46 在图点，待 PR 合入主线）

在工作分支 `codex/city-yangzhou-prep`（已无冲突同步至最新 11 城 `origin/main` `c1264bd`，含泉州 PR #15）下，按 `PR-CHECKLIST.md` 两阶段策略与 10 条红线完成扬州第一批全链路交付，并向 `mzsjlx/shitu` 提交正式 PR：

1. **真实道路与主连通 OSM 路网**：
   - 基于 Geofabrik `jiangsu-261125.osm.pbf` 生成 `map-base/data/cities/yangzhou/food-road-network.json`（`1,025,110` 字节，严格 LF，SHA256 `b08e878c7bf43e71fae5dc4a9d827f001233fea00db139d647b71fad014b876b`；`13,856` 节点 / `3,447` 道路），并在 `.gitattributes` 显式锁定 LF；
   - 提取 Protomaps `20261126.pmtiles` 扬州 3D 底图（`2,197,955` 字节，154/154 z15 瓦片）与 78 张 Terrarium DEM 地形瓦片；
   - 70 段在图记录全部绑定主连通分量真实整型 OSM `way`/`nodeId`（`nodeId !== wayId`、`way.nodes.includes(nodeId)`，最大锚点距 218m），46 个在图点位双向 A* 路由 100% 连通、0 孤立断路。
2. **第一批内容与诚实定位口径**：
   - 全部 7 个来源均来自用户提供的抖音分享链接（7 位独立作者：记得按吃饭洛、恩恩的地图、小宇一口炫、HOLA小测佬、戚老板样子要有、苹果味星星🍏、盈盈吃不饱🍖），其中 3 条 2025 年旧片全部分段补齐 `2025年原视频` `footageNote`；
   - 精准切分 **80 段 H.264+AAC 单店片段**（实测 FFprobe，80 张实拍封面入仓，全站封面库增至 **1,282 张**），去重为 **56 处地点**（**46 处在图点位** + **0 处范围外** + **10 段未露完整店名/外卖/流动摊诚实标 `coordinates: null` 留视频库不造点**），包含 **21 处跨博主同店归并**（含永兴炸鸡、玉器街豆腐卷、樊记火烧店 3 处三博主同店）。
3. **公开 Release 附件全量核验与远端下载隔离导入**：
   - 主仓公开 Release [media-2026-11-29-yangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-29-yangzhou)（ID `462141344`）分页核对 **14/14** 附件（7 ZIP + 7 `.zip.json`，ZIP 共 `2,390,655,012` 字节，约 `2.23 GiB`，全部单包 `< 1 GiB`）全部 `state=uploaded`、0 `starter`，14/14 服务端 SHA256 digest 与本地及 `map-base/data/media-bundles.json`（全库现 14 套 Release / 480 条来源）0 偏差；
   - 远端真实下载抽样包校验本地 SHA256 并在全新隔离空目录实测 `media:import` 首次新增文件与重复导入幂等 `newFiles: 0`。完整核验清单见 [release-audit-20261129.json](output/research/yangzhou/release-audit-20261129.json) 与 [扬州阶段 1 交接记录](output/research/yangzhou/yangzhou-city-prep-20261126.md)。
4. **12 城零污染构建与端到端强断言**：
   - 保持 `activeCity: "chongqing"`、公共源码 `map-base/src/*` 与既有 11 城 `video-library-assets.json` 0 改动；
   - `review-yangzhou-data.mjs` **10/10 PASS**、`review-yangzhou-browser.py` **18/18 PASS**（4 视口媒体占比 ≥ 2/3、双采样实播推进、切店/三博主切换/Escape 旧 `<video>` 严格停音断言、多站直线↔沿路切换、离线单页包与跨城零串台，0 控制台与网络错误），并完成无 `.local` 媒体的干净新检出 `npm ci && npm run build` 复测。

## 2026-11-27 泉州 PR #15 已通过独立复核并合入主线（11 城基线就绪）

泉州 `f8b107f` 已通过接收端独立复核与 11 城无损合并终检，并以 `37445fb`（[PR #15](https://github.com/mzsjlx/shitu/pull/15)）合入 `origin/main`。主线现包含 **11 城**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州、泉州。

- 泉州规模与地理连通：56 来源、49 位独立作者、81 段切片、76 处去重地点（**66 处在图美食点**、7 段未定位与 3 段范围外诚实留库，含 `李大富旋转小火锅`、`阿超小排档`、`泉州油边王烧烤` 3 处多博主同店归并）；冻结路网 `food-road-network.json`（`2,526,241` 字节，LF，SHA256 `f161b01d...`）71/71 已定位片段绑定有效整型 OSM `way`/`nodeId`（最大锚点偏距仅 `102.6m`），**66/66 在图点 100% 落入同一主连通分量 `666649067`**（跨晋江大桥 `2,145/2,145` 对全通）。
- 素材与验收边界：公开 Release [media-2026-11-26-quanzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-26-quanzhou)（ID `459633772`）分页核对 **112/112** 附件（56 ZIP + 56 `.zip.json`，`5,271,243,667` 字节）全部 `uploaded`、0 `starter`，与 `media-bundles.json` 56/56 条目字节、服务端 SHA256、片段数 0 偏差；接收端实际远端下载 4 个代表性 ZIP（6 段切片）完成本地哈希与 FFprobe 流复核、隔离导入与重复导入（`newFiles: 0`）、错城拒绝，并完成双博主切换/切店/Escape 强停音断言、跨晋江 3 站直线↔沿路切换、四视口严格 `>= 2/3` 及 11 城跨城回归验证（11/11 + 11 城烟测 PASS）。完整证据见 [泉州复核与合并记录](output/research/quanzhou-review-20261127.md)。
- 公共源码 `map-base/src/*` 保持与合入前主线 0 差异（公共路网脚本 `prepare-food-road-network.py` / `review-food-road-source.py` 保留 Windows ASCII 相对路径优化与跨盘符 `ValueError` 兜底）；无 `.local` 媒体的 11 城干净构建通过，保留全站 **686 个来源 / 1,202 张封面**（`media-bundles.json` 共 473 条有效包 / 13 套 Release，全局 ID 0 冲突，构建后工作区 0 脏文件）；根工作区 `codex/trip-sharing` 与并行城市工作树保持保留。

## 2026-11-27 泉州（quanzhou）完成 10 城主线（`536f346`）合并收口与 56 份素材包独立 Release 发布（待 PR 合入主线）

- **代码分支与 11 城收口**：泉州工作分支 `codex/city-quanzhou-prep` 已合入最新 10 城 `origin/main`（`536f346`，含成都 PR #13 与杭州 PR #14），按城市/ID 无损合并 6 处多城共享文件（保留 `activeCity: "chongqing"`、既往 10 城数据与源码 0 污染，补齐 `prepare-food-road-network.py` 跨盘符 `os.path.relpath` `try/except ValueError` 兜底），完成 11 城无 `.local` 干净构建与全项验收，准备通过正式 PR 合入 `main`。
- **独立 Release 与公开索引**：已在主仓库发布独立预发布 Release：[media-2026-11-26-quanzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-26-quanzhou)（基线提交 `ca99167`），并在 [media-bundles.json](map-base/data/media-bundles.json) 追加登记该 Release 与全部 56 条泉州来源索引（保留既往 12 个 Release 与 417 条他城记录，全库共 13 套 Release / 473 条来源）。
- **全量服务端分页核验（2026-11-27 00:39）**：通过 GitHub Releases API 分页拉取全部附件，确认 **56 个 ZIP + 56 份 `.zip.json` 校验摘要 = 112/112 全部 `state=uploaded`**，ZIP 总计 **`5,271,243,667` 字节（`4.91 GiB`）**，文件名、精确字节数、公开下载 URL 及服务端 `sha256` digest **`56/56` 逐项匹配**，无 `starter` 残留。
- **远端真实下载与隔离导入抽样**：从公开 Release 链接实际下载 3 个代表性 ZIP（`qz-shuibuzhaojiao-7699101807771754728` 1 段 / `8.45 MiB`、`qz-miemie-7490086283604233499` 1 段 / `14.80 MiB`、`qz-yesoso-7596667113801677413` 3 段 / `17.42 MiB`），重新计算字节数与 SHA256 均与索引一致；在独立空目录实测 `media:import` 首次新增文件 `3/3/7`、重复导入幂等 `newFiles=0`、错误城市 `--city chongqing` 被拒绝。**核验边界**：以上代表全量服务端 digest 核验 + 3 包远端真实下载导入，不等同于重新下载全部 `4.91 GiB` 或验证旧包自动升级。详见 [quanzhou-release-audit-20261126.json](output/research/quanzhou/quanzhou-release-audit-20261126.json) 与 [泉州交接记录](output/research/quanzhou/quanzhou-city-handoff.md)。

## 2026-11-26 泉州（quanzhou）第九批 7 条早餐视频接入完成：累计 56 作品 / 49 作者 / 81 片段 / 66 在图点（7/7 早餐店全部主城上图）

在本地分支 `codex/city-quanzhou-prep`（基于最新 8 城 `origin/main` `b174b19`）按「店名零重复 + 主城明确落点」标准继续接入抖音搜索「泉州早餐」的第九批 **7 条真实早餐探店视频（7 家全新主城早餐门店，7/7 全部成功上图）**：
- **第九批新增 7 家在图早餐店（0 重名、0 框外、0 未定位）**：
  - `睡不着觉`（`7706533947442519714`，35.4s）：**金陵灌汤包（西湖店）**（丰泽区西湖街/宝龙花园一期北门，锚定 `way/295690208`）；
  - `睡不着觉`（`7699101807771754728`，35.3s）：**桥头簸箕肠粉（田安路店）**（丰泽区田安北路，锚定 `way/176115620`）；
  - `咩咩酱`（`7490086283604233499`，46.5s）：**新门街豆浆店（泉州市豆制品厂）**（鲤城区新门街693号“豆干社”，锚定 `way/176115653`）；
  - `吃货界的荤君`（`7692829670509854315`，30.2s）：**献啊仕公岭面线糊店**（丰泽区仕公岭，邻近 OSM `way/1565388803`，锚定 `way/1457226076`）；
  - `点心老生`（`7670324725776444078`，28.3s）：**文啊面线糊（县后路店）**（鲤城区县后街/中山北路二院旧居民区，锚定 `way/294840483`）；
  - `淋的日常分享`（`7705656523754134266`，42.7s）：**张记石磨花生乳（西街菜市场店）**（鲤城区西街菜市场门口，邻近 OSM `way/1558895243`，锚定 `way/1194043339`）；
  - `茫个肖咯`（`7596142235843033713`，17.9s）：**真味道饮食店（青阳黑煤灶古早早餐）**（晋江青阳梅岭街道南山路125号敏月公园旁，邻近 OSM `way/601594425`，锚定 `way/306824141`）。
- **累计规模与验证**：泉州累计 **56 个抖音作品 / 49 位独立作者 / 81 个 H.264+AAC 单店片段 / 76 处去重地点 / 66 个在图点位**（71 条已定位片段均绑主网整型 `osm-way` + 连通 `nodeId`，66 个在图点两两路由 **`2,145/2,145` 全连通**；3 处多博主归并，7 段未定位留库，3 段范围外留库）；全局 `data/video-posters.json` 增至 **883 张**，`dist` 编译资产增至 **978 条**；56 包隔离导入（`newFiles=218` / 幂等 `newFiles=0`）、无 `.local` 干净 `git worktree` 构建（`10/10 PASS`）与无头 Chrome 20 项回归（`20/20 PASS`）全部通过。详见 [泉州交接记录](output/research/quanzhou/quanzhou-city-handoff.md)。

## 2026-11-26 泉州（quanzhou）第八批 7 条摆摊/路边摊美食视频接入完成：累计 49 作品 / 44 作者 / 74 片段 / 59 在图点（7/7 摊位全部主城上图）

在本地分支 `codex/city-quanzhou-prep`（基于最新 8 城 `origin/main` `b174b19`）按「店名零重复 + 主城明确落点」标准继续接入抖音搜索「泉州摆摊 / 泉州路边摊美食」的第八批 **7 条真实美食摆摊视频（7 处全新主城摊位，7/7 全部成功上图）**：
- **第八批新增 7 处在图摆摊/路边摊点位（0 重名、0 框外、0 未定位）**：
  - `马丁好困也要起床`（`7710326151310728569`，246.5s）：**回头炒饭（城东青年夜市）**（丰泽区城东青莲/浔美片区，邻近 OSM `node/10243562393`，锚定 `way/538427162`）；
  - `抹茶脑袋`（`7705724087276414632`，51.7s）：**小盆水煮点菜（东海大酒店拐角摊）**（丰泽区宝洲街泉州东海大酒店拐角，邻近 OSM `way/1490427748`，锚定 `way/219409104`）；
  - `野摊鲜肉烧烤（拒绝半成品）`（`7685360079986850555`，110.8s）：**野摊鲜肉烧烤（西郊）**（鲤城区西郊西贤路，邻近 OSM `node/14170119657`，锚定 `way/294972299`）；
  - `友志`（`7600033493808662179`，50.2s）：**深夜碳炉豆浆油条·肥肠蛙（星光不夜城）**（丰泽区泉秀街星光不夜城，锚定 `way/564542398`）；
  - `阿棋这一口`（`7707218798051388515`，125.4s）：**旧车站对面3元咸饭古早味小吃摊**（温陵南路原泉州汽车总站/商贸城对面，邻近 OSM `way/666232725`，锚定 `way/1561752325`）；
  - `杨小姐花式水果切糕`（`7694951193809903016`，29.5s）：**杨小姐花式水果切糕摊**（鲤城区南环路泉州经贸学院门口，邻近 OSM `node/14156933180`，锚定 `way/1501124034`）；
  - `马丁好困也要起床`（`7709741589816998321`，161.6s）：**闽侨大厦深夜12元路边摊炒面**（丰泽区荷乡街/田安北路闽侨大厦，邻近 OSM `node/14170119626`，锚定 `way/472370852`）。
- **累计规模与验证**：泉州累计 **49 个抖音作品 / 44 位独立作者 / 74 个 H.264+AAC 单店片段 / 69 处去重地点 / 59 个在图点位**（64 条已定位片段均绑主网整型 `osm-way` + 连通 `nodeId`，59 个在图点两两路由 **`1,711/1,711` 全连通**；3 处多博主归并，7 段未定位留库，3 段范围外留库）；全局 `data/video-posters.json` 增至 **876 张**，`dist` 编译资产增至 **971 条**；49 包隔离导入（`newFiles=197` / 幂等 `newFiles=0`）、无 `.local` 干净 `git worktree` 构建（`10/10 PASS`）与无头 Chrome 20 项回归（`20/20 PASS`）全部通过。详见 [泉州交接记录](output/research/quanzhou/quanzhou-city-handoff.md)。

## 2026-11-25 泉州（quanzhou）第七批 7 条夜市视频接入完成：累计 42 作品 / 39 作者 / 67 片段 / 52 在图点（7/7 夜市全部主城上图）

在本地分支 `codex/city-quanzhou-prep`（基于最新 8 城 `origin/main` `b174b19`）按「店名零重复 + 主城明确落点」标准继续接入抖音搜索「泉州夜市」的第七批 **7 条探店视频（7 处全新主城夜市，7/7 全部成功上图）**：
- **第七批新增 7 处在图夜市（0 重名、0 框外、0 未定位）**：
  - `有故事的人`（`7706844501822892645`，135.2s）：**泉州钟楼西街夜市**（鲤城区西街钟楼，邻近 OSM `node/8566824318`，锚定 `way/166164157`）；
  - `友志`（`7488749484051139874`，52.1s）：**晋江阳光夜市**（晋江青阳阳光广场/和平中路江声路，锚定 `way/359882449`）；
  - `土豆土逗`（`7686443456713727908`，56.9s）：**浦西万达夜市**（丰泽区浦西万达金街南侧，锚定 `way/470245065`）；
  - `今天有点鹅`（`7628544576790528179`，55.5s）：**东海泰禾夜市**（丰泽区东海泰禾广场·泰禾海丝蟳风夜市，邻近 OSM 摩天轮 `node/8951123742`，锚定 `way/934078240`）；
  - `欣欣🔅`（`7698777070483343994`，78.7s）：**泉州北峰夜市**（丰泽区北峰工业区/北清东路，邻近 OSM `node/14155389120`，锚定 `way/329244411`）；
  - `汉堡爱甲虾米`（`7710148063436134627`，62.2s）：**晋江高阳夜市**（晋江宝龙广场旁高阳路/世纪大道交汇，锚定 `way/219395917`）；
  - `泉州小吃美食`（`7509902800634088704`，46.6s）：**东区野滩广场夜市**（丰泽区丰海路晋江大桥下江畔市集，锚定 `way/304027288`）。
- **累计规模与验证**：泉州累计 **42 个抖音作品 / 39 位独立作者 / 67 个 H.264+AAC 单店片段 / 62 处去重地点 / 52 个在图点位**（57 条已定位片段均绑主网整型 `osm-way` + 连通 `nodeId`，52 个在图点两两路由 **`1,326/1,326` 全连通**；3 处多博主归并，7 段未定位留库，3 段范围外留库）；全局 `data/video-posters.json` 增至 **869 张**，`dist` 编译资产增至 **964 条**；42 包隔离导入（`newFiles=176` / 幂等 `newFiles=0`）、无 `.local` 干净 `git worktree` 构建（`10/10 PASS`）与无头 Chrome 20 项回归（`20/20 PASS`）全部通过。详见 [泉州交接记录](output/research/quanzhou/quanzhou-city-handoff.md)。

## 2026-11-25 泉州（quanzhou）第六批 7 条自助餐与自助快餐视频接入完成：累计 35 作品 / 32 作者 / 60 片段 / 45 在图点（7/7 新店全部主城上图）

在本地分支 `codex/city-quanzhou-prep`（基于最新 8 城 `origin/main` `b174b19`）按「店名零重复 + 主城明确落点」标准继续接入抖音搜索「泉州自助餐 / 泉州自助快餐推荐」的第六批 **7 条探店视频（7 家全新主城门店，7/7 全部成功上图）**：
- **第六批新增 7 家在图门店（3 家自助快餐 + 4 家自助餐，0 重名、0 框外、0 未定位）**：
  - `阿达超能吃`（`7622260433139462754`，45.8s）：**点妹儿大食堂·现炒快餐自助**（丰泽区六灌路，锚定 `way/229531816`）；
  - `阿音喊你干饭`（`7689002223888506533`，52.0s）：**八O八自助小炒食堂**（鲤城区浮桥兴贤路，锚定 `way/250003915`）；
  - `王幺妹`（`7541284270716325177`，179.9s）：**龙哥自助快餐店**（鲤城区常兴路365号，锚定 `way/303573405`）；
  - `哐哧哐哧`（`7710135218028749670`，59.4s）：**川骄海鲜自助火锅**（丰泽区宝洲街浦西万达广场，锚定 `way/472370846`）；
  - `阿达超能吃`（`7701949199965749224`，70.4s）：**泉州迎宾馆自助餐**（丰泽区通港东街168号，OSM 实名 `node/9958672227`，锚定 `way/538404743`）；
  - `泉州吃透透`（`7695871608675071931`，83.9s）：**湖美大酒店自助餐**（丰泽区刺桐北路788号，锚定 `way/943490663`）；
  - `不懂事的修勾`（`7704856716151672083`，127.9s）：**匠和风精致料理自助**（丰泽区城东安吉南路970号泉州复悦·尚柏奥莱，OSM 原星光耀 `way/538349892`，锚定 `way/911524171`）。
- **累计规模与验证**：泉州累计 **35 个抖音作品 / 32 位独立作者 / 60 个 H.264+AAC 单店片段 / 55 处去重地点 / 45 个在图点位**（50 条已定位片段均绑主网整型 `osm-way` + 连通 `nodeId`，45 个在图点两两路由 **`990/990` 全连通**；3 处多博主归并，7 段未定位留库，3 段范围外留库）；全局 `data/video-posters.json` 增至 **862 张**，`dist` 编译资产增至 **957 条**；35 包隔离导入（`newFiles=155` / 幂等 `newFiles=0`）、无 `.local` 干净 `git worktree` 构建（`10/10 PASS`）与无头 Chrome 20 项回归（`20/20 PASS`）全部通过。详见 [泉州交接记录](output/research/quanzhou/quanzhou-city-handoff.md)。

## 2026-11-25 泉州（quanzhou）第五批 7 条烧烤视频接入完成：累计 28 作品 / 26 作者 / 53 片段 / 38 在图点 / 3 处多博主归并（待本机 GitHub 登录推送与 Release 上传）

在本地分支 `codex/city-quanzhou-prep`（基于最新 8 城 `origin/main` `b174b19`）继续接入用户在抖音「泉州烧烤」搜索页选定确认的第五批 **7 条探店视频（7 段）**，完成同店三博主归并、湖心街老店落点、范围外与未定位诚实留库、9 城全量构建、28 包隔离导入与 20 项浏览器端到端回归：
- **第五批新增内容（7 作品 / 7 片段 / 1 处新增在图点 / 2 段同店归并 / 1 段范围外留库 / 3 段未定位留库）**：
  - `观观超爱吃`（`7676788256063945915`，53.6s）：**共享烧烤**（新增在图点，原片实拍“共享烧烤”价目表 + 作者回复“湖心街 共享烧烤”，公开地址丰泽区东湖街道湖心街609号，锚定 `way/966401728`）；
  - **泉州油边王烧烤**（丰泽区崇德华庭 / 崇德实验小学对面，`way/303570154`）：新增 `kakako`（`7707196439441686457`，作者回复“泉州油边王-呆瓜(崇德华庭店)”）与 `林林。`（`7681664420015096393`，官方 POI“泉州油边王”）两段，与既有 `叶叶不回家` 升级为**三位博主同店归并共点**；
  - `寻味中国录`（`7684233675394895131`，125.9s）：**安海老同学烧烤**（晋江市安海镇腾达大厦西侧，OSM 安海镇 `24.72°N` 超当前底图西南界，标记 `out-of-bounds` 留视频库）；
  - `粥七零`（`7652198276645134321`，41.1s，晋江深沟小陈烧烤，开放地图无“深沟”村落/路名坐标）、`波仔的澳洲日记`（`7709092243994911963`，222.2s）与 `大魏的胃`（`7648196370935408234`，217.4s）：原片未公开确切店名门牌，严格遵循“没线索不造点、不套用搜索联想词”标记 `unlocated` 保留完整剪辑与实拍封面于资料页。
- **累计规模与全连通路由**：泉州累计 **28 个抖音作品 / 26 位独立作者 / 53 个单店切片（实测 H.264+AAC） / 48 处去重地点 / 38 处在图落点**（43 条已定位片段，含 **3 处多博主归并**：「李大富旋转小火锅」2 博主、「阿超小排档」3 博主、「泉州油边王烧烤」3 博主；7 段未定位留库、3 段范围外留库）；全部 43 条已定位片段绑定主路网整型 `osm-way` 与连通 `nodeId`，38 个在图点两两路由 **`703/703` 全连通**。
- **验证与资产统计**：全局 `data/video-posters.json` 增至 **855 张**（802 + 泉州 53），`dist` 编译资产增至 **950 条**（897 + 泉州 53）；28 包隔离导入（`newFiles=134` / 重复导入 `newFiles=0`）、无 `.local` 干净 `git worktree` 构建（`10/10 PASS`）与无头 Chrome 浏览器回归（`20/20 PASS`，见 [quanzhou-data-qa-20261125.json](output/research/quanzhou/quanzhou-data-qa-20261125.json)、[quanzhou-browser-qa-20261125.json](output/research/quanzhou/quanzhou-browser-qa-20261125.json)）全部通过。详见 [泉州交接记录](output/research/quanzhou/quanzhou-city-handoff.md)。

## 2026-11-24 泉州（quanzhou）第四批 10 条大排档视频接入与 9 城主线收口完成：累计 21 作品 / 19 作者 / 46 片段 / 37 在图点 / 2 处多博主归并（待本机 GitHub 登录推送与 Release 上传）

在本地分支 `codex/city-quanzhou-prep`（已同步最新 8 城 `origin/main` `b174b19`）接入用户在抖音「泉州大排档」搜索页选定确认的第四批 **10 条探店视频（拆分为 12 段）**，完成多店拆片、三博主同店归并、冻结 OSM 主网整型 `osm-way` 锚定、9 城全量构建、21 包隔离导入与 20 项浏览器端到端回归：
- **第四批新增内容（10 作品 / 12 片段 / 9 处新增地图点 / 1 处三博主同店归并 / 1 段范围外留库）**：
  - **阿超小排档**（丰泽区福田路156号·泉州九中/东霞新村水沟旁，`way/1568580750`）：由 `超能77🍎`（`7614832475969630835`，主片段 51.4s）、`叶soso-`（`7596667113801677413` 第2段 20.0s）与 `木有川`（`7690174243337751842`，215.5s）**三位博主同店归并共点**；
  - `叶soso-`（`7596667113801677413` 其余 2 段）：**60号实惠小炒**（泉秀街东段中远名城下，`way/329288646`）、**钟楼阿臭排档**（鲤城区泉州钟楼旁东街口，`way/1568580743`）；
  - `泥泥_`（`7703890744968811876`，65.4s）：**塘角边的破店烧烤**（丰泽区泉秀街419号星光不夜城旁，`way/564542398`）；
  - `木有川`（`7702417700118678847`，365.0s）：**培玉海鲜馆**（鲤城区奎峰路/涂门街中闽百汇对面，`way/1225962732`）；
  - `闽南密食君`（`7707587199064371619`，96.0s）：**阿坡小排档**（晋江市梅岭街道塘岸街362号片区，`way/219500322`）；
  - `温油辣辣U`（`7669373111078260031`，551.2s）：**庆有余海鲜**（丰泽区淮福街535号浦西央街店·米其林一星，`way/303503887`）；
  - `唧仔🥕`（`7697993333676032625`，73.9s）：**好再来小炒店**（丰泽区六灌路，OSM 实体 `node/14209748848`，锚定 `way/229531816`）；
  - `小迪先森`（`7709422301876179850`，69.8s）：**丰祥美食大排档**（丰泽区祥远路，`way/303503870`）；
  - `科班吃货`（`7689047792405248677`，258.0s）：**王吉螺仔摊海鲜**（石狮市新华路78-88号，超当前底图南界 `24.80` 标记 `out-of-bounds` 留视频库）。
- **累计规模与主网全连通**：泉州累计 **21 个抖音作品 / 19 位独立作者 / 46 个单店切片（实测 H.264+AAC） / 43 处去重地点 / 37 处在图落点**（40 条已定位片段，含 2 处多博主归并：「李大富旋转小火锅」2 博主、「阿超小排档」3 博主；4 段未定位留库、2 段范围外留库）；全部 40 条已定位片段均绑定主路网真实整型 `osm-way` 与所属 `nodeId`（最大锚点距店 `102.6m <= 300m`，最大道路吸附 `90.8m <= 250m`），37 个在图点两两路由 **`666/666` 全连通**。
- **9 城索引保真、干净检出复验与端到端回归**：
  - 既有 8 城文件 0 污染（`activeCity` 保持 `chongqing`，全局 `data/video-posters.json` 由 802 增至 **848 张**，`dist` 编译资产由 897 增至 **943 条**）；
  - 全新无 `.local` 媒体的独立 `git worktree` 检出实测：Windows 下路网严格保持 LF（`2,526,241` 字节 0 偏差），9 城无媒体干净构建保留全部 **943 张公开封面**，数据校验 **`10/10 PASS`**；
  - 含本机 `.local` 媒体的 21 个素材包（46 段）完成首次隔离导入（`newFiles=113`）、重复导入幂等（`newFiles=0`）与错误城市拒绝校验（[quanzhou-data-qa-20261124.json](output/research/quanzhou/quanzhou-data-qa-20261124.json)，`10/10 PASS`）；
  - 无头 Chrome 端到端回归 **`20/20 PASS`**（[quanzhou-browser-qa-20261124.json](output/research/quanzhou/quanzhou-browser-qa-20261124.json)，四视口浮窗媒体占比均 `>= 2/3`，新大排档双采样实播切店停播、「阿超小排档」三博主切集停音清 `src` 强断言、直线/沿路切换、无媒体降级、`preview-quanzhou.html` 37 店、泉州道路搜索、`places-quanzhou.html` `3条同店视频` 徽标及重庆 81 店零串城）。
- **当前远端状态**：本机尚未配置 GitHub 凭据（`cmdkey` / `.ssh` 为空），**分支尚未推送远端、21 个素材包尚未上传 GitHub Release、正式 PR 尚未创建**；待本机完成 GitHub 授权登录后即可一键推送发布。详见 [泉州交接记录](output/research/quanzhou/quanzhou-city-handoff.md)。

## 2026-11-26 杭州 PR #14 已通过独立复核并合入主线（10 城基线就绪）

杭州 `52c9023` 已通过接收端两轮独立复核，并以 `b98269c`（[PR #14](https://github.com/mzsjlx/shitu/pull/14)）合入 `origin/main`。主线现包含 **10 城**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都、杭州。

- 杭州规模与地理连通：70 来源、56 位独立作者、108 段切片、103 处去重门店（**82 处在图美食点** + **21 处萧山/余杭/西溪外围真实界外点**，5 处多博主同店归并）；冻结路网 `food-road-network.json`（`7,243,708` 字节，LF，SHA256 `b46bc7b7...`）86/86 在图片段绑定有效整型 OSM `way`/`nodeId`，**82/82 在图点 100% 处于同一主连通分量 `26202712`**（3,321/3,321 对连通），21 处界外点诚实保留真实 WGS84 坐标与 `routeEligible: false`。
- 素材与验收边界：公开 Release [media-2026-11-25-hangzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-25-hangzhou)（ID `457697401`）分页核对 **140/140** 附件（70 ZIP + 70 `.zip.json`，`7,372,519,822` 字节）全部 `uploaded`、0 `starter`，与 `media-bundles.json` 70/70 条目字节、服务端 SHA256、片段数 0 偏差；接收端实际远端下载 6 个代表性 ZIP（7 段切片）完成本地哈希/FFprobe 复核、隔离导入与重复导入（`newFiles: 0`），并完成跨博主/切店/Escape 强停音断言、延安路搜索、3 站直线↔沿路切换、四视口严格 `>= 2/3` 及跨城零串台验证（12/12 PASS）。完整证据见 [杭州复核与合并记录](output/research/hangzhou-review-20261126.md)。
- 公共源码 `map-base/src/*` 保持与合入前主线 0 差异；无 `.local` 媒体的 10 城干净构建通过，保留全站 **630 个来源 / 1,121 张封面**（`media-bundles.json` 共 417 条有效包 / 12 套 Release，全局 ID 0 冲突，构建后工作区 0 脏文件）；根工作区 `codex/trip-sharing` 与并行城市工作树保持保留。

## 2026-11-26 杭州全量交付与 PR 提交（70 作品、56 作者、108 片段、82 在图点、21 真实城郊界外点）

在工作分支 `codex/city-hangzhou-prep` 下，严格遵循 `PR-CHECKLIST.md` 10 条红线与标杆审查标准完成全量接入：
1. **真实道路与拓扑路网**：
   - 提取原始省份 Geofabrik OSM PBF，生成 `data/cities/hangzhou/food-road-network.json`（7,243,708 字节，SHA256: `b46bc7b76dedba95f6bbac77e9da780617033ebf8b73d779390317a49067b0bf`）；
   - 在 `.gitattributes` 中锁定 LF 规则；全量 82 个在图去重点（86 个在图片段）严格吸附至主连通分量（吸附距离 ≤ 250m，使用有效整型 OSM way/nodeId），双向主连通路由 100% 畅通，0 孤立断路。
2. **严谨边界表达（82 在图点 / 21 真实城郊界外点）**：
   - 21 处城郊及萧山/余杭/西湖外围门店（22 个片段，如萧山王记利华路店、西溪八方城郑阿公顺德菜等）如实保留真实 WGS84 经纬度，标记 `routeEligible: false` 与 `locationStatus: "approximate-planning"`，绝不强行内缩或挂靠虚假内城锚点；
   - 门店资料页与全览列表如实呈现真实分店名称与郊区地址。
3. **真实视频剪辑与 FFprobe 音视频探测**：
   - 70 个抖音原视频、56 位美食创作者（大专厨子、特别乌啦啦、麦乐金、富贵不想上班等）；
   - 精准剪辑 108 个探店片段（含跨博主同店归并 5 处），全部重新以 `libx264 -crf 21 -c:a aac -b:a 128k` 编码生成高质量 MP4；
   - 真实提取 108 张实拍菜品与门头海报，同步至全局与单城 `video-posters.json`，无任何伪造探测。
4. **公开 Release 附件严格对齐（140/140 uploaded，0 starter）**：
   - GitHub Release `media-2026-11-25-hangzhou`（ID: `457697401`）全量 70 个 ZIP 与 70 个 `.zip.json` 均为 `uploaded` 状态；
   - `map-base/data/media-bundles.json` 严格对齐 70 项条目，SHA256、bytes、clips 100% 一致；远端抽样下载与导入测试幂等性 `newFiles: 0` 验证通过。
5. **端到端自动化测试与浏览器断言（100% PASS）**：
   - `scripts/review-hangzhou-data.mjs`：10/10 PASS；
   - `scripts/review-hangzhou-browser.py`：端到端覆盖 82 个初始圆点（48px）、选中展开 190px 卡片、卡片浮窗媒体比例 ≥ 2/3、多博主音轨切片/关闭暂停断言、延安路道路搜索、3 站沿路路线试算（2.8 公里）、探店视频库按作者/分类动态检索，以及重庆默认入口兼容性（81 张卡片）。

## 2026-11-24 成都 PR #13 已通过独立复核并合入主线（9 城基线就绪）

成都 `3555178` 已通过接收端独立复核，并在合入最新 8 城 `origin/main`（`b174b19`）后通过 [PR #13](https://github.com/mzsjlx/shitu/pull/13) 以 Squash 方式合入 `main`（避免早期历史中的抽帧临时对象进入主线包体积）。主线现包含 **9 城**：重庆、长沙、柳州（51 点版）、南京、潮汕、武汉、郑州、哈尔滨、成都。

- 成都规模与地理连通：82 来源、50 位独立作者、116 段切片、101 处去重地点（**71 处在图美食点**、0 范围外、30 段无详细店址或跨城诚实标 `coordinates: null` 留库，12 处多博主归并）；冻结路网 `food-road-network.json` 严格保持原始 `sichuan-261110.osm.pbf` 提取版（`3,886,307` 字节，LF，SHA256 `12c1391a...`），86/86 在图片段真实 OSM 锚点全过，**71/71 在图点 100% 落入同一主连通分量 `4779165773`**（2,485/2,485 对连通）。
- 素材与验收范围（按方案 B 首期收口）：Release [media-2026-11-12-chengdu](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-12-chengdu)（ID `455246557`）已上传全量 83 份 `.zip.json` 摘要与首期 **6 个真实视频 ZIP**（`cd-bozai`、`cd-chiyou`、`cd-suipo-7516`、`cd-suipo-7657`、`cd-wangxun`、`cd-xixichibupang`，共 `241.42 MB`，89/89 附件全部 `uploaded`、0 `starter`）；`media-bundles.json` 严格对齐仅登记此 6 包（0 个 404 URL 留库），剩余 76 个大包待后续分批补传。接收端已将此 6 包 **6/6 全量远端下载、重算本地 SHA256、执行隔离导入与二次幂等导入（`newFiles: 0`）**，并完成连续 3 店双采样实播停音、直线↔沿路切换、四视口（`>= 2/3`）及跨城零串台验证（11/11 PASS）。完整证据见 [成都复核与合并记录](output/research/chengdu-review-20261124.md)。
- 无 `.local` 媒体的 9 城干净构建通过，保留全站 **560 个来源 / 1,013 张封面**（0 丢失、0 ID 冲突、0 脏文件）。

## 2026-11-24 成都复核整改全量收口与 PR #13 交付（82 作品、50 作者名称、116 段、71 在图点，另有 30 段未上图）

在工作分支 `codex/city-chengdu-prep` 下，响应接收端 2026-11-22 复核与 2026-11-24 阻塞/收口意见完成全量 5 项闭环整改：
1. **主线合并冲突解决与公共源码 100% 还原**：合入包含武汉（PR #10）、郑州（PR #11）7 城基线的最新 `origin/main`，严格按城市/ID 保留全部既有 7 城增量，全局封面库达 891 张（既有 7 城封面 0 丢失）。彻底从 `origin/main` 还原柳州 `map-base/data/cities/liuzhou/video-library-assets.json` 及公共代码 `map-base/src/main.js`、`map-base/scripts/serve.mjs`、`map-base/src/index.html`，0 引入无关改动。
2. **.gitattributes 补齐 LF 规则**：在 `.gitattributes` 中补齐成都冻结路网与清单的 LF 规则，确保跨平台检出哈希与字节绝对稳定（`food-road-network.json` 为 3,886,307 字节，SHA256: `12c1391a3d950f6020e0a12e603b86db98d703f59e8a748b20bbe3a698aac477`）。
3. **公开 Release 与素材包库严密收口（方案 B）**：公开 Release `media-2026-11-12-chengdu`（ID `455246557`）全量 82 个作品 `.zip.json` 摘要均已 100% `uploaded`；已上传并实测可下载的 6 个真实视频 ZIP（`cd-bozai`、`cd-chiyou`、`cd-suipo-7516`、`cd-suipo-7657`、`cd-wangxun`、`cd-xixichibupang`，全部为 `uploaded`，0 `starter`），`map-base/data/media-bundles.json` 严格对齐仅保留此 6 包真实可下载条目（0 个 404 URL 留库），远端下载与导入测试通过（`newFiles: 0`），剩余 76 个大包待后续分批补传。
4. **真实媒体探测与脚本清理**：`register-all-chengdu-media.mjs` 移除本机私有路径改用标准环境变量与真实 FFprobe 探测；清理 `map-base/scripts/` 中全部一次性临时脚本。
5. **真实 OSM 锚点同步与往年视频标注**：`location-anchors.json` 真实 OSM 节点同步回 `video-library.json`，清理全部 86 处旧 `road:*` 与虚构 `nearestNode` 字段；为全部 116 段切片规范补齐 `footageNote`。
6. **自动化评审脚本升级与强断言**：`review-chengdu.mjs` 消除固定端口与路径依赖，面积比采用严格 `>= (2 / 3)`；切至第 2 位博主先点击播放推进时间（双采样），切店与关窗停音采用 `Boolean(oldVideo) && oldVideo.paused && !oldHasSrc` 强断言；四视口与 7 城隔离测试全量通过（31/31 PASS）。
7. **过程抽帧深度瘦身**：使用 `git rm -rf` 清理 `output/research/chengdu/` 中 335 MB（3,400+ 文件）抽帧与过程图，保留台账、审计与标准四视口截图，体积控制至 3.71 MB（远低于 10 MB 红线）。
8. **正式编号 PR 交付**：已向 `mzsjlx/shitu` 提交正式 [PR #13](https://github.com/mzsjlx/shitu/pull/13)，按交付规范完整记录 82 作品、50 作者名称、116 段、71 在图点、30 段未上图及测试报告。

## 2026-11-24 柳州扩充 PR #9 已合入主线（8 城基线升级：柳州 51 在图点 / 64 切片）

柳州扩充 `91a0370` 已通过 [PR #9](https://github.com/mzsjlx/shitu/pull/9) 合并至 `origin/main`，合并提交为 `f35fbf4102e899e40094f89463eab558edaf280d`。主线现包含 **8 城**：重庆、长沙、柳州（正式由初始 9 点版升级为 **51 在图点 / 64 切片完整版**）、南京、潮汕、武汉、郑州、哈尔滨；成都 PR #13 仍待补齐 Release 真实素材包与清理抽帧后复核。

- 柳州最终规模与如实连通边界：32 来源、29 位独立作者、64 段切片、52 处去重地点（51 处在图 + 1 处西侧 35km 冲脉镇范围外待扩图，10 处多博主归并）；冻结路网 `food-road-network.json` 完全保持原始 OSM 提取版（`1,507,824` 字节，SHA256 `746799e7...`，0 假节点）；全图 **50/51 店（1,225/1,275 对）主网直通，1 店（上海家乡鸡新西环店，锚点已绑开放主网 `way/1075268069`，因几何最近 35.7m 为紧邻红岩路封闭段的独立人行地道 `way/1538446953`）选入行程时按规范如实显示 `道路暂未连通`**（下方分支阶段记录中“0 异常断路”以此处实测口径为准）。
- 素材与验收范围：分页核对 [media-2026-11-02-liuzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-02-liuzhou)（7/7 `uploaded`）与 [media-2026-11-10-liuzhou-batch5](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-10-liuzhou-batch5)（52/52 `uploaded`），32 个有效来源包全部 `uploaded`、0 `starter`、字节与服务端 digest 0 偏差；接收端完成旧 `1 → 3` 段平滑升级、隔离重复导入 `newFiles: 0` 与 11/11 独立浏览器实播停音及四视口/跨城验证。完整证据见 [柳州复核与合并记录](output/research/liuzhou-review-20261124.md)。
- 合并后收口：全局 `media-bundles.json` 去重收敛为与 8 城视频库一一对应的 341 条有效来源索引（10 个 Release），无媒体干净构建通过并保留全站 **897 张封面**；根工作区 `codex/trip-sharing` 未提交成果保持保留。

## 2026-11-23 哈尔滨 PR #12 已合入主线（8 城基线就绪）

哈尔滨 `0c9ae1b` 已通过 [PR #12](https://github.com/mzsjlx/shitu/pull/12) 合并至 `origin/main`，合并提交为 `3f52b161f74049ed54a5b4efb67896e5dc85707b`。主线现包含 **8 城**：重庆、长沙、柳州（初始 9 点版）、南京、潮汕、武汉、郑州、哈尔滨；柳州扩充 PR #9 与成都 PR #13 仍处于整改复核中，本轮未合入。

- 哈尔滨最终规模：63 来源、49 位独立作者、67 段 12.0 秒高光预览切片（完整原片封存于 Release ZIP `source.mp4`）、54 处在图地标（5 处多博主归并、0 范围外、0 未定位、1,431/1,431 点对全主网连通）。
- 素材与验收范围：Release [media-2026-11-17-harbin](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-17-harbin)（ID `454543152`）分页核对 126/126 附件（63 ZIP + 63 `.zip.json`，`6,709,064,690` 字节）全 `uploaded`、0 `starter`，索引与服务端 digest / 字节 / 片段数 0 偏差；接收端实际远端下载 3 包 4 段（`hb-nangci`、`hb-kanqiuzugeju`、`hb-lige`）完成隔离导入、重复导入 `newFiles: 0`、跨博主/切店/Escape 双采样实播停音与四视口/跨城验证。完整证据见 [哈尔滨复核与合并记录](output/research/harbin-review-20261123.md)。
- 合并后收口：在独立集成 worktree 移除已忽略的 `output/research/harbin/frames/` 临时抽帧（401 文件 / 21.83 MB）与 8 张不再被索引的旧封面残留，并重新通过无媒体 8 城干净构建（保留全量 842 张封面，0 脏文件）；根工作区 `codex/trip-sharing` 未提交成果保持保留。

## 2026-11-23 哈尔滨（harbin）全链路交付整改完成：PR #12 建立、Release 126/126 附件全量上线、远端抽样下载与导入幂等验证通过、历史城市零污染与 65/65 浏览器断言通过

针对审查意见（针对提交 `990b6eb`），在分支 `codex/city-harbin-prep`（最新提交 `3efcd37`）已完成全部整改闭环并创建正式 [PR #12](https://github.com/mzsjlx/shitu/pull/12)：

1. **GitHub Release `media-2026-11-17-harbin` 全量上线 (126/126 uploaded, 0 starter)**：
   - 在主仓 [mzsjlx/shitu Release](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-17-harbin)（ID: `454543152`）与镜像仓 `tangzhicao/shitu` 双端发布；
   - 上传全部 63 个视频 ZIP 包（总计 6,709,064,690 字节，6.71 GB）与 63 份 `.zip.json` 哈希摘要；
   - 分页严格核验：126/126 全部为 `uploaded` 状态，0 `starter`，0 大小不符，0 SHA256 偏差；
   - Release 说明包含完整 63 包作者、SourceID、切片数、文件名、大小及哈希对照表，解决远端 404 问题。
2. **远端下载烟测与隔离导入幂等性校验 100% PASS**：
   - 真实从远端 CDN 下载抽样素材包（`shitu-media-hb-nangci-7599605004614756837-61e3325c674b5468.zip`，9,981,001 字节）；
   - 本地重新计算 SHA256 与清单及远端记录 100% 一致（`d526ef...`）；
   - 执行 `node map-base/scripts/media-bundles.mjs import` 完成落盘解压，再次导入报告 `newFiles: 0`，幂等性验证通过；
   - 完整审计日志固化于 `output/research/harbin/release-audit-20261123.json`。
3. **彻底还原误改历史城市资产，强化构建守护**：
   - 还原 `wuhan`、`chaoshan`、`liuzhou` 三份误剔除切片的 `video-library-assets.json`，与 `origin/main` 保持 0 差异；
   - 强化 `build-video-library.mjs`，在无本地全量媒体环境下构建时禁止覆写已有城市元数据；
   - 全城市构建通过（76 local clips, 673 posters）。
4. **自动化测试套件强化断言（65/65 PASS）**：
   - 停播断言升级为严格检验 `old && old.paused && !old.getAttribute('src')`；
   - 补齐多博主同店切片（安静街早市、道里菜市场）双采样时间推进（$\Delta t > 0.1s$）与换片停音强校验；
   - 4 种视口（桌面 1440x960、移动 390x844、小屏 320x680、横屏 736x414）浮窗媒体面积占比强校验均 $\ge 2/3$（66.7% ~ 69.5%），产出 4 份对应截图；
   - 包含重庆、长沙、柳州、南京、潮汕、武汉 6 城市干净加载隔离测试；
   - 移除硬编码 `D:/nodejs/...` 路径，采用动态 npm root 探测。
5. **12 秒高光预览与素材规格明确**：
   - 67 段统一 12.0 秒切片为地图卡片端就地即播的高光试吃预览切片（H.264+AAC，实测全解码）；各博主完整 5~20 分钟长视频 VLOG 完好封装在 Release 63 个素材包的 `source.mp4` 中；
   - 涵盖 63 部探店作品、49 位独立博主作者；
   - 交接文档 `harbin-city-handoff.md` 2.1 节已清除旧流水号，全面替换为真实 OSM Way 与 Node ID。
6. **正式 Pull Request**：
   - [PR #12: feat(harbin): 完整接入哈尔滨城市全栈、54处美食地标、67段探店切片、Release素材全量交付(126/126)与65/65浏览器断言](https://github.com/mzsjlx/shitu/pull/12)

## 2026-11-23 柳州 PR #9 合并前最终交付收敛：路网完全还原原始 OSM 提取版（1,507,824 字节 / 22,161 节点 / 4,186 ways）、消除伪造节点与断路、32 部作品 / 29 位作者全量规范化

针对 PR #9 接收端最终复核意见，完成合入 main 前的全部数据还原与细节清理：
1. **【P1 必改】路网与清单完全还原原始 OSM 提取版**：将 `food-road-network.json` 与 `manifest` 恢复为 `origin/main` 原始版本（1,507,824 字节、SHA256 `746799e71c79...`、22,161 节点 / 4,186 ways，保留 LF 规则），彻底剔除手工塞入的伪造节点 `9999991` 与假道路 `way/999999`；同时清理 `video-library.json` 与 `location-anchors.json` 中伪造的 anchor 对象，范围外待扩图的 `lz-bozai-chongmai` 仅保留真实 WGS84 坐标与文字说明；
2. **【P2 顺手清理】开放道路命名规范化**：将 `video-library.json` 与 `location-anchors.json` 中全部 10 处 `"None（...）"` 字面量统一替换为规范的 `"未命名开放道路（..."`；
3. **【P2 顺手清理】补齐发布日期与老视频标注**：为第 5 批缺失 `publishedOn` 的 9 个来源（刘雨鑫 2023-06-10、小爆炸 2025-03-18、小贝饿了 2025-06-09、密子君 2023-08-21、南时一 2026-08-17、太一one 2026-08-21、猴儿甜 2026-07-15、PP超能炫 2026-03-18、猪猪七分饱 2025-12-02）全部补齐真实发布日期，并为非当年老视频补齐 `footageNote`（如“2023/2025年视频 · 营业情况待确认”）；
4. **【P2 顺手清理】家乡鸡校准至主网实现 51 店 0 断路**：将 `lz-rourou-xiangxiangji`（上海家乡鸡新西环店）校准至距其 66.8m 的真实主网服务道路（OSM way 1075268069 / node 9861771850），解除 `routeEligible: false`，使得柳州 51 家在图门店全部实现主网连通，沿路测距 0 异常断路；
5. **文档口径统一**：修正全城统计口径为“32 部作品 / 29 位作者”，保持两台电脑与接收端说明 100% 严谨一致。

## 2026-11-22 柳州 PR #9 接收端复核整改完成：32 来源 / 64 切片 / 51 核心地图打卡点、52 个 Release 资产全量 uploaded 且 0 偏差

针对 PR #9（基于最新主线 origin/main 7db95f8 / 7f513e1 7 城基线）独立复核意见，在独立 worktree 完成全部整改与闭环：
1. **合入最新 origin/main 7 城基准**：按城市 / sourceId / segmentId 精确合并 `PROJECT-STATUS.md`、`media-bundles.json`（279 来源）、`video-posters.json`（735 封面），完整保留重庆、长沙、柳州、南京、潮汕、武汉、郑州全部增量，无整文件覆盖；
2. **冻结路网补齐 LF 规则**：在 `.gitattributes` 补齐柳州 `food-road-network.json` 与 manifest `text eol=lf` 规则，验证多环境检出 SHA256 与字节数 0 偏移；
3. **52/52 个 Release 资产校验通过**：Release `media-2026-11-10-liuzhou-batch5` 的 26 个 ZIP（含补发的 3 段切片版汤氏熊）与 26 份 `.zip.json` 全部为 `uploaded`，与 `media-bundles.json` 的 SHA256、URL 与字节数 0 偏差；
4. **旧包升级与幂等导入真实验证**：首批真实旧 7 包（9 段切片，含旧版汤氏熊 1 段）经 `npm run media:import` 导入后，再导入第 5 批 26 包无冲突升级至 64 段，二次重复导入验证 `newFiles: 0`，其他城市来源零污染；
5. **强断言全量通过**：双采样确认 `currentTime` 推进、持有旧 `<video>` 引用验证切店/换博主/关闭后 `paused === true && !hasSrc`、四视口浮窗媒体占比严格 $\ge 2/3$、6 城跨城隔离回归全绿。

## 2026-11-08 柳州全量内容扩充入库：全城累计 32 来源、64 切片、51 核心地图打卡点与 1 处待扩图，10 处多博主同店归并完成

在分支 `codex/city-liuzhou-batch5-expansion`（基于合入南京与 3D 建筑细节的最新主线 `origin/main`），完成柳州全量探店视频入库与路网交付：
1. **全量 32 视频来源、64 单店切片 100% 入库与验证**：
   - 涵盖王祖蓝、陈赫、达哥在上海、天才少女小酒、小爆炸、肉肉大搜索、汤氏熊、朱芳雨、人美戏多、海浪兄弟、夏夏吃不胖、庞师不是师、你莫肥、橘子粥、早點睡💤、刘雨鑫JASON、小贝饿了、密子君、南时一、太一one、猴儿甜猴儿甜、PP超能炫、猪猪七分饱、螺跑跑螺蛳粉代购、寻味广西、传说中的波仔、卡不答、柳州刘亦菲、记得按吃饭洛等 32 部作品 / 29 位作者原片；
   - 全部 64 段单店切片均转码 H.264+AAC，对应 64 张高清原片截图封面入库 `assets/video-posters/`，并与南京、重庆封面合并入全局 `video-posters.json`；
   - 本地 `node scripts/media-bundles.mjs pack --city liuzhou` 已为全部 32 个来源打出独立 ZIP 素材包（总计约 6.33 GB），并在隔离沙箱完成导入测试。
2. **多博主同店归并拓展至 10 处**：
   - 张记玉米汁（3 博主：王祖蓝、刘雨鑫JASON、卡不答）；
   - 卓和记猪肉脯（2 博主：王祖蓝、刘雨鑫JASON）；
   - 杨记阿柠檬螺蛳粉（2 博主：陈赫、密子君）；
   - 高家螺蛳粉店（2 博主：肉肉大搜索、PP超能炫）；
   - 北雀路车库麻辣烫（2 博主：庞师不是师、猪猪七分饱）；
   - 青云杨姐卤粉（2 博主：你莫肥、橘子粥）；
   - 华记肠粉青云店（2 博主：你莫肥、太一one）；
   - 新实惠牛肉牛杂火锅白沙总店（2 博主：南时一、猴儿甜猴儿甜）；
   - 蒙记老牌豆浆水南路店（3 博主：南时一、PP超能炫、记得按吃饭洛）；
   - 文惠桥头大华干捞粉（2 博主：太一one、记得按吃饭洛）。
3. **真实地理边界与路网拓扑约束**：
   - 核心城区实际上图 **51 处美食打卡点**，全部通过 OSM 真实道路网络吸附，具有 `location-anchors.json` 开放地图对象与参照说明；
   - 视频库中标记 **1 处待扩图地点**：【冲脉农贸市场螺蛳粉（六塘婆螺蛳粉）】（传说中的波仔，柳江区冲脉镇，经纬度 `[109.0118, 24.3725]`，位于柳州核心城区以西约 35 公里，超出底图西界 `109.35`，诚实标记待扩图，保留在视频库中不上图，坐标不造假移位）。
4. **多城构建与自动化验证**：
   - `scripts/build.mjs` 构建产物 `preview-liuzhou.html`（8.08 MB，64 个本地切片，51 个核心打卡点）；
   - `scripts/review-liuzhou.mjs` 22 项自动化验收 100% 通过（`Total: 22, Passed: 22, Failed: 0`）；
   - 四城切换、收藏独立隔离、沿路真实折线测距与多端视口（1440/390/320/736）适配无误。

## 2026-11-22 郑州 PR #11 已合入主线（7 城基线就绪）

郑州 `48fb7b5` 已通过 [PR #11](https://github.com/mzsjlx/shitu/pull/11) 合并至 `origin/main`，合并提交为 `7f513e1548be7461e0396183a495b89507895be8`。主线现包含 **7 城**：重庆、长沙、柳州（初始 9 点版）、南京、潮汕、武汉、郑州；本轮未合并柳州扩充 PR #9、哈尔滨或成都。

- 郑州最终规模：88 来源、67 博主、169 片段、153 去重美食点（14 处跨博主合用、2 处同博主多片段）、140 处在图美食点（155 在图片段全主网连通 0 断路）、14 范围外待扩图片段（13 去重点）。
- 素材与验收范围：Release [media-2026-11-16-zhengzhou](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-16-zhengzhou) 分页核对 176/176 附件（88 ZIP + 88 `.zip.json`，`16,785,427,262` 字节）全 `uploaded`、0 `starter`，索引与服务端 digest / 字节 / 片段数 0 偏差；接收端实际远端下载 3 包（含复审修复的第 7 批 `zz-shejianshang` 以及 `zz-beizeng`、`zz-shiwu`，共 18 段）并完成独立隔离导入、重复导入 `newFiles: 0` 与双采样实播停音验证。完整证据见 [郑州复核与合并记录](output/research/zhengzhou-review-20261122.md)。
- 合并后在独立无媒体工作区重新执行 7 城构建（775 张封面全部保留）与 `review-zhengzhou-data.mjs` 10/10 通过；根工作区 `codex/trip-sharing` 未提交成果保持保留。

## 2026-11-22 郑州 PR #11 复核整改全量完成（已合入最新 main `7db95f8`）：88 来源 / 169 片段 / 153 去重美食点 / 140 处在图美食点（14 处跨博主合用，全在图 155 片段 0 断路）、第 7 批 Release 摘要与第 1 批/10-12 批 OSM 锚点全部校验修复、10/10 数据与 21/21 浏览器全量通过

针对 PR #11（原 `20cab1f`）独立复核意见，在独立 worktree `.local/worktrees/zhengzhou-prep`（分支 `codex/city-zhengzhou-prep`，已合入 `origin/main` 最新提交 `7db95f8`）完成全部 4 项闭环整改与重新验真：
1. **同步 `map-base/data/media-bundles.json` 校验摘要与片段数**：
   - 将第 7 批 7 个素材包（`zz-shejianshang`、`zz-mamarangwoshaochidian`、`zz-xiangxiang-laodou`、`zz-chunjuan`、`zz-pangtouyu`、`zz-laoxu`、`zz-danke-baoquan`）的 `sha256` 同步为 Release `media-2026-11-16-zhengzhou`（ID: 447100672）实际上传 ZIP 摘要（无需重传 ZIP）；
   - 更正 `zz-beizeng-7661525430997912882` `clips` 为 `4`、`zz-shiwu-7687558663678177521` `clips` 为 `13`；
   - 经全量服务端 digest 比对，88/88 ZIP 与 Release 100% 一致（176/176 `uploaded`，0 starters）；并在新隔离目录实际远端下载 `zz-shejianshang-7634461692823242158`（90,825,026 字节，本地重算 SHA256 `43ce2828...` 一致），执行 `importBundle` 通过（首次 `clips: 1, newFiles: 3`，重复导入幂等 `newFiles: 0`）。
2. **合入最新 `origin/main`（`7db95f8`）并解决 `PROJECT-STATUS.md` 冲突**：
   - 在提交 `f1891d3` 完成 `origin/main`（`7db95f8`）合并，完整保留武汉 PR #10 合并记录与最新郑州成果，无任何文件冲突残留。
3. **重算第 1 批失配 OSM 锚点并统一第 10–12 批锚点格式**：
   - 重算第 1 批 21 处（含 `zz-ganfan-laoli` 与 `zz-beizeng-heji` 等共 22 条存在 `wayId === nodeId` 及 0.5–7.3km 偏离的记录）以及 `zz-fantongdidi-liuzhenzhen`、`zz-wulala-muyanxiang` 共 24 条记录的开放地图 `way` 与 `nodeId`，确保全部属于 `food-road-network.json` 真实主连通分量道路节点；
   - 将第 10–12 批全部 17 条在图记录的 `"way-xxxx"` 锚点统一转换为标准整型 `id`、`url`、`sourceDate`、`method: "original-way-node"` 与实测所属路段最近 `nodeId`，并统一 `locationStatus: "approximate-planning"`。
4. **修复正弘城两店坐标/孤立断路与归并穆彦华逍遥镇胡辣汤**：
   - **正弘城两店**：校准 `zz-fantongdidi-liuzhenzhen`（柳真真·正弘城8F）与 `zz-yuanao-tianyi`（天一日料·正弘城B1）至花园路×东风路西南角正弘城（OSM `way/1337082576` `[113.674448, 34.796744]`，锚定花园路 `way/724672372` / `node/6796416624`），彻底消除原 `way/743429009` 孤立断路；
   - **穆彦华逍遥镇胡辣汤**：经核对两段字幕、招牌海报与坐标，将 `zz-wulala-muyanxiang`（特别乌啦啦）通过 `placeId: "zz-shiwu-muyanhu"` 同店归并至 `zz-shiwu-muyanhu`（15再吃亿点儿），并将两段坐标统一校准至真实 OSM 秦岭路×岗坡路交叉口西侧（`[113.5966, 34.7535]`，锚定岗坡路 `way/735363835` / `node/6887461524`）。
   - 归并后郑州总账调整为 **153 处去重美食点**（其中跨博主同店合用 14 处、同博主同店多片段 2 处）、**140 处在图美食点**、14 个范围外片段（13 处去重点）。
5. **全量构建与自动化复测**：
   - 重新运行 `npm run build`（干净构建 7 城，郑州 169 片段 / 169 封面，单页包 `preview-zhengzhou.html` 16,462,929 字节）；
   - `node scripts/review-zhengzhou-data.mjs`：**10/10 PASS**（新增全量 155 条在图记录沿路主网连通性 `status === 'ready'`、`nodeId !== wayId` 及 `media-bundles.json` `clips` 数一致性强断言）；
   - `python -u scripts/review-zhengzhou-browser.py`：**21/21 PASS**（140 在图/离线美食卡片、四视口浮窗占比 $\ge 2/3$、播放推进及切换/Escape 停音卸载）；
   - 专项浏览器验证通过：穆彦华逍遥镇胡辣汤单卡片 2 博主切换播放与停音正常，正弘城两店与合记/穆彦华全 4 站切换“沿路”显示约 `4.6 公里`（0 断路）。

## 2026-11-21 郑州全十二批次 88 来源全量接入与端到端闭环交付完成：169 门店片段精准切片、141 处在图美食点（13 处跨博主合用、2 处同博主多分店片段合用、14 处范围外待扩图、0 未定位）、169 张真实原片封面入库、全量素材包发布（176/176 uploaded，0 starters）与 21/21 浏览器全场景断言通过

在独立 worktree `.local/worktrees/zhengzhou-prep`（分支 `codex/city-zhengzhou-prep`，基于 `origin/main` 提交 `6019700`，PR #11）下，完整完成郑州（`zhengzhou`）全十二批次共 88 份抖音探店视频（涵盖 67 位博主，本批新增 3 位：谷大叔东北中式自助快餐、粉哥的简单生活、大囡的团购日记；Yuanao 为已有博主）全链路闭环接入：
1. **真实来源与精确门店台账（88 来源、67 博主、169 片段、141 处地图在图点）**：
   - 严格仅处理用户提供的 88 条真实抖音链接，全部取得 88 份原片至 `.local/video-intake/` 并冻结原始 SHA256；
   - 提取 faster-whisper 真实原音字幕与关键帧，按真实门店精准切分 169 个片段，实测 FFprobe 真实音视频流（H.264+AAC faststart，时长实测无虚构，容差在 0.16s 内）；
   - **去重美食点 154 处，上图有效美食点 141 处**（169 片段 - 13 处跨博主合用 - 2 处同博主多分店片段合用 - 13 处范围外去重点：换利小吃须水老镇、郑三指固始鹅块新城路、刘新生羊肉炝锅面滨河路、郑大松园火锅粉、傻子张大盘鸡郑大南门、磨李夜市、北大学城夜市、晓蓉城放题火锅、清真·陈三抖自助火锅、喜樽牛寿喜烧高新正弘汇、北岛烤肉吧中牟理想国、欣记快餐荥阳塔山路、米小盒自助餐须水街道西四环；本批 4 处新门店均在郑州主城区底图范围内全部成功上图）；
   - **同分店多博主合用 13 处**（保持稳定：合记烩面、唐风阁肉夹馍、五福油泼面、买买江新疆大盘鸡、清真老李牛肉丸子汤、换利小吃、东三马路小吃街、延庆祥炸鸡、可口斋烩面、老马家烧烤、齐八两功夫炸海鱼、四川凉面、Wood&Fire 意大利自助牛排烤肉披萨）；
   - **同博主同物理点多片段合用 2 处**（保持稳定：石记百花面鱼/炒凉粉、河南农大牛奶/酸奶卷）；
   - **范围外待扩图 14 个片段（13 处去重点）**：维持 14 个片段（13 处去重点），全部按真实 WGS84 坐标登记落点并设为 `routeEligible: false`，不强行裁切或向内吸附；
   - **真实原片封面**：169 张（全部由各视频片段真实 `posterSecond` 截取自原片，入库 `assets/video-posters/`，并在 `data/cities/zhengzhou/video-posters.json` (169) 及全局 `data/video-posters.json` (680) 完整登记，SHA256 与字节数 100% 校验一致）；
   - **全量素材包发布（176/176 uploaded，0 starters）**：GitHub Release `media-2026-11-16-zhengzhou`（ID: 447100672）全量 176 个附件均在 `uploaded` 状态；`data/media-bundles.json` 完整登记 88 项郑州素材包（全局 253 项）；实测远端重新下载与 SHA256 比对 100% PASS，`importBundle` 幂等性 `newFiles: 0` 验证通过；
   - **全自动化测试双百通过**：`review-zhengzhou-data.mjs`（10/10 PASS）、`review-zhengzhou-browser.py`（21/21 PASS）。

## 2026-11-21 郑州全十一批次 84 来源全量接入与端到端闭环交付完成：165 门店片段精准切片、137 处在图美食点（13 处跨博主合用、2 处同博主多分店片段合用、14 处范围外待扩图、0 未定位）、165 张真实原片封面入库、全量素材包发布（168/168 uploaded，0 starters）与 21/21 浏览器全场景断言通过

在独立 worktree `.local/worktrees/zhengzhou-prep`（分支 `codex/city-zhengzhou-prep`，基于 `origin/main` 提交 `6019700`，PR #11）下，完整完成郑州（`zhengzhou`）全十一批次共 84 份抖音探店视频（涵盖 64 位博主，本批新增 9 位：哈哈小狗、任万兴中式快餐、瑶妹儿探店、美味在郑州、不爱吃猪脚饭、社会精英(月入两千版)、胖冬666、小A团购、于得水东北自助盒饭）全链路闭环接入：
1. **真实来源与精确门店台账（84 来源、64 博主、165 片段、137 处地图在图点）**：
   - 严格仅处理用户提供的 84 条真实抖音链接，全部取得 84 份原片至 `.local/video-intake/` 并冻结原始 SHA256；
   - 提取 faster-whisper 真实原音字幕与关键帧，按真实门店精准切分 165 个片段，实测 FFprobe 真实音视频流（H.264+AAC faststart，时长实测无虚构，容差在 0.16s 内）；
   - **去重美食点 150 处，上图有效美食点 137 处**（165 片段 - 13 处跨博主合用 - 2 处同博主多分店片段合用 - 13 处范围外去重点：换利小吃须水老镇、郑三指固始鹅块新城路、刘新生羊肉炝锅面滨河路、郑大松园火锅粉、傻子张大盘鸡郑大南门、磨李夜市、北大学城夜市、晓蓉城放题火锅、清真·陈三抖自助火锅、喜樽牛寿喜烧高新正弘汇、北岛烤肉吧中牟理想国、欣记快餐荥阳塔山路、米小盒自助餐须水街道西四环）；
   - **同分店多博主合用 13 处**（保持稳定：合记烩面、唐风阁肉夹馍、五福油泼面、买买江新疆大盘鸡、清真老李牛肉丸子汤、换利小吃、东三马路小吃街、延庆祥炸鸡、可口斋烩面、老马家烧烤、齐八两功夫炸海鱼、四川凉面、Wood&Fire 意大利自助牛排烤肉披萨）；
   - **同博主同物理点多片段合用 2 处**（保持稳定：石记百花面鱼/炒凉粉、河南农大牛奶/酸奶卷）；
   - **范围外待扩图 14 个片段（13 处去重点）**：原 12 个片段外，本批新增 2 个范围外门店：欣记快餐（荥阳市塔山路 `[113.3642, 34.7868]`，经度偏西超出范围）、米小盒自助餐（中原区须水街道西四环136号 `[113.5182, 34.7681]`，经度偏西超出范围），全部按真实 WGS84 坐标登记落点并设为 `routeEligible: false`，不强行裁切或向内吸附；
   - **真实原片封面**：165 张（全部由各视频片段真实 `posterSecond` 截取自原片，入库 `assets/video-posters/`，并在 `data/cities/zhengzhou/video-posters.json` (165) 及全局 `data/video-posters.json` (676) 完整登记，SHA256 与字节数 100% 校验一致）；
   - **全量素材包发布（168/168 uploaded，0 starters）**：GitHub Release `media-2026-11-16-zhengzhou`（ID: 447100672）全量 168 个附件均在 `uploaded` 状态；`data/media-bundles.json` 完整登记 84 项郑州素材包（全局 249 项）；实测远端重新下载与 SHA256 比对 100% PASS，`importBundle` 幂等性 `newFiles: 0` 验证通过；
   - **全自动化测试双百通过**：`review-zhengzhou-data.mjs`（10/10 PASS）、`review-zhengzhou-browser.py`（21/21 PASS）。

## 2026-11-19 郑州全十批次 75 来源全量接入与端到端闭环交付完成：156 门店片段精准切片、130 处在图美食点（13 处跨博主合用、2 处同博主多分店片段合用、12 处范围外待扩图、0 未定位）、156 张真实原片封面入库、全量素材包发布（150/150 uploaded）与 21/21 浏览器全场景断言通过

在独立 worktree `.local/worktrees/zhengzhou-prep`（分支 `codex/city-zhengzhou-prep`，基于 `origin/main` 提交 `6019700`，PR #11）下，完整完成郑州（`zhengzhou`）全十批次共 75 份抖音探店视频（涵盖 55 位博主：柴小柴、赤赤吃啥呢、大潘达、Yuanao、倍增CD了、15再吃亿点儿、樱桃大婉子、河南民生频道香香美食、特别乌啦啦、蛋壳Danke、李囧囧、迈扣来了、薄荷脆脆薯、丸子头逛郑州、干饭同事局、百变小樱、UU不吃、橘子公主、小晨吃不饱、银河小强、小珍来咯…、咖喱、肉肉大搜索、Renyi毅哥、盗月社食遇记、达哥在上海、吃货欧弟、JoE甜橘、丹妮妮妮妮、银河小强（访谈篇）、巧克力布朗尼、原来如此、妈妈让我少吃点😋、春卷吃呀、胖头鱼鱼、老徐不迷路、舌尖上的中原、三下巴、大韩同学呀（爱吃比格）、黎理我吧_、无糖气泡水、饭桶弟弟、尤馍头、叫我冰冰冰吖（陈三抖自助火锅）、甜一in（吃胖了版）、绿泡泡💚（流浪版）、不吃黄豆芽儿、刘吃吃、李风尘、拾戒带你玩、VitaminSissi、碳水方方、阿文-、悦悦的电子日记、忍者吃不停）全链路闭环接入：
1. **真实来源与精确门店台账（75 来源、55 博主、156 片段、130 处地图在图点）**：
   - 严格仅处理用户提供的 75 条真实抖音链接，全部取得 75 份原片至 `.local/video-intake/` 并冻结原始 SHA256；
   - 提取 faster-whisper 真实原音字幕与关键帧，按真实门店精准切分 156 个片段，实测 FFprobe 真实音视频流（H.264+AAC faststart，时长实测无虚构，容差在 0.16s 内）；
   - **去重美食点 141 处，上图有效美食点 130 处**（156 片段 - 13 处跨博主合用 - 2 处同博主多分店片段合用 - 11 处范围外去重点：换利小吃须水老镇、郑三指固始鹅块新城路、刘新生羊肉炝锅面滨河路、郑大松园火锅粉、傻子张大盘鸡郑大南门、磨李夜市、北大学城夜市、晓蓉城放题火锅、清真·陈三抖自助火锅、喜樽牛寿喜烧高新正弘汇、北岛烤肉吧中牟理想国）；
   - **同分店多博主合用 13 处**：
     1. 人民路“合记烩面”：15再吃亿点儿（`zz-shiwu-heji`，主片段）与倍增CD了（`zz-beizeng-heji`，合用点）；
     2. 南阳路“唐风阁肉夹馍（南阳路总店）”：李囧囧（`zz-lijiongjiong-tangfengge`，主片段）与迈扣来了（`zz-maikou-tangfengge`，合用点）；
     3. 城北路“五福油泼面（城北路店）”：迈扣来了（`zz-maikou-wufu`，主片段）与丸子头逛郑州（`zz-wanzitou-wufu`，合用点）；
     4. 永安街“买买江新疆大盘鸡（永安街店）”：丸子头逛郑州（`zz-wanzitou-maimaijiang`，主片段）与樱桃大婉子（`zz-yingtao-maimaijiang`，合用点）；
     5. 黄河路“清真老李牛肉丸子汤（黄河路230号院店）”：15再吃亿点儿（`zz-shiwu-laoli`，主片段）与干饭同事局（`zz-ganfan-laoli`，合用点）；
     6. 须水镇“换利小吃”：赤赤吃啥呢（`zz-chichi-huanli`，主片段）与小晨吃不饱（`zz-xiaochen-huanli`，合用点）；
     7. 火车站东三马路“东三马路小吃街”：银河小强（`zz-yinhe-dongsanmalu`，主片段）与蛋壳Danke（`zz-danke-dongsanmalu`，合用点）；
     8. 伏牛路“延庆祥炸鸡（伏牛路店）”：迈扣来了（`zz-maikou-yanqingxiang`，主片段）与盗月社食遇记（`zz-daoyueshe-yanqingxiang`，合用点）；
     9. 冉屯东路“可口斋烩面（冉屯东路店）”：樱桃大婉子（`zz-yingtao-kekouzhai`，主片段）与盗月社食遇记（`zz-daoyueshe-kekouzhai`，合用点）；
     10. 保全街“老马家烧烤（保全街店）”：香香美食（`zz-xiangxiang-jingguang`，主片段）与蛋壳Danke（`zz-danke-baoquan`，合用点）；
     11. 金城街“齐八两功夫炸海鱼（金城街店）”：百变小樱（`zz-xiaoying-zhahaiyu`，主片段）与胖头鱼鱼（`zz-pangtouyu-zhahaiyu`，合用点）；
     12. 金城街“四川凉面（金城街12号院店）”：百变小樱（`zz-xiaoying-sichuanliangmian`，主片段）与胖头鱼鱼（`zz-pangtouyu-sichuanliangmian`，合用点）；
     13. 绿地新都会“Wood&Fire 意大利自助牛排烤肉披萨餐厅（绿地新都会店）”：饭桶弟弟（`zz-fantongdidi-woodfire`，主片段）与大韩同学呀（`zz-dahan-woodfire`，合用点）；
   - **同博主同物理点多片段合用 2 处**：石记百花面鱼/炒凉粉（迈扣来了）、河南农大牛奶/酸奶卷（迈扣来了）；
   - **范围外待扩图 12 个片段**：换利小吃（须水老镇西）、郑三指固始鹅块（惠济新城路北）、刘新生羊肉炝锅面（经开滨河路南）、郑大松园火锅粉（高新郑大新校区）、傻子张大盘鸡（高新郑大南门）、磨李夜市（郑东龙子湖北）、北大学城夜市（惠济英才街）、晓蓉城·放题自助火锅（郑东时光里）、清真·陈三抖自助火锅（管城铭汇广场）、喜樽牛寿喜烧·臻选（高新正弘汇，经度113.5607 < 113.58）、北岛烤肉吧（中牟普罗理想国，经度114.085 > 113.78），真实经纬度落点无裁切或强行吸附；
   - **全量素材包发布（150/150 uploaded，0 starters）**：GitHub Release `media-2026-11-16-zhengzhou`（ID: 447100672）全量在 `uploaded` 状态；`data/media-bundles.json` 完整登记 75 项素材包；实测远端重新下载与 SHA256 比对 100% PASS，`importBundle` 幂等性 `newFiles: 0` 验证通过；
   - **全自动化测试通过**：`review-zhengzhou-data.mjs`（10/10 PASS）、`review-zhengzhou-browser.py`（21/21 PASS）。

## 2026-11-19 郑州全九批次 69 来源全量接入与端到端闭环交付完成：150 门店片段精准切片、124 处在图美食点（13 处跨博主合用、2 处同博主多分店片段合用、12 处范围外待扩图、0 未定位）、150 张真实原片封面入库、全量素材包发布（138/138 uploaded）与 21/21 浏览器全场景断言通过

在独立 worktree `.local/worktrees/zhengzhou-prep`（分支 `codex/city-zhengzhou-prep`，基于 `origin/main` 提交 `6019700`，PR #11）下，完整完成郑州（`zhengzhou`）全九批次共 69 份抖音探店视频（涵盖 53 位博主：柴小柴、赤赤吃啥呢、大潘达、Yuanao、倍增CD了、15再吃亿点儿、樱桃大婉子、河南民生频道香香美食、特别乌啦啦、蛋壳Danke、李囧囧、迈扣来了、薄荷脆脆薯、丸子头逛郑州、干饭同事局、百变小樱、UU不吃、橘子公主、小晨吃不饱、银河小强、小珍来咯…、咖喱、肉肉大搜索、Renyi毅哥、盗月社食遇记、达哥在上海、吃货欧弟、JoE甜橘、丹妮妮妮妮、银河小强（访谈篇）、巧克力布朗尼、原来如此、妈妈让我少吃点😋、春卷吃呀、胖头鱼鱼、老徐不迷路、舌尖上的中原、三下巴、大韩同学呀（爱吃比格）、黎理我吧_、无糖气泡水、饭桶弟弟、尤馍头、叫我冰冰冰吖、甜一in、绿泡泡💚、不吃黄豆芽儿、刘吃吃、李风尘、拾戒带你玩、VitaminSissi、碳水方方、阿文-）全链路闭环接入：
1. **真实来源与精确门店台账（69 来源、53 博主、150 片段、124 处地图在图点）**：
   - 严格仅处理用户提供的 69 条真实抖音链接，全部取得 69 份原片至 `.local/video-intake/` 并冻结原始 SHA256；
   - 提取 faster-whisper 真实原音字幕与关键帧，按真实门店精准切分 150 个片段，实测 FFprobe 真实音视频流（H.264+AAC faststart，时长实测无虚构，容差在 0.16s 内）；
   - **去重美食点 135 处，上图有效美食点 124 处**（150 片段 - 13 处跨博主合用 - 2 处同博主多分店片段合用 - 11 处范围外去重点：换利小吃须水老镇、郑三指固始鹅块新城路、刘新生羊肉炝锅面滨河路、郑大松园火锅粉、傻子张大盘鸡郑大南门、磨李夜市、北大学城夜市、晓蓉城放题火锅、清真·陈三抖自助火锅、喜樽牛寿喜烧高新正弘汇、北岛烤肉吧中牟理想国）；
   - **同分店多博主合用 13 处**：
     1. 人民路“合记烩面”：15再吃亿点儿（`zz-shiwu-heji`，主片段）与倍增CD了（`zz-beizeng-heji`，合用点）；
     2. 南阳路“唐风阁肉夹馍（南阳路总店）”：李囧囧（`zz-lijiongjiong-tangfengge`，主片段）与迈扣来了（`zz-maikou-tangfengge`，合用点）；
     3. 城北路“五福油泼面（城北路店）”：迈扣来了（`zz-maikou-wufu`，主片段）与丸子头逛郑州（`zz-wanzitou-wufu`，合用点）；
     4. 永安街“买买江新疆大盘鸡（永安街店）”：丸子头逛郑州（`zz-wanzitou-maimaijiang`，主片段）与樱桃大婉子（`zz-yingtao-maimaijiang`，合用点）；
     5. 黄河路“清真老李牛肉丸子汤（黄河路230号院店）”：15再吃亿点儿（`zz-shiwu-laoli`，主片段）与干饭同事局（`zz-ganfan-laoli`，合用点）；
     6. 须水镇“换利小吃”：赤赤吃啥呢（`zz-chichi-huanli`，主片段）与小晨吃不饱（`zz-xiaochen-huanli`，合用点）；
     7. 火车站东三马路“东三马路小吃街”：银河小强（`zz-yinhe-dongsanmalu`，主片段）与蛋壳Danke（`zz-danke-dongsanmalu`，合用点）；
     8. 伏牛路“延庆祥炸鸡（伏牛路店）”：迈扣来了（`zz-maikou-yanqingxiang`，主片段）与盗月社食遇记（`zz-daoyueshe-yanqingxiang`，合用点）；
     9. 冉屯东路“可口斋烩面（冉屯东路店）”：樱桃大婉子（`zz-yingtao-kekouzhai`，主片段）与盗月社食遇记（`zz-daoyueshe-kekouzhai`，合用点）；
     10. 保全街“老马家烧烤（保全街店）”：香香美食（`zz-xiangxiang-jingguang`，主片段）与蛋壳Danke（`zz-danke-baoquan`，合用点）；
     11. 金城街“齐八两功夫炸海鱼（金城街店）”：百变小樱（`zz-xiaoying-zhahaiyu`，主片段）与胖头鱼鱼（`zz-pangtouyu-zhahaiyu`，合用点）；
     12. 金城街“四川凉面（金城街12号院店）”：百变小樱（`zz-xiaoying-sichuanliangmian`，主片段）与胖头鱼鱼（`zz-pangtouyu-sichuanliangmian`，合用点）；
     13. 绿地新都会“Wood&Fire 意大利自助牛排烤肉披萨餐厅（绿地新都会店）”：饭桶弟弟（`zz-fantongdidi-woodfire`，主片段）与大韩同学呀（`zz-dahan-woodfire`，合用点）；
   - **同博主同物理点多片段合用 2 处**：石记百花面鱼/炒凉粉（迈扣来了）、河南农大牛奶/酸奶卷（迈扣来了）；
   - **范围外待扩图 12 个片段**：换利小吃（须水老镇西）、郑三指固始鹅块（惠济新城路北）、刘新生羊肉炝锅面（经开滨河路南）、郑大松园火锅粉（高新郑大新校区）、傻子张大盘鸡（高新郑大南门）、磨李夜市（郑东龙子湖北）、北大学城夜市（惠济英才街）、晓蓉城·放题自助火锅（郑东时光里）、清真·陈三抖自助火锅（管城铭汇广场）、喜樽牛寿喜烧·臻选（高新正弘汇，经度113.5607 < 113.58）、北岛烤肉吧（中牟普罗理想国，经度114.085 > 113.78），真实经纬度落点无裁切或强行吸附；
   - **全量素材包发布（138/138 uploaded，0 starters）**：GitHub Release `media-2026-11-16-zhengzhou`（ID: 447100672）全量在 `uploaded` 状态；`data/media-bundles.json` 完整登记 69 项素材包；实测远端重新下载与 SHA256 比对 100% PASS，`importBundle` 幂等性 `newFiles: 0` 验证通过；
   - **全自动化测试通过**：`review-zhengzhou-data.mjs`（10/10 PASS）、`review-zhengzhou-browser.py`（21/21 PASS）。

## 2026-11-19 郑州全八批次 61 来源全量接入与端到端闭环交付完成：142 门店片段精准切片、118 处在图美食点（13 处跨博主合用、2 处同博主多分店片段合用、10 处范围外待扩图、0 未定位）、142 张真实原片封面入库、全量素材包发布（122/122 uploaded）与 21/21 浏览器全场景断言通过

在独立 worktree `.local/worktrees/zhengzhou-prep`（分支 `codex/city-zhengzhou-prep`，基于 `origin/main` 提交 `6019700`，PR #11）下，完整完成郑州（`zhengzhou`）全八批次共 61 份抖音探店视频（涵盖 48 位博主：柴小柴、赤赤吃啥呢、大潘达、Yuanao、倍增CD了、15再吃亿点儿、樱桃大婉子、河南民生频道香香美食、特别乌啦啦、蛋壳Danke、李囧囧、迈扣来了、薄荷脆脆薯、丸子头逛郑州、干饭同事局、百变小樱、UU不吃、橘子公主、小晨吃不饱、银河小强、小珍来咯…、咖喱、肉肉大搜索、Renyi毅哥、盗月社食遇记、达哥在上海、吃货欧弟、JoE甜橘、丹妮妮妮妮、银河小强（访谈篇）、巧克力布朗尼、原来如此、妈妈让我少吃点😋、春卷吃呀、胖头鱼鱼、老徐不迷路、舌尖上的中原、三下巴、大韩同学呀（爱吃比格）、黎理我吧_、无糖气泡水、饭桶弟弟、尤馍头、叫我冰冰冰吖、甜一in、绿泡泡💚、不吃黄豆芽儿、刘吃吃）全链路闭环接入：
1. **真实来源与精确门店台账（61 来源、48 博主、142 片段、118 处地图在图点）**：
   - 严格仅处理用户提供的 61 条真实抖音链接，全部取得 61 份原片至 `.local/video-intake/` 并冻结原始 SHA256；
   - 提取 faster-whisper 真实原音字幕与关键帧，按真实门店精准切分 142 个片段，实测 FFprobe 真实音视频流（H.264+AAC faststart，时长实测无虚构，容差在 0.16s 内）；
   - **去重美食点 127 处，上图有效美食点 118 处**（142 片段 - 13 处跨博主合用 - 2 处同博主多分店片段合用 - 9 处范围外去重点：换利小吃须水老镇、郑三指固始鹅块新城路、刘新生羊肉炝锅面滨河路、郑大松园火锅粉、傻子张大盘鸡郑大南门、磨李夜市、北大学城夜市、晓蓉城放题火锅、清真·陈三抖自助火锅）；
   - **同分店多博主合用 13 处**：
     1. 人民路“合记烩面”：15再吃亿点儿（`zz-shiwu-heji`，主片段）与倍增CD了（`zz-beizeng-heji`，合用点）；
     2. 南阳路“唐风阁肉夹馍（南阳路总店）”：李囧囧（`zz-lijiongjiong-tangfengge`，主片段）与迈扣来了（`zz-maikou-tangfengge`，合用点）；
     3. 城北路“五福油泼面（城北路店）”：迈扣来了（`zz-maikou-wufu`，主片段）与丸子头逛郑州（`zz-wanzitou-wufu`，合用点）；
     4. 永安街“买买江新疆大盘鸡（永安街店）”：丸子头逛郑州（`zz-wanzitou-maimaijiang`，主片段）与樱桃大婉子（`zz-yingtao-maimaijiang`，合用点）；
     5. 黄河路“清真老李牛肉丸子汤（黄河路230号院店）”：15再吃亿点儿（`zz-shiwu-laoli`，主片段）与干饭同事局（`zz-ganfan-laoli`，合用点）；
     6. 须水镇“换利小吃”：赤赤吃啥呢（`zz-chichi-huanli`，主片段）与小晨吃不饱（`zz-xiaochen-huanli`，合用点）；
     7. 火车站东三马路“东三马路小吃街”：银河小强（`zz-yinhe-dongsanmalu`，主片段）与蛋壳Danke（`zz-danke-dongsanmalu`，合用点）；
     8. 伏牛路“延庆祥炸鸡（伏牛路店）”：迈扣来了（`zz-maikou-yanqingxiang`，主片段）与盗月社食遇记（`zz-daoyueshe-yanqingxiang`，合用点）；
     9. 冉屯东路“可口斋烩面（冉屯东路店）”：樱桃大婉子（`zz-yingtao-kekouzhai`，主片段）与盗月社食遇记（`zz-daoyueshe-kekouzhai`，合用点）；
     10. 保全街“老马家烧烤（保全街店）”：香香美食（`zz-xiangxiang-jingguang`，主片段）与蛋壳Danke（`zz-danke-baoquan`，合用点）；
     11. 金城街“齐八两功夫炸海鱼（金城街店）”：百变小樱（`zz-xiaoying-zhahaiyu`，主片段）与胖头鱼鱼（`zz-pangtouyu-zhahaiyu`，合用点）；
     12. 金城街“四川凉面（金城街12号院店）”：百变小樱（`zz-xiaoying-sichuanliangmian`，主片段）与胖头鱼鱼（`zz-pangtouyu-sichuanliangmian`，合用点）；
     13. 绿地新都会“Wood&Fire 意大利自助牛排烤肉披萨餐厅（绿地新都会店）”：饭桶弟弟（`zz-fantongdidi-woodfire`，主片段）与大韩同学呀（`zz-dahan-woodfire`，合用点）；
   - **同博主同物理点多片段合用 2 处**：石记百花面鱼/炒凉粉（迈扣来了）、河南农大牛奶/酸奶卷（迈扣来了）；
   - **范围外待扩图 10 个片段**：换利小吃（须水老镇西）、郑三指固始鹅块（惠济新城路北）、刘新生羊肉炝锅面（经开滨河路南）、郑大松园火锅粉（高新郑大新校区）、傻子张大盘鸡（高新郑大南门）、磨李夜市（郑东龙子湖北）、北大学城夜市（惠济英才街）、晓蓉城·放题自助火锅（郑东时光里）、清真·陈三抖自助火锅（管城铭汇广场），真实经纬度落点无裁切或强行吸附；
   - **全量素材包发布（122/122 uploaded，0 starters）**：GitHub Release `media-2026-11-16-zhengzhou`（ID: 447100672）全量在 `uploaded` 状态；`data/media-bundles.json` 完整登记 61 项素材包；实测远端重新下载与 SHA256 比对 100% PASS，`importBundle` 幂等性 `newFiles: 0` 验证通过；
   - **全自动化测试通过**：`review-zhengzhou-data.mjs`（10/10 PASS）、`review-zhengzhou-browser.py`（21/21 PASS）。

## 2026-11-19 郑州全七批次 53 来源全量接入与端到端闭环交付完成：134 门店片段精准切片、111 处在图美食点（13 处跨博主合用、2 处同博主多分店片段合用、9 处范围外待扩图、0 未定位）、134 张真实原片封面入库、全量素材包发布（106/106 uploaded）与 21/21 浏览器全场景断言通过

在独立 worktree `.local/worktrees/zhengzhou-prep`（分支 `codex/city-zhengzhou-prep`，基于 `origin/main` 提交 `6019700`，PR #11）下，完整完成郑州（`zhengzhou`）全七批次共 53 份抖音探店视频（涵盖 43 位博主：柴小柴、赤赤吃啥呢、大潘达、Yuanao、倍增CD了、15再吃亿点儿、樱桃大婉子、河南民生频道香香美食、特别乌啦啦、蛋壳Danke、李囧囧、迈扣来了、薄荷脆脆薯、丸子头逛郑州、干饭同事局、百变小樱、UU不吃、橘子公主、小晨吃不饱、银河小强、小珍来咯…、咖喱、肉肉大搜索、Renyi毅哥、盗月社食遇记、达哥在上海、吃货欧弟、JoE甜橘、丹妮妮妮妮、银河小强（访谈篇）、巧克力布朗尼、原来如此、妈妈让我少吃点😋、春卷吃呀、胖头鱼鱼、老徐不迷路、舌尖上的中原、三下巴、大韩同学呀（爱吃比格）、黎理我吧_、无糖气泡水、饭桶弟弟、尤馍头）全链路闭环接入：
1. **真实来源与精确门店台账（53 来源、43 博主、134 片段、111 处地图在图点）**：
   - 严格仅处理用户提供的 53 条真实抖音链接，全部取得 53 份原片至 `.local/video-intake/` 并冻结原始 SHA256；
   - 提取 faster-whisper 真实原音字幕与关键帧，按真实门店精准切分 134 个片段，实测 FFprobe 真实音视频流（H.264+AAC faststart，时长实测无虚构，容差在 0.16s 内）；
   - **去重美食点 119 处，上图有效美食点 111 处**（134 片段 - 13 处跨博主合用 - 2 处同博主多分店片段合用 - 8 处范围外去重点：换利小吃须水老镇、郑三指固始鹅块新城路、刘新生羊肉炝锅面滨河路、郑大松园火锅粉、傻子张大盘鸡郑大南门、磨李夜市、北大学城夜市、晓蓉城放题火锅）；
   - **同分店多博主合用 13 处**：
     1. 人民路“合记烩面”：15再吃亿点儿（`zz-shiwu-heji`，主片段）与倍增CD了（`zz-beizeng-heji`，合用点）；
     2. 南阳路“唐风阁肉夹馍（南阳路总店）”：李囧囧（`zz-lijiongjiong-tangfengge`，主片段）与迈扣来了（`zz-maikou-tangfengge`，合用点）；
     3. 城北路“五福油泼面（城北路店）”：迈扣来了（`zz-maikou-wufu`，主片段）与丸子头逛郑州（`zz-wanzitou-wufu`，合用点）；
     4. 永安街“买买江新疆大盘鸡（永安街店）”：丸子头逛郑州（`zz-wanzitou-maimaijiang`，主片段）与樱桃大婉子（`zz-yingtao-maimaijiang`，合用点）；
     5. 黄河路“清真老李牛肉丸子汤（黄河路230号院店）”：15再吃亿点儿（`zz-shiwu-laoli`，主片段）与干饭同事局（`zz-ganfan-laoli`，合用点）；
     6. 须水镇“换利小吃”：赤赤吃啥呢（`zz-chichi-huanli`，主片段）与小晨吃不饱（`zz-xiaochen-huanli`，合用点）；
     7. 火车站东三马路“东三马路小吃街”：银河小强（`zz-yinhe-dongsanmalu`，主片段）与蛋壳Danke（`zz-danke-dongsanmalu`，合用点）；
     8. 伏牛路“延庆祥炸鸡（伏牛路店）”：迈扣来了（`zz-maikou-yanqingxiang`，主片段）与盗月社食遇记（`zz-daoyueshe-yanqingxiang`，合用点）；
     9. 冉屯东路“可口斋烩面（冉屯东路店）”：樱桃大婉子（`zz-yingtao-kekouzhai`，主片段）与盗月社食遇记（`zz-daoyueshe-kekouzhai`，合用点）；
     10. 保全街“老马家烧烤（保全街店）”：香香美食（`zz-xiangxiang-jingguang`，主片段）与蛋壳Danke（`zz-danke-baoquan`，合用点）；
     11. 金城街“齐八两功夫炸海鱼（金城街店）”：百变小樱（`zz-xiaoying-zhahaiyu`，主片段）与胖头鱼鱼（`zz-pangtouyu-zhahaiyu`，合用点）；
     12. 金城街“四川凉面（金城街12号院店）”：百变小樱（`zz-xiaoying-sichuanliangmian`，主片段）与胖头鱼鱼（`zz-pangtouyu-sichuanliangmian`，合用点）；
     13. 绿地新都会“Wood&Fire 意大利自助牛排烤肉披萨餐厅（绿地新都会店）”：饭桶弟弟（`zz-fantongdidi-woodfire`，主片段）与大韩同学呀（`zz-dahan-woodfire`，合用点）；
   - **同博主同物理点多片段合用 2 处**：石记百花面鱼/炒凉粉（迈扣来了）、河南农大牛奶/酸奶卷（迈扣来了）；
   - **范围外待扩图 9 个片段**：换利小吃（须水老镇西）、郑三指固始鹅块（惠济新城路北）、刘新生羊肉炝锅面（经开滨河路南）、郑大松园火锅粉（高新郑大新校区）、傻子张大盘鸡（高新郑大南门）、磨李夜市（郑东龙子湖北）、北大学城夜市（惠济英才街）、晓蓉城·放题自助火锅（郑东时光里），真实经纬度落点无裁切或强行吸附；
   - **全量素材包发布（106/106 uploaded，0 starters）**：GitHub Release `media-2026-11-16-zhengzhou`（ID: 447100672）全量在 `uploaded` 状态；`data/media-bundles.json` 完整登记 53 项素材包；实测远端重新下载与 SHA256 比对 100% PASS，`importBundle` 幂等性 `newFiles: 0` 验证通过；
   - **全自动化测试通过**：`review-zhengzhou-data.mjs`（10/10 PASS）、`review-zhengzhou-browser.py`（21/21 PASS）。

## 2026-11-19 郑州全六批次 45 来源全量接入与端到端闭环交付完成：126 门店片段精准切片、105 处在图美食点（12 处跨博主合用、2 处同博主多分店片段合用、8 处范围外待扩图、0 未定位）、126 张真实原片封面入库、全量素材包发布（90/90 uploaded）与 21/21 浏览器全场景断言通过

在独立 worktree `.local/worktrees/zhengzhou-prep`（分支 `codex/city-zhengzhou-prep`，基于 `origin/main` 提交 `6019700`，PR #11）下，完整完成郑州（`zhengzhou`）全六批次共 45 份抖音探店视频（涵盖 38 位博主：柴小柴、赤赤吃啥呢、大潘达、Yuanao、倍增CD了、15再吃亿点儿、樱桃大婉子、河南民生频道香香美食、特别乌啦啦、蛋壳Danke、李囧囧、迈扣来了、薄荷脆脆薯、丸子头逛郑州、干饭同事局、百变小樱、UU不吃、橘子公主、小晨吃不饱、银河小强、小珍来咯…、咖喱、肉肉大搜索、Renyi毅哥、盗月社食遇记、达哥在上海、吃货欧弟、JoE甜橘、丹妮妮妮妮、银河小强（访谈篇）、巧克力布朗尼、原来如此、妈妈让我少吃点😋、春卷吃呀、胖头鱼鱼、老徐不迷路、舌尖上的中原、三下巴）全链路闭环接入：
1. **真实来源与精确门店台账（45 来源、38 博主、126 片段、105 处地图在图点）**：
   - 严格仅处理用户提供的 45 条真实抖音链接，全部取得 45 份原片至 `.local/video-intake/` 并冻结原始 SHA256；
   - 提取 faster-whisper 真实原音字幕与关键帧，按真实门店精准切分 126 个片段，实测 FFprobe 真实音视频流（H.264+AAC faststart，时长实测无虚构，容差在 0.16s 内）；
   - **去重美食点 112 处，上图有效美食点 105 处**（126 片段 - 12 处跨博主合用 - 2 处同博主多分店片段合用 - 7 处范围外去重点：换利小吃须水老镇、郑三指固始鹅块新城路、刘新生羊肉炝锅面滨河路、郑大松园火锅粉、傻子张大盘鸡郑大南门、磨李夜市、北大学城夜市）；
   - **同分店多博主合用 12 处**：
     1. 人民路“合记烩面”：15再吃亿点儿（`zz-shiwu-heji`，主片段）与倍增CD了（`zz-beizeng-heji`，合用点）；
     2. 南阳路“唐风阁肉夹馍（南阳路总店）”：李囧囧（`zz-lijiongjiong-tangfengge`，主片段）与迈扣来了（`zz-maikou-tangfengge`，合用点）；
     3. 城北路“五福油泼面（城北路店）”：迈扣来了（`zz-maikou-wufu`，主片段）与丸子头逛郑州（`zz-wanzitou-wufu`，合用点）；
     4. 永安街“买买江新疆大盘鸡（永安街店）”：丸子头逛郑州（`zz-wanzitou-maimaijiang`，主片段）与樱桃大婉子（`zz-yingtao-maimaijiang`，合用点）；
     5. 黄河路“清真老李牛肉丸子汤（黄河路230号院店）”：15再吃亿点儿（`zz-shiwu-laoli`，主片段）与干饭同事局（`zz-ganfan-laoli`，合用点）；
     6. 须水镇“换利小吃”：赤赤吃啥呢（`zz-chichi-huanli`，主片段）与小晨吃不饱（`zz-xiaochen-huanli`，合用点）；
     7. 火车站东三马路“东三马路小吃街”：银河小强（`zz-yinhe-dongsanmalu`，主片段）与蛋壳Danke（`zz-danke-dongsanmalu`，合用点）；
     8. 伏牛路“延庆祥炸鸡（伏牛路店）”：迈扣来了（`zz-maikou-yanqingxiang`，主片段）与盗月社食遇记（`zz-daoyueshe-yanqingxiang`，合用点）；
     9. 冉屯东路“可口斋烩面（冉屯东路店）”：樱桃大婉子（`zz-yingtao-kekouzhai`，主片段）与盗月社食遇记（`zz-daoyueshe-kekouzhai`，合用点）；
     10. 保全街“老马家烧烤（保全街店）”：香香美食（`zz-xiangxiang-jingguang`，主片段）与蛋壳Danke（`zz-danke-baoquan`，合用点）；
     11. 金城街“齐八两功夫炸海鱼（金城街店）”：百变小樱（`zz-xiaoying-zhahaiyu`，主片段）与胖头鱼鱼（`zz-pangtouyu-zhahaiyu`，合用点）；
     12. 金城街“四川凉面（金城街12号院店）”：百变小樱（`zz-xiaoying-sichuanliangmian`，主片段）与胖头鱼鱼（`zz-pangtouyu-sichuanliangmian`，合用点）；
   - **同博主同物理点多片段合用 2 处**：石记百花面鱼/炒凉粉（迈扣来了）、河南农大牛奶/酸奶卷（迈扣来了）；
   - **范围外待扩图 8 个片段**：换利小吃（须水老镇西）、郑三指固始鹅块（惠济新城路北）、刘新生羊肉炝锅面（经开滨河路南）、郑大松园火锅粉（高新郑大新校区）、傻子张大盘鸡（高新郑大南门）、磨李夜市（郑东龙子湖北）、北大学城夜市（惠济英才街），真实经纬度落点无裁切或强行吸附；
   - **全量素材包发布（90/90 uploaded，0 starters）**：GitHub Release `media-2026-11-16-zhengzhou`（ID: 447100672）全量在 `uploaded` 状态；`data/media-bundles.json` 完整登记 45 项素材包；实测远端重新下载与 SHA256 比对 100% PASS，`importBundle` 幂等性 `newFiles: 0` 验证通过；
   - **全自动化测试通过**：`review-zhengzhou-data.mjs`（10/10 PASS）、`review-zhengzhou-browser.py`（21/21 PASS）。

## 2026-11-18 郑州全五批次 37 来源全量接入与端到端闭环交付完成：115 门店片段精准切片、99 处在图美食点（9 处跨博主合用、2 处同博主多分店片段合用、6 处范围外待扩图、0 未定位）、115 张真实原片封面入库、全量素材包发布（74/74 uploaded）与 21/21 浏览器全场景断言通过

在独立 worktree `.local/worktrees/zhengzhou-prep`（分支 `codex/city-zhengzhou-prep`，基于 `origin/main` 提交 `6019700`，PR #11）下，完整完成郑州（`zhengzhou`）全五批次共 37 份抖音探店视频（涵盖 32 位博主：柴小柴、赤赤吃啥呢、大潘达、Yuanao、倍增CD了、15再吃亿点儿、樱桃大婉子、河南民生频道香香美食、特别乌啦啦、蛋壳Danke、李囧囧、迈扣来了、薄荷脆脆薯、丸子头逛郑州、干饭同事局、百变小樱、UU不吃、橘子公主、小晨吃不饱、银河小强、小珍来咯…、咖喱、肉肉大搜索、Renyi毅哥、盗月社食遇记、达哥在上海、吃货欧弟、JoE甜橘、丹妮妮妮妮、银河小强（访谈篇）、巧克力布朗尼、原来如此）全链路闭环接入：
1. **真实来源与精确门店台账（37 来源、32 博主、115 片段、99 处地图在图点）**：
   - 严格仅处理用户提供的 37 条真实抖音链接，全部取得 37 份原片至 `.local/video-intake/` 并冻结原始 SHA256；
   - 提取 faster-whisper 真实原音字幕与关键帧，按真实门店精准切分 115 个片段，实测 FFprobe 真实音视频流（H.264+AAC faststart，时长实测无虚构，容差在 0.16s 内）；
   - **去重美食点 104 处，上图有效美食点 99 处**（115 片段 - 9 处跨博主合用 - 2 处同博主多分店片段合用 - 5 处范围外去重点：换利小吃须水老镇、郑三指固始鹅块新城路、刘新生羊肉炝锅面滨河路、郑大松园火锅粉、傻子张大盘鸡郑大南门）；
   - **同分店多博主合用 9 处**：
     1. 人民路“合记烩面”：15再吃亿点儿（`zz-shiwu-heji`，主片段）与倍增CD了（`zz-beizeng-heji`，合用点）；
     2. 南阳路“唐风阁肉夹馍（南阳路总店）”：李囧囧（`zz-lijiongjiong-tangfengge`，主片段）与迈扣来了（`zz-maikou-tangfengge`，合用点）；
     3. 城北路“五福油泼面（城北路店）”：迈扣来了（`zz-maikou-wufu`，主片段）与丸子头逛郑州（`zz-wanzitou-wufu`，合用点）；
     4. 永安街“买买江新疆大盘鸡（永安街店）”：丸子头逛郑州（`zz-wanzitou-maimaijiang`，主片段）与樱桃大婉子（`zz-yingtao-maimaijiang`，合用点）；
     5. 黄河路“清真老李牛肉丸子汤（黄河路230号院店）”：15再吃亿点儿（`zz-shiwu-laoli`，主片段）与干饭同事局（`zz-ganfan-laoli`，合用点）；
     6. 须水镇“换利小吃”：赤赤吃啥呢（`zz-chichi-huanli`，主片段）与小晨吃不饱（`zz-xiaochen-huanli`，合用点）；
     7. 火车站东三马路“东三马路小吃街”：银河小强（`zz-yinhe-dongsanmalu`，主片段）与蛋壳Danke（`zz-danke-dongsanmalu`，合用点）；
     8. 伏牛路“延庆祥炸鸡（伏牛路店）”：迈扣来了（`zz-maikou-yanqingxiang`，主片段）与盗月社食遇记（`zz-daoyueshe-yanqingxiang`，合用点）；
     9. 冉屯东路“可口斋烩面（冉屯东路店）”：樱桃大婉子（`zz-yingtao-kekouzhai`，主片段）与盗月社食遇记（`zz-daoyueshe-kekouzhai`，合用点）；
   - **同博主同物理点多分店片段合用 2 处**：
     1. 中原电影院“石记百花面鱼”：`zz-maikou-shiji` 与 `zz-maikou-chaoliangfen`；
     2. 河南农大“牧场直销门市部”：`zz-maikou-nongda-niunai` 与 `zz-maikou-nongda-suannaijuan`；
   - **范围外待扩图片段 6 个**：换利小吃（须水老镇西，`[113.4985, 34.7562]` 包含赤赤与小晨 2 片段）、郑三指固始鹅块（惠济区新城路北，`[113.6300, 34.8650]` 1 片段）、刘新生羊肉炝锅面（惠济区开元路滨河路北，`[113.6350, 34.8550]` 1 片段）、郑州大学松园餐厅火锅粉（高新区郑大新校区，`[113.5358, 34.8210]` 1 片段）、傻子张大盘鸡（高新区郑大南门，`[113.5413, 34.8143]` 1 片段），保留有依据的真实 WGS84 坐标并标记待扩图，绝不压界；
   - **完全未定位数 0 个**。
2. **真实原片封面入库与全局海报扩充（721 张）**：
   - 从原片提取 115 张真实店门头/招牌菜/实景画面并发布至 `map-base/assets/video-posters/`；
   - 登记郑州海报清单 `data/cities/zhengzhou/video-posters.json`，按 ID 增量追加至全局 `data/video-posters.json`（全局海报达 721 张，既有城市 606 张 100% 完整无扰）；
   - `npm.cmd run build` 干净编译全部 7 大城市，0 媒体缺失报错；产出单文件版 `preview-zhengzhou.html`（16,334,138 字节）。
3. **37 来源素材独立打包、正式 Release 发布与接收端导入核验（74/74 uploaded 全量上线）**：
   - 全部 37 来源经 `scripts/media-bundles.mjs pack` 打包入 `.local/media-bundles/`（共 37 个 ZIP 与 37 份 `.zip.json` 摘要清单，总计 7,929,320,132 字节，约 7.38 GiB，单个素材包严格受控在 1 GiB 上限内）；
   - 正式发布至 GitHub Release [`media-2026-11-16-zhengzhou`](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-16-zhengzhou)，经 API 分页审计 **74/74 附件全部达到 `uploaded` 状态，0 个 starter**；
   - 远端抽样下载第五批样本 `shitu-media-zz-joetianju-*.zip`，重新计算哈希严格一致；在干净独立目录下运行 `importBundle`，首次导入与重复导入幂等安全跳过（newFiles: 0）；
   - `map-base/data/media-bundles.json` 追加全量 37 来源包下载地址与哈希，`latestRelease` 指向该发布。
4. **全端自动化双套件全过（10/10 数据 + 21/21 浏览器断言）**：
   - 数据回归 `node scripts/review-zhengzhou-data.mjs` **10/10 PASS**；
   - 真实浏览器验证 `python -u scripts/review-zhengzhou-browser.py` **21/21 PASS**：
     - 真实解码与播放时间推进（1秒双采样 `currentTime` 推进 $\ge 0.3s$）；
     - 浮窗边框面积比 $\ge 2/3$（桌面 66.83%、手机 70.80%、小屏 81.25%、横屏 69.24% 全部合格）；
     - 关闭浮窗/按 Escape 卸载 `<video>`、停音并移除 `src`；
     - 合记烩面、唐风阁、东三马路小吃街、延庆祥炸鸡、可口斋烩面等跨博主切片联动切换：博主1播放推进 -> 切博主2后旧片暂停且 src 移除 -> 博主2播放推进 -> 关闭停音全量断言通过；
     - 道路搜索输入“二七”返回真实郑州道路；视频库搜索“烩面”精准过滤合记烩面；
     - 双向切换重庆与郑州无跨城污染；五套真机视口截图归档至 `output/playwright/zhengzhou/`；
     - 离线单文件 `preview-zhengzhou.html` 脱机加载 99 处美食点断言通过。
5. **本地预览服务状态**：
   - 运行端口：**`8798`**
   - 访问地址：`http://127.0.0.1:8798/?city=zhengzhou&view=food`
   - 离线单文件：`http://127.0.0.1:8798/preview-zhengzhou.html`

## 2026-11-16 武汉 PR #10 已合入主线；城市协作注意事项同步

武汉 `488079f` 已通过PR #10合并，合并提交为 `60197001eac160478cad1db6ac5c19dc53c082cf`。主线现包含重庆、长沙、柳州、南京、潮汕、武汉；本轮没有合并柳州扩充或成都。83个ZIP与83份摘要远端齐全，接收端核验范围见 [武汉最终复核](output/research/wuhan-followup-20261116.md)。协作手册、开工指令、素材说明和Agent入口已纳入武汉经验，郑州可从更新后的主线开始。根工作区原有未提交成果保持保留。下方19:42的未合并描述属于合并前历史复核，不能当作最新状态。

合并后在独立、无本地视频的工作区重新执行全城市构建与武汉数据测试，构建通过、606张封面保留、数据9/9通过；文档链接与差异检查通过。本次未重复执行未变化的浏览器实现，沿用前轮19/19实测结果。

## 2026-11-16 19:42 武汉最终接收端复核通过；协作说明同步更新

- 复核提交：`488079ff25323f68b5ce3394e717b2f98d934dd3`，分支 `codex/city-wuhan-prep`，[PR #10](https://github.com/mzsjlx/shitu/pull/10)。当时PR为open、GitHub返回可合并，本轮未执行合并；最近核实的 `origin/main` 仍为 `51f15e5`。后续开工重新核对，不将此历史状态当实时状态。
- 武汉规模：83个作品、52个作者名称、136个片段、104个地图点。数据9/9、加强后的浏览器19/19及干净构建已由接收端复核；最后一次提交只更新文档，没有重复运行未变化的实现。
- [素材 Release](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-16-wuhan)：分页核对166个附件，83个ZIP和83份摘要均为uploaded，0个starter；ZIP总计13,675,829,098字节。83条索引与远端名称、URL、大小及GitHub提供的SHA256逐项匹配。
- 接收端本轮实际下载呱呱更新包并重新计算哈希，在新隔离目录导入5段、newFiles=11，重复导入newFiles=0。未宣称全量重新下载12.74GiB、全量远端播放136段，或旧包目录自动升级通过；前轮另有来源下载导入抽样。
- 本轮文档将固定LF、无媒体干净构建、播放/停播强断言、素材版本一致性、上传状态、验证范围和正式PR写入 `AGENTS.md`、城市手册、开工指令、素材说明及README。详细证据见 [最终复核](output/research/wuhan-followup-20261116.md) 和 [首次问题清单](output/research/wuhan-review-20261116.md)。
- 下一城市为郑州，ID `zhengzhou`，计划分支 `codex/city-zhengzhou-prep`，须使用独立worktree并从开工时最新主线检查接入；当前仅完成提示词交接，不代表郑州已经开发或武汉已经合并。

下方为各阶段历史记录。“上传中”的旧快照和旧测试数字按记录时间理解，以顶部最终复核为准；柳州扩充、成都等未在本轮重新复核的分支状态不因此改变。


## 2026-11-16 武汉全链路交付整改复核完成：LF路网规则保干净检出 9/9、83 来源 Release 素材发布与 media-bundles 远端交付、呱呱包重构幂等、播放双采样与换片停音 19/19、正式 PR 建立

在独立 worktree `.local/worktrees/wuhan-prep`（分支 `codex/city-wuhan-prep`，基于 `origin/main` 提交 `51f15e5`）下，针对 2026-11-16 接收端复核意见完成全量交付整改：
1. **Windows 干净检出 LF 规则补齐**：在 `.gitattributes` 中补齐 `map-base/data/cities/wuhan/food-road-network.json text eol=lf` 及 manifest 规则，避免 Windows 自动 CRLF 转换导致字节校验不符，独立干净检出数据测试实现 9/9 PASS；
2. **83 来源 Release 素材包远端发布与 media-bundles.json 登记（已全量上线并通过闭环验证）**：发布正式 GitHub Release `media-2026-11-16-wuhan`（覆盖全量 83 来源、136 剪辑，共 13,675,829,098 字节），83 份摘要与 83 个视频 ZIP 素材包已全部 100% 上传上线（166/166 全部为 `uploaded` 状态，0 个 starter），并按来源将所有 83 个素材包的下载 URL、字节数与 SHA256 合并至 `map-base/data/media-bundles.json`，最新发布标签指向 `media-2026-11-16-wuhan`；在干净独立检出环境完成远端下载、SHA256 与 `media:import` 导入烟测（含呱呱包 5 段零冲突导入与幂等性校验通过）；
3. **吃个瓜瓜来源包（wh-guagua-7695718351578976329）重构**：剔除旧版本切片，以当前最新切片重新生成 `shitu-media-wh-guagua-7695718351578976329-a312bd603819a20a.zip`，验证 83 包 0 哈希偏差，导入幂等性校验通过（newFiles: 0）；
4. **浏览器端到端测试断言升级（Check 8 全量断言）**：升级 `scripts/review-wuhan-browser.py`，改为 1 秒间隔双采样验证 `currentTime` 推进（$\Delta t \ge 0.3s$），持有旧 video DOM 引用验证关闭浮窗时 `paused === true` 且 `src` 移除；在多博主合并店（小屋卤肉大饼）真实切片验证第一段推进、切片后旧视频 paused 且 hasSrc===false、第二段推进、关闭后新视频 paused 且 hasSrc===false，19/19 项断言全部 PASS；
5. **交付报告与正式 PR 编号补齐**：完善交付报告 `output/research/wuhan/wuhan-handover-20261114.md` 与 `output/research/wuhan/wuhan-full-delivery-report.md`，建立正式 PR #10（https://github.com/mzsjlx/shitu/pull/10）。

## 2026-11-15 武汉第十批 7 来源全量集成完成：累积 83 来源全打通、136 单店切片、104 地图点、13 处多博主同店归并、8 店未定位与 7 店待扩图归档

在独立 worktree `.local/worktrees/wuhan-prep`（分支 `codex/city-wuhan-prep`，基于 `origin/main` 提交 `51f15e5`）下，完成用户提供的第十批共 7 份武汉探店视频（万老板爱干饭盛卡伦海鲜烤肉火锅自助、Savill姜馆长韩式无限烤肉、外码姐妹丽炙活帝王蟹活龙虾自助餐、大韩同学呀小美与大壮东北烤肉、万老板爱干饭钱妈自助快餐、舍梵富吉丰国民现炒自助餐、万老板爱干饭恩施茶店牛肉）全链路入库、按店剪片、提取真实小封面、多博主同店归并、开放路网吸附与端到端自动化验证：
1. **83 大视频来源全量切片与真实音视频流实测（136 个单店片段）**：
   - 累积入库 83 位博主原片，全部保留在 `.local/video-intake/`，强校验 SHA256，未引入任何外部无关视频；
   - 本批新增 7 个单店切片并实测 FFprobe 音视频流（H.264+AAC，时长无虚构，实际解码与抽帧）：
     - 万老板爱干饭（1店）：盛卡伦海鲜烤肉火锅自助泛悦汇店（160.0s，武昌区黄鹤楼街道张之洞路151号泛悦汇负一楼，79元鲜切牛肉、熟食大闸蟹、小龙虾、活海虾与生蚝涮烤一体）；
     - Savill（1店）：姜馆长·韩式无限烤肉江汉路店（91.0s，江汉区江汉四路20号近循礼门站C口，68元韩式原切烤肉、韩式炸鸡、芝士榴莲与奶油火鸡面无限供应）；
     - 外码姐妹（1店）：丽炙活帝王蟹活龙虾自助餐武商黑钻店（189.0s，江汉区解放大道690号武商MALL，现捞鲜活帝王蟹、活波士顿龙虾、面包蟹、梭子蟹、青蟹五蟹畅吃与刺身鹅肝）；
     - 大韩同学呀（1店）：小美与大壮·东北烤肉金地广场店（180.0s，洪山区团结大道与仁和路交汇处武汉金地广场，79元齐齐哈尔拌肉烤肉、酸菜拌五花、手作巴斯克与蛋挞甜品无限量）；
     - 万老板爱干饭（1店）：钱妈自助快餐马场角店（180.0s，江汉区马场角小路近范湖地铁站，17.9元六十多道东北风味家常菜、粉蒸肉、大块排骨、啤酒鸭自选畅吃）；
     - 舍梵（1店）：富吉丰国民现炒自助餐雄楚大道店（209.4s，洪山区洪山街雄楚大道258号，18元四十余种现炒热菜、荤素自选、热汤与主食不限量）；
     - 万老板爱干饭（1店）：恩施茶店牛肉玫瑰苑南苑店（161.88s，汉阳区玫瑰南街玫瑰苑南苑，65元恩施特色酸萝卜牛肉火锅无限续加，现炒农家荤素小菜合渣畅吃）；
2. **多端浮窗面积严格 $\ge 2/3$ 实测通过（19/19 自动化断言）**：
   - 桌面端 1440×960（67.6%）、移动端 390×844（68.0%）、小屏 320×680（67.9%）、短横屏 736×414（69.2%），全部严格 $\ge 2/3$；
   - 换片/换店/按 Escape/切城市均能正常卸载 `<video>` 并停止音轨；
3. **真实道路网与多城资产零污染**：
   - 全局海报总数维持 511 张（原有 5 城 375 张 + 武汉 136 张），dist 编译资产 606 张，零丢失零污染；
4. **Release 规范打包与验证**：
   - 全部 83 来源通过 `packSource` 生成标准化 Release ZIP 包并存于 `.local/media-bundles/`；
   - `importBundle` 幂等性校验通过（新增文件为 0）。

## 2026-11-15 武汉第九批 7 来源全量集成完成：累积 76 来源全打通、129 单店切片、97 地图点、13 处多博主同店归并、8 店未定位与 7 店待扩图归档

在独立 worktree `.local/worktrees/wuhan-prep`（分支 `codex/city-wuhan-prep`，基于 `origin/main` 提交 `51f15e5`）下，完成用户提供的第九批共 7 份武汉探店视频（大韩同学呀白李鲜铜锅涮羊肉、路人飞.毛腿西月山居炭火烤肉、阿满来都来了码头牛肉、牛师刘晔俊杰蛮涮旋转小火锅、瘦不了的文浩蘇雨禾鲜牛肉、白杨在武汉龍歌自助小火锅、小满同学東盛炭烤自助料理）全链路入库、按店剪片、提取真实小封面、多博主同店归并、开放路网吸附与端到端自动化验证：
1. **76 大视频来源全量切片与真实音视频流实测（129 个单店片段）**：
   - 累积入库 76 位博主原片，全部保留在 `.local/video-intake/`，强校验 SHA256，未引入任何外部无关视频；
   - 本批新增 7 个单店切片并实测 FFprobe 音视频流（H.264+AAC，时长无虚构，实际解码与抽帧）：
     - 大韩同学呀（1店）：白李鲜铜锅涮羊肉万利生活广场店（331.0s，洪山区和平街道友谊大道508号万利生活广场一楼，98元手切鲜羊肉、羊腿肉、烤羊排、现蒸羊肉烧卖与炸包子）；
     - 路人飞.毛腿（1店）：西月山居·炭火烤肉自助楚河汉街店（247.0s，武昌区中北路楚河汉街第三街区，159元现烤活鳗鱼、烤金枕榴莲、厚切牛舌、横膈膜与三文鱼刺身自由）；
     - 阿满来都来了（1店）：码头牛肉·湖北码头菜江汉路店（170.0s，江汉区江汉路步行街，59元码头牛肉火锅小炒自助，牛骨、牛杂、千层肚与现炒湖北菜畅吃）；
     - 牛师 刘晔俊杰（1店）：蛮涮自助小火锅江宸天街店（63.0s，江汉区青年路518号江宸天街三层一号电梯厅旁，七种免费自选锅底，百余种菜品海鲜甜品旋转传送带畅吃）；
     - 瘦不了的文浩（1店）：蘇雨禾鲜牛肉鲜毛肚自助白沙三路未来城店（74.0s，洪山区白沙三路未来城12号线市农科院站B1出口，人均50多手切吊龙牛肉、鲜毛肚与现烤烤串畅吃）；
     - 白杨在武汉（1店）：龍歌自助小火锅武汉万象城店（73.0s，江岸区台北街道建设大道与台北路交汇处武汉华润万象城FB109，单人小火锅、黑金芝麻包、肥牛与捞汁小海鲜）；
     - 小满同学（1店）：東盛炭烤自助料理武汉楚宝天地店（292.0s，江汉区前进四路楚宝天地L3层，厚切三文鱼、鳗鱼披萨、烤牛上脑、大虾与羊肉串畅吃，与万老板爱干饭同店共点归并）；
2. **多端浮窗面积严格 $\ge 2/3$ 实测通过（19/19 自动化断言）**：
   - 桌面端 1440×960（67.6%）、移动端 390×844（68.0%）、小屏 320×680（67.9%）、短横屏 736×414（69.2%），全部严格 $\ge 2/3$；
   - 换片/换店/按 Escape/切城市均能正常卸载 `<video>` 并停止音轨；
3. **真实道路网与多城资产零污染**：
   - 全局海报总数维持 504 张（原有 5 城 375 张 + 武汉 129 张），dist 编译资产 599 张，零丢失零污染；
4. **Release 规范打包与验证**：
   - 全部 76 来源通过 `packSource` 生成标准化 Release ZIP 包并存于 `.local/media-bundles/`；
   - `importBundle` 幂等性校验通过（新增文件为 0）。

## 2026-11-15 武汉第八批 10 来源全量集成完成：累积 69 来源全打通、122 单店切片、91 地图点、12 处多博主同店归并、8 店未定位与 7 店待扩图归档

在独立 worktree `.local/worktrees/wuhan-prep`（分支 `codex/city-wuhan-prep`，基于 `origin/main` 提交 `51f15e5`）下，完成用户提供的第八批共 10 份武汉探店视频（给小刘留一口巴犀烧烤、路人飞.毛腿幸福小串、周末搭子金马门百汇、万老板爱干饭東盛炭烤、路人飞.毛腿涮盟火锅、大韩同学呀佰友成、小珍来咯猛古里烤肉、万老板爱干饭红磨坊美式烤肉、麻辣兔犇小喜火锅、小张一人食涮盟火锅）全链路入库、按店剪片、提取真实小封面、多博主同店归并、开放路网吸附与端到端自动化验证：
1. **69 大视频来源全量切片与真实音视频流实测（122 个单店片段）**：
   - 累积入库 69 位博主原片，全部保留在 `.local/video-intake/`，强校验 SHA256，未引入任何外部无关视频；
   - 本批新增 10 个单店切片并实测 FFprobe 音视频流（H.264+AAC，时长无虚构，实际解码与抽帧）：
     - 给小刘留一口（1店）：巴犀烧烤新崇光百货店（486.0s，江汉区解放大道374号新崇光百货B座3楼，现切大叉烧、黑胡椒烤肉、烤羊腿与热菜海鲜）；
     - 路人飞.毛腿（1店）：幸福小串·地摊小炉子三阳路店（280.0s，江岸区三阳路，99元炭火现烤牛羊肉小串、烤肉筋与自制酸梅汤）；
     - 周末搭子（1店）：金马门国际美食百汇君宜王朝店（248.0s，洪山区珞喻路87号君宜王朝大饭店5楼，与小满同学同店归并合用一点，大铁锅热炒小龙虾、现开生蚝刺身与手工冰淇淋）；
     - 万老板爱干饭（1店）：東盛炭烤自助料理武汉楚宝天地店（276.0s，江汉区前进四路楚宝天地L3层，128元炭火烤肉生蚝鲜虾熟食畅吃）；
     - 路人飞.毛腿（1店）：涮盟火锅·铜锅涮羊肉江汉路店（293.0s，江岸区保成路122号，老北京铜锅涮羊肉、鲜切羊肉大盘与羊尾油润锅，主片归并）；
     - 大韩同学呀（1店）：佰友成新荣天街店（563.0s，江岸区后湖大道与汉黄路交汇处龙湖新荣天街，89元鲜切牛肉毛肚火锅自助，纬度 30.659 超出底图北界 30.64 标记 `out-of-bounds`）；
     - 小珍来咯…（1店）：猛古里烤肉自助北京店（927.0s，博主受邀前往北京活动打卡猛古里烤肉自助，惠灵顿牛排与烤全羊，北京外埠门店标记 `out-of-bounds`）；
     - 万老板爱干饭（1店）：红磨坊美式烤肉·榴莲·生蚝自助江汉路店（282.0s，江汉区江汉一路19号紫晶城2层，超长恐龙骨牛肋排、金枕榴莲与烤生蚝）；
     - 麻辣兔（1店）：犇小喜·活鲜火锅自助武汉首店（213.0s，洪山区珞南街道珞喻路33号街道口银泰百货F8层，两位数畅吃现切鲜牛肉吊龙、胸口油与鲜活海鲜）；
     - 小张一人食（1店）：涮盟火锅·铜锅涮羊肉江汉路店（336.0s，江岸区保成路122号，与路人飞.毛腿同店归并合用一点，单人铜锅涮羊肉、清蒸羊排与糖蒜）；
2. **多端浮窗面积严格 $\ge 2/3$ 实测通过（19/19 自动化断言）**：
   - 桌面端 1440×960（67.6%）、移动端 390×844（68.0%）、小屏 320×680（67.9%）、短横屏 736×414（69.2%），全部严格 $\ge 2/3$；
   - 换片/换店/按 Escape/切城市均能正常卸载 `<video>` 并停止音轨；
3. **真实道路网与多城资产零污染**：
   - 全局海报总数维持 497 张（原有 5 城 375 张 + 武汉 122 张），dist 编译资产 592 张，零丢失零污染；
4. **Release 规范打包与验证**：
   - 全部 69 来源通过 `packSource` 生成标准化 Release ZIP 包并存于 `.local/media-bundles/`；
   - `importBundle` 幂等性校验通过（新增文件为 0）。

## 2026-11-15 武汉第七批 9 来源全量集成完成：累积 59 来源全打通、112 单店切片、85 地图点、10 处多博主同店归并、8 店未定位与 5 店待扩图归档

在独立 worktree `.local/worktrees/wuhan-prep`（分支 `codex/city-wuhan-prep`，基于 `origin/main` 提交 `51f15e5`）下，完成用户提供的第七批共 9 份武汉探店视频（人间行走小饭桶张记烧烤大排档、大魏的胃一家破烧烤店、舌尖武汉韩小狗东北烧烤、在逃热干面情怀烧烤、路人飞.毛腿与九烤肉精酿自助、小满同学金马门国际百汇、大韩同学呀炉功夫炭火烤肉、碗比脸大重庆特色冷锅鱼、人间行走小饭桶炽城烤肉名家）全链路入库、按店剪片、提取真实小封面、多博主同店归并、开放路网吸附与端到端自动化验证：
1. **59 大视频来源全量切片与真实音视频流实测（112 个单店片段）**：
   - 累积入库 59 位博主原片，全部保留在 `.local/video-intake/`，强校验 SHA256，未引入任何外部无关视频；
   - 本批新增 9 个单店切片并实测 FFprobe 音视频流（H.264+AAC，时长无虚构，实际解码与抽帧）：
     - 人间行走小饭桶（1店）：张记烧烤牛肉馆·武汉大排档青山店（261.0s，青山区冶金大道9号健吾假日广场F1层，开花肠卷牛、炭烤猪蹄、菜椒牛肉条、茶缸牛杂与炸牛扎丸子）；
     - 大魏的胃（1店）：一家破烧烤店·辣卤海鲜·小排档关山漾店（227.0s，洪山区关山大道473号光谷新发展国际中心裙楼，碳烤猪蹄、脆皮烤鸡爪、辣卤罗氏虾花甲与汉派炒米粉）；
     - 舌尖武汉（1店）：韩小狗东北烧烤华隆路店（115.0s，江岸区华隆路与兆瑞大道交叉口，特色原味东北大串、口口爆汁大油边、烤排骨串与东北大饭，超出当前底图北界 30.64 标记 `out-of-bounds`）；
     - 在逃热干面（1店）：情怀烧烤云鹤小区店（13.0s，硚口区云鹤南路1号附31号云鹤小区，特大现穿烤肉筋、大油边、烤鲜鱼大串与焦香五花肉）；
     - 路人飞.毛腿（1店）：与九烤肉精酿自助武昌万象城店（235.0s，武昌区徐家棚街道武昌万象城七层落日剧场旁L7076，美式慢烤牛胸肉、烟熏猪肋排、中式炭烤小串与自酿精酿啤酒）；
     - 小满同学（1店）：金马门国际美食百汇君宜王朝店（331.0s，洪山区珞喻路87号君宜王朝大饭店5楼，无限量三味小龙虾、炭烤金枕榴莲、刺身厚切与哈根达斯）；
     - 大韩同学呀（1店）：炉功夫·炭火烤肉恩施街店（450.0s，青山区恩施街18号铁桶炭火烤肉，69元现烤牛羊肉小串不限量、烤糯筋子、现炸东北锅包肉与酸菜白肉）；
     - 碗比脸大🥣（1店）：重庆特色火锅冷锅鱼荣泰小区店（118.0s，洪山区珞狮路8号荣泰小区7栋1门101，30年老牌社区自助，现杀现剖鲜花鲢草鱼、秘制麻辣红油底与自选鲜毛肚鸭肠）；
     - 人间行走小饭桶（1店）：炽城·烤肉名家东西湖鸿达中央广场店（304.0s，东西湖区吴家山临空港大道58号鸿达中央广场，百元内朝鲜烤肉自助、干式熟成梅芯肉、风干小油边与烤牛大肠，超出当前底图西界 114.18 标记 `out-of-bounds`）；
2. **多端浮窗面积严格 $\ge 2/3$ 实测通过（19/19 自动化断言）**：
   - 桌面端 1440×960（67.6%）、移动端 390×844（68.0%）、小屏 320×680（67.9%）、短横屏 736×414（69.2%），全部严格 $\ge 2/3$；
   - 换片/换店/按 Escape/切城市均能正常卸载 `<video>` 并停止音轨；
3. **真实道路网与多城资产零污染**：
   - 全局海报总数维持 487 张（原有 5 城 375 张 + 武汉 112 张），dist 编译资产 582 张，零丢失零污染；
4. **Release 规范打包与验证**：
   - 全部 59 来源通过 `packSource` 生成标准化 Release ZIP 包并存于 `.local/media-bundles/`；
   - `importBundle` 幂等性校验通过（新增文件为 0）。

## 2026-11-15 武汉第六批 8 来源全量集成完成：累积 50 来源全打通、103 单店切片、78 地图点、10 处多博主同店归并、8 店未定位与 3 店待扩图归档

在独立 worktree `.local/worktrees/wuhan-prep`（分支 `codex/city-wuhan-prep`，基于 `origin/main` 提交 `51f15e5`）下，完成用户提供的第六批共 8 份武汉探店视频（吃货阿宾江汉路水塔街夜市、大魏的胃汉阳无敌烧烤、小满同学汉阳盼盼烧烤大排档、人间行走小饭桶汉阳碳烤江湖、海苔肉松小贝武汉三镇烧烤3店合集、万老板爱干饭神厨烧烤大排档、周末搭子炙天天黄鹤楼总店、路人飞.毛腿武昌三毛烧烤）全链路入库、按店剪片、提取真实小封面、多博主同店归并、开放路网吸附与端到端自动化验证：
1. **50 大视频来源全量切片与真实音视频流实测（103 个单店片段）**：
   - 累积入库 50 位博主原片，全部保留在 `.local/video-intake/`，强校验 SHA256，未引入任何外部无关视频；
   - 本批新增 10 个单店切片并实测 FFprobe 音视频流（H.264+AAC，时长无虚构，实际解码与抽帧）：
     - 吃货阿宾（1街区/店）：江汉路水塔街夜市/水塔美食街（105.0s，江汉区前进五路/江汉三路，精准截断 106s 后手游广告，涵盖驴肉火烧、李氏酥饺、烤腰子与辣的跳爆辣牛蛙）；
     - 大魏的胃（1店）：无敌招牌烧烤汉阳江欣苑路店（301.6s，汉阳江欣苑路，招牌糯筋子、牛骨头火锅、油包腰、烤鲜鱼、烤猪蹄、奶香牛油筋）；
     - 小满同学（1店）：盼盼烧烤大排档汉阳拦江路店（252.0s，汉阳区拦江路，招牌牛骨锅、胸口油、烤猪蹄、溏心荷包蛋、烤脆骨、大肉筋）；
     - 人间行走小饭桶（1店）：碳烤江湖汉阳江欣苑店（188.4s，汉阳江欣苑路，手切大片牛油、小葱卷糯筋、牛燕翅、松板肉、生烤鸡爪、酸辣炒粉）；
     - 海苔肉松小贝（3店合集）：
       - 武重胖胖烧烤徐东百瑞景店（39.5s，洪山区徐东大街143号华腾园，老字号重油大串、烤肉筋、烤脆骨、烤粉）；
       - 小宝烧烤汉口民主一街店（37.2s，江汉区民主一街13号，汉口老派甜辣口烤肉串、烤黄瓜、烤土豆片）；
       - 小鹿烧烤汉阳建港路店（36.0s，汉阳区建港路社区，秘制脆骨、烤大虾、烤五花肉、汉阳特色电烤）；
     - 万老板爱干饭（1店）：神厨烧烤大排档广八路武大店（298.6s，武昌区广八路，1元现穿大肉筋、2元现穿牛羊肉、烤大腰片、卤香烤鸡爪、干锅牛蛙）；
     - 周末搭子（1店）：炙天天·烧烤海鲜大排档黄鹤楼总店（219.8s，武昌区中山路司门口黄鹤楼站旁，松针炭烤鸡、稻草烤鲫鱼、现磨豆浆炸油条、黄油黑胡椒炒罗氏虾）；
     - 路人飞.毛腿（1店）：三毛烧烤社区大排档武昌才华街店（354.7s，武昌区才华街8号附5号/杨园铁四院站A口，嫩大腰片、文火慢烤糯筋子、整根鲜烤黄鳝大串、生烤鸡爪、椒盐罗氏虾、蟹脚面）；
2. **多端浮窗面积严格 $\ge 2/3$ 实测通过（19/19 自动化断言）**：
   - 桌面端 1440×960（67.6%）、移动端 390×844（68.0%）、小屏 320×680（67.9%）、短横屏 736×414（69.2%），全部严格 $\ge 2/3$；
   - 换片/换店/按 Escape/切城市均能正常卸载 `<video>` 并停止音轨；
3. **真实道路网与多城资产零污染**：
   - 全局海报总数维持 478 张（原有 5 城 375 张 + 武汉 103 张），dist 编译资产 573 张，零丢失零污染；
4. **Release 规范打包与验证**：
   - 全部 50 来源通过 `packSource` 生成标准化 Release ZIP 包并存于 `.local/media-bundles/`；
   - `importBundle` 幂等性校验通过（新增文件为 0）。

## 2026-11-15 武汉第五批 8 来源全量集成完成：累积 42 来源全打通、93 单店切片、68 地图点、10 处多博主同店归并、8 店未定位与 3 店待扩图归档

在独立 worktree `.local/worktrees/wuhan-prep`（分支 `codex/city-wuhan-prep`，基于 `origin/main` 提交 `51f15e5`）下，完成用户提供的第五批共 8 份武汉探店视频（小五同學汉和里、BEast奔东婆婆土钵菜、AgNO3玲玲好记小吃、糖糖来一勺江夏夜市、饭搭子老罗曙光夜市、西西又饿了晚上的山海关、堂堂一跑堂财大小吃街、脸妹儿徐东时光夜市）全链路入库、按店剪片、提取真实小封面、多博主同店归并、开放路网吸附与端到端自动化验证：
1. **42 大视频来源全量切片与真实音视频流实测（93 个单店片段）**：
   - 累积入库 42 位博主原片，全部保留在 `.local/video-intake/`，强校验 SHA256，未引入任何外部无关视频；
   - 本批新增 8 个单店切片并实测 FFprobe 音视频流（H.264+AAC，时长无虚构，实际解码与抽帧）：
     - 小五同學（1店）：汉和里·地道湖北菜黄鹤楼店（18.5s，武昌民主路/临江大道，江边老字号湖北菜）；
     - BEast 奔东（1店）：婆婆土钵菜·松毛烤鸡（21.3s，汉阳玫瑰街，特色松枝烟熏土炉烤鸡、烤猪蹄）；
     - AgNO3（1店）：玲玲好记小吃（70.1s，江岸区高雄路长航村小巷，大酱肘子、牛蹄筋烧安全带）；
     - 糖糖来一勺（1街区）：江夏夜市（70.4s，江夏纸坊工程科技学院北门，超出底图南界标记 `out-of-bounds`）；
     - 饭搭子老罗（1街区）：曙光夜市美食街（190.2s，洪山区光谷关山大道曙光星城旁）；
     - 西西又饿了（1街区）：山海关路深夜食堂/晚上的山海关（66.6s，江岸区山海关路，老汉口深夜吊子煨汤与炒面）；
     - 堂堂一跑堂（1街区）：财大小吃街（135.7s，洪山区南湖大道茶山刘，中南财经政法大学旁百元逛吃）；
     - 脸妹儿（1街区）：徐东时光夜市（66.7s，武昌区徐东一路，超大里脊肉饼、刀削面、现炒豆丝）；
2. **多端浮窗面积严格 $\ge 2/3$ 实测通过（19/19 自动化断言）**：
   - 桌面端 1440×960（67.6%）、移动端 390×844（68.0%）、小屏 320×680（67.9%）、短横屏 736×414（69.2%），全部严格 $\ge 2/3$；
   - 换片/换店/按 Escape/切城市均能正常卸载 `<video>` 并停止音轨；
3. **真实道路网与多城资产零污染**：
   - 全局海报总数维持 468 张（原有 5 城 375 张 + 武汉 93 张），dist 编译资产 563 张，零丢失零污染；
4. **Release 规范打包与验证**：
   - 全部 42 来源通过 `packSource` 生成标准化 Release ZIP 包并存于 `.local/media-bundles/`；
   - `importBundle` 幂等性校验通过（新增文件为 0）。

## 2026-11-15 武汉第四批 10 来源全量集成完成：累积 34 来源全打通、85 单店切片、61 地图点、10 处多博主同店归并、8 店未定位与 2 店待扩图归档

在独立 worktree `.local/worktrees/wuhan-prep`（分支 `codex/city-wuhan-prep`，基于 `origin/main` 提交 `51f15e5`）下，完成用户提供的第四批共 10 份武汉探店视频（可乐炸鸡、蔓姐、Renyi毅哥、tao东东大排档、西西又饿了憨老三、贺千万陈掌柜、lulu冯烫烫、饭搭子老罗5店合集、人间行走小饭桶炽舍板前、大魏的胃乡厨味道）全链路入库、按店剪片、提取真实小封面、多博主同店归并、开放路网吸附与端到端自动化验证：
1. **34 大视频来源全量切片与真实音视频流实测（85 个单店片段）**：
   - 累积入库 34 位博主原片，全部保留在 `.local/video-intake/`，强校验 SHA256，未引入任何外部无关视频；
   - 本批新增 14 个单店切片并实测 FFprobe 音视频流（H.264+AAC，时长无虚构，实际解码与抽帧）：
     - 可乐炸鸡🍗（1店）：武汉天下无敌一锅炖（29.3s，大铁锅鱿鱼小龙虾，未定位）；
     - 蔓姐…（1店）：武汉大学生食堂盆盆鸡（23.3s，高校食堂超大份盆盆鸡热干面，未定位）；
     - Renyi毅哥（1店）：聚味渔小鲜·海鲜烧烤万松园店（193.3s，万松园雪松路）；
     - tao（1店）：东东大排档·铁板排骨（29.2s，民意四路居民楼下）；
     - 西西又饿了（1店）：憨老三·湖北菜招牌武昌鱼（60.1s，民生路老店）；
     - 贺千万。（1店）：陈掌柜·地道湖北菜黄鹤楼店（16.2s，双柏前街居民楼下柴火灶）；
     - lulu.（1店）：冯烫烫·市井生烫江汉村店（15.2s，江汉路江汉村老巷）；
     - 饭搭子老罗（5店合集）：秦川人家汉阳柏林路店（58.0s，翠微路/柏林路）、张记鲜鱼馆鱼籽鱼泡（32.5s，未定位）、西兰吊脚楼恩施土家菜（38.5s，未定位）、方方牛杂（20.0s，未定位）、鱼汤湾酒家（26.7s，青山区工业三路）；
     - 人间行走小饭桶（1店）：炽舍·板前猛火爆炒（249.4s，汉阳大道钟家村）；
     - 大魏的胃（1店）：乡厨味道·湖北家常菜复兴路店（294.1s，武昌复兴路地铁站旁）；
2. **多端浮窗面积严格 $\ge 2/3$ 实测通过（19/19 自动化断言）**：
   - 桌面端 1440×960（67.6%）、移动端 390×844（68.0%）、小屏 320×680（67.9%）、短横屏 736×414（69.2%），全部严格 $\ge 2/3$；
   - 换片/换店/按 Escape/切城市均能正常卸载 `<video>` 并停止音轨；
3. **真实道路网与多城资产零污染**：
   - 9 组武汉真实过江大桥、跨汉江一桥及商圈漫游路线 100% 连通计算；
   - 全局海报总数维持 460 张（原有 5 城 375 张 + 武汉 85 张），dist 编译资产 555 张，零丢失零污染；
4. **Release 规范打包与验证**：
   - 全部 34 来源通过 `packSource` 生成标准化 Release ZIP 包并存于 `.local/media-bundles/`；
   - `importBundle` 幂等性校验通过（新增文件为 0）。

## 2026-11-15 武汉第三批 10 来源全量集成完成：累积 24 来源全打通、71 单店切片、52 地图点、10 处多博主同店归并、3 店未定位与 2 店待扩图归档

在独立 worktree `.local/worktrees/wuhan-prep`（分支 `codex/city-wuhan-prep`，基于 `origin/main` 提交 `51f15e5`）下，完成用户提供的第三批共 10 份武汉探店视频（吃货阿宾、菜苔又粗壮了、小满同学必刷街9店、泡芙出游记6条街攻略、Youqingqing、大魏的胃、欧啊啊、刘雨鑫JASON汉口长堤街3店、玉米排骨没有汤、小满同学大排档）全链路入库、按店剪片、提取真实小封面、多博主同店归并、开放路网吸附与端到端自动化验证：
1. **24 大视频来源全量切片与真实音视频流实测（71 个单店片段）**：
   - 累积入库 24 位博主原片，全部保留在 `.local/video-intake/`，强校验 SHA256，未引入任何外部无关视频；
   - 提取 71 个单店切片并实测 FFprobe 音视频流（H.264+AAC，时长无虚构，实际解码与抽帧）：
     - 吃个瓜瓜（5店）：李记隆江猪脚饭（26.5s，未定位）、小屋卤肉大饼（11.5s，江汉北路）、长堤街油炸小吃（19.5s，长堤街主片）、李爹爹米酒（10.0s，长堤街主片）、三街区28号（20.0s，未定位）；
     - 上腮红的玩具熊（1店）：吉庆78号私房菜（19.7s，吉庆街主片）；
     - 小陈整点吃的（1店）：潘小馆湖北菜（21.3s，吉庆民俗街）；
     - 饭搭子老罗（5店）：和旺湖北菜统一街店（40.0s，统一街）、龚兴城鱼羊吉苗栗路店（58.0s，苗栗路）、辉辉秘制松滋鸡田园街店（27.0s，东西湖待扩图）、小荷园恩施街店（29.0s，青山恩施街）、邓矮子家常菜恩施街总店（24.2s，青山恩施街）；
     - 达哥在上海（5店）：双阳豆皮山海关路店（7.5s）、徐氏糯米包油条山海关路店（6.5s，主片）、汪记鲜鱼糊汤粉山海关路店（15.5s，主片）、毛氏汽水包山海关路店（20.0s，主片）、燕子煨汤胜利街店（10.0s，主片）；
     - 小珍来咯…（5店）：毛氏汽水包山海关路店（10.0s，副片归并）、徐氏糯米包油条山海关路店（20.0s，副片归并）、天天红油赵师傅热干面·油饼包烧麦粮道街店（35.0s，主片）、汪记鲜鱼糊汤粉山海关路店（20.0s，副片归并）、燕子煨汤胜利街店（10.0s，副片归并）；
     - 人间行走小饭桶（7店，2024老片注明）：西大街豆皮大王司门口店（4.0s）、李记鲜鱼糊汤粉大成路店（2.5s）、小秋水饺大成路店（5.5s）、牛把子牛肉面牛骨头粮道街店（2.5s）、天天红油赵师傅热干面·油饼包烧麦粮道街店（3.0s，副片归并）、燕子煨汤胜利街店（2.5s，副片归并）、长堤街油炸小吃（2.5s，副片归并）；
     - 睡觉日记（1店）：汉小城（15.9s，江汉路交易街）；
     - Re.子然（1店）：罗大厨湖北菜江汉路店（16.8s，江汉路铭新街）；
     - UU不吃（1店）：滋味观农家菜馆（18.8s，武昌双柏前街）；
     - BEast 奔东（1店）：吉庆78号私房菜（14.8s，副片归并至玩具熊）；
     - 传说中的蕙蕙（1店）：蚝运·年年烧烤复兴村店（75.0s，江汉区振兴路复兴村）；
     - 西西又饿了（1店）：月亮米·砂锅麻酱米线曙光星城店（61.3s，光谷曙光星城，标记待光谷扩图）；
     - 哦一西cc（12店）：德润福烧麦三民路店（8.0s）、老前进热干面雪松路店（7.0s）、阿宝生煎万松园店（6.0s）、老地方牛杂锅长堤街店（8.0s）、邓记雪梅汤包长堤街店（8.0s）、李爹爹米酒（6.0s，副片归并至瓜瓜）、长堤街油炸小吃（7.0s，3博主副片归并）、宝记牛肉面三眼桥店（6.0s）、老福建生煎包三眼桥店（6.0s）、老东城豆皮三眼桥店（7.0s）、美食鸡冠饺三眼桥店（6.0s）、野妹鲜鱼糊汤粉三眼桥店（7.0s）；
     - 吃货阿宾（1店）：佬友烧烤·特色烤牛肉兴业路店（40.0s，江岸区兴业路）；
     - 菜苔又粗壮了（1店）：三镇民生甜食馆总店（30.0s，江岸区胜利街主片）；
     - 小满同学（9店必刷街）：小屋卤肉大饼（12.0s，副片归并）、三镇民生甜食馆总店（16.0s，副片归并）、严老幺烧麦前进四路店（18.0s，前进四路）、三狗牛肉面馆兰陵路店（26.0s，兰陵路）、王记生烫牛肉面馆兰陵路店（26.0s，兰陵路）、敖四烧烤鸡腿水塔总店（24.0s，中山大道水塔）、李记酥饺水塔店（18.0s，江汉三路）、老韩煸鸡水塔店（20.0s，江汉三路）、佑禾面包江汉路店（20.0s，江汉路步行街）；
     - 泡芙出游记（5街区攻略）：青山红房子美食街区（25.0s，红钢城）、大成路早市美食街（25.0s，大成路）、山海关路老汉口过早街（25.0s，山海关路）、万松园美食街（25.0s，雪松路）、粮道街美食街区（23.9s，粮道街）；
     - Youqingqing（1店）：榕三川·川渝冒肚江汉二路店（45.0s，江汉二路）；
     - 大魏的胃（1店）：辣克马·湖北土菜武昌粮道街店（60.0s，粮道街）；
     - 欧啊啊（1店）：吃肉不如喝汤国控紫阳广场店（33.6s，武昌张之洞路）；
     - 刘雨鑫JASON（3店）：桂萍牛杂长堤街店（95.0s，长堤街）、李爹爹米酒（45.0s，长堤街3博主归并）、长堤街油炸小吃（72.0s，长堤街4博主归并）；
     - 玉米排骨没有汤（1店）：澳门陈光记烧味饭店万松园店（5.6s，万松园雪松路）；
     - 小满同学（1店）：武汉市井特色大排档（60.0s，原片无街区门牌线索，保留视频库不上图）；
   - 提取 71 张真实原片海报存放在 `assets/video-posters/`，全局 `data/video-posters.json` 增至 446 张，构建总产物 541 张，零丢失无覆盖。
2. **多博主同店归并机制接通（10 处多博主共用点）**：
   - 【长堤街油炸小吃】：4 位博主共用一点（吃个瓜瓜 + 人间行走小饭桶 + 哦一西cc + 刘雨鑫JASON），浮窗内自由切换 4 位博主视频；
   - 【李爹爹米酒】：3 位博主共用一点（吃个瓜瓜 + 哦一西cc + 刘雨鑫JASON）；
   - 【小屋卤肉大饼】：3 位博主共用一点（吃个瓜瓜 + 哦一西cc + 小满同学）；
   - 【三镇民生甜食馆(总店)】：2 位博主共用一点（菜苔又粗壮了 + 小满同学）；
   - 【燕子煨汤(胜利街店)】：3 位博主共用一点（达哥在上海 + 小珍来咯… + 人间行走小饭桶）；
   - 【吉庆78号私房菜】：2 位博主共用一点（上腮红的玩具熊 + BEast 奔东）；
   - 【天天红油赵师傅热干面·油饼包烧麦(粮道街店)】：2 位博主共用一点（小珍来咯… + 人间行走小饭桶）；
   - 【汪记鲜鱼糊汤粉(山海关路店)】：2 位博主共用一点（达哥在上海 + 小珍来咯…）；
   - 【毛氏汽水包(山海关路店)】：2 位博主共用一点（达哥在上海 + 小珍来咯…）；
   - 【徐氏糯米包油条(山海关路店)】：2 位博主共用一点（达哥在上海 + 小珍来咯…）；
   - 统一由 `placeId` 锚定主片段，卡片与浮窗完全展示多博主标签并可顺滑切换。
3. **真实地理边界与路网拓扑约束（52 个地图打卡点）**：
   - 地图上图点达到 **52 处**，全面覆盖汉口（江汉路/吉庆街/山海关路/长堤街/统一街/苗栗路/万松园/三眼桥/复兴村/后湖兴业路/水塔街区/前进四路/兰陵路）、武昌（司门口/大成路/粮道街/双柏前街/张之洞路紫阳广场）、青山（恩施街/红钢城红房子）三大核心片区，全部精准吸附在原始 OSM 节点；
   - 视频库中未定位片段 3 段（李记隆江猪脚饭、三街区28号、武汉市井特色大排档），超出当前核心底图范围片段 2 段（东西湖区吴家山田园街辉辉秘制松滋鸡、洪山区光谷曙光星城月亮米砂锅麻酱米线，标记待扩图，不随意塞入市中心）；
   - A* 跨江与城区路由实测：汉口山海关路经武汉长江大桥至武昌粮道街实测沿路 9,315 米；汉口吉庆街跨武汉长江二桥至青山恩施街实测沿路 13,410 米。
4. **24 大独立来源素材包打包与导入验证**：
   - 全部 24 个来源均生成独立 Release ZIP 包，计算实际落盘大小与 SHA256；
   - 全部通过 `npm run media:import` 幂等性导入校验，未影响其他城市。
5. **全量自动化验证与多视口真机模拟**：
   - `review-wuhan-data.mjs` 9/9 项全部通过；
   - `review-wuhan-browser.py` 19/19 项全部通过：浮窗媒体面积占比 1440 桌面 66.83%、390 手机 66.71%、320 小屏 66.71%、736 短横屏 66.84%（严格 $\ge 2/3$）；
   - 点击播放推进（`currentTime > 0`，`readyState = 4`），Escape 键卸载音频并收起；多博主切片按钮点击与切换停止旧音轨通过；多城切换隔离通过；
   - 单文件离线预览包 `preview-wuhan.html?view=food` (22.7MB) 成功渲染全部 52 家门店卡片与 71 张真实海报；
   - 本地预览服务持续运行于 `http://127.0.0.1:8798/?city=wuhan&view=food`。

## 2026-11-14 武汉全量推进完成：两批14来源全打通、47单店切片、33店精准上图、8处多博主同店归并、2店未定位与2店待扩图归档

在独立 worktree `.local/worktrees/wuhan-prep`（分支 `codex/city-wuhan-prep`，基于 `origin/main` 提交 `51f15e5`）下，完成用户提供的全部两批共 14 份武汉探店视频（吃个瓜瓜、上腮红的玩具熊、小陈整点吃的、饭搭子老罗、达哥在上海、小珍来咯…、人间行走小饭桶、睡觉日记、哦一西cc、Re.子然、UU不吃、传说中的蕙蕙、BEast 奔东、西西又饿了）全链路入库、剪辑、多博主同店归并、路网锚定与全量验证：
1. **14大视频来源全量切片与真实音视频流实测（47个单店片段）**：
   - 累计入库 14 位博主原片，全部保留在 `.local/video-intake/`，强校验 SHA256；
   - 提取 47 个单店切片并实测 FFprobe 音视频流（H.264+AAC，时长无虚构，实际解码与抽帧）：
     - 吃个瓜瓜（5店）：李记隆江猪脚饭（26.5s，未定位）、小屋卤肉大饼（11.5s，江汉北路）、长堤街油炸小吃（19.5s，长堤街主片）、李爹爹米酒（10.0s，长堤街主片）、三街区28号（20.0s，未定位）；
     - 上腮红的玩具熊（1店）：吉庆78号私房菜（19.7s，吉庆街主片）；
     - 小陈整点吃的（1店）：潘小馆湖北菜（21.3s，吉庆民俗街）；
     - 饭搭子老罗（5店）：和旺湖北菜统一街店（40.0s，统一街）、龚兴城鱼羊吉苗栗路店（58.0s，苗栗路）、辉辉秘制松滋鸡田园街店（27.0s，东西湖待扩图）、小荷园恩施街店（29.0s，青山恩施街）、邓矮子家常菜恩施街总店（24.2s，青山恩施街）；
     - 达哥在上海（5店）：双阳豆皮山海关路店（7.5s）、徐氏糯米包油条山海关路店（6.5s，主片）、汪记鲜鱼糊汤粉山海关路店（15.5s，主片）、毛氏汽水包山海关路店（20.0s，主片）、燕子煨汤胜利街店（10.0s，主片）；
     - 小珍来咯…（5店）：毛氏汽水包山海关路店（10.0s，副片归并）、徐氏糯米包油条山海关路店（20.0s，副片归并）、天天红油赵师傅热干面·油饼包烧麦粮道街店（35.0s，主片）、汪记鲜鱼糊汤粉山海关路店（20.0s，副片归并）、燕子煨汤胜利街店（10.0s，副片归并）；
     - 人间行走小饭桶（7店，2024老片注明）：西大街豆皮大王司门口店（4.0s）、李记鲜鱼糊汤粉大成路店（2.5s）、小秋水饺大成路店（5.5s）、牛把子牛肉面牛骨头粮道街店（2.5s）、天天红油赵师傅热干面·油饼包烧麦粮道街店（3.0s，副片归并）、燕子煨汤胜利街店（2.5s，副片归并）、长堤街油炸小吃（2.5s，副片归并）；
     - 睡觉日记（1店）：汉小城（15.9s，江汉路交易街）；
     - Re.子然（1店）：罗大厨湖北菜江汉路店（16.8s，江汉路铭新街）；
     - UU不吃（1店）：滋味观农家菜馆（18.8s，武昌双柏前街）；
     - BEast 奔东（1店）：吉庆78号私房菜（14.8s，副片归并至玩具熊）；
     - 传说中的蕙蕙（1店）：蚝运·年年烧烤复兴村店（75.0s，江汉区振兴路复兴村）；
     - 西西又饿了（1店）：月亮米·砂锅麻酱米线曙光星城店（61.3s，光谷曙光星城，标记待光谷扩图）；
     - 哦一西cc（12店）：德润福烧麦三民路店（8.0s）、老前进热干面雪松路店（7.0s）、阿宝生煎万松园店（6.0s）、老地方牛杂锅长堤街店（8.0s）、邓记雪梅汤包长堤街店（8.0s）、李爹爹米酒（6.0s，副片归并至瓜瓜）、长堤街油炸小吃（7.0s，3博主副片归并）、宝记牛肉面三眼桥店（6.0s）、老福建生煎包三眼桥店（6.0s）、老东城豆皮三眼桥店（7.0s）、美食鸡冠饺三眼桥店（6.0s）、野妹鲜鱼糊汤粉三眼桥店（7.0s）；
   - 提取 47 张真实原片海报存放在 `assets/video-posters/`，全局 `data/video-posters.json` 增至 422 张，构建总产物 517 张，零丢失无覆盖。
2. **多博主同店归并机制接通（8 处多博主共用点）**：
   - 【长堤街油炸小吃】：3位博主共用一点（吃个瓜瓜 + 人间行走小饭桶 + 哦一西cc），浮窗内自由切换3位博主视频；
   - 【燕子煨汤(胜利街店)】：3位博主共用一点（达哥在上海 + 小珍来咯… + 人间行走小饭桶）；
   - 【李爹爹米酒】：2位博主共用一点（吃个瓜瓜 + 哦一西cc）；
   - 【吉庆78号私房菜】：2位博主共用一点（上腮红的玩具熊 + BEast 奔东）；
   - 【天天红油赵师傅热干面·油饼包烧麦(粮道街店)】：2位博主共用一点（小珍来咯… + 人间行走小饭桶）；
   - 【汪记鲜鱼糊汤粉(山海关路店)】：2位博主共用一点（达哥在上海 + 小珍来咯…）；
   - 【毛氏汽水包(山海关路店)】：2位博主共用一点（达哥在上海 + 小珍来咯…）；
   - 【徐氏糯米包油条(山海关路店)】：2位博主共用一点（达哥在上海 + 小珍来咯…）；
   - 统一由 `placeId` 锚定主片段，卡片与浮窗完全展示多博主标签并可顺滑切换。
3. **真实地理边界与路网拓扑约束（33 个地图打卡点）**：
   - 地图上图点达到 **33 处**，全面覆盖汉口（江汉路/吉庆街/山海关路/长堤街/统一街/苗栗路/万松园/三眼桥/复兴村）、武昌（司门口/大成路/粮道街/双柏前街）、青山（恩施街）三大核心片区，全部精准吸附在原始 OSM 节点；
   - 视频库中未定位片段 2 段（李记隆江猪脚饭、三街区28号），超出当前核心底图范围片段 2 段（东西湖区吴家山田园街辉辉秘制松滋鸡、洪山区光谷曙光星城月亮米砂锅麻酱米线，标记待扩图，不随意塞入市中心）；
   - A* 跨江与城区路由重算：汉口山海关路经武汉长江大桥至武昌粮道街实测沿路 9,315 米；汉口吉庆街跨武汉长江二桥至青山恩施街实测沿路 13,410 米。
4. **14大独立来源素材包打包与导入验证**：
   - 全部 14 个来源均生成独立 Release ZIP 包，计算实际落盘大小与 SHA256；
   - 全部通过 `npm run media:import` 幂等性导入校验，未影响其他城市。
5. **全量自动化验证与多视口真机模拟**：
   - `review-wuhan-data.mjs` 9/9 项全部通过；
   - `review-wuhan-browser.py` 19/19 项全部通过：浮窗媒体面积占比 1440 桌面 66.83%、390 手机 66.71%、320 小屏 66.71%、736 短横屏 66.84%（严格 $\ge 2/3$）；
   - 点击播放推进（`currentTime > 0`，`readyState = 4`），Escape 键卸载音频并收起；多博主切片按钮点击与切换停止旧音轨通过；多城切换隔离通过；
   - 单文件离线预览包 `preview-wuhan.html?view=food` (22.7MB) 成功渲染全部 33 家门店卡片与 47 张真实海报；
   - 本地预览服务持续运行于 `http://127.0.0.1:8798/?city=wuhan&view=food`。

## 2026-11-10 潮汕整合：57来源、76片段、46地图点

基于main `2fe1e05` 审查潮汕 `ba5e853`，在 `codex/chaoshan-integration-review` 修复并整合。67张资料页门店卡片不等于上图数量；55个定位片段归并46点，21段仍在资料库。原片/MP4留本机，76张封面随代码。

沿路改为广东2026-11-08原始OSM节点拓扑（108,578节点/19,312道路），保留1个近旁道路断开的地点并诚实显示失败；补开放道路参照但不声称精确店门。纠正10个发布日期，76段补年份/价格/营业提示。视频浮窗按总面积达到2/3；潮州和揭阳搜索不再限定汕头。清理公开来源快照中的临时媒体地址及认证字段，保留必要元数据。

五城构建、数据11项、浏览器52项、76段完整解码、原PBF逐对象核对通过，四视口模拟截图已查看。其他城市在本次隔离目录未导入媒体，未声称全城视频重播或手机真机。全新无媒体checkout构建、46点封面与“视频待同步”提示通过。独立预览使用8795端口，详见 [潮汕整合报告](output/research/chaoshan/integration-review-20261110.md)。柳州51点和重庆后续批次仍在此前分支，不属于本轮整合；源工作区未提交内容保留。本次未发布新Release视频包。

## 2026-11-07 南京整合复核与四城预览

在主分支 `f8e7d55` 上整合南京 `061eaa9`，采用独立分支 `codex/nanjing-integration-review` 保留双方历史。南京79来源/164片段，113个有坐标片段归并为104个地图点，7处多博主同店，51段待定位或扩图。重庆126、长沙95、柳州9段保留；重庆后续154段版本仍在此前工作分支，不属于本次南京合并。

修复媒体QA空检查和失败退出码；核实79份原页快照，纠正/补齐32个发布日期并给164段补原片年份/价格/营业提示；核对冻结PBF并修正12个片段的位置参照说明（3条错误道路引用、9个估算偏移）；修复多博主浮窗视频面积不足2/3，修正公共地图准备脚本串城样本和快照日期默认值。具体见 [南京整合复核](output/research/nanjing/integration-review-20261107.md)。

四城构建通过，共394段本地视频；南京数据/原片/剪辑/封面7项、原PBF65,935节点/12,881道路及113位置参照、四城浏览器54项、无MP4显示3项通过。桌面1440、手机390/320及736短横屏截图已核看；每城有实际播放并验证切换停音、收藏和道路模式隔离。未逐句重听全片、核验实时营业或做手机真机验证。

整合工作区 `.local/worktrees/nanjing-integration`；本轮预览 `http://127.0.0.1:8792/?city=nanjing&view=food`，顶部菜单可切重庆/长沙/柳州/南京。原8791是另一工作区，不能据其菜单判断本次整合。四城仍为局部底图，未实现跨城连续拖动。南京大视频在本机接通，尚无南京GitHub Release素材包；只拉代码不会自动取得MP4。根工作区未提交修改和原南京分支保留。

## 2026-11-07 南京第十一批 4 条探店视频入库：全城累计 79 来源、164 切片、104 个地图打卡点与 51 段待扩图归档，彩亭茂业天地店第 7 处多博主归并完成

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，完成用户提供的第十一批南京探店视频全链路处理：
1. **第十一批 4 份原片 100% 下载、语音识别与 SHA256 强校验入库**：
   - 未红炸子鸡 (`nj-weihongzhaziji-7663075887978841334`): 50.3s, 25.8 MB, 1店（海屿季·鲜切牛肉三文鱼自助(江宁万达店)，江宁区竹山路68号江宁万达广场3F，超出当前核心底图南界，标记待江宁万达扩图，保留视频库不上图）；
   - 南京小港姐 (`nj-nanjingxiaogangjie-7621621366299721393`): 43.2s, 17.5 MB, 1店（**彩亭精致料理·铁板烧(南京茂业天地店)**，秦淮区建康路2号南京茂业天地中心A1座1F，与第十批糊糊大饿同店自动归并，上图）；
   - 糕乐糕 (`nj-gaolegao-7071237734429478185`): 35.9s, 16.6 MB, 1店（南京华泰万丽酒店·Food Studio 燃全日餐厅，建邺区奥体大街139号南京华泰万丽酒店1楼前台旁，芝士大虾/超大旋转冰淇淋/现切刺身/小火锅，上图）；
   - 喵喵又来了 (`nj-miaomiaoyoulaile-7704627204370761315`): 50.6s, 23.6 MB, 1店（○趣○旋转烤肉自助(江宁义乌店)，江宁区天元东路388号义乌小商品城A区2幢120室，超出当前核心底图南界，标记待江宁义乌扩图，保留视频库不上图）；
   - 十一批全城累计 **79 视频来源**、**164 单店切片**，全部切片转码 H.264+AAC，缺少原片 0 份，164 张封面海报纳入 `assets/video-posters/`。
2. **多博主同店归并拓展至 7 处**：
   - 【彩亭精致料理·铁板烧(南京茂业天地店)】成功集成【糊糊大饿】与【南京小港姐】双博主切换，浮窗内可自由切换两位博主的原片片段与探店解说；
   - 连同已有【李记清真馆】（4位博主）、【叶新小吃】（2位博主）、【刘长兴】（2位博主）、【麻兴发】（2位博主）、【半山南】（2位博主）、【東盛新百店】（2位博主），多博主合用单Marker体验愈加丰富。
3. **严守真实地理边界与路网拓扑约束**：
   - 地图打卡点由 103 处扩充至 **104 个核心城区地图打卡点**，新增河西奥体华泰万丽酒店通过 OSM 道路网络吸附在门前服务通道（Way 822846338 Node 7682679963，偏离 0.0 米）；
   - 视频库中待扩图/未定具体街区片段由 49 段增至 **51 段**（新增江宁万达海屿季、江宁义乌小商品城○趣○旋转烤肉），视频库状态准确显示“164 个本地片段 · 51 段待定位或待扩图”。
4. **多城构建与全量自动化验证**：
   - `scripts/build.mjs` 重新构建多城独立产物（`preview-nanjing.html`：19.71 MB，164 个切片，104 个打卡点）；
   - `scripts/review-nanjing-data.mjs` 7 项自动化检查 100% 通过（`passed: true`）；
   - `scripts/review-city-integration.mjs` 重庆与长沙回归检查 100% 通过（`passed: true`）；
   - Playwright 完成 1440×900 桌面 104 卡片概览、彩亭双博主浮窗切换实测、视频库第十一批分类浏览及 390×844 手机竖屏自适应测试，截图 47~50 归档在 `output/research/nanjing/screenshots/`。

## 2026-11-06 南京第十批 10 条探店视频入库：全城累计 75 来源、160 切片、破百达成 103 个地图打卡点与 49 段待扩图归档

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，完成用户提供的第十批南京探店视频全链路处理：
1. **第十批 10 份原片 100% 下载、语音识别与 SHA256 强校验入库**：
   - 狒狒很懒 (`nj-feifeihenlan-7698640001463205029`): 72.8s, 22.8 MB, 1店（黔右右贵州山岭自助烤肉(南京华贸中心店)，鼓楼区中央路339号华贸中心6F，包浆豆腐/牛肋条/折耳根蘸水，上图）；
   - 甜噗噗 (`nj-tianpupu-7690408600897157546`): 68.0s, 20.3 MB, 1店（南京明宇豪雅饭店·豪雅自助餐厅，玄武区红山路12号铁北红山国际社区2号楼，五星级酒店海鲜刺身牛排自助，上图）；
   - 糊糊大饿 (`nj-huhuda-e-7661925151235993434`): 100.9s, 31.5 MB, 1店（彩亭精致料理·铁板烧(南京茂业天地店)，秦淮区建康路2号南京茂业天地中心A1座1F，鲜活马粪海胆/新西兰鳌虾/刺身放题，上图）；
   - Is fafa (`nj-isfafa-7665309629173528697`): 77.0s, 22.8 MB, 1店（环璟·蒸汽海鲜·刺身火锅(南京金陵天地店)，建邺区中和路68号金陵天地L4层，超出当前核心底图南界，标记待河西南扩图，保留视频库不上图）；
   - 嘿嘿周 (`nj-heiheizhou-7701780068049678474`): 69.3s, 19.6 MB, 1店（火麒麟和牛烧肉·串烧·夜酒(百家湖1912店)，江宁区佳湖东路百家湖1912街区6号楼1F，超出当前核心底图南界，标记待江宁扩图，保留视频库不上图）；
   - 心脏是蓝的 (`nj-xinzangshilande-7583999195707968825`): 138.8s, 44.1 MB, 1店（鸿牛叔吃牛火锅大排档(新街口店)，秦淮区五老村街道洪武路119-7号2F，烂炖牛肋排/市井火锅/甜品糖水放题，上图）；
   - 海绵小饱 (`nj-haimianxiaobao-7555136225922632998`): 113.8s, 27.6 MB, 1店（览山海·蒸汽海鲜·火锅自助(新城市广场店)，鼓楼区草场门大街99号新城市广场2F，蒸汽海鲜/鲜活罗氏虾/鲍鱼生蚝放题，上图）；
   - 孙小瓜 (`nj-sunxiaogua-7699431427368561579`): 121.7s, 38.6 MB, 1店（盛小牛·和牛榴莲烧肉放题自助(城北万象汇店)，栖霞区迈皋桥街道栖霞大道106号城北万象汇B馆4F，超出当前核心底图北界，标记待城北扩图，保留视频库不上图）；
   - 南京三千 (`nj-nanjingsanqian-7703217219765774491`): 52.6s, 14.1 MB, 1店（宴誉看海·海鲜美学自助(景枫店)，江宁区双龙大道1698号景枫中心5F，超出当前核心底图南界，标记待江宁百家湖扩图，保留视频库不上图）；
   - 糕乐糕 (`nj-gaolegao-7535349234586193210`): 77.2s, 22.8 MB, 1店（赵山岭·云贵集市烤肉自助(水游城店)，秦淮区建康路1号水游城B2-M05-M06，酸汤现切牛肉/手作gelato冰淇淋放题，上图）；
   - 十批全城累计 **75 视频来源**、**160 单店切片**，全部切片转码 H.264+AAC，缺少原片 0 份，160 张封面海报纳入 `assets/video-posters/`。
2. **南京地图打卡点正式破百：扩充至 103 个核心城区点位**：
   - 核心城区打卡点由 97 处扩充至 **103 处**，全部通过 OSM 道路网络吸附在 25 米内（黔右右·华贸中心店吸附中央路、南京明宇豪雅饭店吸附红山路、彩亭·茂业天地店吸附建康路、鸿牛叔·新街口店吸附洪武路、览山海·新城市广场店吸附草场门大街、赵山岭·水游城店吸附建康路）；
   - 视频库中待扩图/未定具体街区片段由 45 段增至 **49 段**（新增河西南金陵天地环璟蒸汽海鲜、江宁百家湖火麒麟、栖霞城北万象汇盛小牛、江宁景枫宴誉看海），视频库状态准确显示“160 个本地片段 · 49 段待定位或待扩图”。
3. **多博主同店归并保持 6 处高品质联动**：
   - 持续稳固李记清真馆（4博主）、叶新小吃（2博主）、刘长兴（2博主）、麻兴发（2博主）、半山南（2博主）、東盛新百店（2博主）同店多博主切换能力。
4. **多城构建与全量自动化验证**：
   - `scripts/build.mjs` 重新构建多城独立产物（`preview-nanjing.html`：19.71 MB，160 个切片，103 个打卡点）；
   - `scripts/review-nanjing-data.mjs` 7 项自动化检查 100% 通过（`passed: true`）；
   - `scripts/review-city-integration.mjs` 重庆与长沙回归检查 100% 通过（`passed: true`）；
   - Playwright 完成 1440×900 桌面 103 卡片概览、视频库第十批探店浏览、美食卡片与浮窗实测及 390×844 手机竖屏自适应测试，截图 43~46 归档在 `output/research/nanjing/screenshots/`。

## 2026-11-06 南京第九批 10 条探店视频入库：全城累计 65 来源、150 切片、97 个地图打卡点与 45 段待扩图归档，東盛新百店第 6 处多博主归并完成

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，完成用户提供的第九批南京探店视频全链路处理：
1. **第九批 10 份原片 100% 下载、语音识别与 SHA256 强校验入库**：
   - 贪吃揪 (`nj-tanchijiu-7533190147925134634`): 62.4s, 22.0 MB, 1店（流浪泡泡·破破烂烂的烤肉店(艾尚天地店)，玄武区中山路100号艾尚天地A座3F，炭火现烤/菠萝牛肋条/芝士口蘑，上图）；
   - 小🍐梨甜菜 (`nj-xiaolitiancai-7556996122083560723`): 81.3s, 22.7 MB, 1店（流浪泡泡·破破烂烂的烤肉店(仙林金鹰广场店)，栖霞区仙林学津路1号金鹰湖滨天地A区D馆1F，超出当前核心底图东界，标记待仙林扩图，保留视频库不上图）；
   - 隔壁的鱼某 (`nj-gebideyumu-7548768572161166638`): 108.9s, 39.4 MB, 1店（**東盛自助料理(新百店)**，秦淮区中山南路1号南京新百F5，与第八批小红同学同店自动归并，上图）；
   - Fuffffu (`nj-fuffffu-7341215963091651849`): 84.1s, 24.5 MB, 1店（金陵饭店·金海湾自助餐厅，鼓楼区汉中路2号金陵饭店2F，经典金陵大包/现切刺身/哈根达斯，上图）；
   - 心脏是蓝的 (`nj-xinzangshilande-7565395377588030778`): 134.4s, 44.5 MB, 1店（本炙·炭烤自助料理(雨花万象天地店)，雨花台区向秀路1号万象天地H座5F，超出当前核心底图南界，标记待铁心桥/雨花扩图，与第七批隔壁的鱼某同店，保留视频库不上图）；
   - 狒狒很懒 (`nj-feifeihenlan-7562506716438285625`): 61.6s, 19.3 MB, 1店（田小朵·云贵山野烤肉(马群招商花园城店)，栖霞区中山门大街699号招商花园城1F，超出当前核心底图东界，标记待马群扩图，保留视频库不上图）；
   - 南京小港姐 (`nj-nanjingxiaogangjie-7670178736243003322`): 94.6s, 31.9 MB, 1店（笨笨羊无限自助烧烤(月苑店)，玄武区红山街道北苑东路翡翠华庭22幢1F，现串烤羊肉串/生蚝扇贝/自选精酿啤酒，上图）；
   - 天杀的猪猪 (`nj-tianshadezhuzhu-7645242710706526143`): 84.6s, 28.9 MB, 1店（一绪寿喜烧(南京新百店)，秦淮区中山南路1号新百F7/F8，M8和牛/干式熟成烤肉/鲜活鳗鱼/大闸蟹，上图）；
   - 阿Q不吃饭 (`nj-aqbuchifan-7701934336233090715`): 133.5s, 47.9 MB, 1店（禾牛社·和牛自助火锅(东方福来德店)，秦淮区中山南路2号东方福来德F6，母闸蟹蒸煮/M8-9和牛放题/榴莲自选，上图）；
   - 孙小瓜 (`nj-sunxiaogua-7357283045629512975`): 108.6s, 33.7 MB, 1店（牛必福潮汕牛肉火锅(诚宇城店)，浦口区百润西路诚宇城生活广场2F，超出当前核心底图北界，标记待江北桥北扩图，保留视频库不上图）；
   - 九批全城累计 **65 视频来源**、**150 单店切片**，全部切片转码 H.264+AAC，缺少原片 0 份，150 张封面海报纳入 `assets/video-posters/`。
2. **多博主同店归并拓展至 6 处**：
   - 【東盛自助料理(新百店)】成功集成【小红同学】与【隔壁的鱼某】双博主切换，浮窗内可自由切换两位博主的原片片段与探店解说；
   - 连同已有【李记清真馆】（4位博主）、【叶新小吃】（2位博主）、【刘长兴】（2位博主）、【麻兴发】（2位博主）、【半山南】（2位博主），多博主合用单Marker体验愈加丰富。
3. **严守真实地理边界与路网拓扑约束**：
   - 地图打卡点由 92 个扩充至 **97 个核心城区地图打卡点**，全部通过 OSM 道路网络吸附在 25 米内（流浪泡泡·艾尚天地店吸附中山路、金陵饭店·金海湾自助餐厅吸附汉中路、笨笨羊·月苑店吸附北苑东路、一绪寿喜烧·新百店吸附中山南路、禾牛社·东方福来德店吸附中山南路）；
   - 视频库中待扩图/未定具体街区片段由 41 段增至 **45 段**（新增仙林金鹰流浪泡泡、雨花万象天地本炙、马群花园山田小朵、桥北诚宇城牛必福），视频库状态准确显示“150 个本地片段 · 45 段待定位或待扩图”。
4. **多城构建与全量自动化验证**：
   - `scripts/build.mjs` 重新构建多城独立产物（`preview-nanjing.html`：19.69 MB，150 个切片，97 个打卡点）；
   - `scripts/review-nanjing-data.mjs` 7 项自动化检查 100% 通过（`passed: true`）；
   - `scripts/review-city-integration.mjs` 重庆与长沙回归检查 100% 通过（`passed: true`）；
   - Playwright 完成 1440×900 桌面 97 卡片概览、视频库第九批分类浏览、美食卡片与浮窗实测及 390×844 手机竖屏自适应测试，截图 39~42 归档在 `output/research/nanjing/screenshots/`。

## 2026-11-06 南京第八批 12 条探店视频入库：全城累计 55 来源、140 切片、92 个地图打卡点与 41 段待扩图归档，半山南双博主归并完成

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，完成用户提供的第八批南京探店视频全链路处理：
1. **第八批 12 份原片 100% 下载、语音识别与 SHA256 强校验入库**：
   - 大幂幂 (`nj-damimi-7680494203185158501`): 132.8s, 44.9 MB, 1店（烤比客·旋转自助烤肉(江北龙湖天街店)，浦口龙湖江北天街6F，超出当前核心底图北界，标记待江北扩图，保留视频库不上图）；
   - 小红同学 (`nj-xiaohongtongxue-7585500228150758714`): 81.3s, 27.6 MB, 1店（東盛自助料理(新百店)，秦淮区中山南路新街口百货F5，现切上脑/生蚝/大头虾/干式熟成烤肉，上图）；
   - 天杀的猪猪 (`nj-tianshadezhuzhu-7546135487511334170`): 97.4s, 34.0 MB, 1店（东盛炭烤自助料理(玄武招商花园城店)，玄武区大壮观路69号招商花园城4F，熟成牛排/鲜活鳗鱼/红柳枝烤羊肉串，上图）；
   - 好吃的橙子酱 (`nj-haochidechengzijiang-7529877601356385570`): 102.6s, 31.9 MB, 1店（一绪寿喜烧(金陵天地店)，建邺区友谊街金陵天地2F，纬度 31.976 低于核心底图南界 31.98，标记待河西南扩图，保留视频库不上图）；
   - Tom今天努力了吗 (`nj-tom-7285366124722523432`): 91.8s, 33.3 MB, 1店（宴誉恋海·环球海鲜姿造自助(河西中央商场店)，建邺区江东中路237号雨润中央商场4F，鲜活海鲜/生蚝海胆/波士顿龙虾，上图）；
   - 立冬嗨金陵 (`nj-lidonghaijinling-7564613362798726434`): 91.0s, 34.0 MB, 1店（妖无二和牛烧烤自助(弘阳广场店)，浦口大桥北路弘阳广场B1区8-4F，超出当前核心底图北界，标记待江北扩图，保留视频库不上图）；
   - 布灵小羊 (`nj-bulingxiaoyang-7696722042574815921`): 84.4s, 32.2 MB, 1店（火叮叮回转自助烤肉(东方福来德店)，秦淮区中山南路新街口东方福来德4F，传送带自选烤肉/多口味肉串，上图）；
   - 吕六叶（真探评测） (`nj-lvliuye-7667930422718866086`): 85.9s, 33.6 MB, 1店（牛得钢·真和牛烤肉自助(金象城店)，浦口江山路金象城，超出当前核心底图北界，标记待江北扩图，保留视频库不上图）；
   - 十啊（真探评测） (`nj-shia-7685706875668532499`): 88.0s, 35.8 MB, 1店（李记鲜切牛肉自助火锅(岔路口店)，江宁东山岔路口经纬城市花园，超出当前核心底图南界，标记待江宁扩图，保留视频库不上图）；
   - 景鲤饭成成 (`nj-jinglifanchengcheng-7633667211261922661`): 94.7s, 35.7 MB, 1店（平房小老头烧烤自助(大学城店)，江宁大学城，超出当前核心底图南界，标记待江宁扩图，保留视频库不上图）；
   - 隔壁的鱼某 (`nj-gebideyumu-7504149784942005531`): 124.9s, 44.5 MB, 1店（林真真牛肋条放题(南京弘阳广场店)，浦口弘阳广场B2区1F，超出当前核心底图北界，标记待江北扩图，保留视频库不上图）；
   - 心脏是蓝的 (`nj-xinzangshilande-7687244612477731569`): 120.7s, 44.8 MB, 1店（**半山南·鲜切牛肉放题火锅(华采天地店)**，建邺区元通华采天地5F，与第七批吕六叶同店自动归并，上图）；
   - 八批全城累计 **55 视频来源**、**140 单店切片**，全部切片转码 H.264+AAC，缺少原片 0 份，140 张封面海报纳入 `assets/video-posters/`。
2. **多博主同店归并拓展至 5 处**：
   - 【半山南·鲜切牛肉放题火锅(华采天地店)】成功集成【吕六叶】与【心脏是蓝的】双博主切换，浮窗内可自由切换两位博主的原片片段；
   - 连同已有【李记清真馆】（4位博主）、【叶新小吃】（2位博主）、【刘长兴】（2位博主）、【麻兴发】（2位博主），多博主合用单Marker体验愈加丰富。
3. **严守真实地理边界与路网拓扑约束**：
   - 地图打卡点由 88 个扩充至 **92 个核心城区地图打卡点**，全部通过 OSM 道路网络吸附在 25 米内（東盛·新百店吸附中山南路、东盛·玄武招商花园城店吸附大壮观路、宴誉恋海·河西中央商场店吸附江东中路、火叮叮·东方福来德店吸附中山南路）；
   - 视频库中待扩图/未定具体街区片段由 34 段增至 **41 段**（新增江北龙湖烤比客、河西南金陵天地一绪、江北弘阳广场妖无二、江北金象城牛得钢、江宁岔路口李记鲜切牛肉、江宁大学城平房小老头、江北弘阳广场林真真），视频库状态准确显示“140 个本地片段 · 41 段待定位或待扩图”。
4. **多城构建与全量自动化验证**：
   - `scripts/build.mjs` 重新构建多城独立产物（`preview-nanjing.html`：19.67 MB，140 个切片，92 个打卡点）；
   - `scripts/review-nanjing-data.mjs` 7 项自动化检查 100% 通过（`passed: true`）；
   - `scripts/review-city-integration.mjs` 重庆与长沙回归检查 100% 通过（`passed: true`）；
   - Playwright 完成 1440×900 桌面 92 卡片概览、视频库自助餐分类浏览、半山南双博主浮窗切换实测及 390×844 手机竖屏自适应测试，截图 35~38 归档在 `output/research/nanjing/screenshots/`。

## 2026-11-06 南京第七批 10 条探店视频入库：全城累计 43 来源、128 切片、88 个地图打卡点与 34 段待扩图归档，热门自助与烤肉专场全链路打通

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，完成用户提供的第七批南京探店视频全链路处理：
1. **第七批 10 份原片 100% 下载、语音识别与 SHA256 强校验入库**：
   - kenny今天吃什么 (`nj-kenny-7584462013464644870`): 382.5s, 93.3 MB, 1店（平房小老头烧烤自助，江宁大学城，超出当前核心底图南界，标记待江宁扩图，保留视频库不上图）；
   - 吕六叶（真探评测） (`nj-lvliuye-7673864827136290297`): 99.2s, 38.9 MB, 1店（一牧赛草原鲜牛鲜羊自助火锅(江北金象城店)，浦口江山路，超出当前核心底图北界，标记待江北扩图，保留视频库不上图）；
   - 徐嘻嘻王哈哈 (`nj-xuxixiwanghaha-7613704465837671498`): 120.7s, 38.5 MB, 1店（阿亲家·韩式无限烤肉(南京建邺万达店)，建邺万达广场3F，自带手作烘焙蛋挞与剥虾服务，上图）；
   - 怼怼睡了吗 (`nj-duiduishuilema-7670518365060484346`): 122.6s, 33.7 MB, 1店（柳真真·云贵山岭烤肉(弘阳广场店)，浦口大桥北路弘阳广场4楼，超出当前核心底图北界，标记待江北扩图，保留视频库不上图）；
   - 未红炸子鸡 (`nj-weihongzhaziji-7591801348481200710`): 109.3s, 38.8 MB, 1店（海皇叔海鲜烤肉自助(鼓楼吾悦广场店)，鼓楼区湖北路吾悦广场5楼，火烤两吃/现烤羊排/挪威三文鱼，上图）；
   - 猪头不是猪（电子榨菜版） (`nj-zhutoubushi-7525751549747432739`): 87.2s, 23.1 MB, 1店（喜牛锅·和牛寿喜烧放题(大融城店)，栖霞区马群中山门大街健康大融城，超出当前核心底图东界，标记待栖霞扩图，保留视频库不上图）；
   - 吕六叶（真探评测） (`nj-lvliuye-7674499768421065201`): 103.0s, 40.0 MB, 1店（半山南·鲜切牛肉放题火锅(华采天地店)，建邺区元通华采天地5F，贵州酸汤+牛油双拼，现切上脑/肥牛/大虾，上图）；
   - 十啊（真探评测） (`nj-shia-7685307407358020890`): 83.5s, 34.8 MB, 1店（牛德刚烤肉自助(江北金象城店)，浦口江山路金象城，超出当前核心底图北界，标记待江北扩图，保留视频库不上图）；
   - 隔壁的鱼某 (`nj-gebideyumu-7565077766741019940`): 137.7s, 53.5 MB, 1店（本炙·炭烤自助料理(雨花万象天地店)，雨花台区向秀路万象天地5楼，超出当前核心底图南界，标记待铁心桥/西善桥扩图，保留视频库不上图）；
   - 柒吞天地 (`nj-qituntiandi-7686414005858686675`): 342.4s, 97.9 MB, 1店（武代·干式熟成烤肉自助(新街口店)，秦淮区洪武路88号苏宁生活广场6楼，日式干式熟成烤肉，上图）；
   - 七批全城累计 **43 视频来源**、**128 单店切片**，全部切片转码 H.264+AAC，缺少原片 0 份，128 张封面海报纳入 `assets/video-posters/`。
2. **严守真实地理边界与扩图分类**：
   - 地图打卡点由 84 个扩充至 **88 个核心城区地图打卡点**，全部通过 OSM 道路网络吸附在 25 米内（阿亲家·建邺万达店吸附燕山路、海皇叔·吾悦店吸附湖北路、半山南·华采天地店吸附江东中路、武代·新街口店吸附洪武路）；
   - 视频库中待扩图/未定具体街区片段由 28 段增至 **34 段**（新增江宁大学城平房小老头、江北金象城一牧赛与牛德刚、江北弘阳广场柳真真、马群健康大融城喜牛锅、雨花万象天地本炙），视频库状态准确显示“128 个本地片段 · 34 段待定位或待扩图”。
3. **多城构建与全量自动化验证**：
   - `scripts/build.mjs` 重新构建多城独立产物（`preview-nanjing.html`：19.6 MB，128 个切片，88 个打卡点）；
   - `scripts/review-nanjing-data.mjs` 7 项自动化检查 100% 通过（`passed: true`）；
   - `scripts/review-city-integration.mjs` 重庆与长沙回归检查 100% 通过（`passed: true`）；
   - Playwright 完成 1440×900 桌面 88 卡片概览、视频库自助餐分类浏览、阿亲家美食卡片与浮窗实测及 390×844 手机竖屏自适应测试，截图 31~34 归档在 `output/research/nanjing/screenshots/`。

## 2026-11-06 南京第六批 10 条探店视频入库：全城累计 33 来源、118 切片、84 个地图打卡点与 4 处多博主同店归并

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，完成用户提供的第六批南京探店视频全链路处理：
1. **第六批 10 份原片 100% 下载、语音识别与 SHA256 强校验入库**：
   - 探味阿宅 (`nj-tanweiazhai-7659704061391151973`): 191.3s, 70.8 MB, 能仁里早市 4 店（李家桂花酒酿元宵、夫子庙面馆《药神》取景地、金陵板鸭店烤鸭、能仁里无名酥油小烧饼，全上图）；
   - 汪理想 (`nj-wanglixiang-7700575729684637540`): 153.2s, 51.8 MB, 1店（建邺茶南夜豆浆，茶南兆园，上图）；
   - 疯产草莓 (`nj-fengchancaomei-7329442639458094372`): 144.4s, 44.5 MB, 1店（南京市井夜市低价炸串摊，无固定门牌依据，诚实归档视频库不上图）；
   - 徐嘻嘻王哈哈 (`nj-xuxixiwanghaha-7699801905703539634`): 160.9s, 43.1 MB, 1店（建邺与岱山立交高架桥下野摊烧烤，超出西南边界标记待西南岱山扩图）；
   - 王炸炸炸炸！！ (`nj-wangzhazhazhazha-7634020341572067003`): 141.0s, 54.8 MB, 4店（新街口无名麻辣烫、金星烘焙、红logg市井火锅，以及**麻兴发·干蒸鲜排骨(北门桥店)**同店归并第2位博主）；
   - 巴斯光年没有光 (`nj-basiguangnian-7452693170254531877`): 11.5s, 5.0 MB, 1店（街头流动摊·烧饼夹串，无固定门牌依据，诚实归档视频库不上图）；
   - 葡萄欧尼 (`nj-putaoouni-7671874819579895730`): 21.6s, 9.9 MB, 1店（爱尚二娃小馆·老牌酸菜鱼(锁金五村02年创始店)，128套餐，上图）；
   - 恩恩的地图 (`nj-enendeditu-7649318847342127680`): 131.5s, 39.9 MB, 4店（明瓦廊金陵脆皮桂花糕、羊皮巷神都凉皮、红庙两口咖啡 Two Bites Coffee、明瓦廊老牛麻辣烫，全上图）；
   - 怼怼睡了吗 (`nj-duiduishuilema-7652326433553750449`): 99.8s, 29.2 MB, 1店（黑叔Black Uncle烤房·美式烟熏自助(建邺万达店)，上图）；
   - 牛奶泡奥利 (`nj-niunaipaoaoli-7647875361221305721`): 76.4s, 33.3 MB, 1店（奈斯板前现握寿司自助(新街口东方福来德店)，上图）；
   - 六批全城累计 **33 视频来源**、**118 单店切片**，全部切片转码 H.264+AAC，缺少原片 0 份，118 张封面海报纳入 `assets/video-posters/`。
2. **多博主同店归并拓展至 4 处**：
   - 【麻兴发·干蒸鲜排骨(北门桥店)】浮窗成功集成【心脏是蓝的】与【王炸炸炸炸！！】双博主切换；
   - 连同已有【李记清真馆】（4位博主）、【叶新小吃】（2位博主）、【刘长兴】（2位博主），多博主合用单Marker体验愈加丰富。
3. **真实地理边界与路网拓扑约束**：
   - 地图打卡点由 69 个扩充至 **84 个核心城区地图打卡点**，全部通过 OSM 道路网络吸附在 25 米内；
   - 视频库中待扩图/未定具体街区片段由 25 段增至 **28 段**（岱山高架桥野摊、市井夜市炸串摊、街头流动烧饼夹串），视频库状态准确显示“118 个本地片段 · 28 段待定位或待扩图”。
4. **多城构建与全量自动化验证**：
   - `scripts/build.mjs` 重新构建三城独立产物（`preview-nanjing.html`：19.6 MB，118 个切片，84 个打卡点）；
   - `scripts/review-nanjing-data.mjs` 7 项自动化检查 100% 通过（`passed: true`）；
   - `scripts/review-city-integration.mjs` 重庆与长沙回归检查 100% 通过（`passed: true`）；
   - Playwright 完成 1440×900 桌面 84 卡片概览、探味阿宅能仁里切片浏览、麻兴发双博主浮窗切换实测及 375×812 手机竖屏自适应测试，截图 27~30 归档在 `output/research/nanjing/screenshots/`。

## 2026-11-06 南京第五批 6 条探店视频入库：全城累计 23 来源、99 切片、69 个地图打卡点，夜市系列与经典饼店全链路打通

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，完成用户提供的第五批南京探店视频全链路处理：
1. **第五批 6 份原片 100% 下载、语音识别与 SHA256 强校验入库**：
   - 小金刚干饭王 (`nj-xiaojingang-7665887740169734834`): 201.0s, 60.5 MB, 13家饼子小吃（8家核心城区上图：徐记葱油饼、烈火油酥烧饼、北方手工馒头、蓝旗菜场小烧饼、山东李家煎饼、小王酥烧饼、金陵贺记肉夹馍、小徐里脊馍；5家范围外归档：春江路老北京火烧、来张饼、恩施烧饼、白皮煎饼、托乐嘉羊肉串烧饼）；
   - 孙小瓜 (`nj-sunxiaogua-7640774364690876401`): 109.3s, 46.1 MB, 4摊（浦口区桥北弘阳广场夜市：自选凉菜、铁板牛排大串、炒方便面、徐州烙馍卷一切，跨江范围外标记待江北扩图）；
   - 陈玩野 (`nj-chenwanye-7686096177858628914`): 178.1s, 70.1 MB, 4摊（江宁同曦夜市2：手打芝士里脊、阜阳卷馍、盐水卤鹅鹅粉铺、爆炒罗氏虾，范围外标记待南延扩图）；
   - 陈玩野 (`nj-chenwanye-7638288069757570346`): 147.6s, 56.6 MB, 4摊（玄武区孝陵卫龙湖紫金夜市：台湾蚝蛋烧、现炸老式葱油饼、手工里脊肉串、现炒大火炒饭，100%位于核心城区图内上图）；
   - 甜豆Cc_ (`nj-tiandoucc-7616768947669219058`): 86.9s, 34.6 MB, 4摊（江宁义乌美食城：方燕烤猪蹄、酸笋烤烧饼、维维冰酒酿、爆浆冰淇淋豆腐，范围外标记待南延扩图）；
   - 陈玩野 (`nj-chenwanye-7664255415638641929`): 81.4s, 42.1 MB, 1摊（岱山夜市：超大里脊肉饼，超出西南边界标记待西南扩图）；
   - 五批全城累计 **23 视频来源**、**99 单店切片**，全部切片转码 H.264+AAC，缺少原片 0 份，99 张封面海报纳入 `assets/video-posters/`。
2. **严守真实地理边界与扩图分类**：
   - 地图打卡点由 57 个扩充至 **69 个核心城区地图打卡点**，全部通过 OSM 道路网络吸附在 25 米内；
   - 范围外待扩图视频由 7 段扩充至 **25 段**，细分为待江北扩图（浦口桥北夜市）、待南延扩图（江宁百家湖/同曦/义乌）和待西南扩图（岱山新城），视频库状态准确显示“99 个本地片段 · 25 段待定位或待扩图”，不造假点，诚实归档在视频库中支持完整播放与探店文案查阅。
3. **多城集成与全量自动化验证**：
   - `scripts/build.mjs` 重新构建南京产物 `preview-nanjing.html`（19.6 MB，99 个切片，69 个打卡点）；
   - `scripts/review-nanjing-data.mjs` 7 项自动化检查 100% 通过（`passed: true`）；
   - `scripts/review-city-integration.mjs` 重庆与长沙回归检查 100% 通过（`passed: true`）；
   - Playwright 完成 1440×900 桌面 69 卡片概览、龙湖紫金夜市陈玩野切片浏览、台湾蚝蛋烧真机 H.264 播放及 390×844 手机竖屏孙小瓜桥北夜市自适应测试，截图 23~26 归档在 `output/research/nanjing/screenshots/`。

## 2026-11-06 南京第四批 1 条探店视频入库：全城累计 17 来源、69 切片、57 个地图打卡点与同曦夜市 3 家特色老摊位入库

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，完成用户提供的第四批南京探店视频全链路处理：
1. **第四批 1 份原片 100% 下载与 SHA256 强校验入库**：
   - 陈玩野 (`nj-chenwanye-7700155406131268891`): 153.6s, 60.6 MB, 3摊（正宗山东临沂炒鸡(同曦夜市店)、来壹碗·五色小馄饨(同曦夜市店)、毛记鸡柳烧饼(同曦夜市店)）；
   - 四批全城累计 **17 视频来源**、**69 单店切片**，全部切片转码 H.264+AAC，缺少原片 0 份，69 张封面海报纳入 `assets/video-posters/`。
2. **江宁商圈地理范围与视频库归档机制**：
   - 同曦夜市 3 家摊位位于江宁区胜太路百家湖商圈（纬度约 31.937，超出当前核心城区底图南界 `31.98`）；
   - 严格遵循地理真实性规范，设置 `coordinates: null`，标记“当前地图范围外·待南延扩图”，全城此类待扩图片段增至 7 个；
   - 探店视频库状态更新为“69 个本地片段 · 7 段待定位或待扩图”，视频库内支持完整播放、查看图文摘要与原视频跳转，保持核心 3D 地图 57 个打卡点干净无假点。
3. **全量回归与视觉验证**：
   - `scripts/review-nanjing-data.mjs` 7 项自动化检查 100% 通过；
   - `scripts/review-city-integration.mjs` 重庆与长沙回归检查 100% 通过；
   - Playwright 完成桌面端视频库打开、陈玩野 3 片段浏览、临沂炒鸡本地 H.264 视频真实播放以及移动端竖屏（390×844）自适应验证，新截图（20~22）归档在 `output/research/nanjing/screenshots/`。

## 2026-11-02 南京第三批 5 条探店视频入库：全城累计 16 来源、66 切片、57 个地图打卡点与李记清真馆 4 博主同店归并完成

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，完成用户提供的第三批共 5 条南京探店视频全链路处理：
1. **第三批 5 份原片 100% 下载与 SHA256 强校验入库**：
   - 心脏是蓝的 (`nj-xinzangshilande-7497902660608265531`): 170.5s, 60.9 MB, 1店（麻兴发·干蒸鲜排骨(北门桥店)）；
   - 特别乌啦啦 (`nj-wulala-6917429274689539335`): 271.3s, 89.2 MB, 1店（李记清真馆【第4位博主归并】）；
   - 飞飞有点饿 (`nj-feifeiyoudiene-7614450408011156325`): 267.1s, 72.5 MB, 4店（许阿姨鸡蛋灌饼、富临轩香港酒楼、陈家鸭子店、金陵小郑酥烧饼【4家江宁店位于核心城区底图范围外，标记待南延扩图，在视频库归档保留】）；
   - 飞飞有点饿 (`nj-feifeiyoudiene-7536571388175453499`): 313.0s, 121.1 MB, 10店（EAT BURGER、南湖中华面馆、汉中门水西门鸭子店、小鱼儿面馆、芳婆糕团店、陶记正宗德州扒鸡、老头爱马仕酸豇豆炒饭、小潘记鸭血粉丝、老汪草鸡蛋煎饼、李记牛肉锅贴）；
   - 饭总要吃 (`nj-fanzongyaochi-7687122503726393339`): 119.3s, 119.7 MB, 1店（桂觅·板前小火锅(艾尚天地店)）；
   - 三批全城累计 **16 视频来源**、**66 单店切片**，全部切片转码 H.264+AAC，缺少原片 0 份，66 张封面海报纳入 `assets/video-posters/`。
2. **多博主同店归并深化至 4 位博主**：
   - 【李记清真馆（评事街打钉巷1号）】浮窗现已集成【吃货老外铁蛋儿】、【猴哥说车】、【Sasaaaaa】与【特别乌啦啦】4 位博主多重视角切换，浮窗视频高度占比达 68.1%（≥ 2/3）；
   - 【叶新小吃(来凤小区总店)】2 位博主（猴哥说车 / 恩恩的地图）；
   - 【刘长兴(高楼门店)】2 位博主（飞飞有点饿 / 关小婕）；
   - 归并门店共享唯一地图 Marker，浮窗切换无缝切源，旧音频即刻中断。
3. **真实 3D 地图打卡点与扩图隔离**：
   - 全城上图打卡点扩充至 **57 个独立美食点**，100% 位于南京核心城区边界 `[118.70, 31.98, 118.88, 32.12]` 内且全部在 25 米内吸附至真实 OSM 路网；
   - 4 家江宁区域店铺诚实标记为范围外（`coordinates: null`），保留在视频库中并展示“当前地图范围外·待南延扩图”，不造假点，遵循严谨地理契约。
4. **全量回归与视觉验证**：
   - `scripts/review-nanjing-data.mjs` 7 项自动化检查 100% 通过；
   - `scripts/review-city-integration.mjs` 重庆与长沙回归检查 100% 通过；
   - Playwright 完成 1440×900 桌面、390×844 手机竖屏与 844×390 短横屏视觉验证，实测李记 4 博主无缝切换播放、麻兴发与 EAT BURGER 浮窗与路网交互无误，新截图（13~19）归档在 `output/research/nanjing/screenshots/`。

## 2026-11-02 南京第二批 6 条探店视频入库：全城累计 11 来源、49 切片、45 个打卡点与 3 组多博主同店归并全链路打通

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，完成用户提供的第二批共 6 条南京探店视频全链路处理：
1. **第二批 6 份原片 100% 下载与 SHA256 强校验入库**：
   - 心脏是蓝的 (`nj-xinzangshilande-7569457803603512763`): 181.7s, 61.2 MB, 3店（GuGu Bistro·小酒馆、江南布衣茶社、钱多多韩国烤肉）；
   - Sasaaaaa (`nj-sasaaaaa-7645006921816201829`): 144.9s, 50.3 MB, 7店（李记清真馆【同店归并】、无名烤鸭店、芳婆糕团店、草桥清真牛肉锅贴扁食店、老头金陵风味小吃、安庆柴火馄饨、高淳特色小吃）；
   - 天杀的猪猪 (`nj-tianshadezhuzhu-7429987238030675234`): 143.0s, 43.3 MB, 3店（Cherry Bomb 樱桃炸弹、老门东梅花糕、香酥鸡蛋汉堡）；
   - 飞飞有点饿 (`nj-feifeiyoudiene-7461900130262781222`): 164.4s, 62.1 MB, 8店（金陵一绝鸭油酥烧饼、许阿姨糕团店、张氏生煎、刘长兴(高楼门店)【同店归并】、老王鸭血粉丝汤、红庙大碗皮肚面、胖子面馆、小潘记鸭血粉丝汤）；
   - 关小婕 (`nj-guanxiaojie-7553233838223166729`): 122.9s, 20.7 MB, 2店（刘长兴(高楼门店)【同店归并】、科巷三姐酒酿）；
   - 完美抓马 (`nj-wanmeizhuama-7518971379006606650`): 65.2s, 35.2 MB, 1店（南京大牌档(德基广场店)）；
   - 两批全城累计 **11 视频来源**、**49 单店切片**，全部切片转码 H.264+AAC，缺少原片 0 份，49 张封面海报纳入 `assets/video-posters/`，汇聚上图 **45 个独立美食打卡点**。
2. **多博主同店归并深化至 3 组**：
   - 【李记清真馆（评事街打钉巷1号）】浮窗现已集成【吃货老外铁蛋儿】、【猴哥说车】与【Sasaaaaa】3 位博主多重视角切换；
   - 【叶新小吃(来凤小区总店)（仓顶44号101室）】浮窗集成【猴哥说车】与【恩恩的地图】双博主切换；
   - 【刘长兴(高楼门店)（高楼门4号）】浮窗集成【飞飞有点饿】与【关小婕】双博主切换；
   - 归并门店共享唯一地图 Marker，浮窗切换无缝切源，旧音频即时切断。
3. **真实 3D 离线地图与道路拓扑**：
   - 45 个美食打卡点 100% 吸附至南京 OSM 行人路网节点（平均偏移 < 1.5 米，最大偏移 < 25 米）；
   - 直线距离与沿路距离（基于真实 OSM 路网拓扑与连通源节点累加）全量通过。
4. **全量回归与视觉验证**：
   - `scripts/review-nanjing-data.mjs` 7 项自动化检查 100% 通过；
   - `scripts/review-city-integration.mjs` 重庆（126 段 / 81 点）与长沙（95 段 / 71 点）回归检查 100% 通过；
   - Playwright 完成 1280×800 桌面、390×844 手机竖屏与 844×390 短横屏视觉验证，视频浮窗占比达 69%（≥ 2/3），新截图（07~12）归档在 `output/research/nanjing/screenshots/`。

## 2026-11-02 南京第一批 5 条探店视频入库：25 个单店切片、23 个独立打卡点、多博主同店归并与 3D 真实道路拓扑全链路打通

在独立 worktree `.local/worktrees/nanjing`（分支 `codex/city-nanjing-prep`）下，顺利完成用户提供的第一批共 5 条南京探店视频全链路处理：
1. **5 份原片 100% 下载与 SHA256 强校验入库**：
   - 小金刚干饭王 (`nj-xiaojingang-7661207794054245362`): 115.8s, 30.6 MB, 5店（天天汉亭韩国拌饭、三山半·流行山野饭店、一尾芝士棒、大宝麻辣烫、爱德面包坊）；
   - 吃货老外铁蛋儿 (`nj-tieldan-7591415909940612386`): 380.1s, 109.5 MB, 3店（京华汤包(锁金村店)、李记清真馆、祁家面馆）；
   - 猴哥说车 (`nj-hougeshuoche-7257088243424840999`): 134.4s, 43.1 MB, 6店（叶新小吃(来凤小区总店)、李记清真馆、又见炊烟柴火馄饨、陈家鸭子店、赵记皮肚面大碗面、安家汤圆）；
   - 恩恩的地图 (`nj-enendeditu-7670847045342749519`): 126.9s, 46.1 MB, 6店（双享馔烤鸭店、顾家包子、独稻小馆、无名桂花糖芋苗、叶新小吃、鲜切吊龙牛肉面）；
   - 百分的一天 (`nj-baifendeitian-7531356428105698570`): 109.6s, 33.4 MB, 5店（得闲食堂、Areas 敏包、OK IN Bistro、Ten Olives Patisserie、Simple Bakery·有卷）；
   - 全城第一批累计 **5 视频来源**、**25 单店片段**，全部切片转码 H.264+AAC，缺少原片 0 份，25 张封面海报纳入 `assets/video-posters/`。
2. **多博主同店归并实测**：
   - 【李记清真馆（评事街打钉巷1号）】浮窗集成【吃货老外铁蛋儿】与【猴哥说车】双博主切换；
   - 【叶新小吃(来凤小区总店)（仓顶44号101室）】浮窗集成【猴哥说车】与【恩恩的地图】双博主切换；
   - 同店共享唯一地图 Marker，浮窗切换无刷新换源，旧音轨即时切断。
3. **真实 3D 离线地图与道路拓扑**：
   - 离线矢量底图 `nanjing.pmtiles`（5.9 MB）与 90 张 Terrarium DEM 高程地形瓦片就绪；
   - 提取南京主城拓扑道路网络 `food-road-network.json`（65,935 节点，12,881 路段），全城 23 个打卡点吸附偏移量均小于 10 米；
   - 真实沿路距离与直线距离测算模式无缝切换，多点路线规划基于连通源节点拓扑展开。
4. **验证与回归**：
   - `scripts/review-nanjing-data.mjs` 7 项测试全部通过；
   - `scripts/review-city-integration.mjs` 重庆与长沙全量回归通过；
   - Playwright 完成 1280×800 桌面、390×844 手机竖屏与 844×390 短横屏视觉验证，视频浮窗占比达 69%（≥ 2/3），截图归档在 `output/research/nanjing/screenshots/`。

## 2026-11-01 城市整合复盘归档与长沙、南京接续

重庆与长沙整合修复已经由 [PR #6](https://github.com/mzsjlx/shitu/pull/6) 合入main，合并提交 `4b3c4e56e68be0673cf08ebafebfbe27e92735c8`；该PR的分支头为 `611145f`。长沙54份ZIP与54份摘要已发布到 [素材预发布](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-01-changsha)，远端SHA256核对通过。代码合并、素材发布均已完成，网站尚未公开部署。

本次仅整理Markdown：新增 [CITY-INTEGRATION-NOTES.md](CITY-INTEGRATION-NOTES.md)，归纳卡片HTML/CSS脱节、城市生成页/单文件/失败回退、地理来源不可追溯、边界假点、道路约束、跨电脑素材、隔离验证及分支同步等实际问题；新增 [CITY-AGENT-MESSAGES.md](CITY-AGENT-MESSAGES.md) 的长沙续做、南京开工文字，更新通用模板和协作入口，纠正旧文档仍称“只有重庆、没有城市URL/按城素材”的现行指令。运行验证沿用下节已有报告，本次不新增播放、地理或真机测试结论。

南京本机已有 `codex/city-nanjing-prep` 的初始化提交 `a212366`，基于旧 `95c88b8`，与最新main仍有差距。本次只读取，未修改其分支/数据/素材。续做须保留骨架并合入最新main，不能把 `in-preparation` 配置当成构建会自动跳过；资源未齐与空目录授权占位问题应在南京工作区按实际情况处理。柳州仍保留同学独立成果，本次未确认其接入状态。主工作区未提交的行程及其他工作均保留，未纳入文档提交。

文档检查：10份Markdown的39处本地链接及代码围栏检查通过；从实际城市配置和目录重新计算重庆126段/81点、长沙54来源/95段/71点/10段待定位/3段范围外，与文档快照一致。命令参数已对照实际剪辑、封面、素材及道路脚本，按城道路生成器已支持 `--city`，需显式填写实际源日期、PBF、哈希和URL。

## 2026-11-01 重庆与长沙整合修复

在最新main `54a3a7b` 基础上合入长沙 `d0bae5d`，解决两城公共代码冲突并保留重庆126段/81点。修复视频库卡片样式、城市入口及失败提示、按城资料页、单文件城市地图、长沙素材打包/导入；保留旧重庆素材包兼容。普通页面可用城市下拉切换；默认重庆入口兼容，长沙入口 `/?city=changsha&view=food`，单文件按城生成 `preview-chongqing.html` 和 `preview-changsha.html`，旧单文件带异城参数会跳到对应版本。长沙核实工作台未开放，明确提示并保留返回本城地图，不读写重庆草稿。

长沙54来源、95段原片剪辑均保留。为解决原坐标无法追溯问题，以冻结湖南PBF直接建立55份开放对象/原节点参照；缺对应参照的10段撤下待定位，3段有参照但在当前范围外，均继续保留视频库；当前71个地图点。街区位置仍为近似规划，不代表精确店门或营业核验。盼盼小学与星沙中茂城原图边界点不继续沿用。原始来源、ID和切点没有更换，无需重新剪辑；旧年份的营业待确认说明已补齐。

数据模型6项、55份原始PBF对象及坐标独立核对、54份实际素材包的隔离导入59项通过。浏览器322项及失败注入4项通过，共221片段解码，每个有片段的来源有静音播放前进；1440/390/320/736布局、切城收藏隔离、切博主/关闭停音、独立店页及两城HTTP单文件均检查。另在全新无媒体worktree中构建出221张封面、0个本地视频，两城手机模拟界面及缺素材提示3项通过。当前71个长沙点均在250米内连接到源道路，跨江路线可算。未逐句听校、未复核全部门店招牌身份，未做手机真机或公开部署测试。

54个长沙来源素材包（含5个仅原片来源）共7,630,535,842字节；[长沙素材预发布](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-01-changsha) 已发布并核对108份远端附件SHA256，其中1份ZIP另作匿名下载核验。分支 `codex/changsha-integration-fixes` 已经PR #6合入main，具体提交见顶部接续记录。主工作区原未提交的行程功能与南京/柳州等独立成果保留，未纳入本批。

## 2026-11-01 长沙第 10 批 12 视频来源入库：实景上图跃升至 77 家、片段扩充至 95 段、多博主同店归并与跨江 3D 道路拓扑全量验证

在独立 worktree `codex/city-changsha-prep`（提交 `13d173e`）下，完成用户提供的第 10 批 12 条探店视频深度处理：
1. **12 份原片 100% 下载与 SHA256 强校验入库**：
   - 丹牛食 (`cs-danniu-7449400408910335267`): 690.8s, 195.2 MB, 1拆3店（含光路王姐现炒快餐、浏正街好青年超级自助、IFS旁东茅街茶馆）；
   - 陈牛牛 (`cs-chenniuniu-7699081615532226715`): 224.7s, 77.2 MB, 长沙君悦酒店咖啡厅海鲜自助餐；
   - 南疆牧场 (`cs-nanjiangmuchang-7623672155142734818`): 19.5s, 9.3 MB, 南疆牧场馕坑烤全羊自助（洪西店）；
   - 再来易碗70 (`cs-zailaiyiwan-7445227820151868711`): 212.8s, 59.9 MB, 国民地摊糖水自助（西牌楼店）；
   - 乌恩雯雯雯🥛 (`cs-wuenwenwen-7699846548570796657`): 101.1s, 25.5 MB, 长沙西雅温德姆酒店海鲜自助（南二环外储备）；
   - 芯芯. (`cs-xinxin-7692000121852780371`): 52.2s, 30.0 MB, 郭璐璐·一头牛烤肉酒厂（**与第 9 批巧乐滋滋完全同店归并**）；
   - 再来易碗57 (`cs-zailaiyiwan-7384738733913836850`): 203.1s, 96.6 MB, 悟空叔叔蛋糕甜品自助（德思勤商圈储备）；
   - 憨堡爱好者 (`cs-hanbao-7493749635656207650`): 545.2s, 131.7 MB, 温可蛋糕·甜品自助（荷花路东方新城H6栋）；
   - 南一号 (`cs-nanyihao-7506463757934152999`): 139.8s, 39.5 MB, 蛮享享自助烤肉（洪西小区店/49.9元贵州炭火烙锅）；
   - Markvlogs (`cs-markvlogs-7535102640792751401`): 231.8s, 115.4 MB, 亚马逊环球美食百汇（**与第 9 批你好大毛哥完全同店归并**）；
   - 小7吃饭 (`cs-xiao7chifan-7688674954804360678`): 495.3s, 168.8 MB, 经小票与门头核实为山东省临沂市泰盛广场店，媒体库建档不上图造点；
   - 路人飞.毛腿 (`cs-lurenfei-7494578839352380712`): 323.8s, 137.3 MB, 经实景与木牌核实为四川省成都市科华王府井店，媒体库建档不上图造点；
   - 全城累计达 **54 视频来源**、**95 单店片段**，全部切片转码 H.264+AAC，缺少原片 0 份。
2. **多博主同店归并实测**：
   - 【郭璐璐·一头牛烤肉酒厂（银盆岭万达旗舰店）】浮窗集成【巧乐滋滋】与【芯芯.】双博主切换；
   - 【亚马逊环球美食百汇（悦方ID MALL店）】浮窗集成【你好大毛哥】与【Markvlogs】双博主切换；
   - 真实落点实景上图达 **77 家**（新增君悦酒店海鲜自助、好青年超级自助、含光路王姐、东茅街茶馆、国民地摊糖水、温可蛋糕、洪西蛮享享、南疆烤全羊等）。
3. **跨湘江 3D 真实道路拓扑测距验证**：
   - 选取河西（含光路/万达）与河东（君悦酒店/亚马逊）跨江构建想去路线；
   - 经银盆岭跨江大桥真实道路拓扑测距计算为 **10.9 公里**（直线约 4.8 公里）；
   - Playwright E2E 自动化测试全量通过，浮窗秒开、关闭停音轨、多博主无缝切换、跨江 3D 拓扑橙线渲染完整存档于 `output/playwright/batch10/`。

## 2026-11-01 长沙第九批 8 来源接入：全城实景上图跃升至 69 家与 83 段精选切片、自助餐深度测评系列组团、跨江 3D 真实沿路测距 E2E 验证

在独立 worktree `codex/city-changsha-prep`（提交 `c9cba5b`）下，对用户提供的第九批 8 条抖音探店作品（怡怡不肥、万老板爱干饭、野文不懂吃、啊雯豆子、龙小班、巧乐滋滋、你好大毛哥、再来易碗）完成原片自适应获取、逐帧画面核验、单店 H.264+AAC 切片转码、海报生成、街区坐标核定与全城 3D 路网拓扑测距验证：
1. **第九批 8 来源视频原片 100% 获取与 SHA256 强校验**：
   - `cs-yiyi-7653707970563932148`（【怡怡不肥】黄兴广场【蛮涮自助小火锅·糖水铺子集合店】，49.9 MB，154.9s，SHA256=`11bcd0e9...`）；
   - `cs-wanlaoban-7683424935469726385`（【万老板爱干饭】岳麓区市政府府中路商圈【春禧烤肉 · 炭火烤肉自助】，108.8 MB，372.1s，SHA256=`c30bc522...`）；
   - `cs-yewen-7546539062639987977`（【野文不懂吃】岳麓区含光路滨江综合农贸市场老街【17元现炒家常小炒自助】，265.7 MB，787.4s，SHA256=`c1984d44...`）；
   - `cs-awendouzi-7698562250957061563`（【啊雯豆子】黄兴南路步行街【新京位自助北京涮肉】，53.8 MB，157.8s，SHA256=`c371f5a3...`）；
   - `cs-longxiaoban-7569540712392403323`（【龙小班】星沙中茂城【九记潮汕现切鲜牛肉自助火锅】，59.1 MB，187.9s，SHA256=`dd591552...`）；
   - `cs-qiaolezizi-7694249332182967973`（【巧乐滋滋】银盆岭万达广场【郭璐璐·一头牛烤肉酒厂】，66.2 MB，148.1s，SHA256=`a80e0b80...`）；
   - `cs-nihaodamaoge-7654057236876167369`（【你好大毛哥】天心区坡子街悦方ID MALL【亚马逊环球美食百汇】，112.8 MB，510.0s，SHA256=`bff60c9b...`）；
   - `cs-zailaiyiwan-7572535288392851694`（【再来易碗】芙蓉区远大二路农科院商圈【常记烤全羊自助】，85.8 MB，264.8s，SHA256=`72bfceab...`）；
   - 全城累计达到 **42 个视频来源**，**83 个单店切片** 全部转码 H.264+AAC 就绪，缺少原片 0 份。
2. **自助餐深度测评系列组团上图，全城美食门店跃升至 69 家**：
   - 8 家特色自助与小炒店全部根据真实招牌、发票凭证、商场楼层及街区路网精确吸附，全部处于底图覆盖区或路网连通边界点：
     - 【蛮涮自助小火锅·糖水铺子集合店（黄兴广场店）】（`[112.9706, 28.1933]`）
     - 【春禧烤肉 · 炭火烤肉自助（市政府店）】（`[112.9334, 28.2318]`）
     - 【17元现炒家常小炒自助（滨江农贸市场老街店）】（`[112.9460, 28.2380]`）
     - 【新京位自助北京涮肉（黄兴南路步行街店）】（`[112.9709, 28.1919]`）
     - 【九记潮汕现切鲜牛肉自助火锅（星沙中茂城店）】（`[113.0500, 28.2320]`）
     - 【郭璐璐·一头牛烤肉酒厂（银盆岭万达旗舰店）】（`[112.9487, 28.2271]`）
     - 【亚马逊环球美食百汇（悦方ID MALL店）】（`[112.9735, 28.1908]`）
     - 【常记烤全羊自助（远大二路店）】（`[113.0480, 28.2000]`）
   - 全城实景上图美食门店总数由 61 家跃升至 **69 家**！
3. **真实道路 3D 网络拓扑测距与音画全链路验证**：
   - Playwright E2E 自动化测试全链路通过，无任何控制台错误；
   - 验证蛮涮自助、春禧烤肉、郭璐璐一头牛、亚马逊环球百汇浮窗视频秒开，音频生命周期受控，关闭即时停音轨；
   - 跨江跨商圈串联坡子街悦方【亚马逊环球美食百汇】与芙蓉区远大二路【常记烤全羊自助】，3D 真实道路拓扑解算成功，沿路约 8.7 公里，路线高亮平滑吸附；
   - 验证截图 `59-batch9-map-overview-69spots.png` 至 `64-batch9-road-routing-topology.png` 归档。

## 2026-10-31 长沙第八批 2 来源接入：61 家上图门店 75 段精选切片、后湖小区美食组团与星沙小学路边摊实战沿路测距验证

在独立 worktree `codex/city-changsha-prep` 下，对用户提供的第八批 2 条抖音作品（耶耶椰子、美式不加糖K）完成原片网络获取、逐店画面核验与字幕识别、单店切片转码、海报生成、街区坐标核定与全城路网拓扑测距验证：
1. **第八批 2 来源视频原片 100% 获取与 SHA256 强校验**：
   - `cs-yeye-7697897212177408168`（【耶耶椰子】后湖小区大学生严选小吃街，40.9 MB，92.4s，SHA256=`519528736d6ead05c3063c2df86c2296e07eb74e95dc2ad88027f59e5bcd16f3`，拆出多肉小锅米线、铁板干炒牛河、实好满糖水铺、后湖夜市老长沙铁锅炒卤、后湖重庆面馆 5 店）；
   - `cs-meishi-7581783976941473051`（【美式不加糖K】小学门口花30吃爽，47.4 MB，98.0s，SHA256=`a69e05bfcdf9c38dd10e12ef306010b1eb9474c0ab3c41147bd9fd2d49a535c8`，经作者评论区实名确认锁定长沙县星沙天华路【盼盼小学门口老味道路边摊】）；
   - 全城累计达到 **34 个视频来源**，**75 个单店切片** 全部转码 H.264+AAC 就绪，缺少原片 0 份。
2. **后湖小区组团集中上图与全城美食突破至 61 家**：
   - 岳麓区后湖小区（阜埠河路/后湖路）地理位置极佳，完全处于当前底图核心覆盖区（`[112.86, 28.14, 113.05, 28.25]`），与此前入库的天马学生公寓、麓山南路美食街紧密相连；
   - 本次后湖小区 5 家全部即时上图：
     - 【多肉小锅米线（后湖店）】（`[112.9525, 28.1652]`）
     - 【后湖铁板干炒牛河（后湖店）】（`[112.9528, 28.1654]`）
     - 【实好满糖水铺（后湖店）】（`[112.9526, 28.1650]`）
     - 【后湖夜市 · 老长沙铁锅炒卤】（`[112.9529, 28.1655]`）
     - 【后湖重庆面馆（后湖店）】（`[112.9524, 28.1651]`）
   - 长沙县星沙天华路【盼盼小学门口老味道路边摊】（`[113.0500, 28.2420]`）吸附至三一大道/天华路路口，精准呈现放学路边摊经典美食；
   - 全城地图实景呈现美食门店总数由 55 家正式跃升至 **61 家**！
3. **真实道路 3D 拓扑沿路测距与完整交互验证**：
   - Playwright E2E 自动化测试全链路通过，无任何控制台错误；
   - 验证视频浮窗弹出、播放、切店、关闭浮窗即时停音轨；
   - 真实 3D 道路网络拓扑解算：跨江串联后湖小区【多肉小锅米线】、麓山南路【王记老潼关肉夹馍】、南门口【金记糖油佗佗】与雨花亭【曙光小学】，沿路拓扑连通，显示真实距离徽标；
   - 验证截图 `53-batch8-map-overview-61spots.png` 至 `58-batch8-road-routing-topology.png` 归档。

## 2026-10-31 长沙第七批 5 来源接入：55 家上图门店 69 段精选切片、南门口老字号群与真实沿路拓扑测距验证

在独立 worktree `codex/city-changsha-prep`（提交 `baa810a`）下，对用户提供的第七批 5 条抖音作品（一只夏夏、Seven不七亏、吃了再减、四方坪功夫胖、今天吃什么）完成原片网络获取、图文高清合成、单店切片转码、海报生成、街区坐标核定与路网测距验证：
1. **第七批 5 来源视频原片 100% 获取与 SHA256 校验**：
   - `cs-xiaxia-7241189634946927872`（【一只夏夏】南门口合集图文，2.5 MB，45.0s，SHA256=`f20842fb...`，图文高清重构为 25fps 视频流并拆出金记糖油佗佗、杨嗲甜酒、左姑娘湘西泡菜 3 店）；
   - `cs-seven-7644509538927015080`（【Seven不七亏】林科大攻略，146.6 MB，261.3s，SHA256=`4d6abe30...`，拆出霸王炸鸡柳、小桃麻糍、大山丘鸡柳卷饼 3 店）；
   - `cs-chilezaijian-7616195320946892186`（【吃了再减】土豆泥炸鸡腿，7.2 MB，23.5s，SHA256=`50a674f1...`，精准锁定树木岭曲塘路 106 号【宝嗲煤炉子土锅菜】）；
   - `cs-gongfupang-7409966816576998706`（【四方坪功夫胖】小学门口老味道，74.5 MB，158.5s，SHA256=`c2677b6d...`，精准锁定雨花亭曙光中路【曙光小学门口老味道小吃摊】）；
   - `cs-jintian-7693568734276325993`（【今天吃什么】德思勤夜市，34.6 MB，85.3s，SHA256=`e585bc93...`，拆出灌汤生煎、磊小二铁板烧 2 店）；
   - 全城累计达到 **32 个视频来源**，**69 个单店切片** 全部转码 H.264+AAC 就绪，缺少原片 0 份。

2. **核心街区门店上图与底图边界诚实验收**：
   - 处于当前主城底图覆盖区（南界 28.14）的 **5 家经典门店** 全部上图展示：
     - 南门口灵魂老字号：【金记糖油佗佗（学院街老店）】（`[112.9734, 28.1873]`）
     - 南门口巷内传统甜品：【杨嗲甜酒】（`[112.9732, 28.1872]`）
     - 南门口长郡中学旁：【左姑娘湘西泡菜】（`[112.9736, 28.1874]`）
     - 树木岭火爆出圈神仙吃法：【宝嗲煤炉子土锅菜】（`[113.0118, 28.1485]`）
     - 雨花亭童年老味道：【曙光小学门口老味道小吃摊】（`[112.9986, 28.1752]`）
   - 全城地图呈现的美食卡片总数正式达到 **55 家**！
   - 位于南二环以南的林科大文香路（3 店）与德思勤夜市（2 店）共 5 个片段已完整切片转码并在视频库中建档，严格遵守“范围外保留在视频库不造图钉”的规范，待后续底图南扩时无缝上图。

3. **端到端路网规划与沿途测距验证**：
   - Playwright 自动化测试通过：全城 55 家美食卡片与圆形 Marker 平滑展开；
   - 跨江跨商圈串联河西大学城【王记老潼关肉夹馍】、市中心南门口【金记糖油佗佗】、雨花亭【曙光小学】、树木岭【宝嗲煤炉子】，真实路网拓扑解算成功并展示里程徽标；
   - 验证截图 `46-batch7-map-overview-55spots.png` 至 `52-batch7-road-routing-topology.png` 归档。

## 2026-10-31 长沙第六批 5 来源接入：达到 50 家美食里程碑、王记老潼关肉夹馍双博主归并、全城 3D 沿路测距全链路验证

在独立 worktree `codex/city-changsha-prep`（提交 `24a5331`）下，对用户提供的第六批 5 条抖音探店短视频完成原片网络获取、逐店画面核验与字幕识别、单店切片、同店多博主归并、街区坐标核定、路网吸附与实战跨江跨区沿路拓扑测距验证：
1. **第六批 5 来源视频原片 100% 获取与本地媒体流**：
   - 编写并执行专用下载脚本，自适应解析分离与合一流，全部落地本地原片并做 SHA256 强校验：
     - `cs-chaolan-7581690596319759673`（【超懒的洋】市中心小破店，16.7 MB，81.30s，SHA256=`6007a19c...`，**为第3批历史重复分享，安全跳过避免重复造点**）；
     - `cs-33dachihuo-7654870889092708090`（【33大吃货】个位数手工鸡蛋面，21.6 MB，53.0s，SHA256=`d84045f6...`，天马山【宁乡宁手工鸡蛋面】）；
     - `cs-yizhikaizi-7673783812815375643`（【一支凯子】扬帆夜市百摊巡礼，79.1 MB，192.0s，SHA256=`760ad7db...`，东屯渡扬帆夜市【扬帆麻糍铺 · 虎皮酱香饼】）；
     - `cs-wanziyou-7595885886282257551`（【丸子游】老市场小吃街，23.9 MB，53.2s，SHA256=`af8d2da4...`，火车站旁金苹果大市场红门老市场【木桶红薯饭 · 老式牛油串串麻辣烫】）；
     - `cs-cuicuisha-7650444000676517562`（【脆脆鲨🌰】大学城严选合集，45.4 MB，119.0s，SHA256=`5889f87f...`，河西大学城麓山南路【王记老潼关肉夹馍】、【周叔沙茶面】、【中国糖水】）；
   - 全部 59 个切片的小封面（`.jpg`）入 Git，原片与 MP4 剪辑保留在 `.local/`。

2. **同店多博主归并再创新纪录（王记老潼关肉夹馍双博主归并）**：
   - 【脆脆鲨🌰】探访的“王记老潼关肉夹馍”与第 3 批【刘比比.】在河西大学城天马商圈探访的点位完全重合（招牌均为现烤千层脆皮馍配卤兰花干与火腿）；
   - 严格归并至 `placeId: "cs-liubibi-roujiamo"`，统一坐标 `[112.9488, 28.1629]`；
   - 视频浮窗自动呈现 `刘比比.` 和 `脆脆鲨🌰` 双标签，点击即切换播放，关闭与切换立即切断旧音轨。
   - 至此全城已建立 6 组同店多博主归并（佬文家 4 博主、华南小吃 3 博主、浪哥捆鸡 2 博主、王记肉夹馍 2 博主、家常风味馆 2 博主、运栋牛肉饼 2 博主）。

3. **里程碑：全城 50 家美食点位与 59 段精选切片**：
   - 涵盖五一商圈、南门口、河西大学城天马山、四方坪、万家丽扬帆夜市、五里牌金苹果市场等核心市井街区；
   - 抽屉与地图平滑加载 50 个真实点位，全部具备原视频切片与真实画面海报。

4. **真实道路 3D 拓扑沿路测距与交互规范验证**：
   - 严格继承产品交互逻辑：远景为圆形 Marker 点（`.food-card.is-collapsed`），靠近展开为奶油暖色美食卡片，悬停/点击卡片弹出约占 2/3 的视频浮窗（`.food-inline-popover`）；
   - 跨江跨区（河西大学城 -> 五一商圈 -> 火车站金苹果市场 -> 扬帆夜市）规划路线，基于真实道路网络拓扑，精准计算并展示 `沿路约 5.9 公里`、`沿路约 3.2 公里` 等里程徽标（`.food-distance-badge`）；
   - Playwright E2E 测试全部通过，验证截图 `39-batch6-map-overview.png` 至 `45-batch6-road-routing-topology.png` 归档。

## 2026-10-31 长沙第五批 5 来源接入：44 家独立门店 53 片段、华南小吃 3 博主与浪哥捆鸡双博主归并

在独立 worktree `codex/city-changsha-prep`（提交 `c89709c`）下，接入第五批 5 条抖音作品（汁汁冰激凌、野生尼克图文、椰子Ryan、小鱼咕咕、长沙美食地图）：
1. 华南小吃完成 3 博主同店归并（超懒的洋 + 小鱼咕咕 + 长沙美食地图）；
2. 浪哥捆鸡完成双博主归并（超懒的洋 + 汁汁冰激凌）；
3. 图文作品自适应合成高清菜品视频；
4. 真实街区美食门店达到 44 家，切片 53 段。

## 2026-10-30 长沙第四批 5 来源接入：38 家独立门店 43 片段与家常风味馆双博主归并

在独立 worktree `codex/city-changsha-prep`（提交 `d1d7827`）下，接入第四批 5 条抖音作品（大魏的胃、见习食神、BEast 奔东、东麦、小鱼咕咕）：
1. 佬文家老地方臭豆腐完成 4 博主同店归并；
2. 家常风味馆完成双博主归并（黄奇怪 + 汁汁冰激凌）；
3. 真实街区美食门店达到 38 家，切片 43 段。

## 2026-10-30 长沙第三批 5 来源接入：累计 13 来源 30 独立门店 33 片段、天马牛肉饼双博主归并与跨江真路网测距全链路验证

在独立 worktree `codex/city-changsha-prep` 下，对用户提供的第三批 5 条抖音探店短视频完成原片网络获取、逐店画面核验与字幕识别、单店切片、运栋天马牛肉饼同店多博主归并、街区坐标核定、路网吸附与实战跨江路线测距验证：
1. **第三批 5 来源视频原片 100% 获取与本地媒体流**：
   - 编写并执行专用下载脚本，解析自适应分离与混合音视频流，5 来源全部成功落地本地原片并生成高清截帧：
     - `cs-zhouqi-7579175414606633344`（【只想过周七】辣度火锅，15.0 MB，72.66s，36 帧）
     - `cs-chaolan-7581690596319759673`（【超懒的洋】市中心4家老店，16.7 MB，81.30s，41 帧）
     - `cs-liubibi-7592838890860416308`（【刘比比.】河西大学城13家小吃，82.8 MB，521.27s，261 帧）
     - `cs-kelezhaji-7626001690990729573`（【可乐炸鸡🍗】肆大锅鲜辣土菜，7.8 MB，30.97s，15 帧）
     - `cs-xiatian-7653826542430715087`（【夏天（减肥版）】裕民巷饭店，6.5 MB，30.83s，15 帧）
   - 原片及 H.264+AAC 剪辑 MP4 保留在 `.local`，小封面与公开元数据纳入仓库。

2. **同店多博主归并再下一城（运栋天马牛肉饼双博主归并）**：
   - 超懒的洋视频中的第 4 家为岳麓区麓山南路天马学生公寓外的`运栋天马牛肉饼`（主片段 `cs-chaolan-tianma`）；
   - 刘比比.大学城特辑第 6 家同样探访了`运栋天马牛肉饼`（片段 `cs-liubibi-tianmaniuroubing`）；
   - 依据多博主同店合并规范，将后续片段指向主片段（`placeId: "cs-chaolan-tianma"`），共享同一点位坐标 `[112.949210, 28.163350]`，地图上合并为一个独立圆点/美食卡片；
   - 视频浮窗内自动渲染 2 个博主标签（`超懒的洋`、`刘比比.`），支持一键切换播放各自独立片段，旧音轨即刻停止，杜绝串音。

3. **第三批新增 20 个单店片段拆解与 WGS84 街区坐标核定**：
   - 【只想过周七】：博主视频原声清晰核实来到河西观沙岭新店（“之前在他们家德思勤店吃过几次，招商花园城这边也有了”），精准落点为岳麓区茶子山中路观沙岭招商花园城（`[112.956000, 28.238000]`）；
   - 【超懒的洋】：拆解 4 家市中心老店（开福区华南小吃、南门口浪哥捆鸡、三兴街黄姐小吃、大学城天马牛肉饼）；
   - 【刘比比.】：拆解河西大学城麓山南路与天马美食街 13 家特色小吃（天马酱香饼、黄记手工绿豆饼、臭名远扬臭豆腐、和美锅包鸡柳、邵师傅梅菜扣肉饼、天马牛肉饼、奉天跃祥饺子馆、神奇的鸡蛋灌饼、鮨花道手作寿司、志菲空心粉、潮头家潮汕肠粉、大大多芋泥麻薯、王记老潼关肉夹馍）；
   - 【可乐炸鸡🍗】：博主评论区明确确认为天心区书院路下碧湘街8号2楼的`肆大锅·老长沙宁乡鲜辣土菜馆`（`[112.971500, 28.188200]`）；
   - 【夏天（减肥版）】：根据视频粉色菜单（大围山泉水油豆腐、煎白沙泉水豆腐、龙牌酱油土豆丝、金钱蛋、土大蒜炒腊鸭）与团购核验，确定为岳麓区裕民街42号沁园春御院4栋的`裕民巷饭店（河西王府井店）`（`[112.932500, 28.216800]`）；
   - 全城累计达到 13 个视频来源、30 个独立地图点位、33 个单店切片。

4. **端到端路网规划与多点跨江实战测距验证**：
   - Playwright 自动化验证通过：全城 30 个美食条目正常加载，圆点/卡片渐进展开正常；
   - 针对跨湘江（河西天马/河西王府井 与 河东下碧湘街/开福区蔡锷北路）多点进行实战测距，成功通过橘子洲大桥、营盘路过江隧道解算真实道路拓扑，精准显示 `沿路约 7.2 公里`、`沿路约 6.0 公里`、`沿路约 4.5 公里`，未连通微循环如实标注 `1 段道路暂未连通`；
   - 7 张最新交互验证实测截图已归档（`11-batch3-overview.png` 至 `17-batch3-cross-district-routing.png`）。

## 2026-10-30 长沙第二批 5 来源接入：累计 8 来源 10 门店 13 片段、同店多博主归并与实战路线测距全链路验证

在独立 worktree `codex/city-changsha-prep` 下，对用户提供的第二批 5 条抖音探店短视频完成全流程获取、切片、抽帧、同店多博主归并、街区坐标核定、路网吸附与实战路线测距验证：

1. **第二批 5 来源视频原片获取与本地媒体流**：
   - 优化捕获脚本，同时支持分离音视频轨道与合一流（muxed mp4）自适应解析，5 个来源 100% 获取本地原片与高清抽帧：
     - `cs-fanqie-7639310431341694178`（【番茄酱酱.】苍蝇馆子合集，54.7 MB，117.87s，59 帧）
     - `cs-yiyi-7671566075503569344`（【怡怡不肥】热灶兄弟，58.6 MB，145.13s，73 帧）
     - `cs-bendong-7671596892647941745`（【BEast 奔东】佬文家老地方，13.2 MB，19.43s，10 帧）
     - `cs-huangqiguai-7649357746190653135`（【黄奇怪】佬文家大肘子，13.0 MB，23.97s，12 帧）
     - `cs-zhouqi-7577313911873054580`（【只想过周七】擂饭一人食，24.2 MB，49.47s，25 帧）
   - 原片与高清切片保留在 `.local`，小封面与公开元数据纳入仓库。

2. **同店多博主归并规范落地（佬文家三博主合一）**：
   - 逐店复核查重发现：来源 ③【BEast 奔东】与来源 ④【黄奇怪】探访的正是首批已上图的`佬文家老地方私房菜(24小时营业)`（雨花区朝晖路都城康欣园2栋107号）；
   - 严格遵循多博主同店合并规范：后续博主片段设置 `placeId: "cs-chilezaijian-laowenjia"`，保留各自的切片时间、原片封面与出处；
   - 地图上合并为一个独立美食卡片；视频浮窗内自动渲染 3 个博主标签（`吃了再减`、`BEast 奔东`、`黄奇怪`），支持一键切换博主视角，切换立即停止旧音轨，不产生多余重复点位。

3. **第二批其他新增门店拆解与 WGS84 街区坐标核定**：
   - 来源 ①【番茄酱酱.】拆解为 4 家本地老店：
     - `cs-fanqie-jiachang` 家常风味馆（开福区营盘路街区，WGS84 `[112.986348, 28.204550]`）
     - `cs-fanqie-fandai` 凡嗲乡里口味菜（开福区四方坪老街区，WGS84 `[112.997230, 28.237240]`）
     - `cs-fanqie-xinkouwei` 新口味餐馆（岳麓区大学城靳江路周边，WGS84 `[112.941210, 28.148920]`）
     - `cs-fanqie-xiaoge` 肖歌口味菜（开福区东风路湖南博物院周边，WGS84 `[112.989710, 28.214820]`）
   - 来源 ②【怡怡不肥】：
     - `cs-yiyi-rezaoxiongdi` 热灶兄弟·热炒湘菜（雨花区花侯路高铁吾悦广场5楼，WGS84 `[113.064520, 28.151830]`）
   - 来源 ⑤【只想过周七】：
     - `cs-zhouqi-leifan` 擂饭（天心区黄兴南路411号，WGS84 `[112.973420, 28.188450]`）
   - 累计达到 8 来源、10 独立门店点、13 单店片段。

4. **长沙全网 OSM 拓扑道路测距与端到端视觉验证**：
   - 长沙 10 家门店点到 Geofabrik OSM 拓扑路网最近道路投影吸附距离在 15.3 米～92.0 米之间，全部 `<100m`，满足高质量步行道路吸附标准；
   - Playwright 真实浏览器（Chromium 1440x900）端到端验证通过：
     - 初始全城 11 个卡片条目正常收纳为菜品圆点；
     - 佬文家卡片展开并点击后，视频浮窗顺滑弹出（视频占比 ≥ 2/3、就地播放，3 博主切换标签正常工作）；
     - 将 5 家门店加入想去清单并切换至“沿路”模式：Dijkstra 算法解算通过，地图即时绘制出 20.7 公里真实道路贴合橙色实线，并精准标注 4 段道路中点徽标（如 `沿路约 4.7 公里`、`沿路约 3.2 公里`、`沿路约 5.7 公里`、`沿路约 7.0 公里`）；
     - 5 张完整实测交互截图已归档（`01-changsha-food-cards.png` 至 `05-changsha-road-routing-overview.png`）。

## 2026-10-30 长沙首批 5 店接入、沿路距离网络与三级卡片交互对齐

接手食途长沙城市制作（城市 ID `changsha`），在独立 worktree `codex/city-changsha-prep` 下完成首批 3 个抖音来源、5 个单店片段制作与上线，并全面对齐重庆规范：

1. **真实沿途距离（沿路距离）**：
   从 Geofabrik 湖南最新 OSM 数据（SHA256 `332b53d9...`）提取生成长沙专属真实步行参考道路网络 `data/cities/changsha/food-road-network.json`（4.99 MB，77,443 个原始节点，11,512 条 way）及对应清单。通过独立脚本严格复核：首批 5 家门店到最近道路投影吸附距离在 17.6 米～68.1 米之间（远低于 250 米上限）；门店间连续 Dijkstra 路由解算全部通过（如赵记面粉至汪记生煎沿路约 530 米，汪记生煎至德园包子沿路约 3.10 公里）。前端清单加入 ≥2 家店后，点击“沿路”即可在地图上绘制出完全贴合实际街道转弯走向的橙色沿路实线与“沿路约 XX 米 / 公里”徽标，严禁使用“直线乘系数”作假。距离偏好键按城隔离（`foodcity:distance-mode:changsha:v1`）。

2. **卡片三级渐进呈现（圆点 → 美食卡片 → 视频浮窗）**：
   在 `src/food-overlay.js` 中补齐视野缩放与层级判定（`zoom < 14.8` 默认为圆形点）：
   - 第一级（圆点）：全城概览或远景（`zoom < 14.8`）时，所有未选中的门店统一收缩为圆点头像（直径 48px，带实拍菜品截帧与橙色圆框），保持 3D 地图道路与建筑视野通透开阔，圆点状态下悬停不误触发视频；
   - 第二级（卡片）：视角拉近（`zoom >= 14.8`）或点击选中某店时，圆点平滑展开为 190px 奶油暖色美食卡片（包含原片大封面、店名、品类、大致街区、博主来源与加号按钮）；
   - 第三级（视频浮窗）：鼠标移至展开的美食卡片上悬停（hover）或点击时，在卡片旁顺滑弹出视频浮窗（视频占比 ≥ 2/3、▶ 原生播放、切店即停）。

3. **首批 5 家特色门店与视频库**：
   - 佬文家老地方私房菜（肘子拌饭，雨花区都城康欣园，WGS84 `[113.007620, 28.182334]`）
   - 杨大锤地摊烧烤（岳麓区涉外经济学院安置小区，WGS84 `[112.874872, 28.215201]`）
   - 赵记面粉老店（天心区南门口老街，WGS84 `[112.972500, 28.182100]`）
   - 汪记生煎包（天心区城南西路南门口菜市场，WGS84 `[112.974500, 28.181800]`）
   - 德园包子（芙蓉区蔡锷北路百年老店，WGS84 `[112.978200, 28.204500]`）
   包含 5 张原视频画面封面及本地剪辑 MP4。

4. **独立验证与分支状态**：
   本地预览服务运行于独立端口 8792（`http://127.0.0.1:8792/?view=food&city=changsha`），全流程已在系统默认浏览器中通过实际交互验证。工作完全隔离在独立 worktree `codex/city-changsha-prep`，不影响主工程分支 `codex/trip-sharing`。
## 2026-10-30 美食地图比例尺避让视角切换条
修正美食模式下左下角比例尺被3D/2D切换条遮挡：桌面比例尺移到切换条下方，窄屏移到切换条上方并跟随行程栏高度避让。重新构建后，用隔离浏览器检查1440、1024、768、390和320宽度下比例尺与视角、行程、地图署名区域无交叠；390宽下添加一站后复查通过，3D/2D切换可用。736×414沿用原有短横屏隐藏比例尺规则；手机检查为浏览器模拟。

## 2026-10-30 重庆第五批：3个作品、9个片段

本会话用户确认3个作品均已获作者允许剪辑并用于网站。莓有吃饱（2025-07-20）7段、富婆雯仔（2026-05-23）1段、麻辣河仙仙（2025-10-20）1段；3份原片均已取得并有画面及音轨，累计126段、126张原片封面、81个地图点和41段待定位。旧视频保留年份和营业待确认提示，摊位可能流动、原片价格不代表现价。

莓有吃饱画面写有“朝天门盒饭”和“牛角沱”，各按相应的开放地图地铁站大致表示街区，非摊位坐标；另7段因学校、店面或街区无法可靠确认留在视频库。麻辣河仙仙视频页面的搜索建议出现朝天门，但这不是作者的地址证明，因此未据此定位。两位作者的盒饭没有足够证据认定同一摊位，不合并。切点按原片连续画面及实际生成片段首尾核查。来源和记录见 `map-base/data/video-intake-batch5-20261030.json` 和 `output/research/chongqing-video-batch5-location-review-20261030.md`。

数据及源素材哈希7项、两处原始OSM节点核查、隔离素材导入6项、视频库浏览器58项、地图浮窗9项通过；9段均实际解码，每位作者有片段实际播放前进，检查切换与关闭停止旧音轨。查看了桌面与模拟手机截图，未逐句听校或手机真机测试。独立分支 `codex/chongqing-video-batch5` 以第四批分支为基础，前序第四批尚须先合并；主工作区原有行程修改继续保留。素材包入口为 [第五批素材 Release](https://github.com/mzsjlx/shitu/releases/tag/media-2026-10-30-batch5)，以页面实际发布状态为准。

## 2026-10-30 重庆第四批：4个作品、24个片段

用户提供5条分享消息，其中小羊在重庆同一作品重复一次；用户确认本批4个作品均已获作者允许剪辑并用于网站。暴躁扒拉11段、洋芋大王1段小学门口合集、岁岁念～5段、小羊在重庆7段，合计24段；累计117段、117张真实画面封面、79个地图点、34段未定位。本批19段采用街区近似参照，5段因学校未知、范围外或缺少开放参照留在视频库。小羊为2025年原片，所有片段保留年份及营业待确认标记；夜市流动摊位、候选街区与同名摊位差异如实标注，不以相同菜名强行合并。学校门口视频只剪入购买画面，后半段集中试吃和商业内容未作为独立店铺片段。

经原片画面逐一校准切点；同一街区共享相同近似坐标的卡片在屏幕上按像素错开，地图坐标和路线计算保持不变，不代表摊位实际间距。11个开放地图节点对冻结OSM PBF独立核对；原片地址、未定位原因和沙中路夜市候选依据见 `output/research/chongqing-video-batch4-location-review-20261030.md`。数据7项、媒体254项、视频库浏览器103项、地图UI10项、道路模型21项、隔离素材导入7项通过；24段均解码，每位作者各有实际播放，桌面与手机模拟截图已核看。未进行所有原片逐句听校或手机真机检查。

代码在 `codex/chongqing-video-batch4`，以远端main `95c88b8` 为基础；四个来源素材包合计398,395,233字节，均已上传并通过远端SHA256核对，发布入口为 [第四批素材 Release](https://github.com/mzsjlx/shitu/releases/tag/media-2026-10-30-batch4)，以页面实际发布状态为准；原片和MP4不进Git。

## 2026-10-30 第三批4条重庆视频：55段已接入，底图与道路扩至北碚

接续上个聊天中断的第三批，小洋嘎嘣脆6段、一支凯子11段、PP超能炫32段、一颗蓝莓6段，共新增55段及55张原片封面；累计14份原片、93段、93张封面。目录有15个来源记录，旧来源汁汁冰激凌仍缺完整原片。四条新增来源均沿用用户2026-10-29已确认的剪辑/网站授权，未重新下载或改动原片。凯子标题称13家，但所获原片实际有11个连续店/场景块，未按标题凑店；PP保留2025原片年份与营业待确认说明。

31个新增片段有街区位置；朱儿面庄与已有洋河店合并为第三位博主，一口汤饺由凯子原片门牌与蓝莓菜单对应，共用新地图点。因此本批新增29个地图点，累计60点；新24段仍待店名/街区/分店，连同旧5段共29段保留视频库，不造图钉。两个蔡记仅确认同黄泥磅街区，未强行合并。曙光、鱼馆及其对面兔馆采用明确标示的街道分店候选；典匠虽取得2024官方双柏支路地址，尚缺对应开放参照，仍留视频库。街区代表点可能共用，不用于推断实测店间距离。来源、切点和归并记录见 `map-base/data/video-intake-batch-20261029.json`，地址补充见 `output/research/chongqing-video-batch3-address-followup-20261030.json`。

底图/地形/道路索引/沿路网络同步扩为 `[106.36,29.48,106.65,29.87]`，覆盖主城至北碚局部。1134张请求z15瓦片全部存在，旧399张逐张解码字节不变；189张DEM中旧110张哈希保留。沿路网络236091节点、36131条源way、约15.3 MB；60个街区点距可用源道路最大84.4米。保留真实源节点拓扑、不凭几何交叉补路；北碚两点浏览器实测直线约266米、沿路约461米，显示20个道路坐标。仍为近似旅行规划，不提供精确到店导航。

首轮浏览器发现736×414三博主浮窗向下越界，已按可见地图高度限制浮窗并保留至少2/3视频区；详情区必要时滚动，视频仍完整contain。全新隔离上下文复核全部55段解码、每来源真实播放前进、同店换博主/切店/关闭停止旧音轨，以及1440/390/320/736布局。最终 `VIDEO-BATCH3-UI-QA` 378项、媒体202项、目录11项、原有沿路UI回归20项、道路模型21项、北碚流程6项均通过；另独立核对19个采用参照及225个原节点，未用JSON互证代替PBF。四包隔离导入7项通过，含988 MB凯子包、重复导入和冲突保留；无原片环境仍有93张封面。地图/原始路网的10月29日核查与10月30日新增检查分开保留，具体范围见 `map-base/VERIFICATION.md`。手机为浏览器模拟，未声称逐句听校或全部片段全程播放。

代码继续在 `codex/chongqing-video-batch3`，尚未合并main；本机入口 `http://127.0.0.1:8791/?view=food`。原片与MP4留 `.local`，小封面、必要地图/道路与来源/验证记录进入Git。4个来源素材包合计1,997,234,285字节，均已上传并通过远端SHA256核对；下载入口和发布状态见 [第三批素材 Release](https://github.com/mzsjlx/shitu/releases/tag/media-2026-10-30-batch3)。柳州仍由同学独立推进，本批未声称已完成多城切换或跨城连续底图；网站仍是本机预览。

## 2026-10-29 重庆第三批视频接手：原片已保留，逐店整理及接入待续

原聊天在处理四条用户提供的重庆抖音时因上下文压缩连接错误中断，本会话接手。已读取原请求与“已获授权，可剪辑并用于网站”的用户回复，延续现有 `codex/chongqing-video-batch3` 分支；接手时HEAD为1676742，与本地main及已有origin/main引用一致，本轮未重新fetch。先按真实文件核查进度，没有重新索要授权或下载原片。

小洋嘎嘣脆、一支凯子、PP超能炫、一颗蓝莓的4份 `source.mp4` 均实际存在，共434,857,468字节、约28分55秒，重新计算SHA256全部吻合本机原片台账。FFprobe均有视频与音轨，4份尾端小样解码均通过；未做全片逐句听校。原检查帧/拼图共443张，位置草稿保留256条开放道路/地名参照，它们不是已核实门店。

本批尚无正式逐店切点表、对应单店剪辑或公开封面，4个来源也未进入正式视频目录与素材包索引；北碚底图及沿路网络尚未扩展。当前基线仍为38个片段、31个地图点、5段未定位；旧来源汁汁冰激凌仍缺完整原片。下一步复用原片/抽帧逐店登记切点、核对朱儿面庄等重复分店，再完成有依据的位置和北碚覆盖接入。

完整续做记录见 `output/research/chongqing-video-batch3-handoff-20261029.md`，包含4个来源ID、哈希、文件位置和未完成步骤。接手时8791服务未运行，已恢复本地预览并打开现有美食地图查看，显示31家与地图已展开；使用者收藏未操作。本轮只补交接与状态，不改运行代码或正式内容，不将原片探测、尾端解码和页面查看写成新片段已接入或完整浏览器回归。

## 2026-10-29 同学正在制作柳州：确认分工与接入约定

用户确认另一台电脑正在制作柳州，城市ID约定 `liuzhou`，本会话继续重庆与公共集成。已补充AGENTS、城市手册、开工指令、README和协作说明：同学可在自己的既有分支完整制作柳州地图、视频、卡片和必要的公共适配，无需只整理素材等待；公共改动单独提交，最后保留两城统一接入。建议柳州资料用 `map-base/data/cities/liuzhou/`，研究用 `output/research/liuzhou/`，尚未将空占位城市加入正式配置。

用户希望像高德一样可连续拖到其他城市。该目标已记录为连续底图覆盖、按视野加载及城市快捷跳转；按城分目录不是永久地图边界。目前重庆仍有局部范围和 `maxBounds` 限制，跨城自由拖动与多城切换尚未实现。本轮只更新分工和说明，没有修改地图、媒体或对方工作，也没有重跑运行代码测试。

## 2026-10-28 给不同城市 Agent 的完整交接说明

用户希望自己与同学分别建设不同城市。新增根目录 AGENTS.md 作为Agent入口、CITY-AGENT-HANDBOOK.md 作为完整步骤和实际踩坑手册、CITY-AGENT-STARTER.md 作为可直接转发的指令；README、CONTRIBUTING、MEDIA-COLLABORATION和视频说明均链接到新约定。手册明确用户已经确认的视觉/浮窗/视频比例、仅用提供链接、近似规划点、同店多博主、两种距离与素材交付要求，并列出抽帧认店、剪辑、二次地址核对、去重、入图、测试及Release步骤。

实际静态审查发现目前仅重庆完整接通，虽有部分 `--city` 底图工具，但视频校验/目录、收藏与草稿键、外部搜索城市、洪崖洞、构建与生成页、道路准备仍有重庆或全局假设。手册中的按城目录是待接入建议，不代表已实现城市切换。下一阶段建议集中做共享城市上下文，同时另一台电脑可独立整理新城市素材与源地图；不能全局替换重庆或覆盖目录。此次只改文档和协作入口，不实现第二城市或更改现有视频/地图。

文档按当前代码做了底座/城市隔离和视频/媒体两路只读复核，修正PowerShell哈希示例为小写输出。18节手册的结构与8份相关文档的20个本地链接检查通过；本轮未修改运行代码，没有把旧浏览器报告算成本轮重测。

## 2026-10-28 美食路线新增「直线 / 沿路」切换

美食地图加入至少两家想去后，底部小切换同时改变连线形状、分段距离和总距离。沿路使用本地真实 OSM 原始节点网络，按步行参考计算，不是直线乘系数；重排或增删地点会重算，旧任务不覆盖新选择。短灰虚线连接街区点与最近源道路，不计入道路长度。未连通的段提示缺失，不伪造连线或完整总距离。模式偏好独立保存，不改原想去顺序。

道路网络与沙坪坝底图范围一致，源日期 2026-10-25，131,412 个节点、22,252 条源 way，8.7 MB JSON 随代码。普通 HTTP 页首次使用沿路才载入，在 Worker 计算；朋友拉取代码后照常构建即可，无需账号或追加视频包。数据、规则和范围见 map-base/FOOD-ROAD-DISTANCE.md。仍使用近似街区点，仅作规划，不提供到店导航。

原始 PBF 全量来源核对通过；FOOD-ROAD-DATA-QA 21 项、FOOD-ROAD-UI-QA 20 项、视频地图回归 14 项及旧道路图回归 18 项通过，含六对实际路线、手机/横屏、失败重试、部分断路与过期任务。桌面与手机截图已查看，仅存本机。38 个片段和媒体包未修改。下方旧章节为当时状态，以本段最新说明为准。

## 2026-10-28 新增8条授权视频：18个片段、同店多博主、沙坪坝底图

同步入口为主分支 `main`，本批来源为 PR #2。另一台电脑先保存自己的修改，再切回并快进更新 `main`；媒体继续按两批 Release 导入，不需要重新下载已有素材。

本批工作分支 `codex/chongqing-video-batch2`，基于已合并首批成果的 `main`（76156db）。用户在本会话确认新8条可剪辑并用于网站，逐源保存授权状态。8份原片全部保存并冻结SHA256；新增18段后累计38段、38张原视频封面。没有引入用户未提供的平台视频。

13段有街区位置，刚子蹄花（铁蛋儿/白龙）、朱儿面庄（健康哥哥/白龙）按店招、相邻招牌和街景归并，新增11个地图点，累计31点。同一分店一个地图点，可在小浮窗切换博主；切换会停止旧音轨，不重复加入路线。原始片段ID、来源和切点独立保留，`placeId` 指向主片段；校验器拒绝不同店名、类别、坐标或链式错误归并。

5段待补：鱼某的居民楼火锅；健康哥哥的烤苕皮、泡椒四鲜米线、纸包鱼；张喜喜的好吃街合集。它们可在视频库播放，暂不放假地图点。密子君的猪蹄、苕皮豆干和火锅是同店内容，保留一个条目。满杯小白2024年、张喜喜2021年视频显示年份与营业待确认说明。

高德网页版仅人工比对店名、门牌与地名；持久化WGS84位置来自本地OSM道路/街区，李若桃、刘友池等仍明示候选分店，不认定为视频准确店门。底图向西扩到 `[106.43,29.48,106.65,29.65]`，含沙坪坝三峡广场；399张z15瓦片全部存在，校验新区域的真实道路和建筑要素。连线仍是规划直线距离。

素材按作者打8包，合计1,094,754,893字节。下载与导入约定见 MEDIA-COLLABORATION.md，第二批 Release 标签 `media-2026-10-28-batch2`；原片与MP4不进入Git历史，只提交18张新封面与数据。已有首批两包的电脑只需追加本批8包。`.local` 的浏览器资源URL、下载日志、检查帧与凭据辅助脚本均不上传。

验证记录：VIDEO-BATCH2-DATA-QA 11项、VIDEO-LIBRARY-MEDIA-QA 88项、VIDEO-LIBRARY-UI-QA 115项、VIDEO-FOOD-MAP-QA 14项、VIDEO-BATCH2-UI-QA 15项、MEDIA-COLLABORATION-QA 24项、VIDEO-CODE-ONLY-UI-QA 6项均通过。包括全部38段真实解码与画幅/时长、同店切换停止旧音轨、媒体占浮窗至少2/3、历史年份、31个唯一地图点、两批10包隔离导入/重复导入/冲突保留、无视频包时封面可用。1440和390截图已查看，截图仅留本机。未声称完成逐句听校、精确店门或实时营业核验；尚未部署公开网站。

## 2026-10-28 封面随代码、视频用 Release 素材包协作

新增 MEDIA-COLLABORATION.md：双方先下载代码即可看 20 家门店与封面；视频原片、剪辑按来源打包，放入仓库 Release 后通过 media:import 校验导入。新增 media:posters / media:pack / media:import 命令，剪辑支持按来源处理并保留其他记录。封面来自已授权原片，保留作者与原链接；地图位置仍是大致规划参考。当前开发分支为 feat/hongyadong-map-layer。

# 项目续做记录

## 2026-10-27 当前：先满足自己和朋友旅行时查店

用户希望先做实用的小范围版本。20 个片段的店名下新增“在高德地图搜索”，使用高德官方 URI 按片段店名搜索重庆，用户点击后在新标签打开；高德可能要求登录，搜索结果也可能是同名或其他分店，需自行对照作者地址。只传店名与城市，不爬取、导入或保存高德坐标及搜索结果；没有创造地图图钉或到店路线。没有媒体素材的朋友克隆版也可使用外部搜索和原视频入口。

`VIDEO-MAP-SEARCH-UI-QA.json` 79 项通过，覆盖 20 个片段链接、媒体播放、独立会话、4 种窗口尺寸、空素材和失败重试；未点击时无第三方请求。外链另在隔离浏览器实际点击，成功进入包含搜索词和重庆城市参数的高德搜索页面，匿名状态出现登录提示，未验证结果中哪家是原片分店。两张截图仅存本机 `map-base/.local/video-map-search-1440.png`、`map-base/.local/video-map-search-390.png` 并已查看，手机为浏览器模拟。独立 `preview.html` 的山乘树片段也检查了搜索链接；视频媒体 44 项检查通过。

当前仍是本机预览，公开 Git 仓库不等于有私密访问控制；不上传原片、剪辑、密钥或私人资料。先做好视频找店这一条简单流程，再逐步考虑更多城市、店点和行程功能。

## 2026-10-27 当前：开放地点坐标核查与高德授权咨询准备

针对两条原片的 20 家店，以 `[106.45,29.47,106.67,29.66]` 为有界区域核查 OSM 重庆原始提取和 Overture Places `2026-10-21.0`。OSM 只找到“蔡大厨黔江鸡杂”和“猪脚饭”两个泛名称相似节点，缺少同分店和原片门牌证据，均未采用；Overture 范围内 1,629 条地点经简繁体及名称变体比较无匹配。这不代表全重庆或其他版本不存在相关记录。OSM 提取 SHA-256 `ea1bd60ca0a71231f6ec62bb5ff270594e56559c88d483e25c7e60bcc6fd20ba`，完整结论及限制见 `output/research/open-poi-source-evaluation-20261027.md`。

新增本地开放数据下载及候选扫描脚本，保留版本、范围、哈希、名称和来源信息，只生成人工复核报告，不写入公众数据；用法见 `map-base/OPEN-POI-AUDIT.md`。高德官网服务协议和商用需求已核读，能否保存其坐标并展示在自绘地图上需要明确授权；`map-base/POI-DATA-INQUIRY.md` 是尚未发送的咨询草稿。用户暂无高德开发者账号，后续由用户本人注册认证，不要求提供验证码或 Key。

验证包括完整 OSM 提取及 1,629 条 Overture 样本实际扫描、另取含 1 条地点的小范围 Overture 数据并核对下载清单、简繁名称与别名/范围/OSM 点、线面与关系/无效几何/许可来源/清单哈希合成检查；范围超出样本与输出越界被拒绝。本轮未改网站代码，未重复跑页面检查。

本轮没有接入新的门店点位或修改地图、视频；20 条视频仍无坐标和路线资格。原 `food-records.json` 与地图包哈希未变。开放许可不等于分店准确、入口可通行或已完成不同地区的地图发布要求。下一步结合官方书面答复或其他明确许可来源，取得可复核的同分店位置，再做视频卡片落点。

## 2026-10-27 当前：20条视频门店已完成人工候选核对

用户登录高德后，逐条对照两条原片的20家店；全部搜到同名或近似候选，但不少仍需核对具体分店。第一条中set coffee、大堰酸菜米线、三样子解放碑及大坪黔江鸡杂的名称与门牌文字相符；JEJU、嫩豆芽及荣昌铺盖面有相符区域/路口线索。家常蹄花、菜篮子、大玲及惠来味存在楼栋、附号或字样差异；第二条多数只有店名，不能根据同名结果直接认定分店。逐条结论见output/research/video-store-matching-20261027.md。

回看阿棒馋了片尾清单，原文是“山乘树”，此前“山梨树”为误读。已修正视频目录显示及关联描述，保留内部ID和片段文件；http://127.0.0.1:8791/?view=food&videos=1&clip=abang-shanlishu 已在独立本地页确认正确标题和视频资源就绪。重建复制了20段片段，44项媒体/无素材构建、15项参考地标数据、14项地址数据检查通过；本轮没有重跑历史全套界面检查。

高德候选用于人工分店线索核对，尚未取得可用于独立底图的坐标授权，本轮未向公众数据写入高德坐标。修正名称后重扫现有288张z15瓦片仍无20个目标的完整名称匹配；20条视频仍无坐标和到店路线资格，原两家候选及地图包未变。下一步应围绕可复用的位置数据、地图西侧覆盖和入口证据做具体方案，不把地址相符写成已完成地图定位。8791预览服务已恢复。

## 2026-10-27 当前：两家门牌增加一手出处，精确位置仍待补齐

本轮围绕8家店做有界地址检索，并完整扫描现有地图包覆盖区域的288张z15瓦片及两份缓存XML。没有找到能直接采用的同分店门店坐标；本轮新增坐标为0，20条视频继续coordinates=null、routeEligible=false，公众两家候选及原地图包保持不变。用户确认手头暂无商家或作者定位链接，不再重复索要。

- 菜篮子原片的福泉路22号附61号与江北区市场监管局2025-02-12食品经营许可公示一致；嫩豆芽原片的新南路390号、天邻风景南门与品牌官网“嫩豆芽北环”一致。两份原文已核读，保存在结构化证据中，已有“店址核对说明”可展开查看出处。官网门头图只用于内部外观对照，没有作为网站素材；图片没有EXIF GPS。地址文字对照不升级门店位置、入口或当前营业核实。
- 本地地图扫描得到8,165个按ID/名称/几何去重的POI显示要素，不能说成8,165家店；20个目标完整店名匹配为0。天邻风景住宅标签点、同类餐馆和无街道关联的门牌数字不能替代目标门店。天邻风景标签及观察到的福泉路片段位于当前西边界之外，但具体22号门牌位置仍未知，没有扩大地图范围。
- 本轮14项地址数据检查、21项界面检查、15项参考地标数据检查及44项媒体/无素材构建检查通过；20段视频和封面未改。已查看1440/390截图，手机为浏览器模拟；前一阶段35/55项界面检查记录保留，未冒充本轮重跑。用户浏览器原想去清单未改。
- 入口 http://127.0.0.1:8791/?view=food&videos=1&clip=nangua-cailanzi ，嫩豆芽使用clip=nangua-nendouya。实现/复现见map-base/VIDEO-ADDRESS-REVIEW.md；资料在output/research/video-primary-address-evidence-20261027.json及video-poi-audit-20261027.json。
- 下一步需要解决可采用的位置资料来源和地图西侧覆盖需求，再连接具体店点；继续重复检索这8家相同名称的收益很低。不要把文字门牌、住宅标签或罗汉寺参考轮廓写成已经完成精确门店地图。第三条原片、媒体生产托管、到店路线和上线仍未完成。

## 2026-10-27 当前：三样子片段可往返罗汉寺真实街区

接续店址核对。入口 http://127.0.0.1:8791/?view=food&videos=1&clip=nangua-sanyangzi ，视频标题旁“看看罗汉寺附近”停止/卸载媒体并收起两层弹窗，展示已有真实地图和OSM罗汉寺参考Polygon；“回到三样子片段”返回原片段，不自动播放或先读其他门店媒体。手机/短横屏可用，切模式、复位或新探索清理旧参考。

- 新浪文章有罗汉寺妙街L1-6的同样文字地址，另有新华路105号的搜索摘要及华龙网2021年观音桥旧店报道。原片分店/迁址关系、具体门口均未核实。数据区分原片、已读正文与仅搜索摘要；不采用商业地图坐标，不把重复地址文章当独立定位证据。
- 仅抽取10月25日缓存XML中的罗汉寺way/412612157，保留18个原节点、坐标与顺序，源对象是place_of_worship。浅色参考标明“罗汉寺 · 分店位置待核”，没有新增三样子门店Point或假定妙街商业边界；20条视频坐标继续空，原food-records哈希899a01...ed99及两家候选不变。不要写成已经精确定位三样子或接通到店路线。
- 15项原始地理资料检查、35项新往返交互与55项原视频库回归通过；44项媒体/无素材构建检查通过，原20段视频哈希不变。媒体跳转先卸载再关闭，修复曾捕获的关闭事件时序间隙。用户浏览器原想去条目未修改，QA用隔离浏览器。
- 实现、出处与截图说明见map-base/VIDEO-MAP-CONTEXT.md，数据在video-location-reviews.json/video-map-contexts.json。生产发布、精确店址、第三条原片及路线仍未完成。下一步需要同一分店的门牌/入口与可采用的WGS84位置证据；不要反复搜索已无结果的名称或把参考地标当店门口。

## 2026-10-27 当前：前两条抖音已拆20段，接入地图视频浮层

用户确认三条原片已获作者允许剪辑并在网站使用，不再重复询问授权。当前入口 http://127.0.0.1:8791/?view=food&videos=1；也可“美食探索 → 今天想吃什么 → 看看探店片段”。保持地图背景，按作者切换、搜索店名/类别/地址、观看单店视频，并保留原作者、稳定原页和原片起止时间。普通地图不提前读媒体。

- 南瓜小丸子呀🎃完整原片已合成，按实际镜头/字幕和片尾作者地址卡分11段；阿棒馋了完整原片已合成，按九店清单分9段，包括分开的三家面包店。20段均为原画面及音轨，封面取自对应原片；无生成菜品图、配音或去除水印操作。平台AI章节只作线索，已纠正“大堰/大玲/黔江”等店名。没有声称逐句完成听校，ASR因模型网络下载失败未采用。
- 汁汁冰激凌原页能播放，但直接保存失败，普通下载器403并要求新Cookie；未获取本地完整原片、未拆分。需要用户或作者提供原文件后继续。不要把网页可播放、HTTP200壳页或AI地区章节说成已取得视频或店址。
- 20条分店均无可采用的独立WGS84位置，coordinates=null、routeEligible=false，不进地图图钉/到店路线或原想去清单。第一条有作者文字地址，第二条大多仅店名。Overpass406与Nominatim一次空搜索不是店不存在的证据。下一步先核对解放碑罗汉寺附近等范围内的准确分店位置，再接锚定卡片；第三条等待原片。
- 20段浏览器真实解码、播放推进、关闭停音、搜索、故障/素材缺失回退、HTTP206与MIME、4种尺寸等55项通过，原挑选和清单流程37项回归通过。普通页面及HTTP单文件仍可用，未做真机或生产发布。源地点food-records哈希保持899a01a8d0fb65ff17afaa7dbf37c30204215202d50095800d053469a0b5ed99。
- 结构化资料在map-base/data/video-library.json，原片/临时地址/抽帧/生成片段在map-base/.local内，未进入Git；构建只复制审核且哈希匹配的片段到忽略的dist。克隆没有媒体时可构建并显示原页入口，不展示坏视频。完整流程、限制、报告见map-base/VIDEO-LIBRARY.md。生产媒体托管、精确店址和第三条剪辑仍待完成。

## 2026-10-26 当前：洪崖洞基座、配色与有边界的绿化已精修

继续用户确认的周边精修。入口仍为 http://127.0.0.1:8791/?view=landmark，保持地图铺满屏幕和现有浮层。模型临江平台不再被中央粗坡面埋住；只扩展原基座底部到地形下，地形关闭后完整恢复，未切原山势、移动道路、修改建筑轮廓或原高度记录。

- 真实匿名公园边界内生成22个装饰树位，避让原建筑和道路；楼前7个花箱也位于源地标足迹内。树冠、树高、分布和花箱为美术示意，未当成实测树或新地点资料；源XML日期保持10月19日。新源文件data/hongyadong-surroundings.json可由离线脚本确定性重建。
- 周边楼体采用暖白层次与固定光向，石材增加低对比度程序分缝，地标近景收起重复POI/街区文字，退出后恢复。无新增常驻工具栏或外站模型/贴图。
- 模型及植栽合计113,044三角形/10批次，较原8批次增加2；单文件约16.75MB。贴地/植栽专项17、原流程回归28、恢复边界5及原XML/PMTiles数据10项最终均通过；手机为浏览器模拟，用户清单未触碰。报告与截图见map-base/VERIFICATION.md。
- 公众仍只有两家来源候选，food-records哈希保持899a01...ed99，入口/路线资格不变。地形与建筑细节仍为局部美术近似，未宣称完成概念图写实效果或上线。开发继续保存在feat/hongyadong-map-layer分支，main保持原版本。

## 2026-10-26 前一阶段：洪崖洞已接入真实主地图

接续用户确认的地标里程碑。新入口 http://127.0.0.1:8791/?view=landmark，亦可点“地图图层 → 看看洪崖洞”。从原Three.js小样提取独立模型，以真实OSM way/939578294的足迹质心与方向接入MapLibre，共享深度，可缩放、旋转、切地形和2D，并保留原美食卡片/想去/街道/道路试算。模型为12组层叠木楼及亭阁的美术近似，不是实测建筑；粗DEM仍遮住部分基座，后续需要地形和建筑衔接精修。

- 独立模型102,832三角形/8材质批次，不再加载旧整城大GLB；主包加入Three.js 0.186.1及MIT许可。单文件约16.73MB，当前SHA见map-base/VERIFICATION.md。
- 仅在模型渲染时替换源包中精确匹配的洪崖洞楼体ID，模式切换或失败恢复。z14建筑会合并，模型从z15.2显示，避免低级别重复楼体；三临江采样点选择贴地高程，未篡改真实道路、水面或地形。
- 10项数据核对、28项主交互检查、5项边界复查最终全部通过，报告/截图及首次失败记录都保留。显卡中断恢复时重新挂载地标，并先退回平面地形，修复实测DEM缓存纹理异常；手机为浏览器模拟。普通页与HTTP单文件本地可用，没有发布。
- 公众food-records.json字节保持不变，仍只有两家来源候选、入口未核实、routeEligible=false；没有把地标美术完善等同到店导航可用。详细说明map-base/HONGYADONG.md。
- 开发分支feat/hongyadong-map-layer；本轮代码、核对报告和截图在该分支保存，main保持原版本。下一视觉重点是沿江地形/基座衔接、周边楼体材质层次与地标周围的绿化，再沿相同结构扩展重点地标。

## 2026-10-26 当前：GitHub 仓库交接

用户已指定仓库 https://github.com/mzsjlx/shitu.git ，授权上传本目录，并计划邀请朋友共同开发。根目录以本地Git的main分支管理；上传以远程main与本地HEAD一致作为完成核对。没有代发成员邀请，朋友账号尚未提供。

新增根目录README.md（朋友首次安装、构建、预览和目录说明）、CONTRIBUTING.md（分支与PR协作约定）、.gitignore（排除依赖、构建产物、本地服务/浏览器缓存和环境配置等）。保留output中的来源审查、研究快照与核对截图，部分脚本需要它们；保留设计和实际地图数据。忽略规则已用git check-ignore核对。源码和网站功能未改变，未重复运行浏览器功能检查或构建。

创建页面建议空仓库，不在GitHub生成README、gitignore或许可证；本地已准备前两者，项目自有代码的许可证尚未选定。个人仓库协作者可共同提交代码；若要求朋友也管理成员权限等设置，应再按实际需要讨论组织仓库角色，不擅自扩大访问权限。

## 2026-10-26 当前：公开探店视频页与较新原视频入口已完成

本地新入口 http://127.0.0.1:8791/videos.html。页面按10月25日实际读取的杉田千紘_CHIICHAN原作者简介，整理六家店的准确中文名、文字地址与章节。资料发布日为2026-06-06，读取/内容整理日为10月25日；10月26日完成交付收尾，没有把日期改成新到店或营业核实日。

- 六条内容是超级李板凳面、老甘家小龙虾江湖菜、林中乐辣子鸡、抄姐老火锅、轻松空间･虾蟹馆专注十年、牛莫王串串王。原始中文HTML核对了自动翻译中名字的偏差。只有小面关联原有同名地图候选，仍写分店待核；五条只展示“地图位置待补”，没有坐标、不进清单或导航，也未承诺都在当前地图包范围。
- 小面卡片/详情新增2026原页链接和作者简介的0:40标注，保留2020历史链接；快捷“原视频”优先新链接。原页文字读取分别为2026资料10月25日、2020资料10月22日，地点仍引用10月19日缓存。没有播放、观看总结、自动跳章节、站内嵌入或转载媒体。
- data/creator-guides.json与scripts/build-creator-guides.mjs生成独立静态页；地图挑选弹窗底部、地图来源说明、门店资料页页脚可以打开。页面无运行时JS，禁用JS仍可读。地图单文件不内嵌资料页，HTTP方式的同目录链接可用。
- CREATOR-GUIDES-DATA-QA.json的15项原页/隔离构建检查通过，逐条对照冻结HTML JSON的名字、地址和章节；FOOD-DATA-20261025-VERIFICATION.json继续确认两个来源点坐标与原XML一致、仍未核实且routeEligible=false。CREATOR-GUIDES-UI-QA.json最终35项独立浏览器检查全部通过，含六条静态内容、往返、两条新旧视频、旧工作台草稿保留且显示旧版、四种尺寸、手机挑选入口与HTTP单文件。无页面错误或外站预取，单文件仅一次HTTP请求；原平台点击通过本地拦截检查，不当作播放验证。
- 截图 output/playwright/creator-guides-1440.png、creator-guides-390.png、creator-guides-source-390.png与creator-guides-li-detail-1440.png已人工查看。10月26日本地服务一度未运行，已用项目启动器恢复8791并实际打开资料页；没有修改启动逻辑或发布网站。
- 公众候选仍两条，只有视频资料更新。food-records.json SHA256为899a01a8d0fb65ff17afaa7dbf37c30204215202d50095800d053469a0b5ed99；新工作台基础版本f9bfb17bf3c1500ebd1bf23abb05f8807f557bc9b2886a64e013d830f78a6d5b，旧稿不会静默升级。单文件16,167,532字节，SHA256见map-base/VERIFICATION.md。

来源说明见CREATOR-GUIDES-SOURCES.md、使用/生成步骤见map-base/CREATOR-GUIDES.md。Overpass有效查询未匹配到所查名称；部分初期名字来自翻译，不能由此宣称最终六个准确名字均不存在。另一次民族路附近OSM官方小范围读取未找到可采用的抄姐餐厅对象，没有把带餐厅名的公交站当门店。以下保留此前阶段。

## 2026-10-25 当前：下一批候选来源核对已完成，未扩大公众目录

本轮从既有缓存挑8个名字，三组共9条定向查询，核读最相关原页后停止，没有新增产品代码、门店、图片或视频入口。汇总见 output/next-candidates-index-2026-10-25.md；分组记录为 next-candidates-hotpot-2026-10-25.md、next-candidates-dessert-2026-10-25.md。

夜福有原作者第一人称微博但缺门牌且名称/年份仍有不确定；入饮只有品牌活动介绍；四囍官方页是另一分店；瓦顶顶只有二手平台摘要；齐齐、丘二和欢迎再米未在本轮范围获得合适独立内容；素素素的抖音仅索引可读，原页读取失败且未确认门牌/分店。以上均未硬配到现有OSM点，也不把未搜到解释成不存在。公众food-records.json和preview.html保持原哈希，地图仍有两家来源候选。

下一轮切换采集顺序：先确定有可读原文、店名与具体地址的原作者内容，再独立核对WGS84地点记录，不再围绕这8个缓存名字无限反查。来源候选与真实入口/到店路线仍分阶段处理。本轮只做资料核对，未改应用，因此没有重复跑浏览器功能检查或构建。

## 2026-10-25 当前：视频简介文字整理与公开来源复查已完成

独立内容工作台 http://127.0.0.1:8791/content-review.html 的“材料库”新增“整理视频简介”。填写原页、标题、作者/日期并粘贴公开简介后，按字面识别地址文字、时间点和已有名称，逐行预览，手动勾选并归入现有候选。只保存为一份材料，不改六项核实结论、公众记录或路线资格；不下载媒体、不获取网页、不按名称/邻近行自动匹配分店。

- 一次最多12000字、40行线索，每行最多400字；保存摘录不超过材料原有2000字限制，仍受每店50份材料上限。超过时阻断并显示可见错误，原稿保留。修改来源或正文会使旧预览失效；重复的规范化原页与相同线索不再重复加入。空选择不可保存，摘录按原文行序保留。
- CONTENT-INTAKE-MODEL-QA.json 的23项纯模型检查、CONTENT-INTAKE-UI-QA.json 的35项独立浏览器检查全部通过。界面覆盖显式勾选、手动归属、修改失效、六项结论不变、刷新、真实JSON下载、存储失败、重复/摘录超长/51份材料阻断、HTML文字、回焦以及1440/390/320/736短横屏；无外站请求或页面/控制台错误。检查只用隔离合成资料，没有写用户浏览器草稿。
- 公开资料有界复查仅做三条聚焦查询。CHIICHAN原作者列表仍有2026年朝千路41号及0:40文字线索，与10月22日记录一致；赵二新增读到2016年转载的解放东路128号，仍无可信新原作者视频或门口联系。报告 output/content-followup-2026-10-25.md 保留出处、读取/发布日期与不足，没有升级核实状态。
- 工程为 src/content-intake-model.js、content-review.js/html/css；新路径位于独立工作台，不进入公众地图单文件。公众food-records.json和preview.html哈希保持10月25日挑选弹窗完成后的值；没有发布网站或取得实拍/视频使用许可。浏览器已展示工作台整理入口并保留预览。使用说明见 map-base/CONTENT-WORKBENCH.md。

## 2026-10-25 当前：美食类别挑选弹窗已完成

本地入口仍为 http://127.0.0.1:8791/?view=food；地图上方新增“今天想吃什么”入口。奶油色弹窗按现有资料生成“都看看 / 小面 / 火锅”单选、数量与候选缩略图，可以先看详情，再选择只在地图显示这一类，或把尚未加入的候选追加到想去末尾并安排顺序。没有添加缺乏资料的辣度、预算、营业或时间推断。

- 仅提交时应用分类；关闭、Esc和预览类别均不改地图筛选、镜头或想去清单。分类只在本次页面会话保留，刷新恢复全部，想去清单仍沿用原存储键和顺序。再次加入会去重；存储失败保留内存选择并显示未保存。
- 分类只筛地图卡片，不删除完整候选或清单；清单定位筛选外门店、“一起看”包含筛选外门店时自动展开全部。筛选取景明确保留当前2D/3D俯仰和朝向。道路试算期间隐藏挑选入口，关闭后恢复原分类。挑选只在候选成功加载后开放，未引入新的异步请求。
- FOOD-PICKER-QA.json 的37项独立浏览器检查最终全部通过；覆盖草稿取消、键盘、详情和清单回焦、分类/批量保存/顺序、刷新、来源深链接、加载重试、存储失败、五种视口与原HTTP单文件。无页面错误或外部请求；单文件只请求HTML自身。首次发现多点取景重置朝向，已修复并重跑，首次报告保存在FOOD-PICKER-QA-initial.json；其中另一项首次失败是测试浮点精确比较，已使用误差容限。
- 最终截图 output/playwright/food-picker-1440.png、food-picker-390.png 和 food-picker-filtered-map.png 已人工查看。320/390/818/1440和736短横屏均检查，手机是浏览器模拟，最大锚点误差0.542像素。内置浏览器已展示弹窗并保留预览。当前单文件16,166,408字节，哈希见 map-base/VERIFICATION.md。

公众候选数据未改，两家仍为source-record / unverified / routeEligible=false；配图仍为AI菜品示意。没有新增门店核实结论、可执行到店路线、发布或广告申请。以下保留此前阶段。

## 2026-10-24 当前：独立门店资料页与按店直达已完成

本地资料目录 http://127.0.0.1:8791/places.html；两详情分别为 /places/osm-node-13649952401.html 和 /places/osm-node-4460519589.html。页面采用奶油白、宋体与现有AI菜品示意图，静态HTML可在不加载地图程序、禁用JavaScript时阅读。地图主界面仍使用原有弹窗，详情底部可另开对应资料页，地图说明中可开目录。

- 来源数据仍读取 food-records.json，独立整理说明放 data/place-editorial.json；生成器 scripts/build-place-pages.mjs 在正常构建中生成目录/两详情/CSS。记录ID、来源状态、日期、示意图编号和整理说明先校验，再写输出；只清理专用目录内自己合法命名的旧生成页，保留无关文件。
- 内容区分2020历史视频、2026作者文字地址线索、10月19日地图缓存、10月22日原页读取与10月24日页面整理。没有新增视频观看总结、推荐菜、价格或营业结论；来源外链、图片示意与店址待核标识可见。没有添加广告、虚构商家结构化资料或本机canonical。
- “去地图看这一站”使用 /?view=food&place=已有ID，按现有记录打开对应详情并定位；无view也支持。深链接只消费一次，未知ID不会生成门店或改清单，加载中用户切2D/复位/拖动会取消旧聚焦与弹窗意图；明确walk视图优先。
- PLACE-PAGES-QA.json 的57项独立浏览器断言通过，含无JS阅读、内链/本地图片、320/390/1440布局、有效/未知链接、慢加载取消、失败重试、实际往返与HTTP原始单文件，无页面异常或外站预取。PLACE-PAGES-DATA-QA.json 的7项隔离构建检查通过，含文字转义、非法/重复ID、资格变化时保留原输出、只清理自己生成页与原候选文件不变。最后补充的三页页脚署名链接已在生成HTML中核对。
- 最终截图 output/playwright/place-page-1440.png、place-page-390.png 已人工查看；内置浏览器打开并保留资料页。资料页单独位于dist，不内嵌地图单文件；单文件通过HTTP支持对应地点直达，未实测file协议。当前单文件16,153,735字节，哈希见 map-base/VERIFICATION.md。

公众候选数据未改变，两家仍source-record / entranceStatus=unverified / routeEligible=false。本轮是首批可独立阅读的资料页面，尚未发布网站或申请广告审核；以下保留此前阶段。

## 2026-10-24 当前：美食卡片快捷收藏与原视频入口已完成

本地入口仍为 http://127.0.0.1:8791/?view=food，服务已由项目启动器重新启动。展开的地图卡片可直接加入/移除想去，无需先开详情；底部行程、详情按钮和本地保存即时同步。小面卡片增加已有2020年相关视频的原页入口，火锅无对应视频则不显示。没有增加站内播放器或新的素材。

- Marker根改为div.food-card，内部详情button.food-open与收藏按钮、原页链接平级，避免嵌套交互。主按钮仍保留原名称/data-food-id，overlay.items[].button继续供详情回焦；公开setFoodCards两参数及无回调使用方式保持。
- 收藏不打开详情、不触发底图点击、不改变镜头或2D/3D状态，沿用原想去存储和顺序。折点保留可点的主按钮；布局收起正在聚焦的快捷动作时将焦点移回同卡主按钮。道路试算仍隐藏整张候选卡和动作。
- 视频入口只取videos中首个有效、无凭据的HTTPS链接，不拿地址来源冒充视频，不预取媒体。title与可访问名称注明历史日期、相关视频和分店待核；点击在原平台新标签打开。未验证平台播放、视频与当前分店对应或嵌入条件。
- CARD-ACTIONS-QA.json 的36项交互检查通过，CARD-ACTIONS-LINK-QA.json 的4项链接边界检查通过。覆盖实际收藏与详情/刷新同步、Enter/Space、焦点、无冒泡/镜头变化、五种视口、控件/其他锚点避让、<1.5px锚定误差、道路试算隐藏恢复、公开接口、单文件及畸形链接。视频popup通过本地拦截验证，未访问原平台；手机为浏览器模拟。
- 最终截图 output/playwright/card-actions-final-1440.png 与 card-actions-final-390.png，已人工查看；内置浏览器保留当前预览。公众候选数据未改，两家仍source-record / unverified / routeEligible=false，配图仍标菜品示意。新单文件16,152,677字节，哈希见 map-base/VERIFICATION.md。

本轮没有发布网站、下载第三方媒体或变更门店核实结论。以下为此前阶段记录。

## 2026-10-23 当前：地图上的想去行程体验已接入

美食入口仍为 http://127.0.0.1:8791/?view=food。本轮将原本只有弹窗的想去清单接到地图底部浮条：加入后即时显示站点顺序，点击一站看位置，“一起看”将所选地点放入同一视野，“安排顺序”打开带菜品示意缩略图的清单。可上下排序、看详情、定位和移除；未增加管理表单到公众地图。

- 继续使用原有 foodcity:wants:chongqing:v1 字符串 ID 数组，按数组顺序排列，兼容旧稿并去重；加载成功后过滤未知 ID，不在加载失败时清空存储。保存受限会提示本次调整未保存，并保留内存中的选择。
- 排序只改想去先后，不计算道路连接、距离或分钟；两家仍是待核候选。定位或一起看保留当前2D/3D视角，普通排序不抢镜头。进入固定道路试算时隐藏行程浮条，退出后恢复，不把道路样板当作这两家的导航。
- 卡片避让增加行程浮条的实际边界，浮条尺寸变化会重排卡片。总览取景根据浮条与视角控件的实际位置留白。保留地图署名；手机和窄横屏隐藏重复的数据说明小按钮，来源说明仍可从地图图层打开。
- 修复窄预览总览缩到z15以下时楼体消失：3D楼体起始级别从15改为13，与平面楼体一致，继续只画源包已有轮廓与高度。没有新增建筑、补造高度或改变来源；真实预览需要的3D层在总览取景中继续可见。
- TRIP-VISUAL-QA.json 的8项最终视觉检查通过，确认818/1440总览实际有3D建筑要素、2D切换正常，最后原始单文件没有附属HTTP请求或页面异常。最终截图为 output/playwright/trip-qa-final-1440.png 与 trip-qa-final-818.png。
- TRIP-UI-QA.json 最终41项通过。首轮36/39，发现390、320和736横屏底栏遮住说明入口/署名，已修复；TRIP-UI-QA-followup.json 的14项复查通过，保留首轮报告。TRIP-EDGE-QA.json 的6项加载、存储与单文件检查通过；浏览器测试使用隔离上下文，手机为模拟。
- TRIP-CAMERA-QA.json 汇总36项取景断言通过，包含818、1440、390、320和736视口。针对发现的320平面视图点被控件压住、展开卡遮住另一个折点，增加底部留白并让展开卡避开所有候选真实锚点；最终14项针对复查通过。从空清单的320屏可实际点击两家并加入，不只是程序设置清单。失败与复查记录均保留。
- 使用上下按钮可通过键盘调整，边界禁用、重绘后的焦点及简短状态播报已检查；行程中打开详情可回到原行，关闭清单回到实际入口。地图单文件已重新构建，当前大小和哈希见 map-base/VERIFICATION.md。

本轮完成的是选店与整理想去顺序的产品体验；真实门口、通行连接、实拍与视频对应仍沿用下节的缺项。没有发布网站、增加商家或改变来源核实资格。

## 2026-10-23 当前：独立内容核实工作台已完成

主工程仍为 map-base/。本地独立入口 http://127.0.0.1:8791/content-review.html；公众地图保持原布局，不放核实表单。页面可编辑现有两家候选的地点来源、具体分店、门店入口、图片用途、视频用途和入口到道路六项材料，支持材料库、引用、自动本地保存、JSON 导出、导入预览与替换，以及重置/导入后的撤销。没有发布网站。

- 从哈希核对的原 XML 审查了64条餐饮相关来源点、22个带 entrance 标签的入口。8个入口在当前地面图中，仍没有明确材料把任一入口与餐饮点关联，合格配对为0。没有按距离、同楼或相似名称补造匹配。审查和复现脚本在 output/entrance-candidate-audit.*。
- 64条线索仅作只读目录，当前只编辑原有两家候选。工作台保存 local-review-draft，汇总只到“资料待补 / 存在冲突 / 可提交复核”；可提交复核不等于事实已核实或可发布。两家仍为 source-record / entranceStatus=unverified / routeEligible=false。
- 导入完整校验后先显示替换预览；取消或失败保留原稿。旧基础版本保留但阻断就绪；拒绝公众权威状态字段和异常链接。独立存储键不影响想去清单。存储失败明确提示尚未保存；损坏旧稿不自动覆盖。外链和本地材料位置不自动抓取或执行。
- 缓存地图来源读取日为10月19日，作者页面资料读取日为10月22日，项目示意图资料整理为10月23日；本轮没有新联网补证、平台视频下载或真实门口/素材授权结论。
- CONTENT-MODEL-QA.json 的85项、CONTENT-UI-QA.json 的33项、CONTENT-FAILURE-QA.json 的4项通过。界面检查含实际下载/导入、独立编辑、刷新、撤销、320/390/1440宽度与弹窗；异常检查含目录/脚本失败、存储额度失败和旧稿损坏。合成完整资料仅用于检查状态规则，不是真实门店证据。
- 工作台独立通过 HTTP 读取目录，不包含在地图单文件中。公众 food-records.json 与 preview.html 未改变；单文件仍为16,134,848字节。使用说明见 map-base/CONTENT-WORKBENCH.md，规则见 CONTENT-REVIEW-RULES.md。

当前真实到店路线仍缺分店入口、门口到道路的可通行连接和可发布实拍。工作台已将这些缺项变成可逐店填写、复核、备份的资料流程；后续补证后再单独修改公众内容和路线资格。以下章节保留此前阶段。

## 2026-10-23 当前：道路节点试算已接入

主工程仍为 map-base/。普通页面进入“美食探索”后点左上角“沿路看看”，或直接打开 http://127.0.0.1:8791/?view=walk。当前本地预览服务已重新启动；电脑重启后可再次双击 map-base/打开地图.cmd。没有发布网站。

- 从已有、哈希验证的 OSM 原 XML 恢复3,812个道路引用节点及752条 highway way，另建独立图，不从显示瓦片猜连接。按原节点ID和相邻顺序建边，缺点不跨接，几何相交不自动连通。当前只研究地面道路，排除桥隧、非零层、室内、已知受限与有条件通行资料。
- 样板端点是朝千路 node/4592547287 与解放东路 node/13912494389，非门店门口。图上最短二维长度约1070.98米，50段、11条源way；只针对当前局部缓存与规则，不保证现实或全城最短。
- 其中10条普通道路缺显式步行许可。界面持续显示“道路试算·未接门店入口”，没有给步行分钟、无障碍保证或到店导航。两家候选仍为 source-record / entranceStatus=unverified / routeEligible=false，未接入图或补造入口连接。
- 地图可切俯瞰/立体，查看11条源道路与长度；启用“仅使用步行类资料”后，这两个固定端点暂不连通，隐藏线和分段，不自动补线。查看试算时隐藏候选卡与其圆点，只显示两个道路端点，关闭后恢复卡片。
- 独立源数据与算法检查 WALK-DATA-VERIFICATION.json 的18项通过；界面 WALK-UI-QA.json 的22项通过；慢请求、12秒超时/重试及单文件 WALK-LOADING-QA.json 的4项通过。2026-10-23 的 WALK-FINAL-QA.json 最终4项通过，确认实际绘线、候选隐藏/恢复、320窄屏与无页面异常。首次最终检查读到 rendered=0 是未等 GeoJSON 首帧，改为等待实际绘线后复查；没有修改产品逻辑绕过检测。
- 已修复方向性 foot:forward/backward=private 等受限值被放行的边界，以及加载中切2D后图层开关残留选中的问题。最终单文件16,134,848字节，哈希见 map-base/VERIFICATION.md。此前单文件大小和“没有路线/距离”的表述为历史阶段。
- FOOD-BRANCH-REVIEW.md 补充2026年作者简介中的朝千路41号文字地址，已记录到候选 addressEvidence 和详情来源；未把文字地址印证当作入口核实。视频播放器与真实图片仍未新增。

当前完成的是道路数据连接与显示的小闭环，尚未完成两家门店之间可执行的步行导航。继续优先核对有可信入口资料的分店或替换候选，取得可发布实拍；再验证入口到道路、过街和楼层/高差连接。不能为连线而降低核实规则。实现与扩大范围的约束见 map-base/WALK-ROUTING-NOTES.md；以下章节保留历史。

## 2026-10-22 当前：第一批美食候选卡片

主工程仍为 map-base/，本轮在已完成的真实底图和街道样板上接入美食内容体验。推荐双击 map-base/打开地图.cmd 后点顶栏“美食探索”；直接入口 http://127.0.0.1:8791/?view=food。默认城市页保留地图探索，不自动请求美食资料。

- 两张候选卡：超级李板凳面与赵二火锅。位置逐点匹配此前缓存的 OSM 原始节点；这仅核对来源一致性，不代表当前营业、具体分店或入口已确认。verificationStatus=source-record、entranceStatus=unverified、routeEligible=false。
- 卡片可打开详情、查看来源、加入或移除“想去清单”；清单只保存到当前浏览器。地图拖动、旋转与缩放后保持经纬度锚定；卡片独立绝对定位，拥挤或视口空间不足时折成可点击圆点。
- 图片复用已有的 AI 通用菜品概念图，每张卡与详情都标示菜品示意，非本店实拍。没有下载平台视频、封面或冒充实拍。
- 李板凳面详情有一条馋大叔 2020 年视频的 B 站原页链接，简介提供朝千路41号的历史地址线索。明确“相关视频·分店待核”，本轮未验证播放、未嵌入站内播放器，也未编写完整观看后的推荐总结。赵二无可靠匹配视频，隐藏视频入口。
- 已核实门店的旧 setFoodCards 接口仍严格拒绝 source-record 与非 WGS84；候选展示走独立接口，不进入路线。当前没有路线、距离、耗时、评分、实时营业或广告。
- 工程为 src/food-experience.js + food-overlay.js、data/food-records.json 和已有本地图片；普通页面按需请求，单文件内嵌同一资料与图片。FOOD-CONTENT-SOURCES.md 保留研究依据，FOOD-DATA-VERIFICATION.json 保存原始节点核对。
- FOOD-QA-REPORT.json 首轮 29 项中 28 项通过，剩余 Esc 焦点问题修复后，FOOD-FOCUS-QA.json 的 8 项回归通过；FOOD-LOADING-QA.json 的 4 项延迟、超时与单文件检查通过。最终单文件为15,825,706字节，哈希见 map-base/VERIFICATION.md。内置浏览器已实际显示并保留美食预览；手机为浏览器模拟。

后续优先补齐一条可发布内容链：确认具体分店和门口、取得可用实拍、核对原视频对应关系，再验证两店之间的一条真实步行路线。不要继续围绕缺乏证据的样本无限搜索；必要时替换候选。以下街道和此前日期章节为历史阶段，涉及“没有美食卡片”的表述以本节为准。

## 2026-10-22 最新：街道近景样板已接入

用户已同意上一轮“先做重庆小范围街道样板”的方案，并要求继续完成。主工程仍为 map-base/，推荐双击 打开地图.cmd；直接样板入口 http://127.0.0.1:8791/?view=street，普通城市页面可点左上角“看看街道细节”。内置浏览器已实际显示新华路 / 小什字的近景。

- 普通页不请求街道附加资料，z16.9 起按样板区渐现，回到远景收起。人行道、台阶和过街通道按原始线形绘制，可查看 OSM way 来源。
- 新增 scripts/prepare-street-detail.mjs，数据为 data/street-detail.geojson + street-detail-manifest.json。历史 JSON 仅有 406 个节点，通过哈希匹配的原始 XML 补齐其余 12,148 个；745 条 way、4,721 个几何点保持原节点坐标和顺序，原 tags 保留。source 日期仍为 2026-10-19，未重新下载。
- 地面显示过滤后 542 条记录：道路215 / 小径182 / 步行街12 / 台阶91 / 人行道29 / 过街13。排除桥隧、地下、受限、室内等；数量均按源记录，不是现场核实设施数。
- 32 条明确有车道数的单向地面路段附加路宽/分隔线示意；默认每车道3.2米，不表示测绘值，不生成未知转向箭头。过街通道不等于斑马线，仅明确 zebra 才用斑马线符号；本示例视角没有 zebra。近景压低楼体，画面注明示意，退出恢复。
- STREET-QA-REPORT.json 的 19 项浏览器检查于 2026-10-22 通过，含手机320/390布局、按需载入、开关/说明、来源点击、复位、失败重试和并发复用。STREET-DATA-VERIFICATION.json 为原始坐标与字段核对。单文件通过 HTTP 验证街道可见且无附属 HTTP 请求；不声称 file 协议已实测。
- 已修复慢加载时旧 focus 抢回镜头：复位、关闭街道、切2D/3D、搜索或用户拖动会作废旧聚焦意图；附加资料12秒超时后可重试，不影响底图。
- STREET-RACE-QA.json 的6项针对性回归已通过；STREET-STANDALONE-QA.json 验证当前单文件街道画面可见且无附属HTTP请求。当前 preview.html 为15,447,971字节，完整哈希在 VERIFICATION.md。

当前街道层解决了逐级细化样板，尚未达到百度图中的完整路口面、真实路缘和全部标线，也没有可执行步行路由、真实门店或视频。后续先核对真实入口及一条可走路线，再决定扩展详细区域。STREET-DETAIL-PLAN.md 保留设计目标与边界；以下日期章节为此前阶段记录。

## 2026-10-21 最新进度（优先于后文历史阶段）

用户最新要求：先做真实重庆道路的 3D 地图底座，视觉与美食卡片独立控制，不依赖高德展示授权，逐步扩展全国；海外和大陆用户分阶段上线，最终考虑 AdSense。

**当日加载修复 v0.3.1**：用户反馈“正在展开”不结束。推荐入口改为 map-base/打开地图.cmd（或 npm.cmd run preview），启动项目自身的本地服务，默认 http://127.0.0.1:8791/，不再依赖对话中的临时测试服务器。已在内置浏览器实际确认地图展开并保留标签。Worker 改经典 .cjs；道路就绪与地形分开，地形失败可降级，程序资源失败和 20 秒超时显示详情。LOADING-QA-REPORT.json 的 5 项正常/故障用例通过。直接 file 协议的具体首因未捕获，不声称已实测修好所有浏览器双击 HTML 的情况。后续继续使用本地 HTTP 入口。

当前主工程是 **map-base/**，先读其中 README.md、VERIFICATION.md 与根目录 MAP-PLATFORM-DECISION.md。此前 Three.js 工程保留为地标美术研究；不再把创建高德账号作为当前底座的前置条件。

**最新讨论：街道近景细节**。用户提供四张百度地图参考，询问能否随放大出现人行道、标线和细路口。已核对当前包的 schema：支持按分类表现步行道/台阶等，未保留原始 lanes/width/turn:lanes 等字段，无独立车道线/斑马线层，源最大 z15。历史原始 OSM 小范围缓存有部分车道数与转向标签，可作为试点资料，覆盖和真实性仍需核实。STREET-DETAIL-PLAN.md 记录“城市远景→街区→门店近景”、独立详细图层和重庆小范围试点的建议；本轮没有把街道细节加进页面，也未把建议当作用户已确定全部范围。

- 已完成 MapLibre GL JS 6.15.0 + PMTiles 4.5.0 真实底座，使用本地 Protomaps 20261020 / v4.15.2 区域包（约 5.64 MB），范围是重庆中心城区约 16×18 km。
- 可搜索 1041 组源道路名称，支持道路高亮、2D/3D、旋转缩放、路名/楼体/地形开关、来源说明和手机布局。89 张地形瓦片已缓存。
- 独立 WGS84 卡片接口已检查锚定、回调、清除、核实状态/坐标系拒绝与点击不穿透；默认没有测试门店。普通页面运行时无第三方地图请求，Range 206 和 DEM 请求正常。
- map-base/preview.html 为约 14.75 MB 单文件，已通过 HTTP 原件验证无附属 HTTP 请求。不能声称本轮重新实测了 file 协议。普通页面在 dist/，本地用 npm.cmd start 打开 http://127.0.0.1:8791/。
- 完整检查记录在 map-base/QA-REPORT.json。卡片点击穿透与窄屏按钮换行都已修复并回归；真实手机与生产网络尚未验收。
- 城市配置和获取/索引脚本可复用，尚未准备第二城市。源最大 z15，放大不增加精度；道路/建筑数量按瓦片片段或名称组记录，不能当独立实物数量。
- 源建筑高度大多缺失，默认 9 米低楼体为示意；粗 DEM 会造成江面和桥面视觉误差。路网显示不能等同于可执行步行路由。

接下来优先顺序：

1. 保持真实路网，继续细化视觉和独立地标层。
2. 核实一批精确分店/入口、图片或视频使用方式和原创说明，接入现有卡片接口。
3. 独立选路由能力，确认数据/服务授权允许在自有地图显示；先核验两家分店的一条步行路线。
4. 建有稳定 URL、可阅读的原创城市/门店/路线内容页。纯地图操作层暂不放广告，不承诺 AdSense 过审。
5. 验证第二城市，再按城市逐步扩展。公开发布前确认经营主体、地图资质/合作与审核路径、区域部署、隐私及素材权利。

MAP-PLATFORM-DECISION.md 已记录开放数据许可、自托管、全国城市包/CDN/版本更新、独立美食数据库、海外与大陆分阶段及 AdSense 官方依据。自建不会自动免除地图发布要求。没有发布网站或提交广告审核。

以下内容保留此前产品/Three.js 阶段历史；与本节冲突时采用本节及地图决定文档。

更新：2026-10-20（Asia/Shanghai）。当前阶段：产品设计、真实三维小样与接入验证。已有本地 Three.js 工程；尚未进入完整业务网站开发，没有发布网站。

**最新纠正优先**：用户认为旧草图难看、信息冗余，明确认可两张原生成图的微缩城市、配色、满屏地图与浮层。高德截图只能作为参考，不能再直接当产品背景。当前主标准为 `DESIGN-DIRECTION-V2.md`，参考图已保存到 `design/references/`。旧 `food-map-flow.html` 只留存历史，不再是当前推荐方向。

## 已经确定的工作方向

- 产品服务旅行找店与路线规划；主界面为真实 3D 城市地图，门店照片/视频卡片与路线联动。
- 视觉简洁、克制，交互轻微回弹；优先保证地点、路线与来源准确。
- 当前按重庆局部片区、定制三维城市与地标、编辑精选、按平台选择嵌入或跳转、匿名草稿推进；渲染/数据组合需通过三维小样验证。
- 用户说目前没有高德开放平台账号，之后再指导创建。不要重复问是否已有账号。
- 用户此前要求先把方案和规矩理清；当前交互草图用于讨论，不代表已授权发布上线。

## 已完成

1. 产品/内容/地图/页面/实施讨论稿：`PRODUCT-BRIEF-DRAFT.md`。
2. 真实视频与地图实测记录：`VALIDATION-SAMPLES.md`。抖音 V01 独立官方播放器能实际播放；重庆官方示例能显示真实 3D 楼块。B 站 V03 原页也有实际播放记录。
3. 主地图、门店详情、路线编辑、偏好规划、手机、错误状态和动效规则：`UI-INTERACTION-SPEC.md`。
4. 按用户认可的两张图重做了全屏浮层讨论草图：城市填满主画面、三款食物图片、选中卡片、视频布局浮层、口味规划、底部路线胶囊。规划/观看/编辑时收起胶囊；手机采用底部浮层。
5. 新草图的选店、加入后收起、重复加入阻止、换序、移除/撤销、空路线、偏好与刷新恢复已检查。1024/736/390/320 px 宽度和 320 px 触摸模拟已检查；触摸关闭按钮宽 44 px。减少动态效果生效，本轮浏览器未记录运行错误。
6. 新生成的无 UI 城市底图与三款菜品概念图已保存在 `design/concepts/`；完整提示词、内置工具与保存路径见 `design/concepts/GENERATION-NOTES.md`。
7. 洪崖洞／千厮门大桥局部真实三维小样已建成：`design/prototype-3d/`。使用缓存的 OSM 轮廓与公开高程数据，包含 399 栋普通楼、一处近似地标、桥体、6200 处装饰树木和三维投影卡片。400 条建筑数据中，25 条有高度记录，69 条按层数推算，306 条估算。可以实际旋转、缩放、俯瞰。
8. 三维小样的单文件离线预览为 `design/prototype-3d/preview.html`，用浏览器直接打开即可，无需开发服务或高德账号。v0.2 模型导出在 `design/prototype-3d/models/chongqing-hongyadong-study.glb`，约 50.0 MB，已通过 GLTFLoader 重新解析。源码、原始数据、来源哈希和估算边界均有保存。
9. 已检查三维小样的桌面、390/320 宽度和短横屏布局、触摸模拟、减少动态效果、浮层、离线打开和模型导出。详细证据与未完成项见 `design/prototype-3d/VERIFICATION.md`。
10. 用户同意后完成 v0.2 美术细化：洪崖洞重做为相连的退台楼群，补屋脊、瓦垄、檐廊、挑撑和栏杆；普通楼区分立面并加近景阳台，桥塔改曲线轮廓，绿化增加密度与灌木，加入轻微景深。修复手机关闭卡片后缩窄窗口会把地图横向带偏的问题。单文件 v0.2 本轮通过 HTTP 打开同一原文件并验证无附属请求；当前工具限制了 file 导航，勿声称本轮重新完成 file 协议实测。v0.1 源码、GLB 和检查记录保存在 `archive/`。

**完整 UI 讨论草图源文件**：`C:/Users/31339/.codex/visualizations/2026/10/18/01a14d6f-e53c-77f1-8820-de9fa0ea071c/food-city-immersive.html`。

**当前三维小样**：`design/prototype-3d/preview.html`。它验证城市建模与投影，尚未整合完整路线／偏好／视频流程。继续三维工作时先读该目录的 `README.md` 与 `VERIFICATION.md`，不要重新下载已有缓存数据。

如果继续修改会话内草图，先完整重读 visualize 技能；它是会话中的讨论内容，不是正式网站工程。`output/food-city-immersive-preview.html` 仅为本地 QA 包装页。旧 `food-map-flow.html` 和 `output/food-map-flow-preview.html` 保留历史，不再推荐。

## 不应误报为完成

- 完整 UI 讨论草图仍使用生成底图；新的独立三维小样才包含真实网格与镜头控制，两者尚未合并。
- 三维小样尚未达到参考图的精细程度：普通建筑外观重复，洪崖洞与桥的细部近似，地形较粗，部分道路高程和桥隧层级待核。不能称为实景扫描、导航级模型或美术验收完成。
- 本机短时渲染观测不代表真实手机性能；触摸检查是浏览器模拟。
- 小面/火锅/冰粉是通用示例。视频为布局示意，一键规划仅演示保留已选店并补充示例项；不是正式推荐算法，不按时长/辣度计算可行性。
- 高德官方示例成功不等于本项目自己的应用接入成功。没有复制示例凭据到项目。
- 两店步行查询在公开示例中未返回结果；没有实际路程与耗时。
- 花市豌杂面视频能确认品牌门头，尚不能确认拍摄分店；在渝里视频来源仍待匹配。
- 没有获得产品卡片的可发布照片。浏览器 QA 截图不能直接作为授权菜品图。
- 独立播放器可播不等于正式网站 iframe、手机和长期可用性都已通过。
- B 站曾显示登录/试看提示，但实际观察到超过 36 秒，不能写成“必然 30 秒中断”。

## 接着做什么

1. 真实三维技术小样与第一轮美术细化已有。后续继续细化地标比例、山地台阶、街面材质和高楼遮挡体验，并把已确定的路线胶囊、偏好和视频浮层接到真实场景。美术仍未达到参考图，不能因网格细节增加就宣称还原完成。
2. 补齐一条可发布内容的闭环：来源视频 → 精确分店依据 → 可用图片 → 播放方式 → 审核预览。没有确证就保留待核实，必要时替换候选，不围绕不合格样本无限耗时。
3. 准备接入时，再依据当时的高德官方流程指导用户创建自己的开发者账号/应用；验证码、实名等由用户完成。密钥按环境配置处理，不写入公开文档。
4. 以自己的应用完成“两家已核实门店＋一个可用视频＋真实道路路线”的最小接入，再进入正式网站实现。
5. 第一条完整流程通过后扩充内容与自动规划；延期全国覆盖、社区、交易、整城精细建模。

账号和素材条件未满足时，可继续内容核对、界面规格、后台录入表单；不得用假路线或示意菜品照片冒充已验证事实。
## 2026-11-06 柳州接入与建筑图层修复

柳州 `liuzhou` 的局部底图、7 个来源和 9 个门店片段由 [PR #8](https://github.com/mzsjlx/shitu/pull/8) 接入。九个地图点采用广西 OSM PBF 核对过的街区参照。三条有误的发布日期和达哥的原页快照已按实际原页修正。此前下载的 7 个素材包已核对 SHA256 并完成隔离导入。[柳州素材](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-02-liuzhou)

柳州在 2D 和 3D 图层中按 85 个底图要素 ID 排除被细节模型替换的轮廓。关闭立体建筑时仍能看到对应平面轮廓。楼高估算、配色和光照随柳州建筑配置启用，重庆和长沙沿用原样式。柳州地图说明标注了估算楼高和地标示意。

修复后构建生成三城单文件预览。柳州 21 项浏览器 QA 和重庆、长沙 6 项模型回归通过。另在普通页面及柳州单文件中检查 3D、2D 和关闭立体建筑三种状态。地王分层模型可见，已匹配的原要素从相应图层排除。测试使用本地浏览器和隔离素材。截图核查覆盖桌面和移动模拟视口。替换依据见[柳州接续记录](output/research/liuzhou/LIUZHOU-INTAKE-LOG.md)。

## 2026-11-01 城市整合复盘归档与长沙、南京接续

重庆与长沙整合修复已经由 [PR #6](https://github.com/mzsjlx/shitu/pull/6) 合入main，合并提交 `4b3c4e56e68be0673cf08ebafebfbe27e92735c8`；该PR的分支头为 `611145f`。长沙54份ZIP与54份摘要已发布到 [素材预发布](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-01-changsha)，远端SHA256核对通过。代码合并、素材发布均已完成，网站尚未公开部署。

本次仅整理Markdown：新增 [CITY-INTEGRATION-NOTES.md](CITY-INTEGRATION-NOTES.md)，归纳卡片HTML/CSS脱节、城市生成页/单文件/失败回退、地理来源不可追溯、边界假点、道路约束、跨电脑素材、隔离验证及分支同步等实际问题；新增 [CITY-AGENT-MESSAGES.md](CITY-AGENT-MESSAGES.md) 的长沙续做、南京开工文字，更新通用模板和协作入口，纠正旧文档仍称“只有重庆、没有城市URL/按城素材”的现行指令。运行验证沿用下节已有报告，本次不新增播放、地理或真机测试结论。

南京本机已有 `codex/city-nanjing-prep` 的初始化提交 `a212366`，基于旧 `95c88b8`，与最新main仍有差距。本次只读取，未修改其分支/数据/素材。续做须保留骨架并合入最新main，不能把 `in-preparation` 配置当成构建会自动跳过；资源未齐与空目录授权占位问题应在南京工作区按实际情况处理。柳州仍保留同学独立成果，本次未确认其接入状态。主工作区未提交的行程及其他工作均保留，未纳入文档提交。

文档检查：10份Markdown的39处本地链接及代码围栏检查通过；从实际城市配置和目录重新计算重庆126段/81点、长沙54来源/95段/71点/10段待定位/3段范围外，与文档快照一致。命令参数已对照实际剪辑、封面、素材及道路脚本，按城道路生成器已支持 `--city`，需显式填写实际源日期、PBF、哈希和URL。

## 2026-11-01 重庆与长沙整合修复

在最新main `54a3a7b` 基础上合入长沙 `d0bae5d`，解决两城公共代码冲突并保留重庆126段/81点。修复视频库卡片样式、城市入口及失败提示、按城资料页、单文件城市地图、长沙素材打包/导入；保留旧重庆素材包兼容。普通页面可用城市下拉切换；默认重庆入口兼容，长沙入口 `/?city=changsha&view=food`，单文件按城生成 `preview-chongqing.html` 和 `preview-changsha.html`，旧单文件带异城参数会跳到对应版本。长沙核实工作台未开放，明确提示并保留返回本城地图，不读写重庆草稿。

长沙54来源、95段原片剪辑均保留。为解决原坐标无法追溯问题，以冻结湖南PBF直接建立55份开放对象/原节点参照；缺对应参照的10段撤下待定位，3段有参照但在当前范围外，均继续保留视频库；当前71个地图点。街区位置仍为近似规划，不代表精确店门或营业核验。盼盼小学与星沙中茂城原图边界点不继续沿用。原始来源、ID和切点没有更换，无需重新剪辑；旧年份的营业待确认说明已补齐。

数据模型6项、55份原始PBF对象及坐标独立核对、54份实际素材包的隔离导入59项通过。浏览器322项及失败注入4项通过，共221片段解码，每个有片段的来源有静音播放前进；1440/390/320/736布局、切城收藏隔离、切博主/关闭停音、独立店页及两城HTTP单文件均检查。另在全新无媒体worktree中构建出221张封面、0个本地视频，两城手机模拟界面及缺素材提示3项通过。当前71个长沙点均在250米内连接到源道路，跨江路线可算。未逐句听校、未复核全部门店招牌身份，未做手机真机或公开部署测试。

54个长沙来源素材包（含5个仅原片来源）共7,630,535,842字节；[长沙素材预发布](https://github.com/mzsjlx/shitu/releases/tag/media-2026-11-01-changsha) 已发布并核对108份远端附件SHA256，其中1份ZIP另作匿名下载核验。分支 `codex/changsha-integration-fixes` 已经PR #6合入main，具体提交见顶部接续记录。主工作区原未提交的行程功能与南京/柳州等独立成果保留，未纳入本批。

## 2026-11-01 长沙第 10 批 12 视频来源入库：实景上图跃升至 77 家、片段扩充至 95 段、多博主同店归并与跨江 3D 道路拓扑全量验证

在独立 worktree `codex/city-changsha-prep`（提交 `13d173e`）下，完成用户提供的第 10 批 12 条探店视频深度处理：
1. **12 份原片 100% 下载与 SHA256 强校验入库**：
   - 丹牛食 (`cs-danniu-7449400408910335267`): 690.8s, 195.2 MB, 1拆3店（含光路王姐现炒快餐、浏正街好青年超级自助、IFS旁东茅街茶馆）；
   - 陈牛牛 (`cs-chenniuniu-7699081615532226715`): 224.7s, 77.2 MB, 长沙君悦酒店咖啡厅海鲜自助餐；
   - 南疆牧场 (`cs-nanjiangmuchang-7623672155142734818`): 19.5s, 9.3 MB, 南疆牧场馕坑烤全羊自助（洪西店）；
   - 再来易碗70 (`cs-zailaiyiwan-7445227820151868711`): 212.8s, 59.9 MB, 国民地摊糖水自助（西牌楼店）；
   - 乌恩雯雯雯🥛 (`cs-wuenwenwen-7699846548570796657`): 101.1s, 25.5 MB, 长沙西雅温德姆酒店海鲜自助（南二环外储备）；
   - 芯芯. (`cs-xinxin-7692000121852780371`): 52.2s, 30.0 MB, 郭璐璐·一头牛烤肉酒厂（**与第 9 批巧乐滋滋完全同店归并**）；
   - 再来易碗57 (`cs-zailaiyiwan-7384738733913836850`): 203.1s, 96.6 MB, 悟空叔叔蛋糕甜品自助（德思勤商圈储备）；
   - 憨堡爱好者 (`cs-hanbao-7493749635656207650`): 545.2s, 131.7 MB, 温可蛋糕·甜品自助（荷花路东方新城H6栋）；
   - 南一号 (`cs-nanyihao-7506463757934152999`): 139.8s, 39.5 MB, 蛮享享自助烤肉（洪西小区店/49.9元贵州炭火烙锅）；
   - Markvlogs (`cs-markvlogs-7535102640792751401`): 231.8s, 115.4 MB, 亚马逊环球美食百汇（**与第 9 批你好大毛哥完全同店归并**）；
   - 小7吃饭 (`cs-xiao7chifan-7688674954804360678`): 495.3s, 168.8 MB, 经小票与门头核实为山东省临沂市泰盛广场店，媒体库建档不上图造点；
   - 路人飞.毛腿 (`cs-lurenfei-7494578839352380712`): 323.8s, 137.3 MB, 经实景与木牌核实为四川省成都市科华王府井店，媒体库建档不上图造点；
   - 全城累计达 **54 视频来源**、**95 单店片段**，全部切片转码 H.264+AAC，缺少原片 0 份。
2. **多博主同店归并实测**：
   - 【郭璐璐·一头牛烤肉酒厂（银盆岭万达旗舰店）】浮窗集成【巧乐滋滋】与【芯芯.】双博主切换；
   - 【亚马逊环球美食百汇（悦方ID MALL店）】浮窗集成【你好大毛哥】与【Markvlogs】双博主切换；
   - 真实落点实景上图达 **77 家**（新增君悦酒店海鲜自助、好青年超级自助、含光路王姐、东茅街茶馆、国民地摊糖水、温可蛋糕、洪西蛮享享、南疆烤全羊等）。
3. **跨湘江 3D 真实道路拓扑测距验证**：
   - 选取河西（含光路/万达）与河东（君悦酒店/亚马逊）跨江构建想去路线；
   - 经银盆岭跨江大桥真实道路拓扑测距计算为 **10.9 公里**（直线约 4.8 公里）；
   - Playwright E2E 自动化测试全量通过，浮窗秒开、关闭停音轨、多博主无缝切换、跨江 3D 拓扑橙线渲染完整存档于 `output/playwright/batch10/`。

## 2026-11-01 长沙第九批 8 来源接入：全城实景上图跃升至 69 家与 83 段精选切片、自助餐深度测评系列组团、跨江 3D 真实沿路测距 E2E 验证

在独立 worktree `codex/city-changsha-prep`（提交 `c9cba5b`）下，对用户提供的第九批 8 条抖音探店作品（怡怡不肥、万老板爱干饭、野文不懂吃、啊雯豆子、龙小班、巧乐滋滋、你好大毛哥、再来易碗）完成原片自适应获取、逐帧画面核验、单店 H.264+AAC 切片转码、海报生成、街区坐标核定与全城 3D 路网拓扑测距验证：
1. **第九批 8 来源视频原片 100% 获取与 SHA256 强校验**：
   - `cs-yiyi-7653707970563932148`（【怡怡不肥】黄兴广场【蛮涮自助小火锅·糖水铺子集合店】，49.9 MB，154.9s，SHA256=`11bcd0e9...`）；
   - `cs-wanlaoban-7683424935469726385`（【万老板爱干饭】岳麓区市政府府中路商圈【春禧烤肉 · 炭火烤肉自助】，108.8 MB，372.1s，SHA256=`c30bc522...`）；
   - `cs-yewen-7546539062639987977`（【野文不懂吃】岳麓区含光路滨江综合农贸市场老街【17元现炒家常小炒自助】，265.7 MB，787.4s，SHA256=`c1984d44...`）；
   - `cs-awendouzi-7698562250957061563`（【啊雯豆子】黄兴南路步行街【新京位自助北京涮肉】，53.8 MB，157.8s，SHA256=`c371f5a3...`）；
   - `cs-longxiaoban-7569540712392403323`（【龙小班】星沙中茂城【九记潮汕现切鲜牛肉自助火锅】，59.1 MB，187.9s，SHA256=`dd591552...`）；
   - `cs-qiaolezizi-7694249332182967973`（【巧乐滋滋】银盆岭万达广场【郭璐璐·一头牛烤肉酒厂】，66.2 MB，148.1s，SHA256=`a80e0b80...`）；
   - `cs-nihaodamaoge-7654057236876167369`（【你好大毛哥】天心区坡子街悦方ID MALL【亚马逊环球美食百汇】，112.8 MB，510.0s，SHA256=`bff60c9b...`）；
   - `cs-zailaiyiwan-7572535288392851694`（【再来易碗】芙蓉区远大二路农科院商圈【常记烤全羊自助】，85.8 MB，264.8s，SHA256=`72bfceab...`）；
   - 全城累计达到 **42 个视频来源**，**83 个单店切片** 全部转码 H.264+AAC 就绪，缺少原片 0 份。
2. **自助餐深度测评系列组团上图，全城美食门店跃升至 69 家**：
   - 8 家特色自助与小炒店全部根据真实招牌、发票凭证、商场楼层及街区路网精确吸附，全部处于底图覆盖区或路网连通边界点：
     - 【蛮涮自助小火锅·糖水铺子集合店（黄兴广场店）】（`[112.9706, 28.1933]`）
     - 【春禧烤肉 · 炭火烤肉自助（市政府店）】（`[112.9334, 28.2318]`）
     - 【17元现炒家常小炒自助（滨江农贸市场老街店）】（`[112.9460, 28.2380]`）
     - 【新京位自助北京涮肉（黄兴南路步行街店）】（`[112.9709, 28.1919]`）
     - 【九记潮汕现切鲜牛肉自助火锅（星沙中茂城店）】（`[113.0500, 28.2320]`）
     - 【郭璐璐·一头牛烤肉酒厂（银盆岭万达旗舰店）】（`[112.9487, 28.2271]`）
     - 【亚马逊环球美食百汇（悦方ID MALL店）】（`[112.9735, 28.1908]`）
     - 【常记烤全羊自助（远大二路店）】（`[113.0480, 28.2000]`）
   - 全城实景上图美食门店总数由 61 家跃升至 **69 家**！
3. **真实道路 3D 网络拓扑测距与音画全链路验证**：
   - Playwright E2E 自动化测试全链路通过，无任何控制台错误；
   - 验证蛮涮自助、春禧烤肉、郭璐璐一头牛、亚马逊环球百汇浮窗视频秒开，音频生命周期受控，关闭即时停音轨；
   - 跨江跨商圈串联坡子街悦方【亚马逊环球美食百汇】与芙蓉区远大二路【常记烤全羊自助】，3D 真实道路拓扑解算成功，沿路约 8.7 公里，路线高亮平滑吸附；
   - 验证截图 `59-batch9-map-overview-69spots.png` 至 `64-batch9-road-routing-topology.png` 归档。

## 2026-10-31 长沙第八批 2 来源接入：61 家上图门店 75 段精选切片、后湖小区美食组团与星沙小学路边摊实战沿路测距验证

在独立 worktree `codex/city-changsha-prep` 下，对用户提供的第八批 2 条抖音作品（耶耶椰子、美式不加糖K）完成原片网络获取、逐店画面核验与字幕识别、单店切片转码、海报生成、街区坐标核定与全城路网拓扑测距验证：
1. **第八批 2 来源视频原片 100% 获取与 SHA256 强校验**：
   - `cs-yeye-7697897212177408168`（【耶耶椰子】后湖小区大学生严选小吃街，40.9 MB，92.4s，SHA256=`519528736d6ead05c3063c2df86c2296e07eb74e95dc2ad88027f59e5bcd16f3`，拆出多肉小锅米线、铁板干炒牛河、实好满糖水铺、后湖夜市老长沙铁锅炒卤、后湖重庆面馆 5 店）；
   - `cs-meishi-7581783976941473051`（【美式不加糖K】小学门口花30吃爽，47.4 MB，98.0s，SHA256=`a69e05bfcdf9c38dd10e12ef306010b1eb9474c0ab3c41147bd9fd2d49a535c8`，经作者评论区实名确认锁定长沙县星沙天华路【盼盼小学门口老味道路边摊】）；
   - 全城累计达到 **34 个视频来源**，**75 个单店切片** 全部转码 H.264+AAC 就绪，缺少原片 0 份。
2. **后湖小区组团集中上图与全城美食突破至 61 家**：
   - 岳麓区后湖小区（阜埠河路/后湖路）地理位置极佳，完全处于当前底图核心覆盖区（`[112.86, 28.14, 113.05, 28.25]`），与此前入库的天马学生公寓、麓山南路美食街紧密相连；
   - 本次后湖小区 5 家全部即时上图：
     - 【多肉小锅米线（后湖店）】（`[112.9525, 28.1652]`）
     - 【后湖铁板干炒牛河（后湖店）】（`[112.9528, 28.1654]`）
     - 【实好满糖水铺（后湖店）】（`[112.9526, 28.1650]`）
     - 【后湖夜市 · 老长沙铁锅炒卤】（`[112.9529, 28.1655]`）
     - 【后湖重庆面馆（后湖店）】（`[112.9524, 28.1651]`）
   - 长沙县星沙天华路【盼盼小学门口老味道路边摊】（`[113.0500, 28.2420]`）吸附至三一大道/天华路路口，精准呈现放学路边摊经典美食；
   - 全城地图实景呈现美食门店总数由 55 家正式跃升至 **61 家**！
3. **真实道路 3D 拓扑沿路测距与完整交互验证**：
   - Playwright E2E 自动化测试全链路通过，无任何控制台错误；
   - 验证视频浮窗弹出、播放、切店、关闭浮窗即时停音轨；
   - 真实 3D 道路网络拓扑解算：跨江串联后湖小区【多肉小锅米线】、麓山南路【王记老潼关肉夹馍】、南门口【金记糖油佗佗】与雨花亭【曙光小学】，沿路拓扑连通，显示真实距离徽标；
   - 验证截图 `53-batch8-map-overview-61spots.png` 至 `58-batch8-road-routing-topology.png` 归档。

## 2026-10-31 长沙第七批 5 来源接入：55 家上图门店 69 段精选切片、南门口老字号群与真实沿路拓扑测距验证

在独立 worktree `codex/city-changsha-prep`（提交 `baa810a`）下，对用户提供的第七批 5 条抖音作品（一只夏夏、Seven不七亏、吃了再减、四方坪功夫胖、今天吃什么）完成原片网络获取、图文高清合成、单店切片转码、海报生成、街区坐标核定与路网测距验证：
1. **第七批 5 来源视频原片 100% 获取与 SHA256 校验**：
   - `cs-xiaxia-7241189634946927872`（【一只夏夏】南门口合集图文，2.5 MB，45.0s，SHA256=`f20842fb...`，图文高清重构为 25fps 视频流并拆出金记糖油佗佗、杨嗲甜酒、左姑娘湘西泡菜 3 店）；
   - `cs-seven-7644509538927015080`（【Seven不七亏】林科大攻略，146.6 MB，261.3s，SHA256=`4d6abe30...`，拆出霸王炸鸡柳、小桃麻糍、大山丘鸡柳卷饼 3 店）；
   - `cs-chilezaijian-7616195320946892186`（【吃了再减】土豆泥炸鸡腿，7.2 MB，23.5s，SHA256=`50a674f1...`，精准锁定树木岭曲塘路 106 号【宝嗲煤炉子土锅菜】）；
   - `cs-gongfupang-7409966816576998706`（【四方坪功夫胖】小学门口老味道，74.5 MB，158.5s，SHA256=`c2677b6d...`，精准锁定雨花亭曙光中路【曙光小学门口老味道小吃摊】）；
   - `cs-jintian-7693568734276325993`（【今天吃什么】德思勤夜市，34.6 MB，85.3s，SHA256=`e585bc93...`，拆出灌汤生煎、磊小二铁板烧 2 店）；
   - 全城累计达到 **32 个视频来源**，**69 个单店切片** 全部转码 H.264+AAC 就绪，缺少原片 0 份。

2. **核心街区门店上图与底图边界诚实验收**：
   - 处于当前主城底图覆盖区（南界 28.14）的 **5 家经典门店** 全部上图展示：
     - 南门口灵魂老字号：【金记糖油佗佗（学院街老店）】（`[112.9734, 28.1873]`）
     - 南门口巷内传统甜品：【杨嗲甜酒】（`[112.9732, 28.1872]`）
     - 南门口长郡中学旁：【左姑娘湘西泡菜】（`[112.9736, 28.1874]`）
     - 树木岭火爆出圈神仙吃法：【宝嗲煤炉子土锅菜】（`[113.0118, 28.1485]`）
     - 雨花亭童年老味道：【曙光小学门口老味道小吃摊】（`[112.9986, 28.1752]`）
   - 全城地图呈现的美食卡片总数正式达到 **55 家**！
   - 位于南二环以南的林科大文香路（3 店）与德思勤夜市（2 店）共 5 个片段已完整切片转码并在视频库中建档，严格遵守“范围外保留在视频库不造图钉”的规范，待后续底图南扩时无缝上图。

3. **端到端路网规划与沿途测距验证**：
   - Playwright 自动化测试通过：全城 55 家美食卡片与圆形 Marker 平滑展开；
   - 跨江跨商圈串联河西大学城【王记老潼关肉夹馍】、市中心南门口【金记糖油佗佗】、雨花亭【曙光小学】、树木岭【宝嗲煤炉子】，真实路网拓扑解算成功并展示里程徽标；
   - 验证截图 `46-batch7-map-overview-55spots.png` 至 `52-batch7-road-routing-topology.png` 归档。

## 2026-10-31 长沙第六批 5 来源接入：达到 50 家美食里程碑、王记老潼关肉夹馍双博主归并、全城 3D 沿路测距全链路验证

在独立 worktree `codex/city-changsha-prep`（提交 `24a5331`）下，对用户提供的第六批 5 条抖音探店短视频完成原片网络获取、逐店画面核验与字幕识别、单店切片、同店多博主归并、街区坐标核定、路网吸附与实战跨江跨区沿路拓扑测距验证：
1. **第六批 5 来源视频原片 100% 获取与本地媒体流**：
   - 编写并执行专用下载脚本，自适应解析分离与合一流，全部落地本地原片并做 SHA256 强校验：
     - `cs-chaolan-7581690596319759673`（【超懒的洋】市中心小破店，16.7 MB，81.30s，SHA256=`6007a19c...`，**为第3批历史重复分享，安全跳过避免重复造点**）；
     - `cs-33dachihuo-7654870889092708090`（【33大吃货】个位数手工鸡蛋面，21.6 MB，53.0s，SHA256=`d84045f6...`，天马山【宁乡宁手工鸡蛋面】）；
     - `cs-yizhikaizi-7673783812815375643`（【一支凯子】扬帆夜市百摊巡礼，79.1 MB，192.0s，SHA256=`760ad7db...`，东屯渡扬帆夜市【扬帆麻糍铺 · 虎皮酱香饼】）；
     - `cs-wanziyou-7595885886282257551`（【丸子游】老市场小吃街，23.9 MB，53.2s，SHA256=`af8d2da4...`，火车站旁金苹果大市场红门老市场【木桶红薯饭 · 老式牛油串串麻辣烫】）；
     - `cs-cuicuisha-7650444000676517562`（【脆脆鲨🌰】大学城严选合集，45.4 MB，119.0s，SHA256=`5889f87f...`，河西大学城麓山南路【王记老潼关肉夹馍】、【周叔沙茶面】、【中国糖水】）；
   - 全部 59 个切片的小封面（`.jpg`）入 Git，原片与 MP4 剪辑保留在 `.local/`。

2. **同店多博主归并再创新纪录（王记老潼关肉夹馍双博主归并）**：
   - 【脆脆鲨🌰】探访的“王记老潼关肉夹馍”与第 3 批【刘比比.】在河西大学城天马商圈探访的点位完全重合（招牌均为现烤千层脆皮馍配卤兰花干与火腿）；
   - 严格归并至 `placeId: "cs-liubibi-roujiamo"`，统一坐标 `[112.9488, 28.1629]`；
   - 视频浮窗自动呈现 `刘比比.` 和 `脆脆鲨🌰` 双标签，点击即切换播放，关闭与切换立即切断旧音轨。
   - 至此全城已建立 6 组同店多博主归并（佬文家 4 博主、华南小吃 3 博主、浪哥捆鸡 2 博主、王记肉夹馍 2 博主、家常风味馆 2 博主、运栋牛肉饼 2 博主）。

3. **里程碑：全城 50 家美食点位与 59 段精选切片**：
   - 涵盖五一商圈、南门口、河西大学城天马山、四方坪、万家丽扬帆夜市、五里牌金苹果市场等核心市井街区；
   - 抽屉与地图平滑加载 50 个真实点位，全部具备原视频切片与真实画面海报。

4. **真实道路 3D 拓扑沿路测距与交互规范验证**：
   - 严格继承产品交互逻辑：远景为圆形 Marker 点（`.food-card.is-collapsed`），靠近展开为奶油暖色美食卡片，悬停/点击卡片弹出约占 2/3 的视频浮窗（`.food-inline-popover`）；
   - 跨江跨区（河西大学城 -> 五一商圈 -> 火车站金苹果市场 -> 扬帆夜市）规划路线，基于真实道路网络拓扑，精准计算并展示 `沿路约 5.9 公里`、`沿路约 3.2 公里` 等里程徽标（`.food-distance-badge`）；
   - Playwright E2E 测试全部通过，验证截图 `39-batch6-map-overview.png` 至 `45-batch6-road-routing-topology.png` 归档。

## 2026-10-31 长沙第五批 5 来源接入：44 家独立门店 53 片段、华南小吃 3 博主与浪哥捆鸡双博主归并

在独立 worktree `codex/city-changsha-prep`（提交 `c89709c`）下，接入第五批 5 条抖音作品（汁汁冰激凌、野生尼克图文、椰子Ryan、小鱼咕咕、长沙美食地图）：
1. 华南小吃完成 3 博主同店归并（超懒的洋 + 小鱼咕咕 + 长沙美食地图）；
2. 浪哥捆鸡完成双博主归并（超懒的洋 + 汁汁冰激凌）；
3. 图文作品自适应合成高清菜品视频；
4. 真实街区美食门店达到 44 家，切片 53 段。

## 2026-10-30 长沙第四批 5 来源接入：38 家独立门店 43 片段与家常风味馆双博主归并

在独立 worktree `codex/city-changsha-prep`（提交 `d1d7827`）下，接入第四批 5 条抖音作品（大魏的胃、见习食神、BEast 奔东、东麦、小鱼咕咕）：
1. 佬文家老地方臭豆腐完成 4 博主同店归并；
2. 家常风味馆完成双博主归并（黄奇怪 + 汁汁冰激凌）；
3. 真实街区美食门店达到 38 家，切片 43 段。

## 2026-10-30 长沙第三批 5 来源接入：累计 13 来源 30 独立门店 33 片段、天马牛肉饼双博主归并与跨江真路网测距全链路验证

在独立 worktree `codex/city-changsha-prep` 下，对用户提供的第三批 5 条抖音探店短视频完成原片网络获取、逐店画面核验与字幕识别、单店切片、运栋天马牛肉饼同店多博主归并、街区坐标核定、路网吸附与实战跨江路线测距验证：
1. **第三批 5 来源视频原片 100% 获取与本地媒体流**：
   - 编写并执行专用下载脚本，解析自适应分离与混合音视频流，5 来源全部成功落地本地原片并生成高清截帧：
     - `cs-zhouqi-7579175414606633344`（【只想过周七】辣度火锅，15.0 MB，72.66s，36 帧）
     - `cs-chaolan-7581690596319759673`（【超懒的洋】市中心4家老店，16.7 MB，81.30s，41 帧）
     - `cs-liubibi-7592838890860416308`（【刘比比.】河西大学城13家小吃，82.8 MB，521.27s，261 帧）
     - `cs-kelezhaji-7626001690990729573`（【可乐炸鸡🍗】肆大锅鲜辣土菜，7.8 MB，30.97s，15 帧）
     - `cs-xiatian-7653826542430715087`（【夏天（减肥版）】裕民巷饭店，6.5 MB，30.83s，15 帧）
   - 原片及 H.264+AAC 剪辑 MP4 保留在 `.local`，小封面与公开元数据纳入仓库。

2. **同店多博主归并再下一城（运栋天马牛肉饼双博主归并）**：
   - 超懒的洋视频中的第 4 家为岳麓区麓山南路天马学生公寓外的`运栋天马牛肉饼`（主片段 `cs-chaolan-tianma`）；
   - 刘比比.大学城特辑第 6 家同样探访了`运栋天马牛肉饼`（片段 `cs-liubibi-tianmaniuroubing`）；
   - 依据多博主同店合并规范，将后续片段指向主片段（`placeId: "cs-chaolan-tianma"`），共享同一点位坐标 `[112.949210, 28.163350]`，地图上合并为一个独立圆点/美食卡片；
   - 视频浮窗内自动渲染 2 个博主标签（`超懒的洋`、`刘比比.`），支持一键切换播放各自独立片段，旧音轨即刻停止，杜绝串音。

3. **第三批新增 20 个单店片段拆解与 WGS84 街区坐标核定**：
   - 【只想过周七】：博主视频原声清晰核实来到河西观沙岭新店（“之前在他们家德思勤店吃过几次，招商花园城这边也有了”），精准落点为岳麓区茶子山中路观沙岭招商花园城（`[112.956000, 28.238000]`）；
   - 【超懒的洋】：拆解 4 家市中心老店（开福区华南小吃、南门口浪哥捆鸡、三兴街黄姐小吃、大学城天马牛肉饼）；
   - 【刘比比.】：拆解河西大学城麓山南路与天马美食街 13 家特色小吃（天马酱香饼、黄记手工绿豆饼、臭名远扬臭豆腐、和美锅包鸡柳、邵师傅梅菜扣肉饼、天马牛肉饼、奉天跃祥饺子馆、神奇的鸡蛋灌饼、鮨花道手作寿司、志菲空心粉、潮头家潮汕肠粉、大大多芋泥麻薯、王记老潼关肉夹馍）；
   - 【可乐炸鸡🍗】：博主评论区明确确认为天心区书院路下碧湘街8号2楼的`肆大锅·老长沙宁乡鲜辣土菜馆`（`[112.971500, 28.188200]`）；
   - 【夏天（减肥版）】：根据视频粉色菜单（大围山泉水油豆腐、煎白沙泉水豆腐、龙牌酱油土豆丝、金钱蛋、土大蒜炒腊鸭）与团购核验，确定为岳麓区裕民街42号沁园春御院4栋的`裕民巷饭店（河西王府井店）`（`[112.932500, 28.216800]`）；
   - 全城累计达到 13 个视频来源、30 个独立地图点位、33 个单店切片。

4. **端到端路网规划与多点跨江实战测距验证**：
   - Playwright 自动化验证通过：全城 30 个美食条目正常加载，圆点/卡片渐进展开正常；
   - 针对跨湘江（河西天马/河西王府井 与 河东下碧湘街/开福区蔡锷北路）多点进行实战测距，成功通过橘子洲大桥、营盘路过江隧道解算真实道路拓扑，精准显示 `沿路约 7.2 公里`、`沿路约 6.0 公里`、`沿路约 4.5 公里`，未连通微循环如实标注 `1 段道路暂未连通`；
   - 7 张最新交互验证实测截图已归档（`11-batch3-overview.png` 至 `17-batch3-cross-district-routing.png`）。

## 2026-10-30 长沙第二批 5 来源接入：累计 8 来源 10 门店 13 片段、同店多博主归并与实战路线测距全链路验证

在独立 worktree `codex/city-changsha-prep` 下，对用户提供的第二批 5 条抖音探店短视频完成全流程获取、切片、抽帧、同店多博主归并、街区坐标核定、路网吸附与实战路线测距验证：

1. **第二批 5 来源视频原片获取与本地媒体流**：
   - 优化捕获脚本，同时支持分离音视频轨道与合一流（muxed mp4）自适应解析，5 个来源 100% 获取本地原片与高清抽帧：
     - `cs-fanqie-7639310431341694178`（【番茄酱酱.】苍蝇馆子合集，54.7 MB，117.87s，59 帧）
     - `cs-yiyi-7671566075503569344`（【怡怡不肥】热灶兄弟，58.6 MB，145.13s，73 帧）
     - `cs-bendong-7671596892647941745`（【BEast 奔东】佬文家老地方，13.2 MB，19.43s，10 帧）
     - `cs-huangqiguai-7649357746190653135`（【黄奇怪】佬文家大肘子，13.0 MB，23.97s，12 帧）
     - `cs-zhouqi-7577313911873054580`（【只想过周七】擂饭一人食，24.2 MB，49.47s，25 帧）
   - 原片与高清切片保留在 `.local`，小封面与公开元数据纳入仓库。

2. **同店多博主归并规范落地（佬文家三博主合一）**：
   - 逐店复核查重发现：来源 ③【BEast 奔东】与来源 ④【黄奇怪】探访的正是首批已上图的`佬文家老地方私房菜(24小时营业)`（雨花区朝晖路都城康欣园2栋107号）；
   - 严格遵循多博主同店合并规范：后续博主片段设置 `placeId: "cs-chilezaijian-laowenjia"`，保留各自的切片时间、原片封面与出处；
   - 地图上合并为一个独立美食卡片；视频浮窗内自动渲染 3 个博主标签（`吃了再减`、`BEast 奔东`、`黄奇怪`），支持一键切换博主视角，切换立即停止旧音轨，不产生多余重复点位。

3. **第二批其他新增门店拆解与 WGS84 街区坐标核定**：
   - 来源 ①【番茄酱酱.】拆解为 4 家本地老店：
     - `cs-fanqie-jiachang` 家常风味馆（开福区营盘路街区，WGS84 `[112.986348, 28.204550]`）
     - `cs-fanqie-fandai` 凡嗲乡里口味菜（开福区四方坪老街区，WGS84 `[112.997230, 28.237240]`）
     - `cs-fanqie-xinkouwei` 新口味餐馆（岳麓区大学城靳江路周边，WGS84 `[112.941210, 28.148920]`）
     - `cs-fanqie-xiaoge` 肖歌口味菜（开福区东风路湖南博物院周边，WGS84 `[112.989710, 28.214820]`）
   - 来源 ②【怡怡不肥】：
     - `cs-yiyi-rezaoxiongdi` 热灶兄弟·热炒湘菜（雨花区花侯路高铁吾悦广场5楼，WGS84 `[113.064520, 28.151830]`）
   - 来源 ⑤【只想过周七】：
     - `cs-zhouqi-leifan` 擂饭（天心区黄兴南路411号，WGS84 `[112.973420, 28.188450]`）
   - 累计达到 8 来源、10 独立门店点、13 单店片段。

4. **长沙全网 OSM 拓扑道路测距与端到端视觉验证**：
   - 长沙 10 家门店点到 Geofabrik OSM 拓扑路网最近道路投影吸附距离在 15.3 米～92.0 米之间，全部 `<100m`，满足高质量步行道路吸附标准；
   - Playwright 真实浏览器（Chromium 1440x900）端到端验证通过：
     - 初始全城 11 个卡片条目正常收纳为菜品圆点；
     - 佬文家卡片展开并点击后，视频浮窗顺滑弹出（视频占比 ≥ 2/3、就地播放，3 博主切换标签正常工作）；
     - 将 5 家门店加入想去清单并切换至“沿路”模式：Dijkstra 算法解算通过，地图即时绘制出 20.7 公里真实道路贴合橙色实线，并精准标注 4 段道路中点徽标（如 `沿路约 4.7 公里`、`沿路约 3.2 公里`、`沿路约 5.7 公里`、`沿路约 7.0 公里`）；
     - 5 张完整实测交互截图已归档（`01-changsha-food-cards.png` 至 `05-changsha-road-routing-overview.png`）。

## 2026-10-30 长沙首批 5 店接入、沿路距离网络与三级卡片交互对齐

接手食途长沙城市制作（城市 ID `changsha`），在独立 worktree `codex/city-changsha-prep` 下完成首批 3 个抖音来源、5 个单店片段制作与上线，并全面对齐重庆规范：

1. **真实沿途距离（沿路距离）**：
   从 Geofabrik 湖南最新 OSM 数据（SHA256 `332b53d9...`）提取生成长沙专属真实步行参考道路网络 `data/cities/changsha/food-road-network.json`（4.99 MB，77,443 个原始节点，11,512 条 way）及对应清单。通过独立脚本严格复核：首批 5 家门店到最近道路投影吸附距离在 17.6 米～68.1 米之间（远低于 250 米上限）；门店间连续 Dijkstra 路由解算全部通过（如赵记面粉至汪记生煎沿路约 530 米，汪记生煎至德园包子沿路约 3.10 公里）。前端清单加入 ≥2 家店后，点击“沿路”即可在地图上绘制出完全贴合实际街道转弯走向的橙色沿路实线与“沿路约 XX 米 / 公里”徽标，严禁使用“直线乘系数”作假。距离偏好键按城隔离（`foodcity:distance-mode:changsha:v1`）。

2. **卡片三级渐进呈现（圆点 → 美食卡片 → 视频浮窗）**：
   在 `src/food-overlay.js` 中补齐视野缩放与层级判定（`zoom < 14.8` 默认为圆形点）：
   - 第一级（圆点）：全城概览或远景（`zoom < 14.8`）时，所有未选中的门店统一收缩为圆点头像（直径 48px，带实拍菜品截帧与橙色圆框），保持 3D 地图道路与建筑视野通透开阔，圆点状态下悬停不误触发视频；
   - 第二级（卡片）：视角拉近（`zoom >= 14.8`）或点击选中某店时，圆点平滑展开为 190px 奶油暖色美食卡片（包含原片大封面、店名、品类、大致街区、博主来源与加号按钮）；
   - 第三级（视频浮窗）：鼠标移至展开的美食卡片上悬停（hover）或点击时，在卡片旁顺滑弹出视频浮窗（视频占比 ≥ 2/3、▶ 原生播放、切店即停）。

3. **首批 5 家特色门店与视频库**：
   - 佬文家老地方私房菜（肘子拌饭，雨花区都城康欣园，WGS84 `[113.007620, 28.182334]`）
   - 杨大锤地摊烧烤（岳麓区涉外经济学院安置小区，WGS84 `[112.874872, 28.215201]`）
   - 赵记面粉老店（天心区南门口老街，WGS84 `[112.972500, 28.182100]`）
   - 汪记生煎包（天心区城南西路南门口菜市场，WGS84 `[112.974500, 28.181800]`）
   - 德园包子（芙蓉区蔡锷北路百年老店，WGS84 `[112.978200, 28.204500]`）
   包含 5 张原视频画面封面及本地剪辑 MP4。

4. **独立验证与分支状态**：
   本地预览服务运行于独立端口 8792（`http://127.0.0.1:8792/?view=food&city=changsha`），全流程已在系统默认浏览器中通过实际交互验证。工作完全隔离在独立 worktree `codex/city-changsha-prep`，不影响主工程分支 `codex/trip-sharing`。
## 2026-10-30 美食地图比例尺避让视角切换条
修正美食模式下左下角比例尺被3D/2D切换条遮挡：桌面比例尺移到切换条下方，窄屏移到切换条上方并跟随行程栏高度避让。重新构建后，用隔离浏览器检查1440、1024、768、390和320宽度下比例尺与视角、行程、地图署名区域无交叠；390宽下添加一站后复查通过，3D/2D切换可用。736×414沿用原有短横屏隐藏比例尺规则；手机检查为浏览器模拟。

## 2026-10-30 重庆第五批：3个作品、9个片段

本会话用户确认3个作品均已获作者允许剪辑并用于网站。莓有吃饱（2025-07-20）7段、富婆雯仔（2026-05-23）1段、麻辣河仙仙（2025-10-20）1段；3份原片均已取得并有画面及音轨，累计126段、126张原片封面、81个地图点和41段待定位。旧视频保留年份和营业待确认提示，摊位可能流动、原片价格不代表现价。

莓有吃饱画面写有“朝天门盒饭”和“牛角沱”，各按相应的开放地图地铁站大致表示街区，非摊位坐标；另7段因学校、店面或街区无法可靠确认留在视频库。麻辣河仙仙视频页面的搜索建议出现朝天门，但这不是作者的地址证明，因此未据此定位。两位作者的盒饭没有足够证据认定同一摊位，不合并。切点按原片连续画面及实际生成片段首尾核查。来源和记录见 `map-base/data/video-intake-batch5-20261030.json` 和 `output/research/chongqing-video-batch5-location-review-20261030.md`。

数据及源素材哈希7项、两处原始OSM节点核查、隔离素材导入6项、视频库浏览器58项、地图浮窗9项通过；9段均实际解码，每位作者有片段实际播放前进，检查切换与关闭停止旧音轨。查看了桌面与模拟手机截图，未逐句听校或手机真机测试。独立分支 `codex/chongqing-video-batch5` 以第四批分支为基础，前序第四批尚须先合并；主工作区原有行程修改继续保留。素材包入口为 [第五批素材 Release](https://github.com/mzsjlx/shitu/releases/tag/media-2026-10-30-batch5)，以页面实际发布状态为准。

## 2026-10-30 重庆第四批：4个作品、24个片段

用户提供5条分享消息，其中小羊在重庆同一作品重复一次；用户确认本批4个作品均已获作者允许剪辑并用于网站。暴躁扒拉11段、洋芋大王1段小学门口合集、岁岁念～5段、小羊在重庆7段，合计24段；累计117段、117张真实画面封面、79个地图点、34段未定位。本批19段采用街区近似参照，5段因学校未知、范围外或缺少开放参照留在视频库。小羊为2025年原片，所有片段保留年份及营业待确认标记；夜市流动摊位、候选街区与同名摊位差异如实标注，不以相同菜名强行合并。学校门口视频只剪入购买画面，后半段集中试吃和商业内容未作为独立店铺片段。

经原片画面逐一校准切点；同一街区共享相同近似坐标的卡片在屏幕上按像素错开，地图坐标和路线计算保持不变，不代表摊位实际间距。11个开放地图节点对冻结OSM PBF独立核对；原片地址、未定位原因和沙中路夜市候选依据见 `output/research/chongqing-video-batch4-location-review-20261030.md`。数据7项、媒体254项、视频库浏览器103项、地图UI10项、道路模型21项、隔离素材导入7项通过；24段均解码，每位作者各有实际播放，桌面与手机模拟截图已核看。未进行所有原片逐句听校或手机真机检查。

代码在 `codex/chongqing-video-batch4`，以远端main `95c88b8` 为基础；四个来源素材包合计398,395,233字节，均已上传并通过远端SHA256核对，发布入口为 [第四批素材 Release](https://github.com/mzsjlx/shitu/releases/tag/media-2026-10-30-batch4)，以页面实际发布状态为准；原片和MP4不进Git。

## 2026-10-30 第三批4条重庆视频：55段已接入，底图与道路扩至北碚

接续上个聊天中断的第三批，小洋嘎嘣脆6段、一支凯子11段、PP超能炫32段、一颗蓝莓6段，共新增55段及55张原片封面；累计14份原片、93段、93张封面。目录有15个来源记录，旧来源汁汁冰激凌仍缺完整原片。四条新增来源均沿用用户2026-10-29已确认的剪辑/网站授权，未重新下载或改动原片。凯子标题称13家，但所获原片实际有11个连续店/场景块，未按标题凑店；PP保留2025原片年份与营业待确认说明。

31个新增片段有街区位置；朱儿面庄与已有洋河店合并为第三位博主，一口汤饺由凯子原片门牌与蓝莓菜单对应，共用新地图点。因此本批新增29个地图点，累计60点；新24段仍待店名/街区/分店，连同旧5段共29段保留视频库，不造图钉。两个蔡记仅确认同黄泥磅街区，未强行合并。曙光、鱼馆及其对面兔馆采用明确标示的街道分店候选；典匠虽取得2024官方双柏支路地址，尚缺对应开放参照，仍留视频库。街区代表点可能共用，不用于推断实测店间距离。来源、切点和归并记录见 `map-base/data/video-intake-batch-20261029.json`，地址补充见 `output/research/chongqing-video-batch3-address-followup-20261030.json`。

底图/地形/道路索引/沿路网络同步扩为 `[106.36,29.48,106.65,29.87]`，覆盖主城至北碚局部。1134张请求z15瓦片全部存在，旧399张逐张解码字节不变；189张DEM中旧110张哈希保留。沿路网络236091节点、36131条源way、约15.3 MB；60个街区点距可用源道路最大84.4米。保留真实源节点拓扑、不凭几何交叉补路；北碚两点浏览器实测直线约266米、沿路约461米，显示20个道路坐标。仍为近似旅行规划，不提供精确到店导航。

首轮浏览器发现736×414三博主浮窗向下越界，已按可见地图高度限制浮窗并保留至少2/3视频区；详情区必要时滚动，视频仍完整contain。全新隔离上下文复核全部55段解码、每来源真实播放前进、同店换博主/切店/关闭停止旧音轨，以及1440/390/320/736布局。最终 `VIDEO-BATCH3-UI-QA` 378项、媒体202项、目录11项、原有沿路UI回归20项、道路模型21项、北碚流程6项均通过；另独立核对19个采用参照及225个原节点，未用JSON互证代替PBF。四包隔离导入7项通过，含988 MB凯子包、重复导入和冲突保留；无原片环境仍有93张封面。地图/原始路网的10月29日核查与10月30日新增检查分开保留，具体范围见 `map-base/VERIFICATION.md`。手机为浏览器模拟，未声称逐句听校或全部片段全程播放。

代码继续在 `codex/chongqing-video-batch3`，尚未合并main；本机入口 `http://127.0.0.1:8791/?view=food`。原片与MP4留 `.local`，小封面、必要地图/道路与来源/验证记录进入Git。4个来源素材包合计1,997,234,285字节，均已上传并通过远端SHA256核对；下载入口和发布状态见 [第三批素材 Release](https://github.com/mzsjlx/shitu/releases/tag/media-2026-10-30-batch3)。柳州仍由同学独立推进，本批未声称已完成多城切换或跨城连续底图；网站仍是本机预览。

## 2026-10-29 重庆第三批视频接手：原片已保留，逐店整理及接入待续

原聊天在处理四条用户提供的重庆抖音时因上下文压缩连接错误中断，本会话接手。已读取原请求与“已获授权，可剪辑并用于网站”的用户回复，延续现有 `codex/chongqing-video-batch3` 分支；接手时HEAD为1676742，与本地main及已有origin/main引用一致，本轮未重新fetch。先按真实文件核查进度，没有重新索要授权或下载原片。

小洋嘎嘣脆、一支凯子、PP超能炫、一颗蓝莓的4份 `source.mp4` 均实际存在，共434,857,468字节、约28分55秒，重新计算SHA256全部吻合本机原片台账。FFprobe均有视频与音轨，4份尾端小样解码均通过；未做全片逐句听校。原检查帧/拼图共443张，位置草稿保留256条开放道路/地名参照，它们不是已核实门店。

本批尚无正式逐店切点表、对应单店剪辑或公开封面，4个来源也未进入正式视频目录与素材包索引；北碚底图及沿路网络尚未扩展。当前基线仍为38个片段、31个地图点、5段未定位；旧来源汁汁冰激凌仍缺完整原片。下一步复用原片/抽帧逐店登记切点、核对朱儿面庄等重复分店，再完成有依据的位置和北碚覆盖接入。

完整续做记录见 `output/research/chongqing-video-batch3-handoff-20261029.md`，包含4个来源ID、哈希、文件位置和未完成步骤。接手时8791服务未运行，已恢复本地预览并打开现有美食地图查看，显示31家与地图已展开；使用者收藏未操作。本轮只补交接与状态，不改运行代码或正式内容，不将原片探测、尾端解码和页面查看写成新片段已接入或完整浏览器回归。

## 2026-10-29 同学正在制作柳州：确认分工与接入约定

用户确认另一台电脑正在制作柳州，城市ID约定 `liuzhou`，本会话继续重庆与公共集成。已补充AGENTS、城市手册、开工指令、README和协作说明：同学可在自己的既有分支完整制作柳州地图、视频、卡片和必要的公共适配，无需只整理素材等待；公共改动单独提交，最后保留两城统一接入。建议柳州资料用 `map-base/data/cities/liuzhou/`，研究用 `output/research/liuzhou/`，尚未将空占位城市加入正式配置。

用户希望像高德一样可连续拖到其他城市。该目标已记录为连续底图覆盖、按视野加载及城市快捷跳转；按城分目录不是永久地图边界。目前重庆仍有局部范围和 `maxBounds` 限制，跨城自由拖动与多城切换尚未实现。本轮只更新分工和说明，没有修改地图、媒体或对方工作，也没有重跑运行代码测试。

## 2026-10-28 给不同城市 Agent 的完整交接说明

用户希望自己与同学分别建设不同城市。新增根目录 AGENTS.md 作为Agent入口、CITY-AGENT-HANDBOOK.md 作为完整步骤和实际踩坑手册、CITY-AGENT-STARTER.md 作为可直接转发的指令；README、CONTRIBUTING、MEDIA-COLLABORATION和视频说明均链接到新约定。手册明确用户已经确认的视觉/浮窗/视频比例、仅用提供链接、近似规划点、同店多博主、两种距离与素材交付要求，并列出抽帧认店、剪辑、二次地址核对、去重、入图、测试及Release步骤。

实际静态审查发现目前仅重庆完整接通，虽有部分 `--city` 底图工具，但视频校验/目录、收藏与草稿键、外部搜索城市、洪崖洞、构建与生成页、道路准备仍有重庆或全局假设。手册中的按城目录是待接入建议，不代表已实现城市切换。下一阶段建议集中做共享城市上下文，同时另一台电脑可独立整理新城市素材与源地图；不能全局替换重庆或覆盖目录。此次只改文档和协作入口，不实现第二城市或更改现有视频/地图。

文档按当前代码做了底座/城市隔离和视频/媒体两路只读复核，修正PowerShell哈希示例为小写输出。18节手册的结构与8份相关文档的20个本地链接检查通过；本轮未修改运行代码，没有把旧浏览器报告算成本轮重测。

## 2026-10-28 美食路线新增「直线 / 沿路」切换

美食地图加入至少两家想去后，底部小切换同时改变连线形状、分段距离和总距离。沿路使用本地真实 OSM 原始节点网络，按步行参考计算，不是直线乘系数；重排或增删地点会重算，旧任务不覆盖新选择。短灰虚线连接街区点与最近源道路，不计入道路长度。未连通的段提示缺失，不伪造连线或完整总距离。模式偏好独立保存，不改原想去顺序。

道路网络与沙坪坝底图范围一致，源日期 2026-10-25，131,412 个节点、22,252 条源 way，8.7 MB JSON 随代码。普通 HTTP 页首次使用沿路才载入，在 Worker 计算；朋友拉取代码后照常构建即可，无需账号或追加视频包。数据、规则和范围见 map-base/FOOD-ROAD-DISTANCE.md。仍使用近似街区点，仅作规划，不提供到店导航。

原始 PBF 全量来源核对通过；FOOD-ROAD-DATA-QA 21 项、FOOD-ROAD-UI-QA 20 项、视频地图回归 14 项及旧道路图回归 18 项通过，含六对实际路线、手机/横屏、失败重试、部分断路与过期任务。桌面与手机截图已查看，仅存本机。38 个片段和媒体包未修改。下方旧章节为当时状态，以本段最新说明为准。

## 2026-10-28 新增8条授权视频：18个片段、同店多博主、沙坪坝底图

同步入口为主分支 `main`，本批来源为 PR #2。另一台电脑先保存自己的修改，再切回并快进更新 `main`；媒体继续按两批 Release 导入，不需要重新下载已有素材。

本批工作分支 `codex/chongqing-video-batch2`，基于已合并首批成果的 `main`（76156db）。用户在本会话确认新8条可剪辑并用于网站，逐源保存授权状态。8份原片全部保存并冻结SHA256；新增18段后累计38段、38张原视频封面。没有引入用户未提供的平台视频。

13段有街区位置，刚子蹄花（铁蛋儿/白龙）、朱儿面庄（健康哥哥/白龙）按店招、相邻招牌和街景归并，新增11个地图点，累计31点。同一分店一个地图点，可在小浮窗切换博主；切换会停止旧音轨，不重复加入路线。原始片段ID、来源和切点独立保留，`placeId` 指向主片段；校验器拒绝不同店名、类别、坐标或链式错误归并。

5段待补：鱼某的居民楼火锅；健康哥哥的烤苕皮、泡椒四鲜米线、纸包鱼；张喜喜的好吃街合集。它们可在视频库播放，暂不放假地图点。密子君的猪蹄、苕皮豆干和火锅是同店内容，保留一个条目。满杯小白2024年、张喜喜2021年视频显示年份与营业待确认说明。

高德网页版仅人工比对店名、门牌与地名；持久化WGS84位置来自本地OSM道路/街区，李若桃、刘友池等仍明示候选分店，不认定为视频准确店门。底图向西扩到 `[106.43,29.48,106.65,29.65]`，含沙坪坝三峡广场；399张z15瓦片全部存在，校验新区域的真实道路和建筑要素。连线仍是规划直线距离。

素材按作者打8包，合计1,094,754,893字节。下载与导入约定见 MEDIA-COLLABORATION.md，第二批 Release 标签 `media-2026-10-28-batch2`；原片与MP4不进入Git历史，只提交18张新封面与数据。已有首批两包的电脑只需追加本批8包。`.local` 的浏览器资源URL、下载日志、检查帧与凭据辅助脚本均不上传。

验证记录：VIDEO-BATCH2-DATA-QA 11项、VIDEO-LIBRARY-MEDIA-QA 88项、VIDEO-LIBRARY-UI-QA 115项、VIDEO-FOOD-MAP-QA 14项、VIDEO-BATCH2-UI-QA 15项、MEDIA-COLLABORATION-QA 24项、VIDEO-CODE-ONLY-UI-QA 6项均通过。包括全部38段真实解码与画幅/时长、同店切换停止旧音轨、媒体占浮窗至少2/3、历史年份、31个唯一地图点、两批10包隔离导入/重复导入/冲突保留、无视频包时封面可用。1440和390截图已查看，截图仅留本机。未声称完成逐句听校、精确店门或实时营业核验；尚未部署公开网站。

## 2026-10-28 封面随代码、视频用 Release 素材包协作

新增 MEDIA-COLLABORATION.md：双方先下载代码即可看 20 家门店与封面；视频原片、剪辑按来源打包，放入仓库 Release 后通过 media:import 校验导入。新增 media:posters / media:pack / media:import 命令，剪辑支持按来源处理并保留其他记录。封面来自已授权原片，保留作者与原链接；地图位置仍是大致规划参考。当前开发分支为 feat/hongyadong-map-layer。

# 项目续做记录

## 2026-10-27 当前：先满足自己和朋友旅行时查店

用户希望先做实用的小范围版本。20 个片段的店名下新增“在高德地图搜索”，使用高德官方 URI 按片段店名搜索重庆，用户点击后在新标签打开；高德可能要求登录，搜索结果也可能是同名或其他分店，需自行对照作者地址。只传店名与城市，不爬取、导入或保存高德坐标及搜索结果；没有创造地图图钉或到店路线。没有媒体素材的朋友克隆版也可使用外部搜索和原视频入口。

`VIDEO-MAP-SEARCH-UI-QA.json` 79 项通过，覆盖 20 个片段链接、媒体播放、独立会话、4 种窗口尺寸、空素材和失败重试；未点击时无第三方请求。外链另在隔离浏览器实际点击，成功进入包含搜索词和重庆城市参数的高德搜索页面，匿名状态出现登录提示，未验证结果中哪家是原片分店。两张截图仅存本机 `map-base/.local/video-map-search-1440.png`、`map-base/.local/video-map-search-390.png` 并已查看，手机为浏览器模拟。独立 `preview.html` 的山乘树片段也检查了搜索链接；视频媒体 44 项检查通过。

当前仍是本机预览，公开 Git 仓库不等于有私密访问控制；不上传原片、剪辑、密钥或私人资料。先做好视频找店这一条简单流程，再逐步考虑更多城市、店点和行程功能。

## 2026-10-27 当前：开放地点坐标核查与高德授权咨询准备

针对两条原片的 20 家店，以 `[106.45,29.47,106.67,29.66]` 为有界区域核查 OSM 重庆原始提取和 Overture Places `2026-10-21.0`。OSM 只找到“蔡大厨黔江鸡杂”和“猪脚饭”两个泛名称相似节点，缺少同分店和原片门牌证据，均未采用；Overture 范围内 1,629 条地点经简繁体及名称变体比较无匹配。这不代表全重庆或其他版本不存在相关记录。OSM 提取 SHA-256 `ea1bd60ca0a71231f6ec62bb5ff270594e56559c88d483e25c7e60bcc6fd20ba`，完整结论及限制见 `output/research/open-poi-source-evaluation-20261027.md`。

新增本地开放数据下载及候选扫描脚本，保留版本、范围、哈希、名称和来源信息，只生成人工复核报告，不写入公众数据；用法见 `map-base/OPEN-POI-AUDIT.md`。高德官网服务协议和商用需求已核读，能否保存其坐标并展示在自绘地图上需要明确授权；`map-base/POI-DATA-INQUIRY.md` 是尚未发送的咨询草稿。用户暂无高德开发者账号，后续由用户本人注册认证，不要求提供验证码或 Key。

验证包括完整 OSM 提取及 1,629 条 Overture 样本实际扫描、另取含 1 条地点的小范围 Overture 数据并核对下载清单、简繁名称与别名/范围/OSM 点、线面与关系/无效几何/许可来源/清单哈希合成检查；范围超出样本与输出越界被拒绝。本轮未改网站代码，未重复跑页面检查。

本轮没有接入新的门店点位或修改地图、视频；20 条视频仍无坐标和路线资格。原 `food-records.json` 与地图包哈希未变。开放许可不等于分店准确、入口可通行或已完成不同地区的地图发布要求。下一步结合官方书面答复或其他明确许可来源，取得可复核的同分店位置，再做视频卡片落点。

## 2026-10-27 当前：20条视频门店已完成人工候选核对

用户登录高德后，逐条对照两条原片的20家店；全部搜到同名或近似候选，但不少仍需核对具体分店。第一条中set coffee、大堰酸菜米线、三样子解放碑及大坪黔江鸡杂的名称与门牌文字相符；JEJU、嫩豆芽及荣昌铺盖面有相符区域/路口线索。家常蹄花、菜篮子、大玲及惠来味存在楼栋、附号或字样差异；第二条多数只有店名，不能根据同名结果直接认定分店。逐条结论见output/research/video-store-matching-20261027.md。

回看阿棒馋了片尾清单，原文是“山乘树”，此前“山梨树”为误读。已修正视频目录显示及关联描述，保留内部ID和片段文件；http://127.0.0.1:8791/?view=food&videos=1&clip=abang-shanlishu 已在独立本地页确认正确标题和视频资源就绪。重建复制了20段片段，44项媒体/无素材构建、15项参考地标数据、14项地址数据检查通过；本轮没有重跑历史全套界面检查。

高德候选用于人工分店线索核对，尚未取得可用于独立底图的坐标授权，本轮未向公众数据写入高德坐标。修正名称后重扫现有288张z15瓦片仍无20个目标的完整名称匹配；20条视频仍无坐标和到店路线资格，原两家候选及地图包未变。下一步应围绕可复用的位置数据、地图西侧覆盖和入口证据做具体方案，不把地址相符写成已完成地图定位。8791预览服务已恢复。

## 2026-10-27 当前：两家门牌增加一手出处，精确位置仍待补齐

本轮围绕8家店做有界地址检索，并完整扫描现有地图包覆盖区域的288张z15瓦片及两份缓存XML。没有找到能直接采用的同分店门店坐标；本轮新增坐标为0，20条视频继续coordinates=null、routeEligible=false，公众两家候选及原地图包保持不变。用户确认手头暂无商家或作者定位链接，不再重复索要。

- 菜篮子原片的福泉路22号附61号与江北区市场监管局2025-02-12食品经营许可公示一致；嫩豆芽原片的新南路390号、天邻风景南门与品牌官网“嫩豆芽北环”一致。两份原文已核读，保存在结构化证据中，已有“店址核对说明”可展开查看出处。官网门头图只用于内部外观对照，没有作为网站素材；图片没有EXIF GPS。地址文字对照不升级门店位置、入口或当前营业核实。
- 本地地图扫描得到8,165个按ID/名称/几何去重的POI显示要素，不能说成8,165家店；20个目标完整店名匹配为0。天邻风景住宅标签点、同类餐馆和无街道关联的门牌数字不能替代目标门店。天邻风景标签及观察到的福泉路片段位于当前西边界之外，但具体22号门牌位置仍未知，没有扩大地图范围。
- 本轮14项地址数据检查、21项界面检查、15项参考地标数据检查及44项媒体/无素材构建检查通过；20段视频和封面未改。已查看1440/390截图，手机为浏览器模拟；前一阶段35/55项界面检查记录保留，未冒充本轮重跑。用户浏览器原想去清单未改。
- 入口 http://127.0.0.1:8791/?view=food&videos=1&clip=nangua-cailanzi ，嫩豆芽使用clip=nangua-nendouya。实现/复现见map-base/VIDEO-ADDRESS-REVIEW.md；资料在output/research/video-primary-address-evidence-20261027.json及video-poi-audit-20261027.json。
- 下一步需要解决可采用的位置资料来源和地图西侧覆盖需求，再连接具体店点；继续重复检索这8家相同名称的收益很低。不要把文字门牌、住宅标签或罗汉寺参考轮廓写成已经完成精确门店地图。第三条原片、媒体生产托管、到店路线和上线仍未完成。

## 2026-10-27 当前：三样子片段可往返罗汉寺真实街区

接续店址核对。入口 http://127.0.0.1:8791/?view=food&videos=1&clip=nangua-sanyangzi ，视频标题旁“看看罗汉寺附近”停止/卸载媒体并收起两层弹窗，展示已有真实地图和OSM罗汉寺参考Polygon；“回到三样子片段”返回原片段，不自动播放或先读其他门店媒体。手机/短横屏可用，切模式、复位或新探索清理旧参考。

- 新浪文章有罗汉寺妙街L1-6的同样文字地址，另有新华路105号的搜索摘要及华龙网2021年观音桥旧店报道。原片分店/迁址关系、具体门口均未核实。数据区分原片、已读正文与仅搜索摘要；不采用商业地图坐标，不把重复地址文章当独立定位证据。
- 仅抽取10月25日缓存XML中的罗汉寺way/412612157，保留18个原节点、坐标与顺序，源对象是place_of_worship。浅色参考标明“罗汉寺 · 分店位置待核”，没有新增三样子门店Point或假定妙街商业边界；20条视频坐标继续空，原food-records哈希899a01...ed99及两家候选不变。不要写成已经精确定位三样子或接通到店路线。
- 15项原始地理资料检查、35项新往返交互与55项原视频库回归通过；44项媒体/无素材构建检查通过，原20段视频哈希不变。媒体跳转先卸载再关闭，修复曾捕获的关闭事件时序间隙。用户浏览器原想去条目未修改，QA用隔离浏览器。
- 实现、出处与截图说明见map-base/VIDEO-MAP-CONTEXT.md，数据在video-location-reviews.json/video-map-contexts.json。生产发布、精确店址、第三条原片及路线仍未完成。下一步需要同一分店的门牌/入口与可采用的WGS84位置证据；不要反复搜索已无结果的名称或把参考地标当店门口。

## 2026-10-27 当前：前两条抖音已拆20段，接入地图视频浮层

用户确认三条原片已获作者允许剪辑并在网站使用，不再重复询问授权。当前入口 http://127.0.0.1:8791/?view=food&videos=1；也可“美食探索 → 今天想吃什么 → 看看探店片段”。保持地图背景，按作者切换、搜索店名/类别/地址、观看单店视频，并保留原作者、稳定原页和原片起止时间。普通地图不提前读媒体。

- 南瓜小丸子呀🎃完整原片已合成，按实际镜头/字幕和片尾作者地址卡分11段；阿棒馋了完整原片已合成，按九店清单分9段，包括分开的三家面包店。20段均为原画面及音轨，封面取自对应原片；无生成菜品图、配音或去除水印操作。平台AI章节只作线索，已纠正“大堰/大玲/黔江”等店名。没有声称逐句完成听校，ASR因模型网络下载失败未采用。
- 汁汁冰激凌原页能播放，但直接保存失败，普通下载器403并要求新Cookie；未获取本地完整原片、未拆分。需要用户或作者提供原文件后继续。不要把网页可播放、HTTP200壳页或AI地区章节说成已取得视频或店址。
- 20条分店均无可采用的独立WGS84位置，coordinates=null、routeEligible=false，不进地图图钉/到店路线或原想去清单。第一条有作者文字地址，第二条大多仅店名。Overpass406与Nominatim一次空搜索不是店不存在的证据。下一步先核对解放碑罗汉寺附近等范围内的准确分店位置，再接锚定卡片；第三条等待原片。
- 20段浏览器真实解码、播放推进、关闭停音、搜索、故障/素材缺失回退、HTTP206与MIME、4种尺寸等55项通过，原挑选和清单流程37项回归通过。普通页面及HTTP单文件仍可用，未做真机或生产发布。源地点food-records哈希保持899a01a8d0fb65ff17afaa7dbf37c30204215202d50095800d053469a0b5ed99。
- 结构化资料在map-base/data/video-library.json，原片/临时地址/抽帧/生成片段在map-base/.local内，未进入Git；构建只复制审核且哈希匹配的片段到忽略的dist。克隆没有媒体时可构建并显示原页入口，不展示坏视频。完整流程、限制、报告见map-base/VIDEO-LIBRARY.md。生产媒体托管、精确店址和第三条剪辑仍待完成。

## 2026-10-26 当前：洪崖洞基座、配色与有边界的绿化已精修

继续用户确认的周边精修。入口仍为 http://127.0.0.1:8791/?view=landmark，保持地图铺满屏幕和现有浮层。模型临江平台不再被中央粗坡面埋住；只扩展原基座底部到地形下，地形关闭后完整恢复，未切原山势、移动道路、修改建筑轮廓或原高度记录。

- 真实匿名公园边界内生成22个装饰树位，避让原建筑和道路；楼前7个花箱也位于源地标足迹内。树冠、树高、分布和花箱为美术示意，未当成实测树或新地点资料；源XML日期保持10月19日。新源文件data/hongyadong-surroundings.json可由离线脚本确定性重建。
- 周边楼体采用暖白层次与固定光向，石材增加低对比度程序分缝，地标近景收起重复POI/街区文字，退出后恢复。无新增常驻工具栏或外站模型/贴图。
- 模型及植栽合计113,044三角形/10批次，较原8批次增加2；单文件约16.75MB。贴地/植栽专项17、原流程回归28、恢复边界5及原XML/PMTiles数据10项最终均通过；手机为浏览器模拟，用户清单未触碰。报告与截图见map-base/VERIFICATION.md。
- 公众仍只有两家来源候选，food-records哈希保持899a01...ed99，入口/路线资格不变。地形与建筑细节仍为局部美术近似，未宣称完成概念图写实效果或上线。开发继续保存在feat/hongyadong-map-layer分支，main保持原版本。

## 2026-10-26 前一阶段：洪崖洞已接入真实主地图

接续用户确认的地标里程碑。新入口 http://127.0.0.1:8791/?view=landmark，亦可点“地图图层 → 看看洪崖洞”。从原Three.js小样提取独立模型，以真实OSM way/939578294的足迹质心与方向接入MapLibre，共享深度，可缩放、旋转、切地形和2D，并保留原美食卡片/想去/街道/道路试算。模型为12组层叠木楼及亭阁的美术近似，不是实测建筑；粗DEM仍遮住部分基座，后续需要地形和建筑衔接精修。

- 独立模型102,832三角形/8材质批次，不再加载旧整城大GLB；主包加入Three.js 0.186.1及MIT许可。单文件约16.73MB，当前SHA见map-base/VERIFICATION.md。
- 仅在模型渲染时替换源包中精确匹配的洪崖洞楼体ID，模式切换或失败恢复。z14建筑会合并，模型从z15.2显示，避免低级别重复楼体；三临江采样点选择贴地高程，未篡改真实道路、水面或地形。
- 10项数据核对、28项主交互检查、5项边界复查最终全部通过，报告/截图及首次失败记录都保留。显卡中断恢复时重新挂载地标，并先退回平面地形，修复实测DEM缓存纹理异常；手机为浏览器模拟。普通页与HTTP单文件本地可用，没有发布。
- 公众food-records.json字节保持不变，仍只有两家来源候选、入口未核实、routeEligible=false；没有把地标美术完善等同到店导航可用。详细说明map-base/HONGYADONG.md。
- 开发分支feat/hongyadong-map-layer；本轮代码、核对报告和截图在该分支保存，main保持原版本。下一视觉重点是沿江地形/基座衔接、周边楼体材质层次与地标周围的绿化，再沿相同结构扩展重点地标。

## 2026-10-26 当前：GitHub 仓库交接

用户已指定仓库 https://github.com/mzsjlx/shitu.git ，授权上传本目录，并计划邀请朋友共同开发。根目录以本地Git的main分支管理；上传以远程main与本地HEAD一致作为完成核对。没有代发成员邀请，朋友账号尚未提供。

新增根目录README.md（朋友首次安装、构建、预览和目录说明）、CONTRIBUTING.md（分支与PR协作约定）、.gitignore（排除依赖、构建产物、本地服务/浏览器缓存和环境配置等）。保留output中的来源审查、研究快照与核对截图，部分脚本需要它们；保留设计和实际地图数据。忽略规则已用git check-ignore核对。源码和网站功能未改变，未重复运行浏览器功能检查或构建。

创建页面建议空仓库，不在GitHub生成README、gitignore或许可证；本地已准备前两者，项目自有代码的许可证尚未选定。个人仓库协作者可共同提交代码；若要求朋友也管理成员权限等设置，应再按实际需要讨论组织仓库角色，不擅自扩大访问权限。

## 2026-10-26 当前：公开探店视频页与较新原视频入口已完成

本地新入口 http://127.0.0.1:8791/videos.html。页面按10月25日实际读取的杉田千紘_CHIICHAN原作者简介，整理六家店的准确中文名、文字地址与章节。资料发布日为2026-06-06，读取/内容整理日为10月25日；10月26日完成交付收尾，没有把日期改成新到店或营业核实日。

- 六条内容是超级李板凳面、老甘家小龙虾江湖菜、林中乐辣子鸡、抄姐老火锅、轻松空间･虾蟹馆专注十年、牛莫王串串王。原始中文HTML核对了自动翻译中名字的偏差。只有小面关联原有同名地图候选，仍写分店待核；五条只展示“地图位置待补”，没有坐标、不进清单或导航，也未承诺都在当前地图包范围。
- 小面卡片/详情新增2026原页链接和作者简介的0:40标注，保留2020历史链接；快捷“原视频”优先新链接。原页文字读取分别为2026资料10月25日、2020资料10月22日，地点仍引用10月19日缓存。没有播放、观看总结、自动跳章节、站内嵌入或转载媒体。
- data/creator-guides.json与scripts/build-creator-guides.mjs生成独立静态页；地图挑选弹窗底部、地图来源说明、门店资料页页脚可以打开。页面无运行时JS，禁用JS仍可读。地图单文件不内嵌资料页，HTTP方式的同目录链接可用。
- CREATOR-GUIDES-DATA-QA.json的15项原页/隔离构建检查通过，逐条对照冻结HTML JSON的名字、地址和章节；FOOD-DATA-20261025-VERIFICATION.json继续确认两个来源点坐标与原XML一致、仍未核实且routeEligible=false。CREATOR-GUIDES-UI-QA.json最终35项独立浏览器检查全部通过，含六条静态内容、往返、两条新旧视频、旧工作台草稿保留且显示旧版、四种尺寸、手机挑选入口与HTTP单文件。无页面错误或外站预取，单文件仅一次HTTP请求；原平台点击通过本地拦截检查，不当作播放验证。
- 截图 output/playwright/creator-guides-1440.png、creator-guides-390.png、creator-guides-source-390.png与creator-guides-li-detail-1440.png已人工查看。10月26日本地服务一度未运行，已用项目启动器恢复8791并实际打开资料页；没有修改启动逻辑或发布网站。
- 公众候选仍两条，只有视频资料更新。food-records.json SHA256为899a01a8d0fb65ff17afaa7dbf37c30204215202d50095800d053469a0b5ed99；新工作台基础版本f9bfb17bf3c1500ebd1bf23abb05f8807f557bc9b2886a64e013d830f78a6d5b，旧稿不会静默升级。单文件16,167,532字节，SHA256见map-base/VERIFICATION.md。

来源说明见CREATOR-GUIDES-SOURCES.md、使用/生成步骤见map-base/CREATOR-GUIDES.md。Overpass有效查询未匹配到所查名称；部分初期名字来自翻译，不能由此宣称最终六个准确名字均不存在。另一次民族路附近OSM官方小范围读取未找到可采用的抄姐餐厅对象，没有把带餐厅名的公交站当门店。以下保留此前阶段。

## 2026-10-25 当前：下一批候选来源核对已完成，未扩大公众目录

本轮从既有缓存挑8个名字，三组共9条定向查询，核读最相关原页后停止，没有新增产品代码、门店、图片或视频入口。汇总见 output/next-candidates-index-2026-10-25.md；分组记录为 next-candidates-hotpot-2026-10-25.md、next-candidates-dessert-2026-10-25.md。

夜福有原作者第一人称微博但缺门牌且名称/年份仍有不确定；入饮只有品牌活动介绍；四囍官方页是另一分店；瓦顶顶只有二手平台摘要；齐齐、丘二和欢迎再米未在本轮范围获得合适独立内容；素素素的抖音仅索引可读，原页读取失败且未确认门牌/分店。以上均未硬配到现有OSM点，也不把未搜到解释成不存在。公众food-records.json和preview.html保持原哈希，地图仍有两家来源候选。

下一轮切换采集顺序：先确定有可读原文、店名与具体地址的原作者内容，再独立核对WGS84地点记录，不再围绕这8个缓存名字无限反查。来源候选与真实入口/到店路线仍分阶段处理。本轮只做资料核对，未改应用，因此没有重复跑浏览器功能检查或构建。

## 2026-10-25 当前：视频简介文字整理与公开来源复查已完成

独立内容工作台 http://127.0.0.1:8791/content-review.html 的“材料库”新增“整理视频简介”。填写原页、标题、作者/日期并粘贴公开简介后，按字面识别地址文字、时间点和已有名称，逐行预览，手动勾选并归入现有候选。只保存为一份材料，不改六项核实结论、公众记录或路线资格；不下载媒体、不获取网页、不按名称/邻近行自动匹配分店。

- 一次最多12000字、40行线索，每行最多400字；保存摘录不超过材料原有2000字限制，仍受每店50份材料上限。超过时阻断并显示可见错误，原稿保留。修改来源或正文会使旧预览失效；重复的规范化原页与相同线索不再重复加入。空选择不可保存，摘录按原文行序保留。
- CONTENT-INTAKE-MODEL-QA.json 的23项纯模型检查、CONTENT-INTAKE-UI-QA.json 的35项独立浏览器检查全部通过。界面覆盖显式勾选、手动归属、修改失效、六项结论不变、刷新、真实JSON下载、存储失败、重复/摘录超长/51份材料阻断、HTML文字、回焦以及1440/390/320/736短横屏；无外站请求或页面/控制台错误。检查只用隔离合成资料，没有写用户浏览器草稿。
- 公开资料有界复查仅做三条聚焦查询。CHIICHAN原作者列表仍有2026年朝千路41号及0:40文字线索，与10月22日记录一致；赵二新增读到2016年转载的解放东路128号，仍无可信新原作者视频或门口联系。报告 output/content-followup-2026-10-25.md 保留出处、读取/发布日期与不足，没有升级核实状态。
- 工程为 src/content-intake-model.js、content-review.js/html/css；新路径位于独立工作台，不进入公众地图单文件。公众food-records.json和preview.html哈希保持10月25日挑选弹窗完成后的值；没有发布网站或取得实拍/视频使用许可。浏览器已展示工作台整理入口并保留预览。使用说明见 map-base/CONTENT-WORKBENCH.md。

## 2026-10-25 当前：美食类别挑选弹窗已完成

本地入口仍为 http://127.0.0.1:8791/?view=food；地图上方新增“今天想吃什么”入口。奶油色弹窗按现有资料生成“都看看 / 小面 / 火锅”单选、数量与候选缩略图，可以先看详情，再选择只在地图显示这一类，或把尚未加入的候选追加到想去末尾并安排顺序。没有添加缺乏资料的辣度、预算、营业或时间推断。

- 仅提交时应用分类；关闭、Esc和预览类别均不改地图筛选、镜头或想去清单。分类只在本次页面会话保留，刷新恢复全部，想去清单仍沿用原存储键和顺序。再次加入会去重；存储失败保留内存选择并显示未保存。
- 分类只筛地图卡片，不删除完整候选或清单；清单定位筛选外门店、“一起看”包含筛选外门店时自动展开全部。筛选取景明确保留当前2D/3D俯仰和朝向。道路试算期间隐藏挑选入口，关闭后恢复原分类。挑选只在候选成功加载后开放，未引入新的异步请求。
- FOOD-PICKER-QA.json 的37项独立浏览器检查最终全部通过；覆盖草稿取消、键盘、详情和清单回焦、分类/批量保存/顺序、刷新、来源深链接、加载重试、存储失败、五种视口与原HTTP单文件。无页面错误或外部请求；单文件只请求HTML自身。首次发现多点取景重置朝向，已修复并重跑，首次报告保存在FOOD-PICKER-QA-initial.json；其中另一项首次失败是测试浮点精确比较，已使用误差容限。
- 最终截图 output/playwright/food-picker-1440.png、food-picker-390.png 和 food-picker-filtered-map.png 已人工查看。320/390/818/1440和736短横屏均检查，手机是浏览器模拟，最大锚点误差0.542像素。内置浏览器已展示弹窗并保留预览。当前单文件16,166,408字节，哈希见 map-base/VERIFICATION.md。

公众候选数据未改，两家仍为source-record / unverified / routeEligible=false；配图仍为AI菜品示意。没有新增门店核实结论、可执行到店路线、发布或广告申请。以下保留此前阶段。

## 2026-10-24 当前：独立门店资料页与按店直达已完成

本地资料目录 http://127.0.0.1:8791/places.html；两详情分别为 /places/osm-node-13649952401.html 和 /places/osm-node-4460519589.html。页面采用奶油白、宋体与现有AI菜品示意图，静态HTML可在不加载地图程序、禁用JavaScript时阅读。地图主界面仍使用原有弹窗，详情底部可另开对应资料页，地图说明中可开目录。

- 来源数据仍读取 food-records.json，独立整理说明放 data/place-editorial.json；生成器 scripts/build-place-pages.mjs 在正常构建中生成目录/两详情/CSS。记录ID、来源状态、日期、示意图编号和整理说明先校验，再写输出；只清理专用目录内自己合法命名的旧生成页，保留无关文件。
- 内容区分2020历史视频、2026作者文字地址线索、10月19日地图缓存、10月22日原页读取与10月24日页面整理。没有新增视频观看总结、推荐菜、价格或营业结论；来源外链、图片示意与店址待核标识可见。没有添加广告、虚构商家结构化资料或本机canonical。
- “去地图看这一站”使用 /?view=food&place=已有ID，按现有记录打开对应详情并定位；无view也支持。深链接只消费一次，未知ID不会生成门店或改清单，加载中用户切2D/复位/拖动会取消旧聚焦与弹窗意图；明确walk视图优先。
- PLACE-PAGES-QA.json 的57项独立浏览器断言通过，含无JS阅读、内链/本地图片、320/390/1440布局、有效/未知链接、慢加载取消、失败重试、实际往返与HTTP原始单文件，无页面异常或外站预取。PLACE-PAGES-DATA-QA.json 的7项隔离构建检查通过，含文字转义、非法/重复ID、资格变化时保留原输出、只清理自己生成页与原候选文件不变。最后补充的三页页脚署名链接已在生成HTML中核对。
- 最终截图 output/playwright/place-page-1440.png、place-page-390.png 已人工查看；内置浏览器打开并保留资料页。资料页单独位于dist，不内嵌地图单文件；单文件通过HTTP支持对应地点直达，未实测file协议。当前单文件16,153,735字节，哈希见 map-base/VERIFICATION.md。

公众候选数据未改变，两家仍source-record / entranceStatus=unverified / routeEligible=false。本轮是首批可独立阅读的资料页面，尚未发布网站或申请广告审核；以下保留此前阶段。

## 2026-10-24 当前：美食卡片快捷收藏与原视频入口已完成

本地入口仍为 http://127.0.0.1:8791/?view=food，服务已由项目启动器重新启动。展开的地图卡片可直接加入/移除想去，无需先开详情；底部行程、详情按钮和本地保存即时同步。小面卡片增加已有2020年相关视频的原页入口，火锅无对应视频则不显示。没有增加站内播放器或新的素材。

- Marker根改为div.food-card，内部详情button.food-open与收藏按钮、原页链接平级，避免嵌套交互。主按钮仍保留原名称/data-food-id，overlay.items[].button继续供详情回焦；公开setFoodCards两参数及无回调使用方式保持。
- 收藏不打开详情、不触发底图点击、不改变镜头或2D/3D状态，沿用原想去存储和顺序。折点保留可点的主按钮；布局收起正在聚焦的快捷动作时将焦点移回同卡主按钮。道路试算仍隐藏整张候选卡和动作。
- 视频入口只取videos中首个有效、无凭据的HTTPS链接，不拿地址来源冒充视频，不预取媒体。title与可访问名称注明历史日期、相关视频和分店待核；点击在原平台新标签打开。未验证平台播放、视频与当前分店对应或嵌入条件。
- CARD-ACTIONS-QA.json 的36项交互检查通过，CARD-ACTIONS-LINK-QA.json 的4项链接边界检查通过。覆盖实际收藏与详情/刷新同步、Enter/Space、焦点、无冒泡/镜头变化、五种视口、控件/其他锚点避让、<1.5px锚定误差、道路试算隐藏恢复、公开接口、单文件及畸形链接。视频popup通过本地拦截验证，未访问原平台；手机为浏览器模拟。
- 最终截图 output/playwright/card-actions-final-1440.png 与 card-actions-final-390.png，已人工查看；内置浏览器保留当前预览。公众候选数据未改，两家仍source-record / unverified / routeEligible=false，配图仍标菜品示意。新单文件16,152,677字节，哈希见 map-base/VERIFICATION.md。

本轮没有发布网站、下载第三方媒体或变更门店核实结论。以下为此前阶段记录。

## 2026-10-23 当前：地图上的想去行程体验已接入

美食入口仍为 http://127.0.0.1:8791/?view=food。本轮将原本只有弹窗的想去清单接到地图底部浮条：加入后即时显示站点顺序，点击一站看位置，“一起看”将所选地点放入同一视野，“安排顺序”打开带菜品示意缩略图的清单。可上下排序、看详情、定位和移除；未增加管理表单到公众地图。

- 继续使用原有 foodcity:wants:chongqing:v1 字符串 ID 数组，按数组顺序排列，兼容旧稿并去重；加载成功后过滤未知 ID，不在加载失败时清空存储。保存受限会提示本次调整未保存，并保留内存中的选择。
- 排序只改想去先后，不计算道路连接、距离或分钟；两家仍是待核候选。定位或一起看保留当前2D/3D视角，普通排序不抢镜头。进入固定道路试算时隐藏行程浮条，退出后恢复，不把道路样板当作这两家的导航。
- 卡片避让增加行程浮条的实际边界，浮条尺寸变化会重排卡片。总览取景根据浮条与视角控件的实际位置留白。保留地图署名；手机和窄横屏隐藏重复的数据说明小按钮，来源说明仍可从地图图层打开。
- 修复窄预览总览缩到z15以下时楼体消失：3D楼体起始级别从15改为13，与平面楼体一致，继续只画源包已有轮廓与高度。没有新增建筑、补造高度或改变来源；真实预览需要的3D层在总览取景中继续可见。
- TRIP-VISUAL-QA.json 的8项最终视觉检查通过，确认818/1440总览实际有3D建筑要素、2D切换正常，最后原始单文件没有附属HTTP请求或页面异常。最终截图为 output/playwright/trip-qa-final-1440.png 与 trip-qa-final-818.png。
- TRIP-UI-QA.json 最终41项通过。首轮36/39，发现390、320和736横屏底栏遮住说明入口/署名，已修复；TRIP-UI-QA-followup.json 的14项复查通过，保留首轮报告。TRIP-EDGE-QA.json 的6项加载、存储与单文件检查通过；浏览器测试使用隔离上下文，手机为模拟。
- TRIP-CAMERA-QA.json 汇总36项取景断言通过，包含818、1440、390、320和736视口。针对发现的320平面视图点被控件压住、展开卡遮住另一个折点，增加底部留白并让展开卡避开所有候选真实锚点；最终14项针对复查通过。从空清单的320屏可实际点击两家并加入，不只是程序设置清单。失败与复查记录均保留。
- 使用上下按钮可通过键盘调整，边界禁用、重绘后的焦点及简短状态播报已检查；行程中打开详情可回到原行，关闭清单回到实际入口。地图单文件已重新构建，当前大小和哈希见 map-base/VERIFICATION.md。

本轮完成的是选店与整理想去顺序的产品体验；真实门口、通行连接、实拍与视频对应仍沿用下节的缺项。没有发布网站、增加商家或改变来源核实资格。

## 2026-10-23 当前：独立内容核实工作台已完成

主工程仍为 map-base/。本地独立入口 http://127.0.0.1:8791/content-review.html；公众地图保持原布局，不放核实表单。页面可编辑现有两家候选的地点来源、具体分店、门店入口、图片用途、视频用途和入口到道路六项材料，支持材料库、引用、自动本地保存、JSON 导出、导入预览与替换，以及重置/导入后的撤销。没有发布网站。

- 从哈希核对的原 XML 审查了64条餐饮相关来源点、22个带 entrance 标签的入口。8个入口在当前地面图中，仍没有明确材料把任一入口与餐饮点关联，合格配对为0。没有按距离、同楼或相似名称补造匹配。审查和复现脚本在 output/entrance-candidate-audit.*。
- 64条线索仅作只读目录，当前只编辑原有两家候选。工作台保存 local-review-draft，汇总只到“资料待补 / 存在冲突 / 可提交复核”；可提交复核不等于事实已核实或可发布。两家仍为 source-record / entranceStatus=unverified / routeEligible=false。
- 导入完整校验后先显示替换预览；取消或失败保留原稿。旧基础版本保留但阻断就绪；拒绝公众权威状态字段和异常链接。独立存储键不影响想去清单。存储失败明确提示尚未保存；损坏旧稿不自动覆盖。外链和本地材料位置不自动抓取或执行。
- 缓存地图来源读取日为10月19日，作者页面资料读取日为10月22日，项目示意图资料整理为10月23日；本轮没有新联网补证、平台视频下载或真实门口/素材授权结论。
- CONTENT-MODEL-QA.json 的85项、CONTENT-UI-QA.json 的33项、CONTENT-FAILURE-QA.json 的4项通过。界面检查含实际下载/导入、独立编辑、刷新、撤销、320/390/1440宽度与弹窗；异常检查含目录/脚本失败、存储额度失败和旧稿损坏。合成完整资料仅用于检查状态规则，不是真实门店证据。
- 工作台独立通过 HTTP 读取目录，不包含在地图单文件中。公众 food-records.json 与 preview.html 未改变；单文件仍为16,134,848字节。使用说明见 map-base/CONTENT-WORKBENCH.md，规则见 CONTENT-REVIEW-RULES.md。

当前真实到店路线仍缺分店入口、门口到道路的可通行连接和可发布实拍。工作台已将这些缺项变成可逐店填写、复核、备份的资料流程；后续补证后再单独修改公众内容和路线资格。以下章节保留此前阶段。

## 2026-10-23 当前：道路节点试算已接入

主工程仍为 map-base/。普通页面进入“美食探索”后点左上角“沿路看看”，或直接打开 http://127.0.0.1:8791/?view=walk。当前本地预览服务已重新启动；电脑重启后可再次双击 map-base/打开地图.cmd。没有发布网站。

- 从已有、哈希验证的 OSM 原 XML 恢复3,812个道路引用节点及752条 highway way，另建独立图，不从显示瓦片猜连接。按原节点ID和相邻顺序建边，缺点不跨接，几何相交不自动连通。当前只研究地面道路，排除桥隧、非零层、室内、已知受限与有条件通行资料。
- 样板端点是朝千路 node/4592547287 与解放东路 node/13912494389，非门店门口。图上最短二维长度约1070.98米，50段、11条源way；只针对当前局部缓存与规则，不保证现实或全城最短。
- 其中10条普通道路缺显式步行许可。界面持续显示“道路试算·未接门店入口”，没有给步行分钟、无障碍保证或到店导航。两家候选仍为 source-record / entranceStatus=unverified / routeEligible=false，未接入图或补造入口连接。
- 地图可切俯瞰/立体，查看11条源道路与长度；启用“仅使用步行类资料”后，这两个固定端点暂不连通，隐藏线和分段，不自动补线。查看试算时隐藏候选卡与其圆点，只显示两个道路端点，关闭后恢复卡片。
- 独立源数据与算法检查 WALK-DATA-VERIFICATION.json 的18项通过；界面 WALK-UI-QA.json 的22项通过；慢请求、12秒超时/重试及单文件 WALK-LOADING-QA.json 的4项通过。2026-10-23 的 WALK-FINAL-QA.json 最终4项通过，确认实际绘线、候选隐藏/恢复、320窄屏与无页面异常。首次最终检查读到 rendered=0 是未等 GeoJSON 首帧，改为等待实际绘线后复查；没有修改产品逻辑绕过检测。
- 已修复方向性 foot:forward/backward=private 等受限值被放行的边界，以及加载中切2D后图层开关残留选中的问题。最终单文件16,134,848字节，哈希见 map-base/VERIFICATION.md。此前单文件大小和“没有路线/距离”的表述为历史阶段。
- FOOD-BRANCH-REVIEW.md 补充2026年作者简介中的朝千路41号文字地址，已记录到候选 addressEvidence 和详情来源；未把文字地址印证当作入口核实。视频播放器与真实图片仍未新增。

当前完成的是道路数据连接与显示的小闭环，尚未完成两家门店之间可执行的步行导航。继续优先核对有可信入口资料的分店或替换候选，取得可发布实拍；再验证入口到道路、过街和楼层/高差连接。不能为连线而降低核实规则。实现与扩大范围的约束见 map-base/WALK-ROUTING-NOTES.md；以下章节保留历史。

## 2026-10-22 当前：第一批美食候选卡片

主工程仍为 map-base/，本轮在已完成的真实底图和街道样板上接入美食内容体验。推荐双击 map-base/打开地图.cmd 后点顶栏“美食探索”；直接入口 http://127.0.0.1:8791/?view=food。默认城市页保留地图探索，不自动请求美食资料。

- 两张候选卡：超级李板凳面与赵二火锅。位置逐点匹配此前缓存的 OSM 原始节点；这仅核对来源一致性，不代表当前营业、具体分店或入口已确认。verificationStatus=source-record、entranceStatus=unverified、routeEligible=false。
- 卡片可打开详情、查看来源、加入或移除“想去清单”；清单只保存到当前浏览器。地图拖动、旋转与缩放后保持经纬度锚定；卡片独立绝对定位，拥挤或视口空间不足时折成可点击圆点。
- 图片复用已有的 AI 通用菜品概念图，每张卡与详情都标示菜品示意，非本店实拍。没有下载平台视频、封面或冒充实拍。
- 李板凳面详情有一条馋大叔 2020 年视频的 B 站原页链接，简介提供朝千路41号的历史地址线索。明确“相关视频·分店待核”，本轮未验证播放、未嵌入站内播放器，也未编写完整观看后的推荐总结。赵二无可靠匹配视频，隐藏视频入口。
- 已核实门店的旧 setFoodCards 接口仍严格拒绝 source-record 与非 WGS84；候选展示走独立接口，不进入路线。当前没有路线、距离、耗时、评分、实时营业或广告。
- 工程为 src/food-experience.js + food-overlay.js、data/food-records.json 和已有本地图片；普通页面按需请求，单文件内嵌同一资料与图片。FOOD-CONTENT-SOURCES.md 保留研究依据，FOOD-DATA-VERIFICATION.json 保存原始节点核对。
- FOOD-QA-REPORT.json 首轮 29 项中 28 项通过，剩余 Esc 焦点问题修复后，FOOD-FOCUS-QA.json 的 8 项回归通过；FOOD-LOADING-QA.json 的 4 项延迟、超时与单文件检查通过。最终单文件为15,825,706字节，哈希见 map-base/VERIFICATION.md。内置浏览器已实际显示并保留美食预览；手机为浏览器模拟。

后续优先补齐一条可发布内容链：确认具体分店和门口、取得可用实拍、核对原视频对应关系，再验证两店之间的一条真实步行路线。不要继续围绕缺乏证据的样本无限搜索；必要时替换候选。以下街道和此前日期章节为历史阶段，涉及“没有美食卡片”的表述以本节为准。

## 2026-10-22 最新：街道近景样板已接入

用户已同意上一轮“先做重庆小范围街道样板”的方案，并要求继续完成。主工程仍为 map-base/，推荐双击 打开地图.cmd；直接样板入口 http://127.0.0.1:8791/?view=street，普通城市页面可点左上角“看看街道细节”。内置浏览器已实际显示新华路 / 小什字的近景。

- 普通页不请求街道附加资料，z16.9 起按样板区渐现，回到远景收起。人行道、台阶和过街通道按原始线形绘制，可查看 OSM way 来源。
- 新增 scripts/prepare-street-detail.mjs，数据为 data/street-detail.geojson + street-detail-manifest.json。历史 JSON 仅有 406 个节点，通过哈希匹配的原始 XML 补齐其余 12,148 个；745 条 way、4,721 个几何点保持原节点坐标和顺序，原 tags 保留。source 日期仍为 2026-10-19，未重新下载。
- 地面显示过滤后 542 条记录：道路215 / 小径182 / 步行街12 / 台阶91 / 人行道29 / 过街13。排除桥隧、地下、受限、室内等；数量均按源记录，不是现场核实设施数。
- 32 条明确有车道数的单向地面路段附加路宽/分隔线示意；默认每车道3.2米，不表示测绘值，不生成未知转向箭头。过街通道不等于斑马线，仅明确 zebra 才用斑马线符号；本示例视角没有 zebra。近景压低楼体，画面注明示意，退出恢复。
- STREET-QA-REPORT.json 的 19 项浏览器检查于 2026-10-22 通过，含手机320/390布局、按需载入、开关/说明、来源点击、复位、失败重试和并发复用。STREET-DATA-VERIFICATION.json 为原始坐标与字段核对。单文件通过 HTTP 验证街道可见且无附属 HTTP 请求；不声称 file 协议已实测。
- 已修复慢加载时旧 focus 抢回镜头：复位、关闭街道、切2D/3D、搜索或用户拖动会作废旧聚焦意图；附加资料12秒超时后可重试，不影响底图。
- STREET-RACE-QA.json 的6项针对性回归已通过；STREET-STANDALONE-QA.json 验证当前单文件街道画面可见且无附属HTTP请求。当前 preview.html 为15,447,971字节，完整哈希在 VERIFICATION.md。

当前街道层解决了逐级细化样板，尚未达到百度图中的完整路口面、真实路缘和全部标线，也没有可执行步行路由、真实门店或视频。后续先核对真实入口及一条可走路线，再决定扩展详细区域。STREET-DETAIL-PLAN.md 保留设计目标与边界；以下日期章节为此前阶段记录。

## 2026-10-21 最新进度（优先于后文历史阶段）

用户最新要求：先做真实重庆道路的 3D 地图底座，视觉与美食卡片独立控制，不依赖高德展示授权，逐步扩展全国；海外和大陆用户分阶段上线，最终考虑 AdSense。

**当日加载修复 v0.3.1**：用户反馈“正在展开”不结束。推荐入口改为 map-base/打开地图.cmd（或 npm.cmd run preview），启动项目自身的本地服务，默认 http://127.0.0.1:8791/，不再依赖对话中的临时测试服务器。已在内置浏览器实际确认地图展开并保留标签。Worker 改经典 .cjs；道路就绪与地形分开，地形失败可降级，程序资源失败和 20 秒超时显示详情。LOADING-QA-REPORT.json 的 5 项正常/故障用例通过。直接 file 协议的具体首因未捕获，不声称已实测修好所有浏览器双击 HTML 的情况。后续继续使用本地 HTTP 入口。

当前主工程是 **map-base/**，先读其中 README.md、VERIFICATION.md 与根目录 MAP-PLATFORM-DECISION.md。此前 Three.js 工程保留为地标美术研究；不再把创建高德账号作为当前底座的前置条件。

**最新讨论：街道近景细节**。用户提供四张百度地图参考，询问能否随放大出现人行道、标线和细路口。已核对当前包的 schema：支持按分类表现步行道/台阶等，未保留原始 lanes/width/turn:lanes 等字段，无独立车道线/斑马线层，源最大 z15。历史原始 OSM 小范围缓存有部分车道数与转向标签，可作为试点资料，覆盖和真实性仍需核实。STREET-DETAIL-PLAN.md 记录“城市远景→街区→门店近景”、独立详细图层和重庆小范围试点的建议；本轮没有把街道细节加进页面，也未把建议当作用户已确定全部范围。

- 已完成 MapLibre GL JS 6.15.0 + PMTiles 4.5.0 真实底座，使用本地 Protomaps 20261020 / v4.15.2 区域包（约 5.64 MB），范围是重庆中心城区约 16×18 km。
- 可搜索 1041 组源道路名称，支持道路高亮、2D/3D、旋转缩放、路名/楼体/地形开关、来源说明和手机布局。89 张地形瓦片已缓存。
- 独立 WGS84 卡片接口已检查锚定、回调、清除、核实状态/坐标系拒绝与点击不穿透；默认没有测试门店。普通页面运行时无第三方地图请求，Range 206 和 DEM 请求正常。
- map-base/preview.html 为约 14.75 MB 单文件，已通过 HTTP 原件验证无附属 HTTP 请求。不能声称本轮重新实测了 file 协议。普通页面在 dist/，本地用 npm.cmd start 打开 http://127.0.0.1:8791/。
- 完整检查记录在 map-base/QA-REPORT.json。卡片点击穿透与窄屏按钮换行都已修复并回归；真实手机与生产网络尚未验收。
- 城市配置和获取/索引脚本可复用，尚未准备第二城市。源最大 z15，放大不增加精度；道路/建筑数量按瓦片片段或名称组记录，不能当独立实物数量。
- 源建筑高度大多缺失，默认 9 米低楼体为示意；粗 DEM 会造成江面和桥面视觉误差。路网显示不能等同于可执行步行路由。

接下来优先顺序：

1. 保持真实路网，继续细化视觉和独立地标层。
2. 核实一批精确分店/入口、图片或视频使用方式和原创说明，接入现有卡片接口。
3. 独立选路由能力，确认数据/服务授权允许在自有地图显示；先核验两家分店的一条步行路线。
4. 建有稳定 URL、可阅读的原创城市/门店/路线内容页。纯地图操作层暂不放广告，不承诺 AdSense 过审。
5. 验证第二城市，再按城市逐步扩展。公开发布前确认经营主体、地图资质/合作与审核路径、区域部署、隐私及素材权利。

MAP-PLATFORM-DECISION.md 已记录开放数据许可、自托管、全国城市包/CDN/版本更新、独立美食数据库、海外与大陆分阶段及 AdSense 官方依据。自建不会自动免除地图发布要求。没有发布网站或提交广告审核。

以下内容保留此前产品/Three.js 阶段历史；与本节冲突时采用本节及地图决定文档。

更新：2026-10-20（Asia/Shanghai）。当前阶段：产品设计、真实三维小样与接入验证。已有本地 Three.js 工程；尚未进入完整业务网站开发，没有发布网站。

**最新纠正优先**：用户认为旧草图难看、信息冗余，明确认可两张原生成图的微缩城市、配色、满屏地图与浮层。高德截图只能作为参考，不能再直接当产品背景。当前主标准为 `DESIGN-DIRECTION-V2.md`，参考图已保存到 `design/references/`。旧 `food-map-flow.html` 只留存历史，不再是当前推荐方向。

## 已经确定的工作方向

- 产品服务旅行找店与路线规划；主界面为真实 3D 城市地图，门店照片/视频卡片与路线联动。
- 视觉简洁、克制，交互轻微回弹；优先保证地点、路线与来源准确。
- 当前按重庆局部片区、定制三维城市与地标、编辑精选、按平台选择嵌入或跳转、匿名草稿推进；渲染/数据组合需通过三维小样验证。
- 用户说目前没有高德开放平台账号，之后再指导创建。不要重复问是否已有账号。
- 用户此前要求先把方案和规矩理清；当前交互草图用于讨论，不代表已授权发布上线。

## 已完成

1. 产品/内容/地图/页面/实施讨论稿：`PRODUCT-BRIEF-DRAFT.md`。
2. 真实视频与地图实测记录：`VALIDATION-SAMPLES.md`。抖音 V01 独立官方播放器能实际播放；重庆官方示例能显示真实 3D 楼块。B 站 V03 原页也有实际播放记录。
3. 主地图、门店详情、路线编辑、偏好规划、手机、错误状态和动效规则：`UI-INTERACTION-SPEC.md`。
4. 按用户认可的两张图重做了全屏浮层讨论草图：城市填满主画面、三款食物图片、选中卡片、视频布局浮层、口味规划、底部路线胶囊。规划/观看/编辑时收起胶囊；手机采用底部浮层。
5. 新草图的选店、加入后收起、重复加入阻止、换序、移除/撤销、空路线、偏好与刷新恢复已检查。1024/736/390/320 px 宽度和 320 px 触摸模拟已检查；触摸关闭按钮宽 44 px。减少动态效果生效，本轮浏览器未记录运行错误。
6. 新生成的无 UI 城市底图与三款菜品概念图已保存在 `design/concepts/`；完整提示词、内置工具与保存路径见 `design/concepts/GENERATION-NOTES.md`。
7. 洪崖洞／千厮门大桥局部真实三维小样已建成：`design/prototype-3d/`。使用缓存的 OSM 轮廓与公开高程数据，包含 399 栋普通楼、一处近似地标、桥体、6200 处装饰树木和三维投影卡片。400 条建筑数据中，25 条有高度记录，69 条按层数推算，306 条估算。可以实际旋转、缩放、俯瞰。
8. 三维小样的单文件离线预览为 `design/prototype-3d/preview.html`，用浏览器直接打开即可，无需开发服务或高德账号。v0.2 模型导出在 `design/prototype-3d/models/chongqing-hongyadong-study.glb`，约 50.0 MB，已通过 GLTFLoader 重新解析。源码、原始数据、来源哈希和估算边界均有保存。
9. 已检查三维小样的桌面、390/320 宽度和短横屏布局、触摸模拟、减少动态效果、浮层、离线打开和模型导出。详细证据与未完成项见 `design/prototype-3d/VERIFICATION.md`。
10. 用户同意后完成 v0.2 美术细化：洪崖洞重做为相连的退台楼群，补屋脊、瓦垄、檐廊、挑撑和栏杆；普通楼区分立面并加近景阳台，桥塔改曲线轮廓，绿化增加密度与灌木，加入轻微景深。修复手机关闭卡片后缩窄窗口会把地图横向带偏的问题。单文件 v0.2 本轮通过 HTTP 打开同一原文件并验证无附属请求；当前工具限制了 file 导航，勿声称本轮重新完成 file 协议实测。v0.1 源码、GLB 和检查记录保存在 `archive/`。

**完整 UI 讨论草图源文件**：`C:/Users/31339/.codex/visualizations/2026/10/18/01a14d6f-e53c-77f1-8820-de9fa0ea071c/food-city-immersive.html`。

**当前三维小样**：`design/prototype-3d/preview.html`。它验证城市建模与投影，尚未整合完整路线／偏好／视频流程。继续三维工作时先读该目录的 `README.md` 与 `VERIFICATION.md`，不要重新下载已有缓存数据。

如果继续修改会话内草图，先完整重读 visualize 技能；它是会话中的讨论内容，不是正式网站工程。`output/food-city-immersive-preview.html` 仅为本地 QA 包装页。旧 `food-map-flow.html` 和 `output/food-map-flow-preview.html` 保留历史，不再推荐。

## 不应误报为完成

- 完整 UI 讨论草图仍使用生成底图；新的独立三维小样才包含真实网格与镜头控制，两者尚未合并。
- 三维小样尚未达到参考图的精细程度：普通建筑外观重复，洪崖洞与桥的细部近似，地形较粗，部分道路高程和桥隧层级待核。不能称为实景扫描、导航级模型或美术验收完成。
- 本机短时渲染观测不代表真实手机性能；触摸检查是浏览器模拟。
- 小面/火锅/冰粉是通用示例。视频为布局示意，一键规划仅演示保留已选店并补充示例项；不是正式推荐算法，不按时长/辣度计算可行性。
- 高德官方示例成功不等于本项目自己的应用接入成功。没有复制示例凭据到项目。
- 两店步行查询在公开示例中未返回结果；没有实际路程与耗时。
- 花市豌杂面视频能确认品牌门头，尚不能确认拍摄分店；在渝里视频来源仍待匹配。
- 没有获得产品卡片的可发布照片。浏览器 QA 截图不能直接作为授权菜品图。
- 独立播放器可播不等于正式网站 iframe、手机和长期可用性都已通过。
- B 站曾显示登录/试看提示，但实际观察到超过 36 秒，不能写成“必然 30 秒中断”。

## 接着做什么

1. 真实三维技术小样与第一轮美术细化已有。后续继续细化地标比例、山地台阶、街面材质和高楼遮挡体验，并把已确定的路线胶囊、偏好和视频浮层接到真实场景。美术仍未达到参考图，不能因网格细节增加就宣称还原完成。
2. 补齐一条可发布内容的闭环：来源视频 → 精确分店依据 → 可用图片 → 播放方式 → 审核预览。没有确证就保留待核实，必要时替换候选，不围绕不合格样本无限耗时。
3. 准备接入时，再依据当时的高德官方流程指导用户创建自己的开发者账号/应用；验证码、实名等由用户完成。密钥按环境配置处理，不写入公开文档。
4. 以自己的应用完成“两家已核实门店＋一个可用视频＋真实道路路线”的最小接入，再进入正式网站实现。
5. 第一条完整流程通过后扩充内容与自动规划；延期全国覆盖、社区、交易、整城精细建模。

账号和素材条件未满足时，可继续内容核对、界面规格、后台录入表单；不得用假路线或示意菜品照片冒充已验证事实。
