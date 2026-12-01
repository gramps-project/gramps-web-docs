---
title: Docker を使用した Gramps Web のデプロイ
description: Docker Compose を使用して自分のサーバーで Gramps Web をセルフホストするための手順ガイドです。
---

Gramps Web を自分のサーバー（または仮想サーバー）でホストする最も便利な方法は、Docker Compose を使用することです。

Docker と Docker Compose はすでにシステムにインストールされているものとします。ホストシステムには Windows、Mac OS、Linux を使用できます。サポートされているアーキテクチャには、x86-64（デスクトップシステム）だけでなく、Raspberry Pi などの ARM システムも含まれます。Raspberry Pi は、低コストでありながら十分に高性能な Web サーバーとして利用できます。

:::note
Docker イメージに Gramps が含まれているため、サーバーに Gramps をインストールする必要はありません。
:::

## ステップ 1: Docker の設定

サーバー上に `docker-compose.yml` という名前の新しいファイルを作成し、次の内容を挿入します: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml)。




これにより、コンテナを再起動したときにすべての関連データが保持されるよう、6 つの名前付きボリュームが生成されます。

`GRAMPSWEB_BASE_URL` を、Gramps Web にアクセスするアドレス（例: `https://gramps.mydomain.com`）に設定します。これは、パスワードリセットなどのメール内のリンクを生成するために使用されます。メールを送信するには、[設定](../configuration/)で説明されているメール設定も追加します。

:::caution
上記の設定では、ホストマシンのポート 80 で **SSL/TLS による保護なし** に API が利用可能になります。ローカルテストには使用できますが、これをインターネットに直接公開しないでください。完全に安全ではありません。
:::

## ステップ 2: SSL/TLS によるアクセスの保護

Web API は、HTTPS 経由でパブリックインターネットに提供する**必要があります**。いくつかの方法があります。例:

- SSL/TLS が自動的に含まれる Docker ホスティングを使用する
- Let's Encrypt 証明書を使用した Nginx リバースプロキシを使用する

前者の設定方法については、[Let's Encrypt を使用した Docker](../lets_encrypt/)を参照してください。

Gramps Web をローカルネットワーク上でのみ使用する予定の場合は、この手順を省略できます。

## ステップ 3: サーバーの起動

次を実行します。

```
docker compose up -d
```

初回の起動時に、アプリには初回起動ウィザードが表示され、次の操作を行えます。

- 所有者（管理者）ユーザーのアカウントを作成する
- Gramps XML（`.gramps`）形式の家系図をインポートする

## ステップ 4: メディアファイルのアップロード

メディアファイルをアップロードする方法はいくつかあります。

- Gramps Web と同じサーバーに保存されているファイルを使用する場合は、名前付きボリュームを使用する代わりに、ディレクトリを Docker コンテナにマウントできます。つまり、`gramps_media:/app/media` の代わりに `/home/server_user/gramps_media/:/app/media` を使用し、そこにメディアファイルをアップロードします。
- [S3 でホストされているメディアファイル](../s3/)を使用する場合は、S3 メディアアップローダーアドオンを使用できます。
- おそらく最も便利な方法は、[Gramps Web Sync](../../administration/sync/)を使用することです。
