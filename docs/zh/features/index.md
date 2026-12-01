---
title: 功能
description: 'Gramps Web 功能概览：交互式家谱图表、地图、时间线、AI 助手、DNA 工具、协作、报告和数据导出。'
---

Gramps Web 是一款用于协作式家谱研究的 Web 应用。它基于开源家谱程序 [Gramps](https://gramps-project.org/) 构建，并使用相同的数据。您可以在自己的服务器上运行，也可以使用托管服务提供商。

<a class="gw-button gw-button--primary" href="#demo">试用演示</a> <a class="gw-button" href="../install_setup/setup/">开始使用</a>

## 探索您的家谱
<img src="/features/screenshots/fan.png" alt="显示七代祖先的扇形图" width="400" class="align-right" />

### 交互式家谱图

以祖先树、后代树、沙漏图、关系图或扇形图的形式浏览您的家谱，享受高质量的交互式图形，并可配置显示的代数。

将鼠标悬停在任意人物上，即可查看包含其关键事实的预览卡片，并直接从图表跳转到完整的详细信息页面。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="显示 20 世纪 40 年代至 70 年代家族事件的时间线" width="400" class="align-left" />

### 按时间顺序排列的时间线

在可水平缩放的时间线上查看家谱中的所有事件。滚动并缩放浏览数个世纪的历史，然后筛选到单个人物、其所有祖先或后代，或某个地点发生的所有事件。

请参阅[时间线](../user-guide/timeline/)。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="显示选定地点及其照片和事件的伦敦地图" width="400" class="align-right" />

### 交互式地图

在可交互、可搜索的地图上显示家谱中的所有地点。创建地点时，直接在 OpenStreetMap 上搜索新地点；以地理方式标注数据库中的人物；还可以通过在地图上用线连接某个人的事件，追踪其一生的轨迹。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="OpenHistoricalMap 图层中的伦敦，时间滑块设置为 1707 年" width="400" class="align-left" />

### 历史地图

将存储为 Gramps 媒体对象的历史地图转换为自定义地图叠加层。

您还可以切换到 [OpenHistoricalMap](https://www.openhistoricalmap.org/) 项目的历史矢量地图。使用时间滑块浏览家族历史中各个地点的变迁，并显示祖先居住过或事件发生过的地点。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="跨人物、事件和媒体搜索 "Albert" 的结果" width="400" class="align-right" />

### 查找任何内容

全文搜索引擎涵盖所有 Gramps 对象类型，包括文本注释的内容，并支持通配符和逻辑运算符。

如需进行精确查询，对象列表视图提供基于 [Gramps 对象查询语言](../user-guide/goql/) 的高级筛选模式，同时还支持按文本、标签和隐私状态进行快速筛选。

在任意人物页面中，[外部搜索](../user-guide/external-search/)会在 FamilySearch、Ancestry、CompGen 和其他网站上打开预填充的搜索，您还可以添加自己的搜索网站。

<div style="clear:both;"></div>

## 构建和研究
<img src="/features/screenshots/tree-edit.png" alt="处于编辑模式的祖先树，以及用于添加家庭成员的对话框" width="400" class="align-left" />

### 直接在图表中构建您的家谱

将树视图切换到编辑模式，无需离开图表即可扩展您的家谱。每张人物卡片都有一个 **+** 按钮，可用于添加父亲、母亲、子女或配偶；您可以链接数据库中已有的人物，也可以立即创建全新的人物。每项更改都会立即保存。

请参阅[编辑家谱](../user-guide/tree-edit/)。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="AI 助手读取出生证明并提出新记录" width="400" class="align-right" />

### 集成式 AI 助手

使用您自己的语言询问有关家谱的问题，并获取基于您数据的答案。

助手不仅会搜索：它还会直接使用一组工具查询您的数据库，筛选人物、事件、家庭和地点，并计算个人之间的关系。您可以查看它在构建答案时使用的工具；较长的问题会作为后台任务运行，因此您可以离开当前页面，稍后再回来。

助手是可选功能，需要由服务器管理员通过 AI 模型提供商进行[设置](../install_setup/chat/)。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="显示十一位匹配对象共享 DNA 片段的染色体浏览器" width="400" class="align-left" />

### DNA 匹配、染色体浏览器和 Y-DNA

从 DNA 检测提供商上传 DNA 匹配数据，将其与家谱一同存储，并在交互式染色体浏览器中查看匹配对象。

原始 Y 染色体 SNP 数据可用于确定某人最有可能的 [Y-DNA 单倍群](../user-guide/y-dna/)，并在人工 Y 染色体树中显示其父系祖先，同时提供时间估算。分析完全在您自己的服务器上运行，不会向任何第三方发送数据。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="一幅标记了两个人的画面，其他检测到的人脸以轮廓显示" width="400" class="align-right" />

### 使用自动人脸检测在照片中标记人物

与您的亲属一起识别老家庭照片中的祖先。系统会自动检测人脸，因此标记人物只需点击两次。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="显示状态、优先级和标签的研究任务列表" width="400" class="align-left" />

### 集成式任务管理应用

Gramps Web 自带集成式任务管理应用，用于组织和规划您的家谱研究。为每项任务设置状态、优先级和标签，在富文本描述中记录进展，并附加您在研究过程中收集的媒体。

任务会作为来源存储在 Gramps 数据库中，因此它们属于您的家谱数据的一部分，也可以在 Gramps Desktop 中访问和编辑。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="一篇关于识别家庭照片中人物的博客文章" width="400" class="align-right" />

### 内置家谱博客

将研究总结为带图片的博客故事，并与您的亲属分享。专用编辑器让您可以轻松撰写新文章。所有数据都存储在 Gramps 数据库中。

<div style="clear:both;"></div>

## 协同工作
<img src="/features/screenshots/list.png" alt="家谱中的人物列表" width="400" class="align-left" />

### 隐私级别和用户访问权限

您可以将[记录标记为私密](../user-guide/privacy/)，细化到单个姓名、事件链接或 DNA 匹配，并控制哪些用户可以查看私密记录。私密记录会在数据库层进行过滤，以实现最高级别的安全性。此外，您还可以控制用户能够添加和编辑的内容。

用户可以使用密码登录，也可以通过使用 [OpenID Connect](../install_setup/oidc/) 的外部身份提供商登录——开箱即用支持 Google 和 Microsoft，也支持 Keycloak、Authentik 和 Authelia 等自定义提供商。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="显示人物记录中已更改字段的修订版本" width="400" class="align-right" />

### 完整的修订历史记录——支持撤销

您对家谱进行的每次编辑都会被记录。您可以按事务浏览完整历史记录，深入查看任何单项更改，以确切了解添加、删除或修改了哪些字段；如果某项事务被证明是错误的，还可以撤销它。每个对象的页面还拥有自己的修订选项卡，显示由谁以及何时进行了更改。

请参阅[修订历史记录](../user-guide/revisions/)。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Gramps Desktop 的工具菜单，其中包含 Gramps Web Sync 条目" width="300" class="align-left" />

### 与 Gramps Desktop 完全集成

Gramps Web 与 [Gramps Desktop](https://gramps-project.org/) 使用相同的数据模型和数据库。您可以浏览和编辑相同的所有[记录类型](https://gramps-project.org/wiki/index.php/Gramps_Data_Model)：人物、家庭、事件、地点、资料库、来源、引文、媒体对象和注释。

通过适用于 Gramps Desktop 的 [Gramps Web Sync 插件](../administration/sync/)，您可以双向同步数据，从而可以同时在 Gramps Desktop 和 Gramps Web 中继续工作。

<div style="clear:both;"></div>

## 报告和数据导出
<img src="/features/screenshots/report.png" alt="生成为 PDF 的祖先报告" width="400" class="align-right" />

### 生成可打印的报告

Gramps Web 基于与 Gramps Desktop 相同的核心构建，因此您可以直接在浏览器中生成桌面应用支持的几乎所有[报告](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports)，包括关系图或 PDF 格式的书籍报告。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="显示可用文件格式列表的导出页面" width="300" class="align-left" />

### 无厂商锁定——数据导入和导出

以多种格式导入数据，包括 Gramps XML 和 GEDCOM；您可以随时下载所有数据，包括家谱数据、媒体文件和用户账户，用于备份或迁移到其他服务器。

在写入任何数据之前，可以先以试运行方式预览导入结果，也可以将完整备份恢复回家谱中。

<div style="clear:both;"></div>

## 随处使用
<img src="/features/screenshots/mobile.png" alt="桌面设备和手机上显示的同一个人物页面" width="400" class="align-right" />

### 支持所有设备

您可以在任何带有 Web 浏览器的设备上使用 Gramps Web：上传照片、创建或编辑记录，或在下一次家庭聚会上向亲属展示您的家谱。

Gramps Web 是一款渐进式 Web 应用：将其安装到主屏幕或桌面后，它的行为就像原生应用一样。在桌面设备上，使用[键盘快捷键](../user-guide/shortcuts/)可以通过几次按键快速访问各项功能——按 `?` 即可查看全部快捷键。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="语言选择菜单" width="300" class="align-left" />

### 完全国际化

使用由 Gramps 社区翻译成的 50 多种语言中的任意一种来操作界面。

<div style="clear:both;"></div>

## 还有更多功能

- **通知和后台任务**——导入、导出、报告和索引重建在后台运行，进度和错误集中显示在同一位置
- **标签、书签和历史记录**——使用彩色标签整理对象，并返回您之前处理的内容
- **批量编辑**——在列表视图中选择多个对象，一次性删除它们，或合并重复对象
- **可自定义的列表视图**——选择要显示的列，并按文本、标签或隐私状态进行筛选
- **文本识别（OCR）**——从媒体库中的扫描文档提取文本
- **数据验证**——检查您的家谱中是否存在不合理的日期和其他数据问题
- **日历**——使用公历、儒略历、希伯来历、法国共和历、波斯历、伊斯兰历或瑞典历输入日期
- **打造您自己的风格**——为您的网站设置专属名称、主题颜色以及主页文本和图片

## 演示

要登录演示站点，请使用以下用户名/密码组合之一。每组凭据分别对应 Gramps Web 中的一种用户角色。

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

演示站点每两小时重置一次，因此您所做的任何更改都是临时的。

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">前往演示登录页面</a>

### 致谢

本演示站点由 DigitalOcean 慷慨支持。

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOcean 推荐徽章" /></a>
