---
title: 手动查询
description: 如何使用 HTTPie 和 jq 通过命令行向 Gramps Web API 发送手动的经过身份验证的查询。
---

对于后端和前端开发，向 Gramps Web API 发送手动查询可能很有用。借助 HTTPie 和 jq，您可以方便地执行此操作，并包含 JWT 身份验证。

## 安装

HTTPie 可使用 `pip` 安装：

```bash
python3 -m pip install httpie
```

您需要使用 3.0.0 或更高版本的 HTTPie。

您可以在 Ubuntu 中通过以下命令安装 jq：

```bash
sudo apt install jq
```

## 获取访问令牌

要获取访问令牌，请查询令牌端点。假设您的开发实例正在 `localhost:5555` 上运行，您可以使用以下命令：

```bash
http POST http://localhost:5555/api/token/ username=owner password=owner
```

您将看到输出的 JSON 令牌。

使用 jq，您还可以将访问令牌存储在环境变量中：

```bash
export ACCESS_TOKEN=$(http POST http://localhost:5555/api/token/ \
  username=owner password=owner | jq -r '.access_token')
```

现在，您可以在所有需要身份验证的 API 调用中使用此令牌，例如：

```bash
http -A bearer -a $ACCESS_TOKEN GET http://localhost:5555/api/metadata/
```

请注意，默认情况下，访问令牌将在 15 分钟后过期。
