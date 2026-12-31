---
title: OIDC-Authentifizierung
description: So können sich Benutzer mit OpenID-Connect-Anbietern wie Google, Microsoft, Keycloak, Authentik oder Authelia bei Gramps Web anmelden, einschließlich der Rollenzuordnung.
---

Gramps Web unterstützt die OpenID-Connect-Authentifizierung (OIDC), sodass sich Benutzer über externe Identitätsanbieter anmelden können. Dazu gehören die integrierten Anbieter Google und Microsoft sowie benutzerdefinierte OIDC-Anbieter wie Keycloak, Authentik und Authelia.

:::caution[GitHub wird nicht länger als OIDC-Anbieter unterstützt]
Wenn du aus einer früheren Version `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` gesetzt hast, entferne diese Einstellungen – sie werden jetzt ignoriert, und Benutzer, die sich zuvor über GitHub angemeldet haben, können sich auf diesem Weg nicht mehr anmelden. GitHub ist ein OAuth-2.0-Anbieter, kein OpenID-Connect-Anbieter, und hat den Claim, auf den Gramps Web sich für die Identität stützt, nie zurückgegeben. Daher war diese Funktion nie vollständig zuverlässig.
:::

## Übersicht

Mit der OIDC-Authentifizierung kannst du:

- externe Identitätsanbieter zur Benutzerauthentifizierung verwenden
- mehrere Authentifizierungsanbieter gleichzeitig unterstützen
- OIDC-Gruppen/Rollen den Benutzerrollen von Gramps Web zuordnen
- Single Sign-On (SSO) und Single Sign-Out implementieren
- optional die lokale Authentifizierung mit Benutzername/Passwort deaktivieren

## Konfiguration

Um die OIDC-Authentifizierung zu aktivieren, musst du die entsprechenden Einstellungen in deiner Gramps-Web-Konfigurationsdatei oder in Umgebungsvariablen festlegen. Eine vollständige Liste der verfügbaren OIDC-Einstellungen findest du auf der Seite [Serverkonfiguration](../configuration/#settings-for-oidc-authentication).

:::note
Wenn du Umgebungsvariablen verwendest, denke daran, jedem Einstellungsnamen das Präfix `GRAMPSWEB_` voranzustellen (z. B. `GRAMPSWEB_OIDC_ENABLED`). Einzelheiten findest du unter [Konfigurationsdatei im Vergleich zu Umgebungsvariablen](../configuration/#configuration-file-vs-environment-variables).
:::

### Integrierte Anbieter

Gramps Web unterstützt beliebte Identitätsanbieter direkt. Um sie zu verwenden, musst du lediglich die Client-ID und das Client-Secret angeben:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` und `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` und `OIDC_MICROSOFT_CLIENT_SECRET`

Du kannst mehrere Anbieter gleichzeitig konfigurieren. Das System erkennt automatisch anhand der Konfigurationswerte, welche Anbieter verfügbar sind.

:::tip[Microsoft: Bereitstellungen mit einem Tenant]
Der integrierte Microsoft-Anbieter verwendet den Multi-Tenant-Endpunkt `/common` und akzeptiert absichtlich Anmeldungen von jedem Microsoft-Konto. Wenn du nur Benutzer aus deinem eigenen Tenant zulassen möchtest, verwende stattdessen den [benutzerdefinierten OIDC-Anbieter](#custom-oidc-providers) mit der für deinen Tenant spezifischen Issuer-URL. Dadurch bleibt die Issuer-Validierung aktiv und die Anmeldung wird auf diesen Tenant beschränkt.
:::

### Benutzerdefinierte OIDC-Anbieter

Für benutzerdefinierte OIDC-Anbieter (wie Keycloak, Authentik, Authelia oder einen Microsoft-Entra-Tenant mit einem Tenant) verwende diese Einstellungen:

Key | Description
----|-------------
`OIDC_ENABLED` | Boolean, ob die OIDC-Authentifizierung aktiviert werden soll. Auf `True` setzen.
`OIDC_ISSUER` | Die Issuer-URL deines Anbieters. Die Discovery wird von `<issuer>/.well-known/openid-configuration` abgerufen.
`OIDC_CLIENT_ID` | Client-ID für deinen OIDC-Anbieter
`OIDC_CLIENT_SECRET` | Client-Secret für deinen OIDC-Anbieter
`OIDC_NAME` | Benutzerdefinierter Anzeigename (optional, standardmäßig „OIDC“)
`OIDC_SCOPES` | OAuth-Scopes (optional, standardmäßig „openid email profile“)
`OIDC_USERNAME_CLAIM` | Claim zur Erzeugung des Benutzernamens (optional, standardmäßig „preferred_username“)
`OIDC_PKCE` | Ob PKCE verwendet werden soll, siehe [PKCE](#pkce) (optional, wird automatisch aktiviert, wenn der Anbieter dies unterstützt)

### PKCE

Seit Gramps Web API 3.23 unterstützt Gramps Web [PKCE](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, `S256`-Methode) für den Autorisierungscode-Ablauf. Einige Identitätsanbieter, etwa Pocket ID, können so konfiguriert werden, dass sie PKCE für einen Client *fordern*, und verweigern Anmeldungen, die PKCE nicht verwenden. Ältere Versionen der Gramps Web API verwenden PKCE nie, daher schlagen Anmeldungen mit einem solchen Client fehl.

Ob PKCE verwendet wird, wird bei der Anmeldung wie folgt entschieden:

- Wenn `OIDC_PKCE` auf `True` gesetzt ist, wird PKCE verwendet.
- Wenn `OIDC_PKCE` auf `False` gesetzt ist, wird PKCE nicht verwendet, selbst wenn der Anbieter dies unterstützt.
- Wenn `OIDC_PKCE` nicht gesetzt oder leer gesetzt ist, wird PKCE verwendet, wenn das Discovery-Dokument des Anbieters (`/.well-known/openid-configuration`) `S256` in `code_challenge_methods_supported` aufführt, andernfalls nicht.

Für die meisten Konfigurationen musst du nichts festlegen. Setze `OIDC_PKCE` auf `True`, wenn dein Anbieter PKCE fordert, aber `S256` in seinem Discovery-Dokument nicht ankündigt, und auf `False`, wenn dein Anbieter `S256` ankündigt, dies aber nicht korrekt verarbeitet. Als Umgebungsvariablen müssen boolesche Werte kleingeschrieben werden (`GRAMPSWEB_OIDC_PKCE=true`), siehe [Konfiguration](../configuration/).

Für die integrierten Anbieter lauten die entsprechenden Optionen `OIDC_GOOGLE_PKCE` und `OIDC_MICROSOFT_PKCE`.

Der PKCE-Codeverifizierer wird in der Sitzung des Benutzers zwischen der Weiterleitung zum Anbieter und dem Callback gespeichert. Daher ist keine Änderung der Weiterleitungs-URIs erforderlich.

### Konfigurationen mit mehreren Bäumen

Auf einem Server mit mehreren Bäumen wird ein Benutzer, der sich mit einer Identität anmeldet, die bereits mit einem Gramps-Web-Konto verknüpft ist, beim Baum dieses Kontos angemeldet. Für diesen Benutzer funktioniert daher die einfache Anmeldeseite.

Um ein *neues* Konto mit einer OIDC-Identität zu erstellen, muss Gramps Web wissen, zu welchem Baum es gehören soll. Neue Benutzer müssen daher über den Registrierungslink des Baums (`/register/<tree_id>`, siehe [Registrierungslink](../../administration/users/#let-people-register-themselves)) oder über die Anmeldeseite des Baums (`/login/<tree_id>`) starten. Beide bieten die konfigurierten Anbieter an. Die Anmeldung mit einer unbekannten Identität über die einfache Anmeldeseite wird mit einer Meldung verweigert, die auf den Registrierungslink verweist. Dies erfordert Gramps Web API 3.25.3 und Gramps Web 26.11.2 oder neuer.

Im Hintergrund beginnt die Anmeldung mit:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

Dabei ist `tree` optional, sofern kein neues Konto erstellt wird. Die Übergabe der ID eines nicht vorhandenen Baums lässt die Anmeldung fehlschlagen. Auf einem Server mit nur einem Baum ist `tree` optional; falls angegeben, muss der Wert mit dem konfigurierten `TREE` übereinstimmen.

Eine OIDC-Identität ist genau an ein Gramps-Web-Konto gebunden, das wiederum genau zu einem Baum gehört – die Anmeldung bei einem anderen Baum schlägt fehl, anstatt das Konto zu verschieben. Es gibt keine Möglichkeit, eine einzelne Identität beim Anbieter mit Konten in mehreren Bäumen zu verknüpfen. Benutzer, die Zugriff auf mehrere Bäume benötigen, brauchen beim Anbieter separate Identitäten (z. B. unterschiedliche Benutzernamen oder Konten).

:::caution
Ein Website-Administratorkonto ohne zugeordneten Baum (siehe [Administratorkonto erstellen](../../administration/owner/)) kann nicht über OIDC erstellt werden, da ein durch eine OIDC-Anmeldung erstelltes Konto immer zu einem Baum gehört. Erstelle solche Konten mit einem lokalen Benutzernamen und Passwort.
:::

### Native Apps

Native Apps, etwa mobile Apps für Gramps Web, können dem Benutzer ermöglichen, sich im Systembrowser anzumelden und das Ergebnis über einen `https`-Link der App zu empfangen. Seit Gramps Web API 3.26 funktioniert dies, wenn der Link in `OIDC_ALLOWED_REDIRECT_URIS` aufgeführt ist, z. B.

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

Die Dokumentation der App teilt dir mit, welchen Link du hinzufügen musst. Die beim Identitätsanbieter registrierten Weiterleitungs-URIs bleiben unverändert.

## Erforderliche Weiterleitungs-URIs

Bei der Konfiguration deines OIDC-Anbieters musst du die folgende Weiterleitungs-URI registrieren:

**Für OIDC-Anbieter, die Platzhalter unterstützen: (z. B. Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Dabei ist `*` ein regulärer Platzhalter. Je nach Interpreter für reguläre Ausdrücke deines Anbieters kann dies auch `.*` oder etwas Ähnliches sein.
Stelle sicher, dass reguläre Ausdrücke aktiviert sind, wenn dein Anbieter dies erfordert (z. B. Authentik).

**Für OIDC-Anbieter, die keine Platzhalter unterstützen: (z. B. Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

Der Baum ist niemals Teil der Weiterleitungs-URI, auch nicht auf Servern mit mehreren Bäumen – er wird separat in der Sitzung übertragen, da Anbieter verlangen, dass die Weiterleitungs-URI exakt mit der registrierten URI übereinstimmt.

## Rollenzuordnung

Gramps Web kann OIDC-Gruppen oder -Rollen deines Identitätsanbieters automatisch den Benutzerrollen von Gramps Web zuordnen. Dadurch kannst du Benutzerberechtigungen zentral in deinem Identitätsanbieter verwalten. Die Rollenzuordnung funktioniert bei allen Anbietern, unabhängig davon, ob sie integriert oder benutzerdefiniert sind.

### Konfiguration

Verwende diese Einstellungen, um die Rollenzuordnung zu konfigurieren:

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | Der Claim-Name im OIDC-Token, der die Gruppen/Rollen des Benutzers enthält. Standardmäßig „groups“. Punktnotation wird unterstützt, z. B. `realm_access.roles`.
`OIDC_GROUP_ADMIN` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Admin“ zugeordnet wird
`OIDC_GROUP_OWNER` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Owner“ zugeordnet wird
`OIDC_GROUP_EDITOR` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Editor“ zugeordnet wird
`OIDC_GROUP_CONTRIBUTOR` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Contributor“ zugeordnet wird
`OIDC_GROUP_MEMBER` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Member“ zugeordnet wird
`OIDC_GROUP_GUEST` | Der Gruppen-/Rollenname deines OIDC-Anbieters, der der Gramps-Rolle „Guest“ zugeordnet wird

### Verhalten der Rollenzuordnung

Wenn überhaupt keine `OIDC_GROUP_*`-Einstellung konfiguriert ist, ist die Rollenzuordnung deaktiviert und die Rollen werden manuell in Gramps Web verwaltet. Neue OIDC-Konten werden dann deaktiviert erstellt und müssen von einem bestehenden Owner oder Admin genehmigt werden (siehe unten [Erste Anmeldung und Initialeinrichtung](#first-login-and-bootstrapping)).

Sobald die Rollenzuordnung konfiguriert ist, geschieht bei jeder Anmeldung Folgendes:

- Wenn der Rollen-Claim vorhanden ist und der Benutzer einer zugeordneten Gruppe angehört, erhält er die entsprechende Rolle.
- Wenn der Rollen-Claim vorhanden ist, der Benutzer aber keiner zugeordneten Gruppe angehört, wird seine Rolle auf deaktiviert gesetzt. Dies ist ein Ausfallverhalten mit sicherem Standardwert, kein Fehler – Gramps Web kann keiner Gruppe, die es nicht erkennt, eine Rolle zuordnen.
- Wenn der Rollen-Claim vollständig im Token fehlt, bleibt die bestehende Rolle unverändert; ein neues Konto wird weiterhin standardmäßig deaktiviert.

:::caution[Google sendet keinen groups-Claim]
Die Tokens von Google enthalten niemals einen `groups`-Claim. Bei aktivierter Rollenzuordnung fallen Google-Anmeldungen daher unter den oben beschriebenen Fall „Claim fehlt“: Bestehende Benutzer behalten ihre Rolle, neue Google-Benutzer werden jedoch deaktiviert erstellt und benötigen eine manuelle Genehmigung. Bedenke dies, bevor du die Rollenzuordnung nur für einen anderen Anbieter aktivierst – dadurch werden bestehende Google-Benutzer nicht automatisch deaktiviert.
:::

Microsoft Entra gibt App-Rollen und Gruppenmitgliedschaften nur im ID-Token zurück, nicht über den Userinfo-Endpunkt. Gramps Web führt die Claims des ID-Tokens mit der Userinfo-Antwort zusammen, sodass `OIDC_ROLE_CLAIM` bei diesem Anbieter genauso funktioniert wie bei anderen Anbietern. Wenn beide einen Claim enthalten, hat der Wert aus der Userinfo-Antwort Vorrang.

## Erste Anmeldung und Initialeinrichtung

Neue Konten, die über OIDC erstellt werden, sind zunächst deaktiviert, sofern ihnen die Rollenzuordnung keine Rolle zuweist (siehe oben). Auf einer vollständig neuen Instanz kann niemand ein deaktiviertes Konto genehmigen. Wenn außerdem `OIDC_DISABLE_LOCAL_AUTH` aktiviert ist, gibt es auch keine Passwortanmeldung als Ausweichmöglichkeit.

:::caution[Konfiguriere vor der ersten Anmeldung eine Owner-/Admin-Gruppe]
Bevor sich jemand zum ersten Mal über OIDC anmeldet, setze `OIDC_GROUP_OWNER` (oder `OIDC_GROUP_ADMIN`) und stelle sicher, dass der erste Benutzer beim Anbieter dieser Gruppe angehört. Andernfalls kann die Instanz überhaupt nicht über OIDC initial eingerichtet werden.
:::

## Konten und Benutzernamen

Über OIDC erstellte Konten erhalten einen generierten Benutzernamen, der bei der Kontoerstellung einmalig vergeben und bei späteren Anmeldungen nie geändert wird:

- Integrierte Anbieter: `<provider>_<claim value>`, z. B. `microsoft_alice@contoso.com`
- Benutzerdefinierter Anbieter: der reine Claim-Wert, z. B. `alice`

Bei einer Kollision wird ein numerisches Suffix angehängt. Es gibt keine Möglichkeit, den Benutzernamen eines über OIDC erstellten Kontos später umzubenennen. Der vollständige Name und die E-Mail-Adresse werden dagegen bei jeder Anmeldung aktualisiert.

Eine OIDC-Anmeldung wird niemals automatisch mit einem bestehenden lokalen Konto verknüpft, das zufällig dieselbe E-Mail-Adresse verwendet – dies ist beabsichtigt, da die Verknüpfung von Konten über die E-Mail-Adresse einen Angriffsweg zur Kontoübernahme darstellt. Ein Benutzer mit einem bestehenden lokalen Konto erhält bei der ersten OIDC-Anmeldung ein zweites, getrenntes Konto, sofern er den Anbieter nicht zuvor mit seinem Konto verknüpft.

Seit Gramps Web API 3.24 können Benutzer OIDC-Identitäten mit ihrem bestehenden Konto verknüpfen sowie diese unter [Benutzereinstellungen > Verknüpfte Anmeldemethoden](../../user-guide/settings/#linked-sign-in-methods) auflisten und die Verknüpfung aufheben. Für die Verknüpfung ist eine kürzlich erfolgte Anmeldung erforderlich; sie wird mit dem eigenen Token des Benutzers bestätigt. Daher funktioniert sie auch, wenn sich das Frontend auf einer anderen Origin als die API befindet. Eine Identität kann nur zu einem Konto gehören. Um eine Identität zu verknüpfen, die bereits ein eigenes Konto besitzt, muss ein Administrator dieses Konto zunächst löschen (seine Änderungen bleiben erhalten, aber in der Versionshistorie wird sein Name nicht mehr angezeigt). Die Verknüpfung der letzten Identität kann nur mit dem aktuellen Passwort des Kontos aufgehoben werden und überhaupt nicht, wenn `OIDC_DISABLE_LOCAL_AUTH` gesetzt ist.

E-Mail-Adressen des Anbieters werden nur gespeichert, wenn der Anbieter sie als verifiziert kennzeichnet (oder den Claim `email_verified` vollständig weglässt). Andernfalls wird die Anmeldung ohne Speicherung einer E-Mail-Adresse fortgesetzt. Da E-Mail-Adressen nicht eindeutig sein müssen (seit Gramps Web API 3.22), wird eine Adresse auch dann gespeichert, wenn ein anderes Konto sie bereits verwendet.

## OIDC-Abmeldung

Gramps Web unterstützt Single Sign-Out (SSO-Abmeldung) für OIDC-Anbieter. `GET /api/oidc/logout/` sucht den `end_session_endpoint` des Anbieters und gibt ihn in der Antwort als `logout_url` zurück. Das Gramps-Web-Frontend navigiert den Browser dorthin, um die Sitzung beim Identitätsanbieter tatsächlich zu beenden. `logout_url` ist `null`, wenn der Anbieter keinen `end_session_endpoint` besitzt.

:::caution[Tokens werden bei der Abmeldung nicht widerrufen]
Die Abmeldung beendet nur die Browsersitzung. Derzeit gibt es keine Möglichkeit, ein bereits ausgegebenes Gramps-Web-Token zu widerrufen. Tokens bleiben bis zu ihrem Ablauf gültig (`JWT_ACCESS_TOKEN_EXPIRES`, standardmäßig 15 Minuten für Zugriffstokens), unabhängig davon, ob sich der Benutzer anschließend bei Gramps Web oder beim Identitätsanbieter abgemeldet hat.
:::

## Fehlerbehebung

Beginne an der Stelle, an der die Anmeldung beendet wird, und folge dem entsprechenden Zweig. Gramps Web protokolliert den Grund für einen fehlgeschlagenen Callback (suche im Serverprotokoll nach `OIDC callback error for provider`). Dieser Grund ist normalerweise genauer als die im Browser angezeigte Meldung.

**1. Fehlt die Anmeldeschaltfläche?**

- Prüfe `<BASE_URL>/api/oidc/config/`. Wenn `enabled` den Wert `false` hat oder `providers` leer ist, ist OIDC nicht konfiguriert: `OIDC_ENABLED` muss `True` sein, und ein benutzerdefinierter Anbieter benötigt sowohl `OIDC_ISSUER` als auch `OIDC_CLIENT_ID`.
- Ein integrierter Anbieter (Google, Microsoft) wird nur registriert, wenn sowohl seine Client-ID als auch sein Client-Secret gesetzt sind.
- Suche beim Start im Serverprotokoll nach `Could not load discovery document`. Dies bedeutet, dass der Server `<issuer>/.well-known/openid-configuration` (oder `OIDC_OPENID_CONFIG_URL`) nicht erreichen konnte. Beim ersten Einsatz wird ein erneuter Versuch unternommen. Der Gramps-Web-Container muss die Issuer-URL jedoch selbst auflösen und erreichen können, nicht nur dein Browser.

**2. Erhält der Browser unmittelbar nach der Weiterleitung zum Anbieter einen Fehler?**

Der Fehler wird vom Identitätsanbieter angezeigt, bevor du dich anmeldest.

- *„redirect URI mismatch“* (oder ähnlich): Die beim Anbieter registrierte Weiterleitungs-URI muss exakt übereinstimmen, einschließlich Schema, Host, Port und Anbieter-ID. Siehe [Erforderliche Weiterleitungs-URIs](#required-redirect-uris). Beachte, dass sie aus `BASE_URL` erstellt wird. Ein falsches `BASE_URL` ergibt daher eine falsche Weiterleitungs-URI.
- *Ein PKCE-Fehler* (z. B. `invalid_request`, „code challenge required“ oder ein fehlender `code_challenge`-Parameter): Der Anbieter fordert PKCE, aber Gramps Web hat es nicht gesendet. Wechsle unten zum [PKCE-Zweig](#pkce-branch).

**3. Akzeptiert der Anbieter die Anmeldung, zeigt Gramps Web anschließend aber einen Fehler?**

- *`mismatching_state` oder ein Fehler, der die Sitzung oder den State erwähnt*: Der Browser hat das Sitzungscookie nicht zurückgesendet, das Gramps Web beim Start der Anmeldung gesetzt hat. Dieses Cookie enthält auch den PKCE-Codeverifizierer. Stelle sicher, dass die Adresse im Browser mit `BASE_URL` übereinstimmt (gleiches Schema und gleicher Host), dass ein Reverse Proxy Cookies und den ursprünglichen Host weitergibt und dass die Anmeldung im selben Browser-Tab oder -Fenster gestartet und abgeschlossen wird.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: Prüfe im Serverprotokoll den zugrunde liegenden Grund. Häufige Ursachen sind ein falsches Client-Secret, eine Issuer-URL, die nicht mit dem `iss`-Claim der Tokens übereinstimmt, sowie ein Fehler, den der Anbieter an den Callback zurückgibt (z. B. PKCE, siehe unten).
- *Zu viele Versuche*: Die Anmelde- und Callback-Endpunkte sind rate-limitiert (5 Anfragen pro Minute). Warte eine Minute und versuche es erneut.

**4. Ist die Anmeldung erfolgreich, siehst du aber „Account Under Review“ oder kannst nichts tun?**

Neue Konten werden deaktiviert erstellt, sofern die Rollenzuordnung keine Rolle zuweist. Siehe [Erste Anmeldung und Initialeinrichtung](#first-login-and-bootstrapping) und [Verhalten der Rollenzuordnung](#role-mapping-behavior). Ein Administrator kann das Konto auch unter Einstellungen > Administration > Benutzer verwalten aktivieren.

### PKCE-Zweig

Gramps Web entscheidet beim Start einer Anmeldung, ob PKCE verwendet wird (siehe [PKCE](#pkce)). Um herauszufinden, was in deiner Konfiguration geschehen ist, arbeite diese Fragen in der angegebenen Reihenfolge durch:

1. **Ist `OIDC_PKCE` gesetzt?** (Bei integrierten Anbietern `OIDC_GOOGLE_PKCE` oder `OIDC_MICROSOFT_PKCE`.)
    - `True`: PKCE wird verwendet. Springe zu Frage 3.
    - `False`: PKCE ist absichtlich deaktiviert und das Discovery-Dokument des Anbieters wird ignoriert. Wenn dein Anbieter PKCE fordert, entferne die Einstellung oder setze sie auf `True`.
    - Nicht gesetzt oder leer: Fahre mit Frage 2 fort.
2. **Führt das Discovery-Dokument `S256` auf?** Öffne `<issuer>/.well-known/openid-configuration` und suche `S256` in `code_challenge_methods_supported`.
    - Ja: PKCE wird automatisch verwendet. Fahre mit Frage 3 fort.
    - Nein oder das Feld fehlt: PKCE wird **nicht** verwendet. Setze `OIDC_PKCE` auf `True`, wenn dein Anbieter PKCE fordert. Prüfe außerdem im Serverprotokoll `Could not check the provider for PKCE support`. Dies bedeutet, dass das Discovery-Dokument nicht abgerufen werden konnte und PKCE deshalb deaktiviert blieb.
3. **Wurde PKCE tatsächlich gesendet?** Starte eine Anmeldung und sieh dir die Adresse der Anmeldeseite des Anbieters an (oder die erste Weiterleitung im Netzwerk-Tab deines Browsers). Sie sollte `code_challenge=` und `code_challenge_method=S256` enthalten.
    - Vorhanden, die Anmeldung schlägt beim Callback aber weiterhin fehl: Der Anbieter hat den Codeverifizierer abgelehnt. Das Sitzungscookie kann zwischen Weiterleitung und Callback verloren gegangen sein (siehe Zweig 3 oben), oder der Anbieter unterstützt `S256` nicht. Setze in diesem Fall `OIDC_PKCE` auf `False`, sofern der Anbieter PKCE nicht fordert.
    - Nicht vorhanden: Die obigen Einstellungen wurden nicht angewendet. Prüfe, ob die Umgebungsvariable das richtige Präfix und einen kleingeschriebenen Wert verwendet (z. B. `GRAMPSWEB_OIDC_PKCE=true` in Docker; `True` wird nicht als boolescher Wert gelesen), starte den Server neu und überprüfe die Konfiguration erneut.

:::note
Wenn PKCE beim Anbieter *optional* aktiviert oder überhaupt nicht aktiviert ist, funktionieren Anmeldungen unabhängig davon, ob Gramps Web eine Challenge sendet. Nur Anbieter (oder Clients), die PKCE als *erforderlich* konfiguriert haben, machen diese Einstellung relevant.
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

Eine von der Community erstellte Anleitung zur OIDC-Einrichtung für Gramps Web findest du auf der [offiziellen Authelia-Dokumentationswebsite](https://www.authelia.com/integration/openid-connect/clients/gramps/).

### Keycloak

Die meisten Einstellungen für Keycloak können auf ihren Standardwerten belassen werden (*Client → Create client → Client authentication ON*).
Es gibt einige Ausnahmen:

1. **OpenID-Scope** – Der Scope `openid` ist standardmäßig nicht in allen Keycloak-Versionen enthalten. Um Probleme zu vermeiden, füge ihn manuell hinzu: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Rollen** – Rollen können entweder auf Client-Ebene oder global pro Realm zugewiesen werden.

    * Wenn du Client-Rollen verwendest, setze die Konfigurationsoption `OIDC_ROLE_CLAIM` auf: `resource_access.[gramps-client-name].roles`
    * Damit Rollen für Gramps sichtbar sind, navigiere zu *Client Scopes* (dem Abschnitt auf oberster Ebene, nicht unter dem jeweiligen Client) und anschließend zu: *Roles → Mappers → client roles → Add to userinfo → ON.*

</document>
