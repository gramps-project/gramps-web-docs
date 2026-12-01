---
title: TrueNAS のセットアップ
description: TrueNAS Community Edition 25.04 以降で Gramps Web を Docker Compose アプリとしてインストールする方法です。
---

このガイドでは、TrueNAS Community Edition 25.04 で Gramps Web をセットアップする方法を説明します。

:::caution
このガイドは、新しい Docker Compose ベースのアプリシステムが導入された TrueNAS Community Edition 25.04 以降を対象としています。以前のバージョンの TrueNAS には適用できません。
:::

## 前提条件

- TrueNAS Community Edition 25.04 以降
- TrueNAS の Web インターフェースに関する基本的な知識
- Gramps Web データを保存するためのデータセット

## 概要

TrueNAS Community Edition 25.04 では、従来の Helm chart ベースのアプローチに代わる、新しい Docker Compose ベースのアプリシステムが導入されました。このガイドでは、Docker Compose を使用して Gramps Web のカスタムアプリを作成する手順を説明します。

## 手順 1: ストレージを準備する

1. TrueNAS の Web インターフェースで **Datasets** に移動します
2. Gramps Web 用の新しいデータセットを作成します（例: `grampsweb`）。このデータセットの完全なパス（例: `/mnt/storage/grampsweb`）をメモしておいてください。後で必要になります。

各種コンポーネント用のサブディレクトリを作成します。
- `users` - ユーザーデータベース
- `database` - Gramps データベースファイル
- `media` - メディアファイル



## 手順 2: Docker Compose アプリを作成する

1. TrueNAS の Web インターフェースで **Apps** に移動します
2. **Discover Apps** をクリックします
3. 「Gramps Web」を検索してクリックします
4. 「Install」をクリックします

アプリの設定ページが表示されます。

## 手順 3: アプリを設定する

### Gramps Web の設定

- **Timezone:** ローカルのタイムゾーンを設定します（例: `Europe/Berlin`）
- **Redis password:** Redis のパスワードを設定します。これはアプリ内部でのみ使用されます。
- **Disable telemetry:** このボックスのチェックは外したままにしてください – 詳細については[こちら](../telemetry/)を参照してください。
- **Secret key:** 強力で一意の値を設定することが重要です。ランダムなキーの生成方法については、[サーバー設定](../configuration/#existing-configuration-settings)を参照してください。
- **Additional Environment Variables:** 追加のすべての[設定オプション](../configuration/)を、`GRAMPSWEB_` を先頭に付けた環境変数として設定する必要があります。[設定ドキュメント](../configuration/)を詳しく確認してください。たとえば、環境変数の場合、ブール値は `true` または `false`（すべて小文字）として設定する必要がある点は、よくある落とし穴です。

**少なくとも**、`GRAMPSWEB_BASE_URL` を Gramps Web インスタンスにアクセスできる URL に設定してください。これは適切に動作させるために必須です。

この段階でメール設定も構成しておくとよいでしょう。これは、パスワードのリセットなどに必要です。関連する環境変数は次のとおりです。

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

すべての設定は、TrueNAS Apps インターフェースで「Edit」をクリックして後から変更できます。


### ストレージ設定

- **Users Storage**: 先ほど作成した `users` ディレクトリへのパスを選択します。
- **Index Storage**: デフォルト設定の「ixVolume (Dataset created automatically by the system)」のままにできます
- **Thumbnail Cache Storage**: デフォルト設定の「ixVolume (Dataset created automatically by the system)」のままにできます
- **Cache Storage**: デフォルト設定の「ixVolume (Dataset created automatically by the system)」のままにできます
- **Media Storage**: 先ほど作成した `media` ディレクトリへのパスを選択します。
- **Gramps Database Storage**: 先ほど作成した `database` ディレクトリへのパスを選択します。

### リソース設定

スムーズに動作させるため、少なくとも 2 CPU と 4096 MB の RAM を割り当てることをおすすめします。


## 手順 4: Gramps Web にアクセスする

アプリのデプロイが完了したら、TrueNAS Apps インターフェースの「Web UI」ボタンをクリックして Gramps Web にアクセスできます。「Welcome to Gramps Web」というオンボーディングウィザードが表示されます。

ユーザーが Gramps Web インターフェースにアクセスできるようにする場合は、**アプリをインターネットに直接公開せず**、次の手順に進んでください。


## 手順 5: リバースプロキシを設定する

Gramps Web インスタンスをユーザーに安全に公開するには、リバースプロキシを設定することをおすすめします。これにより、SSL/TLS 証明書を管理し、アクセスを制御できます。

最も簡単な方法は、公式の TrueNAS Nginx Proxy Manager アプリを使用することです。TrueNAS Apps インターフェースでアプリを検索してインストールします。すべての設定をデフォルトのままにできますが、IPv6 関連の潜在的な問題を回避するため、追加の環境変数 `DISABLE_IPV6` を値 `true` で設定することをおすすめします。

デプロイが完了したら、Nginx Proxy Manager の Web インターフェースを開き、次の設定で新しいプロキシホストを作成します。

- Scheme: `http`
- Forward Hostname / IP: TrueNAS サーバーのホスト名（例: `truenas`）
- Forward Port: Gramps Web アプリに割り当てられたポート（正確なポートは TrueNAS Apps インターフェースで確認してください）
- 「SSL」タブで「Force SSL」にチェックを入れます
- 「SSL Certificates」で「Add SSL Certificate」>「Let's Encrypt」を選択し、ドメイン用の新しい Let's Encrypt 証明書を作成します。

ルーターの設定と SSL 証明書の取得について詳しくは、[Nginx Proxy Manager のドキュメント](https://nginxproxymanager.com/guide/)を参照してください。
