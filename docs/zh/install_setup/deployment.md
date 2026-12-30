---
title: 使用 Docker 部署 Gramps Web
description: 使用 Docker Compose 在您自己的服务器上自行托管 Gramps Web 的分步指南。
---

在您自己的服务器（或虚拟服务器）上托管 Gramps Web，最方便的方式是使用 Docker Compose。

我们假设您的系统中已经安装了 Docker 和 Docker Compose。您可以使用 Windows、Mac OS 或 Linux 作为主机系统。支持的架构不仅包括 x86-64（桌面系统），还包括 Raspberry Pi 等 ARM 系统，这些系统可以充当成本低廉但功能足够强大的 Web 服务器。

:::note
您无需在服务器上安装 Gramps，因为它已包含在 Docker 镜像中。
:::

## 第 1 步：Docker 配置

在服务器上创建一个名为 `docker-compose.yml` 的新文件，并插入以下内容：[docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml)。



这将生成六个命名卷，以确保所有相关数据在容器重启时都能保留。

:::note
如果您修改此文件或使用其他容器平台，请保留全部三个服务：Web 服务器、Celery worker 和 Redis（或 Valkey）。
worker 会运行导入、搜索索引和报告等长时间任务，并且需要与 Web 服务器相同的配置和卷。
在生产环境中不支持仅运行 Web 服务器容器；如果设置了 `CELERY_CONFIG` 但没有运行中的 worker，任务将会卡在队列中。
:::

将 `GRAMPSWEB_BASE_URL` 设置为访问 Gramps Web 时使用的地址，例如 `https://gramps.mydomain.com`。该地址用于构建电子邮件中的链接，例如密码重置链接。要发送电子邮件，还需要添加[配置](../configuration/)中所述的电子邮件设置。

:::caution
上述配置将使 API 在主机的 80 端口上可用，**但没有 SSL/TLS 保护**。您可以将其用于本地测试，但不要直接将其暴露到互联网，这完全不安全！
:::

## 第 2 步：使用 SSL/TLS 保护访问

**必须**通过 HTTPS 向公共互联网提供 Web API。有几种方式，例如：

- 使用自动包含 SSL/TLS 的 Docker 托管服务
- 使用带有 Let's Encrypt 证书的 Nginx 反向代理

请参阅[使用 Let's Encrypt 的 Docker](../lets_encrypt/)，了解如何设置前一种方式。

如果您计划仅在本地网络中使用 Gramps Web，可以跳过此步骤。

## 第 3 步：启动服务器

运行

```
docker compose up -d
```

首次运行时，应用将显示首次运行向导，您可以通过该向导

- 为所有者（管理员）用户创建帐户
- 以 Gramps XML（`.gramps`）格式导入家谱

## 第 4 步：上传媒体文件

上传媒体文件有多种方式。

- 如果使用存储在与 Gramps Web 同一台服务器上的文件，您可以将目录挂载到 Docker 容器中，而不是使用命名卷，即使用 `/home/server_user/gramps_media/:/app/media` 代替 `gramps_media:/app/media`，然后将媒体文件上传到该目录。
- 如果使用[托管在 S3 上的媒体文件](../s3/)，您可以使用 S3 Media Uploader Addon
- 可以说，最方便的方式是使用 [Gramps Web Sync](../../administration/sync/)。
