---
title: TrueNAS 设置
description: 如何在 TrueNAS Community Edition 25.04 或更高版本上将 Gramps Web 安装为 Docker Compose 应用。
---

本指南介绍如何在 TrueNAS Community Edition 25.04 上设置 Gramps Web。

:::caution
本指南适用于 TrueNAS Community Edition 25.04 或更高版本，该版本引入了新的基于 Docker Compose 的应用系统。不适用于早期版本的 TrueNAS。
:::

## 前提条件

- TrueNAS Community Edition 25.04 或更高版本
- 基本熟悉 TrueNAS Web 界面
- 用于存储 Gramps Web 数据的数据集

## 概述

TrueNAS Community Edition 25.04 引入了新的基于 Docker Compose 的应用系统，取代了之前基于 Helm chart 的方式。本指南将指导您使用 Docker Compose 为 Gramps Web 创建自定义应用。

## 第 1 步：准备存储

1. 在 TrueNAS Web 界面中导航至 **Datasets**
2. 为 Gramps Web 创建一个新数据集（例如 `grampsweb`）。记下该数据集的完整路径，例如 `/mnt/storage/grampsweb`，稍后会用到。

为各个组件创建子目录：
- `users` - 用户数据库
- `database` - Gramps 数据库文件
- `media` - 媒体文件



## 第 2 步：创建 Docker Compose 应用

1. 在 TrueNAS Web 界面中导航至 **Apps**
2. 点击 **Discover Apps**
3. 搜索“Gramps Web”并点击它
4. 点击“Install”

随后您将进入应用配置页面。

## 第 3 步：配置应用

### Gramps Web 配置

- **Timezone：** 设置为您所在的时区（例如 `Europe/Berlin`）
- **Redis password：** 设置 Redis 的密码。此密码仅供应用内部使用。
- **Disable telemetry：** 请保持此复选框未选中 – 详情请参阅[此处](../telemetry/)。
- **Secret key：** 务必将其设置为强且唯一的值。生成随机密钥的说明请参阅[服务器配置](../configuration/#existing-configuration-settings)。
- **Additional Environment Variables：** 您需要将所有其他[配置选项](../configuration/)设置为以 `GRAMPSWEB_` 为前缀的环境变量。请仔细查看[配置文档](../configuration/) – 例如，在环境变量中，布尔值必须设置为 `true` 或 `false`（全部小写），这是一个常见易错点。

请**至少**将 `GRAMPSWEB_BASE_URL` 设置为您的 Gramps Web 实例可访问的 URL – 这是正常运行所必需的。

您也可以在此阶段设置电子邮件配置，例如密码重置功能就需要此配置。相关环境变量如下：

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

稍后可以在 TrueNAS Apps 界面中点击“Edit”来更改所有配置设置。


### 存储配置

- **Users Storage**：选择之前创建的 `users` 目录的路径。
- **Index Storage**：可以保留默认设置“ixVolume (Dataset created automatically by the system)”
- **Thumbnail Cache Storage**：可以保留默认设置“ixVolume (Dataset created automatically by the system)”
- **Cache Storage**：可以保留默认设置“ixVolume (Dataset created automatically by the system)”
- **Media Storage**：选择之前创建的 `media` 目录的路径。
- **Gramps Database Storage**：选择之前创建的 `database` 目录的路径。

### 资源配置

我们建议您至少分配 2 个 CPU 和 4096 MB 内存，以确保应用顺畅运行。


## 第 4 步：访问 Gramps Web

应用部署完成后，您可以在 TrueNAS Apps 界面中点击“Web UI”按钮来访问 Gramps Web。您应会看到“Welcome to Gramps Web”引导向导。

如果您希望允许用户访问您的 Gramps Web 界面，**请勿**将应用直接暴露到互联网，而应继续下一步。


## 第 5 步：设置反向代理

为了安全地向用户公开您的 Gramps Web 实例，建议设置反向代理。这样您可以管理 SSL/TLS 证书并控制访问权限。

最简单的方式是使用官方的 TrueNAS Nginx Proxy Manager 应用。在 TrueNAS Apps 界面中搜索该应用并安装。您可以保留所有默认设置，但我们建议您额外设置一个环境变量：将 `DISABLE_IPV6` 的值设为 `true`，以避免潜在的 IPv6 相关问题。

部署完成后，打开 Nginx Proxy Manager Web 界面，并使用以下设置创建新的代理主机：

- Scheme：`http`
- Forward Hostname / IP：您的 TrueNAS 服务器的主机名（例如 `truenas`）
- Forward Port：分配给 Gramps Web 应用的端口（请在 TrueNAS Apps 界面中查看确切端口）
- 在“SSL”选项卡中，选中“Force SSL”
- 在“SSL Certificates”下，选择“Add SSL Certificate” > “Let's Encrypt”以为您的域创建新的 Let's Encrypt 证书。

有关配置路由器和获取 SSL 证书的更多详细信息，请参阅 [Nginx Proxy Manager 文档](https://nginxproxymanager.com/guide/)。


翻译后的简体中文文档：
