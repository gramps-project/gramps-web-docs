---
title: ローカルで試す
description: 単一の Docker コマンドを使用して、自分のコンピューターで Gramps Web を試す方法です。
---

Gramps Desktop のインストールに影響を与えずに、ローカルコンピューター（Linux、Mac、または Windows）で Gramps Web を試すには、次のコマンドで Docker を使用できます。

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

これにより、新しく空の Gramps Web インスタンスが [http://localhost:5055](http://localhost:5055) で利用可能になり、管理者ユーザーを作成して Gramps XML ファイルをインポートできます。

:::note
この単純なセットアップでは、長時間実行されるタスクを別のプロセスで実行できないため、初回実行アシスタントで大きな Gramps XML ファイルをインポートすると、タイムアウトにより失敗する可能性があります。
:::

コンピューター上のメディアファイルを使用するには、次のコマンドで Gramps メディアフォルダーをコンテナにマウントできます。

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

コンテナを再起動すると、データベースに加えた変更は保持されないことに注意してください。Gramps Web を適切にセットアップするには、[デプロイメント](../deployment/) の説明を引き続きお読みください。
