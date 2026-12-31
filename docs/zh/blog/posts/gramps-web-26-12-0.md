---
title: 'Gramps Web 26.12.0：更便捷的邀请，更清晰的编辑历史'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 简化了邀请亲属的流程，让您更轻松地查看其他贡献者的编辑内容，并在家谱树中显示更多引文和注释。
---

Gramps Web 26.12.0 让您更轻松地邀请亲属并共同维护家谱树。
您可以向新用户发送设置密码的链接，查看某位贡献者的编辑内容而无需从其他所有人的编辑中逐一查找，还可以阅读 Gramps Web 中此前隐藏的引文和注释。
本文介绍 Gramps Web 26.12.0 和 Gramps Web API 3.27 中的更改。

## 邀请亲属

当亲属准备查看您的家谱树时，如果必须先注册再等待批准，可能就足以让他们望而却步。
此前的电子邮件邀请请求描述了让某人登录所需的反复沟通。

现在，您可以在同一个对话框中创建他们的账户、选择其角色，并发送[欢迎电子邮件](../../../../../administration/users/#invite-users)。
他们点击链接、选择密码后，即可在方便时登录，并且访问权限已经获得批准。
您无需发送临时密码，也无需解释如何使用“忘记密码”。

家谱树所有者还可以[将账户关联到该亲属的个人记录](../../../../../administration/users/#edit-a-user)。
如果他们尚未在自己的设备上选择主人物，Gramps Web 会使用该人物，因此从一开始，关系标签和图表就会以他们为参照。
AI 助手也可以使用此关联：他们可以直接询问“我的曾祖父母是谁？”，无需先解释自己的身份。
如果关联的人物有照片，该照片也会显示在顶部栏的账户按钮上。

对于因密码登录和单点登录访问而拥有多个独立账户的亲属，网站管理员现在可以[合并账户](../../../../../administration/users/#merge-two-users)，同时保留两种登录方式及其编辑历史。

## 查看其他贡献者的编辑内容

![Anna Miller 对一条出生事件进行编辑的修订页面：添加了引文，日期从 1852-01-23 更改为 1853-01-23，重写了描述，地点从 Eureka 更改为 Great Falls](/blog/gramps-web-26-12-0/revision.png)

有一项功能请求来自一位帮助经验较少的家人编辑家谱树的用户。
发生错误时，要弄清楚发生了哪些更改，就意味着必须逐个打开修订，每次查看后返回列表，并解读原始 JSON。

现有的[修订历史](../../../../../user-guide/revisions/)为此进行了多项改进：

- **按用户筛选**，仅查看该用户的编辑内容。
- **从某个日期开始**，无需翻阅所有最近的更改即可查看更早的更改。
- **“上一个”和“下一个”按钮**，让您无需返回列表即可逐个查看修订。
- **易读的字段显示**，通过标签、格式化日期以及指向相关记录的链接来显示更改。原始 JSON 仍然可用。

这些改进让您更容易回溯一次编辑会话，并决定哪些更改需要修正或撤销。

## 姓名、地址和其他详细信息中的引文与注释

Gramps 允许您将引文或注释附加到个人姓名、地址或属性，也可以将其附加到整个人物。
此前，即使这些信息已经存在于您的家谱树中，其中很大一部分在 Gramps Web 中仍然不可见。

现在，您可以在姓名、属性、地址、子女关联和媒体关联上[查看和编辑这些信息](../../../../../user-guide/data-model/#events)。
例如，您可以阅读姓名另一种拼写背后的引文，或查看附加到某张照片与特定人物之间关联上的注释。
行或图库磁贴上的计数会打开详细信息；在编辑模式下，您可以添加或更改这些信息。

## 关系

人物页面现在会显示姻亲关系，例如**嫂子**或**岳父**，以及血缘关系。
如果某人既是姻亲又是远亲，页面会显示这两种关系，并将较近的关系列在前面。

血缘关系计算现在也快得多，并且会向更早的世代追溯，因此可以找到以前遗漏的远亲关系。
这对祖先沿着许多后代分支出现的家谱树尤其有帮助：即使是近亲，这类家谱树也可能导致计算速度非常慢。
[DNA 匹配](../../../../../user-guide/dna-matches/)的关系图也有类似改进，修复了即使对于兄弟姐妹或表兄弟姐妹，图表也可能超时的情况。

## AI 助手的帮助

如果您不知道如何在 Gramps Web 中执行某项操作，现在可以直接询问[AI 助手](../../../../../user-guide/chat/#questions-about-gramps-web)。
对于“如何合并两个人？”或“如何将某个人设为私密？”等问题，它会查找文档并链接到所使用的说明。
它还会考虑您安装的版本和用户角色，包括某项功能是否需要由服务器管理员启用。

## 编辑与探索

- **创建记录时上传媒体。** 如果您需要的文档或照片尚未在家谱树中，可以从新建人物、家庭、事件、地点、来源、引文或任务页面[直接上传](../../../../../user-guide/media/)。您不再需要离开当前页面先进行上传。
- **无需离开记录即可编辑注释。** 在编辑模式下，“注释”选项卡中每条注释旁的铅笔图标都会打开其文本以供编辑。如果该注释还附加到其他记录，对话框会提示您更改也会显示在那里。
- **使用撰写博客文章时的同一表单编辑博客文章。** 以前，编辑文章意味着处理其底层来源和注释。现在，您可以[直接在文章中](../../../../../user-guide/blog/)编辑其文本、图像和详细信息。文章现在也有自己的日期，因此修正旧故事不会将其移到博客顶部。
- **将地图筛选为某个人的祖先。** [地图](../../../../../user-guide/map/#following-a-person-across-the-map)不再只显示整个家谱树中的事件，而是可以显示某个人及其祖先。将此功能与日期和事件类型筛选器结合使用，可以专注于您正在研究的地点和时期。
- **在注释中使用嵌套列表。** 按 Enter 继续列表；按 Tab 和 Shift+Tab 可缩进和取消缩进列表项。
- **宽屏上可容纳更多仪表板内容**，最多显示三列，并以更均衡的方式排列卡片。
- **初步支持从右到左的布局**，改善了希伯来语和阿拉伯语界面，包括标点符号的位置。
- [外部搜索](../../../../../user-guide/external-search/)现在包含 Human Lineage 和 Genealogie Online，地点列表中的地点类型已翻译，并且较长的文本不再使列表行不必要地变高。

## 面向开发者的插件系统预览

此版本包含 Gramps Web 插件系统的实验性预览。
插件可以添加页面和仪表板卡片，而无需修改 Gramps Web 本身。
插件支持默认处于禁用状态，插件 API 仍在逐步成形。

如果您想构建插件，请从 [SDK 文档](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk)和[起始模板](https://github.com/DavidMStraub/gramps-web-plugin-template)开始。
[数据录入插件](https://github.com/DavidMStraub/gramps-web-plugin-data-entry)可通过一个表单录入整个家庭，提供了完整示例。
我们邀请开发者尝试构建自己的插件，并在 API 仍在演进期间分享反馈。

## 管理员须知

**使用标准 Docker 设置时，无需额外的升级步骤。**

Gramps Web 26.12.0 的发布镜像包含 Gramps Web API 3.27，这是更快的关系计算、欢迎电子邮件和账户与人物关联功能所必需的。
如果您分别运行应用和 API，请同时升级两者。
前端现在至少需要 Gramps Web API 3.24。
不使用 Docker 自动迁移功能的安装还需要运行 `python3 -m gramps_webapi --config <config> user migrate`。

欢迎电子邮件要求[配置发件电子邮件](../../../../../install_setup/configuration/)。
密码链接默认有效期为七天；`WELCOME_LINK_EXPIRY_DAYS` 可更改该期限。

为了回答有关 Gramps Web 的问题，AI 助手会从 www.grampsweb.org 读取文档。
如果您的服务器无法或不应获取这些文档，请将 `LLM_DOCS_URL` 设置为空字符串。
如果问题达到配置的[请求或令牌限制](../../../../../install_setup/chat/#limits-per-question)，助手现在会尝试根据已经找到的信息进行最后一次回答，而不是直接停止。

## 致谢

衷心感谢所有为此版本贡献代码的人员，其中包括**五位首次贡献者**：
[@arjanz](https://github.com/arjanz)（首次贡献），
[@Dheirav](https://github.com/Dheirav)（首次贡献），
[@indykoning](https://github.com/indykoning)，
[@maslianok](https://github.com/maslianok)（首次贡献），
[@nataliapc](https://github.com/nataliapc)（首次贡献），
[@Nazivon](https://github.com/Nazivon)、
[@petermgrund](https://github.com/petermgrund)、
[@scotCW](https://github.com/scotCW) 以及
[@x4sq](https://github.com/x4sq)（首次贡献），
也感谢 [Weblate](https://hosted.weblate.org/projects/gramps-project/) 上的所有翻译人员，是他们让 Gramps Web 能够以如此多种语言提供服务。

## 所有更改

包含每个拉取请求链接的完整更改列表位于 GitHub 的发布说明中：

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)
