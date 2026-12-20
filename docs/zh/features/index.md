---
title: 功能
description: 'Gramps Web 功能概览：交互式家谱图表、地图、时间线、AI 助手、DNA 工具、协作、报告和数据导出。'
---

Gramps Web 是一款用于协作家谱研究的 Web 应用。它基于开源家谱程序 [Gramps](https://gramps-project.org/) 构建，并使用相同的数据。您可以在自己的服务器上运行，也可以使用托管服务提供商。

<a class="gw-button gw-button--primary" href="#demo">试用演示</a> <a class="gw-button" href="../install_setup/setup/">开始使用</a>

## 探索您的家谱
<img src="/features/screenshots/fan.png" alt="显示七代祖先的扇形图" width="400" class="align-right" />

### 交互式家谱图

将您的家谱显示为祖先树、后代树、沙漏图、关系图、扇形图，或在同一时间轴上显示寿命，并通过高质量的交互式图形和可配置的代数进行浏览。

将鼠标悬停在任意人物上，即可查看包含其关键信息的预览卡片，并从图表直接跳转到完整的详细信息页面。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="显示 20 世纪 40 年代至 70 年代家庭事件的时间线" width="400" class="align-left" />

### 时间顺序时间线

在水平、可缩放的时间线上查看家谱中的每个事件。滚动并缩放浏览数个世纪，然后筛选到某一个人——或其所有祖先或后代——或者筛选到某个地点发生的所有事件。

请参阅[时间线](../user-guide/timeline/)。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="显示选定地点及其照片和事件的伦敦地图" width="400" class="align-right" />

### 交互式地图

在可交互、可搜索的地图上显示家谱中的所有地点。创建地点时可直接在 OpenStreetMap 上搜索新地点，在地图上标出数据库中人物的地理位置，通过在地图上用线连接某个人的事件来追踪其一生，或在热力图上查看您家族事件的集中区域。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="OpenHistoricalMap 图层上的伦敦，时间滑块设置为 1707 年" width="400" class="align-left" />

### 历史地图

将 Gramps 中以媒体对象形式存储的历史地图转换为自定义地图叠加层。

您还可以切换到 [OpenHistoricalMap](https://www.openhistoricalmap.org/) 项目的历史矢量地图。使用时间滑块浏览家族历史中各地点的变迁，并显示祖先居住过或事件发生过的地点。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="在人物、事件和媒体中搜索 "Albert" 的结果" width="400" class="align-right" />

### 查找任何内容

全文搜索引擎涵盖所有 Gramps 对象类型，包括文本备注的内容，并支持通配符和逻辑运算符。

如需精确查询，对象列表视图提供基于 [Gramps 对象查询语言](../user-guide/goql/) 的高级筛选模式，同时支持按文本、标签和隐私进行快速筛选。

在任意人物页面中，[外部搜索](../user-guide/external-search/)会在 FamilySearch、Ancestry、CompGen 和其他网站上打开预先填好的搜索，您还可以添加自己的搜索网站。

<div style="clear:both;"></div>

## 构建和研究
<img src="/features/screenshots/tree-edit.png" alt="处于编辑模式的祖先树，以及添加家庭成员的对话框" width="400" class="align-left" />

### 直接在图表中构建您的家谱

将树视图切换到编辑模式，无需离开图表即可扩展您的家谱。每张人物卡片都会显示一个 **+** 按钮，用于添加父亲、母亲、子女或配偶——既可以关联数据库中已有的人物，也可以立即创建全新人物。每项更改都会立即保存。

请参阅[编辑家谱](../user-guide/tree-edit/)。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="AI 助手读取出生证明并提出新记录" width="400" class="align-right" />

### 集成式 AI 助手

使用您自己的语言询问有关家谱的问题，并获取基于您数据的答案。

该助手不仅仅是搜索：它会使用一组工具直接查询您的数据库，筛选人物、事件、家庭和地点，并计算个人之间的关系。您可以查看它在构建答案时使用的工具；较长的问题会作为后台任务运行，因此您可以离开当前页面，稍后再回来。

该助手为可选功能，需要由[服务器管理员进行设置](../install_setup/chat/)，并配置 AI 模型提供商。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="显示 11 个匹配对象共享 DNA 片段的染色体浏览器" width="400" class="align-left" />

### DNA 匹配、染色体浏览器和 Y-DNA

上传 DNA 检测提供商提供的 DNA 匹配数据，将其与家谱一同存储，并在交互式染色体浏览器中查看匹配对象。

原始 Y 染色体 SNP 数据可用于确定某人最可能的 [Y-DNA 单倍群](../user-guide/y-dna/)，并在人工 Y 染色体树中显示其父系祖先及时间估计。分析完全在您自己的服务器上运行，不会向任何第三方发送数据。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="一幅标记了两个人的画面，其他检测到的人脸以轮廓标出" width="400" class="align-right" />

### 通过自动人脸检测在照片中标记人物

与亲属一起识别老家庭照片中的祖先。系统会自动检测人脸，因此标记人物只需点击两次。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="显示状态、优先级和标签的研究任务列表" width="400" class="align-left" />

### 集成式任务管理应用

Gramps Web 自带集成式任务管理应用，用于组织和规划您的家谱研究。您可以将任务以列表或看板形式查看，为每项任务设置状态、优先级和标签，在富文本描述中记录进展，并附加研究过程中收集的媒体。

任务会作为来源存储在 Gramps 数据库中，因此它们属于您的家谱数据的一部分，也可以在 Gramps Desktop 中访问和编辑。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="介绍如何识别家庭照片中人物的博客文章" width="400" class="align-right" />

### 内置家谱博客

以带图片的博客故事形式总结您的研究，并与亲属分享。专用编辑器让您可以轻松撰写新文章。所有数据都存储在 Gramps 数据库中。

<div style="clear:both;"></div>

## 协作
<img src="/features/screenshots/list.png" alt="家谱中的人物列表" width="400" class="align-left" />

### 隐私级别和用户访问权限

您可以[将记录标记为私有](../user-guide/privacy/)，范围细至单个姓名、事件链接或 DNA 匹配，并控制哪些用户可以查看私有记录。为了实现最高级别的安全性，私有记录会在数据库层进行过滤。此外，您还可以控制用户能够添加和编辑的内容。

用户可以使用密码登录，也可以通过使用 [OpenID Connect](../install_setup/oidc/) 的外部身份提供商登录——开箱即用支持 Google 和 Microsoft，也支持 Keycloak、Authentik 和 Authelia 等自定义提供商。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="显示人物记录中已更改字段的修订版本" width="400" class="align-right" />

### 完整修订历史记录——支持撤销

您对家谱所做的每次编辑都会被记录。您可以按事务浏览完整历史记录，深入查看任何单项更改，以准确了解添加、删除或修改了哪些字段；如果某项事务是误操作，还可以撤销该事务。每个对象的页面也有自己的修订标签页，显示修改者和修改时间。

请参阅[修订历史记录](../user-guide/revisions/)。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Gramps Desktop 的工具菜单，其中包含 Gramps Web Sync 条目" width="300" class="align-left" />

### 与 Gramps Desktop 完全集成

Gramps Web 使用与 [Gramps Desktop](https://gramps-project.org/) 相同的数据模型和数据库。您可以浏览和编辑所有相同的[记录类型](https://gramps-project.org/wiki/index.php/Gramps_Data_Model)：人物、家庭、事件、地点、存储库、来源、引文、媒体对象和备注。

通过适用于 Gramps Desktop 的 [Gramps Web Sync 插件](../administration/sync/)，您可以双向同步数据，从而同时在 Gramps Desktop 和 Gramps Web 中继续工作。

<div style="clear:both;"></div>

## 报告和数据导出
<img src="/features/screenshots/report.png" alt="生成的 PDF 祖先报告" width="400" class="align-right" />

### 生成可打印报告

Gramps Web 基于与 Gramps Desktop 相同的核心构建，因此您可以直接在浏览器中生成桌面应用支持的几乎所有[报告](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports)，包括关系图或 PDF 格式的书籍报告。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="显示可用文件格式列表的导出页面" width="300" class="align-left" />

### 无供应商锁定——数据导入和导出

导入多种格式的数据，包括 Gramps XML 和 GEDCOM，并随时下载您的全部数据——家谱数据、媒体文件和用户帐户——以进行备份或迁移到其他服务器。

导入可以在写入任何内容之前以试运行方式预览，也可以将完整备份恢复回家谱中。

<div style="clear:both;"></div>

## 随处使用
<img src="/features/screenshots/mobile.png" alt="桌面设备和手机上显示的同一人物页面" width="400" class="align-right" />

### 适用于所有设备

您可以在任何配备 Web 浏览器的设备上使用 Gramps Web：上传照片、创建或编辑记录，或在下次家庭聚会上向亲属展示您的家谱。

Gramps Web 是渐进式 Web 应用：将其安装到主屏幕或桌面后，它的行为就像原生应用。在桌面上，[键盘快捷键](../user-guide/shortcuts/)可以让您通过几次按键快速访问各处——按 `?` 查看全部快捷键。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="语言选择菜单" width="300" class="align-left" />

### 完全国际化

使用 Gramps 社区翻译的 50 多种语言中的任意一种来操作界面。

<div style="clear:both;"></div>

## 以及更多功能

- **通知和后台任务** – 导入、导出、报告和索引重建均在后台运行，进度和错误集中显示在同一位置
- **标签、书签和历史记录** – 使用彩色标签组织对象，并返回您之前正在处理的内容
- **批量编辑** – 在列表视图中选择多个对象并一次性删除，或合并重复对象
- **可自定义列表视图** – 选择要显示的列，并按文本、标签或隐私进行筛选
- **文本识别（OCR）** – 从媒体库中的扫描文档提取文本
- **数据验证** – 检查您的家谱中是否存在不合理的日期和其他数据问题
- **日历** – 使用公历、儒略历、希伯来历、法国共和历、波斯历、伊斯兰历或瑞典历输入日期
- **打造专属体验** – 为您的网站设置名称、主题颜色以及主页文本和图像

## 演示

登录演示站点时，请使用以下用户名/密码组合之一。每组凭据对应 Gramps Web 中的一种用户角色。

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

演示站点每两小时重置一次，因此您所做的任何更改都是临时的。

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">前往演示登录页面</a>

### 致谢

本演示由 DigitalOcean 慷慨支持。

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOcean 推荐徽章" /></a>
