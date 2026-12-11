---
title: ヘルプを得る
description: Gramps Web について質問する場所、AI アシスタントからより良い回答を得る方法、問題の報告方法、新機能の提案方法です。
---

Gramps Web で問題が発生した場合やサポートが必要な場合は、以下のいずれかの方法を選択してください。

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">フォーラム</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">バックエンドの問題</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">フロントエンドの問題</a>

まずどこに問い合わせればよいかについては、以下のガイダンスを参照してください。

## 質問する

公式の Gramps Discourse フォーラムには、[Gramps Web 専用のカテゴリ](https://gramps.discourse.group/c/gramps-web/)があります。Gramps Web について質問がある場合は、こちらを利用してください。たとえば、次のような質問です。

- Gramps Web の使用方法に関する質問
- Gramps Web の設定に関する質問
- Gramps Web のデプロイに関するトラブルシューティング
- Gramps Web の改善に関するアイデア
- ...

## AI アシスタントに質問する

Gramps Web で [AI アシスタント](../../user-guide/chat/) が有効になっている場合は、Gramps Web での操作方法を直接尋ねることができます。AI アシスタントは、このドキュメントを読んで質問に回答します（Gramps Web API 3.27 以降）。

ChatGPT や Claude などの一般的な AI アシスタントは、Gramps Web についてほとんど知らないことがよくあります。
より良い回答を得るには、質問と一緒に [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) のリンクをアシスタントに提示してください。このリンクにはこのドキュメントのすべてのページが一覧表示されているため、アシスタントは必要なページを読むことができます。
回答が間違っている可能性もあるため、ドキュメントと照らし合わせて確認してください。

## 問題を報告する

Gramps Web のバグと思われる問題が発生した場合は、GitHub から報告してください。

Gramps Web で使用されるコードには、2 つの別々の GitHub リポジトリがあります。1 つはユーザーインターフェース（&ldquo;フロントエンド&rdquo;）用、もう 1 つはサーバーコード（&ldquo;バックエンド&rdquo;）用です。

- [フロントエンドの問題](https://github.com/gramps-project/gramps-web/issues)
- [バックエンドの問題](https://github.com/gramps-project/gramps-web-api/issues)


どこに問題を登録すればよいかわからない場合でも、心配する必要はありません。2 つのうちどちらかを選択してください。必要に応じて、メンテナーが問題を移動できます。

いずれの場合も、報告には必ず次の情報を含めてください。

- 環境の詳細（たとえば、機密情報を伏せた docker-compose ファイル、または Grampshub などのホステッド版を使用しているか、DigitalOcean などの事前設定済みイメージを使用しているか）
- バージョン情報。取得するには、Gramps Web の設定ページにある「システム情報」タブを開き、ボックス内の値をコピーして貼り付けてください。内容は次のようになります。

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## 機能改善を提案する

今後の改善に関する一般的なアイデアや議論については、[フォーラム](https://gramps.discourse.group/c/gramps-web/)で気軽にディスカッションを開始してください。また、特定の機能がすでに計画されているか、作業中であるかを確認するために、問題のページ（上記のリンクを参照）を確認することもおすすめします。

範囲が限定された具体的な機能改善については、適切なフロントエンドまたはバックエンドの Github リポジトリで、機能リクエストとして直接 issue を作成してください。
