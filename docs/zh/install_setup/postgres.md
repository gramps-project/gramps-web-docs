---
title: 使用 PostgreSQL 数据库
description: 如何将 Gramps Web 家谱树、用户数据库和搜索索引存储在 PostgreSQL 中，而不是 SQLite 中。
---

默认情况下，Gramps Web 将每个家谱树存储在其自己的 SQLite 数据库文件中。这不需要额外的服务，备份只需复制文件即可，并且适用于大多数安装场景，包括[托管多个树](../multi-tree/)的场景。

或者，您也可以使用 SharedPostgreSQL 插件将家谱树托管在 PostgreSQL 服务器上，该插件会将所有树保存在单个数据库中。如果您已经运行 PostgreSQL 服务器并希望在那里管理备份和监控，或者预计会有许多用户同时进行编辑，这种方式可能很有意义。无论家谱树存储在哪里，PostgreSQL 还可以托管[用户数据库](#using-a-postgresql-database-for-the-user-database)和[搜索索引](#using-a-postgresql-database-for-the-search-index)。

:::caution[PostgreSQL 插件已弃用]
较旧的 PostgreSQL 插件会在每个数据库中存储一个家谱树，自 Gramps Web API 3.24 起已弃用，并且由于它不兼容托管多个树（该功能将在该版本中成为默认设置），因此在 Gramps Web API 4.0 中将不再受支持。如果您正在使用它，请参阅[将树从 PostgreSQL 插件迁移到 SharedPostgreSQL](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql)。
:::

## 设置 PostgreSQL 服务器

最简单的方式是使用 Docker Compose，在与 Gramps Web 相同的 Docker 主机上的容器中运行 PostgreSQL 服务器。

Gramps 需要在 PostgreSQL 服务器上安装语言环境，以便正确地按不同语言对对象进行排序，而默认的 PostgreSQL 镜像不包含任何语言环境。([`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) 镜像包含这些语言环境。要使用它，请将以下部分添加到 `docker-compose.yml`：
```yaml
  postgres_gramps:
    image: ghcr.io/davidmstraub/gramps-postgres:latest
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: postgres_password_admin
      POSTGRES_PASSWORD_GRAMPS: postgres_password_gramps
      POSTGRES_PASSWORD_GRAMPS_USER: postgres_password_gramps_user
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
并将 `postgres_data:` 作为键添加到此 YAML 文件的 `volumes:` 部分下方。该镜像包含两个数据库，每个数据库都有自己的用户和密码：用于家谱数据的 `gramps`，以及用于 Gramps Web 用户数据库的 `grampswebuser`。

如果您使用自己的 PostgreSQL 服务器，请创建一个名为 `gramps` 的数据库，并确保配置的用户可以在其中创建表，同时确保已安装用户所需的语言环境。

## 配置 Gramps Web

当 Gramps Web 以[多树模式](../multi-tree/)运行且 `NEW_DB_BACKEND` 配置选项设置为 `sharedpostgresql` 时，新家谱树会在 SharedPostgreSQL 数据库中创建。使用上述 Docker Compose 设置时，请将以下内容添加到 `docker-compose.yml` 中 `grampsweb` 服务的 `environment:` 键下方：

```yaml
      # enable multi-tree mode
      GRAMPSWEB_TREE: "*"
      GRAMPSWEB_MEDIA_PREFIX_TREE: true
      # create new trees in the SharedPostgreSQL database
      GRAMPSWEB_NEW_DB_BACKEND: sharedpostgresql
      # The host and port of the PostgreSQL server. The
      # host is the name of the PostgreSQL service above
      GRAMPSWEB_POSTGRES_HOST: postgres_gramps
      GRAMPSWEB_POSTGRES_PORT: 5432
      # The credentials must agree with the ones used for
      # the PostgreSQL container
      GRAMPSWEB_POSTGRES_USER: gramps
      GRAMPSWEB_POSTGRES_PASSWORD: postgres_password_gramps
```

请参阅[配置](../configuration/)，了解所有这些选项的说明。请注意，主机和端口会在创建每棵树时与其一起保存，因此之后更改它们只会影响新树。

## 创建树并导入数据

要创建新树，请按照[托管多个树的设置](../multi-tree/#create-a-new-tree)中的说明，向 `/trees/` 端点发送 POST 请求。响应中包含新树的 ID，您需要使用该 ID[创建树所有者账户](../../administration/owner/#multi-tree-setup-create-tree-owner-account)。

树所有者登录后，可以通过 Web 界面[导入](../../administration/import/)现有家谱树，例如从 Gramps Desktop 导出的 Gramps XML 文件。

## 将 PostgreSQL 数据库用于用户数据库

无论家谱树托管在哪里，用户数据库通常都是一个 SQLite 文件。要改用 PostgreSQL，请将 `USER_DB_URI` 配置选项设置为 PostgreSQL 数据库 URL。使用上面的 `gramps-postgres` 镜像时，请使用其中的 `grampswebuser` 数据库：
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## 将 PostgreSQL 数据库用于搜索索引

搜索索引默认也存储在 SQLite 中。要改用 PostgreSQL，请将 `SEARCH_INDEX_DB_URI` 配置选项设置为 PostgreSQL 数据库 URL。使用上面的 `gramps-postgres` 镜像时，您可以使用其中的 `gramps` 数据库，无论您的家谱树是否也托管在那里：
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

搜索索引需要 PostgreSQL 12 或更高版本。

## 将树从 PostgreSQL 插件迁移到 SharedPostgreSQL

较旧的安装可能会使用 PostgreSQL 插件托管家谱树，该插件在每个数据库中存储一个树，目前已弃用。要确定树使用的是哪个插件，请查看 Gramps 数据库目录中该树子目录下的 `database.txt` 文件：对于已弃用的 PostgreSQL 插件，该文件包含 `postgresql`；对于 SharedPostgreSQL，则包含 `sharedpostgresql`。

要在同一安装中将树从 PostgreSQL 插件迁移到 SharedPostgreSQL，同时保留您的用户账户和媒体文件：

1. 使用可以查看私有记录的账户，将您的家谱树[导出](../../administration/export/#export-the-family-tree-as-gramps-xml)为 Gramps XML（`.gramps`）文件。
2. 按照[配置 Gramps Web](#configuring-gramps-web)中的说明更改配置。您可以继续使用现有的 `gramps-postgres` 容器。
3. [创建新树](../multi-tree/#create-a-new-tree)，并记下其树 ID。
4. 按照[迁移现有用户数据库](../multi-tree/#migrate-existing-user-database)中的说明，将现有用户账户分配给新树。
5. 按照[迁移现有媒体文件](../multi-tree/#migrate-existing-media-files)中的说明，将媒体文件移动到新树所需的位置。
6. 登录并将 Gramps XML 文件[导入](../../administration/import/)新树。

在确认新树完整无误之前，请保留 Gramps XML 文件。

如果您要迁移到单独的 Gramps Web 安装，请按照[迁移到其他 Gramps Web 实例](../../administration/export/#move-to-a-different-gramps-web-instance)中的步骤操作。

## 问题

如果遇到问题，请监控 Gramps Web 和 PostgreSQL 服务器的日志输出。对于 Docker，可以使用以下命令实现：

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

如果您怀疑 Gramps Web（或文档）存在问题，请在 [Github](https://github.com/gramps-project/gramps-web-api/issues) 上提交问题。
