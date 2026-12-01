---
title: OIDC 認証
description: Google、Microsoft、Keycloak、Authentik、Authelia などの OpenID Connect プロバイダーを使用してユーザーが Gramps Web にログインできるようにする方法（ロールマッピングを含む）です。
---

Gramps Web は OpenID Connect（OIDC）認証をサポートしており、ユーザーは外部の ID プロバイダーを使用してログインできます。組み込みの Google および Microsoft プロバイダーに加え、Keycloak、Authentik、Authelia などのカスタム OIDC プロバイダーも使用できます。

:::caution[GitHub は OIDC プロバイダーとしてサポートされなくなりました]
以前のバージョンで `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` を設定していた場合は、これらを削除してください。現在は無視され、以前に GitHub 経由でサインインしていたユーザーは、その方法ではログインできなくなります。GitHub は OpenID Connect プロバイダーではなく OAuth 2.0 プロバイダーであり、Gramps Web が ID の識別に依存するクレームを返したことがないため、これまでも完全に信頼できるものではありませんでした。
:::

## 概要

OIDC 認証では、次のことが可能です。

- 外部の ID プロバイダーをユーザー認証に使用する
- 複数の認証プロバイダーを同時にサポートする
- OIDC のグループまたはロールを Gramps Web のユーザーロールにマッピングする
- シングルサインオン（SSO）およびシングルサインアウトを実装する
- ローカルのユーザー名とパスワードによる認証を任意で無効にする

## 設定

OIDC 認証を有効にするには、Gramps Web の設定ファイルまたは環境変数で適切な設定を行う必要があります。使用可能な OIDC 設定の完全な一覧については、[サーバー設定](../configuration/#settings-for-oidc-authentication)ページを参照してください。

:::note
環境変数を使用する場合は、各設定名に `GRAMPSWEB_` を付けることを忘れないでください（例: `GRAMPSWEB_OIDC_ENABLED`）。詳細については、[設定ファイルと環境変数](../configuration/#configuration-file-vs-environment-variables)を参照してください。
:::

### 組み込みプロバイダー

Gramps Web には、一般的な ID プロバイダーのサポートが組み込まれています。これらを使用するには、クライアント ID とクライアントシークレットを指定するだけです。

- **Google**: `OIDC_GOOGLE_CLIENT_ID` および `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` および `OIDC_MICROSOFT_CLIENT_SECRET`

複数のプロバイダーを同時に設定できます。システムは、設定値に基づいて使用可能なプロバイダーを自動的に検出します。

:::tip[Microsoft: シングルテナント構成]
組み込みの Microsoft プロバイダーは、マルチテナントの `/common` エンドポイントを使用し、設計上、任意の Microsoft アカウントからのログインを受け入れます。自分のテナントのユーザーだけを許可する場合は、代わりに[カスタム OIDC プロバイダー](#custom-oidc-providers)をテナント固有の issuer URL で使用してください。これにより issuer の検証が有効なままとなり、そのテナントにログインを制限できます。
:::

### カスタム OIDC プロバイダー

Keycloak、Authentik、Authelia、またはシングルテナントの Microsoft Entra テナントなど、カスタム OIDC プロバイダーには次の設定を使用します。

Key | Description
----|-------------
`OIDC_ENABLED` | OIDC 認証を有効にするかどうかを示すブール値です。`True` に設定します。
`OIDC_ISSUER` | プロバイダーの issuer URL です。ディスカバリーは `<issuer>/.well-known/openid-configuration` から取得されます。
`OIDC_CLIENT_ID` | OIDC プロバイダーのクライアント ID です。
`OIDC_CLIENT_SECRET` | OIDC プロバイダーのクライアントシークレットです。
`OIDC_NAME` | カスタム表示名です（任意。デフォルトは "OIDC"）。
`OIDC_SCOPES` | OAuth スコープです（任意。デフォルトは "openid email profile"）。
`OIDC_USERNAME_CLAIM` | ユーザー名の生成に使用するクレームです（任意。デフォルトは "preferred_username"）。
`OIDC_PKCE` | PKCE を使用するかどうかです。[PKCE](#pkce)を参照してください（任意。プロバイダーがサポートしている場合は自動的に有効になります）。

### PKCE

Gramps Web API 3.23 以降、Gramps Web は認可コードフローで [PKCE](https://datatracker.ietf.org/doc/html/rfc7636)（Proof Key for Code Exchange、`S256` 方式）をサポートしています。Pocket ID など一部の ID プロバイダーでは、クライアントに対して PKCE を *必須* に設定でき、PKCE を使用しないログインを拒否します。旧バージョンの Gramps Web API は PKCE を使用しないため、そのようなクライアントでのログインは失敗します。

PKCE を使用するかどうかは、ログイン時に次のように決定されます。

- `OIDC_PKCE` が `True` に設定されている場合、PKCE が使用されます。
- `OIDC_PKCE` が `False` に設定されている場合、プロバイダーがサポートしていても PKCE は使用されません。
- `OIDC_PKCE` が設定されていない、または設定されていても空の場合、プロバイダーのディスカバリードキュメント（`/.well-known/openid-configuration`）の `code_challenge_methods_supported` に `S256` が記載されていれば PKCE が使用され、それ以外では使用されません。

ほとんどの構成では、何も設定する必要はありません。プロバイダーが PKCE を必要としているにもかかわらず、ディスカバリードキュメントで `S256` を広告していない場合は `OIDC_PKCE` を `True` に設定してください。プロバイダーが `S256` を広告しているものの、正しく処理できない場合は `False` に設定してください。環境変数では、ブール値を小文字にする必要があります（`GRAMPSWEB_OIDC_PKCE=true`）。[設定](../configuration/)も参照してください。

組み込みプロバイダーでは、対応するオプションは `OIDC_GOOGLE_PKCE` と `OIDC_MICROSOFT_PKCE` です。

PKCE のコード検証値は、プロバイダーへのリダイレクトからコールバックまでの間、ユーザーのセッションに保持されます。そのため、リダイレクト URI を変更する必要はありません。

### 複数ツリー構成

複数ツリーのサーバーでは、Gramps Web アカウントにすでに関連付けられている ID でサインインしたユーザーは、そのアカウントのツリーにログインするため、通常のログインページを使用できます。

OIDC ID で*新しい*アカウントを作成するには、Gramps Web はそのアカウントが属するツリーを知る必要があります。そのため、新規ユーザーはツリーの登録リンク（`/register/<tree_id>`、[登録リンク](../../administration/users/#registration-link-multi-tree-setup-only)を参照）またはツリーのログインページ（`/login/<tree_id>`）から開始する必要があります。どちらからでも設定済みのプロバイダーを利用できます。通常のログインページから未知の ID でサインインすると、登録リンクを示すメッセージとともに拒否されます。これには Gramps Web API 3.25.3 以降、および Gramps Web 26.11.2 以降が必要です。

内部的には、ログインは次のように開始されます。

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

ここで `tree` は、新しいアカウントを作成する場合を除き省略可能です。存在しないツリーの ID を渡すとログインは失敗します。単一ツリーのサーバーでは `tree` は省略可能ですが、指定する場合は設定済みの `TREE` と一致している必要があります。

OIDC ID はちょうど 1 つの Gramps Web アカウントに関連付けられ、そのアカウントはちょうど 1 つのツリーに属します。別のツリーに対してログインすると、アカウントが移動するのではなく失敗します。プロバイダー上の 1 つの ID を複数のツリーのアカウントに関連付ける方法はありません。複数のツリーへのアクセスが必要なユーザーは、プロバイダー上で別々の ID（異なるユーザー名やアカウントなど）を用意する必要があります。

:::caution
関連付けられたツリーを持たないサイト管理者アカウント（[管理者アカウントの作成](../../administration/owner/)を参照）は、OIDC では作成できません。OIDC ログインで作成されたアカウントは必ずツリーに属するためです。このようなアカウントは、ローカルのユーザー名とパスワードで作成してください。
:::

### ネイティブアプリ

Gramps Web のモバイルアプリなどのネイティブアプリでは、システムブラウザーでユーザーをサインインさせ、結果をアプリの `https` リンクで受け取ることができます。Gramps Web API 3.26 以降、このリンクが `OIDC_ALLOWED_REDIRECT_URIS` に記載されていれば機能します。例:

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

追加するリンクについては、アプリのドキュメントを確認してください。ID プロバイダーに登録するリダイレクト URI は変わりません。

## 必須のリダイレクト URI

OIDC プロバイダーを設定する際は、次のリダイレクト URI を登録する必要があります。

**ワイルドカードをサポートする OIDC プロバイダーの場合（例: Authentik）**

- `https://your-gramps-backend.com/api/oidc/callback/*`

ここで `*` は正規表現のワイルドカードです。プロバイダーの正規表現インタープリターによっては、`.*` などである場合もあります。
プロバイダーで必要な場合は、正規表現が有効になっていることを確認してください（例: Authentik）。

**ワイルドカードをサポートしない OIDC プロバイダーの場合（例: Authelia）**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

マルチツリーサーバーでも、ツリーがリダイレクト URI に含まれることはありません。プロバイダーは登録済みの URI と完全に一致することを要求するため、ツリーはセッション内で別途渡されます。

## ロールマッピング

Gramps Web は、ID プロバイダーの OIDC グループまたはロールを Gramps Web のユーザーロールに自動的にマッピングできます。これにより、ID プロバイダーでユーザー権限を一元管理できます。ロールマッピングは、組み込みプロバイダーでもカスタムプロバイダーでも同じように機能します。

### 設定

ロールマッピングを設定するには、次の設定を使用します。

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | ユーザーのグループまたはロールを含む OIDC トークン内のクレーム名です。デフォルトは "groups" です。`realm_access.roles` のようなドット区切りのパスも使用できます。
`OIDC_GROUP_ADMIN` | OIDC プロバイダーのグループまたはロール名で、Gramps の "Admin" ロールにマッピングされます。
`OIDC_GROUP_OWNER` | OIDC プロバイダーのグループまたはロール名で、Gramps の "Owner" ロールにマッピングされます。
`OIDC_GROUP_EDITOR` | OIDC プロバイダーのグループまたはロール名で、Gramps の "Editor" ロールにマッピングされます。
`OIDC_GROUP_CONTRIBUTOR` | OIDC プロバイダーのグループまたはロール名で、Gramps の "Contributor" ロールにマッピングされます。
`OIDC_GROUP_MEMBER` | OIDC プロバイダーのグループまたはロール名で、Gramps の "Member" ロールにマッピングされます。
`OIDC_GROUP_GUEST` | OIDC プロバイダーのグループまたはロール名で、Gramps の "Guest" ロールにマッピングされます。

### ロールマッピングの動作

`OIDC_GROUP_*` 設定が 1 つも設定されていない場合、ロールマッピングは無効になり、ロールは Gramps Web で手動管理されます。この場合、新しい OIDC アカウントは無効状態で作成され、既存のオーナーまたは管理者による承認が必要です（下記の[初回ログインとブートストラップ](#first-login-and-bootstrapping)を参照）。

ロールマッピングが設定されている場合、ログインするたびに次の処理が行われます。

- ロールクレームが存在し、ユーザーがマッピング済みグループに属している場合、対応するロールが付与されます。
- ロールクレームが存在するものの、ユーザーがどのマッピング済みグループにも属していない場合、ロールは無効に設定されます。これはフェイルクローズのデフォルトであり、バグではありません。Gramps Web は認識できないグループのロールを推測できないためです。
- ロールクレームがトークンにまったく存在しない場合、既存のロールは変更されません。ただし、新しいアカウントは引き続き無効状態がデフォルトになります。

:::caution[Google は groups クレームを送信しません]
Google のトークンには `groups` クレームが含まれないため、ロールマッピングを有効にすると、Google ログインは上記の「クレームが存在しない」場合に該当します。既存ユーザーのロールは維持されますが、新しい Google ユーザーは無効状態で作成され、手動承認が必要です。別のプロバイダーに対してのみロールマッピングを有効にする前に、この点に注意してください。それだけでは既存の Google ユーザーは無効になりません。
:::

Microsoft Entra は、アプリロールとグループメンバーシップを userinfo エンドポイントからではなく、ID トークン内でのみ返します。Gramps Web は ID トークンのクレームを userinfo のレスポンスに統合するため、`OIDC_ROLE_CLAIM` は他のプロバイダーと同じように機能します。両方にクレームが含まれる場合は、userinfo の値が優先されます。

## 初回ログインとブートストラップ

OIDC で作成された新しいアカウントは、ロールマッピングによってロールが割り当てられない限り、無効状態で開始されます（上記を参照）。新しいインスタンスでは、無効なアカウントを承認できる人がいません。また、`OIDC_DISABLE_LOCAL_AUTH` も有効になっている場合は、代替となるパスワードログインもありません。

:::caution[初回ログイン前にオーナーまたは管理者グループを設定してください]
OIDC 経由で誰かが初めてログインする前に、`OIDC_GROUP_OWNER`（または `OIDC_GROUP_ADMIN`）を設定し、最初のユーザーがプロバイダー上でそのグループに所属していることを確認してください。そうしないと、インスタンスを OIDC 経由でブートストラップできません。
:::

## アカウントとユーザー名

OIDC で作成されたアカウントには、アカウント作成時に一度だけ割り当てられ、その後のログインでは変更されない生成ユーザー名が設定されます。

- 組み込みプロバイダー: `<provider>_<claim value>`、例: `microsoft_alice@contoso.com`
- カスタムプロバイダー: クレーム値そのもの、例: `alice`

重複が発生した場合は、数値の接尾辞が追加されます。OIDC で作成されたアカウントのユーザー名を後から変更する方法はありません。一方、氏名とメールアドレスはログインのたびに更新されます。

OIDC ログインでは、同じメールアドレスを持つ既存のローカルアカウントに自動的に関連付けられることはありません。これは意図的な仕様です。メールアドレスによるアカウントのリンクは、アカウント乗っ取りにつながる可能性があるためです。すでにローカルアカウントを持つユーザーは、先にプロバイダーをアカウントにリンクしない限り、OIDC で初めてログインしたときに別個のアカウントを取得します。

Gramps Web API 3.24 以降、ユーザーは[ユーザー設定 > リンクされたサインイン方法](../../user-guide/settings/#linked-sign-in-methods)で、OIDC ID を既存のアカウントにリンクしたり、一覧表示およびリンク解除したりできます。リンクには最近のログインが必要で、ユーザー自身のトークンで確認されるため、フロントエンドと API が異なるオリジンにある場合でも機能します。ID は 1 つのアカウントにのみ所属できます。すでに独自のアカウントを持つ ID をリンクするには、管理者が先にそのアカウントを削除する必要があります（編集内容は残りますが、変更履歴にはその名前が表示されなくなります）。最後に残ったリンク済み ID のリンク解除には、アカウントの現在のパスワードが必要です。また、`OIDC_DISABLE_LOCAL_AUTH` が設定されている場合は、リンク解除できません。

プロバイダーからのメールアドレスは、プロバイダーが検証済みとしてマークしている場合（または `email_verified` クレームを完全に省略している場合）のみ保存されます。それ以外の場合、メールアドレスを保存せずにログインが続行されます。メールアドレスは一意である必要がないため（Gramps Web API 3.22 以降）、別のアカウントがすでに使用しているアドレスであっても保存されます。

## OIDC ログアウト

Gramps Web は、OIDC プロバイダーのシングルサインアウト（SSO ログアウト）をサポートしています。`GET /api/oidc/logout/` はプロバイダーの `end_session_endpoint` を検索し、レスポンス内の `logout_url` として返します。ID プロバイダーで実際にセッションを終了するために、ブラウザーをそこへ移動するのは Gramps Web フロントエンドです。プロバイダーに `end_session_endpoint` がない場合、`logout_url` は `null` になります。

:::caution[ログアウトしてもトークンは無効化されません]
ログアウトで終了するのはブラウザーセッションだけです。すでに発行された Gramps Web トークンを無効化する方法は現在ありません。ユーザーが Gramps Web または ID プロバイダーからログアウトしたかどうかにかかわらず、トークンは有効期限（`JWT_ACCESS_TOKEN_EXPIRES`、アクセストークンのデフォルトは 15 分）まで有効です。
:::

## トラブルシューティング

ログインが停止した箇所から始め、該当する分岐を確認してください。Gramps Web はコールバック失敗の理由をログに記録します（サーバーログで `OIDC callback error for provider` を探してください）。通常、ブラウザーに表示されるメッセージより詳細です。

**1. ログインボタンが表示されませんか？**

- `<BASE_URL>/api/oidc/config/` を確認してください。`enabled` が `false` または `providers` が空の場合、OIDC は設定されていません。`OIDC_ENABLED` を `True` にする必要があり、カスタムプロバイダーには `OIDC_ISSUER` と `OIDC_CLIENT_ID` の両方が必要です。
- 組み込みプロバイダー（Google、Microsoft）は、クライアント ID とクライアントシークレットの両方が設定されている場合にのみ登録されます。
- 起動時のサーバーログで `Could not load discovery document` を探してください。これは、サーバーが `<issuer>/.well-known/openid-configuration`（または `OIDC_OPENID_CONFIG_URL`）に接続できなかったことを意味します。初回使用時に再試行されますが、Gramps Web コンテナー自体が issuer URL を名前解決し、到達できる必要があります。ブラウザーから到達できるだけでは不十分です。

**2. プロバイダーへ送られた直後に、ブラウザーでエラーが表示されますか？**

このエラーは、ログインする前に ID プロバイダーによって表示されます。

- *「redirect URI mismatch」*（または類似のエラー）: プロバイダーに登録されたリダイレクト URI は、スキーム、ホスト、ポート、プロバイダー ID を含めて完全に一致する必要があります。[必須のリダイレクト URI](#required-redirect-uris)を参照してください。`BASE_URL` から構築されるため、`BASE_URL` が間違っているとリダイレクト URI も間違います。
- *PKCE エラー*（`invalid_request`、「code challenge required」、または `code_challenge` パラメーターがないなど）: プロバイダーが PKCE を要求しているのに、Gramps Web が送信していません。下記の[PKCE 分岐](#pkce-branch)に進んでください。

**3. プロバイダーはログインを受け入れたものの、その後 Gramps Web にエラーが表示されますか？**

- *`mismatching_state`、またはセッションや state に関するエラー*: ブラウザーが、ログイン開始時に Gramps Web が設定したセッション Cookie を返していません。この Cookie には PKCE のコード検証値も含まれます。ブラウザーのアドレスが `BASE_URL`（同じスキームとホスト）と一致していること、リバースプロキシが Cookie と元のホストを転送していること、同じブラウザーのタブまたはウィンドウでログインの開始から完了までを行っていることを確認してください。
- *`OIDC authentication failed for <provider>`（HTTP 401）*: サーバーログで根本的な理由を確認してください。一般的な原因には、誤ったクライアントシークレット、トークンの `iss` クレームと一致しない issuer URL、プロバイダーがコールバックにエラーを返すこと（下記の PKCE など）があります。
- *試行回数が多すぎます*: ログインおよびコールバックエンドポイントにはレート制限（毎分 5 リクエスト）があります。1 分待ってから再試行してください。

**4. ログインは成功するものの、「Account Under Review」と表示される、または何も操作できませんか？**

ロールマッピングでロールが割り当てられない限り、新しいアカウントは無効状態で作成されます。[初回ログインとブートストラップ](#first-login-and-bootstrapping)および[ロールマッピングの動作](#role-mapping-behavior)を参照してください。管理者は、Settings > Administration > Manage users でアカウントを有効化することもできます。

### PKCE 分岐

Gramps Web は、ログイン開始時に PKCE を使用するかどうかを決定します（[PKCE](#pkce)を参照）。構成で何が起きたかを確認するには、次の質問を順番に確認してください。

1. **`OIDC_PKCE` は設定されていますか？**（組み込みプロバイダーでは `OIDC_GOOGLE_PKCE` または `OIDC_MICROSOFT_PKCE` です。）
    - `True`: PKCE が使用されます。質問 3 に進んでください。
    - `False`: PKCE は意図的に無効で、プロバイダーのディスカバリードキュメントは無視されます。プロバイダーが PKCE を必要とする場合は、設定を削除するか `True` に設定してください。
    - 未設定または空: 質問 2 に進んでください。
2. **ディスカバリードキュメントに `S256` が記載されていますか？** `<issuer>/.well-known/openid-configuration` を開き、`code_challenge_methods_supported` に `S256` があるか確認してください。
    - はい: PKCE が自動的に使用されます。質問 3 に進んでください。
    - いいえ、またはフィールドがない: PKCE は**使用されません**。プロバイダーが必要としている場合は `OIDC_PKCE` を `True` に設定してください。また、サーバーログで `Could not check the provider for PKCE support` を確認してください。これはディスカバリードキュメントを取得できず、そのため PKCE が無効のままになったことを意味します。
3. **PKCE は実際に送信されましたか？** ログインを開始し、プロバイダーのログインページのアドレス（またはブラウザーのネットワークタブにある最初のリダイレクト）を確認してください。`code_challenge=` と `code_challenge_method=S256` が含まれている必要があります。
    - 存在するが、コールバックでログインに失敗する: プロバイダーがコード検証値を拒否しました。リダイレクトとコールバックの間にセッション Cookie が失われた可能性があります（上記の分岐 3 を参照）。または、プロバイダーが `S256` をサポートしていない可能性があります。その場合、プロバイダーが PKCE を必要としなければ `OIDC_PKCE` を `False` に設定してください。
    - 存在しない: 上記の設定が適用されていません。環境変数に正しいプレフィックスが付いていること、小文字の値になっていること（Docker では `GRAMPSWEB_OIDC_PKCE=true` など。`True` はブール値として読み取られません）を確認し、サーバーを再起動して、設定を再度確認してください。

:::note
プロバイダーで PKCE が*任意*として有効になっている場合、またはまったく有効になっていない場合、Gramps Web がチャレンジを送信するかどうかにかかわらずログインは機能します。この設定が重要になるのは、PKCE を*必須*に設定したプロバイダー（またはクライアント）だけです。
:::

## 設定例

### カスタム OIDC プロバイダー（Keycloak）

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom OIDC Configuration
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Family SSO"
OIDC_SCOPES="openid email profile"
OIDC_AUTO_REDIRECT=True  # Optional: automatically redirect to SSO login
OIDC_DISABLE_LOCAL_AUTH=True  # Optional: disable username/password login

# Optional: Role mapping from OIDC groups to Gramps roles
OIDC_ROLE_CLAIM="groups"  # or "roles" depending on your provider
OIDC_GROUP_ADMIN="gramps-admins"
OIDC_GROUP_EDITOR="gramps-editors"
OIDC_GROUP_MEMBER="gramps-members"

EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Use implicit SSL for port 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # your SMTP password
DEFAULT_FROM_EMAIL="gramps@example.com"
```

### 組み込みプロバイダー（Google）

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### 複数のプロバイダー

複数の OIDC プロバイダーを同時に有効にできます。

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom provider
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Company SSO"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Microsoft OAuth
OIDC_MICROSOFT_CLIENT_ID="your-microsoft-client-id"
OIDC_MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"
```

### Pocket ID

Pocket ID で、リダイレクト URI `<BASE_URL>/api/oidc/callback/custom` を使用して OIDC クライアントを作成します（[必須のリダイレクト URI](#required-redirect-uris)を参照）。クライアントで「Require PKCE」を有効にした場合、Pocket ID はディスカバリードキュメントで PKCE のサポートを通知するため、Gramps Web に追加設定は必要ありません。その後、次のように設定します。

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Gramps Web 用のコミュニティ作成 OIDC 設定ガイドが、[Authelia 公式ドキュメントサイト](https://www.authelia.com/integration/openid-connect/clients/gramps/)で提供されています。

### Keycloak

Keycloak の設定の大部分はデフォルトのままにできます（*Client → Create client → Client authentication ON*）。
いくつか例外があります。

1. **OpenID スコープ** – すべての Keycloak バージョンで、`openid` スコープがデフォルトで含まれているとは限りません。問題を避けるため、手動で追加してください: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **ロール** – ロールはクライアントレベルまたはレルム全体で割り当てることができます。

    * クライアントロールを使用している場合は、`OIDC_ROLE_CLAIM` 設定オプションを次のように設定します: `resource_access.[gramps-client-name].roles`
    * Gramps にロールを表示するには、*Client Scopes*（特定のクライアントの下ではなく、最上位のセクション）に移動し、次のように設定します: *Roles → Mappers → client roles → Add to userinfo → ON.*
