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

次のオプションキーがあります。

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | true の場合、ナビゲーションバーの DNA リンクを非表示にします。
`hideRegisterLink` | boolean | true の場合、ログインページの登録リンクを非表示にします。これは、複数ツリーのデプロイに使用してください。リンクを非表示にするだけで、登録を無効にするには、[サーバー設定](../configuration/)で `REGISTRATION_DISABLED` を設定します。Gramps Web API 3.26 以降では、これによりリンクも非表示になります。
`loginRedirect` | string | ログインしていない状態で、「login」または「register」以外のページに移動したときのリダイレクト先 URL です。
`mapBaseStyleLight` | string | ライトテーマで使用するベースマップの MapLibre スタイル URL です（デフォルト: `https://tiles.openfreemap.org/styles/liberty`）。
`mapBaseStyleDark` | string | ダークテーマで使用するベースマップの MapLibre スタイル URL です（デフォルト: `https://tiles.openfreemap.org/styles/dark`）。
`mapOhmStyle` | string | OpenHistoricalMap オーバーレイの MapLibre スタイル URL です（デフォルト: `https://www.openhistoricalmap.org/map-styles/main/main.json`）。
`mapWikidata` | boolean | false の場合、地図から [Wikidata の建物](../../user-guide/map/#wikidata-buildings)レイヤーを削除します（デフォルト: true）。
