---
title: OIDC 認証
description: Google、Microsoft、Keycloak、Authentik、Authelia などの OpenID Connect プロバイダーを使用してユーザーが Gramps Web にログインできるようにする方法（ロールマッピングを含む）。
---

Gramps Web は OpenID Connect（OIDC）認証をサポートしており、外部の ID プロバイダーを使用してユーザーがログインできます。組み込みプロバイダーの Google と Microsoft に加え、Keycloak、Authentik、Authelia などのカスタム OIDC プロバイダーも使用できます。

:::caution[OIDC プロバイダーとしての GitHub はサポートされなくなりました]
以前のバージョンで `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` を設定していた場合は削除してください。これらは現在無視され、以前に GitHub 経由でサインインしたユーザーは、その方法ではログインできなくなります。GitHub は OpenID Connect プロバイダーではなく OAuth 2.0 プロバイダーであり、Gramps Web が ID のために依存する claim を返したことがないため、完全に信頼できるものではありませんでした。
:::

## 概要

OIDC 認証を使用すると、次のことができます。

- ユーザー認証に外部 ID プロバイダーを使用する
- 複数の認証プロバイダーを同時にサポートする
- OIDC グループ/ロールを Gramps Web ユーザーロールにマッピングする
- シングルサインオン（SSO）とシングルサインアウトを実装する
- ローカルのユーザー名/パスワード認証を任意で無効にする

## 設定

OIDC 認証を有効にするには、Gramps Web の設定ファイルまたは環境変数で適切な設定を行う必要があります。利用可能な OIDC 設定の一覧については、[サーバー設定](../configuration/#settings-for-oidc-authentication)ページを参照してください。

:::note
環境変数を使用する場合は、各設定名に `GRAMPSWEB_` を付けることを忘れないでください（例: `GRAMPSWEB_OIDC_ENABLED`）。詳細は[設定ファイルと環境変数の比較](../configuration/#configuration-file-vs-environment-variables)を参照してください。
:::

### 組み込みプロバイダー

Gramps Web には、一般的な ID プロバイダーの組み込みサポートがあります。使用するには、クライアント ID とクライアントシークレットを指定するだけです。

- **Google**: `OIDC_GOOGLE_CLIENT_ID` と `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` と `OIDC_MICROSOFT_CLIENT_SECRET`

複数のプロバイダーを同時に設定できます。システムは設定値に基づいて、利用可能なプロバイダーを自動的に検出します。

:::tip[Microsoft: シングルテナント構成]
組み込みの Microsoft プロバイダーはマルチテナントの `/common` エンドポイントを使用し、設計上、任意の Microsoft アカウントからのログインを受け付けます。自分のテナントのユーザーだけを許可する場合は、代わりに[カスタム OIDC プロバイダー](#custom-oidc-providers)をテナント固有の issuer URL で使用してください。これにより issuer の検証が有効なまま維持され、そのテナントにログインを制限できます。
:::

### カスタム OIDC プロバイダー

Keycloak、Authentik、Authelia、またはシングルテナントの Microsoft Entra テナントなどのカスタム OIDC プロバイダーには、次の設定を使用します。

Key | Description
----|-------------
`OIDC_ENABLED` | OIDC 認証を有効にするかどうかを示す Boolean です。`True` に設定します。
`OIDC_ISSUER` | プロバイダーの issuer URL です。Discovery は `<issuer>/.well-known/openid-configuration` から取得されます。
`OIDC_CLIENT_ID` | OIDC プロバイダーのクライアント ID です。
`OIDC_CLIENT_SECRET` | OIDC プロバイダーのクライアントシークレットです。
`OIDC_NAME` | カスタム表示名です（任意。既定値は "OIDC"）。
`OIDC_SCOPES` | OAuth スコープです（任意。既定値は "openid email profile"）。
`OIDC_USERNAME_CLAIM` | ユーザー名の生成に使用する claim です（任意。既定値は "preferred_username"）。
`OIDC_PKCE` | PKCE を使用するかどうかです。[PKCE](#pkce)を参照してください（任意。プロバイダーがサポートしている場合は自動的に有効になります）。

### PKCE

Gramps Web API 3.23 以降、Gramps Web は認可コードフローで [PKCE](https://datatracker.ietf.org/doc/html/rfc7636)（Proof Key for Code Exchange、`S256` 方式）をサポートしています。Pocket ID など一部の ID プロバイダーでは、クライアントに対して PKCE を *必須* に設定でき、PKCE を使用しないログインを拒否します。以前の Gramps Web API は PKCE を使用しないため、このようなクライアントでのログインは失敗します。

PKCE を使用するかどうかは、ログイン時に次のように決定されます。

- `OIDC_PKCE` が `True` に設定されている場合、PKCE が使用されます。
- `OIDC_PKCE` が `False` に設定されている場合、プロバイダーがサポートしていても PKCE は使用されません。
- `OIDC_PKCE` が設定されていないか、設定されていても空の場合、プロバイダーの discovery ドキュメント（`/.well-known/openid-configuration`）の `code_challenge_methods_supported` に `S256` が記載されていれば PKCE が使用され、それ以外では使用されません。

ほとんどの構成では、何も設定する必要はありません。プロバイダーが PKCE を必須としているにもかかわらず discovery ドキュメントで `S256` を通知していない場合は `OIDC_PKCE` を `True` に設定し、プロバイダーが `S256` を通知しているにもかかわらず正しく処理できない場合は `False` に設定してください。環境変数では Boolean を小文字にする必要があります（`GRAMPSWEB_OIDC_PKCE=true`）。[設定](../configuration/)を参照してください。

組み込みプロバイダーの場合、対応するオプションは `OIDC_GOOGLE_PKCE` と `OIDC_MICROSOFT_PKCE` です。

PKCE のコード検証値は、プロバイダーへのリダイレクトからコールバックまでユーザーのセッションに保持されるため、リダイレクト URI を変更する必要はありません。

### 複数ツリー構成

複数ツリーのサーバーでは、Gramps Web アカウントにすでに紐付けられている ID でサインインしたユーザーは、そのアカウントのツリーにログインするため、通常のログインページを使用できます。

OIDC ID で *新しい* アカウントを作成するには、Gramps Web がそのアカウントの所属先となるツリーを知る必要があります。そのため、新しいユーザーはツリーの登録リンク（`/register/<tree_id>`、[登録リンク](../../administration/users/#let-people-register-themselves)を参照）またはツリーのログインページ（`/login/<tree_id>`）から開始する必要があります。どちらからも設定済みのプロバイダーを利用できます。通常のログインページから未知の ID でサインインすると、登録リンクを示すメッセージが表示されて拒否されます。この機能には Gramps Web API 3.25.3 および Gramps Web 26.11.2 以降が必要です。

内部では、ログインは次のリクエストから開始されます。

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

`tree` は、新しいアカウントを作成する場合を除き任意です。存在しないツリーの ID を渡すとログインは失敗します。単一ツリーのサーバーでは `tree` は任意ですが、指定する場合は設定済みの `TREE` と一致する必要があります。

OIDC ID は 1 つの Gramps Web アカウントにのみ紐付けられ、そのアカウントはさらに 1 つのツリーにのみ属します。別のツリーに対してログインすると、アカウントが移動するのではなく失敗します。プロバイダー上の 1 つの ID を複数のツリーのアカウントに紐付ける方法はありません。複数のツリーへのアクセスが必要なユーザーは、プロバイダー上で別々の ID（例: 異なるユーザー名またはアカウント）を用意する必要があります。

:::caution
関連付けられたツリーを持たないサイト管理者アカウント（[管理者アカウントの作成](../../administration/owner/)を参照）は、OIDC では作成できません。OIDC ログインで作成されたアカウントは常にツリーに属するためです。このようなアカウントは、ローカルのユーザー名とパスワードで作成してください。
:::

### ネイティブアプリ

Gramps Web のモバイルアプリなどのネイティブアプリでは、システムブラウザーでユーザーをサインインさせ、アプリの `https` リンクで結果を受け取ることができます。Gramps Web API 3.26 以降、このリンクが `OIDC_ALLOWED_REDIRECT_URIS` に記載されていれば機能します。例:

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

追加するリンクについては、アプリのドキュメントを確認してください。ID プロバイダーに登録したリダイレクト URI は変更されません。

## 必須のリダイレクト URI

OIDC プロバイダーを設定する際は、次のリダイレクト URI を登録する必要があります。

**ワイルドカードをサポートする OIDC プロバイダーの場合（例: Authentik）**

- `https://your-gramps-backend.com/api/oidc/callback/*`

`*` は正規表現のワイルドカードです。プロバイダーの正規表現インタープリターによっては、`.*` などになる場合もあります。
プロバイダーで必要な場合は、正規表現が有効になっていることを確認してください（例: Authentik）。

**ワイルドカードをサポートしない OIDC プロバイダーの場合（例: Authelia）**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

ツリーは、複数ツリーのサーバーでもリダイレクト URI に含まれません。プロバイダーは登録済みの URI と完全に一致することを要求するため、ツリーはセッション内で別途渡されます。

## ロールマッピング

Gramps Web は、ID プロバイダーの OIDC グループまたはロールを Gramps Web ユーザーロールに自動的にマッピングできます。これにより、ID プロバイダーでユーザー権限を一元管理できます。ロールマッピングは、組み込みプロバイダーでもカスタムプロバイダーでも同じように機能します。

### 設定

ロールマッピングを設定するには、次の設定を使用します。

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | ユーザーのグループ/ロールを含む OIDC トークン内の claim 名です。既定値は "groups" です。`realm_access.roles` のようなドット区切りのパスもサポートされます。
`OIDC_GROUP_ADMIN` | Gramps の "Admin" ロールにマッピングする、OIDC プロバイダー上のグループ/ロール名です。
`OIDC_GROUP_OWNER` | Gramps の "Owner" ロールにマッピングする、OIDC プロバイダー上のグループ/ロール名です。
`OIDC_GROUP_EDITOR` | Gramps の "Editor" ロールにマッピングする、OIDC プロバイダー上のグループ/ロール名です。
`OIDC_GROUP_CONTRIBUTOR` | Gramps の "Contributor" ロールにマッピングする、OIDC プロバイダー上のグループ/ロール名です。
`OIDC_GROUP_MEMBER` | Gramps の "Member" ロールにマッピングする、OIDC プロバイダー上のグループ/ロール名です。
`OIDC_GROUP_GUEST` | Gramps の "Guest" ロールにマッピングする、OIDC プロバイダー上のグループ/ロール名です。

### ロールマッピングの動作

`OIDC_GROUP_*` 設定が 1 つも構成されていない場合、ロールマッピングは無効で、ロールは Gramps Web で手動管理されます。この場合、新しい OIDC アカウントは無効状態で作成され、既存の所有者または管理者による承認が必要です（下記の[初回ログインとブートストラップ](#first-login-and-bootstrapping)を参照）。

ロールマッピングを設定すると、ログインのたびに次のように動作します。

- ロール claim が存在し、ユーザーがマッピング済みグループに属している場合、対応するロールが付与されます。
- ロール claim が存在するものの、ユーザーがマッピング済みグループに属していない場合、ロールは無効に設定されます。これはバグではなく、フェイルクローズの既定動作です。Gramps Web は認識できないグループのロールを推測できません。
- ロール claim がトークンにまったく存在しない場合、既存のロールは変更されません。ただし、新しいアカウントは無効状態が既定です。

:::caution[Google は groups claim を送信しません]
Google のトークンには `groups` claim が含まれないため、ロールマッピングを有効にすると、Google ログインは上記の「claim が存在しない」場合に該当します。既存ユーザーのロールは維持されますが、新しい Google ユーザーは無効状態で作成され、手動承認が必要です。別のプロバイダーに対してのみロールマッピングを有効にする前に、この点を考慮してください。それだけでは既存の Google ユーザーは無効になりません。
:::

Microsoft Entra は、アプリロールとグループメンバーシップを userinfo エンドポイントからではなく ID トークンにのみ返します。Gramps Web は ID トークンの claim を userinfo のレスポンスにマージするため、`OIDC_ROLE_CLAIM` は他のプロバイダーと同じように機能します。両方に claim が含まれる場合は、userinfo の値が優先されます。

## 初回ログインとブートストラップ

OIDC で作成された新しいアカウントは、ロールマッピングによってロールが割り当てられない限り、無効状態で開始します（上記を参照）。新しいインスタンスでは、無効なアカウントを承認できる人がいません。また、`OIDC_DISABLE_LOCAL_AUTH` も有効にしている場合は、代替となるパスワードログインもありません。

:::caution[初回ログイン前に所有者/管理者グループを設定してください]
誰かが初めて OIDC 経由でログインする前に、`OIDC_GROUP_OWNER`（または `OIDC_GROUP_ADMIN`）を設定し、最初のユーザーがプロバイダー上でそのグループに属していることを確認してください。そうしないと、インスタンスを OIDC 経由でブートストラップできなくなります。
:::

## アカウントとユーザー名

OIDC で作成されたアカウントには、アカウント作成時に 1 回だけ割り当てられ、その後のログインでは変更されない生成ユーザー名が付与されます。

- 組み込みプロバイダー: `<provider>_<claim value>`、例: `microsoft_alice@contoso.com`
- カスタムプロバイダー: claim の値そのもの、例: `alice`

重複が発生した場合は、数値の接尾辞が追加されます。OIDC で作成されたアカウントのユーザー名を後から変更する方法はありません。一方、氏名とメールアドレスはログインのたびに更新されます。

OIDC ログインは、同じメールアドレスを持つ既存のローカルアカウントに自動的に紐付きません。これは意図された動作です。メールアドレスによるアカウントのリンクは、アカウント乗っ取りの経路になるためです。すでにローカルアカウントを持つユーザーが OIDC で初めてログインすると、プロバイダーを先に自分のアカウントにリンクしない限り、別個の 2 つ目のアカウントが作成されます。

Gramps Web API 3.24 以降、ユーザーは[ユーザー設定 > リンク済みサインイン方法](../../user-guide/settings/#linked-sign-in-methods)で、OIDC ID を既存のアカウントにリンクしたり、一覧表示したり、リンク解除したりできます。リンクには最近のログインが必要で、ユーザー自身のトークンで確認されるため、フロントエンドと API が異なるオリジン上にある場合でも機能します。1 つの ID は 1 つのアカウントにのみ所属できます。すでに別のアカウントに所属している ID をリンクするには、管理者が先にそのアカウントを削除する必要があります（編集内容は残りますが、改訂履歴にはそのユーザー名が表示されなくなります）。最後に残ったリンク済み ID のリンク解除には、アカウントの現在のパスワードが必要です。また、`OIDC_DISABLE_LOCAL_AUTH` が設定されている場合はリンク解除できません。

プロバイダーからのメールアドレスは、プロバイダーが検証済みと示した場合（または `email_verified` claim を完全に省略した場合）にのみ保存されます。それ以外の場合、ログインはメールアドレスを保存せずに続行されます。Gramps Web API 3.22 以降、メールアドレスは一意である必要がないため、別のアカウントがすでに使用しているアドレスでも保存されます。

## OIDC ログアウト

Gramps Web は OIDC プロバイダーのシングルサインアウト（SSO ログアウト）をサポートしています。`GET /api/oidc/logout/` はプロバイダーの `end_session_endpoint` を検索し、レスポンスの `logout_url` として返します。ID プロバイダーで実際にセッションを終了するために、ブラウザーをそこへ移動するのは Gramps Web フロントエンドです。プロバイダーに `end_session_endpoint` がない場合、`logout_url` は `null` です。

:::caution[ログアウトしてもトークンは無効化されません]
ログアウトで終了するのはブラウザーセッションだけです。発行済みの Gramps Web トークンを無効化する方法は現在ありません。ユーザーが Gramps Web または ID プロバイダーからログアウトしたかどうかにかかわらず、トークンは有効期限（`JWT_ACCESS_TOKEN_EXPIRES`、アクセストークンの既定値は 15 分）まで有効です。
:::

## トラブルシューティング

ログインが停止した箇所から開始し、該当する分岐を確認してください。Gramps Web は失敗したコールバックの理由を記録します（サーバーログで `OIDC callback error for provider` を探してください）。通常、ブラウザーに表示されるメッセージより具体的です。

**1. ログインボタンが表示されませんか？**

- `<BASE_URL>/api/oidc/config/` を確認してください。`enabled` が `false` または `providers` が空の場合、OIDC は設定されていません。`OIDC_ENABLED` は `True` にする必要があり、カスタムプロバイダーには `OIDC_ISSUER` と `OIDC_CLIENT_ID` の両方が必要です。
- 組み込みプロバイダー（Google、Microsoft）は、クライアント ID とクライアントシークレットの両方が設定されている場合にのみ登録されます。
- 起動時のサーバーログで `Could not load discovery document` を探してください。これは、サーバーが `<issuer>/.well-known/openid-configuration`（または `OIDC_OPENID_CONFIG_URL`）に到達できなかったことを意味します。初回使用時に再試行されますが、Gramps Web コンテナー自体が issuer URL を解決して到達できる必要があります。ブラウザーから到達できるだけでは不十分です。

**2. プロバイダーへ送られた直後にブラウザーでエラーが表示されますか？**

このエラーは、ログイン前に ID プロバイダーによって表示されます。

- *「redirect URI mismatch」*（または類似のエラー）: プロバイダーに登録したリダイレクト URI は、スキーム、ホスト、ポート、プロバイダー ID を含めて完全に一致する必要があります。[必須のリダイレクト URI](#required-redirect-uris)を参照してください。`BASE_URL` から生成されるため、`BASE_URL` が誤っているとリダイレクト URI も誤ります。
- *PKCE エラー*（例: `invalid_request`、「code challenge required」、または `code_challenge` パラメーターの欠落）: プロバイダーは PKCE を要求していますが、Gramps Web が送信していません。以下の[PKCE 分岐](#pkce-branch)に進んでください。

**3. プロバイダーはログインを受け付けたものの、その後 Gramps Web にエラーが表示されますか？**

- *`mismatching_state`、またはセッションや state に関するエラー*: ログイン開始時に Gramps Web が設定したセッション Cookie がブラウザーから返されていません。この Cookie には PKCE コード検証値も含まれます。ブラウザーのアドレスが `BASE_URL`（同じスキームとホスト）と一致していること、リバースプロキシが Cookie と元のホストを転送していること、ログインの開始と完了が同じブラウザーのタブまたはウィンドウで行われていることを確認してください。
- *`OIDC authentication failed for <provider>`（HTTP 401）*: サーバーログで根本的な理由を確認してください。一般的な原因は、誤ったクライアントシークレット、トークンの `iss` claim と一致しない issuer URL、プロバイダーがコールバックにエラーを返すこと（下記の PKCE など）です。
- *試行回数が多すぎます*: ログインおよびコールバックのエンドポイントにはレート制限（1 分あたり 5 リクエスト）があります。1 分待ってから再試行してください。

**4. ログインには成功しますが、「Account Under Review」と表示されるか、何も操作できませんか？**

ロールマッピングでロールが割り当てられない限り、新しいアカウントは無効状態で作成されます。[初回ログインとブートストラップ](#first-login-and-bootstrapping)および[ロールマッピングの動作](#role-mapping-behavior)を参照してください。管理者は、Settings > Administration > Manage users でアカウントを有効にすることもできます。

### PKCE 分岐

Gramps Web はログイン開始時に PKCE を使用するかどうかを決定します（[PKCE](#pkce)を参照）。構成で何が起きたかを確認するには、次の質問を順番に確認してください。

1. **`OIDC_PKCE` は設定されていますか？**（組み込みプロバイダーでは `OIDC_GOOGLE_PKCE` または `OIDC_MICROSOFT_PKCE` です。）
    - `True`: PKCE が使用されます。質問 3 に進んでください。
    - `False`: PKCE は意図的に無効で、プロバイダーの discovery ドキュメントは無視されます。プロバイダーが PKCE を要求する場合は、設定を削除するか `True` に設定してください。
    - 未設定または空: 質問 2 に進んでください。
2. **discovery ドキュメントに `S256` が記載されていますか？** `<issuer>/.well-known/openid-configuration` を開き、`code_challenge_methods_supported` に `S256` があるか確認してください。
    - はい: PKCE が自動的に使用されます。質問 3 に進んでください。
    - いいえ、またはフィールドがない: PKCE は**使用されません**。プロバイダーが要求する場合は `OIDC_PKCE` を `True` に設定してください。また、サーバーログで `Could not check the provider for PKCE support` を確認してください。これは discovery ドキュメントを取得できず、そのため PKCE が無効のままになったことを意味します。
3. **PKCE は実際に送信されましたか？** ログインを開始し、プロバイダーのログインページのアドレス（またはブラウザーのネットワークタブにある最初のリダイレクト）を確認してください。`code_challenge=` と `code_challenge_method=S256` が含まれているはずです。
    - 存在するが、コールバックでログインに失敗する: プロバイダーがコード検証値を拒否しました。リダイレクトとコールバックの間にセッション Cookie が失われた可能性があります（上記の分岐 3 を参照）。またはプロバイダーが `S256` をサポートしていない可能性があるため、プロバイダーが PKCE を要求しない場合は `OIDC_PKCE` を `False` に設定してください。
    - 存在しない: 上記の設定が適用されていません。環境変数に正しい接頭辞と小文字の値が設定されていることを確認し（例: Docker では `GRAMPSWEB_OIDC_PKCE=true`。`True` は Boolean として読み取られません）、サーバーを再起動して、設定を再度確認してください。

:::note
プロバイダーで PKCE が *任意* として有効になっている場合、またはまったく有効になっていない場合、Gramps Web が challenge を送信するかどうかにかかわらずログインは機能します。この設定が重要になるのは、PKCE を *必須* に設定したプロバイダー（またはクライアント）だけです。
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

リダイレクト URI `<BASE_URL>/api/oidc/callback/custom`（[必須のリダイレクト URI](#required-redirect-uris)を参照）を指定して、Pocket ID に OIDC クライアントを作成します。クライアントで「Require PKCE」を有効にした場合、Pocket ID は discovery ドキュメントで PKCE サポートを通知するため、Gramps Web で追加設定を行う必要はありません。次に、以下を設定します。

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Gramps Web 用のコミュニティ作成 OIDC セットアップガイドが、[Authelia 公式ドキュメントサイト](https://www.authelia.com/integration/openid-connect/clients/gramps/)で提供されています。

### Keycloak

Keycloak の設定の大部分は既定値のままにできます（*Client → Create client → Client authentication ON*）。
いくつか例外があります。

1. **OpenID スコープ** – すべての Keycloak バージョンで、既定では `openid` スコープが含まれているとは限りません。問題を避けるには、手動で追加してください: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **ロール** – ロールはクライアントレベルまたはレルム全体で割り当てることができます。

    * クライアントロールを使用している場合は、`OIDC_ROLE_CLAIM` 設定オプションを次のように設定します: `resource_access.[gramps-client-name].roles`
    * Gramps からロールを認識できるようにするには、*Client Scopes*（特定のクライアントの下ではなく、トップレベルのセクション）に移動し、次の操作を行います: *Roles → Mappers → client roles → Add to userinfo → ON.*
