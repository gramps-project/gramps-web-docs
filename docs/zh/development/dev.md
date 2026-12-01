---
title: 'Gramps Web 开发：概述'
description: Gramps Web 两个组件的概述——Python 后端 Gramps Web API 和 JavaScript 前端，以及它们的版本管理方式。
---

Gramps Web 是一个由两个分别开发的组件组成的 Web 应用程序：

- **Gramps Web API** 是一个使用 Python 编写并基于 Flask 的 RESTful API。源代码托管在 [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/)。它直接利用 Gramps Python 库管理数据库访问和家谱功能。它作为 Gramps Web 的后端。有关开发文档，请参阅[后端](../backend/)。
- **Gramps Web 前端** 是一个作为 Gramps Web 前端的 JavaScript Web 应用程序。源代码托管在 [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/)。有关开发文档，请参阅[前端](../frontend/)。

关于版本管理的说明：Gramps Web API 和 Gramps Web 前端分别进行版本管理。目前，“Gramps Web”&ndash;这个组合应用程序&ndash;没有单独的版本号。两个项目都遵循 [SemVer](https://semver.org/)。

如果您不是 Python 或 JavaScript 开发者，但仍希望为 Gramps Web 做出贡献，请查看[贡献](../../contribute/contribute/)。
