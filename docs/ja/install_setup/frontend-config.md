---
title: フロントエンドのカスタマイズ
---

Gramps Webのフロントエンドは、静的なHTML、CSS、JavaScriptファイルのセットとしてデプロイされるJavaScriptアプリケーションです。通常、フロントエンドに特別な設定は必要ありません。ただし、配布物のルートにある`config.js`ファイルで適切なオプションを設定することで、一部の動作を変更できます。

ファイルは次の構造にしてください。

```javascript
window.grampsjsConfig = {
    option: value
}
```

次のオプションキーが存在します。

キー |型 | 説明 
----|-----|-----------
`hideDNALink` | boolean | trueの場合、ナビゲーションバーのDNAリンクを非表示にします。
`hideRegisterLink` | boolean | trueの場合、ログインページの登録リンクを非表示にします。これは、複数ツリーのデプロイメントで使用してください。リンクを非表示にするだけなので、登録を無効にするには、[サーバー設定](../configuration/)で`REGISTRATION_DISABLED`を設定してください。Gramps Web API 3.26以降では、この設定によってリンクも非表示になります。
`loginRedirect` | string | ログインしていない状態で、「login」または「register」以外のページに移動したときのリダイレクト先URL
`mapBaseStyleLight` | string | ライトテーマのベースマップに使用するMapLibreスタイルのURL（デフォルト: `https://tiles.openfreemap.org/styles/liberty`）
`mapBaseStyleDark` | string | ダークテーマのベースマップに使用するMapLibreスタイルのURL（デフォルト: `https://tiles.openfreemap.org/styles/dark`）
`mapOhmStyle` | string | OpenHistoricalMapオーバーレイに使用するMapLibreスタイルのURL（デフォルト: `https://www.openhistoricalmap.org/map-styles/main/main.json`）
`mapWikidata` | boolean | falseの場合、[Wikidataの建物](../../user-guide/map/#wikidata-buildings)レイヤーを地図から削除します（デフォルト: true）
