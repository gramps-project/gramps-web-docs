---
title: 获取帮助
description: 了解在哪里询问有关 Gramps Web 的问题、如何从 AI 助手获得更好的回答、如何报告问题以及如何建议新功能。
---

如果您在使用 Gramps Web 时遇到问题或需要帮助，请选择以下选项之一。

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">论坛</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">后端问题</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">前端问题</a>

请参阅下文，了解您应首先前往哪里。

## 提问

官方 Gramps Discourse 论坛为 Gramps Web 设置了[单独的分类](https://gramps.discourse.group/c/gramps-web/)。如果您对 Gramps Web 有任何疑问，请在此分类中提问，例如：

- 关于 Gramps Web 使用方法的问题
- 关于 Gramps Web 配置的问题
- Gramps Web 部署故障排查
- 关于改进 Gramps Web 的想法
- ...

## 询问 AI 助手

如果您的 Gramps Web 已启用 [AI 助手](../../user-guide/chat/)，您可以直接询问它如何在 Gramps Web 中执行某项操作：它会读取本文档来回答此类问题（Gramps Web API 3.27+）。

ChatGPT 或 Claude 等通用 AI 助手通常对 Gramps Web 了解不多。
为了获得更好的回答，请将链接 [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) 与您的问题一同提供给助手：该链接列出了本文档的所有页面，因此助手可以读取所需的页面。
回答仍可能不正确，因此请对照文档进行检查。

## 报告问题

如果您遇到的问题疑似是 Gramps Web 中的错误，请通过 GitHub 报告。

Gramps Web 使用的代码分别存储在两个独立的 GitHub 仓库中，一个用于用户界面（&ldquo;前端&rdquo;），另一个用于服务器代码（&ldquo;后端&rdquo;）：

- [前端问题](https://github.com/gramps-project/gramps-web/issues)
- [后端问题](https://github.com/gramps-project/gramps-web-api/issues)


如果您不确定应在哪个仓库提交问题，请不要担心，任选其一即可 &ndash; 如有必要，维护人员会转移该问题。

无论在哪个仓库提交，请始终在报告中包含以下信息：

- 有关您设置的详细信息（例如，已删除敏感值的 docker-compose 文件，或者您是否使用托管版本（如 Grampshub）或预配置映像（如 DigitalOcean））
- 版本信息。要获取这些信息，请转到 Gramps Web“设置”页面中的“系统信息”选项卡，然后复制框中的值，内容应类似于以下内容：

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## 建议改进

如果您对未来的改进有一般性的想法，欢迎在[论坛](https://gramps.discourse.group/c/gramps-web/)中发起讨论。您也可以查看问题页面（参见上面的链接），了解某项功能是否已经计划开发或正在开发中。

对于范围有限的具体改进，欢迎直接在相应的前端或后端 Github 仓库中提交功能请求问题。
