# 安顺（`anshun`）第 1+2 批闭环交付与验收记录（2026-12-02）

## 1. 工作区、主线同步与交付状态

- **独立隔离工作树**：`e:\antigravty项目\美食地图\map-base\.local\worktrees\anshun`（严守同目录多窗口隔离约定，未改动根目录工作区与昆明 worktree，预览端口固定 `8793`）
- **工作分支与 PR**：`codex/city-anshun-prep`（基于最新 13 城 `origin/main` 提交 `1f4f255`，含广州 PR #19），已提交正式开放 PR [mzsjlx/shitu#20](https://github.com/mzsjlx/shitu/pull/20)（保持 `open` 待审阅）
- **城市 ID 与来源前缀约定**：
  - `cityId`：`anshun`
  - `sourceId` 前缀：`as-`（格式：`as-<作者拼音>-<作品数字ID>`）
  - 高德城市代码（`amapCityCode`）：`520400`
- **当前状态**：**第 1+2 批合计 14 份用户提供的抖音安顺探店作品已通过全部 10 条 PR 准入红线核验**，完成两套独立公开 Release（`media-2026-12-01-anshun` + `media-2026-12-02-anshun-batch2`）共 **28/28 附件**上线与全量服务端 SHA256 digest 校验、两批次代表包远端真实下载与隔离空目录导入复测、14 城无 `.local` 干净新检出构建（**1,474 张封面** 0 丢失、0 脏文件）、10/10 数据校验与 18/18 真实浏览器四视口端到端强断言。

---

## 2. 累计内容统计（按规范分开列明）

| 统计维度 | 数值 | 说明 |
| --- | ---: | --- |
| 作品数（`sources`） | **14** | 第 1 批 7 条（2026-12-01）+ 第 2 批 7 条（2026-12-02），全部来自用户提供的抖音分享链接，原片均已核实 `H.264 + AAC` 并固化本地 SHA256 |
| 独立作者数 | **14** | 第 1 批：盗月社食遇记、你的大馋猪、卷毛尼莫、记得按吃饭洛、章鱼zy、AAA阿珅在干饭、wow醒哥；第 2 批：旅行为了吃、一米五🍖、新之助的甜椒🌶️、大伟很忙（走全国）、娄主、🥑牛油果的日常、白白一只咩🌈 |
| 非 2026 年旧片数量 | **3** | 盗月社食遇记（`2025-11-28`，9 段）、AAA阿珅在干饭（`2025-12-20`，5 段）、🥑牛油果的日常（`2025-10-12`，12 段），全部 26 个分段均已补齐含发布日期与“待确认”的 `footageNote` |
| 单店分段总数（`segments`） | **128** | 第 1 批 59 段（`mediaKey` 100% 保持未改）+ 第 2 批 69 段；128/128 经 FFprobe 实测 `H.264 + AAC`，128 张实拍原片封面经整图目视审查后入仓 |
| 去重后地点总数 | **92** | 含 53 个在图去重点位 + 1 个范围外定位点 + 38 个无明确地址的纯视频库条目 |
| 在图点位数（`bounds` 内） | **53** | 89 个在图分段经 `placeId` 归并为 53 个地图点位，100% 绑定同一主连通分量真实整型 OSM `way`/`nodeId`（`nodeId !== wayId`、`way.nodes.includes(nodeId)`，最大节点偏距 `150.4m <= 250m`，`1,378/1,378` 点对双向 A* 100% 全连通） |
| 范围外分段数（`out-of-bounds`） | **1** | **平坝红艳清真餐馆（红豆牛肉火锅）**（平坝区 `[106.252, 26.422]`），保留真实 WGS84 坐标留库不强行夹回 |
| 未定位纯视频库分段数（`unlocated`） | **38** | 无明确街道门牌或流动摊（如凤翥酒楼、无名烧烤、活油烙锅、36.8元自助烤小肠、涛涛纠纠烧烤店等；其中 `莫姨妈卷粉` 由第 2 批门头核实位于县府路口后升级在图），诚实设 `coordinates: null` 留视频库不造点 |
| 在图跨博主同店归并处数 | **17** | **6 博主（1 处）**：何记裹卷（小十字分店）；**5 博主（2 处）**：杜记红祥破酥包（图书路口老店，由第 2 批核实电话 `13885354162` 与第 1 批归并）、宫鼎茶（小十字顾府街店）；**4 博主（2 处）**：龙老太味全夺夺粉（国际佳缘总店）、黔府豆米火锅野菜馆（南马店）；**3 博主（5 处）**：杨记牛杂（花鸟市场小卖铺内）、老字号新桥罗记肉饼店、卢家超薄剪粉小吃（顾府街总店）、原小十字烤脑花烤米皮（十年老店）、旺客隆吴先生油炸小吃（炸香蕉）；**2 博主（7 处）**：小芳砂锅凉粉、陈记小吃油炸鸡蛋糕、小翔干拌面、莫姨妈卷粉（县府路口）、林记甜品（儒林路百年老店）、安顺小舒冰粉冰浆（古城店）、程汤圆（小十字40年老字号） |

---

## 3. 安顺地理底座与冻结路网清单

- **城市边界 (`bounds`)**：`[105.86, 26.19, 106.0, 26.29]`，初始 3D 镜头中心 `[105.9325, 26.2485]`、`zoom: 15.5`、`pitch: 52`、`bearing: -15`
- **3D 矢量底图 (`anshun.pmtiles`)**：Protomaps 提取，`1,366,471` 字节，SHA256 `d999e5380a1b81b3c84e80d0b6d46761cf9afa4f34f5b692dc18e4fd7ef80926`，`pmtiles verify` 通过，z15 瓦片 `154/154` 完整，`72` 条命名道路分组
- **地形高程 (`terrain/`)**：Tilezen Terrarium DEM `z11`–`z13`，`83` 张 PNG 瓦片（`3,658,663` 字节），83/83 SHA256 全量匹配 `terrain-manifest.json`
- **原始 OSM 拓扑沿路路网 (`food-road-network.json`)**：
  - 源文件：Geofabrik 贵州省原始 OSM PBF `guizhou-261129.osm.pbf`（`29,273,578` 字节，MD5 `50057e47c29f8a8f5544843857d4ed06` 官方匹配）
  - 产物：`545,419` 字节，严格 **LF**（`.gitattributes` 显式锁定 `text eol=lf`），SHA256 `596b2ff0b19d09793087342827f8412dd89a956eb2c544de4888214ef563fbbd`；`8,646` 节点、`1,034` 条道路，主连通分量 `6,943/7,751`（`89.58%`）
  - 清单：`food-road-network-manifest.json`（`891` 字节，严格 **LF**，SHA256 `7289cd9fa9f1e424ac05b36e027d1c20b8b5d59349281eac56e3757a830e2afc`）

---

## 4. 公开 Release 核验与验收范围边界

两套独立公开 Release 合计 **28/28 附件**（14 ZIP + 14 `.zip.json`，ZIP 精确总计 **`4,394,631,546` 字节 ≈ `4.09 GiB`**，单包均严格 `< 1 GiB`），均已通过 GitHub Releases API 分页核对 **100% `state=uploaded`、0 `starter`** 及服务端 SHA256 digest 与 [media-bundles.json](../../../map-base/data/media-bundles.json)（现 **17 套 Release / 501 条来源**）0 偏差：

- **Batch 1**：[media-2026-12-01-anshun](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-01-anshun)（Release ID `464786459`，14/14 附件，ZIP 总计 `2,596,715,495` 字节 ≈ `2.42 GiB`，59 片段，审计见 [anshun-release-audit-20261201.json](anshun-release-audit-20261201.json)）
- **Batch 2**：[media-2026-12-02-anshun-batch2](https://github.com/mzsjlx/shitu/releases/tag/media-2026-12-02-anshun-batch2)（Release ID `465651627`，14/14 附件，ZIP 总计 `1,797,916,051` 字节 ≈ `1.67 GiB`，69 片段，审计见 [anshun-release-audit-batch2-20261202.json](anshun-release-audit-batch2-20261202.json)）

| 批次 | `sourceId` | 作者 | 发布日期 | 片段数 | ZIP 字节数 | SHA256（前 16 位） | 状态 |
| --- | --- | --- | --- | ---: | ---: | --- | --- |
| B1 | `as-aaaashenzaiganfan-7585848895294754091` | AAA阿珅在干饭 | 2025-12-20 | 5 | 177,055,193 | `fef2dcfad5b36193` | `uploaded` |
| B1 | `as-daoyuesheshiyuji-7577614489533680959` | 盗月社食遇记 | 2025-11-28 | 9 | 811,412,716 | `b2bcb6bf9d00a293` | `uploaded` |
| B1 | `as-jideanchifanluo-7590600558592874664` | 记得按吃饭洛 | 2026-01-02 | 15 | 472,520,881 | `9b0c3d4632295fdf` | `uploaded` |
| B1 | `as-juanmaonimo-7663108553414275505` | 卷毛尼莫 | 2026-07-16 | 18 | 356,989,172 | `ac81d33980a86850` | `uploaded` |
| B1 | `as-nidedachanzhu-7628930459170567626` | 你的大馋猪 | 2026-04-15 | 10 | 298,457,194 | `096913016473ca08` | `uploaded` |
| B1 | `as-wowxingge-7648901355326803234` | wow醒哥 | 2026-06-08 | 1 | 433,066,689 | `5e56634282611d21` | `uploaded` |
| B1 | `as-zhangyuzy-7666086654034167205` | 章鱼zy | 2026-07-24 | 1 | 47,213,650 | `88c5aa3c7575ffd1` | `uploaded` |
| B2 | `as-baibaiyizhimie-7703076933164762277` | 白白一只咩🌈 | 2026-11-01 | 15 | 226,650,670 | `127b61d940e3b228` | `uploaded` |
| B2 | `as-daweihenmang-7692047297638599962` | 大伟很忙（走全国） | 2026-10-03 | 10 | 608,376,036 | `98f2b9e7ea65833e` | `uploaded` |
| B2 | `as-louzhu-7710452655571639718` | 娄主 | 2026-11-22 | 14 | 149,965,326 | `81ab1936af5299ae` | `uploaded` |
| B2 | `as-lvxingweilechi-7672707618523278769` | 旅行为了吃 | 2026-08-11 | 6 | 211,930,297 | `962fe51b41da44fd` | `uploaded` |
| B2 | `as-niuyouguoderichang-7559993246340893952` | 🥑牛油果的日常 | 2025-10-12 | 12 | 150,266,097 | `512ae2b5f455768f` | `uploaded` |
| B2 | `as-xinzhizhudetianjiao-7697538120979320090` | 新之助的甜椒🌶️ | 2026-10-17 | 11 | 376,726,050 | `c4fae40cee812e65` | `uploaded` |
| B2 | `as-yimiwu-7642360590023779810` | 一米五🍖 | 2026-05-21 | 1 | 74,001,575 | `9fd404f20129a24a` | `uploaded` |

- **远端真实下载与隔离导入抽样范围**：
  - Batch 1 抽样：公开链接下载 `as-zhangyuzy`（1 段）+ `as-aaaashenzaiganfan`（5 段）共 6 段，校验 SHA256 与 FFprobe `h264+aac`（`0.000s` 偏差），隔离导入首次 `newFiles: 3 / 11`、重复 `newFiles: 0`、错城与断包拒绝（[anshun-remote-import-qa-20261201.json](anshun-remote-import-qa-20261201.json)）。
  - Batch 2 抽样：公开链接下载 `as-yimiwu`（1 段）+ `as-louzhu`（14 段）共 15 段，校验 SHA256 与 FFprobe `h264+aac`（`0.000s` 偏差），隔离导入首次 `newFiles: 3 / 29`、重复 `newFiles: 0`、错城与断包拒绝（[anshun-remote-import-qa-batch2-20261202.json](anshun-remote-import-qa-batch2-20261202.json)）。
  - **核验边界说明**：以上代表全量 28/28 服务端 digest 核验 + 两批次合计 4 包（21 段）远端真实下载隔离导入，不冒充回拉全部 `4.09 GiB` 或验证历史旧版自动升级。

---

## 5. 实际执行的验收命令与结果（Batch 2 终检）

1. **14 城全量构建与跨城零污染**：`npm.cmd run build` → 安顺 `128 local clips, 128 posters`，全站 **`1,474 posters`**（既有 13 城 1,346 张零丢失），保持 `activeCity: "chongqing"`，`map-base/src/*` 与既往 13 城文件 **0 改动**。
2. **数据与全连通校验**：`node scripts/review-anshun-data.mjs` → **10/10 PASS**（14 城目录无冲突、128 张封面与 `video-library-assets.json` LF 归一化 `catalogSHA256` 一致、89/89 在图片段整型 OSM 锚点与 **`1,378/1,378` 点对双向 A* 路由全通**、两套 Release 14/14 一致）。
3. **真实浏览器 4 视口端到端强断言**：`PREVIEW_URL=http://127.0.0.1:8793 python scripts/review-anshun-browser.py` → **18/18 PASS**（报告 [anshun-browser-qa-20261202.json](anshun-browser-qa-20261202.json)）：
   - `1440×960`（`0.6673`）、`390×844`（`0.6667`）、`320×680`（`0.6667`）、`736×414`（`0.6684`）四视口媒体占比均严格 **≥ 2/3**；
   - 首播双采样推进（`0.850s`）、切店与 `Escape` 强停音；**何记裹卷（小十字分店）6 博主页签**切换双采样推进（`0.895s / 0.895s`）与严格停音去源；
   - 3 站直线 `2.0 公里` ↔ 沿路 `2.2 公里`（`1.5 公里 + 710 米`）无断路切换；视频库 14 位作者检索「平坝」、街道搜索「顾府」、离线单页 `preview-anshun.html`（53 卡）与重庆 81 卡 / 广州 60 卡 / 安顺 53 卡零串台，0 错误。
4. **无 `.local` 媒体的全新 detached worktree 复测**：在不含 `.local` 的全新临时 worktree（`4d9c5a6`）校验冻结路网 0 CRLF / SHA256、`npm.cmd ci && npm.cmd run build`（1,474 封面 0 丢失、0 脏文件）、`review-anshun-data.mjs` 10/10 与无视频 Chrome 烟测（53 卡封面全加载并正常提示「视频待同步」），临时工作树已清理。
