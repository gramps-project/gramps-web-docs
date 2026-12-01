---
title: 'November 2026: ein frisches Aussehen, ein KI-Assistent, der deinen Stammbaum bearbeitet, und mehr'
date: 2026-11-18
author: David Straub
description: Ein überarbeitetes Erscheinungsbild, ein KI-Assistent, der deinen Stammbaum bearbeiten kann, einfachere Bearbeitung und ein Server, der ein Drittel des Speichers benötigt.
---

Der November brachte eine der größten Aktualisierungen in der Geschichte von Gramps Web.
Die App hat ein **überarbeitetes Erscheinungsbild** mit einem neuen Menü und Suchfeld, der **KI-Assistent kann Änderungen an deinem Stammbaum vorschlagen**, und viele alltägliche Aufgaben – Ereignisse bearbeiten, Etiketten hinzufügen, filtern, neu anordnen – wurden einfacher.
Hinter den Kulissen ist das Docker-Image des Servers **weniger als halb so groß wie zuvor**, und ein unbeschäftigter Server benötigt etwa ein Drittel des Arbeitsspeichers.

Dieser Beitrag behandelt vier Funktionsveröffentlichungen von Gramps Web, 26.11.0 bis 26.11.3, sowie Gramps Web API 3.25 und 3.26.

## Ein überarbeitetes Erscheinungsbild

![Personenseite mit dem erweiterten Hauptmenü, das den Stammbaumnamen anzeigt, und der Suche in der App-Leiste mit Ergebnissen für „Windsor“ während der Eingabe](/blog/gramps-web-november-2026/app-bar.png)

Das Hauptmenü und die App-Leiste am oberen Rand wurden neu aufgebaut, und dabei wurde auch der Stil der gesamten App überarbeitet.

- Das **Menü** kann zu einer Leiste mit Symbolen eingeklappt werden und zeigt oben den Namen des Stammbaums an.
- Die **App-Leiste** zeigt den Titel der aktuellen Seite an.
- Das **Suchfeld** in der App-Leiste zeigt während der Eingabe Ergebnisse an und kann auf bestimmte Objekttypen beschränkt werden. Drücke `s`, um direkt dorthin zu springen.
- Die **Glocke** öffnet ein Menü mit laufenden Aufgaben und den neuesten Benachrichtigungen – einschließlich einer Benachrichtigung, wenn **andere Benutzer den Stammbaum ändern**.
- Das Dashboard hat eine Kopfzeile mit dem Namen des Stammbaums und einem Begrüßungsbild.

Wenn du Rückmeldungen zum neuen Erscheinungsbild hast, teile sie bitte in [diesem Forenbeitrag](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177).

## Der KI-Assistent kann deinen Stammbaum bearbeiten

![Karte mit Änderungsvorschlägen des Assistenten, die neue Datensätze mit hervorgehobenen Feldern und einer Schaltfläche „Anwenden“ auflistet](/blog/gramps-web-november-2026/ai-proposal.png)

Bisher konnte der [KI-Assistent](../../../../../user-guide/chat/) nur Fragen beantworten.
Jetzt kann er auch Änderungen vorschlagen.
Angenommen, du stößt in einer Quelle auf eine Person: Füge einen **Screenshot** davon in den Chat ein und bitte den Assistenten, die Person und einen Beleg hinzuzufügen.
Der Assistent liest das Bild, prüft, was sich bereits in deinem Stammbaum befindet, und zeigt die vorgeschlagenen Änderungen als Karte unter seiner Antwort an. Dabei wird jeder Datensatz aufgelistet, den er hinzufügen, bearbeiten oder löschen würde.
Nichts wird gespeichert, bevor du auf **Anwenden** klickst, und die Änderungen können wie jede andere Bearbeitung rückgängig gemacht werden.

Der Assistent ist auch bei Fragen besser geworden, die eine Filterung erfordern, zum Beispiel: „Welche Paare hatten fünf oder mehr Kinder?“

Sowohl Vorschläge als auch Bilder müssen vom Serveradministrator aktiviert werden; siehe unten [Hinweise für Administratoren](#notes-for-administrators).

## Schnellere, kleinere und bessere Suche

Der Serverteil von Gramps Web wurde erheblich verschlankt:

- Das Docker-Image ist etwa **750 MB** statt 1,95 GB groß.
- Ein unbeschäftigter Server mit den Standardeinstellungen verwendet etwa **0,6 GB Arbeitsspeicher** statt 1,8 GB.
- **Listen** von Personen und Ereignissen sind bei großen Stammbäumen etwa 4- bis 7-mal schneller, und das Filtern dauert Sekunden statt Minuten.
- Die **Suche** wurde von Grund auf neu aufgebaut. Sie ist schneller und genauer – „Geburt“ stimmt nicht mehr mit jeder Person überein – und findet Standardtypen anhand ihres Namens in deiner Sprache, sodass „Taufe“ Taufen auf Deutsch findet.

Dies wurde durch das Entfernen der semantischen Suche ermöglicht, einer Funktion, die die erste Version des KI-Assistenten unterstützte, aber viele Serverressourcen benötigte.
Der Assistent benötigt sie nicht mehr.

## Einfachere Bearbeitung

- **Ziehen und Ablegen**, um Zeilen und Galerie-Medien im Bearbeitungsmodus neu anzuordnen, auf Touchscreens durch langes Drücken.
- Ein überarbeiteter **Datumseditor** erklärt jeden Datumstyp und erkennt ungültige Tage und Monate.
- Klicke auf den **Titel** einer Aufgabe, Quelle, Ablage oder eines Medienobjekts, um ihn direkt in der Überschrift zu bearbeiten.
- Wenn du ein **Ereignis** von einer Personen- oder Familienseite aus bearbeitest, wird jetzt das Ereignis selbst bearbeitet – mit Typ, Datum, Beschreibung und Ort. Du wirst um eine Bestätigung gebeten, wenn andere Personen an diesem Ereignis beteiligt sind.
- Auf der Seite eines Ereignisses können **Teilnehmer** hinzugefügt, entfernt und mit einer anderen Rolle versehen werden. Ihre Verknüpfung mit dem Ereignis kann eigene Belege, Notizen und Attribute haben.

## Arbeiten mit vielen Objekten

- In den Listenansichten ausgewählte Objekte können auf einmal mit **Etiketten versehen** und **privat oder öffentlich gemacht** werden, und **Alle auswählen** wählt alles aus, was den aktuellen Filtern entspricht.
- [Etiketten](../../../../../user-guide/tags/) werden in allen Tabellen und Suchergebnissen angezeigt.
- Die Listen haben **mehr Filter**, zum Beispiel Personen nach Name oder Quellen nach Autor, und erweiterte Filter können auf deinem Gerät gespeichert werden.
- Die [Aufgabenliste](../../../../../user-guide/tasks/) kann gefiltert und sortiert werden, und jede Zeile hat ein Statusmenü.
- Links können in einem neuen Tab geöffnet werden.

## Datenschutz

Ereignisse, Namen, Attribute, Adressen und andere Teile eines Datensatzes zeigen jetzt ein **Schloss**, wenn sie [privat](../../../../../user-guide/privacy/) sind, und ihre Bearbeitungsdialoge haben einen Datenschutzschalter.
Ein ausgefülltes Schloss bedeutet, dass das Objekt selbst privat ist; ein Umrissschloss bedeutet, dass nur die Verknüpfung zu ihm privat ist.
DNA-Übereinstimmungen und Y-DNA-Daten können ebenfalls privat gemacht werden.

## DNA

- [DNA-Übereinstimmungen](../../../../../user-guide/dna-matches/) zeigen eine **geschätzte Verwandtschaft** auf Grundlage der gemeinsamen Segmente an, mit einer Warnung, wenn sie nicht zur im Stammbaum erfassten Verwandtschaft passt.
- Der [Chromosomenbrowser](../../../../../user-guide/chromosome-browser/) kann Übereinstimmungen nach gemeinsamen Vorfahren einfärben, blendet sich überschneidende Segmente nicht mehr aus und kann als SVG heruntergeladen werden.
- Die [Y-DNA](../../../../../user-guide/y-dna/)-Linie enthält die dokumentierte väterliche Linie aus deinem Stammbaum, und jede Klade enthält einen Link zum YFull-Stammbaum.

## Importieren und Exportieren

[Importieren](../../../../../administration/import/) hat eine eigene Seite, und ein leerer Stammbaum zeigt einen Block **Erste Schritte**, der dorthin führt.
Importe zeigen ihren Fortschritt an, warnen dich, wenn der Stammbaum bereits Personen enthält, und melden, was nicht importiert werden konnte – der Bericht kann kopiert oder heruntergeladen werden, um ihn im Forum zu teilen.
GEDCOM-7-Importe sind vollständiger und enthalten jetzt Zeugen, Adoptiv- und Pflegebeziehungen, Wohnsitze und Berufe.
Mediendateien aus anderen Programmen werden nach Dateinamen abgeglichen, sodass ein Pfad wie `C:\Users\…\grandpa.jpg` `grandpa.jpg` im ZIP-Archiv findet.

[Exporte](../../../../../administration/export/) bieten eine Schaltfläche **Herunterladen**, sobald die Datei bereit ist.

## Hilfe in der App

Bildschirme, für die Kenntnisse erforderlich sind, die die Benutzeroberfläche nicht vermitteln kann, haben jetzt neben ihrer Überschrift eine **Hilfeschaltfläche**, die die passende Seite dieser Dokumentation in deiner Sprache öffnet.
Die Dokumentation enthält neue Seiten für den [Suchindex](../../../../../administration/search-index/), [Prüfen und Reparieren](../../../../../administration/check-repair/) sowie [Sicherungen](../../../../../administration/backups/).

## Weitere Verbesserungen

- Die Medienansicht öffnet Medien in der **Lightbox**, Videos erhalten Vorschaubilder, und Audio und Video werden in der Lightbox, in Blogbeiträgen und in Notizen abgespielt.
- Die **historische Karte** folgt dem Jahresschieberegler in Echtzeit, ihre Deckkraft kann geändert werden, und sie kann genauer ausgerichtet werden.
- Die **Zeitleiste** und die **Karte** enthalten Familienereignisse wie Eheschließungen.
- Das **Verwandtschaftsdiagramm** öffnet eine Familienvorschau, und sein Verwandtschaftsgrad ist nicht mehr auf 6 begrenzt.
- Ereignisse zeigen den **historischen Namen** ihres Ortes zum Zeitpunkt des Ereignisses an.
- Das **Fächerdiagramm** färbt nach dem Nachnamen des Geburtsnamens und läuft bei vielen Generationen nicht mehr wegen Speichermangels aus.
- Durch das Ändern deines Passworts **bleibst du angemeldet** und wirst überall sonst abgemeldet.
- Eine erneute Anmeldung bietet die mit deinem Konto verknüpften Anmeldemethoden an.

## Hinweise für Administratoren

**Bei der standardmäßigen Docker-Einrichtung ist keine Aktion erforderlich.**
Der Suchindex jedes Stammbaums wird beim ersten Öffnen im Hintergrund neu erstellt, daher können die Suchergebnisse nach der Aktualisierung kurze Zeit unvollständig sein.

Du musst nur in diesen Fällen handeln:

- **PostgreSQL älter als 12:** Aktualisiere PostgreSQL, da der neue Suchindex PostgreSQL 12 oder neuer benötigt.
- **Cohere-, Hugging-Face- oder xAI-Modelle für den KI-Assistenten:** Wechsle zu einem anderen Anbieter. Hugging-Face-Modelle können weiterhin über seinen OpenAI-kompatiblen Endpunkt verwendet werden.
- **Benutzerdefinierter Einstiegspunkt:** Führe `python3 -m gramps_webapi --config <config> user migrate` aus.
- **Installation mit pip:** `gramps-gedcom7` 0.6.0 oder neuer ist erforderlich.

Neue Optionen für den [KI-Assistenten](../../../../../install_setup/chat/):

- `LLM_ALLOW_WRITE_PROPOSALS` ermöglicht dem Assistenten, Benutzern mit Bearbeitungsrechten Änderungen vorzuschlagen. Für diese Anfragen werden etwa 3.300 zusätzliche Tokens benötigt.
- `LLM_VISION` sollte gesetzt werden, wenn dein Modell Bilder akzeptiert. Jedes Bild zählt als eine Einheit der KI-Nutzung.

Die Optionen `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` und `VECTOR_EMBEDDING_API_KEY` werden ignoriert und können entfernt werden.
Bei SQLite kannst du `search_index.db` vor der Aktualisierung löschen, um Speicherplatz freizugeben, da die Datei ohnehin neu erstellt wird.

Die Karte benötigt jetzt einen Browser mit WebGL2-Unterstützung.

Die Release-Images von Gramps Web 26.11.3 enthalten Gramps Web API 3.26, die mehrere der neuen Funktionen voraussetzen. Wenn du App und API getrennt ausführst, aktualisiere beide.

## Danke

Diese Veröffentlichungen enthalten deutlich mehr als 100 Pull Requests.
Ein großes Dankeschön an alle, die Code beigetragen haben, insbesondere an diejenigen, die dies zum ersten Mal getan haben:
[@dsblank](https://github.com/dsblank),
[@elig-45](https://github.com/elig-45),
[@giang17](https://github.com/giang17),
[@GrameJunior](https://github.com/GrameJunior) (erster Beitrag),
[@igordutra](https://github.com/igordutra) (erster Beitrag),
[@jayhemnani9910](https://github.com/jayhemnani9910) (erster Beitrag),
[@jerive](https://github.com/jerive),
[@jon99nelson-svg](https://github.com/jon99nelson-svg) (erster Beitrag),
[@lukasganster](https://github.com/lukasganster),
[@Nazivon](https://github.com/Nazivon) (erster Beitrag),
[@pcc0x](https://github.com/pcc0x) (erster Beitrag),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) und
[@thobgg](https://github.com/thobgg) (erster Beitrag),
sowie an alle Übersetzer auf [Weblate](https://hosted.weblate.org/projects/gramps-project/), die Gramps Web in so vielen Sprachen verfügbar halten.

## Alle Änderungen

Die vollständige Liste der Änderungen mit Links zu jedem Pull Request befindet sich in den Release-Hinweisen auf GitHub:

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0), [26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1), [26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2), [26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- Gramps Web API [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0), [3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)
