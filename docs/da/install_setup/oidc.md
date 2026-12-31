---
title: OIDC-godkendelse
description: Sådan lader du brugere logge ind på Gramps Web med OpenID Connect-udbydere som Google, Microsoft, Keycloak, Authentik eller Authelia, inklusive rolletilknytning.
---

Gramps Web understøtter OpenID Connect-godkendelse (OIDC), så brugere kan logge ind ved hjælp af eksterne identitetsudbydere. Dette omfatter de indbyggede udbydere Google og Microsoft samt brugerdefinerede OIDC-udbydere som Keycloak, Authentik og Authelia.

:::caution[GitHub som OIDC-udbyder understøttes ikke længere]
Hvis du har angivet `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` fra en tidligere version, skal du fjerne dem – de ignoreres nu, og brugere, der tidligere loggede ind via GitHub, kan ikke længere logge ind på den måde. GitHub er en OAuth 2.0-udbyder, ikke en OpenID Connect-udbyder, og returnerede aldrig den claim, som Gramps Web er afhængig af til identifikation, så det har aldrig været fuldt pålideligt.
:::

## Oversigt

OIDC-godkendelse giver dig mulighed for at:

- Bruge eksterne identitetsudbydere til brugergodkendelse
- Understøtte flere godkendelsesudbydere samtidigt
- Knytte OIDC-grupper/roller til Gramps Web-brugerroller
- Implementere Single Sign-On (SSO) og Single Sign-Out
- Deaktivere lokal godkendelse med brugernavn/adgangskode efter behov

## Konfiguration

For at aktivere OIDC-godkendelse skal du konfigurere de relevante indstillinger i din Gramps Web-konfigurationsfil eller dine miljøvariabler. Se siden [Serverkonfiguration](../configuration/#settings-for-oidc-authentication) for en komplet liste over tilgængelige OIDC-indstillinger.

:::note
Når du bruger miljøvariabler, skal du huske at sætte præfikset `GRAMPSWEB_` foran hvert indstillingsnavn (f.eks. `GRAMPSWEB_OIDC_ENABLED`). Se [Konfigurationsfil kontra miljøvariabler](../configuration/#configuration-file-vs-environment-variables) for flere oplysninger.
:::

### Indbyggede udbydere

Gramps Web har indbygget understøttelse af populære identitetsudbydere. For at bruge dem skal du kun angive klient-ID'et og klienthemmeligheden:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` og `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` og `OIDC_MICROSOFT_CLIENT_SECRET`

Du kan konfigurere flere udbydere samtidigt. Systemet registrerer automatisk, hvilke udbydere der er tilgængelige, baseret på konfigurationsværdierne.

:::tip[Microsoft: installationer med én lejer]
Den indbyggede Microsoft-udbyder bruger `/common`-slutpunktet med flere lejere og accepterer som standard login fra enhver Microsoft-konto. Hvis du kun vil tillade brugere fra din egen lejer, skal du i stedet bruge den [brugerdefinerede OIDC-udbyder](#custom-oidc-providers) med din lejer-specifikke issuer-URL. Dette bevarer issuer-valideringen og begrænser login til den pågældende lejer.
:::

### Brugerdefinerede OIDC-udbydere

For brugerdefinerede OIDC-udbydere (såsom Keycloak, Authentik, Authelia eller en Microsoft Entra-lejer med én lejer) skal du bruge disse indstillinger:

Nøgle | Beskrivelse
----|-------------
`OIDC_ENABLED` | Boolesk værdi, der angiver, om OIDC-godkendelse skal aktiveres. Sæt den til `True`.
`OIDC_ISSUER` | Din udbyders issuer-URL. Discovery hentes fra `<issuer>/.well-known/openid-configuration`.
`OIDC_CLIENT_ID` | Klient-ID for din OIDC-udbyder
`OIDC_CLIENT_SECRET` | Klienthemmelighed for din OIDC-udbyder
`OIDC_NAME` | Brugerdefineret visningsnavn (valgfrit, standard er "OIDC")
`OIDC_SCOPES` | OAuth-scopes (valgfrit, standard er "openid email profile")
`OIDC_USERNAME_CLAIM` | Claim, der bruges til at generere brugernavnet (valgfrit, standard er "preferred_username")
`OIDC_PKCE` | Om PKCE skal bruges, se [PKCE](#pkce) (valgfrit, aktiveres automatisk, hvis udbyderen understøtter det)

### PKCE

Siden Gramps Web API 3.23 understøtter Gramps Web [PKCE](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, `S256`-metoden) til godkendelseskodeforløbet. Nogle identitetsudbydere, såsom Pocket ID, kan konfigureres til at *kræve* PKCE for en klient og afvise login, der ikke bruger det. Ældre versioner af Gramps Web API bruger aldrig PKCE, så login med en sådan klient mislykkes.

Om PKCE bruges, afgøres ved login på følgende måde:

- Hvis `OIDC_PKCE` er sat til `True`, bruges PKCE.
- Hvis `OIDC_PKCE` er sat til `False`, bruges PKCE ikke, selv hvis udbyderen understøtter det.
- Hvis `OIDC_PKCE` ikke er angivet eller er angivet, men tom, bruges PKCE, hvis udbyderens discovery-dokument (`/.well-known/openid-configuration`) viser `S256` i `code_challenge_methods_supported`, og ellers ikke.

For de fleste installationer behøver du ikke angive noget. Sæt `OIDC_PKCE` til `True`, hvis din udbyder kræver PKCE, men ikke annoncerer `S256` i sit discovery-dokument, og til `False`, hvis din udbyder annoncerer `S256`, men håndterer det forkert. Som miljøvariabler skal booleske værdier skrives med små bogstaver (`GRAMPSWEB_OIDC_PKCE=true`); se [Konfiguration](../configuration/).

For de indbyggede udbydere er de tilsvarende indstillinger `OIDC_GOOGLE_PKCE` og `OIDC_MICROSOFT_PKCE`.

PKCE-kodeverifikatoren opbevares i brugerens session mellem omdirigeringen til udbyderen og callbacket, så dette kræver ingen ændring af omdirigerings-URI'erne.

### Installationer med flere træer

På en server med flere træer logges en bruger, der logger ind med en identitet, som allerede er knyttet til en Gramps Web-konto, ind på den pågældende kontos træ, så den almindelige login-side fungerer for brugeren.

For at oprette en *ny* konto med en OIDC-identitet skal Gramps Web vide, hvilket træ den skal tilhøre. Nye brugere skal derfor starte fra træets registreringslink (`/register/<tree_id>`, se [Registreringslink](../../administration/users/#let-people-register-themselves)) eller fra træets login-side (`/login/<tree_id>`). Begge viser de konfigurerede udbydere. Login med en ukendt identitet fra den almindelige login-side afvises med en meddelelse, der henviser til registreringslinket. Dette kræver Gramps Web API 3.25.3 og Gramps Web 26.11.2 eller nyere.

I baggrunden starter login med:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

hvor `tree` er valgfri, medmindre der oprettes en ny konto. Hvis du angiver ID'et for et træ, der ikke findes, mislykkes login. På en server med ét træ er `tree` valgfri, men hvis den angives, skal den svare til den konfigurerede `TREE`.

En OIDC-identitet er knyttet til præcis én Gramps Web-konto, som igen tilhører præcis ét træ – login mod et andet træ mislykkes i stedet for at flytte kontoen. Der er ingen mulighed for at knytte én identitet hos udbyderen til konti i flere træer. Brugere, der har brug for adgang til flere træer, skal have separate identiteter hos udbyderen (f.eks. forskellige brugernavne eller konti).

:::caution
En webstedsadministratorkonto uden et tilknyttet træ (se [oprettelse af en administratorkonto](../../administration/owner/)) kan ikke oprettes via OIDC, da en konto, der oprettes ved OIDC-login, altid tilhører et træ. Opret sådanne konti med et lokalt brugernavn og en adgangskode.
:::

### Native apps

Native apps, såsom mobilapps til Gramps Web, kan lade brugeren logge ind i systembrowseren og modtage resultatet på et `https`-link til appen. Siden Gramps Web API 3.26 fungerer dette, hvis linket er angivet i `OIDC_ALLOWED_REDIRECT_URIS`, f.eks.

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

Appens dokumentation fortæller dig, hvilket link du skal tilføje. De omdirigerings-URI'er, der er registreret hos identitetsudbyderen, forbliver uændrede.

## Påkrævede omdirigerings-URI'er

Når du konfigurerer din OIDC-udbyder, skal du registrere følgende omdirigerings-URI:

**For OIDC-udbydere, der understøtter jokertegn: (f.eks. Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Hvor `*` er et regulært udtryks-jokertegn. Afhængigt af din udbyders fortolker til regulære udtryk kan dette også være `.*` eller noget tilsvarende.
Sørg for, at regulære udtryk er aktiveret, hvis din udbyder kræver det (f.eks. Authentik).

**For OIDC-udbydere, der ikke understøtter jokertegn: (f.eks. Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

Træet indgår aldrig i omdirigerings-URI'en, heller ikke på servere med flere træer – det overføres separat i sessionen, da udbydere kræver, at omdirigerings-URI'en matcher den registrerede URI nøjagtigt.

## Rolletilknytning

Gramps Web kan automatisk knytte OIDC-grupper eller -roller fra din identitetsudbyder til Gramps Web-brugerroller. Det giver dig mulighed for at administrere brugertilladelser centralt hos din identitetsudbyder. Rolletilknytning fungerer på samme måde for alle udbydere, både indbyggede og brugerdefinerede.

### Konfiguration

Brug disse indstillinger til at konfigurere rolletilknytning:

Nøgle | Beskrivelse
----|-------------
`OIDC_ROLE_CLAIM` | Navnet på den claim i OIDC-tokenet, der indeholder brugerens grupper/roller. Standard er "groups". Punkterede stier understøttes, f.eks. `realm_access.roles`.
`OIDC_GROUP_ADMIN` | Gruppen/rollenavnet fra din OIDC-udbyder, der knyttes til Gramps-rollen "Admin"
`OIDC_GROUP_OWNER` | Gruppen/rollenavnet fra din OIDC-udbyder, der knyttes til Gramps-rollen "Owner"
`OIDC_GROUP_EDITOR` | Gruppen/rollenavnet fra din OIDC-udbyder, der knyttes til Gramps-rollen "Editor"
`OIDC_GROUP_CONTRIBUTOR` | Gruppen/rollenavnet fra din OIDC-udbyder, der knyttes til Gramps-rollen "Contributor"
`OIDC_GROUP_MEMBER` | Gruppen/rollenavnet fra din OIDC-udbyder, der knyttes til Gramps-rollen "Member"
`OIDC_GROUP_GUEST` | Gruppen/rollenavnet fra din OIDC-udbyder, der knyttes til Gramps-rollen "Guest"

### Adfærd for rolletilknytning

Hvis ingen `OIDC_GROUP_*`-indstilling overhovedet er konfigureret, er rolletilknytning slået fra, og roller administreres manuelt i Gramps Web. Nye OIDC-konti oprettes derefter deaktiverede og skal godkendes af en eksisterende ejer eller administrator (se [Første login og opstart](#first-login-and-bootstrapping) nedenfor).

Når rolletilknytning er konfigureret, sker følgende ved hvert login:

- Hvis rolle-claimen findes, og brugeren tilhører en tilknyttet gruppe, får brugeren den tilsvarende rolle.
- Hvis rolle-claimen findes, men brugeren ikke tilhører nogen tilknyttet gruppe, sættes brugerens rolle til deaktiveret. Dette er en fejlsikker standardindstilling, ikke en fejl – Gramps Web kan ikke udlede en rolle for en gruppe, den ikke genkender.
- Hvis rolle-claimen helt mangler i tokenet, forbliver den eksisterende rolle uændret; en ny konto får stadig som standard rollen deaktiveret.

:::caution[Google sender ikke en groups-claim]
Googles tokens indeholder aldrig en `groups`-claim. Når rolletilknytning er aktiveret, falder Google-login derfor ind under "claim mangler" ovenfor: Eksisterende brugere beholder deres rolle, men nye Google-brugere oprettes deaktiverede og skal godkendes manuelt. Husk dette, før du kun aktiverer rolletilknytning for en anden udbyder – det deaktiverer ikke i sig selv eksisterende Google-brugere.
:::

Microsoft Entra returnerer approller og gruppemedlemskaber kun i ID-tokenet, ikke fra userinfo-slutpunktet. Gramps Web fletter ID-tokenets claims ind i userinfo-svaret, så `OIDC_ROLE_CLAIM` fungerer på samme måde som for andre udbydere. Hvis begge indeholder en claim, har userinfo-værdien forrang.

## Første login og opstart

Nye konti, der oprettes via OIDC, starter som deaktiverede, medmindre rolletilknytning tildeler dem en rolle (se ovenfor). På en helt ny instans kan ingen godkende en deaktiveret konto, og hvis `OIDC_DISABLE_LOCAL_AUTH` også er aktiveret, er der heller ikke noget adgangskodelogin at falde tilbage på.

:::caution[Konfigurer en ejer-/administratorgruppe før det første login]
Før nogen logger ind via OIDC for første gang, skal du angive `OIDC_GROUP_OWNER` (eller `OIDC_GROUP_ADMIN`) og sikre, at den første bruger tilhører denne gruppe hos udbyderen. Ellers kan instansen slet ikke startes op via OIDC.
:::

## Konti og brugernavne

Konti, der oprettes via OIDC, får et genereret brugernavn, som tildeles én gang ved oprettelsen af kontoen og aldrig ændres ved senere login:

- Indbyggede udbydere: `<provider>_<claim value>`, f.eks. `microsoft_alice@contoso.com`
- Brugerdefineret udbyder: den rene claim-værdi, f.eks. `alice`

Der tilføjes et numerisk suffiks ved sammenfald. Der er ingen mulighed for efterfølgende at omdøbe brugernavnet på en OIDC-oprettet konto. Det fulde navn og e-mailadressen opdateres derimod ved hvert login.

Et OIDC-login knytter sig aldrig til en eksisterende lokal konto, der tilfældigvis har samme e-mailadresse – dette er bevidst, da sammenkædning af konti via e-mail er en metode til kontoovertagelse. En bruger, der allerede har en lokal konto, får en anden, separat konto første gang, vedkommende logger ind via OIDC, medmindre brugeren først knytter udbyderen til sin konto.

Siden Gramps Web API 3.24 kan brugere knytte OIDC-identiteter til deres eksisterende konto samt vise og fjerne dem under [Brugerindstillinger > Tilknyttede loginmetoder](../../user-guide/settings/#linked-sign-in-methods). Tilknytning kræver et nyligt login og bekræftes med brugerens eget token, så det fungerer også, når frontend-klienten har en anden oprindelse end API'et. En identitet kan kun tilhøre én konto. Hvis du vil knytte en identitet, der allerede har sin egen konto, skal en administrator først slette den konto (dens redigeringer bevares, men versionshistorikken viser ikke længere dens navn). Den sidste tilknyttede identitet kan kun fjernes med kontoens aktuelle adgangskode og slet ikke, hvis `OIDC_DISABLE_LOCAL_AUTH` er angivet.

E-mailadresser fra udbyderen gemmes kun, hvis udbyderen markerer dem som bekræftede (eller helt udelader `email_verified`-claimen). Ellers fortsætter login uden at gemme en e-mailadresse. Da e-mailadresser ikke behøver at være unikke (siden Gramps Web API 3.22), gemmes en adresse, selv hvis en anden konto allerede bruger den.

## OIDC-logout

Gramps Web understøtter Single Sign-Out (SSO-logout) for OIDC-udbydere. `GET /api/oidc/logout/` slår udbyderens `end_session_endpoint` op og returnerer det som `logout_url` i svaret. Det er Gramps Web-frontendklienten, der navigerer browseren dertil for faktisk at afslutte sessionen hos identitetsudbyderen. `logout_url` er `null`, når udbyderen ikke har et `end_session_endpoint`.

:::caution[Tokens tilbagekaldes ikke ved logout]
Logout afslutter kun browsersessionen. Der er i øjeblikket ingen mulighed for at tilbagekalde et Gramps Web-token, der allerede er udstedt. Tokens forbliver gyldige, indtil de udløber (`JWT_ACCESS_TOKEN_EXPIRES`, som standard 15 minutter for adgangstokens), uanset om brugeren siden har logget ud hos Gramps Web eller hos identitetsudbyderen.
:::

## Fejlfinding

Start på det sted, hvor login stopper, og følg den relevante gren. Gramps Web logger årsagen til et mislykket callback (se efter `OIDC callback error for provider` i serverloggen), hvilket normalt er mere specifikt end den meddelelse, der vises i browseren.

**1. Mangler login-knappen?**

- Kontrollér `<BASE_URL>/api/oidc/config/`. Hvis `enabled` er `false`, eller `providers` er tom, er OIDC ikke konfigureret: `OIDC_ENABLED` skal være `True`, og en brugerdefineret udbyder skal både have `OIDC_ISSUER` og `OIDC_CLIENT_ID`.
- En indbygget udbyder (Google, Microsoft) registreres kun, hvis både dens klient-ID og klienthemmelighed er angivet.
- Se efter `Could not load discovery document` i serverloggen under opstart. Det betyder, at serveren ikke kunne nå `<issuer>/.well-known/openid-configuration` (eller `OIDC_OPENID_CONFIG_URL`). Den prøver igen ved første brug, men Gramps Web-containeren skal selv kunne opløse og nå issuer-URL'en, ikke kun din browser.

**2. Får browseren en fejl straks efter at være sendt til udbyderen?**

Fejlen vises af identitetsudbyderen, før du logger ind.

- *"redirect URI mismatch"* (eller tilsvarende): Den omdirigerings-URI, der er registreret hos udbyderen, skal matche nøjagtigt, inklusive skema, vært, port og udbyder-ID. Se [Påkrævede omdirigerings-URI'er](#required-redirect-uris). Bemærk, at den bygges ud fra `BASE_URL`, så en forkert `BASE_URL` giver en forkert omdirigerings-URI.
- *En PKCE-fejl* (f.eks. `invalid_request`, "code challenge required" eller en manglende `code_challenge`-parameter): Udbyderen kræver PKCE, men Gramps Web sendte det ikke. Gå til [PKCE-grenen](#pkce-branch) nedenfor.

**3. Accepterer udbyderen login, men viser Gramps Web derefter en fejl?**

- *`mismatching_state`, eller fejlen nævner sessionen eller state*: Browseren sendte ikke den sessionscookie tilbage, som Gramps Web satte, da login begyndte. Denne cookie indeholder også PKCE-kodeverifikatoren. Sørg for, at adressen i browseren svarer til `BASE_URL` (samme skema og vært), at en reverse proxy videresender cookies og den oprindelige vært, og at login startes og afsluttes i samme browserfane eller -vindue.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: Kontrollér serverloggen for den underliggende årsag. Almindelige årsager er en forkert klienthemmelighed, en issuer-URL, der ikke svarer til tokenenes `iss`-claim, og at udbyderen returnerer en fejl til callbacket (f.eks. PKCE, se nedenfor).
- *For mange forsøg*: Login- og callback-slutpunkterne er hastighedsbegrænsede (5 anmodninger pr. minut). Vent et minut, og prøv igen.

**4. Lykkes login, men ser du "Account Under Review" eller kan du ikke gøre noget?**

Nye konti oprettes som deaktiverede, medmindre rolletilknytning tildeler en rolle. Se [Første login og opstart](#first-login-and-bootstrapping) og [Adfærd for rolletilknytning](#role-mapping-behavior). En administrator kan også aktivere kontoen under Settings > Administration > Manage users.

### PKCE-gren

Gramps Web afgør, om PKCE skal bruges, når et login starter (se [PKCE](#pkce)). Gennemgå disse spørgsmål i rækkefølge for at finde ud af, hvad der skete i din installation:

1. **Er `OIDC_PKCE` angivet?** (For indbyggede udbydere, `OIDC_GOOGLE_PKCE` eller `OIDC_MICROSOFT_PKCE`.)
    - `True`: PKCE bruges. Gå videre til spørgsmål 3.
    - `False`: PKCE er bevidst deaktiveret, og udbyderens discovery-dokument ignoreres. Hvis din udbyder kræver PKCE, skal du fjerne indstillingen eller sætte den til `True`.
    - Ikke angivet eller tom: Fortsæt med spørgsmål 2.
2. **Viser discovery-dokumentet `S256`?** Åbn `<issuer>/.well-known/openid-configuration`, og se efter `S256` i `code_challenge_methods_supported`.
    - Ja: PKCE bruges automatisk. Fortsæt med spørgsmål 3.
    - Nej, eller feltet mangler: PKCE bruges **ikke**. Sæt `OIDC_PKCE` til `True`, hvis din udbyder kræver det. Kontrollér også serverloggen for `Could not check the provider for PKCE support`, hvilket betyder, at discovery-dokumentet ikke kunne hentes, og at PKCE derfor blev slået fra.
3. **Blev PKCE virkelig sendt?** Start et login, og se på adressen på udbyderens login-side (eller den første omdirigering i browserens netværksfane). Den bør indeholde `code_challenge=` og `code_challenge_method=S256`.
    - Til stede, men login mislykkes stadig ved callbacket: Udbyderen afviste kodeverifikatoren. Sessionscookien kan være gået tabt mellem omdirigeringen og callbacket (se gren 3 ovenfor), eller udbyderen understøtter ikke `S256`. I så fald skal du sætte `OIDC_PKCE` til `False`, hvis udbyderen ikke kræver PKCE.
    - Mangler: Indstillingerne ovenfor blev ikke anvendt. Kontrollér, at miljøvariablen har det korrekte præfiks og en værdi med små bogstaver (f.eks. `GRAMPSWEB_OIDC_PKCE=true` i Docker; `True` læses ikke som en boolesk værdi), genstart serveren, og kontrollér konfigurationen igen.

:::note
Når PKCE er aktiveret som *valgfrit* hos udbyderen eller slet ikke er aktiveret, fungerer login, uanset om Gramps Web sender en challenge. Det er kun udbydere (eller klienter), der er konfigureret til at *kræve* PKCE, der gør denne indstilling relevant.
:::

## Eksempelkonfigurationer

### Brugerdefineret OIDC-udbyder (Keycloak)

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

### Indbygget udbyder (Google)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Flere udbydere

Du kan aktivere flere OIDC-udbydere samtidigt:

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

Opret en OIDC-klient i Pocket ID med omdirigerings-URI'en `<BASE_URL>/api/oidc/callback/custom` (se [Påkrævede omdirigerings-URI'er](#required-redirect-uris)). Hvis du aktiverer "Require PKCE" for klienten, er der ikke behov for yderligere Gramps Web-konfiguration, da Pocket ID annoncerer PKCE-understøttelse i sit discovery-dokument. Konfigurer derefter:

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

En community-udarbejdet vejledning til opsætning af OIDC for Gramps Web findes på [Authelias officielle dokumentationswebsted](https://www.authelia.com/integration/openid-connect/clients/gramps/).

### Keycloak

Det meste af konfigurationen for Keycloak kan beholdes med standardindstillingerne (*Client → Create client → Client authentication ON*).
Der er nogle få undtagelser:

1. **OpenID-scope** – `openid`-scopet er ikke inkluderet som standard i alle Keycloak-versioner. For at undgå problemer skal du tilføje det manuelt: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Roller** – Roller kan tildeles enten på klientniveau eller globalt pr. realm.

    * Hvis du bruger klientroller, skal du sætte konfigurationsindstillingen `OIDC_ROLE_CLAIM` til: `resource_access.[gramps-client-name].roles`
    * For at gøre roller synlige for Gramps skal du gå til *Client Scopes* (sektionen på øverste niveau, ikke under den specifikke klient) og derefter: *Roles → Mappers → client roles → Add to userinfo → ON.*
