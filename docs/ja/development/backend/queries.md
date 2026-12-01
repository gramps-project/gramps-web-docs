---
title: 手動クエリ
description: HTTPie と jq を使用して、コマンドラインから Gramps Web API に認証付きの手動クエリを送信する方法です。
---

バックエンドおよびフロントエンドの開発では、Gramps Web API に手動でクエリを送信すると便利な場合があります。HTTPie と jq を使用すると、JWT 認証を含めて簡単に実行できます。

## インストール

HTTPie は `pip` でインストールします。

```bash
python3 -m pip install httpie
```

HTTPie のバージョン 3.0.0 以降が必要です。

Ubuntu では、jq を次のようにインストールできます。

```bash
sudo apt install jq
```

## アクセストークンの取得

アクセストークンを取得するには、トークンエンドポイントにクエリを送信します。開発用インスタンスが `localhost:5555` で実行されている場合は、次のコマンドを使用できます。

```bash
http POST http://localhost:5555/api/token/ username=owner password=owner
```

JSON 形式のトークンが出力されます。

jq を使用すると、アクセストークンを環境変数に保存することもできます。

```bash
export ACCESS_TOKEN=$(http POST http://localhost:5555/api/token/ \
  username=owner password=owner | jq -r '.access_token')
```

これで、認証が必要なすべての API 呼び出しでこのトークンを使用できます。たとえば、次のようにします。

```bash
http -A bearer -a $ACCESS_TOKEN GET http://localhost:5555/api/metadata/
```

デフォルトでは、アクセストークンは 15 分後に有効期限が切れることに注意してください。
