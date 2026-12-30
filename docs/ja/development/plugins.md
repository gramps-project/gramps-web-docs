---
title: プラグインの開発
description: Gramps Webを拡張するプラグインを、追加機能の実装、テスト、公開まで行う方法です。
---

プラグインは、Gramps Web自体を変更せずに、ページやダッシュボードカードなどの機能をGramps Webに追加します。ブラウザーで実行されるJavaScriptモジュールであり、ログイン中のユーザーの権限で[Gramps Web API](../backend/api/)を通じてツリーと連携します。バックエンドに何かを追加することはできません。

:::caution
プラグインAPIは実験的なものであり、今後も変更される可能性があります。
:::

## どこで何を見つけるか

- [プラグインテンプレート](https://github.com/DavidMStraub/gramps-web-plugin-template) – ビルド、チェック、ページとカードの例を含む、開発を始めるためのリポジトリです
- [プラグインSDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – プラグインで利用できるすべての機能のリファレンスです
- [データ入力プラグイン](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – 完全なサンプルです
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – プラグインが公開される場所です

## プラグインの作成とテスト

1. [プラグインテンプレート](https://github.com/DavidMStraub/gramps-web-plugin-template)からリポジトリを作成し、READMEの説明に従って`key`と名前を選択します。最初のリリース後はキーを変更できません。
2. `npm install`と`npm run dev`を実行します。これによりプラグインが`http://localhost:8002`で提供され、変更するたびに再ビルドされます。
3. [ローカルのGramps Web](../frontend/setup/)の[`config.js`](../../install_setup/frontend-config/)でプラグインのアドレスを設定し、ページを再読み込みします。

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Webは、プラグインをインストールせずに、ページを読み込むたびにプラグインを読み込みます。自分のコンピューター上のアドレスのみ受け入れられます。

## プラグインの公開

1. リポジトリが公開されており、GitHubが認識するオープンソースライセンスが設定され、`package-lock.json`が含まれていることを確認します。
2. `manifest.json`の`version`と同じタグ（`1.0.0`や`v1.0.0`など）でGitHubリリースを公開します。
3. [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins)の`plugins.yaml`にリポジトリを追加するプルリクエストを作成します。

メンテナーによるレビューとマージが完了すると、ツリーの所有者はプラグインをインストールでき、約1日以内に[プラグイン一覧](../../plugins/)に表示されます。一覧では、`manifest.json`から名前、説明、および存在する場合は`translations`を取得し、リポジトリへのリンクを作成します。そのため、READMEにはプラグインの機能と使用方法を記載してください。

### 新しいバージョン

以降の各GitHubリリースは、別のプルリクエストなしで約1時間以内に公開されます。更新時には、そのリリースノートがツリーの所有者に表示されます。プレリリースは公開されません。

ビルドに失敗するかチェックに不合格となったリリースはスキップされ、再試行されません。そのため、新しいリリースで修正してください。`npm run check`を実行すると、コンピューター上で同じチェックを実行できます。

## 独自のプラグインをホストする

自分のサーバー上だけでプラグインを提供するには、たとえばミラーを実行します。これは、使用するプラグインを自分で選択できる`plugins.grampsweb.org`のようなサイトです。プラグインのリポジトリは引き続き公開されている必要があります。作成方法については[gramps-web-pluginsのREADME](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror)を、使用方法については[`pluginMirrors`](../../install_setup/frontend-config/#plugins)を参照してください。
