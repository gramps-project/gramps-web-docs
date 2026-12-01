---
title: 获取帮助
description: 在哪里询问有关 Gramps Web 的问题，如何从 AI 助手获得更好的回答，如何报告问题以及如何建议新功能。
---

如果您在使用 Gramps Web 时遇到问题或需要帮助，请从以下选项中选择一项。

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">论坛</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">后端问题</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">前端问题</a>

请参阅下文，了解您应首先前往何处。

## 提出问题

官方 Gramps Discourse 论坛设有[Gramps Web 专属类别](https://gramps.discourse.group/c/gramps-web/)。您可以使用该类别询问有关 Gramps Web 的任何问题，例如：

- Gramps Web 的使用问题
- Gramps Web 的配置问题
- Gramps Web 部署故障排查
- 关于改进 Gramps Web 的想法
- ...

## 询问 AI 助手

ChatGPT 或 Claude 等通用 AI 助手通常对 Gramps Web 知之甚少。
为了获得更好的回答，请将链接 [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) 与您的问题一起提供给助手：该文件列出了本文档中的所有页面，因此助手可以阅读所需的页面。
回答仍可能有误，因此请对照文档进行核实。

## 报告问题

如果您遇到的问题看起来像是 Gramps Web 中的错误，请通过 GitHub 报告。

Gramps Web 使用的代码分别存储在两个 GitHub 代码库中，一个用于用户界面（“前端”），另一个用于服务器代码（“后端”）：

- [前端问题](https://github.com/gramps-project/gramps-web/issues)
- [后端问题](https://github.com/gramps-project/gramps-web-api/issues)


如果您不确定应在哪里提交问题，请不要担心，选择其中任意一个即可——如有必要，维护人员可以转移该问题。

无论在哪个代码库中提交，请始终在报告中包含以下信息：

- 有关您环境的信息（例如，删除敏感值后的 docker-compose 文件，或者说明您使用的是托管版本（如 Grampshub）还是预配置镜像（如 DigitalOcean））
- 版本信息。要获取版本信息，请转到 Gramps Web 设置页面中的“系统信息”选项卡，然后复制框中的值，内容应类似于以下内容：

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## 建议改进

对于有关未来改进的一般想法和讨论，欢迎您在[论坛](https://gramps.discourse.group/c/gramps-web/)中发起讨论。您也可以查看问题页面（参见上面的链接），了解某项功能是否已经计划开发或正在开发中。

对于范围有限的具体改进，欢迎您直接在相应的前端或后端 Github 代码库中提交功能请求问题。
