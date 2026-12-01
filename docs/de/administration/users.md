---
title: Benutzer verwalten
description: Wie Baumverantwortliche Benutzerkonten anzeigen, hinzufügen, bearbeiten, löschen und exportieren sowie deren Rollen und Berechtigungen für den KI-Chat festlegen.
---

Die Benutzerverwaltungsoberfläche ist über **Einstellungen > Benutzer verwalten** (das Benutzersymbol in der oberen App-Leiste) zugänglich. Sie ist nur für Benutzer mit der Rolle „Owner“ oder „Administrator“ verfügbar.

## Benutzerrollen

Eine vollständige Beschreibung der verfügbaren Benutzerrollen und ihrer Berechtigungen findest du unter [Benutzersystem](../../install_setup/users/). Der wichtigste Unterschied zwischen Gästen und Mitgliedern besteht darin, dass Gäste [private Datensätze](../../user-guide/privacy/) nicht sehen können. Wähle die Rolle daher zusammen mit der Entscheidung, was du als privat markierst.

## Benutzer anzeigen und filtern

Die Seite zur Benutzerverwaltung zeigt eine Tabelle mit allen registrierten Benutzerkonten und den folgenden Spalten:

- **Benutzername** – der Anmeldename
- **Vollständiger Name** – der Anzeigename
- **E-Mail** – die E-Mail-Adresse des Benutzers
- **Rolle** – die zugewiesene Rolle (Guest, Member, Contributor, Editor, Owner oder Administrator)
- **Kontoquelle** – entweder „Password“ (lokales Konto) oder der Name eines externen Identitätsanbieters (z. B. bei Verwendung von OIDC)

Verwende das Suchfeld und das Rollen-Drop-down oben in der Tabelle, um die Liste zu filtern. Klicke auf die Schaltfläche zum Löschen der Filter, um alle Filter zurückzusetzen.

## Benutzer bearbeiten

Klicke in einer beliebigen Zeile auf das Bearbeitungssymbol (Bleistift), um den Bearbeitungsdialog zu öffnen. Du kannst Folgendes ändern:

- Vollständiger Name
- E-Mail-Adresse
- Rolle

Dies ist die wichtigste Möglichkeit, **einen neu selbstregistrierten Benutzer zu aktivieren**: Ändere seine Rolle von *disabled* in eine beliebige aktive Rolle (z. B. Member oder Editor).

E-Mail-Adressen müssen nicht eindeutig sein (seit Gramps Web API 3.22), sodass mehrere Konten dieselbe Adresse verwenden können.

Wenn du einen Benutzer deaktivierst oder sein Passwort änderst, werden alle seine Sitzungen innerhalb von 15 Minuten beendet.

:::note
Owner können Benutzer mit einer höheren Rolle, z. B. den Site-Administrator, nicht bearbeiten, deren Passwort nicht ändern und sie nicht löschen. Benutzer mit derselben Rolle, z. B. zwei Owner eines Baums, können sich gegenseitig verwalten.
:::

## Benutzer manuell hinzufügen

Klicke über der Tabelle auf das Symbol **Benutzer hinzufügen** (Person-hinzufügen), um direkt ein neues Benutzerkonto zu erstellen, ohne eine Selbstregistrierung zu erfordern. Gib im Dialog den Benutzernamen, den vollständigen Namen, die E-Mail-Adresse, das Passwort und die Rolle ein und klicke auf **Speichern**.

## Benutzer löschen

Klicke in einer beliebigen Zeile auf das Löschsymbol (Papierkorb) und bestätige den Dialog. Diese Aktion kann nicht rückgängig gemacht werden.

:::note
Damit ein Baum nicht ohne jemanden bleibt, der ihn verwalten kann, kannst du deine eigene Rolle nicht unter Owner herabstufen und dein eigenes Konto nicht löschen, wenn du der einzige Owner oder Administrator des Baums bist. Befördere zuerst einen anderen Benutzer zum Owner. Ein Administrator kann den letzten Owner des Baums eines anderen Benutzers weiterhin ändern oder entfernen, da er einen neuen ernennen kann.
:::

## Benutzerkonten exportieren und importieren

Diese Schaltflächen sind nützlich, wenn du [zu einer anderen Gramps-Web-Instanz migrierst](../export/).

- **Benutzerdetails exportieren** (Downloadsymbol) – lädt eine JSON-Datei mit allen Benutzerkonten herunter (ohne Passwörter, da Passwörter in verschlüsselter Form gespeichert werden).
- **Benutzerkonten importieren** (Gruppieren-hinzufügen-Symbol) – lädt eine zuvor exportierte JSON-Datei hoch, um Benutzerkonten gesammelt zu erstellen. Alle importierten Benutzer müssen über den Link „Passwort vergessen“ ein neues Passwort festlegen, da Passwörter nicht übertragen werden können.

## Registrierungslink (nur Einrichtung mit mehreren Bäumen)

Bei einer Einrichtung mit mehreren Bäumen wird der Registrierungslink für neue Benutzer oben auf der Seite zur Benutzerverwaltung angezeigt. Du kannst diesen Link kopieren und mit Personen teilen, die du zur Registrierung eines Kontos in deinem Baum einladen möchtest.

:::note
Bei einer Einrichtung mit einem einzelnen Baum gibt es auf der Anmeldeseite einen allgemeinen Link „Registrieren“; der baumspezifische Registrierungslink wird nur bei Installationen mit mehreren Bäumen benötigt.
:::

## Berechtigungen für den KI-Chat

Wenn der KI-Chat auf dem Server aktiviert wurde, kannst du über ein Drop-down oben auf der Seite festlegen, welche Benutzerrollen die Chat-Funktion verwenden dürfen:

- Jeder (einschließlich Gäste)
- Member und höher
- Contributor und höher
- Editor und höher
- Nur Owner und Administratoren
- Niemand (Chat für alle Benutzer deaktivieren)
