---
title: CPU とメモリの使用量を制限する
description: Gunicorn と Celery のワーカー数を制限して、Gramps Web サーバーの CPU とメモリの使用量を削減する方法です。
---

推奨される Docker ベースのセットアップでは、Gramps Web はバックエンドの提供に [Gunicorn](https://gunicorn.org/) を、
バックグラウンドタスクに [Celery](https://docs.celeryq.dev) を使用します。どちらの場合も、複数のワーカー
プロセスを並列で実行できるため、ユーザーの視点ではアプリケーションの応答性が向上します。
ただし、ワーカー数を増やすと、アプリケーションがアイドル状態であっても使用する RAM の量が増加し、
リクエストを並列で処理できるようにすると CPU 使用率が高くなる可能性があります（特に多くのユーザーが
同時にアプリケーションを使用している場合）。Gunicorn と Celery はどちらも、並列ワーカー数を制限できます。

## システムに関する情報を取得する

Linux では、次のコマンドを使用してシステムで利用可能なコア数を確認できます。

```bash
lscpu | grep CPU
```

使用可能なメモリとスワップ領域の容量を確認するには、次を使用します。

```bash
free -h
```


## Gunicorn ワーカー数を制限する

デフォルトの Gramps Web Docker イメージを使用している場合、Gunicorn ワーカー数を設定する最も簡単な方法は、
環境変数 `GUNICORN_NUM_WORKERS` を設定することです。たとえば、`docker-compose.yml` ファイルの
「environment」内で宣言します。

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

理想的なワーカー数を決定するには、[Gunicorn のドキュメント](https://docs.gunicorn.org/en/stable/design.html#how-many-workers)を参照してください。

:::note
Docker イメージは `--preload` オプションを使用して Gunicorn を起動するため、ワーカーは読み込まれたアプリケーションのメモリを共有し、追加のワーカーごとに必要なメモリが少なくなります。Gunicorn のコマンドを上書きする場合は、このメリットを得るために `--preload` を維持してください。
:::

## Celery ワーカー数を制限する

Celery ワーカー数を設定するには、Docker compose ファイルの `concurrency` 設定を調整します。

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

理想的なワーカー数を決定するには、[Celery のドキュメント](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency)を参照してください。

:::note
`concurrency` フラグを省略すると（Gramps Web のドキュメントで v2.5.0 までそうなっていました）、システムで利用可能な CPU コア数がデフォルト値として使用されるため、大量のメモリを消費する可能性があります。
:::
