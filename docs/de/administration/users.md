---
title: Benutzer verwalten
description: Wie Baumverantwortliche Benutzerkonten anzeigen, hinzufügen, bearbeiten, löschen und exportieren sowie deren Rollen und Berechtigungen für den KI-Chat festlegen können in Gramps Web.
---

Die Benutzerverwaltungsoberfläche ist über **Einstellungen > Benutzer verwalten** (das Benutzersymbol in der oberen App-Leiste) erreichbar. Sie ist nur für Benutzer mit der Rolle „Eigentümer“ oder „Administrator“ verfügbar.

## Benutzerrollen

Eine vollständige Beschreibung der verfügbaren Benutzerrollen und ihrer Berechtigungen findest du unter [Benutzersystem](../../install_setup/users/). Der wichtigste Unterschied zwischen Gästen und Mitgliedern besteht darin, dass Gäste [private Datensätze](../../user-guide/privacy/) nicht sehen können. Wähle die Rolle daher gemeinsam mit der Einstellung, welche Daten du als privat markierst.

## Benutzer anzeigen und filtern

Konten, bei denen die Anmeldung noch nicht möglich ist, werden unter **Ausstehende Konten** separat aufgeführt: *unbestätigte* Benutzer haben ihre E-Mail-Adresse noch nicht bestätigt, und *deaktivierte* Benutzer warten darauf, dass du ihnen [eine Rolle zuweist](#edit-a-user). Der Abschnitt wird nur angezeigt, solange solche Konten vorhanden sind; die darunter angezeigten Filter gelten nicht für ihn.

**Verknüpfte Anmeldemethoden** listet die externen Anbieter auf (siehe [OIDC-Authentifizierung](../../install_setup/oidc/)), die ein Benutzer verknüpft hat. Daraus geht nicht hervor, ob sich der Benutzer auch mit einem Passwort anmelden kann.

## Einen Benutzer bearbeiten

Klicke in einer beliebigen Zeile auf das Bearbeitungssymbol (Stift), um den Bearbeitungsdialog zu öffnen. Du kannst Folgendes ändern:

- Vollständiger Name
- E-Mail-Adresse
- Rolle

Dies ist die wichtigste Möglichkeit, **einen neu selbst registrierten Benutzer zu aktivieren**: Ändere dessen Rolle von *deaktiviert* in eine beliebige aktive Rolle (z. B. Mitglied oder Bearbeiter).

Im Bearbeitungsdialog kann das Konto außerdem mit der Person im Stammbaum verknüpft werden, die es verwendet (Gramps Web API 3.27 oder höher). Wenn der Benutzer auf einem Gerät keine [Hauptperson](../../user-guide/first-login/) ausgewählt hat, wird die verknüpfte Person verwendet. Benutzer können die Verknüpfung in ihren Einstellungen sehen, aber nicht ändern. Bei einer Umgebung mit mehreren Bäumen können nur Benutzer deines eigenen Baums verknüpft werden.

Wenn der Link in einer Willkommens-E-Mail (siehe [unten](#add-a-user-manually)) abgelaufen ist, sendet **Willkommens-E-Mail senden** im Bearbeitungsdialog einen neuen.

E-Mail-Adressen müssen nicht eindeutig sein (seit Gramps Web API 3.22), daher können mehrere Konten dieselbe Adresse verwenden.

Durch das Deaktivieren eines Benutzers oder das Ändern seines Passworts werden alle Sitzungen des Benutzers innerhalb von 15 Minuten beendet.

:::note
Eigentümer können Benutzer mit einer höheren Rolle, z. B. den Site-Administrator, nicht bearbeiten, deren Passwort nicht ändern und sie nicht löschen. Benutzer mit derselben Rolle, z. B. zwei Eigentümer eines Baums, können einander verwalten.
:::

## Einen Benutzer manuell hinzufügen

Klicke auf **Neuen Benutzer hinzufügen**, um ein Konto zu erstellen, ohne eine Selbstregistrierung zu erfordern.

Wenn der Server [E-Mails senden](../../install_setup/configuration/) kann und Gramps Web API 3.27 oder höher ausführt, kannst du das Passwort stattdessen dem Benutzer überlassen: Wenn **Willkommens-E-Mail senden** aktiviert ist, erhält der Benutzer eine E-Mail mit einem Link zur Auswahl des Passworts.

## Zwei Benutzer zusammenführen

Wenn jemand zwei Konten hat – beispielsweise eines durch Selbstregistrierung und eines durch Single Sign-on –, kann ein Site-Administrator sie mit **Zusammenführen mit …** im Bearbeitungsdialog des zu entfernenden Kontos zusammenführen (Gramps Web API 3.26 oder höher). Dieses Konto wird gelöscht; seine Anmeldemethoden und sein Bearbeitungsverlauf werden in das beibehaltene Konto übernommen.

## Einen Benutzer löschen

Klicke in einer beliebigen Zeile auf das Löschen-Symbol (Papierkorb) und bestätige den Dialog. Diese Aktion kann nicht rückgängig gemacht werden.

:::note
Um zu verhindern, dass ein Baum ohne jemanden zurückbleibt, der ihn verwalten kann, kannst du deine eigene Rolle nicht unter „Eigentümer“ herabstufen und dein eigenes Konto nicht löschen, wenn du der einzige Eigentümer oder Administrator des Baums bist. Befördere zuerst einen anderen Benutzer zum Eigentümer. Ein Administrator kann den letzten Eigentümer des Baums eines anderen Benutzers weiterhin ändern oder entfernen, da er einen neuen Eigentümer ernennen kann.
:::

## Benutzerkonten exportieren und importieren

Diese Schaltflächen sind nützlich, wenn du [zu einer anderen Gramps-Web-Instanz migrierst](../export/).

- **Exportieren** – lädt eine JSON-Datei mit allen Benutzerkonten herunter (ohne Passwörter, da Passwörter verschlüsselt gespeichert werden).
- **Importieren** – lädt eine zuvor exportierte JSON-Datei hoch, um Benutzerkonten gesammelt zu erstellen. Alle importierten Benutzer müssen über den Link „Passwort vergessen“ ein neues Passwort festlegen, da Passwörter nicht übertragen werden können.

## Registrierungslink (nur bei Umgebungen mit mehreren Bäumen)

Bei einer Umgebung mit mehreren Bäumen befindet sich der Registrierungslink für neue Benutzer oben auf der Seite zur Benutzerverwaltung im Abschnitt **Registrierung**. Du kannst diesen Link kopieren und mit Personen teilen, die du zur Registrierung eines Kontos in deinem Baum einladen möchtest. Der Abschnitt wird ausgeblendet, solange die Registrierung für den Baum deaktiviert ist.

:::note
Bei einer Umgebung mit nur einem Baum gibt es auf der Anmeldeseite einen allgemeinen Link „Registrieren“; der baumspezifische Registrierungslink wird nur bei Installationen mit mehreren Bäumen benötigt.
:::

## Berechtigungen für den KI-Chat

Wenn der KI-Chat auf dem Server aktiviert wurde, kannst du im Abschnitt **Assistent** oben auf der Seite festlegen, welche Benutzerrollen die Chatfunktion verwenden dürfen:

- Jeder (einschließlich Gäste)
- Mitglied und höher
- Mitwirkender und höher
- Bearbeiter und höher
- Nur Eigentümer und Administratoren
- Niemand (Chat für alle Benutzer deaktivieren)
