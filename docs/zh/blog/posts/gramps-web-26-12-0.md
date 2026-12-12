---
title: 'Gramps Web 26.12.0：更轻松地发送邀请，更清晰地查看编辑历史'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 简化了邀请亲属的流程，让您更轻松地查看其他贡献者的编辑，并在家谱树中显示更多来源引用和备注。
---

Gramps Web 26.12.0 让您更轻松地邀请亲属并共同编辑家谱树。
您可以向新用户发送设置密码的链接，查看某位贡献者的编辑，而无需在所有其他人的编辑中逐一查找，还可以阅读 Gramps Web 之前隐藏的来源引用和备注。
本文介绍 Gramps Web 26.12.0 和 Gramps Web API 3.27 中的更新。

## 邀请亲属

当亲属准备查看您的家谱树时，如果必须先注册再等待批准，可能会让他们打消念头。
[电子邮件邀请请求](https://github.com/gramps-project/gramps-web/issues/842)描述了仅仅为了让某人登录就需要反复沟通的过程。

现在，您可以在同一个对话框中创建他们的账户、选择其角色，并发送[欢迎电子邮件](../../../../../administration/users/#add-a-user-manually)。
他们点击链接、选择密码，即可在方便时登录，而且访问权限已经获得批准。
您不再需要发送临时密码，也不必解释如何使用“忘记密码”功能。

家谱树所有者还可以[将账户关联到亲属的个人记录](../../../../../administration/users/#edit-a-user)。
如果他们尚未在设备上选择主页人物，Gramps Web 会使用该人物，因此从一开始，亲属关系标签和图表就会以他们为参照。
AI 助手也可以使用此关联：他们可以直接询问“我的曾祖父母是谁？”，而无需先解释自己是谁。
如果关联的个人有照片，该照片也会显示在顶部栏的账户按钮上。

对于因密码登录和单点登录而拥有不同账户的亲属，站点管理员现在可以[合并账户](../../../../../administration/users/#merge-two-users)，同时保留两种登录方式及其编辑历史。

## 查看其他贡献者的编辑

![Anna Miller 对一条出生事件进行编辑的修订页面：添加了来源引用，日期从 1852-01-23 更改为 1853-01-23，重写了描述，地点从 Eureka 更改为 Great Falls](/blog/gramps-web-26-12-0/revision.png)

一项[功能请求](https://github.com/gramps-project/gramps-web/issues/1717)来自一位帮助经验较少的家人编辑家谱树的用户。
发生错误时，要弄清楚哪些内容发生了变化，就意味着必须逐个打开修订记录，每次查看后返回列表，还要解读原始 JSON。

现有的[修订历史](../../../../../user-guide/revisions/)对此进行了多项改进：

- **按用户筛选**，只查看某个人的编辑。
- **从某个日期开始**，无需翻阅所有近期修订即可找到更早的更改。
- **“上一项”和“下一项”按钮**，让您无需返回列表即可逐项浏览修订。
- **易读的字段显示**，使用标签、格式化日期和指向相关记录的链接来显示更改。原始 JSON 仍然可用。

这些改进让您更容易回顾一次编辑过程，并决定哪些更改需要修正或撤销。

## 姓名、地址和其他详细信息中的来源引用和备注

Gramps 允许您将来源引用或备注附加到个人姓名、地址或属性，也可以将其附加到整个人物。
此前，即使这些信息已经存在于您的家谱树中，其中许多内容在 Gramps Web 中仍然不可见。

现在，您可以在姓名、属性、地址、子女链接和媒体链接上[查看和编辑这些内容](../../../../../user-guide/data-model/#events)。
例如，您可以阅读某个姓名异体拼写背后的来源引用，或查看附加到照片与某个人之间链接上的备注。
行或图库磁贴上的计数会打开详细信息；在编辑模式下，您可以添加或更改这些内容。

## 关系

人物页面现在除了显示血缘关系外，还会显示通过婚姻形成的关系，例如**嫂子/弟媳**或**岳父/公公**。
如果某人既是姻亲又是远亲，则会显示两种关系，并将较近的关系排在前面。

血缘关系计算现在也快得多，并且会进一步向前搜索，因此能够找到以前遗漏的远亲关系。
对于祖先沿多条后代支系出现的家谱树，这一改进尤其有帮助：即使是计算近亲关系，这类家谱树也可能导致计算速度非常缓慢。
[DNA 匹配](../../../../../user-guide/dna-matches/)的关系图也进行了类似改进，解决了关系图即使在兄弟姐妹或表亲之间也可能超时的问题。

## AI 助手提供帮助

如果您不知道如何在 Gramps Web 中执行某项操作，现在可以直接询问 [AI 助手](../../../../../user-guide/chat/#questions-about-gramps-web)。
对于“如何合并两个人？”或“如何将某个人设为私密？”等问题，它会查找文档，并链接到所使用的操作说明。
它还会考虑您安装的版本和用户角色，包括某项功能是否需要由服务器管理员启用。

## 编辑和探索

- **创建记录时上传媒体。** 如果您需要的文档或照片尚未位于家谱树中，现在可以从新建人物、家庭、事件、地点、来源、来源引用或任务页面[直接上传](../../../../../user-guide/media/)。您不再需要离开当前页面先上传文件。
- **无需离开记录即可编辑备注。** 在编辑模式下，备注选项卡中每条备注旁的铅笔图标都会打开其文本以供编辑。如果该备注还附加到其他记录，对话框会告知您更改也会显示在那里。
- **使用撰写博客文章时相同的表单编辑文章。** 以前，编辑文章意味着操作其底层来源和备注。现在，您可以[直接在文章本身](../../../../../user-guide/blog/)编辑其文本、图像和详细信息。文章现在也有自己的日期，因此更正旧故事不会将其移到博客顶部。
- **将地图筛选为某个人的祖先。** [地图](../../../../../user-guide/map/#following-a-person-across-the-map)不再只能显示整个家谱树中的事件，还可以显示某个人及其祖先。将此功能与日期和事件类型筛选器结合使用，可以专注于您正在研究的地点和时期。
- **在备注中使用嵌套列表。** 按 Enter 继续列表；按 Tab 和 Shift+Tab 可缩进和减少项目缩进。
- **宽屏上可以显示更多仪表板内容**，最多可使用三列，并以更均衡的方式排列卡片。
- **初步支持从右到左的布局**，改善了希伯来语和阿拉伯语界面，包括标点符号的位置。
- [外部搜索](../../../../../user-guide/external-search/)现在包含 Human Lineage 和 Genealogie Online，地点列表中的地点类型已翻译，长文本也不再使列表行变得不必要地高。

## 面向开发者的插件系统预览

此版本包含 Gramps Web 插件系统的实验性预览。
插件可以添加页面和仪表板卡片，而无需修改 Gramps Web 本身。
插件支持默认处于禁用状态，插件 API 仍在逐步成形。

如果您想构建插件，请从 [SDK 文档](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk)和[入门模板](https://github.com/DavidMStraub/gramps-web-plugin-template)开始。
[数据录入插件](https://github.com/DavidMStraub/gramps-web-plugin-data-entry)可以通过一个表单录入整个家庭，提供了一个完整示例。
我们欢迎开发者尝试构建自己的插件，并在 API 仍处于发展阶段时分享反馈。

## 管理员须知

**使用标准 Docker 设置时，不需要额外的升级步骤。**

Gramps Web 26.12.0 的发布镜像包含 Gramps Web API 3.27，这是更快速的关系计算、欢迎电子邮件和账户与人物关联功能所必需的。
如果您分别运行应用和 API，请同时升级二者。
前端现在至少需要 Gramps Web API 3.24。
不使用 Docker 自动迁移功能的安装还需要运行 `python3 -m gramps_webapi --config <config> user migrate`。

欢迎电子邮件要求[配置发信电子邮件](../../../../../install_setup/configuration/)。
密码链接默认有效期为七天；`WELCOME_LINK_EXPIRY_DAYS` 可更改该期限。

为了回答有关 Gramps Web 的问题，AI 助手会读取 www.grampsweb.org 上的文档。
如果您的服务器无法或不应获取这些文档，请将 `LLM_DOCS_URL` 设置为空字符串。
如果问题达到配置的[请求数或令牌数限制](../../../../../install_setup/chat/#limits-per-question)，助手现在会利用已经找到的信息进行最后一次回答尝试，而不是直接停止。

## 致谢

非常感谢所有为此版本贡献代码的人，其中包括**五位首次贡献者**：
[@arjanz](https://github.com/arjanz)（首次贡献），
[@Dheirav](https://github.com/Dheirav)（首次贡献），
[@indykoning](https://github.com/indykoning)，
[@maslianok](https://github.com/maslianok)（首次贡献），
[@nataliapc](https://github.com/nataliapc)（首次贡献），
[@Nazivon](https://github.com/Nazivon)，
[@petermgrund](https://github.com/petermgrund)，
[@scotCW](https://github.com/scotCW) 以及
[@x4sq](https://github.com/x4sq)（首次贡献），
也感谢 [Weblate](https://hosted.weblate.org/projects/gramps-project/) 上的所有翻译者，是他们让 Gramps Web 能够以如此多的语言提供服务。

## 所有更改

完整的更改列表以及每个拉取请求的链接，都位于 GitHub 的发行说明中：

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)


Translated document in Simplified Chinese:
