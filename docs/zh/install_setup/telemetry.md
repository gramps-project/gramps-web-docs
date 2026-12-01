---
title: 遥测
description: Gramps Web 服务器发送哪些匿名遥测数据、发送原因以及如何关闭遥测。
---

从 Gramps Web API 3.2.0 版本开始，Gramps Web 默认每 24 小时向由 Gramps Web 团队控制的分析端点发送完全匿名的遥测数据。本页面介绍所收集的遥测数据、数据的使用方式，以及如何在需要时将其禁用。

## 收集哪些数据？

遥测数据是以下形式的小型 JSON 有效负载：

```json
{
  "server_uuid": "c04325bfa7ae4578bcf134ec8fc046a7",
  "tree_uuid": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
  "timestamp": 1701234567,
}
```

正如您可以自行在[源代码中](https://github.com/gramps-project/gramps-web-api/blob/master/gramps_webapi/api/telemetry.py#L83-L87)查看的那样，服务器和家谱树标识符分别对服务器和家谱树唯一，但不包含任何个人身份信息。`timestamp` 是当前时间的 Unix 时间戳

## 为什么收集这些数据？

每天发送一次唯一标识符，可以让 Gramps Web 团队跟踪运行 Gramps Web 的唯一服务器数量，以及正在使用的唯一家谱树数量。

了解这一点对于评估 Gramps Web 所使用的外部服务（例如地图图块）所受到的影响非常重要。

## 如何收集这些数据？

当向您的 Gramps Web API 服务器发出请求时，服务器会检查过去 24 小时内是否已发送遥测数据（通过检查本地缓存中的一个键）。如果没有，则会将上述有效负载发送到记录这些数据的端点。

该日志记录端点托管在 Google Cloud Run 上，并直接从一个[开源代码库](https://github.com/DavidMStraub/cloud-run-telemetry)部署，因此您可以检查数据的处理方式。

## 数据将如何处理？

首先，Gramps Web 团队不会使用除匿名有效负载之外的任何可能被收集的数据（例如服务器的 IP 地址）。

收集的匿名 ID 和时间戳将被汇总，以生成如下图表：

- Gramps Web 活跃安装数量随时间的变化
- Gramps Web 活跃家谱树数量随时间的变化

这些图表将发布在 Gramps Web 文档网站上。

## 如何禁用遥测？

由于统计数据对 Gramps Web 团队很有用，并且我们已确保不会发送任何个人身份数据，**如果您不禁用遥测，我们将不胜感激！**

不过，Gramps Web 让用户拥有完全的控制权，因此如果您愿意，当然可以选择禁用此功能。

为此，只需将 `DISABLE_TELEMETRY` 配置选项设置为 `True`（例如，将 `GRAMPSWEB_DISABLE_TELEMETRY` 环境变量设置为 `true` &ndash; 有关详细信息，请参阅[配置文档](../configuration/)）。
