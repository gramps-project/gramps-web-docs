---
title: Autenticazione OIDC
description: Come consentire agli utenti di accedere a Gramps Web con provider OpenID Connect come Google, Microsoft, Keycloak, Authentik o Authelia, inclusa la mappatura dei ruoli.
---

Gramps Web supporta l'autenticazione OpenID Connect (OIDC), consentendo agli utenti di accedere utilizzando provider di identità esterni. Sono inclusi i provider integrati Google e Microsoft, oltre a provider OIDC personalizzati come Keycloak, Authentik e Authelia.

:::caution[GitHub non è più supportato come provider OIDC]
Se hai impostato `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` in una versione precedente, rimuovili: ora vengono ignorati e gli utenti che avevano precedentemente effettuato l'accesso tramite GitHub non possono più accedere in questo modo. GitHub è un provider OAuth 2.0, non un provider OpenID Connect, e non ha mai restituito il claim su cui Gramps Web fa affidamento per l'identità; pertanto non è mai stato completamente affidabile.
:::

## Panoramica

L'autenticazione OIDC ti consente di:

- Utilizzare provider di identità esterni per l'autenticazione degli utenti
- Supportare simultaneamente più provider di autenticazione
- Mappare i gruppi/ruoli OIDC ai ruoli degli utenti di Gramps Web
- Implementare il Single Sign-On (SSO) e il Single Sign-Out
- Disabilitare facoltativamente l'autenticazione locale con nome utente/password

## Configurazione

Per abilitare l'autenticazione OIDC, devi configurare le impostazioni appropriate nel file di configurazione di Gramps Web o nelle variabili d'ambiente. Consulta la pagina [Configurazione del server](../configuration/#settings-for-oidc-authentication) per un elenco completo delle impostazioni OIDC disponibili.

:::note
Quando utilizzi variabili d'ambiente, ricorda di anteporre `GRAMPSWEB_` al nome di ogni impostazione (ad esempio `GRAMPSWEB_OIDC_ENABLED`). Per i dettagli, consulta [File di configurazione e variabili d'ambiente](../configuration/#configuration-file-vs-environment-variables).
:::

### Provider integrati

Gramps Web supporta integrando i provider di identità più diffusi. Per utilizzarli, devi solo fornire l'ID client e il segreto client:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` e `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` e `OIDC_MICROSOFT_CLIENT_SECRET`

Puoi configurare più provider simultaneamente. Il sistema rileverà automaticamente quali provider sono disponibili in base ai valori di configurazione.

:::tip[Microsoft: distribuzioni con tenant singolo]
Il provider Microsoft integrato utilizza l'endpoint multi-tenant `/common` e, per progettazione, accetta gli accessi da qualsiasi account Microsoft. Se vuoi consentire l'accesso solo agli utenti del tuo tenant, utilizza invece il [provider OIDC personalizzato](#custom-oidc-providers) con l'URL dell'issuer specifico del tuo tenant: in questo modo la convalida dell'issuer rimane attiva e gli accessi vengono limitati a quel tenant.
:::

### Provider OIDC personalizzati

Per i provider OIDC personalizzati (come Keycloak, Authentik, Authelia o un tenant Microsoft Entra con tenant singolo), utilizza queste impostazioni:

Key | Description
----|-------------
`OIDC_ENABLED` | Valore booleano che indica se abilitare l'autenticazione OIDC. Impostalo su `True`.
`OIDC_ISSUER` | URL dell'issuer del tuo provider. Il rilevamento viene effettuato da `<issuer>/.well-known/openid-configuration`.
`OIDC_CLIENT_ID` | ID client del tuo provider OIDC
`OIDC_CLIENT_SECRET` | Segreto client del tuo provider OIDC
`OIDC_NAME` | Nome visualizzato personalizzato (facoltativo, il valore predefinito è "OIDC")
`OIDC_SCOPES` | Scope OAuth (facoltativo, il valore predefinito è "openid email profile")
`OIDC_USERNAME_CLAIM` | Claim utilizzato per generare il nome utente (facoltativo, il valore predefinito è "preferred_username")
`OIDC_PKCE` | Indica se utilizzare PKCE; consulta [PKCE](#pkce) (facoltativo, abilitato automaticamente se il provider lo supporta)

### PKCE

A partire da Gramps Web API 3.23, Gramps Web supporta [PKCE](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, metodo `S256`) per il flusso del codice di autorizzazione. Alcuni provider di identità, come Pocket ID, possono essere configurati per *richiedere* PKCE per un client e rifiutare gli accessi che non lo utilizzano. Le versioni precedenti di Gramps Web API non utilizzano mai PKCE, quindi gli accessi con un client di questo tipo non vanno a buon fine.

L'utilizzo di PKCE viene deciso al momento dell'accesso come segue:

- Se `OIDC_PKCE` è impostato su `True`, PKCE viene utilizzato.
- Se `OIDC_PKCE` è impostato su `False`, PKCE non viene utilizzato, anche se il provider lo supporta.
- Se `OIDC_PKCE` non è impostato, oppure è impostato ma vuoto, PKCE viene utilizzato se il documento di rilevamento del provider (`/.well-known/openid-configuration`) elenca `S256` in `code_challenge_methods_supported`; in caso contrario non viene utilizzato.

Per la maggior parte delle configurazioni non devi impostare nulla. Imposta `OIDC_PKCE` su `True` se il tuo provider richiede PKCE ma non dichiara `S256` nel documento di rilevamento, e su `False` se il tuo provider dichiara `S256` ma lo gestisce in modo errato. Come variabili d'ambiente, i valori booleani devono essere in minuscolo (`GRAMPSWEB_OIDC_PKCE=true`); consulta [Configurazione](../configuration/).

Per i provider integrati, le opzioni corrispondenti sono `OIDC_GOOGLE_PKCE` e `OIDC_MICROSOFT_PKCE`.

Il verificatore del codice PKCE viene conservato nella sessione dell'utente tra il reindirizzamento al provider e il callback, quindi non è necessaria alcuna modifica agli URI di reindirizzamento.

### Configurazioni multi-albero

Su un server multi-albero, un utente che accede con un'identità già collegata a un account Gramps Web viene autenticato nell'albero dell'account; per questo, la normale pagina di accesso funziona.

Per creare un *nuovo* account con un'identità OIDC, Gramps Web deve conoscere l'albero a cui deve appartenere. I nuovi utenti devono quindi iniziare dal link di registrazione dell'albero (`/register/<tree_id>`, consulta [Link di registrazione](../../administration/users/#registration-link-multi-tree-setup-only)) oppure dalla pagina di accesso dell'albero (`/login/<tree_id>`). Entrambe le pagine offrono i provider configurati. L'accesso con un'identità sconosciuta dalla normale pagina di accesso viene rifiutato con un messaggio che rimanda al link di registrazione. Questa funzionalità richiede Gramps Web API 3.25.3 e Gramps Web 26.11.2 o versioni successive.

Dietro le quinte, l'accesso inizia con:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

dove `tree` è facoltativo, a meno che non venga creato un nuovo account. Passare l'ID di un albero inesistente causa il fallimento dell'accesso. Su un server con un solo albero, `tree` è facoltativo, ma, se specificato, deve corrispondere a `TREE` configurato.

Un'identità OIDC è associata esattamente a un account Gramps Web, che a sua volta appartiene esattamente a un albero: l'accesso a un albero diverso fallisce invece di spostare l'account. Non è possibile collegare una singola identità del provider agli account di più alberi; gli utenti che devono accedere a più alberi necessitano di identità separate presso il provider (ad esempio nomi utente o account distinti).

:::caution
Un account amministratore del sito senza un albero associato (consulta [creazione di un account amministratore](../../administration/owner/)) non può essere creato tramite OIDC, poiché un account creato tramite accesso OIDC appartiene sempre a un albero. Crea questi account con un nome utente e una password locali.
:::

### App native

Le app native, come le app mobili per Gramps Web, possono consentire all'utente di accedere nel browser di sistema e ricevere il risultato a un link `https` dell'app. A partire da Gramps Web API 3.26, questa funzionalità opera se il link è elencato in `OIDC_ALLOWED_REDIRECT_URIS`, ad esempio:

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

La documentazione dell'app indica quale link aggiungere. Gli URI di reindirizzamento registrati presso il provider di identità rimangono invariati.

## URI di reindirizzamento obbligatori

Quando configuri il provider OIDC, devi registrare il seguente URI di reindirizzamento:

**Per i provider OIDC che supportano i caratteri jolly: (ad esempio Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Dove `*` è un carattere jolly regex. A seconda dell'interprete regex del provider, potrebbe anche essere `.*` o un'espressione simile.
Assicurati che la regex sia abilitata se il provider la richiede (ad esempio Authentik).

**Per i provider OIDC che non supportano i caratteri jolly: (ad esempio Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

L'albero non fa mai parte dell'URI di reindirizzamento, nemmeno sui server multi-albero: viene trasmesso separatamente nella sessione, poiché i provider richiedono che l'URI di reindirizzamento corrisponda esattamente a quello registrato.

## Mappatura dei ruoli

Gramps Web può mappare automaticamente i gruppi o i ruoli OIDC del tuo provider di identità ai ruoli degli utenti di Gramps Web. Questo ti consente di gestire centralmente le autorizzazioni degli utenti nel provider di identità. La mappatura dei ruoli funziona nello stesso modo per tutti i provider, integrati o personalizzati.

### Configurazione

Utilizza queste impostazioni per configurare la mappatura dei ruoli:

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | Il nome del claim nel token OIDC che contiene i gruppi/ruoli dell'utente. Il valore predefinito è "groups". Sono supportati i percorsi con punti, ad esempio `realm_access.roles`.
`OIDC_GROUP_ADMIN` | Il nome del gruppo/ruolo del tuo provider OIDC che viene mappato al ruolo Gramps "Admin"
`OIDC_GROUP_OWNER` | Il nome del gruppo/ruolo del tuo provider OIDC che viene mappato al ruolo Gramps "Owner"
`OIDC_GROUP_EDITOR` | Il nome del gruppo/ruolo del tuo provider OIDC che viene mappato al ruolo Gramps "Editor"
`OIDC_GROUP_CONTRIBUTOR` | Il nome del gruppo/ruolo del tuo provider OIDC che viene mappato al ruolo Gramps "Contributor"
`OIDC_GROUP_MEMBER` | Il nome del gruppo/ruolo del tuo provider OIDC che viene mappato al ruolo Gramps "Member"
`OIDC_GROUP_GUEST` | Il nome del gruppo/ruolo del tuo provider OIDC che viene mappato al ruolo Gramps "Guest"

### Comportamento della mappatura dei ruoli

Se non è configurata alcuna impostazione `OIDC_GROUP_*`, la mappatura dei ruoli è disattivata e i ruoli vengono gestiti manualmente in Gramps Web; i nuovi account OIDC vengono quindi creati disabilitati e devono essere approvati da un proprietario o amministratore esistente (consulta [Primo accesso e bootstrap](#first-login-and-bootstrapping) più avanti).

Una volta configurata la mappatura dei ruoli, a ogni accesso:

- Se il claim del ruolo è presente e l'utente appartiene a un gruppo mappato, gli viene assegnato il ruolo corrispondente.
- Se il claim del ruolo è presente ma l'utente non appartiene ad alcun gruppo mappato, il suo ruolo viene impostato su disabilitato. Si tratta di un'impostazione predefinita fail-closed, non di un bug: Gramps Web non può dedurre un ruolo per un gruppo che non riconosce.
- Se il claim del ruolo è completamente assente dal token, il ruolo esistente rimane invariato; un nuovo account viene comunque impostato come disabilitato.

:::caution[Google non invia un claim groups]
I token di Google non includono mai un claim `groups`; pertanto, con la mappatura dei ruoli abilitata, gli accessi Google rientrano nel caso "claim assente" descritto sopra: gli utenti esistenti mantengono il proprio ruolo, mentre i nuovi utenti Google vengono creati disabilitati e richiedono un'approvazione manuale. Tienilo presente prima di abilitare la mappatura dei ruoli solo per un altro provider: questa operazione, da sola, non disabilita gli utenti Google esistenti.
:::

Microsoft Entra restituisce i ruoli dell'app e le appartenenze ai gruppi solo nel token ID, non dall'endpoint userinfo. Gramps Web unisce i claim del token ID alla risposta userinfo, in modo che `OIDC_ROLE_CLAIM` funzioni come per gli altri provider; quando entrambi contengono un claim, il valore userinfo ha la precedenza.

## Primo accesso e bootstrap

I nuovi account creati tramite OIDC iniziano come disabilitati, a meno che la mappatura dei ruoli non assegni loro un ruolo (vedi sopra). In una nuova istanza nessuno può approvare un account disabilitato e, se è abilitato anche `OIDC_DISABLE_LOCAL_AUTH`, non è disponibile nemmeno un accesso con password alternativo.

:::caution[Configura un gruppo proprietario/amministratore prima del primo accesso]
Prima che qualcuno acceda per la prima volta tramite OIDC, imposta `OIDC_GROUP_OWNER` (o `OIDC_GROUP_ADMIN`) e assicurati che il primo utente appartenga a quel gruppo presso il provider. In caso contrario, l'istanza non può essere sottoposta a bootstrap tramite OIDC.
:::

## Account e nomi utente

Agli account creati tramite OIDC viene assegnato un nome utente generato, assegnato al momento della creazione dell'account e mai modificato negli accessi successivi:

- Provider integrati: `<provider>_<claim value>`, ad esempio `microsoft_alice@contoso.com`
- Provider personalizzato: il valore puro del claim, ad esempio `alice`

In caso di conflitto viene aggiunto un suffisso numerico. Non è possibile rinominare successivamente il nome utente di un account creato tramite OIDC; al contrario, il nome completo e l'indirizzo e-mail vengono aggiornati a ogni accesso.

Un accesso OIDC non si collega mai a un account locale esistente che per caso utilizza lo stesso indirizzo e-mail: questa è una scelta deliberata, poiché collegare gli account tramite e-mail può consentire la compromissione di un account. Un utente che possiede già un account locale ottiene un secondo account separato al primo accesso tramite OIDC, a meno che non colleghi prima il provider al proprio account.

A partire da Gramps Web API 3.24, gli utenti possono collegare le identità OIDC al proprio account esistente, nonché elencarle e scollegarle, in [Impostazioni utente > Metodi di accesso collegati](../../user-guide/settings/#linked-sign-in-methods). Il collegamento richiede un accesso recente e viene confermato con il token dell'utente, quindi funziona anche quando il frontend si trova su un'origine diversa dall'API. Un'identità può appartenere a un solo account; per collegarne una che possiede già un proprio account, un amministratore deve prima eliminare quell'account (le modifiche rimangono, ma la cronologia delle revisioni non mostra più il suo nome). L'ultima identità collegata può essere scollegata solo con la password corrente dell'account e non può essere scollegata se `OIDC_DISABLE_LOCAL_AUTH` è impostato.

Gli indirizzi e-mail del provider vengono memorizzati solo se il provider li contrassegna come verificati (oppure omette completamente il claim `email_verified`); in caso contrario, l'accesso procede senza memorizzare un indirizzo e-mail. Poiché gli indirizzi e-mail non devono essere univoci (a partire da Gramps Web API 3.22), un indirizzo viene memorizzato anche se un altro account lo utilizza già.

## Disconnessione OIDC

Gramps Web supporta il Single Sign-Out (disconnessione SSO) per i provider OIDC. `GET /api/oidc/logout/` cerca `end_session_endpoint` del provider e lo restituisce come `logout_url` nella risposta; è il frontend di Gramps Web a reindirizzare il browser verso quell'URL per terminare effettivamente la sessione presso il provider di identità. `logout_url` è `null` quando il provider non dispone di `end_session_endpoint`.

:::caution[I token non vengono revocati durante la disconnessione]
La disconnessione termina solo la sessione del browser; attualmente non esiste un modo per revocare un token Gramps Web già emesso. I token rimangono validi fino alla scadenza (`JWT_ACCESS_TOKEN_EXPIRES`, 15 minuti per impostazione predefinita per i token di accesso), indipendentemente dal fatto che l'utente abbia effettuato successivamente la disconnessione da Gramps Web o dal provider di identità.
:::

## Risoluzione dei problemi

Inizia dal punto in cui l'accesso si interrompe e segui il ramo corrispondente. Gramps Web registra il motivo di un callback non riuscito (cerca `OIDC callback error for provider` nel log del server), che solitamente è più specifico del messaggio mostrato nel browser.

**1. Manca il pulsante di accesso?**

- Controlla `<BASE_URL>/api/oidc/config/`. Se `enabled` è `false` o `providers` è vuoto, OIDC non è configurato: `OIDC_ENABLED` deve essere `True` e un provider personalizzato necessita sia di `OIDC_ISSUER` sia di `OIDC_CLIENT_ID`.
- Un provider integrato (Google, Microsoft) viene registrato solo se sono impostati sia l'ID client sia il segreto client.
- Cerca nel log del server, all'avvio, `Could not load discovery document`. Significa che il server non ha potuto raggiungere `<issuer>/.well-known/openid-configuration` (o `OIDC_OPENID_CONFIG_URL`). Il sistema ritenta al primo utilizzo, ma il container di Gramps Web deve poter risolvere e raggiungere direttamente l'URL dell'issuer, non solo il browser.

**2. Il browser mostra un errore subito dopo essere stato inviato al provider?**

L'errore viene mostrato dal provider di identità prima dell'accesso.

- *"redirect URI mismatch"* (o simile): l'URI di reindirizzamento registrato presso il provider deve corrispondere esattamente, inclusi schema, host, porta e ID del provider. Consulta [URI di reindirizzamento obbligatori](#required-redirect-uris). Nota che viene costruito a partire da `BASE_URL`, quindi un `BASE_URL` errato produce un URI di reindirizzamento errato.
- *Un errore PKCE* (ad esempio `invalid_request`, "code challenge required" o un parametro `code_challenge` mancante): il provider richiede PKCE ma Gramps Web non lo ha inviato. Vai al [ramo PKCE](#pkce-branch) più avanti.

**3. Il provider accetta l'accesso, ma Gramps Web mostra poi un errore?**

- *`mismatching_state`, oppure l'errore menziona la sessione o lo state*: il browser non ha restituito il cookie di sessione impostato da Gramps Web all'avvio dell'accesso. Questo cookie contiene anche il verificatore del codice PKCE. Assicurati che l'indirizzo nel browser corrisponda a `BASE_URL` (stesso schema e host), che un proxy inverso trasmetta i cookie e l'host originale e che l'accesso venga avviato e completato nella stessa scheda o finestra del browser.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: controlla nel log del server il motivo sottostante. Le cause comuni sono un segreto client errato, un URL dell'issuer che non corrisponde al claim `iss` dei token e un errore restituito dal provider al callback (ad esempio PKCE, come descritto di seguito).
- *Troppi tentativi*: gli endpoint di accesso e callback sono soggetti a limitazione della frequenza (5 richieste al minuto). Attendi un minuto e riprova.

**4. L'accesso riesce, ma visualizzi "Account Under Review" o non puoi fare nulla?**

I nuovi account vengono creati disabilitati, a meno che la mappatura dei ruoli non assegni un ruolo. Consulta [Primo accesso e bootstrap](#first-login-and-bootstrapping) e [Comportamento della mappatura dei ruoli](#role-mapping-behavior). Un amministratore può anche attivare l'account in Impostazioni > Amministrazione > Gestisci utenti.

### Ramo PKCE

Gramps Web decide se utilizzare PKCE quando inizia un accesso (consulta [PKCE](#pkce)). Per capire cosa è successo nella tua configurazione, segui queste domande nell'ordine:

1. **`OIDC_PKCE` è impostato?** (Per i provider integrati, `OIDC_GOOGLE_PKCE` o `OIDC_MICROSOFT_PKCE`.)
    - `True`: PKCE viene utilizzato. Passa alla domanda 3.
    - `False`: PKCE è deliberatamente disattivato e il documento di rilevamento del provider viene ignorato. Se il provider richiede PKCE, rimuovi l'impostazione o impostala su `True`.
    - Non impostato o vuoto: continua con la domanda 2.
2. **Il documento di rilevamento elenca `S256`?** Apri `<issuer>/.well-known/openid-configuration` e cerca `S256` in `code_challenge_methods_supported`.
    - Sì: PKCE viene utilizzato automaticamente. Continua con la domanda 3.
    - No, oppure il campo è mancante: PKCE **non** viene utilizzato. Imposta `OIDC_PKCE` su `True` se il provider lo richiede. Controlla anche nel log del server la presenza di `Could not check the provider for PKCE support`, che significa che non è stato possibile recuperare il documento di rilevamento e PKCE è stato quindi lasciato disattivato.
3. **PKCE è stato realmente inviato?** Avvia un accesso e guarda l'indirizzo della pagina di accesso del provider (oppure il primo reindirizzamento nella scheda di rete del browser). Dovrebbe contenere `code_challenge=` e `code_challenge_method=S256`.
    - Presente, ma l'accesso fallisce comunque al callback: il provider ha rifiutato il verificatore del codice. Il cookie di sessione potrebbe essere andato perso tra il reindirizzamento e il callback (consulta il ramo 3 sopra), oppure il provider non supporta `S256`; in tal caso imposta `OIDC_PKCE` su `False` se il provider non richiede PKCE.
    - Assente: le impostazioni precedenti non sono state applicate. Controlla che la variabile d'ambiente abbia il prefisso corretto e un valore in minuscolo (ad esempio `GRAMPSWEB_OIDC_PKCE=true` in Docker; `True` non viene letto come valore booleano), riavvia il server e controlla nuovamente la configurazione.

:::note
Con PKCE abilitato come *facoltativo* presso il provider, oppure non abilitato affatto, gli accessi funzionano indipendentemente dal fatto che Gramps Web invii o meno una challenge. Questa impostazione è importante solo per i provider (o client) configurati per *richiedere* PKCE.
:::

## Configurazioni di esempio

### Provider OIDC personalizzato (Keycloak)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # la tua chiave segreta
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Configurazione OIDC personalizzata
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Family SSO"
OIDC_SCOPES="openid email profile"
OIDC_AUTO_REDIRECT=True  # Facoltativo: reindirizza automaticamente all'accesso SSO
OIDC_DISABLE_LOCAL_AUTH=True  # Facoltativo: disabilita l'accesso con nome utente/password

# Facoltativo: mappatura dei ruoli dai gruppi OIDC ai ruoli Gramps
OIDC_ROLE_CLAIM="groups"  # oppure "roles" a seconda del provider
OIDC_GROUP_ADMIN="gramps-admins"
OIDC_GROUP_EDITOR="gramps-editors"
OIDC_GROUP_MEMBER="gramps-members"

EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Utilizza SSL implicito per la porta 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # la tua password SMTP
DEFAULT_FROM_EMAIL="gramps@example.com"
```

### Provider integrato (Google)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # la tua chiave segreta
USER_DB_URI="sqlite:////path/to/users.sqlite"

# OAuth Google
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Più provider

Puoi abilitare simultaneamente più provider OIDC:

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # la tua chiave segreta
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Provider personalizzato
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Company SSO"

# OAuth Google
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"

# OAuth Microsoft
OIDC_MICROSOFT_CLIENT_ID="your-microsoft-client-id"
OIDC_MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"
```

### Pocket ID

Crea un client OIDC in Pocket ID con l'URI di reindirizzamento `<BASE_URL>/api/oidc/callback/custom` (consulta [URI di reindirizzamento obbligatori](#required-redirect-uris)). Se abiliti "Require PKCE" per il client, non è necessaria alcuna configurazione aggiuntiva di Gramps Web, poiché Pocket ID pubblicizza il supporto PKCE nel proprio documento di rilevamento. Configura quindi:

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Una guida alla configurazione OIDC di Gramps Web realizzata dalla comunità è disponibile sul [sito web ufficiale della documentazione di Authelia](https://www.authelia.com/integration/openid-connect/clients/gramps/).

### Keycloak

La maggior parte della configurazione di Keycloak può essere lasciata ai valori predefiniti (*Client → Create client → Client authentication ON*).
Esistono alcune eccezioni:

1. **Scope OpenID** – Lo scope `openid` non è incluso per impostazione predefinita in tutte le versioni di Keycloak. Per evitare problemi, aggiungilo manualmente: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Ruoli** – I ruoli possono essere assegnati a livello di client o globalmente per realm.

    * Se utilizzi ruoli client, imposta l'opzione di configurazione `OIDC_ROLE_CLAIM` su: `resource_access.[gramps-client-name].roles`
    * Per rendere i ruoli visibili a Gramps, vai a *Client Scopes* (la sezione di livello superiore, non quella del client specifico), quindi: *Roles → Mappers → client roles → Add to userinfo → ON.*
