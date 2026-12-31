---
title: Benutzer verwalten
description: Wie Baumverantwortliche Benutzerkonten einladen, anzeigen, bearbeiten, löschen und exportieren sowie ihre Rollen und Berechtigungen für den KI-Chat festlegen können.
---

Die Benutzerverwaltungsoberfläche ist über **Einstellungen > Benutzer verwalten** (das Benutzersymbol in der oberen App-Leiste) erreichbar. Sie ist nur für Benutzer mit der Rolle Eigentümer oder Administrator verfügbar.

## Benutzerrollen

Eine vollständige Beschreibung der verfügbaren Benutzerrollen und ihrer Berechtigungen findest du unter [Benutzersystem](../../install_setup/users/). Der Hauptunterschied zwischen Gästen und Mitgliedern besteht darin, dass Gäste [private Datensätze](../../user-guide/privacy/) nicht sehen können. Wähle die Rolle daher gemeinsam mit dem, was du als privat markierst.

## Benutzer anzeigen und filtern

Konten, die sich noch nicht anmelden können, werden separat unter **Ausstehende Konten** aufgeführt: *unbestätigte* Benutzer haben ihre E-Mail-Adresse noch nicht bestätigt, und *deaktivierte* Benutzer warten darauf, dass du ihnen [eine Rolle zuweist](#edit-a-user). Der Abschnitt wird nur angezeigt, wenn solche Konten vorhanden sind, und die Filter darunter gelten nicht für ihn.

**Verknüpfte Anmeldemethoden** listet die externen Anbieter auf (siehe [OIDC-Authentifizierung](../../install_setup/oidc/)), mit denen ein Benutzer sein Konto verknüpft hat. Daraus geht nicht hervor, ob sich der Benutzer auch mit einem Passwort anmelden kann.

## Benutzer einladen

Um jemanden einzuladen, klicke auf **Neuen Benutzer hinzufügen**, wähle die entsprechende Rolle und lasse **Begrüßungs-E-Mail senden** aktiviert. Die Person erhält eine E-Mail mit einem Link zur Auswahl ihres Passworts und kann sich anschließend sofort anmelden. Die E-Mail wird in der Sprache versendet, die du in Gramps Web verwendest.

Wenn sich die Person in deinem Stammbaum befindet, wähle sie im selben Dialog aus (Gramps Web API 3.27 oder höher). Sie wird automatisch zur [Hauptperson](../../user-guide/first-login/) des Benutzers, sodass Beziehungen und Diagramme ab der ersten Anmeldung auf sie bezogen sind. Der Benutzer kann auf jedem Gerät weiterhin eine andere Hauptperson auswählen.

Der Link in der E-Mail kann einmal verwendet werden und läuft nach sieben Tagen ab, sofern der Server nicht anders [konfiguriert](../../install_setup/configuration/#optional-settings) ist. Um einen neuen Link zu senden, wähle **Begrüßungs-E-Mail senden** im ⋮-Menü der Zeile des Benutzers.

Wenn du beim Hinzufügen eines Benutzers **Begrüßungs-E-Mail senden** nicht siehst, gibt es zwei mögliche Gründe:

- Der Server ist nicht zum [Senden von E-Mails](../../install_setup/configuration/) eingerichtet oder verwendet eine Gramps Web API-Version älter als 3.27. Gib in beiden Fällen selbst ein Passwort für den neuen Benutzer ein und teile es ihm mit.
- Der Server erlaubt nur [Single Sign-on](../../install_setup/oidc/), sodass kein Passwort ausgewählt werden kann.

### Personen die Selbstregistrierung ermöglichen

Personen können sich auch selbst [registrieren](../../user-guide/registration/), sich aber erst anmelden, nachdem du ihnen [eine Rolle zugewiesen hast](#edit-a-user). Sie werden darüber nicht benachrichtigt.

In einer Umgebung mit mehreren Stammbäumen benötigen sie den Link aus dem Abschnitt **Registrierung** oben auf der Seite. Dieser Abschnitt ist ausgeblendet, solange die Registrierung für den Stammbaum deaktiviert ist. In einer Umgebung mit nur einem Stammbaum enthält die Anmeldeseite einen Registrierungslink, sofern der Serveradministrator die Registrierung nicht deaktiviert hat.

## Einen Benutzer bearbeiten

Klicke in einer beliebigen Zeile auf das Bearbeiten-Symbol (Bleistift), um den Bearbeitungsdialog zu öffnen. Du kannst Folgendes ändern:

- Vollständiger Name
- E-Mail-Adresse
- Rolle

Dies ist die wichtigste Möglichkeit, um **einen neu selbstregistrierten Benutzer zu aktivieren**: Ändere seine Rolle von *deaktiviert* in eine beliebige aktive Rolle (z. B. Mitglied oder Bearbeiter).

Du kannst auch auswählen oder ändern, welche Person im Stammbaum der Benutzer ist (Gramps Web API 3.27 oder höher). Diese Person ist seine [Hauptperson](../../user-guide/first-login/), bis der Benutzer eine andere auswählt. Benutzer können diese Person in ihren Einstellungen sehen, aber nicht ändern. In einer Umgebung mit mehreren Stammbäumen kannst du dies nur für Benutzer deines eigenen Stammbaums tun.

E-Mail-Adressen müssen nicht eindeutig sein (seit Gramps Web API 3.22), daher können mehrere Konten dieselbe Adresse verwenden.

Durch das Deaktivieren eines Benutzers oder das Ändern seines Passworts werden alle seine Sitzungen innerhalb von 15 Minuten beendet.

:::note
Eigentümer können Benutzer mit einer höheren Rolle, z. B. den Site-Administrator, nicht bearbeiten, deren Passwort nicht ändern und sie nicht löschen. Benutzer mit derselben Rolle, z. B. zwei Eigentümer eines Stammbaums, können sich gegenseitig verwalten.
:::

## Zwei Benutzer zusammenführen

Wenn jemand zwei Konten hat – beispielsweise eines aus der Selbstregistrierung und eines aus Single Sign-on –, kann ein Site-Administrator sie mit **Zusammenführen mit …** im ⋮-Menü des zu entfernenden Kontos zusammenführen (Gramps Web API 3.26 oder höher). Dieses Konto wird gelöscht, und seine Anmeldemethoden sowie sein Bearbeitungsverlauf werden auf das beibehaltene Konto übertragen.

## Einen Benutzer löschen

Wähle **Benutzer löschen** im ⋮-Menü der Zeile des Benutzers und bestätige den Dialog. Diese Aktion kann nicht rückgängig gemacht werden.

:::note
Damit ein Stammbaum nicht ohne eine Person bleibt, die ihn verwalten kann, kannst du deine eigene Rolle nicht unter Eigentümer herabstufen und dein eigenes Konto nicht löschen, wenn du der einzige Eigentümer oder Administrator des Stammbaums bist. Befördere zuerst einen anderen Benutzer zum Eigentümer. Ein Administrator kann den letzten Eigentümer eines Stammbaums eines anderen Benutzers trotzdem ändern oder entfernen, da er einen neuen Eigentümer ernennen kann.
:::

## Benutzerkonten exportieren und importieren

Diese Schaltflächen sind nützlich, wenn du [zu einer anderen Gramps-Web-Instanz migrierst](../export/).

- **Exportieren** – lädt eine JSON-Datei mit allen Benutzerkonten herunter (ohne Passwörter, da Passwörter in verschlüsselter Form gespeichert werden).
- **Importieren** – lädt eine zuvor exportierte JSON-Datei hoch, um Benutzerkonten gesammelt zu erstellen. Alle importierten Benutzer müssen über den Link „Passwort vergessen“ ein neues Passwort festlegen, da Passwörter nicht übertragen werden können.

## Berechtigungen für den KI-Chat

Wenn der KI-Chat auf dem Server aktiviert wurde, kannst du im Abschnitt **Assistent** oben auf der Seite festlegen, welche Benutzerrollen die Chat-Funktion verwenden dürfen:

- Jeder (einschließlich Gäste)
- Mitglied und höher
- Mitwirkender und höher
- Bearbeiter und höher
- Nur Eigentümer und Administratoren
- Niemand (Chat für alle Benutzer deaktivieren)
