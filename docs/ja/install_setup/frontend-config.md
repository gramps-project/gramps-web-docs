---
title: フロントエンドのカスタマイズ
description: config.js ファイルのオプションを使用して Gramps Web フロントエンドの動作を変更する方法です。
---

Gramps Web フロントエンドは、静的な HTML、CSS、Javascript ファイルのセットとしてデプロイされる Javascript アプリケーションです。通常、フロントエンドに特別な設定は必要ありません。ただし、ディストリビューションのルートにある `config.js` ファイルで適切なオプションを設定することにより、一部の動作を変更できます。

ファイルは次の構造にする必要があります。

```javascript
window.grampsjsConfig = {
    option: value
}
```

[Docker Compose ベースのセットアップ](../deployment/)では、`docker-compose.yml` の隣に `config.js` ファイルを作成します。次に、`grampsweb:` ブロックの `volumes:` に以下の最後の行を追加してマウントします。

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

`docker compose up -d` を実行して変更を適用します。これを行う前にファイルを作成してください。ファイルが存在しない場合、Docker は代わりにその名前のディレクトリを作成します。後でファイルを編集した場合は、`docker compose restart grampsweb` を実行してください。

次のオプションキーが存在します。

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | true の場合、ナビゲーションバーの DNA リンクを非表示にします。
`hideRegisterLink` | boolean | true の場合、ログインページの登録リンクを非表示にします。これはマルチツリーのデプロイメントで使用してください。リンクを非表示にするだけで、登録を無効にするには、[サーバー設定](../configuration/)で `REGISTRATION_DISABLED` を設定してください。Gramps Web API 3.26 以降では、これによりリンクも非表示になります。
`loginRedirect` | string | ログインしていない状態で「login」または「register」以外のページに移動したときのリダイレクト先 URL
`mapBaseStyleLight` | string | ライトテーマでのベースマップの MapLibre スタイル URL（デフォルト: `https://tiles.openfreemap.org/styles/liberty`）
`mapBaseStyleDark` | string | ダークテーマでのベースマップの MapLibre スタイル URL（デフォルト: `https://tiles.openfreemap.org/styles/dark`）
`mapOhmStyle` | string | OpenHistoricalMap オーバーレイの MapLibre スタイル URL（デフォルト: `https://www.openhistoricalmap.org/map-styles/main/main.json`）
`mapWikidata` | boolean | false の場合、マップから [Wikidata の建物](../../user-guide/map/#wikidata-buildings)レイヤーを削除します（デフォルト: true）
`pluginDevUrl` | string | [プラグイン開発](../../development/plugins/)中に読み込むプラグインのアドレスです。ローカルアドレスのみ受け付けます。
`pluginMirrors` | array | プラグインをインストールできるサイトです（デフォルト: `https://plugins.grampsweb.org`）。[以下](#plugins)を参照してください。
`pluginsEnabled` | boolean | false の場合、[プラグイン](../../administration/plugins/)をインストールまたは読み込むことはできません（デフォルト: true）

## プラグイン

ツリーの所有者は[プラグイン](../../administration/plugins/)をインストールでき、各ユーザーはそれらを読み込むかどうかを決定します。サーバー全体でプラグインを無効にするには、`pluginsEnabled` を `false` に設定します。

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

プラグインは `https://plugins.grampsweb.org` からインストールされます。[別のミラー](../../development/plugins/#host-your-own-plugins)を使用するには、`pluginMirrors` を設定します。これはデフォルト値を置き換えるため、デフォルトも維持したい場合は両方を一覧に追加してください。

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

プラグインは、Gramps Web が HTTPS 経由、または `localhost` 上で提供されている場合にのみ読み込まれます。Web サーバーが Content Security Policy を送信する場合は、`script-src` で `blob:` を、`connect-src` でミラーのアドレスを許可する必要があります。
