---
title: 更新 Gramps Web
description: 如何将基于 Docker Compose 的 Gramps Web 安装更新到最新版本。
---

如果您使用的是基于 Docker Compose 的安装方式之一，将 Gramps Web 更新到最新版本非常简单。在 `docker-compose.yml` 所在的文件夹中，运行以下命令

```bash
docker compose pull
docker compose up -d
```

对于 [Gramps Web API](https://github.com/gramps-project/gramps-web-api) 的小版本升级，只需执行这些操作即可。不过，请务必查看 [Gramps Web API 的发行说明](https://github.com/gramps-project/gramps-web-api/releases)，因为其中可能包含需要额外注意或更改配置的破坏性变更。

请注意，默认的 `grampsweb:latest` Docker 镜像始终将最新版本的 API 与最新版本的前端组合在一起。如果您希望分别升级这两个组件（这是可行的），则需要采用比此处描述的方式更复杂的设置。
