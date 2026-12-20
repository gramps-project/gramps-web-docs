---
title: Funktionen
description: 'Übersicht über die Funktionen von Gramps Web: interaktive Familienstammbaumdiagramme, Karten, Zeitleiste, KI-Assistent, DNA-Werkzeuge, Zusammenarbeit, Berichte und Datenexport.'
---

Gramps Web ist eine Web-App für gemeinschaftliche Genealogie. Sie basiert auf [Gramps](https://gramps-project.org/), dem quelloffenen Genealogieprogramm, und arbeitet mit denselben Daten. Du kannst sie auf deinem eigenen Server ausführen oder einen Hosting-Anbieter nutzen.

<a class="gw-button gw-button--primary" href="#demo">Demo ausprobieren</a> <a class="gw-button" href="../install_setup/setup/">Erste Schritte</a>

## Erkunde deinen Familienstammbaum
<img src="/features/screenshots/fan.png" alt="Fächerdiagramm mit sieben Generationen von Vorfahren" width="400" class="align-right" />

### Interaktive Familienstammbaumdiagramme

Navigiere durch deinen Familienstammbaum als Vorfahrenbaum, Nachkommenbaum, Sanduhrdiagramm, Verwandtschaftsdiagramm, Fächerdiagramm oder Lebensspannen auf einer gemeinsamen Zeitachse – mit hochwertigen interaktiven Grafiken und einer konfigurierbaren Anzahl von Generationen.

Bewege den Mauszeiger über eine beliebige Person, um eine Vorschaukarte mit den wichtigsten Fakten zu sehen, und springe direkt vom Diagramm zur vollständigen Detailseite.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Zeitleiste von Familienereignissen zwischen den 1940er- und 1970er-Jahren" width="400" class="align-left" />

### Chronologische Zeitleiste

Sieh dir jedes Ereignis in deinem Familienstammbaum auf einer horizontalen, zoombaren Zeitleiste an. Scrolle und zoome durch die Jahrhunderte und filtere anschließend auf eine einzelne Person – oder auf alle ihre Vorfahren oder Nachkommen – oder auf alles, was an einem Ort geschehen ist.

Siehe [Zeitleiste](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Karte von London mit ausgewähltem Ort, die dessen Foto und Ereignisse zeigt" width="400" class="align-right" />

### Interaktive Karte

Zeige alle Orte in deinem Stammbaum auf einer interaktiven, durchsuchbaren Karte an. Suche beim Erstellen eines Ortes direkt auf OpenStreetMap nach neuen Orten, stelle die Personen in deiner Datenbank geografisch dar, verfolge das Leben einer einzelnen Person, indem du ihre Ereignisse auf der Karte mit Linien verbindest, oder sieh dir auf einer Heatmap an, wo sich die Ereignisse deiner Familie konzentrieren.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="London auf der OpenHistoricalMap-Ebene mit dem auf 1707 eingestellten Zeitschieberegler" width="400" class="align-left" />

### Historische Karten

Verwandle eine historische Karte, die als Medienobjekt in Gramps gespeichert ist, in eine benutzerdefinierte Kartenebene.

Du kannst auch zu den historischen Vektorkarten des Projekts [OpenHistoricalMap](https://www.openhistoricalmap.org/) wechseln. Verwende den Zeitschieberegler, um durch die Entwicklung der Orte in deiner Familiengeschichte zu scrollen und die Orte anzuzeigen, an denen Vorfahren lebten oder Ereignisse stattfanden.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Suchergebnisse für "Albert" über Personen, Ereignisse und Medien hinweg" width="400" class="align-right" />

### Alles finden

Die Volltextsuche deckt alle Gramps-Objekttypen ab, einschließlich des Inhalts von Textnotizen, und unterstützt Platzhalter sowie logische Operatoren.

Für präzise Abfragen bieten die Ansichten der Objektlisten einen erweiterten Filtermodus auf Grundlage der [Gramps Object Query Language](../user-guide/goql/) sowie Schnellfilter nach Text, Etikett und Datenschutz.

Auf der Seite jeder Person öffnet die [externe Suche](../user-guide/external-search/) eine vorausgefüllte Suche auf FamilySearch, Ancestry, CompGen und anderen Websites – und du kannst eigene hinzufügen.

<div style="clear:both;"></div>

## Erstellen und recherchieren
<img src="/features/screenshots/tree-edit.png" alt="Vorfahrenbaum im Bearbeitungsmodus mit dem Dialog zum Hinzufügen eines Familienmitglieds" width="400" class="align-left" />

### Erstelle deinen Stammbaum direkt im Diagramm

Wechsle die Stammbaumansicht in den Bearbeitungsmodus und erweitere deinen Familienstammbaum, ohne das Diagramm zu verlassen. Jede Personenkarte erhält eine **+**-Schaltfläche, um einen Vater, eine Mutter, ein Kind oder einen Ehepartner hinzuzufügen – entweder durch Verknüpfen einer bereits in deiner Datenbank vorhandenen Person oder durch sofortiges Erstellen einer völlig neuen Person. Jede Änderung wird sofort gespeichert.

Siehe [Familienstammbaum bearbeiten](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="Der KI-Assistent liest eine Geburtsurkunde und schlägt neue Datensätze vor" width="400" class="align-right" />

### Integrierter KI-Assistent

Stelle Fragen zu deinem Familienstammbaum in deiner eigenen Sprache und erhalte Antworten auf Grundlage deiner Daten.

Der Assistent sucht nicht nur: Er fragt deine Datenbank direkt mit einer Reihe von Werkzeugen ab, filtert Personen, Ereignisse, Familien und Orte und berechnet Beziehungen zwischen Personen. Du kannst verfolgen, welche Werkzeuge er verwendet, während er eine Antwort erstellt, und längere Fragen werden als Hintergrundaufgaben ausgeführt, sodass du weg navigieren und später zurückkehren kannst.

Der Assistent ist optional und muss vom [Serveradministrator eingerichtet](../install_setup/chat/) werden, einschließlich eines KI-Modellanbieters.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Chromosomenbrowser mit den gemeinsamen DNA-Segmenten von elf Übereinstimmungen" width="400" class="align-left" />

### DNA-Übereinstimmungen, Chromosomenbrowser & Y-DNA

Lade DNA-Übereinstimmungsdaten von deinem DNA-Testanbieter hoch, speichere sie zusammen mit deinem Familienstammbaum und sieh dir deine Übereinstimmungen in einem interaktiven Chromosomenbrowser an.

Rohdaten zu SNPs des Y-Chromosoms können verwendet werden, um die wahrscheinlichste [Y-DNA-Haplogruppe](../user-guide/y-dna/) einer Person zu bestimmen und ihre patrilinearen Vorfahren im menschlichen Y-Chromosomenbaum mit Zeitschätzungen anzuzeigen. Die Analyse läuft vollständig auf deinem eigenen Server – es werden keine Daten an Dritte gesendet.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Gemälde mit zwei etikettierten Personen und den umrandeten erkannten Gesichtern der anderen Personen" width="400" class="align-right" />

### Personen in Fotos mit automatischer Gesichtserkennung etikettieren

Identifiziere gemeinsam mit deinen Verwandten Vorfahren auf alten Familienfotos. Gesichter werden automatisch erkannt, sodass das Etikettieren einer Person zwei Klicks erfordert.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Liste von Rechercheaufgaben mit Status, Priorität und Etiketten" width="400" class="align-left" />

### Integrierte Aufgabenverwaltungs-App

Gramps Web verfügt über eine integrierte Aufgabenverwaltungs-App, mit der du deine genealogische Recherche organisieren und planen kannst. Sieh dir deine Aufgaben als Liste oder als Board an, gib jeder Aufgabe einen Status, eine Priorität und Etiketten, dokumentiere deinen Fortschritt in einer Rich-Text-Beschreibung und füge die dabei gesammelten Medien hinzu.

Die Aufgaben werden als Quellen in der Gramps-Datenbank gespeichert. Dadurch sind sie Teil deiner genealogischen Daten und können auch in Gramps Desktop aufgerufen und bearbeitet werden.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Blogbeitrag über die Identifizierung der Personen auf einem Familienfoto" width="400" class="align-right" />

### Genealogie-Blog inklusive

Fasse deine Recherche in Form von Bloggeschichten mit Bildern zusammen und teile sie mit deinen Verwandten. Ein spezieller Editor macht das Schreiben eines neuen Beitrags einfach. Alle Daten werden in der Gramps-Datenbank gespeichert.

<div style="clear:both;"></div>

## Zusammenarbeiten
<img src="/features/screenshots/list.png" alt="Liste der Personen im Familienstammbaum" width="400" class="align-left" />

### Datenschutzstufen & Benutzerzugriff

Du kannst [Datensätze als privat markieren](../user-guide/privacy/) – bis hin zu einem einzelnen Namen, einer Ereignisverknüpfung oder einer DNA-Übereinstimmung – und festlegen, welche Benutzer private Datensätze anzeigen dürfen. Private Datensätze werden für maximale Sicherheit auf Datenbankebene herausgefiltert. Außerdem kannst du steuern, was Benutzer hinzufügen und bearbeiten dürfen.

Benutzer können sich mit einem Passwort oder über einen externen Identitätsanbieter mittels [OpenID Connect](../install_setup/oidc/) anmelden – standardmäßig mit Google und Microsoft sowie mit benutzerdefinierten Anbietern wie Keycloak, Authentik und Authelia.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Eine Revision mit den in einem Personendatensatz geänderten Feldern" width="400" class="align-right" />

### Vollständiger Revisionsverlauf – mit Rückgängig-Funktion

Jede Bearbeitung deines Familienstammbaums wird aufgezeichnet. Durchsuche den vollständigen Verlauf, gruppiert nach Transaktion, gehe bei einzelnen Änderungen ins Detail, um genau zu sehen, welche Felder hinzugefügt, entfernt oder geändert wurden, und mache eine Transaktion rückgängig, falls sie sich als Fehler herausstellt. Die Seite jedes Objekts verfügt außerdem über einen eigenen Revisionstab, der zeigt, wer es wann geändert hat.

Siehe [Revisionsverlauf](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Das Menü „Werkzeuge“ von Gramps Desktop mit dem Eintrag „Gramps Web Sync“" width="300" class="align-left" />

### Vollständige Integration mit Gramps Desktop

Gramps Web verwendet dasselbe Datenmodell und dieselbe Datenbank wie [Gramps Desktop](https://gramps-project.org/). Du kannst alle dieselben [Datensatztypen](https://gramps-project.org/wiki/index.php/Gramps_Data_Model) durchsuchen und bearbeiten: Personen, Familien, Ereignisse, Orte, Archive, Quellen, Zitate, Medienobjekte und Notizen.

Mit dem [Gramps-Web-Sync-Add-on](../administration/sync/) für Gramps Desktop kannst du deine Daten in beide Richtungen synchronisieren, sodass du weiterhin parallel in Gramps Desktop und Gramps Web arbeiten kannst.

<div style="clear:both;"></div>

## Berichte und Datenexport
<img src="/features/screenshots/report.png" alt="Als PDF erstellter Vorfahrenbericht" width="400" class="align-right" />

### Druckbare Berichte erstellen

Gramps Web basiert auf demselben Kern wie Gramps Desktop. Daher kannst du fast alle von der Desktop-App unterstützten [Berichte](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports) direkt im Browser erstellen, darunter Verwandtschaftsdiagramme oder Buchberichte als PDF.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Exportseite mit der Liste der verfügbaren Dateiformate" width="300" class="align-left" />

### Keine Abhängigkeit – Datenimport und -export

Importiere Daten in verschiedenen Formaten, einschließlich Gramps XML und GEDCOM, und lade jederzeit alle deine Daten herunter – Familienstammdaten, Mediendateien und Benutzerkonten – für Sicherungen oder um auf einen anderen Server umzuziehen.

Importe können als Testlauf in der Vorschau angezeigt werden, bevor etwas geschrieben wird, und eine vollständige Sicherung kann wieder in den Stammbaum eingespielt werden.

<div style="clear:both;"></div>

## Überall nutzen
<img src="/features/screenshots/mobile.png" alt="Dieselbe Personenseite auf einem Desktop und einem Smartphone" width="400" class="align-right" />

### Funktioniert auf jedem Gerät

Nutze Gramps Web auf jedem Gerät mit einem Webbrowser: Lade Fotos hoch, erstelle oder bearbeite Datensätze oder zeige deinen Verwandten beim nächsten Familientreffen deinen Familienstammbaum.

Gramps Web ist eine progressive Web-App: Installiere sie auf deinem Startbildschirm oder Desktop, und sie verhält sich wie eine native App. Auf dem Desktop bringen dich [Tastaturkürzel](../user-guide/shortcuts/) mit wenigen Tastendrücken überall hin – drücke `?`, um alle anzuzeigen.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Menü zur Sprachauswahl" width="300" class="align-left" />

### Vollständig internationalisiert

Verwende die Benutzeroberfläche in einer von mehr als 50 Sprachen, die von der Gramps-Community übersetzt wurden.

<div style="clear:both;"></div>

## Und mehr

- **Benachrichtigungen und Hintergrundaufgaben** – Importe, Exporte, Berichte und Indexneuerstellungen werden im Hintergrund ausgeführt, wobei Fortschritte und Fehler an einem Ort gesammelt werden
- **Etiketten, Lesezeichen und Verlauf** – Organisiere Objekte mit farbcodierten Etiketten und kehre zu dem zurück, woran du gearbeitet hast
- **Massenbearbeitung** – Wähle in den Listenansichten mehrere Objekte aus, um sie gleichzeitig zu löschen oder doppelte Objekte zusammenzuführen
- **Anpassbare Listenansichten** – Wähle aus, welche Spalten angezeigt werden, und filtere nach Text, Etikett oder Datenschutz
- **Texterkennung (OCR)** – Extrahiere Text aus gescannten Dokumenten in deiner Mediengalerie
- **Datenüberprüfung** – Prüfe deinen Stammbaum auf unplausible Daten und andere Datenprobleme
- **Kalender** – Gib Daten im gregorianischen, julianischen, hebräischen, republikanischen französischen, persischen, islamischen oder schwedischen Kalender ein
- **Mach es zu deinem** – Gib deiner Website einen eigenen Namen, eigene Designfarben sowie eigenen Text und ein eigenes Bild auf der Startseite

## Demo

Verwende für die Anmeldung bei der Demo eines der folgenden Benutzername-/Passwortpaare. Jedes Paar steht für eine der Benutzerrollen in Gramps Web.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

Die Demo wird alle zwei Stunden zurückgesetzt, daher sind alle von dir vorgenommenen Änderungen vorübergehend.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Zur Demo-Anmeldung</a>

### Danke

Die Demo wird freundlicherweise von DigitalOcean unterstützt.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOcean-Empfehlungsabzeichen" /></a>
