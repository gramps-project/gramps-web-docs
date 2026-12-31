---
title: サーバー設定
description: 設定ファイルまたは環境変数を使用して Gramps Web サーバーを設定する方法、すべてのオプション一覧、および例です。
---

デフォルトの Docker イメージを使用する場合、必要な設定はすべてブラウザーから行えます。ただし、デプロイ方法によっては、サーバー設定をカスタマイズする必要があります。

このページでは、設定を変更するすべての方法と、存在するすべての設定オプションを一覧にしています。


## 設定ファイルと環境変数

設定には、設定ファイルまたは環境変数を使用できます。

[Docker Compose ベースのセットアップ](../deployment/)を使用する場合は、`grampsweb:` ブロックの `volumes:` キーの下に次のリスト項目を追加して、設定ファイルを含めることができます。

```yaml
      - /path/to/config.cfg:/app/config/config.cfg
```
ここで、`/path/to/config.cfg` はサーバーのファイルシステム上の設定ファイルへのパスです（右辺はコンテナー内のパスを指しており、変更してはいけません）。

環境変数を使用する場合は、

- すべての設定名に `GRAMPSWEB_` を付けて、環境変数名にします
- 入れ子になった辞書設定には、二重アンダースコアを使用します。たとえば、`GRAMPSWEB_THUMBNAIL_CACHE_CONFIG__CACHE_DEFAULT_TIMEOUT` は、`THUMBNAIL_CACHE_CONFIG['CACHE_DEFAULT_TIMEOUT']` 設定オプションの値を設定します

環境を介して設定されたオプションは、設定ファイル内のものより優先されることに注意してください。両方が存在する場合は、環境変数が「勝ちます」。

:::caution[接頭辞なしの環境変数は非推奨です]
歴史的な理由により、いくつかの設定（`TREE`、`SECRET_KEY`、`USER_DB_URI`、`POSTGRES_USER`、`POSTGRES_PASSWORD`、`MEDIA_BASE_DIR`、`SEARCH_INDEX_DIR`、`EMAIL_HOST`、`EMAIL_PORT`、`EMAIL_HOST_USER`、`EMAIL_HOST_PASSWORD`、`DEFAULT_FROM_EMAIL`、`BASE_URL`、`STATIC_PATH`）は、`GRAMPSWEB_` 接頭辞なしの環境変数でも設定できます。これは非推奨であり、起動時に警告がログに記録され、将来のリリースでは機能しなくなります。常に接頭辞付きの形式を使用してください。たとえば、`TREE` ではなく `GRAMPSWEB_TREE` を使用します。

これは環境変数にのみ関係します。設定ファイルでは、設定名は常に接頭辞なしで使用します。
:::

:::tip[非推奨オプションの確認]
サーバーが依然として依存している非推奨の設定オプション（接頭辞なしの環境変数、`SEARCH_INDEX_DIR`、`EMAIL_USE_TLS` など）は、起動時に警告としてログに記録されます。Gramps Web API 3.22 以降では、管理者としてログインしている場合、これらのオプションは置換後の設定およびサポートが削除されるバージョンとともに、**システム情報**ページの上部（上部アプリバーのユーザーアイコンからアクセス可能）にも表示されます。

旧バージョンの初回起動ウィザードがデータベースに保存したメール設定とベース URL も、ここに一覧表示されます。保存されている値を設定に指定してください。一致すると警告は表示されなくなります。
:::

## 既存の設定
次の設定オプションがあります。

### 必須設定

Key | Description
----|-------------
`TREE` | 使用する家系図データベースの名前です。`gramps -l` で使用可能な家系図を表示できます。この名前の家系図が存在しない場合は、新しい空の家系図が作成されます。
`SECRET_KEY` | Flask の秘密鍵です。この秘密情報を公開してはいけません。変更すると、すべてのアクセストークンが無効になります。
`USER_DB_URI` | ユーザーデータベースのデータベース URL です。SQLAlchemy と互換性のある URL を使用できます。
`CELERY_CONFIG` | Celery バックグラウンドタスクキューの設定です。本番環境では、稼働中の Celery ワーカーとともに必須です。これがない場合、長時間のタスクによってサーバーがブロックされ、完了前に強制終了される可能性があります。開発または Gramps Web の試用の場合にのみ省略できます。少なくとも `GRAMPSWEB_CELERY_CONFIG__broker_url` と `GRAMPSWEB_CELERY_CONFIG__result_backend` を設定してください。たとえば `redis://grampsweb_redis:6379/0` を指定します。すべての設定については [Celery](https://docs.celeryq.dev/en/stable/userguide/configuration.html) を参照してください。

:::note
次のコマンドなどで安全な秘密鍵を生成できます。

```
python3 -c "import secrets;print(secrets.token_urlsafe(32))"
```
:::

### オプション設定

Key | Description
----|-------------
`MEDIA_BASE_DIR` | メディアファイルのベースディレクトリとして使用するパスです。Gramps で設定されたメディアベースディレクトリを上書きします。[S3](../s3/)を使用する場合は、`s3://<bucket_name>` の形式でなければなりません。
`TREE_ID` | シングルツリーモード（`TREE` が `*` に設定されていない場合）で使用する家系図データベースのディレクトリ名です。設定すると、サーバーは表示名ではなくディレクトリ名で家系図を識別するため、名前変更に対してより堅牢になります。API 経由で家系図の名前を変更する場合は必須です。ディレクトリ名は `GET /api/trees/-` の `id` フィールドで確認できます。
`SEARCH_INDEX_DB_URI` | 検索インデックスのデータベース URL です。バックエンドとして使用できるのは `sqlite` または `postgresql` のみです。デフォルトは `sqlite:///indexdir/search_index.db` で、スクリプトが実行されるパスを基準とした `indexdir` フォルダー内に SQLite ファイルを作成します。
`SEARCH_INDEX_DIR` | **非推奨**（代わりに `SEARCH_INDEX_DB_URI` を使用してください）。検索インデックスを含むディレクトリです。`SEARCH_INDEX_DB_URI` が未設定の状態で設定すると、検索インデックス URL は `sqlite:///<SEARCH_INDEX_DIR>/search_index.db` として導出されます。
`STATIC_PATH` | 静的ファイル（静的 Web フロントエンドなど）を提供するパスです。
`BASE_URL` | API に到達できるベース URL です（例: `https://mygramps.mydomain.com/`）。正しいパスワードリセットリンクを作成するためなどに必要です。Web Push には、パブリックに到達可能な HTTPS URL も必要です。デフォルトの `http://localhost/` では Web Push が無効になります。環境変数を介してこの設定を行う場合は、`GRAMPSWEB_BASE_URL` を使用してください。
`CORS_ORIGINS` | CORS リクエストを許可するオリジンです。デフォルトではすべて拒否されます。任意のドメインからのリクエストを許可するには `"*"` を使用します。
`EMAIL_HOST` | SMTP サーバーのホストです（パスワードリセットメールの送信などに使用します）。
`EMAIL_PORT` | SMTP サーバーのポートです。デフォルトは 465 です。
`EMAIL_HOST_USER` | SMTP サーバーのユーザー名です。
`EMAIL_HOST_PASSWORD` | SMTP サーバーのパスワードです。
`EMAIL_USE_TLS` | **非推奨**（代わりに `EMAIL_USE_SSL` または `EMAIL_USE_STARTTLS` を使用してください）。メール送信に TLS を使用するかどうかを示すブール値です。デフォルトは `True` です。STARTTLS を使用する場合は、これを `False` に設定し、25 以外のポートを使用してください。
`EMAIL_USE_SSL` | SMTP に暗黙的な SSL/TLS を使用するかどうかを示すブール値です（v3.6.0 以降）。`EMAIL_USE_TLS` が明示的に設定されていない場合のデフォルトは `True` です。通常はポート 465 と組み合わせて使用します。
`EMAIL_USE_STARTTLS` | SMTP に明示的な STARTTLS を使用するかどうかを示すブール値です（v3.6.0 以降）。デフォルトは `False` です。通常はポート 587 または 25 と組み合わせて使用します。
`DEFAULT_FROM_EMAIL` | 自動送信メールの「From」アドレスです。
`WELCOME_LINK_EXPIRY_DAYS` | 新しいユーザーへの[ウェルカムメール](../../administration/users/#invite-users)内のリンクが有効な日数です（v3.27.0 以降）。デフォルトは `7` です。
`THUMBNAIL_CACHE_CONFIG` | サムネイルキャッシュの設定を含む辞書です。使用可能な設定については [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) を参照してください。
`REQUEST_CACHE_CONFIG` | リクエストキャッシュの設定を含む辞書です。使用可能な設定については [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) を参照してください。
`PERSISTENT_CACHE_CONFIG` | 永続キャッシュ（テレメトリなどに使用）の設定を含む辞書です。使用可能な設定については [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) を参照してください。
`REPORT_DIR` | Gramps レポートの実行結果を保存する一時ディレクトリです。
`EXPORT_DIR` | Gramps データベースのエクスポート結果を保存する一時ディレクトリです。
`BACKUP_DIR` | [バックアップ](../../administration/backups/)を家系図ごとのサブディレクトリに保存するディレクトリです（v3.24.0 以降）。未設定（デフォルト）の場合、サーバーにバックアップを保存することはできませんが、アップロードしたファイルから復元することはできます。Docker ボリュームなどの永続的な場所を使用し、できればその場所自体をバックアップするか、別の場所と同期してください。
`BACKUP_KEEP` | 家系図ごとに保持する保存済みバックアップの数です。新しいバックアップが作成されると、古いものが削除されます（v3.24.0 以降）。デフォルトは `5` です。
`RATE_LIMIT_BACKUP` | 家系図ごとのバックアップ作成に対するレート制限です（v3.24.0 以降）。デフォルトは `"10 per day"` です。
`RATE_LIMIT_MEDIA_ARCHIVE` | エクスポートページでメディアアーカイブを作成する際のレート制限です。デフォルトは `"1 per hour"` です。
`REGISTRATION_DISABLED` | `True` の場合、新しいユーザー登録を禁止します（デフォルトは `False`）。Gramps Web API 3.26 以降では、ログインページの登録リンクも非表示になります。
`PROXY_FIX_X_FOR` | Gramps Web の前段にある、信頼するリバースプロキシの数です（v3.26.0 以降）。単一のリバースプロキシの背後で使用する場合は `1` に設定すると、レート制限がすべてのユーザーに対して一括で適用されず、クライアントごとに適用されます。デフォルトは `0` です。サーバーがこれらのプロキシ経由でのみ到達可能な場合に限り設定してください。
`DISABLE_TELEMETRY` | `True` の場合、統計テレメトリを無効にします（デフォルトは `False`）。詳細については[テレメトリ](../telemetry/)を参照してください。
`PILLOW_MAX_IMAGE_PIXELS` | 処理可能な画像に含められるピクセル数を示す `PIL.Image.MAX_IMAGE_PIXELS` パラメーターを設定します。詳細については [docs](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS) を参照してください。
`MAX_THUMBNAIL_FILE_BYTES` | サムネイルのファイルサイズにハード上限を設定します。デフォルトは `50 * 1024 * 1024`（50 MB）です。値を増やすとメモリ使用量が大幅に増加し、大きなファイルをメモリ上で展開した場合に、メモリ不足によるクラッシュやデータ損失につながる可能性があります。


:::note
設定に環境変数を使用する場合、`EMAIL_USE_SSL` などのブール値オプションは、文字列 `true` または `false`（大文字と小文字を区別します）でなければなりません。
:::

### PostgreSQL データベースの設定

[PostgreSQL データベース](../postgres/)で SharedPostgreSQL アドオンを使用して家系図をホストする場合、これらの設定が必要です。

Key | Description
----|-------------
`POSTGRES_USER` | データベース接続のユーザー名です。
`POSTGRES_PASSWORD` | データベースユーザーのパスワードです。


### 複数の家系図をホストする場合に関連する設定

[複数の家系図をホストする](../multi-tree/)場合、次の設定が関連します。


Key | Description
----|-------------
`MEDIA_PREFIX_TREE` | 各家系図のメディアファイルに個別のサブフォルダーを使用するかどうかを示すブール値です。デフォルトは `False` ですが、マルチツリー構成では `True` の使用を強く推奨します。
`NEW_DB_BACKEND` | 新しく作成する家系図に使用するデータベースバックエンドです。`sqlite` または `sharedpostgresql` のいずれかでなければなりません。デフォルトは `sqlite` です。`postgresql` も引き続き受け付けられますが、Gramps Web API 4.0 で PostgreSQL バックエンドが削除されるため非推奨です。
`POSTGRES_HOST` | SharedPostgreSQL バックエンドを使用するマルチツリー構成で、新しい家系図を作成する際に使用する PostgreSQL サーバーのホスト名です。
`POSTGRES_PORT` | SharedPostgreSQL バックエンドを使用するマルチツリー構成で、新しい家系図を作成する際に使用する PostgreSQL サーバーのポートです。


### OIDC 認証の設定

外部プロバイダーによる OpenID Connect（OIDC）認証を使用する場合、これらの設定が必要です。詳細なセットアップ手順と例については、[OIDC 認証](../oidc/)を参照してください。

Key | Description
----|-------------
`OIDC_ENABLED` | OIDC 認証を有効にするかどうかを示すブール値です。デフォルトは `False` です。
`OIDC_ISSUER` | OIDC プロバイダーの発行者 URL です（カスタム OIDC プロバイダー用）。
`OIDC_CLIENT_ID` | OAuth クライアント ID です（カスタム OIDC プロバイダー用）。
`OIDC_CLIENT_SECRET` | OAuth クライアント秘密鍵です（カスタム OIDC プロバイダー用）。
`OIDC_NAME` | プロバイダーのカスタム表示名です。デフォルトは "OIDC" です。
`OIDC_SCOPES` | OAuth スコープです。デフォルトは "openid email profile" です。
`OIDC_USERNAME_CLAIM` | ユーザー名に使用するクレームです。デフォルトは "preferred_username" です。
`OIDC_OPENID_CONFIG_URL` | オプションです。標準の `/.well-known/openid-configuration` を使用しない場合の OpenID Connect 設定エンドポイントの URL です。
`OIDC_PKCE` | PKCE を使用するかどうかを示すブール値です。未設定の場合、プロバイダーのディスカバリードキュメントに `S256` が記載されているときに PKCE が使用されます。[PKCE](../oidc/#pkce)を参照してください。
`OIDC_DISABLE_LOCAL_AUTH` | ローカルのユーザー名/パスワード認証を無効にするかどうかを示すブール値です。デフォルトは `False` です。
`OIDC_AUTO_REDIRECT` | プロバイダーが 1 つだけ設定されている場合に、OIDC へ自動的にリダイレクトするかどうかを示すブール値です。デフォルトは `False` です。
`OIDC_ALLOWED_REDIRECT_URIS` | ネイティブアプリがログイン結果を受け取ることのできる `https` URI のリストです（v3.26.0 以降）。環境変数では JSON リストとして設定します。デフォルトは空です。ネイティブアプリのドキュメントで要求されている場合にのみ必要です。[ネイティブアプリ](../oidc/#native-apps)を参照してください。

#### 組み込み OIDC プロバイダー

組み込みプロバイダー（Google、Microsoft）には、次の設定を使用します。

Key | Description
----|-------------
`OIDC_GOOGLE_CLIENT_ID` | Google OAuth のクライアント ID です。
`OIDC_GOOGLE_CLIENT_SECRET` | Google OAuth のクライアント秘密鍵です。
`OIDC_MICROSOFT_CLIENT_ID` | Microsoft OAuth のクライアント ID です。
`OIDC_MICROSOFT_CLIENT_SECRET` | Microsoft OAuth のクライアント秘密鍵です。
`OIDC_GOOGLE_PKCE` | Google の PKCE 設定です。[PKCE](../oidc/#pkce)を参照してください。
`OIDC_MICROSOFT_PKCE` | Microsoft の PKCE 設定です。[PKCE](../oidc/#pkce)を参照してください。

#### OIDC ロールマッピング

これらの設定により、ID プロバイダーの OIDC グループ/ロールを Gramps Web ユーザーロールにマッピングできます。

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | ユーザーのグループ/ロールを含む OIDC トークン内のクレーム名です。デフォルトは "groups" です。
`OIDC_GROUP_ADMIN` | Gramps の「Admin」ロールにマッピングする、OIDC プロバイダーのグループ/ロール名です。
`OIDC_GROUP_OWNER` | Gramps の「Owner」ロールにマッピングする、OIDC プロバイダーのグループ/ロール名です。
`OIDC_GROUP_EDITOR` | Gramps の「Editor」ロールにマッピングする、OIDC プロバイダーのグループ/ロール名です。
`OIDC_GROUP_CONTRIBUTOR` | Gramps の「Contributor」ロールにマッピングする、OIDC プロバイダーのグループ/ロール名です。
`OIDC_GROUP_MEMBER` | Gramps の「Member」ロールにマッピングする、OIDC プロバイダーのグループ/ロール名です。
`OIDC_GROUP_GUEST` | Gramps の「Guest」ロールにマッピングする、OIDC プロバイダーのグループ/ロール名です。

### AI 機能専用の設定

AI チャットを使用する場合、これらの設定が必要です。詳細については、[AI チャットの設定](../chat/)を参照してください。

:::note
セマンティック検索用の `VECTOR_EMBEDDING_MODEL`、`VECTOR_EMBEDDING_BASE_URL`、`VECTOR_EMBEDDING_API_KEY` 設定は、セマンティック検索が削除された Gramps Web API 3.25 以降では無視されます。AI チャットに必要なのは `LLM_MODEL` のみです。
:::

Key | Description
----|-------------
`LLM_BASE_URL` | OpenAI 互換チャット API のベース URL です。デフォルトは `None` で、OpenAI API が使用されます。
`LLM_MODEL` | OpenAI 互換チャット API に使用するモデルです。未設定（デフォルト）の場合、チャットは無効になります。v3.6.0 以降、AI アシスタントはツール呼び出し機能を備えた Pydantic AI を使用します。
`LLM_MAX_OUTPUT_TOKENS` | 1 回の応答でモデルが生成できるトークンの最大数です。デフォルトでは未設定で、モデルサーバーに制限が委ねられます。独自の制限を持たないモデルサーバーで、応答が無限に続く可能性がある場合に便利です。
`LLM_MAX_REQUESTS` | 1 つの質問に対するモデルへのリクエストの最大数です。デフォルトは 15 です。[質問ごとの制限](../chat/#limits-per-question)を参照してください。
`LLM_MAX_TOKENS` | 1 つの質問に対するすべてのリクエストで使用できる、入力と出力を合わせたトークンの最大数です。デフォルトは 200000 です。[質問ごとの制限](../chat/#limits-per-question)を参照してください。
`LLM_MAX_CONTEXT_LENGTH` | LLM に提供する家系図コンテキストの文字数制限です。デフォルトは 50000 です。
`LLM_SYSTEM_PROMPT` | LLM チャットアシスタントのカスタムシステムプロンプトです（v3.6.0 以降）。未設定の場合、系譜に最適化されたデフォルトのプロンプトが使用されます。
`LLM_VISION` | ユーザーが質問に画像を添付できるかどうかを示すブール値です（v3.26.0 以降）。モデルが画像を受け付ける場合にのみ有効にしてください。デフォルトは `False` です。[質問内の画像](../chat/#images-in-questions)を参照してください。
`LLM_ALLOW_WRITE_PROPOSALS` | アシスタントが、ユーザーによる確認および適用のために家系図への変更を提案できるかどうかを示すブール値です（v3.26.0 以降）。デフォルトは `False` です。[アシスタントによる変更提案の許可](../chat/#letting-the-assistant-propose-changes)を参照してください。
`LLM_DOCS_URL` | Gramps Web 自体に関する質問に回答するためにアシスタントが読み取るドキュメントインデックスの URL です（v3.27.0 以降）。デフォルトは `https://www.grampsweb.org/llms.txt` です。ドキュメントツールを無効にするには、空の文字列に設定してください。[Gramps Web に関する質問](../chat/#questions-about-gramps-web)を参照してください。


## 設定ファイルの例

本番環境用の最小限の設定ファイルは、次のようになります。
```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"
EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Use implicit SSL for port 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # your SMTP password
DEFAULT_FROM_EMAIL="gramps@example.com"
```
