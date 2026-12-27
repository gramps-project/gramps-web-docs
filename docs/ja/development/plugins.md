---
title: プラグインの開発
description: Gramps Webを拡張するプラグインの記述、テスト、公開方法について説明します。
---

プラグインは、Gramps Web自体を変更せずに、ページやダッシュボードカードなどの機能をGramps Webに追加します。これはブラウザーで実行されるJavaScriptモジュールであり、サインイン中のユーザーの権限で、[Gramps Web API](../backend/api/)を通じてツリーと連携します。バックエンドに何かを追加することはできません。

:::caution
プラグインAPIは実験的なものであり、今後変更される可能性があります。
:::

## どこで何を見つけるか

- [プラグインテンプレート](https://github.com/DavidMStraub/gramps-web-plugin-template) – ビルド、チェック、サンプルのページとカードを含む、開始点となるリポジトリです
- [プラグインSDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – プラグインで使用できるすべての機能のリファレンスです
- [データ入力プラグイン](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – 完全なサンプルです
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – プラグインが公開される場所です

## プラグインを記述してテストする

1. [プラグインテンプレート](https://github.com/DavidMStraub/gramps-web-plugin-template)からリポジトリを作成し、READMEの説明に従って`key`と名前を選択します。最初のリリース後はキーを変更できません。
2. `npm install`と`npm run dev`を実行します。これにより、プラグインが`http://localhost:8002`で提供され、変更のたびに再ビルドされます。
3. [ローカルのGramps Web](../frontend/setup/)の[`config.js`](../../install_setup/frontend-config/)でプラグインのアドレスを設定し、ページを再読み込みします。

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Webは、インストールせずにページの読み込みごとにプラグインを読み込みます。自分のコンピューター上のアドレスのみ受け付けられます。

## プラグインを公開する

1. リポジトリが公開されており、GitHubが認識するオープンソースライセンスが設定され、`package-lock.json`が含まれていることを確認します。
2. `manifest.json`の`version`と同じタグ（`1.0.0`や`v1.0.0`など）でGitHubリリースを公開します。
3. [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins)の`plugins.yaml`にリポジトリを追加するプルリクエストを作成します。

メンテナーがレビューしてマージすると、ツリーの所有者はプラグインをインストールできるようになり、約1日以内に[プラグイン一覧](../../plugins/)に表示されます。一覧では`manifest.json`から名前と説明が取得され、リポジトリへのリンクが設定されます。そのため、READMEにプラグインの機能と使用方法を記載してください。

### 新しいバージョン

以降の各GitHubリリースは、別のプルリクエストなしで約1時間以内に公開されます。更新時には、そのリリースノートがツリーの所有者に表示されます。プレリリースは公開されません。

ビルドに失敗するかチェックに失敗したリリースはスキップされ、再試行されません。そのため、新しいリリースで修正してください。`npm run check`を実行すると、コンピューター上で同じチェックを実行できます。

## 独自のプラグインをホストする

自分のサーバー上でのみプラグインを提供するには、たとえばミラーを実行します。これは、使用するプラグインを自分で選択した`plugins.grampsweb.org`のようなサイトです。プラグインのリポジトリは引き続き公開されている必要があります。作成方法については[gramps-web-pluginsのREADME](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror)を、使用方法については[`pluginMirrors`](../../install_setup/frontend-config/#plugins)を参照してください。
