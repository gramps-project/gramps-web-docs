---
title: Gramps Web の更新
description: Docker Compose ベースの Gramps Web インストールを最新バージョンに更新する方法です。
---

Docker Compose ベースのインストール方法のいずれかを使用している場合、Gramps Web を最新バージョンに更新するのは簡単です。`docker-compose.yml` が配置されているフォルダーで、次のコマンドを実行してください。

```bash
docker compose pull
docker compose up -d
```

[Gramps Web API](https://github.com/gramps-project/gramps-web-api) のマイナーバージョンを更新する場合は、これだけで十分です。ただし、追加の注意や設定変更が必要となる破壊的変更が含まれている可能性があるため、[Gramps Web API のリリースノート](https://github.com/gramps-project/gramps-web-api/releases)も必ず確認してください。

デフォルトの `grampsweb:latest` Docker イメージには、常に API の最新バージョンとフロントエンドの最新バージョンが組み合わされていることに注意してください。2 つのコンポーネントを個別にアップグレードする場合（これは可能です）は、ここで説明しているものより複雑なセットアップが必要です。
