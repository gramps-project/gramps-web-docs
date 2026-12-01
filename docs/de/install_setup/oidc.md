---
title: OIDC-Authentifizierung
description: So können sich Benutzer mit OpenID-Connect-Anbietern wie Google, Microsoft, Keycloak, Authentik oder Authelia bei Gramps Web anmelden, einschließlich der Rollenzuordnung.
---

Gramps Web unterstützt die OpenID-Connect-Authentifizierung (OIDC), sodass sich Benutzer über externe Identitätsanbieter anmelden können. Dazu gehören die integrierten Anbieter Google und Microsoft sowie benutzerdefinierte OIDC-Anbieter wie Keycloak, Authentik und Authelia.

:::caution[GitHub wird nicht mehr als OIDC-Anbieter unterstützt]
Wenn du aus einer früheren Version noch `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` gesetzt hast, entferne sie – sie werden jetzt ignoriert, und Benutzer, die sich zuvor über GitHub angemeldet haben, können sich auf diesem Weg nicht mehr anmelden. GitHub ist ein OAuth-2.0-Anbieter, kein OpenID-Connect-Anbieter, und hat den von Gramps Web für die Identität benötigten Claim nie zurückgegeben. Daher war diese Methode nie vollständig zuverlässig.
:::

## Übersicht

Mit der OIDC-Authentifizierung kannst du:

- externe Identitätsanbieter für die Benutzerauthentifizierung verwenden
- mehrere Authentifizierungsanbieter gleichzeitig unterstützen
- OIDC-Gruppen/Rollen den Benutzerrollen von Gramps Web zuordnen
- Single Sign-On (SSO) und Single Sign-Out implementieren
- optional die lokale Authentifizierung mit Benutzername und Passwort deaktivieren

## Konfiguration

Um die OIDC-Authentifizierung zu aktivieren, musst du die entsprechenden Einstellungen in deiner Gramps-Web-Konfigurationsdatei oder deinen Umgebungsvariablen konfigurieren. Eine vollständige Liste der verfügbaren OIDC-Einstellungen findest du auf der Seite [Serverkonfiguration](../configuration/#settings-for-oidc-authentication).

:::note
Wenn du Umgebungsvariablen verwendest, denke daran, jedem Einstellungsnamen das Präfix `GRAMPSWEB_` voranzustellen (z. B. `GRAMPSWEB_OIDC_ENABLED`). Weitere Informationen findest du unter [Konfigurationsdatei oder Umgebungsvariablen](../configuration/#configuration-file-vs-environment-variables).
:::

### Integrierte Anbieter

Gramps Web bietet integrierte Unterstützung für beliebte Identitätsanbieter. Für ihre Verwendung musst du lediglich die Client-ID und das Client-Secret angeben:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` und `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` und `OIDC_MICROSOFT_CLIENT_SECRET`

Du kannst mehrere Anbieter gleichzeitig konfigurieren. Das System erkennt anhand der Konfigurationswerte automatisch, welche Anbieter verfügbar sind.

:::tip[Microsoft: Bereitstellungen mit einem Mandanten]
Der integrierte Microsoft-Anbieter verwendet den mandantenübergreifenden `/common`-Endpunkt und akzeptiert absichtlich Anmeldungen von jedem Microsoft-Konto. Wenn du nur Benutzer aus deinem eigenen Mandanten zulassen möchtest, verwende stattdessen den [benutzerdefinierten OIDC-Anbieter](#custom-oidc-providers) mit deiner mandantenspezifischen Issuer-URL. Dadurch bleibt die Issuer-Validierung aktiv und die Anmeldung wird auf diesen Mandanten beschränkt.
:::

### Benutzerdefinierte OIDC-Anbieter

Für benutzerdefinierte OIDC-Anbieter (wie Keycloak, Authentik, Authelia oder einen Microsoft-Entra-Mandanten mit einem Mandanten) verwende diese Einstellungen:

Key | Beschreibung
----|-------------
`OIDC_ENABLED` | Boolean, ob die OIDC-Authentifizierung aktiviert werden soll. Auf `True` setzen.
`OIDC_ISSUER` | Issuer-URL deines Anbieters. Die Discovery-Konfiguration wird von `<issuer>/.well-known/openid-configuration` abgerufen.
`OIDC_CLIENT_ID` | Client-ID für deinen OIDC-Anbieter
`OIDC_CLIENT_SECRET` | Client-Secret für deinen OIDC-Anbieter
`OIDC_NAME` | Benutzerdefinierter Anzeigename (optional, Standard ist „OIDC“)
`OIDC_SCOPES` | OAuth-Scopes (optional, Standard ist „openid email profile“)
`OIDC_USERNAME_CLAIM` | Claim zur Erzeugung des Benutzernamens (optional, Standard ist „preferred_username“)
`OIDC_PKCE` | Ob PKCE verwendet werden soll, siehe [PKCE](#pkce) (optional, wird automatisch aktiviert, wenn der Anbieter dies unterstützt)

### PKCE

Seit Gramps Web API 3.23 unterstützt Gramps Web [PKCE](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, Methode `S256`) für den Autorisierungscode-Ablauf. Einige Identitätsanbieter, beispielsweise Pocket ID, können so konfiguriert werden, dass sie PKCE für einen Client *voraussetzen*, und verweigern Anmeldungen, bei denen es nicht verwendet wird. Ältere Versionen der Gramps Web API verwenden PKCE nie, weshalb Anmeldungen mit einem solchen Client fehlschlagen.

Ob PKCE verwendet wird, wird bei der Anmeldung wie folgt entschieden:

- Wenn `OIDC_PKCE` auf `True` gesetzt ist, wird PKCE verwendet.
- Wenn `OIDC_PKCE` auf `False` gesetzt ist, wird PKCE nicht verwendet, selbst wenn der Anbieter es unterstützt.
- Wenn `OIDC_PKCE` nicht gesetzt oder leer gesetzt ist, wird PKCE verwendet, wenn das Discovery-Dokument des Anbieters (`/.well-known/openid-configuration`) `S256` in `code_challenge_methods_supported` aufführt, andernfalls nicht.

Für die meisten Konfigurationen musst du nichts festlegen. Setze `OIDC_PKCE` auf `True`, wenn dein Anbieter PKCE voraussetzt, aber `S256` in seinem Discovery-Dokument nicht ankündigt, und auf `False`, wenn dein Anbieter `S256` ankündigt, es aber nicht korrekt verarbeitet. Bei Umgebungsvariablen müssen Boolesche Werte kleingeschrieben werden (`GRAMPSWEB_OIDC_PKCE=true`); siehe [Konfiguration](../configuration/).

Für die integrierten Anbieter lauten die entsprechenden Optionen `OIDC_GOOGLE_PKCE` und `OIDC_MICROSOFT_PKCE`.

Der PKCE-Code-Verifier wird zwischen der Weiterleitung zum Anbieter und dem Callback in der Sitzung des Benutzers gespeichert. Daher sind keine Änderungen an den Weiterleitungs-URIs erforderlich.

### Konfigurationen mit mehreren Bäumen

Auf einem Server mit mehreren Bäumen wird ein Benutzer, der sich mit einer Identität anmeldet, die bereits mit einem Gramps-Web-Konto verknüpft ist, beim Baum dieses Kontos angemeldet. Für ihn funktioniert daher die normale Anmeldeseite.

Um ein *neues* Konto mit einer OIDC-Identität zu erstellen, muss Gramps Web wissen, zu welchem Baum es gehören soll. Neue Benutzer müssen daher über den Registrierungslink des Baums (`/register/<tree_id>`, siehe [Registrierungslink](../../administration/users/#registration-link-multi-tree-setup-only)) oder über die Anmeldeseite des Baums (`/login/<tree_id>`) beginnen. Beide bieten die konfigurierten Anbieter an. Die Anmeldung mit einer unbekannten Identität über die normale Anmeldeseite wird mit einer Meldung verweigert, die auf den Registrierungslink verweist. Dafür sind Gramps Web API 3.25.3 und Gramps Web 26.11.2 oder neuer erforderlich.

Im Hintergrund beginnt die Anmeldung mit:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

Dabei ist `tree` optional, sofern kein neues Konto erstellt wird. Die Angabe der ID eines nicht vorhandenen Baums lässt die Anmeldung fehlschlagen. Auf einem Server mit nur einem Baum ist `tree` optional; falls angegeben, muss es mit dem konfigurierten `TREE` übereinstimmen.

Eine OIDC-Identität ist genau an ein Gramps-Web-Konto gebunden, das wiederum genau zu einem Baum gehört – die Anmeldung bei einem anderen Baum schlägt fehl, anstatt das Konto zu verschieben. Es gibt keine Möglichkeit, eine einzelne Identität beim Anbieter mit Konten in mehreren Bäumen zu verknüpfen. Benutzer, die Zugriff auf mehrere Bäume benötigen, brauchen daher separate Identitäten beim Anbieter (z. B. unterschiedliche Benutzernamen oder Konten).

:::caution
Ein Site-Administratorkonto ohne zugehörigen Baum (siehe [Administratorkonto erstellen](../../administration/owner/)) kann nicht über OIDC erstellt werden, da ein durch eine OIDC-Anmeldung erstelltes Konto immer zu einem Baum gehört. Erstelle solche Konten mit einem lokalen Benutzernamen und Passwort.
:::

### Native Apps

Native Apps, beispielsweise mobile Apps für Gramps Web, können dem Benutzer ermöglichen, sich im Systembrowser anzumelden und das Ergebnis über einen `https`-Link der App zu empfangen. Seit Gramps Web API 3.26 funktioniert dies, wenn der Link in `OIDC_ALLOWED_REDIRECT_URIS` aufgeführt ist, z. B.

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

Die Dokumentation der App teilt dir mit, welchen Link du hinzufügen musst. Die beim Identitätsanbieter registrierten Weiterleitungs-URIs bleiben unverändert.

## Erforderliche Weiterleitungs-URIs

Bei der Konfiguration deines OIDC-Anbieters musst du die folgende Weiterleitungs-URI registrieren:

**Für OIDC-Anbieter, die Platzhalter unterstützen: (z. B. Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Dabei ist `*` ein regulärer Ausdruck als Platzhalter. Je nach Interpreter für reguläre Ausdrücke deines Anbieters kann dies auch `.*` oder ähnlich sein.
Stelle sicher, dass reguläre Ausdrücke aktiviert sind, falls dein Anbieter dies voraussetzt (z. B. Authentik).

**Für OIDC-Anbieter, die keine Platzhalter unterstützen: (z. B. Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

Der Baum ist niemals Bestandteil der Weiterleitungs-URI, auch nicht auf Servern mit mehreren Bäumen – er wird separat in der Sitzung übertragen, da Anbieter verlangen, dass die Weiterleitungs-URI exakt mit der registrierten URI übereinstimmt.

## Rollenzuordnung

Gramps Web kann OIDC-Gruppen oder -Rollen deines Identitätsanbieters automatisch den Benutzerrollen von Gramps Web zuordnen. Dadurch kannst du Benutzerberechtigungen zentral in deinem Identitätsanbieter verwalten. Die Rollenzuordnung funktioniert für alle Anbieter gleich, unabhängig davon, ob sie integriert oder benutzerdefiniert sind.

### Konfiguration

Verwende diese Einstellungen, um die Rollenzuordnung zu konfigurieren:

Key | Beschreibung
----|-------------
`OIDC_ROLE_CLAIM` | Der Name des Claims im OIDC-Token, der die Gruppen/Rollen des Benutzers enthält. Standard ist „groups“. Punktpfade werden unterstützt, z. B. `realm_access.roles`.
`OIDC_GROUP_ADMIN` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Admin“ zugeordnet wird
`OIDC_GROUP_OWNER` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Owner“ zugeordnet wird
`OIDC_GROUP_EDITOR` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Editor“ zugeordnet wird
`OIDC_GROUP_CONTRIBUTOR` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Contributor“ zugeordnet wird
`OIDC_GROUP_MEMBER` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Member“ zugeordnet wird
`OIDC_GROUP_GUEST` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Guest“ zugeordnet wird

### Verhalten der Rollenzuordnung

Wenn überhaupt keine Einstellung `OIDC_GROUP_*` konfiguriert ist, ist die Rollenzuordnung deaktiviert und die Rollen werden manuell in Gramps Web verwaltet. Neue OIDC-Konten werden dann deaktiviert erstellt und müssen von einem bestehenden Owner oder Admin genehmigt werden (siehe unten [Erste Anmeldung und erstmalige Einrichtung](#first-login-and-bootstrapping)).

Sobald die Rollenzuordnung konfiguriert ist, gilt bei jeder Anmeldung:

- Wenn der Rollen-Claim vorhanden ist und der Benutzer einer zugeordneten Gruppe angehört, erhält er die entsprechende Rolle.
- Wenn der Rollen-Claim vorhanden ist, der Benutzer aber keiner zugeordneten Gruppe angehört, wird seine Rolle auf „deaktiviert“ gesetzt. Dies ist ein „fail-closed“-Standardverhalten und kein Fehler – Gramps Web kann keiner Gruppe, die es nicht kennt, eine Rolle zuordnen.
- Wenn der Rollen-Claim vollständig im Token fehlt, bleibt die bestehende Rolle unverändert; ein neues Konto wird weiterhin standardmäßig deaktiviert.

:::caution[Google sendet keinen Groups-Claim]
Die Tokens von Google enthalten niemals einen `groups`-Claim. Bei aktivierter Rollenzuordnung fallen Google-Anmeldungen daher unter „Claim fehlt“: Bestehende Benutzer behalten ihre Rolle, neue Google-Benutzer werden jedoch deaktiviert erstellt und müssen manuell genehmigt werden. Bedenke dies, bevor du die Rollenzuordnung nur für einen anderen Anbieter aktivierst – dadurch werden bestehende Google-Benutzer nicht automatisch deaktiviert.
:::

Microsoft Entra gibt App-Rollen und Gruppenmitgliedschaften nur im ID-Token zurück, nicht über den Userinfo-Endpunkt. Gramps Web führt die Claims des ID-Tokens mit der Userinfo-Antwort zusammen, sodass `OIDC_ROLE_CLAIM` für andere Anbieter genauso funktioniert. Wenn beide einen Claim enthalten, hat der Wert aus Userinfo Vorrang.

## Erste Anmeldung und erstmalige Einrichtung

Neue, über OIDC erstellte Konten sind zunächst deaktiviert, sofern ihnen die Rollenzuordnung keine Rolle zuweist (siehe oben). Bei einer vollständig neuen Instanz kann niemand ein deaktiviertes Konto genehmigen. Wenn zusätzlich `OIDC_DISABLE_LOCAL_AUTH` aktiviert ist, gibt es auch keine Passwortanmeldung als Ausweichmöglichkeit.

:::caution[Owner-/Admin-Gruppe vor der ersten Anmeldung konfigurieren]
Bevor sich jemand zum ersten Mal über OIDC anmeldet, setze `OIDC_GROUP_OWNER` (oder `OIDC_GROUP_ADMIN`) und stelle sicher, dass der erste Benutzer beim Anbieter dieser Gruppe angehört. Andernfalls kann die Instanz überhaupt nicht über OIDC eingerichtet werden.
:::

## Konten und Benutzernamen

Über OIDC erstellte Konten erhalten einen generierten Benutzernamen, der bei der Kontoerstellung einmalig vergeben und bei späteren Anmeldungen nie geändert wird:

- Integrierte Anbieter: `<provider>_<claim value>`, z. B. `microsoft_alice@contoso.com`
- Benutzerdefinierter Anbieter: der reine Claim-Wert, z. B. `alice`

Bei einem Namenskonflikt wird ein numerisches Suffix angehängt. Der Benutzername eines über OIDC erstellten Kontos kann später nicht umbenannt werden. Der vollständige Name und die E-Mail-Adresse werden dagegen bei jeder Anmeldung aktualisiert.

Eine OIDC-Anmeldung wird niemals automatisch mit einem bestehenden lokalen Konto verknüpft, das zufällig dieselbe E-Mail-Adresse verwendet. Dies ist beabsichtigt, da die Verknüpfung von Konten anhand der E-Mail-Adresse einen Angriffsweg zur Kontoübernahme darstellen würde. Ein Benutzer mit einem bestehenden lokalen Konto erhält bei der ersten OIDC-Anmeldung ein zweites, separates Konto, sofern er den Anbieter nicht zuerst mit seinem Konto verknüpft.

Seit Gramps Web API 3.24 können Benutzer OIDC-Identitäten mit ihrem bestehenden Konto verknüpfen sowie diese unter [Benutzereinstellungen > Verknüpfte Anmeldemethoden](../../user-guide/settings/#linked-sign-in-methods) auflisten und die Verknüpfung aufheben. Für die Verknüpfung ist eine kürzlich erfolgte Anmeldung erforderlich; sie wird mit dem eigenen Token des Benutzers bestätigt. Daher funktioniert sie auch, wenn sich das Frontend auf einer anderen Origin als die API befindet. Eine Identität kann nur zu einem Konto gehören. Um eine Identität zu verknüpfen, die bereits ein eigenes Konto besitzt, muss ein Administrator dieses Konto zunächst löschen (seine Bearbeitungen bleiben erhalten, aber der Revisionsverlauf zeigt seinen Namen nicht mehr). Die letzte verknüpfte Identität kann nur mit dem aktuellen Passwort des Kontos entfernt werden und überhaupt nicht, wenn `OIDC_DISABLE_LOCAL_AUTH` gesetzt ist.

E-Mail-Adressen des Anbieters werden nur gespeichert, wenn der Anbieter sie als bestätigt markiert (oder den Claim `email_verified` vollständig weglässt). Andernfalls wird die Anmeldung ohne Speicherung einer E-Mail-Adresse fortgesetzt. Da E-Mail-Adressen nicht eindeutig sein müssen (seit Gramps Web API 3.22), wird eine Adresse auch dann gespeichert, wenn ein anderes Konto sie bereits verwendet.

## OIDC-Abmeldung

Gramps Web unterstützt Single Sign-Out (SSO-Abmeldung) für OIDC-Anbieter. `GET /api/oidc/logout/` sucht den `end_session_endpoint` des Anbieters und gibt ihn als `logout_url` in der Antwort zurück. Das Gramps-Web-Frontend navigiert den Browser dorthin, um die Sitzung beim Identitätsanbieter tatsächlich zu beenden. `logout_url` ist `null`, wenn der Anbieter keinen `end_session_endpoint` besitzt.

:::caution[Tokens werden bei der Abmeldung nicht widerrufen]
Die Abmeldung beendet nur die Browsersitzung. Derzeit gibt es keine Möglichkeit, ein bereits ausgestelltes Gramps-Web-Token zu widerrufen. Tokens bleiben bis zu ihrem Ablauf gültig (`JWT_ACCESS_TOKEN_EXPIRES`, standardmäßig 15 Minuten für Zugriffstokens), unabhängig davon, ob sich der Benutzer inzwischen bei Gramps Web oder beim Identitätsanbieter abgemeldet hat.
:::

## Fehlerbehebung

Beginne an der Stelle, an der die Anmeldung stoppt, und folge dem entsprechenden Zweig. Gramps Web protokolliert den Grund für einen fehlgeschlagenen Callback (suche im Serverprotokoll nach `OIDC callback error for provider`). Dieser Grund ist normalerweise genauer als die im Browser angezeigte Meldung.

**1. Fehlt die Anmeldeschaltfläche?**

- Prüfe `<BASE_URL>/api/oidc/config/`. Wenn `enabled` den Wert `false` hat oder `providers` leer ist, ist OIDC nicht konfiguriert: `OIDC_ENABLED` muss auf `True` gesetzt sein, und ein benutzerdefinierter Anbieter benötigt sowohl `OIDC_ISSUER` als auch `OIDC_CLIENT_ID`.
- Ein integrierter Anbieter (Google, Microsoft) wird nur registriert, wenn sowohl seine Client-ID als auch sein Client-Secret gesetzt sind.
- Suche beim Start im Serverprotokoll nach `Could not load discovery document`. Dies bedeutet, dass der Server `<issuer>/.well-known/openid-configuration` (oder `OIDC_OPENID_CONFIG_URL`) nicht erreichen konnte. Beim ersten Einsatz wird ein erneuter Versuch unternommen. Der Gramps-Web-Container muss die Issuer-URL jedoch selbst auflösen und erreichen können, nicht nur dein Browser.

**2. Erhält der Browser direkt nach der Weiterleitung zum Anbieter einen Fehler?**

Der Fehler wird vom Identitätsanbieter angezeigt, bevor du dich anmeldest.

- *„redirect URI mismatch“* (oder ähnlich): Die beim Anbieter registrierte Weiterleitungs-URI muss exakt übereinstimmen, einschließlich Schema, Host, Port und Anbieter-ID. Siehe [Erforderliche Weiterleitungs-URIs](#required-redirect-uris). Beachte, dass sie aus `BASE_URL` gebildet wird. Ein falsches `BASE_URL` ergibt daher eine falsche Weiterleitungs-URI.
- *Ein PKCE-Fehler* (beispielsweise `invalid_request`, „code challenge required“ oder ein fehlender `code_challenge`-Parameter): Der Anbieter verlangt PKCE, Gramps Web hat es aber nicht gesendet. Gehe zum [PKCE-Zweig](#pkce-branch) weiter unten.

**3. Akzeptiert der Anbieter die Anmeldung, zeigt Gramps Web anschließend aber einen Fehler?**

- *`mismatching_state` oder ein Fehler, der die Sitzung oder den State erwähnt*: Der Browser hat das Sitzungscookie nicht zurückgesendet, das Gramps Web beim Start der Anmeldung gesetzt hat. Dieses Cookie enthält auch den PKCE-Code-Verifier. Stelle sicher, dass die Adresse im Browser mit `BASE_URL` übereinstimmt (gleiches Schema und gleicher Host), dass ein Reverse Proxy Cookies und den ursprünglichen Host weitergibt und dass die Anmeldung im selben Browser-Tab oder -Fenster gestartet und abgeschlossen wird.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: Prüfe das Serverprotokoll auf den zugrunde liegenden Grund. Häufige Ursachen sind ein falsches Client-Secret, eine Issuer-URL, die nicht mit dem `iss`-Claim der Tokens übereinstimmt, oder dass der Anbieter einen Fehler an den Callback zurückgibt (beispielsweise PKCE, siehe unten).
- *Zu viele Versuche*: Die Anmelde- und Callback-Endpunkte sind auf 5 Anfragen pro Minute begrenzt. Warte eine Minute und versuche es erneut.

**4. Ist die Anmeldung erfolgreich, siehst du aber „Account Under Review“ oder kannst nichts tun?**

Neue Konten werden deaktiviert erstellt, sofern die Rollenzuordnung keine Rolle zuweist. Siehe [Erste Anmeldung und erstmalige Einrichtung](#first-login-and-bootstrapping) und [Verhalten der Rollenzuordnung](#role-mapping-behavior). Ein Administrator kann das Konto auch unter Einstellungen > Administration > Benutzer verwalten aktivieren.

### PKCE-Zweig

Gramps Web entscheidet beim Start einer Anmeldung, ob PKCE verwendet wird (siehe [PKCE](#pkce)). Um herauszufinden, was in deiner Konfiguration passiert ist, arbeite diese Fragen in der angegebenen Reihenfolge durch:

1. **Ist `OIDC_PKCE` gesetzt?** (Bei integrierten Anbietern `OIDC_GOOGLE_PKCE` oder `OIDC_MICROSOFT_PKCE`.)
    - `True`: PKCE wird verwendet. Fahre mit Frage 3 fort.
    - `False`: PKCE ist absichtlich deaktiviert und das Discovery-Dokument des Anbieters wird ignoriert. Wenn dein Anbieter PKCE verlangt, entferne die Einstellung oder setze sie auf `True`.
    - Nicht gesetzt oder leer: Fahre mit Frage 2 fort.
2. **Führt das Discovery-Dokument `S256` auf?** Öffne `<issuer>/.well-known/openid-configuration` und suche in `code_challenge_methods_supported` nach `S256`.
    - Ja: PKCE wird automatisch verwendet. Fahre mit Frage 3 fort.
    - Nein oder Feld fehlt: PKCE wird **nicht** verwendet. Setze `OIDC_PKCE` auf `True`, wenn dein Anbieter es verlangt. Prüfe außerdem das Serverprotokoll auf `Could not check the provider for PKCE support`. Dies bedeutet, dass das Discovery-Dokument nicht abgerufen werden konnte und PKCE deshalb deaktiviert blieb.
3. **Wurde PKCE tatsächlich gesendet?** Starte eine Anmeldung und sieh dir die Adresse der Anmeldeseite des Anbieters an (oder die erste Weiterleitung im Netzwerk-Tab deines Browsers). Sie sollte `code_challenge=` und `code_challenge_method=S256` enthalten.
    - Vorhanden, aber die Anmeldung schlägt beim Callback weiterhin fehl: Der Anbieter hat den Code-Verifier abgelehnt. Das Sitzungscookie kann zwischen Weiterleitung und Callback verloren gegangen sein (siehe Zweig 3 oben), oder der Anbieter unterstützt `S256` nicht. Setze in diesem Fall `OIDC_PKCE` auf `False`, wenn der Anbieter PKCE nicht verlangt.
    - Nicht vorhanden: Die oben genannten Einstellungen wurden nicht angewendet. Prüfe, ob die Umgebungsvariable das richtige Präfix und einen kleingeschriebenen Wert verwendet (beispielsweise `GRAMPSWEB_OIDC_PKCE=true` in Docker; `True` wird nicht als Boolean gelesen), starte den Server neu und prüfe die Konfiguration erneut.

:::note
Wenn PKCE beim Anbieter *optional* aktiviert oder überhaupt nicht aktiviert ist, funktionieren Anmeldungen unabhängig davon, ob Gramps Web eine Challenge sendet. Nur Anbieter (oder Clients), bei denen PKCE als *erforderlich* konfiguriert ist, machen diese Einstellung relevant.
:::

## Beispielkonfigurationen

### Benutzerdefinierter OIDC-Anbieter (Keycloak)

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

### Integrierter Anbieter (Google)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Mehrere Anbieter

Du kannst mehrere OIDC-Anbieter gleichzeitig aktivieren:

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

Erstelle in Pocket ID einen OIDC-Client mit der Weiterleitungs-URI `<BASE_URL>/api/oidc/callback/custom` (siehe [Erforderliche Weiterleitungs-URIs](#required-redirect-uris)). Wenn du für den Client „Require PKCE“ aktivierst, ist keine zusätzliche Gramps-Web-Konfiguration erforderlich, da Pocket ID die PKCE-Unterstützung in seinem Discovery-Dokument ankündigt. Konfiguriere anschließend:

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Eine von der Community erstellte Anleitung zur OIDC-Konfiguration für Gramps Web ist auf der [offiziellen Authelia-Dokumentationswebsite](https://www.authelia.com/integration/openid-connect/clients/gramps/) verfügbar.

### Keycloak

Die meisten Konfigurationen für Keycloak können auf ihren Standardwerten belassen werden (*Client → Client erstellen → Client-Authentifizierung EIN*).
Es gibt einige Ausnahmen:

1. **OpenID-Scope** – Der Scope `openid` ist in einigen Keycloak-Versionen standardmäßig nicht enthalten. Um Probleme zu vermeiden, füge ihn manuell hinzu: *Client → [Gramps-Client] → Client-Scopes → Scope hinzufügen → Name: `openid` → Als Standard festlegen.*
2. **Rollen** – Rollen können entweder auf Client-Ebene oder global pro Realm zugewiesen werden.

    * Wenn du Client-Rollen verwendest, setze die Konfigurationsoption `OIDC_ROLE_CLAIM` auf: `resource_access.[gramps-client-name].roles`
    * Damit Rollen für Gramps sichtbar sind, navigiere zu *Client Scopes* (dem übergeordneten Abschnitt, nicht innerhalb des jeweiligen Clients) und anschließend zu: *Roles → Mappers → client roles → Add to userinfo → ON.*
