---
title: 托管多个家谱的设置
description: 如何在一台 Gramps Web 服务器上托管多个相互独立的家谱，以及如何向这些家谱添加树和用户。
---

默认情况下，Gramps Web 只允许访问一个家谱数据库（“树”），该数据库在配置文件中指定。

但是，从 Gramps Web API 后端 0.7.0 版本开始，也可以通过单个安装提供多个树。不过，每个用户目前只能关联到一个树，因此此设置不适合在用户之间共享树，而适合托管多个相互隔离的 Gramps Web 实例。

## 启用多树支持

要启用多树支持，必须将 `TREE` 配置选项设置为单个星号 `*`，例如在配置文件中：

```python
TREE = "*"
```

这样，服务器的 Gramps 数据库目录中的所有树都将可访问（前提是用户具有足够的权限）。树的 ID 就是其子目录的名称。您可以使用以下命令列出现有树（名称和 ID）：

```bash
python -m gramps_webapi --config /app/config/config.cfg tree list
```

此外，您应将 `MEDIA_PREFIX_TREE` 配置选项设置为 `True`，以确保媒体文件存储在不同的子文件夹中。否则，用户可能会访问属于其无权访问的树的媒体文件！

## 将用户帐户添加到特定树

要将用户添加到特定树，只需在添加用户命令中加入 `--tree TREEID` 命令行选项即可。您也可以向 `/users/` 端点发送 POST 请求，并在 JSON 负载中设置 `tree` 属性。

用户名必须在*所有*树中保持唯一。电子邮件地址不必唯一（自 Gramps Web API 3.22 起），因此同一个人可以使用一个电子邮件地址在多个树中拥有帐户。

## 创建新树

要创建新树，建议向 `/trees/` 端点发送 POST 请求，而不是使用 Gramps CLI。这样会使用 UUIDv4 作为树 ID，从而提高安全性，因为无法通过猜测获得名称。新创建的树使用 `NEW_DB_BACKEND` 配置选项中设置的数据库后端：SQLite（默认）或 SharedPostgreSQL。详情请参阅[使用 PostgreSQL 数据库](../postgres/)。


## 授权

要进行授权（获取令牌），只需要用户名和密码，就像单树模式一样，因为每个用户的树 ID 都是已知的，因此无需提供该 ID。


## 迁移现有媒体文件

如果您希望将现有的 Gramps Web 实例迁移到多树支持，并且使用的是本地媒体文件，只需将这些文件移动到原始位置下的一个子文件夹中，并将树 ID 作为该子文件夹的名称即可。

如果您使用的是托管在 S3 上的媒体文件，可以使用 `gramps-web-api` 仓库 `scripts` 目录中提供的脚本：

```bash
python scripts/s3_rename.py BUCKET_NAME TREE_ID
```

这要求相关访问密钥已经设置为环境变量。


## 迁移现有用户数据库

如果您希望启用多树支持并继续使用现有用户，则需要将这些用户分配到特定的树。您可以使用为此提供的以下命令：

```bash
python -m gramps_webapi --config /app/config/config.cfg user fill-tree TREE_ID
```


## 自定义前端

登录页面中提供的注册页面在多树设置下无法正常工作，因为注册时需要指定一个树。因此，建议在[前端配置](../frontend-config/)中将 `hideRegisterLink` 设置为 `true`。
