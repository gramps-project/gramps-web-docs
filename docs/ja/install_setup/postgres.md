---
title: PostgreSQL データベースの使用
description: SQLite の代わりに PostgreSQL に Gramps Web の家系図、ユーザーデータベース、検索インデックスを保存する方法です。
---

デフォルトでは、Gramps Web は各家系図をそれぞれ独自の SQLite データベースファイルに保存します。追加のサービスは必要なく、バックアップはファイルをコピーするだけで簡単に行えます。また、[複数の家系図をホストする](../multi-tree/)場合を含め、ほとんどのインストール環境で適切に動作します。

別の方法として、SharedPostgreSQL アドオンを使用して PostgreSQL サーバー上で家系図をホストすることもできます。この場合、すべての家系図が単一のデータベースに保存されます。すでに PostgreSQL サーバーを運用しており、そこでバックアップや監視を管理したい場合や、同時に編集するユーザーが多数になることが予想される場合に適しています。PostgreSQL は、家系図の保存場所とは独立して、[ユーザーデータベース](#using-a-postgresql-database-for-the-user-database)と[検索インデックス](#using-a-postgresql-database-for-the-search-index)のホストにも使用できます。

:::caution[PostgreSQL アドオンの非推奨化]
単一のデータベースにつき 1 つの家系図を保存する旧 PostgreSQL アドオンは、Gramps Web API 3.24 以降非推奨となっており、Gramps Web API 4.0 ではサポートされなくなります。これは、同バージョンでデフォルトとなる複数の家系図のホスティングに対応していないためです。使用している場合は、[PostgreSQL アドオンから SharedPostgreSQL への家系図の移行](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql)を参照してください。
:::

## PostgreSQL サーバーのセットアップ

最も簡単な方法は、Docker Compose を使用して、Gramps Web と同じ Docker ホスト上のコンテナで PostgreSQL サーバーを実行することです。

Gramps が異なる言語でオブジェクトを正しく並べ替えるには、PostgreSQL サーバーにロケールがインストールされている必要がありますが、デフォルトの PostgreSQL イメージにはロケールが含まれていません。[`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) イメージにはロケールが追加されています。これを使用するには、`docker-compose.yml` に次のセクションを追加してください。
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
さらに、この YAML ファイルの `volumes:` セクションの下に、キーとして `postgres_data:` も追加してください。このイメージには 2 つのデータベースが含まれており、それぞれに独自のユーザーとパスワードがあります。系譜データ用の `gramps` と、Gramps Web ユーザーデータベース用の `grampswebuser` です。

独自の PostgreSQL サーバーを使用する場合は、設定されたユーザーがテーブルを作成できる `gramps` という名前のデータベースを作成し、ユーザーが必要とするロケールがインストールされていることを確認してください。

## Gramps Web の設定

Gramps Web が[複数の家系図モード](../multi-tree/)で実行され、`NEW_DB_BACKEND` 設定オプションが `sharedpostgresql` に設定されている場合、新しい家系図は SharedPostgreSQL データベースに作成されます。上記の Docker Compose セットアップでは、`docker-compose.yml` の `grampsweb` サービスにある `environment:` キーの下に次を追加してください。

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

これらのオプションの詳細については、[設定](../configuration/)を参照してください。家系図の作成時にホストとポートが各家系図とともに保存されるため、後から変更しても新しい家系図にのみ影響する点に注意してください。

## 家系図の作成とデータのインポート

新しい家系図を作成するには、[複数の家系図をホストするためのセットアップ](../multi-tree/#create-a-new-tree)の説明に従って `/trees/` エンドポイントに POST してください。レスポンスには新しい家系図の ID が含まれています。この ID は、[家系図所有者アカウントの作成](../../administration/owner/#multi-tree-setup-create-tree-owner-account)に必要です。

家系図所有者がログインすると、Web インターフェースから既存の家系図（Gramps Desktop からエクスポートした Gramps XML ファイルなど）を[インポート](../../administration/import/)できます。

## ユーザーデータベースに PostgreSQL データベースを使用する

家系図のホスト場所にかかわらず、通常、ユーザーデータベースは SQLite ファイルです。代わりに PostgreSQL を使用するには、`USER_DB_URI` 設定オプションを PostgreSQL データベース URL に設定してください。上記の `gramps-postgres` イメージでは、その `grampswebuser` データベースを使用します。
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## 検索インデックスに PostgreSQL データベースを使用する

検索インデックスもデフォルトでは SQLite に保存されます。代わりに PostgreSQL を使用するには、`SEARCH_INDEX_DB_URI` 設定オプションを PostgreSQL データベース URL に設定してください。上記の `gramps-postgres` イメージでは、家系図もそこにホストしているかどうかにかかわらず、その `gramps` データベースを使用できます。
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

検索インデックスには PostgreSQL 12 以降が必要です。

## PostgreSQL アドオンから SharedPostgreSQL への家系図の移行

古いインストール環境では、1 つのデータベースにつき 1 つの家系図を保存する PostgreSQL アドオンを使用して家系図をホストしている場合があります。このアドオンは非推奨です。家系図がどのアドオンを使用しているかを確認するには、Gramps データベースディレクトリ内にある家系図のサブディレクトリの `database.txt` ファイルを確認してください。このファイルには、非推奨の PostgreSQL アドオンの場合は `postgresql`、SharedPostgreSQL の場合は `sharedpostgresql` が含まれています。

同じインストール環境内で、ユーザーアカウントとメディアファイルを維持したまま、家系図を PostgreSQL アドオンから SharedPostgreSQL に移行するには、次の手順を実行してください。

1. プライベートレコードを表示できるアカウントを使用して、[家系図を Gramps XML（`.gramps`）ファイルとしてエクスポート](../../administration/export/#export-the-family-tree-as-gramps-xml)します。
2. [Gramps Web の設定](#configuring-gramps-web)の説明に従って設定を変更します。既存の `gramps-postgres` コンテナを引き続き使用できます。
3. [新しい家系図を作成](../multi-tree/#create-a-new-tree)し、その家系図 ID を控えます。
4. [既存のユーザーデータベースを移行する](../multi-tree/#migrate-existing-user-database)の説明に従って、既存のユーザーアカウントを新しい家系図に割り当てます。
5. [既存のメディアファイルを移行する](../multi-tree/#migrate-existing-media-files)の説明に従って、メディアファイルを新しい家系図用の場所に移動します。
6. ログインし、新しい家系図に Gramps XML ファイルを[インポート](../../administration/import/)します。

新しい家系図が完全であることを確認するまで、Gramps XML ファイルを保持してください。

別の Gramps Web インストール環境に移行する場合は、[別の Gramps Web インスタンスへの移行](../../administration/export/#move-to-a-different-gramps-web-instance)の手順に従ってください。

## 問題

問題が発生した場合は、Gramps Web と PostgreSQL サーバーのログ出力を監視してください。docker の場合は、次のコマンドで確認できます。

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Gramps Web（またはドキュメント）に問題があると思われる場合は、[Github](https://github.com/gramps-project/gramps-web-api/issues) に issue を登録してください。
