---
title: Funktionen
description: 'Übersicht über die Funktionen von Gramps Web: interaktive Stammbäume, Karten, Zeitleiste, KI-Assistent, DNA-Werkzeuge, Zusammenarbeit, Berichte und Datenexport.'
---

Gramps Web ist eine Webanwendung für gemeinschaftliche Genealogie. Sie basiert auf [Gramps](https://gramps-project.org/), dem quelloffenen Genealogieprogramm, und verwendet dieselben Daten. Du kannst sie auf deinem eigenen Server ausführen oder einen Hosting-Anbieter nutzen.

<a class="gw-button gw-button--primary" href="#demo">Demo ausprobieren</a> <a class="gw-button" href="../install_setup/setup/">Erste Schritte</a>

## Erkunde deinen Stammbaum
<img src="/features/screenshots/fan.png" alt="Fächerdiagramm mit sieben Generationen von Vorfahren" width="400" class="align-right" />

### Interaktive Stammbaumdiagramme

Navigiere durch deinen Stammbaum als Vorfahrenbaum, Nachfahrenbaum, Sanduhrdiagramm, Verwandtschaftsdiagramm oder Fächerdiagramm – mit hochwertigen interaktiven Grafiken und einer konfigurierbaren Anzahl von Generationen.

Bewege den Mauszeiger über eine beliebige Person, um eine Vorschaukarte mit den wichtigsten Fakten zu sehen, und springe direkt vom Diagramm zur vollständigen Detailseite.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Zeitleiste der Familienereignisse zwischen den 1940er- und 1970er-Jahren" width="400" class="align-left" />

### Chronologische Zeitleiste

Sieh jedes Ereignis in deinem Stammbaum auf einer horizontalen, zoombaren Zeitleiste. Scrolle und zoome durch die Jahrhunderte und filtere anschließend auf eine einzelne Person – oder auf all ihre Vorfahren oder Nachfahren – oder auf alles, was an einem Ort geschehen ist.

Siehe [Zeitleiste](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Karte von London mit ausgewähltem Ort, seinem Foto und seinen Ereignissen" width="400" class="align-right" />

### Interaktive Karte

Zeige alle Orte in deinem Stammbaum auf einer interaktiven, durchsuchbaren Karte an. Suche beim Erstellen eines Ortes direkt in OpenStreetMap nach neuen Orten, trage die Personen in deiner Datenbank geografisch ein und verfolge das Leben einer einzelnen Person, indem du ihre Ereignisse auf der Karte mit Linien verbindest.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="London auf der OpenHistoricalMap-Ebene mit dem auf 1707 eingestellten Zeitschieberegler" width="400" class="align-left" />

### Historische Karten

Verwandle eine historische Karte, die als Medienobjekt in Gramps gespeichert ist, in eine eigene Kartenebene.

Du kannst auch zu den historischen Vektorkarten des Projekts [OpenHistoricalMap](https://www.openhistoricalmap.org/) wechseln. Verwende den Zeitschieberegler, um durch die Entwicklung der Orte in deiner Familiengeschichte zu blättern und die Orte anzuzeigen, an denen Vorfahren lebten oder Ereignisse stattfanden.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Suchergebnisse für "Albert" in Personen, Ereignissen und Medien" width="400" class="align-right" />

### Finde alles

Die Volltextsuche umfasst alle Gramps-Objekttypen, einschließlich des Inhalts von Textnotizen, und unterstützt Platzhalter sowie logische Operatoren.

Für präzise Abfragen bieten die Ansichten der Objektlisten einen erweiterten Filtermodus auf Grundlage der [Gramps Object Query Language](../user-guide/goql/) sowie Schnellfilter nach Text, Etikett und Datenschutz.

Auf der Seite jeder Person öffnet [Externe Suche](../user-guide/external-search/) eine vorausgefüllte Suche auf FamilySearch, Ancestry, CompGen und anderen Websites – und du kannst eigene hinzufügen.

<div style="clear:both;"></div>

## Erstelle und erforsche
<img src="/features/screenshots/tree-edit.png" alt="Vorfahrenbaum im Bearbeitungsmodus mit dem Dialog zum Hinzufügen eines Familienmitglieds" width="400" class="align-left" />

### Erstelle deinen Stammbaum direkt im Diagramm

Schalte die Stammbaumansicht in den Bearbeitungsmodus und erweitere deinen Stammbaum, ohne das Diagramm zu verlassen. Jede Personenkarte erhält eine **+**-Schaltfläche, um einen Vater, eine Mutter, ein Kind oder einen Ehepartner hinzuzufügen – entweder durch Verknüpfen einer bereits in deiner Datenbank vorhandenen Person oder durch sofortiges Erstellen einer völlig neuen Person. Jede Änderung wird sofort gespeichert.

Siehe [Stammbaum bearbeiten](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="Der KI-Assistent liest eine Geburtsurkunde und schlägt neue Datensätze vor" width="400" class="align-right" />

### Integrierter KI-Assistent

Stelle Fragen zu deinem Stammbaum in deiner eigenen Sprache und erhalte Antworten auf Grundlage deiner Daten.

Der Assistent sucht nicht nur: Er fragt deine Datenbank direkt mithilfe einer Reihe von Werkzeugen ab, filtert Personen, Ereignisse, Familien und Orte und berechnet die Verwandtschaft zwischen Personen. Du kannst beobachten, welche Werkzeuge er beim Erstellen einer Antwort verwendet. Längere Fragen werden als Hintergrundaufgaben ausgeführt, sodass du weg navigieren und später zurückkehren kannst.

Der Assistent ist optional und muss vom [Serveradministrator eingerichtet werden](../install_setup/chat/), zusammen mit einem Anbieter für KI-Modelle.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Chromosomenbrowser mit den gemeinsamen DNA-Segmenten von elf Übereinstimmungen" width="400" class="align-left" />

### DNA-Übereinstimmungen, Chromosomenbrowser und Y-DNA

Lade DNA-Übereinstimmungsdaten von deinem DNA-Testanbieter hoch, speichere sie zusammen mit deinem Stammbaum und zeige deine Übereinstimmungen in einem interaktiven Chromosomenbrowser an.

Rohdaten zu SNPs des Y-Chromosoms können verwendet werden, um die wahrscheinlichste [Y-DNA-Haplogruppe](../user-guide/y-dna/) einer Person zu bestimmen und ihre patrilinearen Vorfahren im menschlichen Y-Chromosomenbaum mit Zeitschätzungen anzuzeigen. Die Analyse läuft vollständig auf deinem eigenen Server – es werden keine Daten an Dritte gesendet.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Gemälde mit zwei etikettierten Personen und den umrandeten erkannten Gesichtern der anderen Personen" width="400" class="align-right" />

### Personen in Fotos mit automatischer Gesichtserkennung etikettieren

Identifiziere gemeinsam mit deinen Verwandten Vorfahren auf alten Familienfotos. Gesichter werden automatisch erkannt, sodass das Etikettieren einer Person zwei Klicks erfordert.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Liste von Rechercheaufgaben mit Status, Priorität und Etiketten" width="400" class="align-left" />

### Integrierte Aufgabenverwaltung

Gramps Web enthält eine integrierte Aufgabenverwaltung, mit der du deine genealogische Recherche organisieren und planen kannst. Weise jeder Aufgabe einen Status, eine Priorität und Etiketten zu, dokumentiere deinen Fortschritt in einer Rich-Text-Beschreibung und füge die dabei gesammelten Medien hinzu.

Die Aufgaben werden als Quellen in der Gramps-Datenbank gespeichert. Dadurch sind sie Teil deiner genealogischen Daten und können auch in Gramps Desktop aufgerufen und bearbeitet werden.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Blogbeitrag über die Identifizierung der Personen auf einem Familienfoto" width="400" class="align-right" />

### Genealogie-Blog inklusive

Fasse deine Recherche in Form von Bloggeschichten mit Bildern zusammen und teile sie mit deinen Verwandten. Ein eigener Editor macht das Schreiben eines neuen Beitrags einfach. Alle Daten werden in der Gramps-Datenbank gespeichert.

<div style="clear:both;"></div>

## Arbeite gemeinsam
<img src="/features/screenshots/list.png" alt="Liste der Personen im Stammbaum" width="400" class="align-left" />

### Datenschutzstufen und Benutzerzugriff

Du kannst [Datensätze als privat markieren](../user-guide/privacy/) – bis hin zu einem einzelnen Namen, einer Ereignisverknüpfung oder einer DNA-Übereinstimmung – und festlegen, welche Benutzer private Datensätze anzeigen dürfen. Private Datensätze werden für maximale Sicherheit bereits auf Datenbankebene herausgefiltert. Außerdem kannst du kontrollieren, was Benutzer hinzufügen und bearbeiten dürfen.

Benutzer können sich mit einem Passwort oder über einen externen Identitätsanbieter mithilfe von [OpenID Connect](../install_setup/oidc/) anmelden – Google und Microsoft sind direkt verfügbar, ebenso benutzerdefinierte Anbieter wie Keycloak, Authentik und Authelia.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Eine Revision mit den in einem Personendatensatz geänderten Feldern" width="400" class="align-right" />

### Vollständiger Revisionsverlauf – mit Rückgängig-Funktion

Jede Bearbeitung deines Stammbaums wird aufgezeichnet. Durchsuche den vollständigen Verlauf, gruppiert nach Transaktion, sieh dir einzelne Änderungen genau an, um zu sehen, welche Felder hinzugefügt, entfernt oder geändert wurden, und mache eine Transaktion rückgängig, wenn sie sich als Fehler herausstellt. Die Seite jedes Objekts verfügt außerdem über einen eigenen Revisionstab, der zeigt, wer es wann geändert hat.

Siehe [Revisionsverlauf](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Das Menü „Werkzeuge“ von Gramps Desktop mit dem Eintrag „Gramps Web Sync“" width="300" class="align-left" />

### Vollständige Integration mit Gramps Desktop

Gramps Web verwendet dasselbe Datenmodell und dieselbe Datenbank wie [Gramps Desktop](https://gramps-project.org/). Du kannst alle gleichen [Datensatztypen](https://gramps-project.org/wiki/index.php/Gramps_Data_Model) durchsuchen und bearbeiten: Personen, Familien, Ereignisse, Orte, Archive, Quellen, Zitate, Medienobjekte und Notizen.

Mit dem [Gramps-Web-Sync-Add-on](../administration/sync/) für Gramps Desktop kannst du deine Daten in beide Richtungen synchronisieren und so parallel in Gramps Desktop und Gramps Web arbeiten.

<div style="clear:both;"></div>

## Berichte und Datenexport
<img src="/features/screenshots/report.png" alt="Als PDF erstellter Vorfahrenbericht" width="400" class="align-right" />

### Druckbare Berichte erstellen

Gramps Web basiert auf demselben Kern wie Gramps Desktop. Daher kannst du fast alle von der Desktop-App unterstützten [Berichte](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports) direkt im Browser erstellen, einschließlich Verwandtschaftsdiagrammen oder Buchberichten als PDF.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Exportseite mit der Liste der verfügbaren Dateiformate" width="300" class="align-left" />

### Keine Abhängigkeit – Datenimport und -export

Importiere Daten in verschiedenen Formaten, einschließlich Gramps XML und GEDCOM, und lade jederzeit alle deine Daten herunter – Stammbaumdaten, Mediendateien und Benutzerkonten – für Sicherungen oder den Umzug auf einen anderen Server.

Importe können vor dem Schreiben als Probelauf in der Vorschau angezeigt werden, und eine vollständige Sicherung kann wieder in den Stammbaum eingespielt werden.

<div style="clear:both;"></div>

## Verwende es überall
<img src="/features/screenshots/mobile.png" alt="Dieselbe Personenseite auf einem Desktopcomputer und einem Smartphone" width="400" class="align-right" />

### Funktioniert auf jedem Gerät

Verwende Gramps Web auf jedem Gerät mit einem Webbrowser: Lade Fotos hoch, erstelle oder bearbeite Datensätze oder zeige deinen Verwandten beim nächsten Familientreffen deinen Stammbaum.

Gramps Web ist eine progressive Webanwendung: Installiere sie auf deinem Startbildschirm oder Desktop, und sie verhält sich wie eine native App. Auf dem Desktop bringen dich [Tastenkürzel](../user-guide/shortcuts/) mit wenigen Tastenanschlägen überallhin – drücke `?`, um alle anzuzeigen.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Menü zur Sprachauswahl" width="300" class="align-left" />

### Vollständig internationalisiert

Verwende die Benutzeroberfläche in jeder der mehr als 50 Sprachen, die von der Gramps-Community übersetzt wurden.

<div style="clear:both;"></div>

## Und vieles mehr

- **Benachrichtigungen und Hintergrundaufgaben** – Importe, Exporte, Berichte und die Neuerstellung von Indizes werden im Hintergrund ausgeführt; Fortschritt und Fehler werden an einer Stelle gesammelt
- **Etiketten, Lesezeichen und Verlauf** – Organisiere Objekte mit farbcodierten Etiketten und kehre zu deiner letzten Arbeit zurück
- **Massenbearbeitung** – Wähle in den Listenansichten mehrere Objekte aus, um sie gleichzeitig zu löschen oder doppelte Objekte zusammenzuführen
- **Anpassbare Listenansichten** – Wähle die anzuzeigenden Spalten aus und filtere nach Text, Etikett oder Datenschutz
- **Texterkennung (OCR)** – Extrahiere Text aus gescannten Dokumenten in deiner Mediengalerie
- **Datenüberprüfung** – Prüfe deinen Stammbaum auf unplausible Datumsangaben und andere Datenprobleme
- **Kalender** – Gib Datumsangaben im gregorianischen, julianischen, hebräischen, französisch-republikanischen, persischen, islamischen oder schwedischen Kalender ein
- **Mach es zu deinem** – Gib deiner Website einen eigenen Namen, eigene Designfarben sowie einen eigenen Text und ein eigenes Bild für die Startseite

## Demo

Melde dich für die Demo mit einem der folgenden Paare aus Benutzername und Passwort an. Jedes Paar entspricht einer der Benutzerrollen in Gramps Web.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

Die Demo wird alle zwei Stunden zurückgesetzt, daher sind alle von dir vorgenommenen Änderungen vorübergehend.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Zur Demo-Anmeldung</a>

### Danke

Die Demo wird freundlicherweise von DigitalOcean unterstützt.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOcean-Empfehlungsabzeichen" /></a>
