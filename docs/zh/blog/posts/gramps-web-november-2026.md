---
title: '2026 年 11 月：焕然一新的外观、可编辑家谱的 AI 助手，以及更多'
date: 2026-11-18
author: David Straub
description: 焕然一新的外观、可编辑家谱的 AI 助手、更轻松的编辑体验，以及只需三分之一内存的服务器。
---

11 月带来了 Gramps Web 历史上规模最大的更新之一。
应用现在拥有**焕然一新的外观**，配备了新菜单和搜索字段；**AI 助手可以为您的家谱提出更改建议**；许多日常任务——编辑事件、添加标签、筛选、重新排序——也变得更加简单。
在幕后，服务器的 Docker 镜像大小已**不到原来的一半**，空闲服务器所需的内存约为原来的三分之一。

本文介绍 Gramps Web 的四个功能版本（26.11.0 至 26.11.3），以及 Gramps Web API 3.25 和 3.26。

## 焕然一新的外观

![展开的主菜单显示家谱名称，以及应用栏搜索字段在输入时列出“Windsor”的结果](/blog/gramps-web-november-2026/app-bar.png)

主菜单和顶部应用栏经过了重新构建，整个应用的样式也随之焕然一新。

- **菜单**可以折叠为图标栏，并在顶部显示家谱名称。
- **应用栏**显示当前页面的标题。
- 应用栏中的**搜索字段**会在您输入时显示结果，并可限制为特定对象类型。按 `s` 可跳转到该字段。
- **铃铛图标**会打开一个菜单，其中包含正在运行的任务和最新通知——包括**其他用户更改家谱时的通知**。
- 仪表板现在包含显示家谱名称和欢迎图片的页眉。

如果您对新外观有任何反馈，请在[此论坛主题](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177)中分享。

## AI 助手可以编辑您的家谱

![助手提出的更改卡片，其中列出带有突出显示字段的新记录和“应用”按钮](/blog/gramps-web-november-2026/ai-proposal.png)

到目前为止，[AI 助手](../../../../../user-guide/chat/)只能回答问题。
现在，它还可以提出更改建议。
如果您在某个来源中发现一个人，可以将该来源的**屏幕截图**粘贴到聊天中，并要求助手添加此人和一条引文。
助手会读取图像，检查您的家谱中已有的内容，并在其回答下方以卡片形式显示建议的更改，列出它将添加、编辑或删除的每条记录。
在您点击**应用**之前，不会保存任何内容，并且这些更改可以像其他编辑一样撤销。

助手在回答需要筛选的问题方面也有所改进，例如“哪些夫妻有五个或更多孩子？”。

建议功能和图像功能都必须由服务器管理员启用，详见下方的[管理员须知](#notes-for-administrators)。

## 更快、更小、更好的搜索

Gramps Web 的服务器部分已大幅精简：

- Docker 镜像的下载大小约为 **750 MB**，而不是 1.95 GB。
- 使用默认设置的空闲服务器约占用 **0.6 GB 内存**，而不是 1.8 GB。
- 大型家谱中的人员和事件**列表**速度提高了约 4–7 倍，筛选耗时从几分钟缩短到几秒。
- **搜索**经过了彻底重建。它速度更快、准确性更高——“birth”不再匹配每个人；同时，它会使用您所在语言的名称查找标准类型，因此“Taufe”可以找到德语中的洗礼。

这一切得益于移除了语义搜索功能。该功能曾为第一版 AI 助手提供支持，但需要大量服务器资源。
助手现在不再需要它。

## 更轻松的编辑

- 在编辑模式下，可以通过**拖放**重新排列行和图库媒体；在触摸屏上则可长按操作。
- 重新设计的**日期编辑器**会解释每种日期类型，并检测无效的日期和月份。
- 点击任务、来源、资料库或媒体对象的**标题**，即可直接在标题中编辑它。
- 现在，从个人或家庭页面编辑**事件**时，会直接编辑事件本身，包括其类型、日期、描述和地点。如果其他人也共享该事件，系统会要求您确认。
- 在事件页面上，可以添加、移除**参与者**并为其指定不同角色；参与者与事件之间的关联还可以拥有自己的引文、注释和属性。

## 处理大量对象

- 在列表视图中选中的对象可以一次性**添加标签**以及**设为私有或公开**；**全选**会选中符合当前筛选条件的所有对象。
- [标签](../../../../../user-guide/tags/)会显示在所有表格和搜索结果中。
- 列表拥有**更多筛选条件**，例如按姓名筛选人员、按作者筛选来源；高级筛选条件可以保存在您的设备上。
- [任务列表](../../../../../user-guide/tasks/)可以进行筛选和排序，每一行都有状态菜单。
- 链接可以在新标签页中打开。

## 隐私

现在，事件、姓名、属性、地址以及记录的其他部分在设为[私有](../../../../../user-guide/privacy/)时会显示一个**锁**，其编辑对话框中也有隐私开关。
实心锁表示对象本身是私有的，空心锁表示只有指向该对象的链接是私有的。
DNA 匹配和 Y-DNA 数据也可以设为私有。

## DNA

- [DNA 匹配](../../../../../user-guide/dna-matches/)会根据共享片段显示**估计关系**；如果该关系与家谱中记录的关系不符，则会显示警告。
- [染色体浏览器](../../../../../user-guide/chromosome-browser/)可以根据共同祖先为匹配结果着色，不再隐藏重叠片段，并且可以下载为 SVG。
- [Y-DNA](../../../../../user-guide/y-dna/)谱系包含您家谱中记录的父系直系谱系，并且每个分支都链接到 YFull 家谱。

## 导入和导出

[导入](../../../../../administration/import/)现在有了专属页面，空家谱会显示一个指向该页面的**开始使用**区块。
导入过程会显示进度；当家谱中已有人员时会发出警告；还会报告无法导入的内容——报告可以复制或下载，以便在论坛中分享。
GEDCOM 7 导入更加完整，现在包括见证人、收养和寄养关系、居住地以及职业。
来自其他程序的媒体文件会按文件名进行匹配，因此像 `C:\Users\…\grandpa.jpg` 这样的路径可以在 ZIP 存档中找到 `grandpa.jpg`。

文件准备就绪后，[导出](../../../../../administration/export/)会提供**下载**按钮。

## 应用内帮助

对于需要额外知识、而界面无法直接提供帮助的页面，现在其标题旁边会显示一个**帮助按钮**，点击后会打开使用您所在语言的对应文档页面。
文档新增了[搜索索引](../../../../../administration/search-index/)、[检查和修复](../../../../../administration/check-repair/)以及[备份](../../../../../administration/backups/)页面。

## 其他改进

- 媒体视图会在**灯箱**中打开媒体；视频会获得缩略图；音频和视频可以在灯箱、博客文章和注释中播放。
- **历史地图**会实时跟随年份滑块，您可以调整其不透明度，也可以更精确地进行对齐。
- **时间线**和**地图**现在包括婚姻等家庭事件。
- **关系图表**会打开家庭预览，其关系距离不再限制为 6。
- 事件会显示事件发生日期时该地点的**历史名称**。
- **扇形图**会根据出生姓氏着色，在显示许多代时也不再耗尽内存。
- 更改密码后会**保持您的登录状态**，并在其他所有位置退出登录。
- 再次登录时，会提供与您账户关联的登录方式。

## 管理员须知

**使用标准 Docker 设置时无需进行任何操作。**
每个家谱的搜索索引会在首次打开时于后台重建，因此升级后的一小段时间内，搜索结果可能不完整。

您只需在以下情况下采取操作：

- **PostgreSQL 低于 12：**请升级，因为新的搜索索引需要 PostgreSQL 12 或更高版本。
- **用于 AI 助手的 Cohere、Hugging Face 或 xAI 模型：**请切换到其他提供商。Hugging Face 模型仍可通过其兼容 OpenAI 的端点使用。
- **自定义入口点：**运行 `python3 -m gramps_webapi --config <config> user migrate`。
- **使用 pip 安装：**需要 `gramps-gedcom7` 0.6.0 或更高版本。

[AI 助手](../../../../../install_setup/chat/)新增选项：

- `LLM_ALLOW_WRITE_PROPOSALS`允许助手为拥有编辑权限的用户提出更改建议。对这些用户而言，每次请求会额外增加约 3,300 个令牌。
- 如果您的模型接受图像，应设置 `LLM_VISION`。每张图像计为一个 AI 使用单位。

`VECTOR_EMBEDDING_MODEL`、`VECTOR_EMBEDDING_BASE_URL` 和 `VECTOR_EMBEDDING_API_KEY` 选项会被忽略，可以移除。
在 SQLite 上，您可以在升级前删除 `search_index.db` 以释放磁盘空间，因为该文件无论如何都会重新构建。

现在，地图需要浏览器支持 WebGL2。

Gramps Web 26.11.3 的发布镜像包含 Gramps Web API 3.26，这是许多新功能所必需的。如果您将应用和 API 分开运行，请同时升级两者。

## 致谢

这些版本包含超过 100 个拉取请求。
衷心感谢所有贡献代码的人员，尤其是首次贡献的人员：
[@dsblank](https://github.com/dsblank)、
[@elig-45](https://github.com/elig-45)、
[@giang17](https://github.com/giang17)、
[@GrameJunior](https://github.com/GrameJunior)（首次贡献）、
[@igordutra](https://github.com/igordutra)（首次贡献）、
[@jayhemnani9910](https://github.com/jayhemnani9910)（首次贡献）、
[@jerive](https://github.com/jerive)、
[@jon99nelson-svg](https://github.com/jon99nelson-svg)（首次贡献）、
[@lukasganster](https://github.com/lukasganster)、
[@Nazivon](https://github.com/Nazivon)（首次贡献）、
[@pcc0x](https://github.com/pcc0x)（首次贡献）、
[@petermgrund](https://github.com/petermgrund)、
[@scotCW](https://github.com/scotCW) 以及
[@thobgg](https://github.com/thobgg)（首次贡献），
还要感谢 [Weblate](https://hosted.weblate.org/projects/gramps-project/) 上的所有翻译人员，是他们让 Gramps Web 能够以如此多的语言提供服务。

## 所有更改

包含每个拉取请求链接的完整更改列表，位于 GitHub 的发行说明中：

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0)、[26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1)、[26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2)、[26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- Gramps Web API [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0)、[3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)


Translated document in Simplified Chinese:
