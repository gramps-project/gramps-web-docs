---
title: Gramps Web und Gramps Desktop synchronisieren
description: 'So hältst du Gramps Desktop und Gramps Web mit dem Addon Gramps Web Sync synchron: Installation, Verwendung und Fehlerbehebung.'
---

*Gramps Web Sync* ist ein Addon für Gramps, das die Gramps-Datenbank auf deinem Desktop-Computer mit Gramps Web synchronisiert, einschließlich Mediendateien. Änderungen auf einer Seite werden auf die andere übertragen, sodass du lokal und im Web am selben Stammbaum arbeiten kannst.

Wie jedes Synchronisierungswerkzeug ist es kein Backup: Wenn du etwas auf einer Seite löschst, wird es auch auf der anderen Seite gelöscht. Erstelle regelmäßig Backups deines Stammbaums im Gramps-XML-Format.

## Installation

Das Addon benötigt Gramps 6.0 unter Python 3.10 oder neuer. Es ist in Gramps Desktop verfügbar und kann [auf die übliche Weise](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps) installiert werden. Diese Dokumentation beschreibt die neueste Version des Addons. Verwende den Gramps-Addon-Manager, um es bei Bedarf zu aktualisieren.

Auf deinem Desktop und deinem Server muss dieselbe Gramps-Version ausgeführt werden. Die Version hat die Form `MAJOR.MINOR.PATCH`, wobei `MAJOR` und `MINOR` übereinstimmen müssen. Unter [Hilfe erhalten](../../help/help/) erfährst du, wie du herausfindest, welche Gramps-Version auf deinem Server ausgeführt wird.

### Serveranforderungen

Das Addon prüft unmittelbar nach der Verbindung und vor dem Herunterladen beliebiger Daten zwei Dinge über deinen Server. Wenn eine der Voraussetzungen nicht erfüllt ist, wird die Verbindung mit einer entsprechenden Meldung beendet:

- **Gramps-Web-API-Version 3.x.** Diese Version des Addons für Gramps 6.0 funktioniert mit der Gramps-Web-API 3. Ein älterer Server muss aktualisiert werden. Ein Server mit einer *neueren* API-Hauptversion benötigt eine neuere Gramps-Version, nicht ein neueres Addon, da jede Gramps-Version mit einer API-Version gekoppelt ist. Du findest die Version deines Servers in Gramps Web unter *Einstellungen ▸ Versionsinformationen*.
- **Eine Hintergrundaufgaben-Warteschlange.** Änderungen werden auf dem Server als Hintergrundaufgabe angewendet. Ohne eine Aufgabenwarteschlange würde dies synchron ausgeführt und bei jedem realistischen Stammbaum zu einer Zeitüberschreitung führen.

Um Änderungen auf die entfernte Datenbank anzuwenden, benötigst du ein Konto mit der Rolle Editor, Besitzer oder Administrator.

### Angemeldet bleiben (optional)

Installiere `keyring` (z. B. mit `sudo apt install python3-keyring` oder `sudo dnf install python3-keyring`), damit das Addon deine Anmeldung speichern kann; siehe [Verbinden](#connecting). Wenn der Schlüsselbund nicht verwendet werden kann, teilt dir das Addon dies mit und fährt ohne ihn fort – du wirst einfach jedes Mal nach deinem Passwort gefragt.

Beim Gramps-**Snap**-Paket wird der Systemschlüsselbund durch die Einschränkungen blockiert, bis du die Schnittstelle einmal verbindest. Das Addon zeigt diesen Befehl an, wenn es die Situation erkennt:

```bash
snap connect gramps:password-manager-service
```

Bei vielen Gnome-Desktop-Konfigurationen bedeutet ein [Fehler in python keyring](https://github.com/jaraco/keyring/issues/496), dass du die Konfigurationsdatei `~/.config/python_keyring/keyringrc.cfg` mit folgendem Inhalt erstellen musst:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Verwendung

Das Addon ist in Gramps unter *Werkzeuge ▸ Stammbaumverarbeitung ▸ Gramps&nbsp;Web&nbsp;Sync* verfügbar. Nachdem du den Dialog bestätigt hast, der davor warnt, dass der Rückgängig-Verlauf verworfen wird, öffnet sich das Synchronisierungsfenster. Änderungen werden erst auf deinen lokalen Stammbaum oder den Server angewendet, wenn du sie ausdrücklich bestätigst.

Eine Leiste am oberen Rand des Fensters nennt den Stammbaum, mit dem du synchronisierst, das zugehörige Konto und die zugehörige Adresse sowie den Zeitpunkt der letzten Synchronisierung. Unten werden die Version des Addons und die Version der Web-API des Servers angezeigt. Dies ist hilfreich, wenn du ein Problem meldest.

### Verbinden

Wenn du diesen Stammbaum bereits zuvor synchronisiert hast und angemeldet geblieben bist, verbindet sich das Addon sofort nach dem Öffnen und beginnt direkt mit dem Vergleich. Andernfalls wirst du nach der Basis-URL deiner Gramps-Web-Instanz (Beispiel: `https://mygrampsweb.com/`), deinem Benutzernamen und deinem Passwort gefragt.

Die URL und der Benutzername werden als Klartext in deinem Gramps-Benutzerverzeichnis gespeichert. Wenn **Angemeldet bleiben** aktiviert ist, speichert das Addon dein Passwort nicht. Stattdessen erstellt es ein Synchronisierungstoken für diesen Computer mit dem Namen „Gramps Web Sync on“, gefolgt vom Namen des Computers, und speichert es in deinem Systempasswort-Manager. Das Token kann nur den Stammbaum lesen und ändern, nicht dein Konto. Du kannst es in Gramps Web unter *Einstellungen ▸ Zugriffstoken ▸ Desktop-Synchronisierung* anzeigen und widerrufen, beispielsweise wenn ein Laptop verloren gegangen ist. Das Addon fragt dich dann erneut nach deinem Passwort. Eine erneute Anmeldung ersetzt das vorherige Token dieses Computers. Server, die älter als Gramps Web API 3.23 sind, verfügen über keine Synchronisierungstoken; dort wird stattdessen das Passwort gespeichert. Wenn du **Angemeldet bleiben** deaktivierst, werden die für diesen Server gespeicherten Daten entfernt. Wenn du eine Adresse eingibst, die mit `http://` statt mit `https://` beginnt, warnt dich das Addon während der Eingabe, da dein Passwort im Klartext übertragen würde.

Jeder Server, mit dem du synchronisierst, wird separat gespeichert, einschließlich eines eigenen Eintrags über den Zeitpunkt der letzten Synchronisierung. So kannst du zwischen zwei Servern wechseln, ohne den jeweils anderen zu beeinflussen. Jeder Eintrag enthält außerdem den lokalen Stammbaum, von dem zuletzt synchronisiert wurde. Das Addon verbindet sich nur automatisch, wenn dieser Stammbaum mit dem aktuell geöffneten Stammbaum übereinstimmt. Andernfalls werden die Verbindungsdetails angezeigt und auf dein Klicken auf *Verbinden* gewartet.

Solange keine Daten geschrieben werden, stehen zwei Aktionen zur Verfügung:

- **Server ändern …** in der oberen Leiste führt zurück zu den Verbindungsdetails, sodass du diesen Stammbaum auf einen anderen Server verweisen kannst. Ein laufender Vergleich wird unterbrochen, statt dich auf dessen Abschluss warten zu lassen.
- **Diesen Server vergessen** im Verbindungsbereich entfernt die gespeicherte Adresse, den Benutzernamen und das Synchronisierungstoken oder Passwort sowie den Eintrag über den Zeitpunkt, an dem dieser Stammbaum zuletzt synchronisiert wurde. Bei der nächsten Synchronisierung werden die beiden Stammbäume von Grund auf verglichen. Das Synchronisierungstoken bleibt auf dem Server gültig, bis du es in Gramps Web unter *Einstellungen ▸ Zugriffstoken ▸ Desktop-Synchronisierung* widerrufst.

### Änderungen überprüfen

Das Addon vergleicht die lokale und die entfernte Datenbank und zeigt die vorgeschlagenen Aktionen an, gruppiert danach, welche Datenbank sie ändern:

```
▾ Wird auf diesem Computer geändert (7 Objekte)
    ▾ 3 Objekte hinzufügen
        Person   John Smith        I0123
    ▾ 4 Objekte aktualisieren
        …
▾ Wird auf dem Server geändert (5 Objekte)
    …
```

Jede Zeile nennt das Objekt, sodass du erkennen kannst, wer oder was betroffen ist, anstatt nur eine Gramps-ID zu sehen. Wenn etwas gelöscht werden soll, weist ein Hinweis über der Liste darauf hin, wie viele Objekte auf welcher Seite betroffen sind.

Klicke auf **Anwenden**, um die in der Liste beschriebenen Aktionen auszuführen.

Das Synchronisierungsfenster blockiert den übrigen Teil von Gramps nicht, sodass du weiterarbeiten kannst, während die Liste geöffnet ist. Wenn du in der Zwischenzeit ein betroffenes Objekt bearbeitest, erkennt das Addon dies beim Klicken auf „Anwenden“, beendet den Vorgang ohne Änderungen und fordert dich auf, den Vergleich erneut durchzuführen.

#### Synchronisierungsmodus

Der Synchronisierungsmodus wird über der Liste der Änderungen ausgewählt. Wenn du ihn änderst, wird die Liste neu erstellt, da der Modus bestimmt, was aus jeder Differenz wird.

- **Bidirektionale Synchronisierung** (Standard) – Änderungen von beiden Seiten werden zusammengeführt. Objekte, die an beiden Stellen bearbeitet wurden, werden zusammengeführt.
- **Server auf diesen Computer zurücksetzen** – der Server wird an diesen Computer angepasst. Alles, was nur auf dem Server geändert wurde, wird verworfen.
- **Diesen Computer auf den Server zurücksetzen** – dieser Computer wird an den Server angepasst. Alles, was nur hier geändert wurde, wird verworfen.

Der in Versionen vor 1.5 verfügbare **Zusammenführungsmodus** wurde entfernt. Er unterschied sich von der bidirektionalen Synchronisierung nur dadurch, dass auf einer Seite gelöschte Objekte wiederhergestellt wurden, anstatt die Löschung zu übertragen. Wenn du dich darauf verlassen hast, verwende die bidirektionale Synchronisierung und stelle alles, was du behalten möchtest, aus einem Backup wieder her.

### Mediendateien

Mediendateien werden als Teil derselben Bestätigung behandelt, nicht als separater Schritt. Wenn Dateien übertragen werden müssen, bietet ein Kontrollkästchen unter der Liste an, sie zu verschieben:

```
[x] Auch 12 Mediendateien übertragen (4 herunterladen, 8 hochladen)
```

Deaktiviere es, um die Objektänderungen zu synchronisieren, ohne die Dateien zu verändern.

Dateien, die auf *beiden* Seiten fehlen, werden separat aufgelistet, da nichts mit ihnen getan werden kann:

```
2 Mediendateien fehlen auf beiden Seiten und können nicht übertragen werden.
```

Die Synchronisierung von Mediendateien hat zwei Einschränkungen:

- Wenn eine lokale Datei eine andere Prüfsumme als die in der Gramps-Datenbank gespeicherte hat (dies kann z. B. bei Word-Dateien geschehen, die nach dem Hinzufügen zu Gramps bearbeitet wurden), schlägt der Upload mit einer Fehlermeldung fehl.
- Das Werkzeug überprüft nicht die Integrität aller lokalen Dateien. Wenn eine Datei unter dem für das Medienobjekt gespeicherten Pfad existiert, sich aber von der Datei auf dem Server unterscheidet, erkennt das Werkzeug dies nicht. Verwende das Media-Verify-Addon, um Dateien mit falschen Prüfsummen zu finden.

### Wenn eine Synchronisierung fehlschlägt

Wenn eine Synchronisierung mittendrin fehlschlägt – beispielsweise aufgrund einer unterbrochenen Verbindung –, meldet das Addon, was bereits angewendet wurde, und bietet **Erneut versuchen** an. Dadurch wird der Vorgang bei dem fehlgeschlagenen Schritt fortgesetzt, statt von vorn zu beginnen. Die heruntergeladene Kopie des entfernten Stammbaums bleibt erhalten, sodass beim erneuten Versuch kein erneuter Download und Vergleich erforderlich ist.

Technische Details zum Fehler sind hinter einem Aufklapper *Details* verfügbar. Eine Schaltfläche ermöglicht es, sie für einen Fehlerbericht zu kopieren.

## Fehlerbehebung

**Unerwartete Änderungen.** Wenn das Addon eine alarmierend große Anzahl von Löschungen vorschlägt, überprüfe zuerst die obere Leiste: Sie nennt den Stammbaum auf dem Server, in den du gleich schreiben wirst. Die Synchronisierung eines Stammbaums mit einem Server, auf dem sich ein *anderer* Stammbaum befindet, führt genau zu diesem Verhalten.

Andernfalls können unerwartete Unterschiede durch Inkonsistenzen in einer der Datenbanken oder durch nicht synchronisierte Uhren auf deinem Computer und deinem Server entstehen. Überprüfe, ob beide Uhren richtig eingestellt sind (die Zeitzone spielt keine Rolle, da das Werkzeug Unix-Zeitstempel verwendet), und führe das Werkzeug zum Prüfen und Reparieren deiner lokalen Datenbank aus. Als letzte Möglichkeit exportierst du deine lokale Datenbank nach Gramps XML und importierst sie in eine neue, leere Datenbank. Dies ist ein verlustfreier Vorgang, stellt jedoch sicher, dass alle Daten konsistent gespeichert werden.

**Fehler bei Mediendateien.** Ein fehlgeschlagener Upload wird häufig durch eine Abweichung zwischen der Prüfsumme der Datei auf dem Datenträger und der Prüfsumme in der lokalen Gramps-Datenbank verursacht. Dies geschieht bei bearbeitbaren Dateien wie außerhalb von Gramps bearbeiteten Office-Dokumenten. Verwende das Gramps Media-Verify-Addon, um die Prüfsummen zu korrigieren.

**Berechtigungsfehler.** Überprüfe die Rolle deines Gramps-Web-Benutzerkontos: Nur Editoren, Besitzer und Administratoren können Änderungen auf die entfernte Datenbank anwenden.

### Hilfe anfordern

Wenn keiner der oben genannten Hinweise hilft, frage die Community, indem du einen Beitrag in der [Gramps-Web-Kategorie des Gramps-Forums](https://gramps.discourse.group/c/gramps-web/28) veröffentlichst. Bitte gib Folgendes an:

- die Version des Addons Gramps Web Sync, die unten im Synchronisierungsfenster neben der Web-API-Version des Servers angezeigt wird (und verwende bitte die zuletzt veröffentlichte Version)
- die Version von Gramps Desktop, die du verwendest
- die Versionsinformationen von Gramps Web, die du unter *Einstellungen ▸ Versionsinformationen* findest
- alle Details zu deiner Gramps-Web-Installation (selbst gehostet, Grampshub, …)
- die Ausgabe der Protokolle deines Gramps-Web-Servers, sofern du Zugriff darauf hast (bei Verwendung von Docker: `docker compose logs --tail 100 grampsweb` und `docker compose logs --tail 100 grampsweb-celery`)

Wenn du um ein Debug-Protokoll gebeten wirst, starte Gramps [über die Befehlszeile](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) mit aktivierter Debug-Protokollierung und reproduziere das Problem:

```bash
gramps --debug grampswebsync
```

## Hintergrund: Funktionsweise des Addons

Das Addon soll eine lokale Gramps-Datenbank mit einer entfernten Gramps-Web-Datenbank synchron halten und dabei Änderungen sowohl lokal als auch remote ermöglichen (kollaborative Bearbeitung).

Es ist **nicht geeignet**,

- mit einer Datenbank zu synchronisieren, die keine direkte Ableitung der lokalen Datenbank ist (ausgehend von einer Datenbankkopie oder einem Gramps-XML-Export/-Import),
- zwei Datenbanken mit einer großen Anzahl von Änderungen auf beiden Seiten zusammenzuführen, die beim Zusammenführen manuelle Aufmerksamkeit erfordern. Verwende dafür das hervorragende [Import-Merge-Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool).

Die Funktionsweise ist einfach:

- Das Addon vergleicht die lokale und die entfernte Datenbank.
- Wenn es Unterschiede gibt, überprüft es den Zeitstempel des letzten identischen Objekts. Nennen wir ihn **t**.
- Wenn ein Objekt, das später als **t** geändert wurde, in einer Datenbank vorhanden ist, in der anderen jedoch nicht, wird es mit beiden synchronisiert (Annahme: neues Objekt).
- Wenn ein Objekt, das zuletzt vor **t** geändert wurde, in einer Datenbank fehlt, wird es in beiden gelöscht (Annahme: gelöschtes Objekt).
- Wenn ein Objekt unterschiedlich ist, aber nur in einer Datenbank nach **t** geändert wurde, wird es mit der anderen Datenbank synchronisiert (Annahme: geändertes Objekt).
- Wenn ein Objekt unterschiedlich ist, aber in beiden Datenbanken nach **t** geändert wurde, werden die Objekte zusammengeführt (Annahme: widersprüchliche Änderung).

Der Zeitpunkt der letzten erfolgreichen Synchronisierung wird ebenfalls separat für jeden Server gespeichert und als **t** verwendet, wenn er aktueller ist als das neueste identische Objekt.

Dieser Algorithmus ist einfach und robust, da keine Synchronisierungshistorie nachverfolgt werden muss. Am besten funktioniert er jedoch, wenn du *häufig synchronisierst*.
