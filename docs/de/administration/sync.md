---
title: Gramps Web und Gramps Desktop synchronisieren
description: 'So hältst du Gramps Desktop und Gramps Web mit dem Add-on Gramps Web Sync synchron: Installation, Verwendung und Fehlerbehebung.'
---

*Gramps Web Sync* ist ein Add-on für Gramps, das die Gramps-Datenbank auf deinem Desktop-Computer mit Gramps Web synchronisiert, einschließlich Mediendateien. Änderungen, die auf einer der beiden Seiten vorgenommen werden, werden auf die andere Seite übertragen, sodass du lokal und im Web am selben Stammbaum arbeiten kannst.

Wie jedes Synchronisierungswerkzeug ist es kein Backup: Wenn du etwas auf einer Seite löschst, wird es auch auf der anderen Seite gelöscht. Erstelle regelmäßig Backups deines Stammbaums im Gramps-XML-Format.

## Installation

Das Add-on erfordert Gramps 6.0 unter Python 3.10 oder neuer. Es ist in Gramps Desktop verfügbar und kann [auf die übliche Weise](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps) installiert werden. Diese Dokumentation beschreibt die neueste Version des Add-ons. Verwende bei Bedarf den Gramps-Add-on-Manager, um es zu aktualisieren.

Auf deinem Desktop und deinem Server muss dieselbe Gramps-Version ausgeführt werden. Die Version hat die Form `MAJOR.MINOR.PATCH`, wobei `MAJOR` und `MINOR` übereinstimmen müssen. Unter [Hilfe erhalten](../../help/help/) erfährst du, wie du herausfindest, welche Gramps-Version auf deinem Server ausgeführt wird.

### Serveranforderungen

Das Add-on prüft unmittelbar nach der Verbindung, bevor irgendetwas heruntergeladen wird, zwei Dinge zu deinem Server und beendet sich mit einer Meldung, wenn eine der Anforderungen nicht erfüllt ist:

- **Gramps-Web-API-Version 3.x.** Diese Version des Add-ons für Gramps 6.0 funktioniert mit der Gramps-Web-API 3. Ein älterer Server muss aktualisiert werden. Ein Server mit einer *neueren* API-Hauptversion benötigt eine neuere Gramps-Version, nicht ein neueres Add-on, da jede Gramps-Release-Reihe mit einer API-Version gekoppelt ist. Die Version deines Servers findest du in Gramps Web unter *Einstellungen ▸ Systeminformationen*.
- **Eine Hintergrundaufgaben-Warteschlange.** Änderungen werden auf dem Server als Hintergrundaufgabe angewendet. Ohne eine Aufgaben-Warteschlange würde dies synchron ausgeführt und bei jedem realen Stammbaum zu einer Zeitüberschreitung führen.

Um Änderungen auf die entfernte Datenbank anzuwenden, benötigst du ein Konto mit der Rolle Editor, Eigentümer oder Administrator.

### Angemeldet bleiben (optional)

Installiere `keyring` (z. B. mit `sudo apt install python3-keyring` oder `sudo dnf install python3-keyring`), damit das Add-on dich angemeldet lassen kann. Siehe [Verbindung herstellen](#connecting). Unter macOS ist dies nicht erforderlich, da das Add-on den macOS-Schlüsselbund verwendet. Wenn der Schlüsselbund nicht verwendet werden kann, teilt das Add-on dies mit und arbeitet ohne ihn weiter – du wirst dann einfach jedes Mal nach deinem Passwort gefragt.

Im Gramps-**Snap**-Paket ist der Systemschlüsselbund durch die Isolation blockiert, bis du die Schnittstelle einmal verbindest. Das Add-on zeigt diesen Befehl an, wenn es die Situation erkennt:

```bash
snap connect gramps:password-manager-service
```

Bei vielen Gnome-Desktop-Konfigurationen führt ein [Fehler in python keyring](https://github.com/jaraco/keyring/issues/496) dazu, dass du die Konfigurationsdatei `~/.config/python_keyring/keyringrc.cfg` mit folgendem Inhalt erstellen musst:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Verwendung

Das Add-on ist in Gramps unter *Werkzeuge ▸ Stammbaumverarbeitung ▸ Gramps&nbsp;Web&nbsp;Sync* verfügbar. Nachdem du den Dialog bestätigt hast, der darauf hinweist, dass der Rückgängig-Verlauf verworfen wird, öffnet sich das Synchronisierungsfenster. An deinem lokalen Stammbaum oder auf dem Server werden keine Änderungen angewendet, bis du sie ausdrücklich bestätigst.

Eine Leiste am oberen Rand des Fensters nennt den Stammbaum, mit dem du synchronisierst, das zugehörige Konto und die Adresse sowie den Zeitpunkt der letzten Synchronisierung. Unten werden die Version des Add-ons und die Version der Web-API des Servers angezeigt, was bei der Meldung eines Problems hilfreich ist.

### Verbindung herstellen

Wenn du diesen Stammbaum bereits zuvor synchronisiert hast und angemeldet geblieben bist, stellt das Add-on sofort nach dem Öffnen eine Verbindung her und beginnt direkt mit dem Vergleich. Andernfalls fragt es nach der Basis-URL deiner Gramps-Web-Instanz (Beispiel: `https://mygrampsweb.com/`), deinem Benutzernamen und deinem Passwort.

Die URL und der Benutzername werden als Klartext in deinem Gramps-Benutzerverzeichnis gespeichert. Wenn **Angemeldet bleiben** aktiviert ist, speichert das Add-on dein Passwort nicht: Es erstellt ein Synchronisierungstoken für diesen Computer mit dem Namen „Gramps Web Sync on“, gefolgt vom Namen des Computers, und speichert es in deinem Systempasswort-Manager. Das Token kann nur den Stammbaum lesen und ändern, nicht dein Konto. Du kannst es in Gramps Web unter [*Benutzereinstellungen ▸ Zugriffstoken*](../../user-guide/settings/) anzeigen und widerrufen, beispielsweise wenn ein Laptop verloren gegangen ist. Danach fragt das Add-on erneut nach deinem Passwort. Eine erneute Anmeldung ersetzt das vorherige Token dieses Computers. Server mit einer älteren Gramps-Web-API als 3.23 haben keine Synchronisierungstoken; dort wird stattdessen das Passwort gespeichert. Wenn du **Angemeldet bleiben** deaktivierst, werden die für diesen Server gespeicherten Daten entfernt. Wenn du eine Adresse eingibst, die mit `http://` statt mit `https://` beginnt, warnt dich das Add-on während der Eingabe, da dein Passwort im Klartext übertragen würde.

Jeder Server, mit dem du synchronisierst, wird separat gespeichert, zusammen mit einem eigenen Eintrag zum Zeitpunkt der letzten Synchronisierung. So kannst du zwischen zwei Servern wechseln, ohne den jeweils anderen zu beeinflussen. Jeder Eintrag enthält außerdem den lokalen Stammbaum, von dem zuletzt synchronisiert wurde. Das Add-on stellt nur dann automatisch eine Verbindung her, wenn dieser Stammbaum mit dem geöffneten Stammbaum übereinstimmt. Andernfalls zeigt es die Verbindungsdetails an und wartet, bis du auf *Verbinden* klickst.

Solange nichts geschrieben wird, stehen zwei Aktionen zur Verfügung:

- **Server ändern …** oben in der Leiste führt zurück zu den Verbindungsdetails, damit du diesen Stammbaum auf einen anderen Server verweisen kannst. Ein laufender Vergleich wird unterbrochen, statt dass du auf dessen Abschluss warten musst.
- **Diesen Server vergessen** im Verbindungsbereich entfernt die gespeicherte Adresse, den Benutzernamen und das Synchronisierungstoken bzw. Passwort sowie den Eintrag dazu, wann dieser Stammbaum zuletzt synchronisiert wurde. Bei der nächsten Synchronisierung werden die beiden Stammbäume von Grund auf neu verglichen. Das Synchronisierungstoken bleibt auf dem Server gültig, bis du es in Gramps Web unter *Benutzereinstellungen ▸ Zugriffstoken* widerrufst.

### Änderungen überprüfen

Das Add-on vergleicht die lokalen und entfernten Datenbanken und zeigt die vorgeschlagenen Aktionen an, gruppiert danach, welche Datenbank sie ändern:

```
▾ Wird auf diesem Computer geändert (7 Objekte)
    ▾ 3 Objekte hinzufügen
        Person   John Smith        I0123
    ▾ 4 Objekte aktualisieren
        …
▾ Wird auf dem Server geändert (5 Objekte)
    …
```

Jede Zeile nennt das Objekt, sodass du erkennen kannst, wer oder was betroffen ist, anstatt nur eine Gramps-ID zu sehen. Wenn etwas gelöscht werden soll, teilt eine Notiz über der Liste mit, wie viele Objekte auf welcher Seite betroffen sind.

Um zu sehen, warum ein Objekt als Aktualisierung oder Zusammenführung aufgeführt wird, wähle es aus. Eine Tabelle unter der Liste zeigt die Felder, in denen sich die Version auf diesem Computer und die Version auf dem Server unterscheiden. Lange Werte werden dort gekürzt; **Unterschiede kopieren** kopiert sie vollständig, beispielsweise um im Forum danach zu fragen.

Klicke auf **Anwenden**, um die in der Liste beschriebenen Aktionen auszuführen.

Das Synchronisierungsfenster blockiert den restlichen Teil von Gramps nicht, sodass du weiterarbeiten kannst, während die Liste geöffnet ist. Wenn du in der Zwischenzeit ein betroffenes Objekt bearbeitest, stellt das Add-on dies fest, sobald du auf „Anwenden“ klickst, beendet sich ohne Änderungen vorzunehmen und fordert dich auf, den Vergleich erneut durchzuführen.

#### Synchronisierungsmodus

Der Synchronisierungsmodus wird über der Liste der Änderungen ausgewählt. Wenn du ihn änderst, wird die Liste neu erstellt, da der Modus bestimmt, was aus jeder Abweichung wird.

- **Bidirektionale Synchronisierung** (Standard) – Änderungen von beiden Seiten werden zusammengeführt. Objekte, die an beiden Orten bearbeitet wurden, werden zusammengeführt. Wenn auf beiden Seiten verschiedene Objekte mit derselben Gramps-ID hinzugefügt wurden, erhält das auf diesem Computer hinzugefügte Objekt eine neue ID.
- **Server auf diesen Computer zurücksetzen** – der Server wird an diesen Computer angeglichen. Alles, was nur auf dem Server geändert wurde, wird verworfen.
- **Diesen Computer auf den Server zurücksetzen** – dieser Computer wird an den Server angeglichen. Alles, was nur hier geändert wurde, wird verworfen.

Der in Versionen vor 1.5 verfügbare Modus **Zusammenführen** wurde entfernt. Er unterschied sich von der bidirektionalen Synchronisierung nur dadurch, dass er auf einer Seite gelöschte Objekte wiederherstellte, anstatt die Löschung zu übertragen. Wenn du dich darauf verlassen hast, verwende die bidirektionale Synchronisierung und stelle alles, was du behalten möchtest, aus einem Backup wieder her.

### Mediendateien

Mediendateien werden als Teil derselben Bestätigung verarbeitet, nicht als separater Schritt. Wenn Dateien übertragen werden müssen, bietet ein Kontrollkästchen unter der Liste an, sie zu verschieben:

```
[x] Auch 12 Mediendateien übertragen (4 herunterladen, 8 hochladen)
```

Deaktiviere es, um die Objektänderungen zu synchronisieren, ohne die Dateien anzufassen.

Dateien, die auf *beiden* Seiten fehlen, werden separat aufgeführt, da nichts mit ihnen getan werden kann:

```
2 Mediendateien fehlen auf beiden Seiten und können nicht übertragen werden.
```

Die Synchronisierung von Mediendateien hat zwei Einschränkungen:

- Wenn eine lokale Datei eine andere Prüfsumme als die in der Gramps-Datenbank gespeicherte hat (dies kann beispielsweise bei Word-Dateien vorkommen, die nach dem Hinzufügen zu Gramps bearbeitet wurden), schlägt der Upload mit einer Fehlermeldung fehl.
- Das Werkzeug überprüft nicht die Integrität aller lokalen Dateien. Wenn eine Datei unter dem für das Medienobjekt gespeicherten Pfad vorhanden ist, sich aber von der Datei auf dem Server unterscheidet, erkennt das Werkzeug dies nicht. Verwende das Media Verify Addon, um Dateien mit falschen Prüfsummen zu finden.

### Wenn eine Synchronisierung fehlschlägt

Wenn eine Synchronisierung mittendrin fehlschlägt – beispielsweise wegen einer abgebrochenen Verbindung –, meldet das Add-on, was bereits angewendet wurde, und bietet **Erneut versuchen** an. Dadurch wird der Schritt fortgesetzt, bei dem der Fehler aufgetreten ist, anstatt von vorn zu beginnen. Die heruntergeladene Kopie des entfernten Stammbaums bleibt erhalten, sodass sie beim erneuten Versuch nicht ein zweites Mal heruntergeladen und verglichen wird.

Technische Details des Fehlers sind hinter einem aufklappbaren Bereich *Details* verfügbar, mit einer Schaltfläche, um sie für einen Fehlerbericht zu kopieren.

## Fehlerbehebung

**Unerwartete Änderungen.** Wenn das Add-on eine alarmierend große Zahl von Löschungen vorschlägt, überprüfe zuerst die obere Leiste: Sie nennt den Stammbaum auf dem Server, in den du gleich schreiben wirst. Die Synchronisierung eines Stammbaums mit einem Server, auf dem sich ein *anderer* Stammbaum befindet, führt genau zu diesem Problem.

Wenn viele Objekte, die du nicht bearbeitet hast, auf beiden Seiten als geändert aufgeführt werden, [wähle eines aus](#reviewing-the-changes), um die Unterschiede zu sehen. Der Unterschied kann an anderer Stelle schwer zu erkennen sein, beispielsweise bei Gramps-IDs in einem anderen Format (`N0850` auf einer Seite, `N00850` auf der anderen) oder bei unsichtbaren Zeichen wie Zeilenumbrüchen. Wenn du die Änderungen anwendest, behalten zusammengeführte Objekte die Gramps-ID vom Server.

Andernfalls können unerwartete Unterschiede durch Inkonsistenzen in einer der Datenbanken oder durch nicht synchron laufende Uhren auf deinem Computer und deinem Server verursacht werden. Überprüfe, ob beide Uhren richtig eingestellt sind (die Zeitzone spielt keine Rolle, da das Werkzeug Unix-Zeitstempel verwendet), und führe das Werkzeug zum Prüfen und Reparieren deiner lokalen Datenbank aus. Als letzten Ausweg exportierst du deine lokale Datenbank nach Gramps XML und importierst sie in eine neue, leere Datenbank. Dies ist ein verlustfreier Vorgang, stellt aber sicher, dass alle Daten konsistent gespeichert werden.

**Fehler bei Mediendateien.** Ein fehlgeschlagener Upload wird häufig durch eine Abweichung zwischen der Prüfsumme der Datei auf dem Datenträger und der Prüfsumme in der lokalen Gramps-Datenbank verursacht. Dies kommt bei bearbeitbaren Dateien wie außerhalb von Gramps bearbeiteten Office-Dokumenten vor. Verwende das Gramps Media Verify Addon, um die Prüfsummen zu korrigieren.

**Berechtigungsfehler.** Überprüfe die Rolle deines Gramps-Web-Benutzerkontos: Nur Editoren, Eigentümer und Administratoren können Änderungen an der entfernten Datenbank anwenden.

### Hilfe anfordern

Wenn nichts davon hilft, bitte die Community um Hilfe, indem du einen Beitrag in der [Gramps-Web-Kategorie des Gramps-Forums](https://gramps.discourse.group/c/gramps-web/28) veröffentlichst. Bitte gib Folgendes an:

- die Version des Add-ons Gramps Web Sync, die unten im Synchronisierungsfenster neben der Web-API-Version des Servers angezeigt wird (und verwende bitte die neueste veröffentlichte Version)
- die Version des von dir verwendeten Gramps Desktop
- die Versionsinformationen von Gramps Web, die du unter *Einstellungen ▸ Systeminformationen* findest
- alle Details zu deiner Gramps-Web-Installation (selbst gehostet, Grampshub, …)
- die Ausgabe der Protokolle deines Gramps-Web-Servers, falls du darauf Zugriff hast (bei Verwendung von Docker: `docker compose logs --tail 100 grampsweb` und `docker compose logs --tail 100 grampsweb-celery`)

Wenn du um ein Debug-Protokoll gebeten wirst, starte Gramps [über die Befehlszeile](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) mit aktivierter Debug-Protokollierung und reproduziere das Problem:

```bash
gramps --debug grampswebsync
```

## Hintergrund: Funktionsweise des Add-ons

Das Add-on soll eine lokale Gramps-Datenbank mit einer entfernten Gramps-Web-Datenbank synchron halten und dabei sowohl lokale als auch entfernte Änderungen ermöglichen (kollaborative Bearbeitung).

Es ist **nicht geeignet**,

- mit einer Datenbank zu synchronisieren, die keine direkte Ableitung (ausgehend von einer Datenbankkopie oder einem Gramps-XML-Export/-Import) der lokalen Datenbank ist,
- zwei Datenbanken mit einer großen Zahl von Änderungen auf beiden Seiten zusammenzuführen, die beim Zusammenführen manuelle Aufmerksamkeit erfordern. Verwende dafür das hervorragende [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool).

Die Funktionsweise ist einfach:

- Es vergleicht die lokalen und entfernten Datenbanken.
- Wenn es Unterschiede gibt, überprüft es den Zeitstempel des letzten identischen Objekts, nennen wir ihn **t**.
- Wenn ein Objekt, das nach **t** geändert wurde, in einer Datenbank vorhanden ist, aber nicht in der anderen, wird es mit beiden synchronisiert (Annahme: neues Objekt).
- Wenn ein Objekt, das beim letzten Mal vor **t** geändert wurde, in einer Datenbank fehlt, wird es in beiden gelöscht (Annahme: gelöschtes Objekt).
- Wenn ein Objekt unterschiedlich ist, aber nur in einer Datenbank nach **t** geändert wurde, wird es mit der anderen synchronisiert (Annahme: geändertes Objekt).
- Wenn ein Objekt unterschiedlich ist, aber in beiden Datenbanken nach **t** geändert wurde, werden sie zusammengeführt (Annahme: widersprüchliche Änderung).

Der Zeitpunkt der letzten erfolgreichen Synchronisierung wird ebenfalls separat für jeden Server gespeichert und als **t** verwendet, wenn er neuer ist als das neueste identische Objekt.

Dieser Algorithmus ist einfach und robust, da keine Synchronisierungshistorie nachverfolgt werden muss. Er funktioniert jedoch am besten, wenn du *häufig synchronisierst*.
