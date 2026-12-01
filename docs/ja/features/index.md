---
title: 機能
description: 'Gramps Web の機能概要：インタラクティブな家系図チャート、地図、タイムライン、AI アシスタント、DNA ツール、コラボレーション、レポート、データエクスポート。'
---

Gramps Web は、共同で系譜調査を行うためのウェブアプリです。[Gramps](https://gramps-project.org/) を基盤として構築されており、同じオープンソースの系譜調査プログラムとデータを共有します。ご自身のサーバーで実行することも、ホスティングプロバイダーを利用することもできます。

<a class="gw-button gw-button--primary" href="#demo">デモを試す</a> <a class="gw-button" href="../install_setup/setup/">始める</a>

## 家系図を探索する
<img src="/features/screenshots/fan.png" alt="7世代の祖先を表示する扇形チャート" width="400" class="align-right" />

### インタラクティブな家系図グラフ

高品質でインタラクティブなグラフィックと、設定可能な世代数を備えた、祖先系図、子孫系図、砂時計グラフ、関係グラフ、または扇形チャートとして家系図を表示できます。

任意の人物にカーソルを合わせると、主要な情報を含むプレビューポップアップが表示され、チャートから詳細ページへ直接移動できます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="1940年代から1970年代までの家族の出来事のタイムライン" width="400" class="align-left" />

### 時系列タイムライン

家系図内のすべての出来事を、ズーム可能な横長のタイムライン上に表示できます。何世紀にもわたってスクロールやズームを行い、特定の人物、またはそのすべての祖先や子孫、あるいは1か所で起きたすべての出来事に絞り込めます。

[タイムライン](../user-guide/timeline/)を参照してください。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="場所が選択され、その写真と出来事が表示されたロンドンの地図" width="400" class="align-right" />

### インタラクティブな地図

家系図内のすべての場所を、検索可能なインタラクティブな地図上に表示できます。場所を作成するときに OpenStreetMap 上で新しい場所を直接検索したり、データベース内の人物を地理的にプロットしたり、地図上で人物の出来事を線で結んで、その人物の生涯をたどったりできます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="OpenHistoricalMap レイヤー上のロンドン。タイムスライダーは1707年に設定されている" width="400" class="align-left" />

### 歴史地図

Gramps のメディアオブジェクトとして保存された歴史地図を、カスタム地図オーバーレイに変換できます。

また、[OpenHistoricalMap](https://www.openhistoricalmap.org/) プロジェクトの歴史的なベクター地図に切り替えることもできます。タイムスライダーを使って、家族の歴史に登場する場所の変遷をたどり、祖先が住んでいた場所や出来事が起きた場所を表示できます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="人物、出来事、メディアを対象とした「Albert」の検索結果" width="400" class="align-right" />

### あらゆる情報を検索

全文検索エンジンは、テキストメモの内容を含むすべての Gramps オブジェクトタイプに対応し、ワイルドカードや論理演算子も利用できます。

より正確な検索には、オブジェクト一覧ビューで、[Gramps オブジェクトクエリ言語](../user-guide/goql/)に基づく高度なフィルターモードを利用できます。テキスト、タグ、プライバシーによるクイックフィルターも用意されています。

人物のページから[外部検索](../user-guide/external-search/)を開くと、FamilySearch、Ancestry、CompGen などのサイトで検索語が入力済みの検索を実行できます。独自のサイトを追加することもできます。

<div style="clear:both;"></div>

## 構築と調査
<img src="/features/screenshots/tree-edit.png" alt="家族を追加するダイアログが表示された編集モードの祖先系図" width="400" class="align-left" />

### チャート上で直接家系図を構築

系図ビューを編集モードに切り替えると、チャートから離れずに家系図を広げられます。すべての人物カードに **+** ボタンが表示され、父、母、子、または配偶者を追加できます。データベース内の既存の人物を関連付けることも、その場で新しい人物を作成することもできます。変更はすぐに保存されます。

[家系図の編集](../user-guide/tree-edit/)を参照してください。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="出生証明書を読み取り、新しい記録を提案するAIアシスタント" width="400" class="align-right" />

### 統合 AI アシスタント

ご自身の言語で家系図について質問し、データに基づいた回答を得られます。

アシスタントは単に検索するだけではありません。一連のツールを使ってデータベースに直接クエリを実行し、人物、出来事、家族、場所をフィルタリングし、人物間の関係を計算します。回答を作成する際に使用しているツールを確認できます。また、長い質問はバックグラウンドタスクとして実行されるため、別のページへ移動して後から戻ることもできます。

アシスタントはオプション機能です。AI モデルプロバイダーとともに、サーバー管理者による[セットアップ](../install_setup/chat/)が必要です。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="11件のマッチングにおける共有DNAセグメントを表示する染色体ブラウザー" width="400" class="align-left" />

### DNA マッチ、染色体ブラウザー、Y-DNA

DNA 検査プロバイダーから DNA マッチデータをアップロードし、家系図と一緒に保存して、インタラクティブな染色体ブラウザーでマッチを表示できます。

生の Y 染色体 SNP データを使用して、人物の可能性が最も高い [Y-DNA ハプログループ](../user-guide/y-dna/)を特定し、推定時期とともに、ヒト Y 染色体系統樹上の父系祖先を表示できます。分析は完全にご自身のサーバー上で実行されるため、第三者にデータが送信されることはありません。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="2人の人物にタグが付けられ、その他の検出された顔が輪郭で示された絵" width="400" class="align-right" />

### 自動顔検出で写真に人物をタグ付け

親族と一緒に、古い家族写真に写る祖先を特定できます。顔は自動的に検出されるため、人物へのタグ付けは2回のクリックで完了します。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="ステータス、優先度、タグを含む調査タスクの一覧" width="400" class="align-left" />

### 統合タスク管理アプリ

Gramps Web には、系譜調査を整理・計画するための統合タスク管理アプリが付属しています。各タスクにステータス、優先度、タグを設定し、リッチテキストの説明で進捗を記録し、調査中に収集したメディアを添付できます。

タスクは Gramps データベースにソースとして保存されるため、系譜データの一部となり、Gramps Desktop でもアクセスして編集できます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="家族写真に写る人物の特定についての記事" width="400" class="align-right" />

### 系譜ブログを標準搭載

写真付きのブログ記事として調査内容をまとめ、親族と共有できます。専用エディターにより、新しい記事を簡単に作成できます。すべてのデータは Gramps データベースに保存されます。

<div style="clear:both;"></div>

## 一緒に作業する
<img src="/features/screenshots/list.png" alt="家系図内の人物一覧" width="400" class="align-left" />

### プライバシーレベルとユーザーアクセス

[記録を非公開に設定](../user-guide/privacy/)できます。対象は1つの名前、出来事のリンク、DNA マッチにまで及びます。また、非公開記録を閲覧できるユーザーを制御できます。最大限のセキュリティを確保するため、非公開記録はデータベース層で除外されます。さらに、ユーザーが追加・編集できる内容も制御できます。

ユーザーはパスワードでサインインできるほか、[OpenID Connect](../install_setup/oidc/) を使用して外部 ID プロバイダー経由でサインインできます。標準で Google と Microsoft に対応し、Keycloak、Authentik、Authelia などのカスタムプロバイダーも利用できます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="人物記録で変更されたフィールドを示すリビジョン" width="400" class="align-right" />

### 完全なリビジョン履歴（元に戻す機能付き）

家系図へのすべての編集が記録されます。トランザクションごとにまとめられた完全な履歴を閲覧し、個々の変更を詳しく確認して、どのフィールドが追加、削除、変更されたかを正確に把握できます。誤りだった場合はトランザクションを元に戻せます。すべてのオブジェクトのページには、誰がいつ変更したかを示す独自のリビジョンタブもあります。

[リビジョン履歴](../user-guide/revisions/)を参照してください。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Gramps Web Sync の項目が表示された Gramps Desktop のツールメニュー" width="300" class="align-left" />

### Gramps Desktop と完全に統合

Gramps Web は [Gramps Desktop](https://gramps-project.org/) と同じデータモデルおよびデータベースを使用します。人物、家族、出来事、場所、リポジトリ、ソース、引用、メディアオブジェクト、メモなど、同じすべての[記録タイプ](https://gramps-project.org/wiki/index.php/Gramps_Data_Model)を閲覧・編集できます。

Gramps Desktop 用の [Gramps Web Sync アドオン](../administration/sync/)を使用すると、データを双方向に同期できるため、Gramps Desktop と Gramps Web の両方で並行して作業できます。

<div style="clear:both;"></div>

## レポートとデータエクスポート
<img src="/features/screenshots/report.png" alt="PDFとして生成された祖先レポート" width="400" class="align-right" />

### 印刷可能なレポートを生成

Gramps Web は Gramps Desktop と同じコアを基盤としているため、デスクトップアプリが対応するほぼすべての[レポート](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports)をブラウザーから直接生成できます。関係グラフや PDF 形式の書籍レポートなどが含まれます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="利用可能なファイル形式の一覧が表示されたエクスポートページ" width="300" class="align-left" />

### ロックインなし：データのインポートとエクスポート

Gramps XML や GEDCOM など、さまざまな形式でデータをインポートできます。また、家系図データ、メディアファイル、ユーザーアカウントなど、すべてのデータをいつでもダウンロードして、バックアップしたり別のサーバーへ移行したりできます。

インポートは、書き込みを行う前にドライランとしてプレビューできます。また、完全なバックアップを家系図に復元できます。

<div style="clear:both;"></div>

## どこでも利用可能
<img src="/features/screenshots/mobile.png" alt="デスクトップとスマートフォンに表示された同じ人物ページ" width="400" class="align-right" />

### あらゆるデバイスで動作

ウェブブラウザーを搭載したあらゆるデバイスで Gramps Web を利用できます。写真のアップロード、記録の作成・編集、次回の家族会で親族に家系図を見せることなどが可能です。

Gramps Web はプログレッシブウェブアプリです。ホーム画面またはデスクトップにインストールすると、ネイティブアプリのように動作します。デスクトップでは、[キーボードショートカット](../user-guide/shortcuts/)を使えば、数回のキー操作でどこへでも移動できます。`?` を押すと、すべてのショートカットが表示されます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="言語選択メニュー" width="300" class="align-left" />

### 完全な多言語対応

Gramps コミュニティによって翻訳された50以上の言語から、任意の言語でインターフェースを利用できます。

<div style="clear:both;"></div>

## その他の機能

- **通知とバックグラウンドタスク** – インポート、エクスポート、レポート、インデックスの再構築をバックグラウンドで実行し、進捗とエラーを1か所に集約します
- **タグ、ブックマーク、履歴** – 色分けされたタグでオブジェクトを整理し、作業中だった場所に戻れます
- **一括編集** – 一覧ビューで複数のオブジェクトを選択して一度に削除したり、重複するオブジェクトを統合したりできます
- **カスタマイズ可能な一覧ビュー** – 表示する列を選択し、テキスト、タグ、プライバシーでフィルタリングできます
- **テキスト認識（OCR）** – メディアギャラリー内のスキャンした文書からテキストを抽出します
- **データ検証** – 家系図に不自然な日付やその他のデータ上の問題がないか確認します
- **暦** – グレゴリオ暦、ユリウス暦、ヘブライ暦、フランス共和暦、ペルシャ暦、イスラム暦、スウェーデン暦で日付を入力できます
- **自分らしくカスタマイズ** – サイト独自の名前、テーマカラー、ホームページのテキストと画像を設定できます

## デモ

デモにログインするには、次のユーザー名とパスワードの組み合わせのいずれかを使用してください。それぞれ Gramps Web のユーザーロールに対応しています。

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

デモは2時間ごとにリセットされるため、行った変更は一時的なものです。

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">デモのログインへ</a>

### 謝辞

このデモは DigitalOcean のご厚意により提供されています。

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOcean 紹介バッジ" /></a>
