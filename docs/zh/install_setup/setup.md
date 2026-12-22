---
title: Gramps Web 安装 / 设置
description: '如何选择获取 Gramps Web 的方式：注册托管实例，或在您自己的硬件或云端自行托管。'
---

本节介绍 Gramps Web 的安装和设置，以及开始使用的其他选项。

## 开始使用 Gramps Web

Gramps Web 是一个运行在服务器上的 Web 应用，您可以通过 Web 浏览器访问它。它旨在通过互联网向经过身份验证的用户提供访问。

如果您想使用 Gramps Web 处理您的家谱研究数据，您必须选择以下选项之一：

| 选项 | 技术设置 | 适用对象 |
|--------|-----------------|--------------|
| [注册托管实例](#sign-up-for-a-hosted-instance) | 无 | 想要立即开始使用且不想运行服务器的任何人 |
| [在云端自行托管](#self-host-in-the-cloud) | 一些 | 想要拥有自己的服务器，但不想拥有自己的硬件的用户 |
| [在您自己的硬件上自行托管](#self-host-on-your-own-hardware) | 较多 | 熟悉 Docker 且希望获得最大灵活性和控制权的用户 |

所有选项运行的都是相同的开源软件——没有付费版本。

:::tip
Gramps Web 的主要原则之一是让用户随时掌控自己的数据，因此在不同实例之间迁移数据非常简单。您选择其中一个选项后，无需担心被锁定在该选项中！
:::

## 注册托管实例

托管版 Gramps Web 是开始使用 Gramps Web 最简单的方式，因为不需要安装或配置。
服务提供商负责运行服务器、安装更新和创建备份；您只需要一个 Web 浏览器。

托管版 Gramps Web 实例由 [Grampshub](https://www.grampshub.com) 提供，这是一项由 Gramps Web 首席开发者 David Straub 运营的付费托管服务。
Grampshub 为项目的部分基础设施提供资金并参与项目开发；请参阅 [Grampshub 如何支持 Gramps Web](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html)。
Gramps 开源社区不对其服务承担责任。

如果您为 Gramps Web 使用托管选项，可以跳过本节的其余内容，直接转到[管理](../../administration/admin/)部分。

## 在云端自行托管

在您自己的云服务器上运行 Gramps Web 的最简单方式是使用预安装的云镜像，例如我们的 [DigitalOcean 一键应用](../digital_ocean/)。
它会为您设置服务器，但您需要负责更新和备份。

或者，您可以租用任意虚拟服务器，并按照[使用 Docker 部署](../deployment/)中的说明使用 Docker Compose 安装 Gramps Web。

:::note
Gramps Web 运行在独立的服务器上，与面向网站的普通“共享主机”服务不兼容。
:::

## 在您自己的硬件上自行托管

Gramps Web 可以运行在任何能够运行 Docker 的计算机上，包括您地下室中的 Raspberry Pi，因为我们也为 ARM 架构提供 Docker 镜像。
您需要使用 Docker Compose 安装它，并自行负责更新、备份以及使其能够从互联网访问。

有关设置说明，请参阅[使用 Docker 部署](../deployment/)。
