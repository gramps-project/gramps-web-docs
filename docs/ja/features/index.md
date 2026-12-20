---
title: 機能
description: 'Gramps Webの機能の概要：インタラクティブな家系図チャート、地図、タイムライン、AIアシスタント、DNAツール、共同作業、レポート、データエクスポート。'
---

Gramps Webは、共同で系譜を研究するためのウェブアプリです。[Gramps](https://gramps-project.org/)を基盤として構築されており、同じオープンソースの系譜プログラムと同じデータを使用します。ご自身のサーバーで実行することも、ホスティングプロバイダーを利用することもできます。

<a class="gw-button gw-button--primary" href="#demo">デモを試す</a> <a class="gw-button" href="../install_setup/setup/">始める</a>

## 家系図を探索する
<img src="/features/screenshots/fan.png" alt="7世代の祖先を示す扇形チャート" width="400" class="align-right" />

### インタラクティブな家系図グラフ

高品質なインタラクティブグラフィックと世代数の設定機能を備えた、祖先系図、子孫系図、砂時計グラフ、関係グラフ、扇形チャート、または共通の時間軸上に表示する寿命グラフとして、家系図をたどれます。

人物にカーソルを合わせると主要な事実をまとめたプレビューカードが表示され、チャートから詳細ページへ直接移動できます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="1940年代から1970年代までの家族の出来事のタイムライン" width="400" class="align-left" />

### 年代順のタイムライン

家系図内のすべての出来事を、ズーム可能な横方向のタイムラインに表示します。何世紀にもわたってスクロールやズームを行い、1人の人物、そのすべての祖先または子孫、あるいは1つの場所で起きたすべての出来事に絞り込めます。

[タイムライン](../user-guide/timeline/)をご覧ください。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="場所が選択され、その写真と出来事が表示されているロンドンの地図" width="400" class="align-right" />

### インタラクティブな地図

家系図内のすべての場所を、検索可能なインタラクティブマップに表示します。場所を作成する際にOpenStreetMapで新しい場所を直接検索したり、データベース内の人物を地理的にプロットしたり、1人の人物の出来事を地図上の線で結んで生涯をたどったり、家族の出来事が集中している場所をヒートマップで確認したりできます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="OpenHistoricalMapレイヤー上のロンドン。タイムスライダーは1707年に設定されています" width="400" class="align-left" />

### 歴史地図

Grampsのメディアオブジェクトとして保存された歴史地図を、カスタムマップオーバーレイに変換します。

[OpenHistoricalMap](https://www.openhistoricalmap.org/)プロジェクトの歴史的なベクター地図に切り替えることもできます。タイムスライダーを使って家族の歴史に登場する場所の変遷をたどり、祖先が暮らしていた場所や出来事が起きた場所を表示できます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="人物、出来事、メディアを対象とした「Albert」の検索結果" width="400" class="align-right" />

### あらゆるものを検索

全文検索エンジンは、テキストノートの内容を含むすべてのGrampsオブジェクトタイプを対象とし、ワイルドカードと論理演算子をサポートしています。

正確なクエリを作成するには、オブジェクト一覧ビューで、[Gramps Object Query Language](../user-guide/goql/)に基づく高度なフィルターモードを使用できます。テキスト、タグ、プライバシーによるクイックフィルターも利用できます。

人物のページから[外部検索](../user-guide/external-search/)を開くと、FamilySearch、Ancestry、CompGenなどのサイトで、あらかじめ入力された検索を実行できます。独自のサイトを追加することもできます。

<div style="clear:both;"></div>

## 構築と調査
<img src="/features/screenshots/tree-edit.png" alt="家族を追加するダイアログが表示された編集モードの祖先系図" width="400" class="align-left" />

### チャート上で直接家系図を構築

系図ビューを編集モードに切り替え、チャートから離れずに家系図を広げられます。各人物カードには**+**ボタンが表示され、父、母、子、配偶者を追加できます。データベースにすでに存在する人物を関連付けることも、その場でまったく新しい人物を作成することもできます。変更はすぐに保存されます。

[家系図の編集](../user-guide/tree-edit/)をご覧ください。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="出生証明書を読み取り、新しい記録を提案するAIアシスタント" width="400" class="align-right" />

### AIアシスタントを統合

ご自身の言語で家系図について質問し、データに基づく回答を得られます。

アシスタントは単に検索するだけではありません。一連のツールを使ってデータベースを直接照会し、人物、出来事、家族、場所をフィルタリングしたり、個人間の関係を計算したりします。回答を作成する際に使用しているツールを確認でき、長い質問はバックグラウンドタスクとして実行されるため、別のページに移動して後から戻ることもできます。

アシスタントは任意の機能であり、AIモデルプロバイダーとともに[サーバー管理者が設定](../install_setup/chat/)する必要があります。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="11件のマッチングにおける共有DNAセグメントを示す染色体ブラウザー" width="400" class="align-left" />

### DNAマッチ、染色体ブラウザー、Y-DNA

DNA検査プロバイダーからDNAマッチデータをアップロードし、家系図と併せて保存して、インタラクティブな染色体ブラウザーでマッチを表示できます。

生のY染色体SNPデータを使用して、人物の可能性が最も高い[Y-DNAハプログループ](../user-guide/y-dna/)を判定し、推定時期とともに人類のY染色体系統樹上の父系祖先を表示できます。解析はすべてご自身のサーバー上で実行され、第三者にデータが送信されることはありません。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="2人にタグが付けられ、その他の顔が輪郭表示された写真" width="400" class="align-right" />

### 自動顔検出で写真内の人物にタグを付ける

親族と一緒に、古い家族写真の中の祖先を特定できます。顔は自動的に検出されるため、人物へのタグ付けは2回のクリックで完了します。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="ステータス、優先度、タグが表示された調査タスクの一覧" width="400" class="align-left" />

### タスク管理アプリを統合

Gramps Webには、系譜調査を整理・計画するためのタスク管理アプリが統合されています。タスクを一覧またはボードとして表示し、それぞれにステータス、優先度、タグを設定し、リッチテキストの説明で進捗を記録し、調査中に集めたメディアを添付できます。

タスクはGrampsデータベース内の資料として保存されるため、系譜データの一部となり、Gramps Desktopからもアクセスして編集できます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="家族写真に写っている人物の特定についての記事" width="400" class="align-right" />

### 系譜ブログを搭載

写真付きのブログ記事として調査をまとめ、親族と共有できます。専用エディターにより、新しい記事を簡単に作成できます。すべてのデータはGrampsデータベースに保存されます。

<div style="clear:both;"></div>

## 共同作業
<img src="/features/screenshots/list.png" alt="家系図内の人物一覧" width="400" class="align-left" />

### プライバシーレベルとユーザーアクセス

[記録を非公開に設定](../user-guide/privacy/)できます。単一の名前、出来事のリンク、DNAマッチに至るまで非公開に設定でき、非公開記録の閲覧を許可するユーザーを管理できます。非公開記録は最大限のセキュリティを確保するため、データベース層でフィルタリングされます。さらに、ユーザーが追加・編集できる内容も管理できます。

ユーザーはパスワードでサインインするか、[OpenID Connect](../install_setup/oidc/)を使用して外部IDプロバイダー経由でサインインできます。GoogleとMicrosoftは標準で利用でき、Keycloak、Authentik、Autheliaなどのカスタムプロバイダーにも対応しています。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="人物記録で変更されたフィールドを示すリビジョン" width="400" class="align-right" />

### 完全な変更履歴と元に戻す機能

家系図へのすべての編集が記録されます。トランザクションごとにまとめられた完全な履歴を参照し、個々の変更を詳しく確認して、追加、削除、変更されたフィールドを正確に把握できます。誤りだった場合は、トランザクションを元に戻せます。すべてのオブジェクトのページには独自のリビジョンタブもあり、誰がいつ変更したかを確認できます。

[変更履歴](../user-guide/revisions/)をご覧ください。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Gramps Web Syncの項目が表示されたGramps Desktopのツールメニュー" width="300" class="align-left" />

### Gramps Desktopと完全に統合

Gramps Webは[Gramps Desktop](https://gramps-project.org/)と同じデータモデルおよびデータベースを使用します。人物、家族、出来事、場所、リポジトリ、資料、出典、メディアオブジェクト、ノートなど、同じ[記録タイプ](https://gramps-project.org/wiki/index.php/Gramps_Data_Model)をすべて閲覧・編集できます。

Gramps Desktop用の[Gramps Web Syncアドオン](../administration/sync/)を使用すると、データを双方向に同期できます。そのため、Gramps DesktopとGramps Webを並行して使い続けられます。

<div style="clear:both;"></div>

## レポートとデータエクスポート
<img src="/features/screenshots/report.png" alt="PDFとして生成された祖先レポート" width="400" class="align-right" />

### 印刷可能なレポートを生成

Gramps WebはGramps Desktopと同じコアを基盤としているため、デスクトップアプリがサポートするほぼすべての[レポート](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports)をブラウザーから直接生成できます。関係グラフやPDF形式のブックレポートなどにも対応しています。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="利用可能なファイル形式の一覧が表示されたエクスポートページ" width="300" class="align-left" />

### ロックインなし：データのインポートとエクスポート

Gramps XMLやGEDCOMなど、さまざまな形式でデータをインポートできます。また、家系図データ、メディアファイル、ユーザーアカウントを含むすべてのデータを、バックアップや別のサーバーへの移行のためにいつでもダウンロードできます。

インポートは、何も書き込む前にドライランとしてプレビューできます。また、完全なバックアップを家系図に復元することもできます。

<div style="clear:both;"></div>

## どこでも利用
<img src="/features/screenshots/mobile.png" alt="デスクトップとスマートフォンに表示された同じ人物ページ" width="400" class="align-right" />

### あらゆるデバイスで動作

ウェブブラウザーを搭載したあらゆるデバイスでGramps Webを利用できます。写真をアップロードしたり、記録を作成・編集したり、次の家族の集まりで親族に家系図を見せたりできます。

Gramps Webはプログレッシブウェブアプリです。ホーム画面やデスクトップにインストールすると、ネイティブアプリのように動作します。デスクトップでは、[キーボードショートカット](../user-guide/shortcuts/)を使えば数回のキー操作でどこへでも移動できます。`?`を押すとすべてのショートカットが表示されます。

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="言語選択メニュー" width="300" class="align-left" />

### 完全な多言語対応

Grampsコミュニティによって翻訳された50以上の言語から、任意の言語でインターフェースを使用できます。

<div style="clear:both;"></div>

## その他の機能

- **通知とバックグラウンドタスク** – インポート、エクスポート、レポート、インデックスの再構築をバックグラウンドで実行し、進捗とエラーを1か所に集約します
- **タグ、ブックマーク、履歴** – 色分けされたタグでオブジェクトを整理し、作業していた場所に戻れます
- **一括編集** – 一覧ビューで複数のオブジェクトを選択して一度に削除したり、重複するオブジェクトを統合したりできます
- **カスタマイズ可能な一覧ビュー** – 表示する列を選択し、テキスト、タグ、プライバシーでフィルタリングできます
- **テキスト認識（OCR）** – メディアギャラリー内のスキャンした文書からテキストを抽出します
- **データ検証** – 家系図に不自然な日付やその他のデータ上の問題がないか確認します
- **カレンダー** – グレゴリオ暦、ユリウス暦、ヘブライ暦、フランス革命暦、ペルシャ暦、イスラム暦、スウェーデン暦の日付を入力できます
- **自分らしくカスタマイズ** – サイト名、テーマカラー、ホームページのテキストと画像を独自に設定できます

## デモ

デモにログインするには、次のユーザー名とパスワードの組み合わせのいずれかを使用してください。それぞれGramps Webのユーザーロールの1つに対応しています。

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

デモは2時間ごとにリセットされるため、行った変更は一時的なものです。

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">デモのログインへ</a>

### 謝辞

このデモはDigitalOceanのご厚意により提供されています。

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOcean紹介バッジ" /></a>
