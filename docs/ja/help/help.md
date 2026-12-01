---
title: ヘルプを得る
description: Gramps Webについて質問する場所、AIアシスタントからより良い回答を得る方法、問題の報告方法、新機能の提案方法です。
---

Gramps Webで問題が発生した場合やサポートが必要な場合は、以下のいずれかの方法を選択してください。

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">フォーラム</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">バックエンドの問題</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">フロントエンドの問題</a>

まずどこに進めばよいかについては、以下の案内を参照してください。

## 質問する

公式のGramps Discourseフォーラムには、[Gramps Web専用のカテゴリ](https://gramps.discourse.group/c/gramps-web/)があります。Gramps Webについての質問がある場合は、こちらを使用してください。たとえば、以下のような質問です。

- Gramps Webの使用方法に関する質問
- Gramps Webの設定に関する質問
- Gramps Webのデプロイに関するトラブルシューティング
- Gramps Webの改善に関するアイデア
- ...

## AIアシスタントに質問する

ChatGPTやClaudeなどの一般的なAIアシスタントは、Gramps Webについてほとんど知らないことがよくあります。
より良い回答を得るには、質問と一緒に[https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt)へのリンクをアシスタントに提供してください。このファイルにはこのドキュメントのすべてのページが一覧されているため、アシスタントは必要なページを読むことができます。
回答が間違っている可能性もあるため、ドキュメントと照らし合わせて確認してください。

## 問題を報告する

Gramps Webのバグと思われる問題が発生した場合は、GitHub経由で報告してください。

Gramps Webで使用されているコードには、2つの別々のGitHubリポジトリがあります。1つはユーザーインターフェース（&ldquo;フロントエンド&rdquo;）用、もう1つはサーバーコード（&ldquo;バックエンド&rdquo;）用です。

- [フロントエンドの問題](https://github.com/gramps-project/gramps-web/issues)
- [バックエンドの問題](https://github.com/gramps-project/gramps-web-api/issues)


どちらに問題を登録すればよいかわからない場合も、心配せず、2つのうちどちらかを選択してください。必要に応じて、メンテナーが問題を移動できます。

いずれの場合も、報告には必ず以下の情報を含めてください。

- 環境の詳細（例：機密情報を削除したdocker-composeファイル、またはGrampshubなどのホステッド版を使用しているか、DigitalOceanなどの事前設定済みイメージを使用しているか）
- バージョン情報。取得するには、Gramps Webの設定ページにある「システム情報」タブを開き、ボックス内の値をコピーして貼り付けてください。次のような内容になっているはずです。

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## 機能強化を提案する

今後の改善に関する一般的なアイデアや議論については、[フォーラム](https://gramps.discourse.group/c/gramps-web/)で自由にディスカッションを開始してください。また、特定の機能がすでに計画されているか、開発中であるかを確認するため、問題のページ（上記のリンクを参照）を確認することもできます。

範囲が限定された具体的な機能強化については、適切なフロントエンドまたはバックエンドのGithubリポジトリで、機能リクエストとして直接issueを登録してください。
