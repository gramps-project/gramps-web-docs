---
title: Gramps Web und Gramps Desktop synchronisieren
---

*Gramps Web Sync* ist ein Add-on für Gramps, das die Gramps-Datenbank auf deinem Desktop-Computer mit Gramps Web synchronisiert, einschließlich Mediendateien. Auf beiden Seiten vorgenommene Änderungen werden auf die jeweils andere Seite übertragen, sodass du lokal und im Web am selben Familienstammbaum arbeiten kannst.

Wie jedes Synchronisierungswerkzeug ist es kein Backup: Wenn du auf einer Seite etwas löschst, wird es auch auf der anderen Seite gelöscht. Erstelle regelmäßig Backups deines Familienstammbaums im Gramps-XML-Format.

## Installation

Das Add-on erfordert Gramps 6.0 unter Python 3.10 oder neuer. Es ist in Gramps Desktop verfügbar und kann [auf die übliche Weise](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps) installiert werden. Diese Dokumentation beschreibt die neueste Version des Add-ons. Verwende bei Bedarf den Gramps-Add-on-Manager, um es zu aktualisieren.

Auf deinem Desktop und deinem Server muss dieselbe Gramps-Version ausgeführt werden. Die Version hat das Format `MAJOR.MINOR.PATCH`, wobei `MAJOR` und `MINOR` übereinstimmen müssen. Unter [Hilfe erhalten](../../help/help/) erfährst du, wie du herausfindest, welche Gramps-Version auf deinem Server ausgeführt wird.

### Serveranforderungen

Das Add-on überprüft unmittelbar nach der Verbindungsherstellung zwei Dinge zu deinem Server, bevor etwas heruntergeladen wird, und beendet den Vorgang mit einer Meldung, wenn eine der Anforderungen nicht erfüllt ist:

- **Gramps-Web-API-Version 3.x.** Diese Version des Add-ons für Gramps 6.0 funktioniert mit der Gramps Web API 3. Ein älterer Server muss aktualisiert werden; ein Server mit einer *neueren* Hauptversion der API benötigt eine neuere Gramps-Version, nicht ein neueres Add-on, da jede Gramps-Release-Reihe mit einer API-Version gekoppelt ist. Die Version deines Servers findest du in Gramps Web unter *Einstellungen ▸ Versionsinformationen*.
- **Eine Hintergrundaufgaben-Warteschlange.** Änderungen werden auf dem Server als Hintergrundaufgabe angewendet. Ohne eine Aufgaben-Warteschlange würde dies synchron ausgeführt und bei jedem echten Familienstammbaum zu einer Zeitüberschreitung führen.

Um Änderungen auf die entfernte Datenbank anzuwenden, benötigst du ein Konto mit der Rolle „Editor“, „Besitzer“ oder „Administrator“.

### Angemeldet bleiben (optional)

Installiere `keyring` (z. B. `sudo apt install python3-keyring` oder `sudo dnf install python3-keyring`), damit das Add-on deine Anmeldung speichern kann. Siehe [Verbindung herstellen](#connecting). Wenn der Schlüsselbund nicht verwendet werden kann, teilt dir das Add-on dies mit und arbeitet ohne ihn weiter – du wirst dann einfach jedes Mal nach deinem Passwort gefragt.

Im Gramps-**Snap**-Paket wird der Systemschlüsselbund durch die Einschränkungen blockiert, bis du die Schnittstelle einmal verbindest. Das Add-on zeigt diesen Befehl an, wenn es die Situation erkennt:

```bash
snap connect gramps:password-manager-service
```

Bei vielen Gnome-Desktopkonfigurationen bedeutet ein [Fehler in python keyring](https://github.com/jaraco/keyring/issues/496), dass du die Konfigurationsdatei `~/.config/python_keyring/keyringrc.cfg` mit folgendem Inhalt erstellen musst:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Verwendung

Das Add-on ist in Gramps unter *Werkzeuge ▸ Familienstammbaum-Verarbeitung ▸ Gramps&nbsp;Web&nbsp;Sync* verfügbar. Nachdem du den Dialog bestätigt hast, der dich davor warnt, dass der Rückgängig-Verlauf verworfen wird, wird das Synchronisierungsfenster geöffnet. Auf deinen lokalen Stammbaum oder den Server werden keine Änderungen angewendet, bevor du sie ausdrücklich bestätigst.

Eine Leiste am oberen Rand des Fensters nennt den Familienstammbaum, mit dem du synchronisierst, das zugehörige Konto und die Adresse sowie den Zeitpunkt der letzten Synchronisierung. Unten werden die Version des Add-ons und die Version der Web-API des Servers angezeigt, was bei der Meldung eines Problems hilfreich ist.

### Verbindung herstellen

Wenn du diesen Familienstammbaum bereits zuvor synchronisiert hast und angemeldet geblieben bist, stellt das Add-on beim Öffnen sofort eine Verbindung her und geht direkt zum Vergleich über. Andernfalls fragt es nach der Basis-URL deiner Gramps-Web-Instanz (Beispiel: `https://mygrampsweb.com/`), deinem Benutzernamen und deinem Passwort.

Die URL und der Benutzername werden im Klartext in deinem Gramps-Benutzerverzeichnis gespeichert. Wenn du **Angemeldet bleiben** aktiviert lässt, speichert das Add-on dein Passwort nicht: Es erstellt ein Synchronisierungstoken für diesen Computer mit dem Namen „Gramps Web Sync on“, gefolgt vom Namen des Computers, und speichert es in deinem Systempasswort-Manager. Das Token kann den Familienstammbaum nur lesen und ändern, nicht aber dein Konto. Du kannst es in Gramps Web unter *Einstellungen ▸ Zugriffstoken ▸ Desktop-Synchronisierung* anzeigen und widerrufen, beispielsweise wenn ein Laptop verloren gegangen ist. Danach fragt das Add-on erneut nach deinem Passwort. Eine erneute Anmeldung ersetzt das vorherige Token dieses Computers. Server, die älter als Gramps Web API 3.23 sind, verfügen über keine Synchronisierungstoken; dort wird stattdessen das Passwort gespeichert. Wenn du **Angemeldet bleiben** deaktivierst, werden die für diesen Server gespeicherten Daten entfernt. Wenn du eine Adresse eingibst, die mit `http://` statt mit `https://` beginnt, warnt dich das Add-on während der Eingabe, da dein Passwort im Klartext übertragen würde.

Jeder Server, mit dem du synchronisierst, wird separat gespeichert, einschließlich eines eigenen Datensatzes über den Zeitpunkt der letzten Synchronisierung. So kannst du zwischen zwei Servern wechseln, ohne den jeweils anderen zu beeinflussen. Jeder Eintrag speichert außerdem, von welchem lokalen Familienstammbaum zuletzt synchronisiert wurde. Das Add-on stellt nur dann automatisch eine Verbindung her, wenn dieser mit dem geöffneten Stammbaum übereinstimmt. Andernfalls zeigt es die Verbindungsdetails an und wartet, bis du auf *Verbinden* drückst.

Solange nichts geschrieben wird, stehen zwei Aktionen zur Verfügung:

- **Server ändern …** in der oberen Leiste kehrt zu den Verbindungsdetails zurück, damit du diesen Stammbaum auf einen anderen Server verweisen kannst. Ein laufender Vergleich wird dabei unterbrochen, anstatt dich auf seinen Abschluss warten zu lassen.
- **Diesen Server vergessen** im Verbindungsbereich entfernt die gespeicherte Adresse, den Benutzernamen und das Synchronisierungstoken bzw. Passwort sowie den Datensatz darüber, wann dieser Stammbaum zuletzt synchronisiert wurde. Bei der nächsten Synchronisierung werden die beiden Stammbäume von Grund auf verglichen. Das Synchronisierungstoken bleibt auf dem Server gültig, bis du es in Gramps Web unter *Einstellungen ▸ Zugriffstoken ▸ Desktop-Synchronisierung* widerrufst.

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

Jede Zeile nennt das Objekt, sodass du erkennen kannst, wer oder was betroffen ist, statt nur eine Gramps-ID zu sehen. Wenn etwas gelöscht werden soll, weist eine Notiz über der Liste darauf hin, wie viele Objekte auf welcher Seite betroffen sind.

Drücke **Anwenden**, um die in der Liste beschriebenen Aktionen auszuführen.

Das Synchronisierungsfenster blockiert den restlichen Teil von Gramps nicht, sodass du weiterarbeiten kannst, während die Liste geöffnet ist. Wenn du in der Zwischenzeit ein betroffenes Objekt bearbeitest, erkennt das Add-on dies beim Drücken von „Anwenden“, beendet den Vorgang ohne Änderungen und fordert dich auf, den Vergleich erneut durchzuführen.

#### Synchronisierungsmodus

Der Synchronisierungsmodus wird oberhalb der Änderungsliste ausgewählt. Wenn du ihn änderst, wird die Liste neu erstellt, da der Modus festlegt, was aus jeder Abweichung wird.

- **Bidirektionale Synchronisierung** (Standard) – Änderungen von beiden Seiten werden zusammengeführt. Objekte, die an beiden Orten bearbeitet wurden, werden zusammengeführt.
- **Server an diesen Computer anpassen** – der Server wird an diesen Computer angepasst. Alles, was nur auf dem Server geändert wurde, wird verworfen.
- **Diesen Computer an den Server anpassen** – dieser Computer wird an den Server angepasst. Alles, was nur hier geändert wurde, wird verworfen.

Der in Versionen vor 1.5 verfügbare **Zusammenführen**-Modus wurde entfernt. Er unterschied sich von der bidirektionalen Synchronisierung nur dadurch, dass er auf einer Seite gelöschte Objekte wiederherstellte, statt die Löschung zu übertragen. Wenn du dich darauf verlassen hast, verwende die bidirektionale Synchronisierung und stelle alles, was du behalten möchtest, aus einem Backup wieder her.

### Mediendateien

Mediendateien werden als Teil derselben Bestätigung verarbeitet, nicht als separater Schritt. Wenn Dateien übertragen werden müssen, bietet ein Kontrollkästchen unterhalb der Liste an, sie zu verschieben:

```
[x] Auch 12 Mediendateien übertragen (4 herunterladen, 8 hochladen)
```

Deaktiviere es, um die Objektänderungen zu synchronisieren, ohne die Dateien anzufassen.

Dateien, die auf *beiden* Seiten fehlen, werden separat aufgelistet, da nichts mit ihnen getan werden kann:

```
2 Mediendateien fehlen auf beiden Seiten und können nicht übertragen werden.
```

Die Synchronisierung von Mediendateien hat zwei Einschränkungen:

- Wenn eine lokale Datei eine andere Prüfsumme als die in der Gramps-Datenbank gespeicherte besitzt (dies kann z. B. bei Word-Dateien passieren, die nach dem Hinzufügen zu Gramps bearbeitet wurden), schlägt der Upload mit einer Fehlermeldung fehl.
- Das Werkzeug überprüft nicht die Integrität aller lokalen Dateien. Wenn eine Datei unter dem für das Medienobjekt gespeicherten Pfad existiert, sich aber von der Datei auf dem Server unterscheidet, erkennt das Werkzeug dies nicht. Verwende das Media Verify Addon, um Dateien mit falschen Prüfsummen zu finden.

### Wenn eine Synchronisierung fehlschlägt

Wenn eine Synchronisierung mitten im Vorgang fehlschlägt – beispielsweise wegen einer unterbrochenen Verbindung –, meldet das Add-on, was bereits angewendet wurde, und bietet **Erneut versuchen** an. Dadurch wird der Vorgang an dem fehlgeschlagenen Schritt fortgesetzt, statt von vorn zu beginnen. Die heruntergeladene Kopie des entfernten Stammbaums bleibt erhalten, sodass sie beim erneuten Versuch nicht ein zweites Mal heruntergeladen und verglichen wird.

Technische Details zum Fehler sind hinter einem Aufklapper *Details* verfügbar, einschließlich einer Schaltfläche zum Kopieren für einen Fehlerbericht.

## Fehlerbehebung

**Unerwartete Änderungen.** Wenn das Add-on eine alarmierend große Anzahl von Löschungen vorschlägt, überprüfe zuerst die obere Leiste: Sie nennt den Familienstammbaum auf dem Server, in den du gleich schreiben wirst. Wenn du einen Stammbaum mit einem Server synchronisierst, der einen *anderen* Stammbaum enthält, entsteht genau dieses Symptom.

Andernfalls können unerwartete Unterschiede durch Inkonsistenzen in einer der Datenbanken oder durch nicht synchronisierte Uhren zwischen deinem Computer und deinem Server verursacht werden. Überprüfe, ob beide Uhren korrekt eingestellt sind (die Zeitzone spielt keine Rolle, da das Werkzeug Unix-Zeitstempel verwendet), und führe das Werkzeug zum Überprüfen und Reparieren in deiner lokalen Datenbank aus. Als letzten Ausweg kannst du deine lokale Datenbank in Gramps XML exportieren und in eine neue, leere Datenbank importieren. Dies ist ein verlustfreier Vorgang, stellt aber sicher, dass alle Daten konsistent gespeichert werden.

**Fehler bei Mediendateien.** Ein fehlgeschlagener Upload wird oft durch eine Abweichung zwischen der Prüfsumme der Datei auf dem Datenträger und der Prüfsumme in der lokalen Gramps-Datenbank verursacht. Dies kann bei bearbeitbaren Dateien wie außerhalb von Gramps bearbeiteten Office-Dokumenten vorkommen. Verwende das Gramps Media Verify Addon, um die Prüfsummen zu korrigieren.

**Berechtigungsfehler.** Überprüfe die Rolle deines Gramps-Web-Benutzerkontos: Nur Editoren, Besitzer und Administratoren können Änderungen auf die entfernte Datenbank anwenden.

### Hilfe anfordern

Wenn nichts davon hilft, frage die Community, indem du einen Beitrag in der [Gramps-Web-Kategorie des Gramps-Forums](https://gramps.discourse.group/c/gramps-web/28) veröffentlichst. Bitte gib Folgendes an:

- die Version des Gramps-Web-Sync-Add-ons, die unten im Synchronisierungsfenster neben der Web-API-Version des Servers angezeigt wird (und verwende bitte die neueste veröffentlichte Version)
- die Version von Gramps Desktop, die du verwendest
- die Versionsinformationen von Gramps Web unter *Einstellungen ▸ Versionsinformationen*
- alle Details zu deiner Gramps-Web-Installation (selbst gehostet, Grampshub, …)
- die Ausgabe der Gramps-Web-Serverprotokolle, falls du Zugriff darauf hast (bei Verwendung von Docker: `docker compose logs --tail 100 grampsweb` und `docker compose logs --tail 100 grampsweb-celery`)

Wenn du um ein Debug-Protokoll gebeten wirst, starte Gramps [über die Befehlszeile](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) mit aktivierter Debug-Protokollierung und reproduziere das Problem:

```bash
gramps --debug grampswebsync
```

## Hintergrund: Funktionsweise des Add-ons

Das Add-on soll eine lokale Gramps-Datenbank mit einer entfernten Gramps-Web-Datenbank synchron halten und dabei Änderungen sowohl lokal als auch entfernt ermöglichen (kollaborative Bearbeitung).

Es ist **nicht geeignet**

- für die Synchronisierung mit einer Datenbank, die keine direkte Ableitung der lokalen Datenbank ist (ausgehend von einer Datenbankkopie oder einem Gramps-XML-Export/-Import),
- für das Zusammenführen zweier Datenbanken mit einer großen Anzahl von Änderungen auf beiden Seiten, die beim Zusammenführen manuell bearbeitet werden müssen. Verwende dafür das hervorragende [Import-Merge-Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool).

Die Funktionsweise beruht auf einfachen Prinzipien:

- Es vergleicht die lokalen und entfernten Datenbanken.
- Wenn es Unterschiede gibt, überprüft es den Zeitstempel des letzten identischen Objekts, nennen wir ihn **t**.
- Wenn ein Objekt, das nach **t** geändert wurde, in einer Datenbank vorhanden ist, aber nicht in der anderen, wird es mit beiden synchronisiert (Annahme: neues Objekt).
- Wenn ein Objekt, das zuletzt vor **t** geändert wurde, in einer Datenbank fehlt, wird es in beiden gelöscht (Annahme: gelöschtes Objekt).
- Wenn ein Objekt unterschiedlich ist, aber nur in einer Datenbank nach **t** geändert wurde, wird es mit der anderen synchronisiert (Annahme: geändertes Objekt).
- Wenn ein Objekt unterschiedlich ist, aber in beiden Datenbanken nach **t** geändert wurde, werden sie zusammengeführt (Annahme: widersprüchliche Änderung).

Der Zeitpunkt der letzten erfolgreichen Synchronisierung wird ebenfalls separat für jeden Server gespeichert und als **t** verwendet, wenn er neuer ist als das neueste identische Objekt.

Dieser Algorithmus ist einfach und robust, da er keine Synchronisierungsvergangenheit nachverfolgen muss. Am besten funktioniert er jedoch, wenn du *häufig synchronisierst*.
