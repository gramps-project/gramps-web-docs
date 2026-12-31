---
title: 'Gramps Web 26.12.2：人人都能使用插件，回顾 2026'
date: 2026-12-31
author: David Straub
description: Gramps Web 26.12.2 默认启用插件，并新增日期格式选择功能。我们还将回顾 2026 年，并展望 Gramps 6.1。
---

今年的最后一个版本（我保证！）为所有人启用了**插件**，并允许您选择**日期的显示方式**。
现在也是回顾 2026 年的好时机。

## 回顾 2026 年

Gramps Web 社区在 2026 年大幅发展。
**共有 58 人贡献了代码**，人数是前一年的三倍；**约 70 人参与了翻译工作**，涵盖 35 种以上的语言和地区变体。
**超过 900 个拉取请求**被合并到应用及其服务器中，而 2025 年略低于 200 个。

这次增长主要有两个原因。
一方面，越来越多的人使用 Gramps Web，其中一些人开始改进它。
另一方面是 **AI**。
编程助手改变了我们许多人开发 Gramps Web 的方式，也让入门变得容易得多，即使是从未接触过代码的人也能轻松开始。

我们今年共同打造的成果遍布整个应用。
现在您可以对家谱[撤销更改](../../../../../user-guide/revisions/#undoing-a-revision)，[家谱图表](../../../../../user-guide/tree/)和[地图](../../../../../user-guide/map/)在许多方面得到了改进，[Gramps Web Sync](../../../../../administration/sync/)拥有了新界面，而空闲服务器所需的内存约为过去的三分之一。
应用中的 [AI 助手](../../../../../user-guide/chat/)也学到了很多：现在它可以为您的家谱提出更改建议、读取扫描件和屏幕截图，并解释如何使用 Gramps Web。

而就在今天——除夕——Gramps Web 在 **GitHub 上达到了 2,000 个 Star**。
这是属于我们所有人的里程碑：属于编写代码、翻译、报告错误、在论坛中回答问题或向他人介绍 Gramps Web 的每一位成员。
我们可以为共同取得的成就感到自豪！

## 插件

插件可以在**不改变 Gramps Web 本身**的情况下，为 Gramps Web **添加功能**。
它们在 26.12.0 中作为面向开发者的预览功能首次推出。
从本版本开始，**家谱所有者可以安装插件**，无需服务器管理员事先启用它们。
如果您不安装任何插件，则不会有任何变化。

### 为什么需要插件？

随着社区不断壮大，产生的想法也越来越多，单个应用无法容纳所有想法。
其中许多想法对部分用户很有用，但 Gramps Web 本身的每一项功能也都必须由所有其他用户共同维护、翻译和理解。

插件为这些想法提供了空间。
插件开发者决定插件的功能和新版本的发布时间，并自行负责维护。
而您可以进行选择：拥有另一种图表类型或不同数据输入方式的插件，只会为需要它的人提供。

### 使用插件

插件可以添加新的**页面**、**仪表板卡片**、**家谱图表**，或添加到人物、地点及其他对象页面上的**分区**。
[插件列表](../../../../../plugins/)展示了目前已有的插件，我们预计列表将在未来几个月持续增长。

家谱所有者可以在**设置 > 插件**下安装插件，然后每位用户可以自行决定是否加载这些插件。
插件可以读取和更改您能够读取和更改的任何内容，因此请在安装前[阅读此说明](../../../../../administration/plugins/#before-you-install-a-plugin)。

### 面向开发者

图表和对象页面上的分区是本版本新增的功能。
插件现在还可以存储设置、显示家谱中的图像，并允许用户在与应用其余部分相同的对话框中选择人物或其他对象。
要编写您自己的插件，请从[开发者指南](../../../../../development/plugins/)开始。
插件接口仍可能发生变化，因此您可能需要调整插件，以适配 Gramps Web 的新版本。

### 后续计划

我们将根据插件开发者的需求，扩展插件的功能。
我们还会定期评估某个插件是否应成为 Gramps Web 本身的一部分。
最重要的是，我们期待您的想法！
如果您有想法，或正在开发插件，请在[论坛](https://gramps.discourse.group/c/gramps-web/28)中分享。

## 新功能和改进

### 事件较多的地点使用更大的标记

![美国东部和中部的地图，其中有大小不一的标记，最大的标记位于芝加哥西南部](/blog/gramps-web-26-12-2/map-markers.png)

在地图上，[标记](../../../../../user-guide/map/#place-markers)的大小现在表示该地点发生过的事件数量，因此对您的家族最重要的地点会更加醒目。
与热力图一样，只有符合筛选条件和时间滑块范围的事件才会计入统计。
此功能由 [@ehochwald](https://github.com/ehochwald)贡献。

### 其他更改

- **日期格式。** 现在您可以选择[日期的显示方式](../../../../../user-guide/settings/#date-format)，例如显示月份名称，或按照您所在国家/地区常用的顺序显示。由 [@Nazivon](https://github.com/Nazivon)贡献。
- **退出登录后页面链接仍然有效。** 如果亲属向您发送人物或照片的链接，您登录后现在会直接进入该页面，而不是主页。由 [@kjiwa](https://github.com/kjiwa)贡献。
- **关联的引文和注释。** 人物之间的关联现在可以拥有自己的引文和注释，来源与存放处之间的链接也可以拥有自己的注释。**引文**和**注释**选项卡现在还会列出附加到姓名、属性及记录其他部分的引文和注释。如果您删除了此类部分，系统会显示将随之删除的内容。由 [@petermgrund](https://github.com/petermgrund)贡献。
- **邀请亲属。** 当您为某人[创建帐户](../../../../../administration/users/#invite-users)时，可以直接选择其在家谱中的身份。该人物随后会从首次登录起成为其主页人物。
- **列表中显示完整地点名称。** 人物、家庭和事件列表现在会显示完整的地点名称，因此您可以区分名称相同的地点。由 [@Goldloli](https://github.com/Goldloli)贡献。
- **搜索结果更快**，尤其是在搜索拥有许多事件和亲属的人物时。
- 在人物页面上**移除父母或子女**现在也会更新家庭。此前，家庭仍会保留其一侧的关联。由 [@akysil](https://github.com/akysil)贡献。

## 展望未来：Gramps 6.1

[Gramps 6.1](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1)的第一个候选发布版本已经推出，Gramps Web 的下一个版本之一将基于该版本。
升级到该版本将**需要进行数据库迁移**。我们会提前分享详细信息。

## 管理员须知

**我们建议进行升级**，因为服务器组件 Gramps Web API 自 3.27.3 版本以来包含一项安全修复。
使用标准 Docker 设置时，无需额外的升级步骤。
如果您分别运行应用和 API，请同时升级两者。

**插件现在默认启用**，但在家谱所有者安装插件之前，不会安装任何插件。
要为整个服务器关闭插件，请将 [`pluginsEnabled`](../../../../../install_setup/frontend-config/#plugins)设置为 `false`。
如果您的 Web 服务器发送内容安全策略，则必须允许插件，具体说明见上述链接。

## 致谢

衷心感谢所有为本版本贡献代码的人：
[@akysil](https://github.com/akysil)（首次贡献），
[@andrew-blake](https://github.com/andrew-blake)（首次贡献），
[@ehochwald](https://github.com/ehochwald)（首次贡献），
[@Goldloli](https://github.com/Goldloli)（首次贡献），
[@graydeon](https://github.com/graydeon)，
[@Kelpy2004](https://github.com/Kelpy2004)（首次贡献），
[@kjiwa](https://github.com/kjiwa)，
[@MichaelErmer](https://github.com/MichaelErmer)（首次贡献），
[@Nazivon](https://github.com/Nazivon)以及
[@petermgrund](https://github.com/petermgrund)，
也感谢在 [Weblate](https://hosted.weblate.org/projects/gramps-project/) 上参与翻译的所有译者。

新年快乐！

## 所有更改

完整的更改列表以及每个拉取请求的链接，请参阅 [GitHub 上的发布说明](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2)。
