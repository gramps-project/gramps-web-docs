---
title: Docker を使用した Gramps Web のデプロイ
description: Docker Compose を使用して独自のサーバーで Gramps Web をセルフホスティングするための手順ガイドです。
---

Gramps Web を独自のサーバー（または仮想サーバー）でホスティングする最も便利な方法は、Docker Compose を使用することです。

Docker と Docker Compose は、システムにすでにインストールされているものとします。ホストシステムには Windows、Mac OS、Linux を使用できます。サポートされているアーキテクチャには x86-64（デスクトップシステム）だけでなく、Raspberry Pi などの ARM システムも含まれます。Raspberry Pi は、低コストでありながら十分に高性能な Web サーバーとして利用できます。

:::note
docker イメージに含まれているため、サーバーに Gramps をインストールする必要はありません。
:::

## ステップ 1: Docker の設定

サーバー上に `docker-compose.yml` という名前の新しいファイルを作成し、次の内容を挿入します: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml)



これにより、コンテナを再起動したときにすべての関連データが保持されるよう、6 つの名前付きボリュームが生成されます。

:::note
このファイルを変更する場合、または別のコンテナプラットフォームを使用する場合は、Web サーバー、Celery ワーカー、Redis（または Valkey）の 3 つのサービスをすべて維持してください。
ワーカーはインポート、検索インデックス作成、レポートなどの長時間実行されるタスクを処理するため、Web サーバーと同じ設定およびボリュームが必要です。
Web サーバーコンテナのみを実行する構成は本番環境ではサポートされておらず、実行中のワーカーなしで `CELERY_CONFIG` を設定すると、タスクがキューに滞留したままになります。
:::

`GRAMPSWEB_BASE_URL` を、Gramps Web にアクセスするアドレス（例: `https://gramps.mydomain.com`）に設定します。これは、パスワードリセットなどのメール内のリンクを構築するために使用されます。メールを送信するには、[設定](../configuration/)で説明されているメール設定も追加してください。

:::caution
上記の設定では、**SSL/TLS 保護なし**でホストマシンのポート 80 に API が公開されます。ローカルテストには使用できますが、これをインターネットに直接公開しないでください。完全に安全ではありません。
:::

## ステップ 2: SSL/TLS でアクセスを保護する

Web API は、**必ず** HTTPS 経由でパブリックインターネットに提供してください。いくつかの方法があります。例:

- SSL/TLS が自動的に含まれる Docker ホスティングを使用する
- Let's Encrypt 証明書を使用した Nginx リバースプロキシを使用する

後者の設定方法については、[Let's Encrypt を使用した Docker](../lets_encrypt/)を参照してください。

Gramps Web をローカルネットワーク上でのみ使用する予定の場合は、このステップを省略できます。

## ステップ 3: サーバーを起動する

次を実行します。

```
docker compose up -d
```

初回起動時に、アプリには初回起動ウィザードが表示され、次の操作を行えます。

- 所有者（管理者）ユーザーのアカウントを作成する
- Gramps XML（`.gramps`）形式の家系図をインポートする

## ステップ 4: メディアファイルをアップロードする

メディアファイルをアップロードする方法はいくつかあります。

- Gramps Web と同じサーバーに保存されているファイルを使用する場合は、名前付きボリュームを使用する代わりにディレクトリを Docker コンテナにマウントできます。つまり、`gramps_media:/app/media` の代わりに `/home/server_user/gramps_media/:/app/media` を使用し、そこにメディアファイルをアップロードします。
- [S3 でホスティングされている](../s3/)メディアファイルを使用する場合は、S3 Media Uploader アドオンを使用できます
- 最も便利な方法と言えるのは、[Gramps Web Sync](../../administration/sync/)を使用することです。
