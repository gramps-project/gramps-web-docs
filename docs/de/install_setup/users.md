---
title: Benutzersystem
description: Welche Berechtigungen die einzelnen Benutzerrollen in Gramps Web haben und wie Serveradministratoren Benutzer über die Befehlszeile verwalten.
---

Gramps Web ist nicht dafür vorgesehen, für den öffentlichen Zugriff im Internet verfügbar zu sein, sondern nur für authentifizierte Benutzer. Benutzerkonten können vom Betreiber der Website über die Befehlszeile oder die Weboberfläche erstellt werden oder durch Selbstregistrierung mit anschließender Genehmigung durch den Betreiber der Website.

## Benutzerrollen

Die folgenden Benutzerrollen sind derzeit definiert.

Rolle | Rollen-ID | Berechtigungen
-----|---------|------------
Gast | 0 | Nicht-private Objekte anzeigen
Mitglied | 1 | Gast + private Objekte anzeigen
Beitragender* | 2 | Mitglied + Objekte hinzufügen
Bearbeiter | 3 | Beitragender + Objekte bearbeiten und löschen
Betreiber | 4 | Bearbeiter + Benutzer verwalten
Administrator | 5 | Betreiber + andere Stammbäume in einer Einrichtung mit mehreren Stammbäumen bearbeiten

Ob ein Datensatz privat ist, wird für jeden Datensatz festgelegt; siehe [Private Datensätze](../../user-guide/privacy/). Standardmäßig ist nichts privat, auch keine lebenden Personen.

\* Beachte, dass die Rolle „Beitragender“ derzeit nur teilweise unterstützt wird. Beispielsweise können Familienobjekte nicht hinzugefügt werden, da dies eine Änderung der zugrunde liegenden Gramps-Personenobjekte der Familienmitglieder voraussetzt. Es wird empfohlen, nach Möglichkeit die anderen Rollen zu verwenden.

## Konfigurieren, wer den KI-Chat verwenden kann

Wenn du den [KI-Chat konfiguriert hast](../chat/), wird hier eine Option angezeigt, mit der du auswählen kannst, welche Benutzergruppen die Chatfunktion verwenden dürfen.

## Benutzer verwalten

Es gibt zwei Möglichkeiten, Benutzer zu verwalten:

- Mit Betreiberberechtigungen über die Weboberfläche
- Über die Befehlszeile auf dem Server

Das Betreiberkonto, das für den erstmaligen Zugriff auf die Webanwendung erforderlich ist, kann im Einrichtungsassistenten hinzugefügt werden, der automatisch gestartet wird, wenn du mit einer leeren Benutzerdatenbank auf Gramps Web zugreifst.

### Benutzer über die Befehlszeile verwalten

Bei Verwendung von [Docker Compose](../deployment/) lautet der grundlegende Befehl:

```bash
docker compose run grampsweb python3 -m gramps_webapi user COMMAND [ARGS]
```

Bei `COMMAND` kann es sich um `add`, `set-password` oder `delete` handeln. Verwende `--help`, um die Syntax und mögliche Konfigurationsoptionen für `[ARGS]` anzuzeigen.

`set-password NAME` legt ein neues Passwort für einen vorhandenen Benutzer fest, ohne dass das alte Passwort benötigt wird, beispielsweise wenn sich niemand mehr anmelden kann und E-Mail für das Zurücksetzen von Passwörtern nicht eingerichtet ist (Gramps Web API 3.26+). Du wirst zweimal nach dem Passwort gefragt, ohne dass es angezeigt wird, damit das Passwort nicht im Shell-Verlauf landet. Alle Sitzungen des Benutzers werden beendet.

### Selbstregistrierte Benutzer genehmigen

Wenn sich ein Benutzer selbst registriert, erhält er nicht sofort Zugriff. Der Eigentümer des Stammbaums erhält eine E-Mail über die neue Benutzerregistrierung, und der Benutzer erhält eine E-Mail mit der Aufforderung, seine E-Mail-Adresse zu bestätigen. Durch die erfolgreiche Bestätigung seiner E-Mail-Adresse ändert sich seine Rolle von `unconfirmed` zu `disabled`. Solange sich das Benutzerkonto in einer dieser beiden Rollen befindet, kann sich der Benutzer nicht anmelden. Der Eigentümer des Stammbaums muss die Anfrage des Benutzers prüfen und ihm eine geeignete Rolle zuweisen, bevor er sich anmelden darf.
