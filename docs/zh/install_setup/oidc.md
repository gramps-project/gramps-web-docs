---
title: OIDC 身份验证
description: 如何使用 Google、Microsoft、Keycloak、Authentik 或 Authelia 等 OpenID Connect 提供商让用户登录 Gramps Web，包括角色映射。
---

Gramps Web 支持 OpenID Connect（OIDC）身份验证，允许用户使用外部身份提供商登录。其中包括内置的 Google 和 Microsoft 提供商，以及 Keycloak、Authentik 和 Authelia 等自定义 OIDC 提供商。

:::caution[不再支持 GitHub 作为 OIDC 提供商]
如果您在早期版本中设置了 `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET`，请移除它们——现在这些设置会被忽略，之前通过 GitHub 登录的用户也无法再通过这种方式登录。GitHub 是 OAuth 2.0 提供商，而不是 OpenID Connect 提供商，并且从未返回 Gramps Web 用于识别身份的声明，因此它从未完全可靠。
:::

## 概述

OIDC 身份验证允许您：

- 使用外部身份提供商进行用户身份验证
- 同时支持多个身份验证提供商
- 将 OIDC 组/角色映射到 Gramps Web 用户角色
- 实现单点登录（SSO）和单点注销
- 可选择禁用本地用户名/密码身份验证

## 配置

要启用 OIDC 身份验证，您需要在 Gramps Web 配置文件或环境变量中配置相应设置。有关可用 OIDC 设置的完整列表，请参阅[服务器配置](../configuration/#settings-for-oidc-authentication)页面。

:::note
使用环境变量时，请记得为每个设置名称添加 `GRAMPSWEB_` 前缀（例如 `GRAMPSWEB_OIDC_ENABLED`）。详情请参阅[配置文件与环境变量](../configuration/#configuration-file-vs-environment-variables)。
:::

### 内置提供商

Gramps Web 内置支持常用的身份提供商。要使用这些提供商，您只需提供客户端 ID 和客户端密钥：

- **Google**：`OIDC_GOOGLE_CLIENT_ID` 和 `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**：`OIDC_MICROSOFT_CLIENT_ID` 和 `OIDC_MICROSOFT_CLIENT_SECRET`

您可以同时配置多个提供商。系统会根据配置值自动检测可用的提供商。

:::tip[Microsoft：单租户部署]
内置 Microsoft 提供商使用多租户 `/common` 端点，并且按设计接受来自任何 Microsoft 帐户的登录。如果您只想允许自己租户中的用户，请改用带有租户专用颁发者 URL 的[自定义 OIDC 提供商](#custom-oidc-providers)，这样可以保持颁发者验证处于启用状态，并将登录限制在该租户内。
:::

### 自定义 OIDC 提供商

对于自定义 OIDC 提供商（例如 Keycloak、Authentik、Authelia 或单租户 Microsoft Entra 租户），请使用以下设置：

Key | Description
----|-------------
`OIDC_ENABLED` | 布尔值，是否启用 OIDC 身份验证。设置为 `True`。
`OIDC_ISSUER` | 您的提供商颁发者 URL。发现文档从 `<issuer>/.well-known/openid-configuration` 获取。
`OIDC_CLIENT_ID` | 您的 OIDC 提供商的客户端 ID
`OIDC_CLIENT_SECRET` | 您的 OIDC 提供商的客户端密钥
`OIDC_NAME` | 自定义显示名称（可选，默认为 "OIDC"）
`OIDC_SCOPES` | OAuth 作用域（可选，默认为 "openid email profile"）
`OIDC_USERNAME_CLAIM` | 用于生成用户名的声明（可选，默认为 "preferred_username"）
`OIDC_PKCE` | 是否使用 PKCE，参见 [PKCE](#pkce)（可选，如果提供商支持则自动启用）

### PKCE

从 Gramps Web API 3.23 开始，Gramps Web 支持在授权码流程中使用 [PKCE](https://datatracker.ietf.org/doc/html/rfc7636)（Proof Key for Code Exchange，`S256` 方法）。某些身份提供商（例如 Pocket ID）可以配置为要求客户端使用 PKCE，并拒绝未使用 PKCE 的登录。旧版本的 Gramps Web API 从不使用 PKCE，因此使用此类客户端的登录会失败。

是否使用 PKCE 会在登录时按以下方式决定：

- 如果 `OIDC_PKCE` 设置为 `True`，则使用 PKCE。
- 如果 `OIDC_PKCE` 设置为 `False`，则不使用 PKCE，即使提供商支持 PKCE。
- 如果未设置 `OIDC_PKCE`，或者已设置但值为空，则当提供商的发现文档（`/.well-known/openid-configuration`）在 `code_challenge_methods_supported` 中列出 `S256` 时使用 PKCE，否则不使用。

对于大多数设置，您无需配置任何内容。如果您的提供商要求 PKCE，但未在发现文档中公布 `S256`，请将 `OIDC_PKCE` 设置为 `True`；如果您的提供商公布了 `S256` 但处理不正确，请将其设置为 `False`。使用环境变量时，布尔值必须使用小写（`GRAMPSWEB_OIDC_PKCE=true`），请参阅[配置](../configuration/)。

对于内置提供商，相应的选项为 `OIDC_GOOGLE_PKCE` 和 `OIDC_MICROSOFT_PKCE`。

PKCE 代码验证器会在重定向到提供商和回调之间保存在用户会话中，因此无需更改重定向 URI。

### 多树设置

在多树服务器上，如果用户使用的身份已链接到某个 Gramps Web 帐户，则该用户会登录该帐户所属的树，因此普通登录页面对其有效。

要使用 OIDC 身份创建*新*帐户，Gramps Web 需要知道该帐户应属于哪棵树。因此，新用户必须从该树的注册链接（`/register/<tree_id>`，请参阅[注册链接](../../administration/users/#registration-link-multi-tree-setup-only)）或该树的登录页面（`/login/<tree_id>`）开始。两者都会提供已配置的提供商。使用未知身份从普通登录页面登录时，系统会拒绝登录，并显示指向注册链接的消息。这需要 Gramps Web API 3.25.3 以及 Gramps Web 26.11.2 或更高版本。

在后台，登录从以下请求开始：

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

其中，除非创建新帐户，否则 `tree` 为可选参数。传入不存在的树的 ID 会导致登录失败。在单树服务器上，`tree` 为可选参数，但如果提供，则必须与配置的 `TREE` 匹配。

一个 OIDC 身份恰好绑定到一个 Gramps Web 帐户，而该帐户又恰好属于一棵树——针对不同树登录会失败，而不会移动该帐户。无法将提供商处的单个身份链接到多个树中的帐户；需要访问多个树的用户必须在提供商处使用不同的身份（例如不同的用户名或帐户）。

:::caution
没有关联树的网站管理员帐户（请参阅[创建管理员帐户](../../administration/owner/)）无法通过 OIDC 创建，因为通过 OIDC 登录创建的帐户始终属于一棵树。请使用本地用户名和密码创建此类帐户。
:::

### 原生应用

原生应用（例如 Gramps Web 的移动应用）可以让用户在系统浏览器中登录，并在应用的 `https` 链接处接收结果。从 Gramps Web API 3.26 开始，只要该链接列在 `OIDC_ALLOWED_REDIRECT_URIS` 中即可正常工作，例如：

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

应用的文档会告诉您应添加哪个链接。在身份提供商处注册的重定向 URI 保持不变。

## 必需的重定向 URI

配置 OIDC 提供商时，您必须注册以下重定向 URI：

**对于支持通配符的 OIDC 提供商：（例如 Authentik）**

- `https://your-gramps-backend.com/api/oidc/callback/*`

其中 `*` 是正则表达式通配符。根据提供商的正则表达式解释器，这也可能是 `.*` 或类似形式。
如果您的提供商要求启用正则表达式，请确保已启用（例如 Authentik）。

**对于不支持通配符的 OIDC 提供商：（例如 Authelia）**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

即使在多树服务器上，树也不会出现在重定向 URI 中——它会单独保存在会话中，因为提供商要求重定向 URI 与注册值完全匹配。

## 角色映射

Gramps Web 可以自动将身份提供商中的 OIDC 组或角色映射到 Gramps Web 用户角色。这样，您就可以在身份提供商中集中管理用户权限。角色映射对所有提供商都以相同方式工作，无论是内置提供商还是自定义提供商。

### 配置

使用以下设置配置角色映射：

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | OIDC 令牌中包含用户组/角色的声明名称。默认为 "groups"。支持点号路径，例如 `realm_access.roles`。
`OIDC_GROUP_ADMIN` | OIDC 提供商中映射到 Gramps "Admin" 角色的组/角色名称
`OIDC_GROUP_OWNER` | OIDC 提供商中映射到 Gramps "Owner" 角色的组/角色名称
`OIDC_GROUP_EDITOR` | OIDC 提供商中映射到 Gramps "Editor" 角色的组/角色名称
`OIDC_GROUP_CONTRIBUTOR` | OIDC 提供商中映射到 Gramps "Contributor" 角色的组/角色名称
`OIDC_GROUP_MEMBER` | OIDC 提供商中映射到 Gramps "Member" 角色的组/角色名称
`OIDC_GROUP_GUEST` | OIDC 提供商中映射到 Gramps "Guest" 角色的组/角色名称

### 角色映射行为

如果完全没有配置任何 `OIDC_GROUP_*` 设置，则角色映射处于关闭状态，角色由 Gramps Web 手动管理；此时新建的 OIDC 帐户会被禁用，并需要现有所有者或管理员批准（请参阅下方的[首次登录和引导设置](#first-login-and-bootstrapping)）。

配置角色映射后，每次登录时：

- 如果角色声明存在，并且用户属于某个已映射的组，则为其分配相应角色。
- 如果角色声明存在，但用户不属于任何已映射的组，则其角色会被设置为禁用。这是默认的失败关闭行为，而不是错误——Gramps Web 无法为它不认识的组推断角色。
- 如果令牌中完全没有角色声明，则现有角色保持不变；新帐户仍默认为禁用状态。

:::caution[Google 不会发送 groups 声明]
Google 的令牌从不包含 `groups` 声明，因此启用角色映射后，Google 登录会落入上述“声明缺失”情况：现有用户保留其角色，但新 Google 用户会被创建为禁用状态，需要手动批准。在仅为其他提供商启用角色映射前，请牢记这一点——这本身不会禁用现有 Google 用户。
:::

Microsoft Entra 仅在 ID 令牌中返回应用角色和组成员身份，不会从 userinfo 端点返回。Gramps Web 会将 ID 令牌中的声明合并到 userinfo 响应中，因此 `OIDC_ROLE_CLAIM` 对 Microsoft Entra 的工作方式与其他提供商相同；如果两者都包含某个声明，则以 userinfo 值为准。

## 首次登录和引导设置

通过 OIDC 创建的新帐户默认处于禁用状态，除非角色映射为其分配了角色（见上文）。在全新实例中，没有人可以批准禁用帐户；如果同时启用了 `OIDC_DISABLE_LOCAL_AUTH`，也没有密码登录可作为备用方式。

:::caution[首次登录前配置所有者/管理员组]
在任何人首次通过 OIDC 登录之前，请设置 `OIDC_GROUP_OWNER`（或 `OIDC_GROUP_ADMIN`），并确保第一位用户在提供商处属于该组。否则，实例将完全无法通过 OIDC 完成引导设置。
:::

## 帐户和用户名

通过 OIDC 创建的帐户会获得一个生成的用户名，该用户名在创建帐户时分配，并且在后续登录时不会更改：

- 内置提供商：`<provider>_<claim value>`，例如 `microsoft_alice@contoso.com`
- 自定义提供商：原始声明值，例如 `alice`

如果发生冲突，则会追加数字后缀。之后无法重命名 OIDC 创建的帐户的用户名；相比之下，完整姓名和电子邮件地址会在每次登录时刷新。

OIDC 登录绝不会将自身附加到一个恰好使用相同电子邮件地址的现有本地帐户——这是有意设计的，因为通过电子邮件链接帐户可能导致帐户被接管。已有本地帐户的用户首次通过 OIDC 登录时，会获得第二个独立帐户，除非其先将提供商链接到现有帐户。

从 Gramps Web API 3.24 开始，用户可以在[用户设置 > 已链接的登录方式](../../user-guide/settings/#linked-sign-in-methods)下将 OIDC 身份链接到现有帐户，并查看和取消链接身份。链接需要最近一次登录，并通过用户自己的令牌确认，因此即使前端与 API 位于不同源，也可以正常工作。一个身份只能属于一个帐户；若要链接一个已经拥有自身帐户的身份，管理员必须先删除该帐户（其编辑内容会保留，但修订历史不再显示其姓名）。最后一个已链接身份只能使用帐户当前密码取消链接；如果设置了 `OIDC_DISABLE_LOCAL_AUTH`，则完全无法取消链接。

仅当提供商将电子邮件标记为已验证（或完全省略 `email_verified` 声明）时，才会存储来自提供商的电子邮件地址；否则登录会继续进行，但不会存储电子邮件地址。由于电子邮件地址不必唯一（从 Gramps Web API 3.22 开始），即使另一个帐户已使用该地址，系统也会存储该地址。

## OIDC 注销

Gramps Web 支持 OIDC 提供商的单点注销（SSO 注销）。`GET /api/oidc/logout/` 会查找提供商的 `end_session_endpoint`，并在响应中以 `logout_url` 返回该地址；实际结束身份提供商会话的是 Gramps Web 前端，前端会将浏览器导航到该地址。当提供商没有 `end_session_endpoint` 时，`logout_url` 为 `null`。

:::caution[注销时不会撤销令牌]
注销只会结束浏览器会话；目前无法撤销已经签发的 Gramps Web 令牌。令牌会一直有效到过期（`JWT_ACCESS_TOKEN_EXPIRES`，访问令牌默认为 15 分钟），无论用户之后是否在 Gramps Web 或身份提供商处注销。
:::

## 故障排除

从登录停止的位置开始，并按照对应分支操作。Gramps Web 会记录回调失败的原因（在服务器日志中查找 `OIDC callback error for provider`），通常比浏览器中显示的消息更具体。

**1. 登录按钮是否缺失？**

- 检查 `<BASE_URL>/api/oidc/config/`。如果 `enabled` 为 `false` 或 `providers` 为空，则表示 OIDC 未配置：`OIDC_ENABLED` 必须为 `True`，并且自定义提供商需要同时设置 `OIDC_ISSUER` 和 `OIDC_CLIENT_ID`。
- 只有同时设置客户端 ID 和客户端密钥时，内置提供商（Google、Microsoft）才会注册。
- 在服务器启动时查看日志中是否有 `Could not load discovery document`。这表示服务器无法访问 `<issuer>/.well-known/openid-configuration`（或 `OIDC_OPENID_CONFIG_URL`）。系统会在首次使用时重试，但 Gramps Web 容器本身必须能够解析并访问颁发者 URL，而不仅仅是您的浏览器能够访问。

**2. 浏览器被发送到提供商后是否立即出现错误？**

该错误由身份提供商显示，发生在您登录之前。

- *“redirect URI mismatch”*（或类似错误）：在提供商处注册的重定向 URI 必须完全匹配，包括方案、主机、端口和提供商 ID。请参阅[必需的重定向 URI](#required-redirect-uris)。请注意，该 URI 根据 `BASE_URL` 构建，因此错误的 `BASE_URL` 会产生错误的重定向 URI。
- *PKCE 错误*（例如 `invalid_request`、“code challenge required”或缺少 `code_challenge` 参数）：提供商要求 PKCE，但 Gramps Web 未发送 PKCE。请转到下方的 [PKCE 分支](#pkce-branch)。

**3. 提供商接受登录后，Gramps Web 是否显示错误？**

- *`mismatching_state`，或错误提到会话或 state*：浏览器没有返回 Gramps Web 在登录开始时设置的会话 Cookie。此 Cookie 还携带 PKCE 代码验证器。请确保浏览器中的地址与 `BASE_URL` 匹配（方案和主机相同），反向代理会传递 Cookie 和原始主机，并且登录是在同一个浏览器标签页或窗口中开始和完成的。
- *`OIDC authentication failed for <provider>`（HTTP 401）*：检查服务器日志中的底层原因。常见原因包括客户端密钥错误、颁发者 URL 与令牌的 `iss` 声明不匹配，以及提供商向回调返回错误（例如 PKCE，见下文）。
- *尝试次数过多*：登录和回调端点受到速率限制（每分钟 5 个请求）。请等待一分钟后重试。

**4. 登录成功但看到“帐户审核中”，或无法执行任何操作？**

除非角色映射分配了角色，否则新帐户会被创建为禁用状态。请参阅[首次登录和引导设置](#first-login-and-bootstrapping)以及[角色映射行为](#role-mapping-behavior)。管理员也可以在“设置 > 管理 > 管理用户”下激活帐户。

### PKCE 分支

Gramps Web 会在登录开始时决定是否使用 PKCE（请参阅 [PKCE](#pkce)）。要了解您的设置发生了什么，请按顺序回答以下问题：

1. **是否设置了 `OIDC_PKCE`？**（对于内置提供商，则为 `OIDC_GOOGLE_PKCE` 或 `OIDC_MICROSOFT_PKCE`。）
    - `True`：使用 PKCE。跳到问题 3。
    - `False`：PKCE 被明确关闭，并且会忽略提供商的发现文档。如果您的提供商要求 PKCE，请移除该设置或将其设置为 `True`。
    - 未设置或为空：继续问题 2。
2. **发现文档是否列出了 `S256`？** 打开 `<issuer>/.well-known/openid-configuration`，并在 `code_challenge_methods_supported` 中查找 `S256`。
    - 是：自动使用 PKCE。继续问题 3。
    - 否，或字段缺失：不使用 PKCE。如果您的提供商要求 PKCE，请将 `OIDC_PKCE` 设置为 `True`。同时检查服务器日志中是否有 `Could not check the provider for PKCE support`，这表示无法获取发现文档，因此 PKCE 被关闭。
3. **是否确实发送了 PKCE？** 开始登录，并查看提供商登录页面的地址（或浏览器网络标签页中的第一次重定向）。其中应包含 `code_challenge=` 和 `code_challenge_method=S256`。
    - 存在，但登录仍在回调时失败：提供商拒绝了代码验证器。重定向与回调之间可能丢失了会话 Cookie（请参阅上面的分支 3），或者提供商不支持 `S256`；如果提供商不要求 PKCE，请将 `OIDC_PKCE` 设置为 `False`。
    - 不存在：上面的设置未生效。检查环境变量是否使用了正确的前缀以及小写值（例如 Docker 中的 `GRAMPSWEB_OIDC_PKCE=true`；`True` 不会被读取为布尔值），重启服务器，然后再次查看配置。

:::note
如果提供商将 PKCE 配置为*可选*，或完全未启用 PKCE，则无论 Gramps Web 是否发送质询，登录都能正常工作。只有配置为*要求* PKCE 的提供商（或客户端）才会使此设置产生影响。
:::

## 配置示例

### 自定义 OIDC 提供商（Keycloak）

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

### 内置提供商（Google）

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### 多个提供商

您可以同时启用多个 OIDC 提供商：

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

在 Pocket ID 中创建 OIDC 客户端，并使用重定向 URI `<BASE_URL>/api/oidc/callback/custom`（请参阅[必需的重定向 URI](#required-redirect-uris)）。如果为客户端启用“Require PKCE”，则无需额外的 Gramps Web 配置，因为 Pocket ID 会在其发现文档中公布 PKCE 支持。然后配置：

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

[Authelia 官方文档网站](https://www.authelia.com/integration/openid-connect/clients/gramps/)提供了社区编写的 Gramps Web OIDC 设置指南。

### Keycloak

Keycloak 的大多数配置可以保留默认值（*Client → Create client → Client authentication ON*）。
但有几个例外：

1. **OpenID 作用域**——并非所有 Keycloak 版本默认都包含 `openid` 作用域。为避免问题，请手动添加：*Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default*。
2. **角色**——角色可以在客户端级别分配，也可以在整个 realm 中全局分配。

    * 如果您使用客户端角色，请将 `OIDC_ROLE_CLAIM` 配置选项设置为：`resource_access.[gramps-client-name].roles`
    * 要让 Gramps 能够看到角色，请导航到 *Client Scopes*（顶层部分，而不是特定客户端下的部分），然后选择：*Roles → Mappers → client roles → Add to userinfo → ON*。
