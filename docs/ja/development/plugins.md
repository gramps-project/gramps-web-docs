---
title: プラグインの開発
description: 追加機能で Gramps Web を拡張するプラグインの作成、テスト、公開方法です。
---

プラグインは、Gramps Web 自体を変更せずに、ページ、ダッシュボードカード、家系図チャート、人物や場所のページ上のセクションなどを追加して Gramps Web を拡張します。これはブラウザーで実行される JavaScript モジュールであり、サインインしているユーザーの権限で [Gramps Web API](../backend/api/) を通じてツリーを操作します。バックエンドに何かを追加することはできません。

:::caution
プラグイン API は実験的なものであり、今後も変更される可能性があります。
:::

## どこで何を見つけるか

- [プラグインテンプレート](https://github.com/DavidMStraub/gramps-web-plugin-template) – ビルド、チェック、サンプルページ、カードを含む、開始点となるリポジトリです
- [プラグイン SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – プラグインで使用できるすべてのもののリファレンスです
- [データ入力プラグイン](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – 完全なサンプルです
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – プラグインが公開される場所です

## プラグインの作成とテスト

1. [プラグインテンプレート](https://github.com/DavidMStraub/gramps-web-plugin-template) からリポジトリを作成し、README の説明に従って `key` と名前を選択します。最初のリリース後は key を変更できません。
2. `npm install` と `npm run dev` を実行します。これによりプラグインが `http://localhost:8002` で提供され、変更するたびに再ビルドされます。
3. [ローカルの Gramps Web](../frontend/setup/) の [`config.js`](../../install_setup/frontend-config/) でプラグインのアドレスを設定し、ページを再読み込みします。

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web は、インストールせずにページを読み込むたびにプラグインを読み込みます。ご自身のコンピューター上のアドレスのみ受け付けられます。

## プラグインの公開

1. リポジトリが公開されており、GitHub が認識するオープンソースライセンスが設定され、`package-lock.json` が含まれていることを確認します。
2. `manifest.json` の `version` と同じタグ（`1.0.0` や `v1.0.0` など）を付けた GitHub リリースを公開します。
3. [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) の `plugins.yaml` にリポジトリを追加するプルリクエストを作成します。

メンテナーがレビューしてマージすると、ツリーの所有者はプラグインをインストールできるようになり、約 1 日以内に [プラグインの一覧](../../plugins/) に表示されます。一覧には `manifest.json` から名前と説明、および存在する場合は `translations` が取得され、リポジトリへのリンクが設定されます。そのため、README にはプラグインの機能と使用方法を記載してください。

### 新しいバージョン

以降の各 GitHub リリースは、追加のプルリクエストなしで約 1 時間以内に公開されます。更新時には、そのリリースノートがツリーの所有者に表示されます。プレリリースは公開されません。

ビルドに失敗したリリースやチェックに失敗したリリースはスキップされ、再試行されません。そのため、新しいリリースで修正してください。`npm run check` を実行すると、お使いのコンピューターで同じチェックが実行されます。

## 独自のプラグインをホストする

ご自身のサーバー上だけでプラグインを提供するには、たとえばミラーを実行できます。これは、使用するプラグインを独自に選択できる `plugins.grampsweb.org` のようなサイトです。プラグインのリポジトリは引き続き公開されている必要があります。作成方法については [gramps-web-plugins の README](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror) を、使用方法については [`pluginMirrors`](../../install_setup/frontend-config/#plugins) を参照してください。
