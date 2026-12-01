---
title: ヘルプを得る
description: Gramps Web に関する質問先、問題の報告方法、新機能の提案方法について説明します。
---

Gramps Web の使用中に問題が発生した場合やヘルプが必要な場合は、次のいずれかの方法をお選びください。

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">フォーラム</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">バックエンドの問題</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">フロントエンドの問題</a>

まずどこに問い合わせればよいかについては、以下のガイダンスをご覧ください。

## 質問する

公式の Gramps Discourse フォーラムには、[Gramps Web 専用のカテゴリ](https://gramps.discourse.group/c/gramps-web/)があります。Gramps Web について質問がある場合は、たとえば次のような内容を投稿してください。

- Gramps Web の使用方法に関する質問
- Gramps Web の設定に関する質問
- Gramps Web のデプロイに関するトラブルシューティング
- Gramps Web の改善に関するアイデア
- ...

## 問題を報告する

Gramps Web のバグと思われる問題が発生した場合は、GitHub を通じて報告してください。

Gramps Web で使用されるコードには、2つの別個の GitHub リポジトリがあります。1つはユーザーインターフェース（&ldquo;フロントエンド&rdquo;）用、もう1つはサーバーコード（&ldquo;バックエンド&rdquo;）用です。

- [フロントエンドの問題](https://github.com/gramps-project/gramps-web/issues)
- [バックエンドの問題](https://github.com/gramps-project/gramps-web-api/issues)


どちらに問題を登録すればよいかわからない場合も、心配する必要はありません。2つのうちどちらかを選んでください。必要に応じて、メンテナーが問題を移管できます。

いずれの場合も、報告には必ず次の情報を含めてください。

- 環境の詳細（例：機密情報を削除した docker-compose ファイル、または Grampshub などのホスティング版を使用しているか、DigitalOcean などの事前設定済みイメージを使用しているか）
- バージョン情報。取得するには、Gramps Web の［設定］ページにある［システム情報］タブを開き、ボックス内の値をコピーして貼り付けてください。次のような内容です。

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## 機能改善を提案する

将来の改善に関する一般的なアイデアや議論については、[フォーラム](https://gramps.discourse.group/c/gramps-web/)で気軽にディスカッションを開始してください。また、特定の機能がすでに計画されているか、作業中であるかを確認するために、課題ページ（上記のリンクを参照）を確認することもできます。

範囲が限定された具体的な機能改善については、適切なフロントエンドまたはバックエンドの Github リポジトリで、機能リクエストとして直接課題を登録してください。
