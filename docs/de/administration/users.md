---
title: Benutzer verwalten
description: Wie Baumverantwortliche Benutzerkonten anzeigen, hinzufügen, bearbeiten, löschen und exportieren sowie deren Rollen und Berechtigungen für den KI-Chat festlegen.
---

Die Benutzerverwaltungsoberfläche ist über **Einstellungen > Benutzer verwalten** (das Benutzersymbol in der oberen App-Leiste) zugänglich. Sie ist nur für Benutzer mit der Rolle „Owner“ oder „Administrator“ verfügbar.

## Benutzerrollen

Eine vollständige Beschreibung der verfügbaren Benutzerrollen und ihrer Berechtigungen findest du unter [Benutzersystem](../../install_setup/users/). Der Hauptunterschied zwischen Gästen und Mitgliedern besteht darin, dass Gäste keine [privaten Datensätze](../../user-guide/privacy/) sehen können. Wähle die Rolle daher zusammen mit der Festlegung dessen, was du als privat markierst.

## Benutzer anzeigen und filtern

Die Seite zur Benutzerverwaltung zeigt eine Tabelle mit allen registrierten Benutzerkonten und den folgenden Spalten:

- **Benutzername** – der Anmeldename
- **Vollständiger Name** – der Anzeigename
- **E-Mail** – die E-Mail-Adresse des Benutzers
- **Rolle** – die zugewiesene Rolle (Guest, Member, Contributor, Editor, Owner oder Administrator)
- **Kontenquelle** – entweder „Password“ (lokales Konto) oder der Name eines externen Identitätsanbieters (z. B. bei der Verwendung von OIDC)

Verwende das Suchfeld und das Rollen-Drop-down oben in der Tabelle, um die Liste zu filtern. Klicke auf die Schaltfläche zum Löschen der Filter, um alle Filter zurückzusetzen.

## Benutzer bearbeiten

Klicke in einer beliebigen Zeile auf das Bearbeitungssymbol (Stift), um den Bearbeitungsdialog zu öffnen. Du kannst Folgendes ändern:

- Vollständiger Name
- E-Mail-Adresse
- Rolle

Dies ist die wichtigste Möglichkeit, um **einen neu selbstregistrierten Benutzer zu aktivieren**: Ändere seine Rolle von *disabled* in eine beliebige aktive Rolle (z. B. Member oder Editor).

Im Bearbeitungsdialog kann das Konto außerdem mit der Person im Stammbaum verknüpft werden, die es verwendet (Gramps Web API 3.27 oder höher). Wenn der Benutzer auf einem Gerät keine [Hauptperson](../../user-guide/first-login/) ausgewählt hat, wird die verknüpfte Person verwendet. Benutzer können die Verknüpfung in ihren Einstellungen sehen, aber nicht ändern. Bei einer Einrichtung mit mehreren Stammbäumen können nur Benutzer deines eigenen Stammbaums verknüpft werden.

Wenn der Link in einer Willkommens-E-Mail (siehe [unten](#add-a-user-manually)) abgelaufen ist, sendet **Willkommens-E-Mail senden** im Bearbeitungsdialog eine neue.

E-Mail-Adressen müssen nicht eindeutig sein (seit Gramps Web API 3.22), daher können mehrere Konten dieselbe Adresse verwenden.

Wenn ein Benutzer deaktiviert oder sein Passwort geändert wird, werden alle seine Sitzungen innerhalb von 15 Minuten beendet.

:::note
Owner können Benutzer mit einer höheren Rolle, z. B. den Site-Administrator, weder bearbeiten noch deren Passwort ändern oder sie löschen. Benutzer mit derselben Rolle, z. B. zwei Owner eines Stammbaums, können sich gegenseitig verwalten.
:::

## Benutzer manuell hinzufügen

Klicke oberhalb der Tabelle auf das Symbol **Benutzer hinzufügen** (Person mit Pluszeichen), um direkt ein neues Benutzerkonto zu erstellen, ohne eine Selbstregistrierung zu erfordern. Fülle im Dialog den Benutzernamen, den vollständigen Namen, die E-Mail-Adresse, das Passwort und die Rolle aus und klicke auf **Speichern**.

Wenn der Server [E-Mails senden](../../install_setup/configuration/) kann und Gramps Web API 3.27 oder höher ausführt, kannst du das Passwort stattdessen dem Benutzer überlassen: Wenn **Willkommens-E-Mail senden** aktiviert ist, erhält der Benutzer eine E-Mail mit einem Link zur Auswahl des Passworts.

## Zwei Benutzer zusammenführen

Wenn jemand zwei Konten hat – beispielsweise eines durch Selbstregistrierung und eines durch Single Sign-on –, kann ein Site-Administrator sie mit **Zusammenführen mit …** im Bearbeitungsdialog des zu entfernenden Kontos zusammenführen (Gramps Web API 3.26 oder höher). Dieses Konto wird gelöscht und seine Anmeldemethoden sowie sein Bearbeitungsverlauf werden in das beibehaltene Konto übernommen.

## Benutzer löschen

Klicke in einer beliebigen Zeile auf das Löschen-Symbol (Papierkorb) und bestätige den Dialog. Diese Aktion kann nicht rückgängig gemacht werden.

:::note
Damit ein Stammbaum nicht ohne jemanden bleibt, der ihn verwalten kann, kannst du deine eigene Rolle nicht unter Owner herabstufen und dein eigenes Konto nicht löschen, wenn du der einzige Owner oder Administrator des Stammbaums bist. Befördere zuerst einen anderen Benutzer zum Owner. Ein Administrator kann den letzten Owner eines Stammbaums eines anderen Benutzers dennoch ändern oder entfernen, da er einen neuen Owner ernennen kann.
:::

## Benutzerkonten exportieren und importieren

Diese Schaltflächen sind nützlich, wenn du [zu einer anderen Gramps-Web-Instanz migrierst](../export/).

- **Benutzerdetails exportieren** (Download-Symbol) – lädt eine JSON-Datei mit allen Benutzerkonten herunter (ohne Passwörter, da Passwörter in verschlüsselter Form gespeichert werden).
- **Benutzerkonten importieren** (Gruppe-mit-Pluszeichen-Symbol) – lädt eine zuvor exportierte JSON-Datei hoch, um Benutzerkonten gesammelt zu erstellen. Alle importierten Benutzer müssen über den Link „Passwort vergessen“ ein neues Passwort festlegen, da Passwörter nicht übertragen werden können.

## Registrierungslink (nur Einrichtung mit mehreren Stammbäumen)

Bei einer Einrichtung mit mehreren Stammbäumen wird der Registrierungslink für neue Benutzer oben auf der Seite zur Benutzerverwaltung angezeigt. Du kannst diesen Link kopieren und mit Personen teilen, die du zur Registrierung eines Kontos in deinem Stammbaum einladen möchtest.

:::note
Bei einer Einrichtung mit einem einzelnen Stammbaum gibt es auf der Anmeldeseite einen allgemeinen Link „Registrieren“. Der Registrierungslink pro Stammbaum wird nur bei Installationen mit mehreren Stammbäumen benötigt.
:::

## Berechtigungen für den KI-Chat

Wenn der KI-Chat auf dem Server aktiviert wurde, kannst du über ein Drop-down oben auf der Seite steuern, welche Benutzerrollen die Chatfunktion verwenden dürfen:

- Alle (einschließlich Gäste)
- Member und höher
- Contributor und höher
- Editor und höher
- Nur Owner und Administratoren
- Niemand (Chat für alle Benutzer deaktivieren)
