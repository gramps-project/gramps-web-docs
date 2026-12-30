---
title: ローカルで試す
description: 1つのDockerコマンドで自分のコンピューター上でGramps Webを試す方法です。
---

Gramps Desktopのインストールに影響を与えずに、ローカルコンピューター（Linux、Mac、またはWindows）でGramps Webを試すには、次のコマンドでDockerを使用できます。

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

これにより、[http://localhost:5055](http://localhost:5055)で新しい空のGramps Webインスタンスにアクセスできるようになります。ここで管理者ユーザーを作成し、Gramps XMLファイルをインポートできます。

:::note
この簡単なセットアップはGramps Webを試すことだけを目的としており、本番環境での使用はサポートされていません。
別のプロセスで長時間のタスクを実行できないため、初回実行アシスタントのタイムアウトにより、大きなGramps XMLファイルのインポートに失敗する場合があります。
:::

コンピューター上のメディアファイルを使用するには、次のようにGrampsメディアフォルダーをコンテナにマウントできます。

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

コンテナを再起動すると、データベースに加えた変更は保持されないことに注意してください。Gramps Webを適切にセットアップするには、[デプロイメント](../deployment/)の説明を続けてお読みください。
