---
title: 获取帮助
description: 了解在哪里询问有关 Gramps Web 的问题、如何报告问题以及如何建议新功能。
---

如果您在使用 Gramps Web 时遇到问题或需要帮助，请从以下选项中选择一个。

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">论坛</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">后端问题</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">前端问题</a>

请参阅以下指南，了解您应首先前往何处。

## 提出问题

官方 Gramps Discourse 论坛为 Gramps Web 设有[单独的分类](https://gramps.discourse.group/c/gramps-web/)。如果您对 Gramps Web 有任何疑问，例如：

- 关于 Gramps Web 使用的问题
- 关于 Gramps Web 配置的问题
- Gramps Web 部署故障排查
- 关于改进 Gramps Web 的想法
- ...

## 报告问题

如果您遇到的问题看起来像是 Gramps Web 中的错误，请通过 GitHub 报告。

Gramps Web 使用的代码分布在两个独立的 GitHub 存储库中，一个用于用户界面（&ldquo;前端&rdquo;），另一个用于服务器代码（&ldquo;后端&rdquo;）：

- [前端问题](https://github.com/gramps-project/gramps-web/issues)
- [后端问题](https://github.com/gramps-project/gramps-web-api/issues)


如果您不确定应在哪里提交问题，请不要担心，任选其中一个即可 &ndash; 如有必要，维护人员可以转移该问题。

无论在哪个存储库中提交，请始终在报告中包含以下信息：

- 关于您环境配置的详细信息（例如，已删去敏感值的 docker-compose 文件，或者说明您使用的是托管版本（如 Grampshub）还是预配置镜像（如 DigitalOcean））
- 版本信息。要获取这些信息，请前往 Gramps Web 设置页面中的“系统信息”选项卡，然后复制/粘贴框中的值，其格式应类似于以下内容：

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## 建议改进

对于未来改进的一般想法和讨论，您可以随时在[论坛](https://gramps.discourse.group/c/gramps-web/)中发起讨论。您也可以查看问题页面（参见上面的链接），确认某项功能是否已经计划开发或正在开发中。

对于范围有限的具体改进，您可以直接在相应的前端或后端 Github 存储库中提交功能请求问题。
