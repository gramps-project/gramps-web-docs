---
title: Autenticação OIDC
description: Como permitir que usuários façam login no Gramps Web com provedores OpenID Connect, como Google, Microsoft, Keycloak, Authentik ou Authelia, incluindo mapeamento de funções.
---

O Gramps Web é compatível com autenticação OpenID Connect (OIDC), permitindo que você faça login usando provedores de identidade externos. Isso inclui os provedores integrados Google e Microsoft, além de provedores OIDC personalizados, como Keycloak, Authentik e Authelia.

:::caution[GitHub não é mais compatível como provedor OIDC]
Se você tiver definido `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` de uma versão anterior, remova-os — eles agora são ignorados, e os usuários que anteriormente faziam login via GitHub não podem mais fazer login dessa forma. O GitHub é um provedor OAuth 2.0, não um provedor OpenID Connect, e nunca retornou a declaração da qual o Gramps Web depende para identificar o usuário; portanto, essa integração nunca foi totalmente confiável.
:::

## Visão geral

A autenticação OIDC permite que você:

- Use provedores de identidade externos para autenticar usuários
- Ofereça suporte simultâneo a vários provedores de autenticação
- Mapeie grupos/funções OIDC para funções de usuário do Gramps Web
- Implemente Single Sign-On (SSO) e Single Sign-Out
- Opcionalmente desabilite a autenticação local por nome de usuário/senha

## Configuração

Para habilitar a autenticação OIDC, você precisa configurar as opções apropriadas no arquivo de configuração do Gramps Web ou nas variáveis de ambiente. Consulte a página [Configuração do servidor](../configuration/#settings-for-oidc-authentication) para obter a lista completa das opções OIDC disponíveis.

:::note
Ao usar variáveis de ambiente, lembre-se de prefixar cada nome de opção com `GRAMPSWEB_` (por exemplo, `GRAMPSWEB_OIDC_ENABLED`). Consulte [Arquivo de configuração versus variáveis de ambiente](../configuration/#configuration-file-vs-environment-variables) para obter detalhes.
:::

### Provedores integrados

O Gramps Web oferece suporte integrado a provedores de identidade populares. Para usá-los, você só precisa fornecer o ID e o segredo do cliente:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` e `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` e `OIDC_MICROSOFT_CLIENT_SECRET`

Você pode configurar vários provedores simultaneamente. O sistema detectará automaticamente quais provedores estão disponíveis com base nos valores de configuração.

:::tip[Microsoft: implantações de locatário único]
O provedor Microsoft integrado usa o endpoint `/common` de vários locatários e, por padrão, aceita logins de qualquer conta Microsoft. Se você quiser permitir usuários somente do seu próprio locatário, use o [provedor OIDC personalizado](#custom-oidc-providers) com o URL do emissor específico do seu locatário. Dessa forma, a validação do emissor continua ativa e os logins ficam restritos a esse locatário.
:::

### Provedores OIDC personalizados

Para provedores OIDC personalizados, como Keycloak, Authentik, Authelia ou um locatário Microsoft Entra de locatário único, use estas opções:

Key | Description
----|-------------
`OIDC_ENABLED` | Booleano que indica se a autenticação OIDC deve ser habilitada. Defina como `True`.
`OIDC_ISSUER` | URL do emissor do seu provedor. A descoberta é obtida de `<issuer>/.well-known/openid-configuration`.
`OIDC_CLIENT_ID` | ID do cliente do seu provedor OIDC
`OIDC_CLIENT_SECRET` | Segredo do cliente do seu provedor OIDC
`OIDC_NAME` | Nome de exibição personalizado (opcional; o padrão é "OIDC")
`OIDC_SCOPES` | Escopos OAuth (opcional; o padrão é "openid email profile")
`OIDC_USERNAME_CLAIM` | Declaração usada para gerar o nome de usuário (opcional; o padrão é "preferred_username")
`OIDC_PKCE` | Indica se PKCE deve ser usado; consulte [PKCE](#pkce) (opcional; habilitado automaticamente se o provedor for compatível)

### PKCE

Desde o Gramps Web API 3.23, o Gramps Web é compatível com [PKCE](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, método `S256`) para o fluxo de código de autorização. Alguns provedores de identidade, como o Pocket ID, podem ser configurados para *exigir* PKCE para um cliente e recusar logins que não o utilizem. Versões anteriores do Gramps Web API nunca usam PKCE, portanto os logins com esse tipo de cliente falham.

O uso de PKCE é decidido no momento do login da seguinte forma:

- Se `OIDC_PKCE` estiver definido como `True`, PKCE será usado.
- Se `OIDC_PKCE` estiver definido como `False`, PKCE não será usado, mesmo que o provedor seja compatível.
- Se `OIDC_PKCE` não estiver definido ou estiver definido, mas vazio, PKCE será usado se o documento de descoberta do provedor (`/.well-known/openid-configuration`) listar `S256` em `code_challenge_methods_supported`; caso contrário, não será usado.

Na maioria das configurações, você não precisa definir nada. Defina `OIDC_PKCE` como `True` se o seu provedor exigir PKCE, mas não anunciar `S256` no documento de descoberta, e como `False` se o seu provedor anunciar `S256`, mas não o processar corretamente. Como variáveis de ambiente, os booleanos devem estar em minúsculas (`GRAMPSWEB_OIDC_PKCE=true`); consulte [Configuração](../configuration/).

Para os provedores integrados, as opções correspondentes são `OIDC_GOOGLE_PKCE` e `OIDC_MICROSOFT_PKCE`.

O verificador de código PKCE é mantido na sessão do usuário entre o redirecionamento para o provedor e o callback; portanto, isso não exige nenhuma alteração nos URIs de redirecionamento.

### Configurações com várias árvores

Em um servidor com várias árvores, quando você faz login com uma identidade que já está vinculada a uma conta do Gramps Web, você entra na árvore dessa conta; nesse caso, a página de login simples funciona.

Para criar uma *nova* conta com uma identidade OIDC, o Gramps Web precisa saber a qual árvore ela deve pertencer. Portanto, novos usuários precisam começar pelo link de registro da árvore (`/register/<tree_id>`, consulte [Link de registro](../../administration/users/#registration-link-multi-tree-setup-only)) ou pela página de login da árvore (`/login/<tree_id>`). Ambas oferecem os provedores configurados. Se você tentar fazer login com uma identidade desconhecida pela página de login simples, a tentativa será recusada com uma mensagem indicando o link de registro. Isso requer o Gramps Web API 3.25.3 e o Gramps Web 26.11.2 ou posterior.

Nos bastidores, o login começa com:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

onde `tree` é opcional, exceto quando uma nova conta é criada. Passar o ID de uma árvore inexistente faz o login falhar. Em um servidor com uma única árvore, `tree` é opcional, mas, se fornecido, deve corresponder ao `TREE` configurado.

Uma identidade OIDC é vinculada exatamente a uma conta do Gramps Web, que, por sua vez, pertence exatamente a uma árvore — fazer login em uma árvore diferente faz a tentativa falhar, em vez de mover a conta. Não é possível vincular uma única identidade no provedor a contas em várias árvores; usuários que precisam acessar várias árvores precisam de identidades separadas no provedor, como nomes de usuário ou contas distintas.

:::caution
Uma conta de administrador do site sem árvore associada (consulte [criação de uma conta de administrador](../../administration/owner/)) não pode ser criada via OIDC, pois uma conta criada por um login OIDC sempre pertence a uma árvore. Crie essas contas com um nome de usuário e uma senha locais.
:::

### Aplicativos nativos

Aplicativos nativos, como os aplicativos móveis do Gramps Web, podem permitir que você faça login no navegador do sistema e receba o resultado em um link `https` do aplicativo. Desde o Gramps Web API 3.26, isso funciona se o link estiver listado em `OIDC_ALLOWED_REDIRECT_URIS`, por exemplo:

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

A documentação do aplicativo informa qual link você deve adicionar. Os URIs de redirecionamento registrados no provedor de identidade permanecem iguais.

## URIs de redirecionamento necessários

Ao configurar seu provedor OIDC, você precisa registrar o seguinte URI de redirecionamento:

**Para provedores OIDC compatíveis com curingas: (por exemplo, Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Onde `*` é um curinga de expressão regular. Dependendo do interpretador de expressões regulares do seu provedor, isso também pode ser `.*` ou algo semelhante.

Certifique-se de que as expressões regulares estejam habilitadas se o seu provedor exigir isso, como no Authentik.

**Para provedores OIDC que não são compatíveis com curingas: (por exemplo, Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

A árvore nunca faz parte do URI de redirecionamento, mesmo em servidores com várias árvores — ela é transmitida separadamente na sessão, pois os provedores exigem que o URI de redirecionamento corresponda exatamente ao URI registrado.

## Mapeamento de funções

O Gramps Web pode mapear automaticamente grupos ou funções OIDC do seu provedor de identidade para funções de usuário do Gramps Web. Isso permite que você gerencie as permissões dos usuários centralmente no provedor de identidade. O mapeamento de funções funciona da mesma forma para todos os provedores, integrados ou personalizados.

### Configuração

Use estas opções para configurar o mapeamento de funções:

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | O nome da declaração no token OIDC que contém os grupos/funções do usuário. O padrão é "groups". Caminhos pontilhados são compatíveis, por exemplo, `realm_access.roles`.
`OIDC_GROUP_ADMIN` | O nome do grupo/função do seu provedor OIDC que corresponde à função "Admin" do Gramps
`OIDC_GROUP_OWNER` | O nome do grupo/função do seu provedor OIDC que corresponde à função "Owner" do Gramps
`OIDC_GROUP_EDITOR` | O nome do grupo/função do seu provedor OIDC que corresponde à função "Editor" do Gramps
`OIDC_GROUP_CONTRIBUTOR` | O nome do grupo/função do seu provedor OIDC que corresponde à função "Contributor" do Gramps
`OIDC_GROUP_MEMBER` | O nome do grupo/função do seu provedor OIDC que corresponde à função "Member" do Gramps
`OIDC_GROUP_GUEST` | O nome do grupo/função do seu provedor OIDC que corresponde à função "Guest" do Gramps

### Comportamento do mapeamento de funções

Se nenhuma opção `OIDC_GROUP_*` estiver configurada, o mapeamento de funções ficará desativado e as funções serão gerenciadas manualmente no Gramps Web; nesse caso, novas contas OIDC serão criadas desabilitadas e precisarão ser aprovadas por um proprietário ou administrador existente (consulte [Primeiro login e inicialização](#first-login-and-bootstrapping) abaixo).

Depois que o mapeamento de funções for configurado, a cada login:

- Se a declaração de função estiver presente e você pertencer a um grupo mapeado, receberá a função correspondente.
- Se a declaração de função estiver presente, mas você não pertencer a nenhum grupo mapeado, sua função será definida como desabilitada. Esse é um padrão de falha segura, não um erro — o Gramps Web não pode inferir uma função para um grupo que não reconhece.
- Se a declaração de função estiver completamente ausente do token, a função existente permanecerá inalterada; uma nova conta ainda terá como padrão o estado desabilitado.

:::caution[O Google não envia uma declaração de grupos]
Os tokens do Google nunca incluem uma declaração `groups`; portanto, com o mapeamento de funções habilitado, os logins do Google se enquadram no caso "declaração ausente" acima: usuários existentes mantêm suas funções, mas novos usuários do Google são criados desabilitados e precisam de aprovação manual. Tenha isso em mente antes de habilitar o mapeamento de funções somente para outro provedor — isso, por si só, não desabilita usuários existentes do Google.
:::

O Microsoft Entra retorna funções de aplicativo e associações de grupos somente no token de ID, não no endpoint userinfo. O Gramps Web mescla as declarações do token de ID na resposta userinfo para que `OIDC_ROLE_CLAIM` funcione da mesma forma que para outros provedores; quando ambos contêm uma declaração, o valor de userinfo tem precedência.

## Primeiro login e inicialização

Novas contas criadas por OIDC começam desabilitadas, a menos que o mapeamento de funções atribua uma função a elas (consulte acima). Em uma instância totalmente nova, ninguém pode aprovar uma conta desabilitada e, se `OIDC_DISABLE_LOCAL_AUTH` também estiver habilitado, não haverá login por senha como alternativa.

:::caution[Configure um grupo de proprietário/administrador antes do primeiro login]
Antes que alguém faça login via OIDC pela primeira vez, defina `OIDC_GROUP_OWNER` (ou `OIDC_GROUP_ADMIN`) e certifique-se de que o primeiro usuário pertença a esse grupo no provedor. Caso contrário, a instância não poderá ser inicializada via OIDC.
:::

## Contas e nomes de usuário

As contas criadas via OIDC recebem um nome de usuário gerado, atribuído uma vez durante a criação da conta e nunca alterado em logins posteriores:

- Provedores integrados: `<provider>_<claim value>`, por exemplo, `microsoft_alice@contoso.com`
- Provedor personalizado: o valor puro da declaração, por exemplo, `alice`

Um sufixo numérico é acrescentado em caso de colisão. Não é possível renomear posteriormente o nome de usuário de uma conta criada via OIDC; por outro lado, o nome completo e o endereço de e-mail são atualizados a cada login.

Um login OIDC nunca se associa a uma conta local existente que, por acaso, compartilhe o mesmo endereço de e-mail — isso é intencional, pois vincular contas por e-mail é uma forma de tomada de controle de conta. Se você já tiver uma conta local, uma segunda conta separada será criada na primeira vez que fizer login via OIDC, a menos que primeiro vincule o provedor à sua conta.

Desde o Gramps Web API 3.24, você pode vincular identidades OIDC à sua conta existente e listá-las ou desvinculá-las em [Configurações do usuário > Métodos de login vinculados](../../user-guide/settings/#linked-sign-in-methods). A vinculação exige um login recente e é confirmada com o seu próprio token; portanto, também funciona quando o frontend está em uma origem diferente da API. Uma identidade pode pertencer a apenas uma conta; para vincular uma identidade que já tenha sua própria conta, um administrador precisa primeiro excluir essa conta (as edições permanecem, mas o histórico de revisões deixa de mostrar o nome dessa conta). A última identidade vinculada só pode ser desvinculada com a senha atual da conta e não pode ser desvinculada se `OIDC_DISABLE_LOCAL_AUTH` estiver definido.

Os endereços de e-mail do provedor só são armazenados se o provedor os marcar como verificados (ou omitir completamente a declaração `email_verified`); caso contrário, o login continuará sem armazenar um endereço de e-mail. Como os endereços de e-mail não precisam ser exclusivos desde o Gramps Web API 3.22, um endereço será armazenado mesmo que outra conta já o utilize.

## Logout OIDC

O Gramps Web oferece suporte ao Single Sign-Out (logout SSO) para provedores OIDC. `GET /api/oidc/logout/` procura o `end_session_endpoint` do provedor e o retorna como `logout_url` na resposta; é o frontend do Gramps Web que navega o navegador até esse endereço para encerrar efetivamente a sessão no provedor de identidade. `logout_url` é `null` quando o provedor não possui um `end_session_endpoint`.

:::caution[Os tokens não são revogados no logout]
Sair apenas encerra a sessão do navegador; atualmente não há como revogar um token do Gramps Web que já tenha sido emitido. Os tokens permanecem válidos até expirarem (`JWT_ACCESS_TOKEN_EXPIRES`, cujo padrão é de 15 minutos para tokens de acesso), independentemente de você ter saído posteriormente do Gramps Web ou do provedor de identidade.
:::

## Solução de problemas

Comece pelo ponto em que o login é interrompido e siga o caminho correspondente. O Gramps Web registra o motivo de um callback com falha (procure `OIDC callback error for provider` no log do servidor), que normalmente é mais específico do que a mensagem exibida no navegador.

**1. O botão de login não aparece?**

- Verifique `<BASE_URL>/api/oidc/config/`. Se `enabled` for `false` ou `providers` estiver vazio, o OIDC não está configurado: `OIDC_ENABLED` deve ser `True`, e um provedor personalizado precisa de `OIDC_ISSUER` e `OIDC_CLIENT_ID`.
- Um provedor integrado (Google, Microsoft) só é registrado se o ID e o segredo do cliente estiverem definidos.
- Procure no log do servidor, durante a inicialização, a mensagem `Could not load discovery document`. Isso significa que o servidor não conseguiu acessar `<issuer>/.well-known/openid-configuration` (ou `OIDC_OPENID_CONFIG_URL`). O sistema tenta novamente no primeiro uso, mas o contêiner do Gramps Web precisa conseguir resolver e acessar o próprio URL do emissor, não apenas o seu navegador.

**2. O navegador exibe um erro logo depois de ser enviado ao provedor?**

O erro é exibido pelo provedor de identidade, antes de você fazer login.

- *"redirect URI mismatch"* (ou algo semelhante): o URI de redirecionamento registrado no provedor deve corresponder exatamente, incluindo esquema, host, porta e ID do provedor. Consulte [URIs de redirecionamento necessários](#required-redirect-uris). Observe que ele é construído a partir de `BASE_URL`; portanto, um `BASE_URL` incorreto gera um URI de redirecionamento incorreto.
- *Um erro de PKCE* (por exemplo, `invalid_request`, "code challenge required" ou um parâmetro `code_challenge` ausente): o provedor exige PKCE, mas o Gramps Web não o enviou. Vá para o [caminho de PKCE](#pkce-branch) abaixo.

**3. O provedor aceita o login, mas o Gramps Web exibe um erro?**

- *`mismatching_state` ou o erro menciona a sessão ou o estado*: o navegador não enviou de volta o cookie de sessão que o Gramps Web definiu quando o login começou. Esse cookie também contém o verificador de código PKCE. Certifique-se de que o endereço no navegador corresponda ao `BASE_URL` (mesmo esquema e host), que um proxy reverso encaminhe os cookies e o host original e que o login seja iniciado e concluído na mesma aba ou janela do navegador.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: verifique no log do servidor o motivo subjacente. Causas comuns incluem um segredo de cliente incorreto, um URL de emissor que não corresponde à declaração `iss` dos tokens e o provedor retornar um erro ao callback, como um erro de PKCE.
- *Tentativas demais*: os endpoints de login e callback têm limite de taxa (5 solicitações por minuto). Aguarde um minuto e tente novamente.

**4. O login é bem-sucedido, mas você vê "Account Under Review" ou não consegue fazer nada?**

Novas contas são criadas desabilitadas, a menos que o mapeamento de funções atribua uma função a elas. Consulte [Primeiro login e inicialização](#first-login-and-bootstrapping) e [Comportamento do mapeamento de funções](#role-mapping-behavior). Um administrador também pode ativar a conta em Configurações > Administração > Gerenciar usuários.

### Caminho de PKCE

O Gramps Web decide se deve usar PKCE quando um login começa (consulte [PKCE](#pkce)). Para descobrir o que aconteceu na sua configuração, responda às perguntas a seguir na ordem:

1. **`OIDC_PKCE` está definido?** (Para provedores integrados, `OIDC_GOOGLE_PKCE` ou `OIDC_MICROSOFT_PKCE`.)
    - `True`: PKCE é usado. Pule para a pergunta 3.
    - `False`: PKCE está deliberadamente desativado e o documento de descoberta do provedor é ignorado. Se o seu provedor exigir PKCE, remova a opção ou defina-a como `True`.
    - Não definido ou vazio: continue com a pergunta 2.
2. **O documento de descoberta lista `S256`?** Abra `<issuer>/.well-known/openid-configuration` e procure `S256` em `code_challenge_methods_supported`.
    - Sim: PKCE é usado automaticamente. Continue com a pergunta 3.
    - Não ou campo ausente: PKCE **não** é usado. Defina `OIDC_PKCE` como `True` se o seu provedor exigir isso. Verifique também no log do servidor a mensagem `Could not check the provider for PKCE support`, que significa que não foi possível obter o documento de descoberta e, portanto, PKCE foi deixado desativado.
3. **O PKCE foi realmente enviado?** Inicie um login e observe o endereço da página de login do provedor (ou o primeiro redirecionamento na aba de rede do navegador). Ele deve conter `code_challenge=` e `code_challenge_method=S256`.
    - Presente, mas o login ainda falha no callback: o provedor rejeitou o verificador de código. O cookie de sessão pode ter sido perdido entre o redirecionamento e o callback (consulte o caminho 3 acima) ou o provedor não é compatível com `S256`; nesse caso, defina `OIDC_PKCE` como `False` se o provedor não exigir PKCE.
    - Ausente: as opções acima não foram aplicadas. Verifique se a variável de ambiente tem o prefixo correto e um valor em minúsculas (por exemplo, `GRAMPSWEB_OIDC_PKCE=true` no Docker; `True` não é lido como booleano), reinicie o servidor e verifique novamente a configuração.

:::note
Com o PKCE habilitado como *opcional* no provedor, ou não habilitado, os logins funcionam independentemente de o Gramps Web enviar ou não um desafio. Somente provedores (ou clientes) configurados para *exigir* PKCE tornam essa opção relevante.
:::

## Exemplos de configuração

### Provedor OIDC personalizado (Keycloak)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # sua chave secreta
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Configuração OIDC personalizada
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Family SSO"
OIDC_SCOPES="openid email profile"
OIDC_AUTO_REDIRECT=True  # Opcional: redirecionar automaticamente para o login SSO
OIDC_DISABLE_LOCAL_AUTH=True  # Opcional: desabilitar o login por nome de usuário/senha

# Opcional: mapeamento de grupos OIDC para funções do Gramps
OIDC_ROLE_CLAIM="groups"  # ou "roles", dependendo do seu provedor
OIDC_GROUP_ADMIN="gramps-admins"
OIDC_GROUP_EDITOR="gramps-editors"
OIDC_GROUP_MEMBER="gramps-members"

EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Usar SSL implícito para a porta 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # sua senha SMTP
DEFAULT_FROM_EMAIL="gramps@example.com"
```

### Provedor integrado (Google)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # sua chave secreta
USER_DB_URI="sqlite:////path/to/users.sqlite"

# OAuth do Google
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Vários provedores

Você pode habilitar vários provedores OIDC simultaneamente:

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # sua chave secreta
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Provedor personalizado
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Company SSO"

# OAuth do Google
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"

# OAuth da Microsoft
OIDC_MICROSOFT_CLIENT_ID="your-microsoft-client-id"
OIDC_MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"
```

### Pocket ID

Crie um cliente OIDC no Pocket ID com o URI de redirecionamento `<BASE_URL>/api/oidc/callback/custom` (consulte [URIs de redirecionamento necessários](#required-redirect-uris)). Se você habilitar "Require PKCE" para o cliente, nenhuma configuração adicional do Gramps Web será necessária, pois o Pocket ID anuncia suporte a PKCE no documento de descoberta. Em seguida, configure:

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Um guia de configuração de OIDC para o Gramps Web criado pela comunidade está disponível no [site oficial da documentação do Authelia](https://www.authelia.com/integration/openid-connect/clients/gramps/).

### Keycloak

A maior parte da configuração do Keycloak pode permanecer com os valores padrão (*Client → Create client → Client authentication ON*).

Há algumas exceções:

1. **Escopo OpenID** – O escopo `openid` não é incluído por padrão em todas as versões do Keycloak. Para evitar problemas, adicione-o manualmente: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Funções** – As funções podem ser atribuídas no nível do cliente ou globalmente por realm.

    * Se você estiver usando funções de cliente, defina a opção de configuração `OIDC_ROLE_CLAIM` como: `resource_access.[gramps-client-name].roles`
    * Para tornar as funções visíveis ao Gramps, navegue até *Client Scopes* (a seção de nível superior, não dentro do cliente específico) e, em seguida, selecione: *Roles → Mappers → client roles → Add to userinfo → ON.*
