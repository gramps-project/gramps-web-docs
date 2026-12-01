---
title: Gramps Web 安装 / 设置
description: '选择获取 Gramps Web 的方式：在您自己的硬件或云端自行托管，或注册托管实例。'
---

本节介绍 Gramps Web 的安装和设置，以及开始使用的其他选项。

## 开始使用 Gramps Web

Gramps Web 是运行在服务器上的 Web 应用，您可以通过 Web 浏览器访问它。它旨在通过互联网向经过身份验证的用户提供访问。

如果您想使用 Gramps Web 处理您的家谱研究数据，则必须选择以下选项之一：

1. 在您自己的硬件上自行托管
2. 在云端自行托管
3. 注册托管实例

虽然第一种选项为您提供最大的灵活性和控制权，但在技术上也可能更具挑战性。

:::tip
Gramps Web 的主要原则之一是让用户始终能够控制自己的数据，因此，将数据从一个实例迁移到另一个实例非常简单。选择其中一个选项后，您无需担心受到锁定！
:::

## 在您自己的硬件上自行托管

通过 Docker Compose 自行托管 Gramps Web 是最方便的方式。我们还提供适用于 ARM 架构的 Docker 镜像，因此您可以在地下室中的 Raspberry Pi 上运行 Gramps Web。

请参阅[使用 Docker 部署](../deployment/)以获取设置说明。


## 在云端自行托管

安装 Gramps Web 可能比其他简单的 Web 应用更具挑战性，并且与普通的“共享主机”提供商不兼容。您可以注册虚拟服务器，然后[手动](../deployment/)安装 Gramps Web。

更简单的选项是使用预安装的云镜像。其中一个示例是我们的 [DigitalOcean 一键式应用](../digital_ocean/)。

## 注册托管实例

托管的 Gramps Web 是开始使用 Gramps Web 最简单的方式，因为您无需进行安装或配置。

以下是 Gramps Web 专用托管提供商列表（Gramps 开源社区不对其服务承担责任）：

- Grampshub ([www.grampshub.com](https://www.grampshub.com))，由 Gramps Web 的主要贡献者之一提供

如果您为 Gramps Web 使用托管选项，则可以跳过本节的其余内容，直接转到[管理](../../administration/admin/)部分。


简体中文翻译文档：
