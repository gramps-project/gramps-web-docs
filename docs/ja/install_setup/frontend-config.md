---
title: フロントエンドのカスタマイズ
description: config.js ファイルのオプションを使用して Gramps Web フロントエンドの動作を変更する方法です。
---

Gramps Web フロントエンドは、静的な HTML、CSS、JavaScript ファイルのセットとしてデプロイされる JavaScript アプリケーションです。通常、フロントエンドに特別な設定は必要ありません。ただし、配布物のルートにある `config.js` ファイルで適切なオプションを設定することで、一部の動作を変更できます。

ファイルは次の構造にしてください。

```javascript
window.grampsjsConfig = {
    option: value
}
```

[Docker Compose ベースのセットアップ](../deployment/)では、`docker-compose.yml` の隣に `config.js` ファイルを作成してください。次に、`grampsweb:` ブロックの `volumes:` に以下の最後の行を追加してマウントしてください。

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

変更を適用するには `docker compose up -d` を実行してください。これを実行する前にファイルを作成してください。ファイルが存在しない場合、Docker は代わりにその名前のディレクトリを作成します。後からファイルを編集した場合は、`docker compose restart grampsweb` を実行してください。

以下のオプションキーを使用できます。

キー |型 | 説明 
----|-----|-----------
`hideDNALink` | boolean | true の場合、ナビゲーションバーの DNA リンクを非表示にします。
`hideRegisterLink` | boolean | true の場合、ログインページの登録リンクを非表示にします。これはマルチツリーのデプロイで使用してください。リンクを非表示にするだけです。登録を禁止するには、[サーバー設定](../configuration/)で `REGISTRATION_DISABLED` を設定してください。Gramps Web API 3.26 以降では、これによってリンクも非表示になります。
`loginRedirect` | string | ログインしていない状態で「login」または「register」以外のページに移動したときのリダイレクト先 URL
`mapBaseStyleLight` | string | ライトテーマでのベースマップの MapLibre スタイル URL（デフォルト: `https://tiles.openfreemap.org/styles/liberty`）
`mapBaseStyleDark` | string | ダークテーマでのベースマップの MapLibre スタイル URL（デフォルト: `https://tiles.openfreemap.org/styles/dark`）
`mapOhmStyle` | string | OpenHistoricalMap オーバーレイの MapLibre スタイル URL（デフォルト: `https://www.openhistoricalmap.org/map-styles/main/main.json`）
`mapWikidata` | boolean | false の場合、マップから [Wikidata の建物](../../user-guide/map/#wikidata-buildings)レイヤーを削除します（デフォルト: true）
`pluginDevUrl` | string | [プラグイン開発](../../development/plugins/)中に読み込むプラグインのアドレスです。ローカルアドレスのみ受け付けます。
`pluginMirrors` | array | プラグインをインストールできるサイト（デフォルト: `https://plugins.grampsweb.org`）。[以下](#plugins)を参照してください。
`pluginsEnabled` | boolean | true の場合、ツリー所有者が[プラグイン](../../administration/plugins/)をインストールできます（デフォルト: false）

## プラグイン

ツリー所有者が[プラグイン](../../administration/plugins/)をインストールできるようにするには、`pluginsEnabled` を設定してください。

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true
}
```

プラグインは `https://plugins.grampsweb.org` からインストールされます。[別のミラー](../../development/plugins/#host-your-own-plugins)を使用するには、`pluginMirrors` を設定してください。これはデフォルト値を置き換えるため、デフォルトのミラーも維持したい場合は両方を一覧にしてください。

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true,
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

プラグインは、Gramps Web が HTTPS または `localhost` 経由で提供されている場合にのみ読み込まれます。Web サーバーが Content Security Policy を送信する場合は、`script-src` で `blob:` を、`connect-src` でミラーのアドレスを許可する必要があります。
