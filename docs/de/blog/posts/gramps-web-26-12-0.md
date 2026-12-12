---
title: 'Gramps Web 26.12.0: einfachere Einladungen, übersichtlichere Bearbeitungshistorie'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 vereinfacht das Einladen von Verwandten, erleichtert die Überprüfung der Bearbeitungen anderer Mitwirkender und zeigt mehr Zitate und Notizen in deinem Stammbaum.
---

Gramps Web 26.12.0 macht es einfacher, Verwandte einzuladen und gemeinsam an einem Stammbaum zu arbeiten.
Du kannst neuen Benutzern einen Link zum Festlegen ihres Passworts senden, die Bearbeitungen eines einzelnen Mitwirkenden überprüfen, ohne die Bearbeitungen aller anderen durchsuchen zu müssen, und Zitate und Notizen lesen, die zuvor in Gramps Web verborgen waren.
Dieser Beitrag behandelt die Änderungen in Gramps Web 26.12.0 und Gramps Web API 3.27.

## Verwandte einladen

Wenn ein Verwandter bereit ist, sich deinen Stammbaum anzusehen, kann die erforderliche Registrierung mit anschließender Wartezeit auf die Genehmigung bereits abschreckend wirken.
Die Anfrage nach E-Mail-Einladungen beschrieb das wiederholte Hin und Her, das nötig war, damit sich jemand überhaupt anmelden konnte.

Du kannst jetzt ihr Konto erstellen, ihre Rolle auswählen und eine [Begrüßungs-E-Mail](../../../../../administration/users/#add-a-user-manually) aus demselben Dialog senden.
Sie folgen dem Link, wählen ein Passwort und können sich anmelden, wann es ihnen passt, da der Zugriff bereits genehmigt ist.
Du musst kein temporäres Passwort senden oder erklären, wie „Passwort vergessen“ verwendet wird.

Stammbaumbesitzer können das Konto auch [mit dem Personendatensatz des Verwandten verknüpfen](../../../../../administration/users/#edit-a-user).
Wenn sie auf ihrem Gerät keine Hauptperson ausgewählt haben, verwendet Gramps Web diese Person, sodass sich Beziehungsbezeichnungen und Diagramme von Anfang an auf sie beziehen.
Auch der KI-Assistent kann die Verknüpfung verwenden: Sie können fragen: „Wer waren meine Urgroßeltern?“, ohne vorher erklären zu müssen, wer sie sind.
Wenn die verknüpfte Person ein Foto hat, wird es auch auf der Kontoschaltfläche in der oberen Leiste angezeigt.

Für Verwandte, die getrennte Konten für den Passwortzugriff und den Zugriff über Single Sign-on erhalten haben, kann ein Website-Administrator jetzt [die Konten zusammenführen](../../../../../administration/users/#merge-two-users), wobei beide Anmeldemöglichkeiten und ihre Bearbeitungshistorie erhalten bleiben.

## Bearbeitungen eines anderen Mitwirkenden überprüfen

![Revisionsseite einer Bearbeitung von Anna Miller an einem Geburtsereignis: Ein Zitat wurde hinzugefügt, das Datum von 1852-01-23 auf 1853-01-23 geändert, die Beschreibung neu formuliert und der Ort von Eureka auf Great Falls geändert](/blog/gramps-web-26-12-0/revision.png)

Eine Funktionsanfrage kam von jemandem, der einem weniger erfahrenen Familienmitglied bei der Bearbeitung des Stammbaums half.
Wenn ein Fehler auftrat, musste man zum Ermitteln der Änderungen die Revisionen einzeln öffnen, nach jeder Revision zur Liste zurückkehren und unformatiertes JSON entschlüsseln.

Die vorhandene [Revisionshistorie](../../../../../user-guide/revisions/) wurde dafür in mehreren Punkten verbessert:

- **Nach Benutzer filtern**, um nur die Bearbeitungen dieser Person zu sehen.
- **Bei einem Datum beginnen**, um ältere Änderungen zu erreichen, ohne durch alle aktuellen Änderungen zu blättern.
- **Schaltflächen „Zurück“ und „Weiter“** ermöglichen es, die Revisionen zu durchlaufen, ohne zur Liste zurückzukehren.
- **Eine übersichtliche Felddarstellung** zeigt die Änderungen mit Bezeichnungen, formatierten Daten und Links zu referenzierten Datensätzen. Das unformatierte JSON ist weiterhin verfügbar.

Dadurch kannst du eine Bearbeitungssitzung leichter nachvollziehen und entscheiden, welche Änderungen korrigiert oder rückgängig gemacht werden müssen.

## Zitate und Notizen zu Namen, Adressen und anderen Details

Gramps ermöglicht es dir, ein Zitat oder eine Notiz an einen einzelnen Namen, eine Adresse oder ein Attribut sowie an eine Person als Ganzes anzuhängen.
Viele dieser Informationen waren in Gramps Web bisher unsichtbar, selbst wenn sie bereits in deinem Stammbaum vorhanden waren.

Du kannst sie jetzt [bei Namen, Attributen, Adressen, Kindverknüpfungen und Medienverknüpfungen anzeigen und bearbeiten](../../../../../user-guide/data-model/#events).
Du kannst beispielsweise das Zitat hinter einer alternativen Schreibweise eines Namens oder die Notiz lesen, die an die Verknüpfung eines Fotos mit einer bestimmten Person angehängt ist.
Eine Anzahl auf der Zeile oder Kachel in der Galerie öffnet die Details; im Bearbeitungsmodus kannst du sie hinzufügen oder ändern.

## Beziehungen

Auf Personenseiten werden jetzt neben Blutsverwandtschaften auch Beziehungen durch Heirat angezeigt, beispielsweise **Schwägerin** oder **Schwiegervater**.
Wenn jemand sowohl durch Heirat als auch entfernt blutsverwandt ist, werden beide Beziehungen angezeigt, wobei die engere zuerst erscheint.

Auch die Berechnung von Blutsverwandtschaften ist deutlich schneller und durchsucht weiter zurück, sodass entfernte Beziehungen gefunden werden können, die zuvor übersehen wurden.
Dies ist besonders hilfreich für Stammbäume, in denen Vorfahren auf vielen Abstammungslinien erscheinen: Bei solchen Stammbäumen konnten die Berechnungen selbst für nahe Verwandte sehr langsam sein.
Das Verbindungsdiagramm für eine [DNA-Übereinstimmung](../../../../../user-guide/dna-matches/) wurde ähnlich verbessert. Dadurch werden Fälle behoben, in denen für Geschwister oder Cousins ersten Grades eine Zeitüberschreitung des Diagramms auftreten konnte.

## Hilfe vom KI-Assistenten

Wenn du nicht weißt, wie du etwas in Gramps Web erledigst, kannst du jetzt direkt den [KI-Assistenten](../../../../../user-guide/chat/#questions-about-gramps-web) fragen.
Bei Fragen wie „Wie führe ich zwei Personen zusammen?“ oder „Wie kann ich eine Person privat machen?“ durchsucht er die Dokumentation und verlinkt die Anleitungen, die er verwendet hat.
Er berücksichtigt außerdem deine installierte Version und deine Benutzerrolle, einschließlich der Frage, ob eine Funktion vom Serveradministrator aktiviert werden muss.

## Bearbeiten und Erkunden

- **Medien beim Erstellen eines Datensatzes hochladen.** Wenn sich das benötigte Dokument oder Foto noch nicht im Stammbaum befindet, kannst du es direkt von der neuen Seite für eine Person, Familie, ein Ereignis, einen Ort, eine Quelle, ein Zitat oder eine Aufgabe [hochladen](../../../../../user-guide/media/). Du musst die Seite nicht mehr verlassen, um es zuerst hochzuladen.
- **Eine Notiz bearbeiten, ohne den Datensatz zu verlassen.** Im Bearbeitungsmodus öffnet ein Bleistiftsymbol bei jeder Notiz im Tab „Notizen“ deren Text zur Bearbeitung. Wenn die Notiz auch an andere Datensätze angehängt ist, weist dich der Dialog darauf hin, dass die Änderungen dort ebenfalls angezeigt werden.
- **Blogbeiträge mit demselben Formular bearbeiten, mit dem du sie erstellst.** Zuvor bedeutete das Bearbeiten eines Beitrags, mit seiner zugrunde liegenden Quelle und Notiz zu arbeiten. Jetzt kannst du den Text, die Bilder und die Details [direkt im Beitrag](../../../../../user-guide/blog/) bearbeiten. Beiträge haben außerdem ein eigenes Datum, sodass die Korrektur einer alten Geschichte sie nicht an den Anfang des Blogs verschiebt.
- **Die Karte auf die Vorfahren einer Person filtern.** Statt Ereignisse aus dem gesamten Stammbaum anzuzeigen, kann die [Karte](../../../../../user-guide/map/#following-a-person-across-the-map) eine Person und ihre Vorfahren anzeigen. Kombiniere dies mit den Filtern für Datum und Ereignistyp, um dich auf die Orte und den Zeitraum zu konzentrieren, die du erforschst.
- **Verschachtelte Listen in Notizen verwenden.** Mit der Eingabetaste wird eine Liste fortgesetzt; mit Tab und Umschalt+Tab werden ihre Elemente eingerückt und ausgerückt.
- **Auf breiten Bildschirmen passt mehr Inhalt auf das Dashboard**, mit bis zu drei Spalten und einer ausgewogeneren Anordnung der Karten.
- **Die erste Unterstützung für die Schreibrichtung von rechts nach links** verbessert die Benutzeroberfläche für Hebräisch und Arabisch, einschließlich der Platzierung von Satzzeichen.
- Die [externe Suche](../../../../../user-guide/external-search/) umfasst jetzt Human Lineage und Genealogie Online. Ortstypen werden in der Ortsliste übersetzt, und langer Text macht die Zeilen in Listen nicht mehr unnötig hoch.

## Vorschau des Pluginsystems für Entwickler

Diese Version enthält eine experimentelle Vorschau eines Pluginsystems für Gramps Web.
Plugins können Seiten und Dashboard-Karten hinzufügen, ohne Gramps Web selbst zu verändern.
Die Pluginunterstützung ist standardmäßig deaktiviert, und die Plugin-API nimmt noch Gestalt an.

Wenn du ein Plugin entwickeln möchtest, beginne mit der [SDK-Dokumentation](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) und der [Vorlage für den Einstieg](https://github.com/DavidMStraub/gramps-web-plugin-template).
Das [Dateneingabe-Plugin](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), das eine ganze Familie in einem Formular erfasst, bietet ein vollständiges Beispiel.
Wir laden Entwickler ein, eigene Plugins zu entwickeln und Feedback zur API zu geben, solange sie sich noch weiterentwickelt.

## Hinweise für Administratoren

**Bei der standardmäßigen Docker-Einrichtung sind keine zusätzlichen Upgradeschritte erforderlich.**

Die Release-Images von Gramps Web 26.12.0 enthalten Gramps Web API 3.27, die für die schnellere Beziehungsberechnung, Begrüßungs-E-Mails und Verknüpfungen zwischen Konten und Personen erforderlich ist.
Wenn du die App und die API getrennt ausführst, aktualisiere beide.
Das Frontend benötigt jetzt mindestens Gramps Web API 3.24.
Installationen, die nicht die automatische Migration von Docker verwenden, müssen außerdem `python3 -m gramps_webapi --config <config> user migrate` ausführen.

Für Begrüßungs-E-Mails muss [ausgehende E-Mail konfiguriert sein](../../../../../install_setup/configuration/).
Der Passwortlink ist standardmäßig sieben Tage gültig; `WELCOME_LINK_EXPIRY_DAYS` ändert diesen Zeitraum.

Um Fragen zu Gramps Web zu beantworten, liest der KI-Assistent die Dokumentation von www.grampsweb.org.
Setze `LLM_DOCS_URL` auf eine leere Zeichenfolge, wenn dein Server sie nicht abrufen kann oder soll.
Wenn eine Frage das konfigurierte [Anfrage- oder Tokenlimit](../../../../../install_setup/chat/#limits-per-question) erreicht, unternimmt der Assistent jetzt einen letzten Versuch, aus den bereits gefundenen Informationen eine Antwort zu erstellen, anstatt einfach abzubrechen.

## Danke

Ein großes Dankeschön an alle, die Code zu dieser Version beigetragen haben, darunter **fünf erstmalige Mitwirkende**:
[@arjanz](https://github.com/arjanz) (erster Beitrag),
[@Dheirav](https://github.com/Dheirav) (erster Beitrag),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (erster Beitrag),
[@nataliapc](https://github.com/nataliapc) (erster Beitrag),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) und
[@x4sq](https://github.com/x4sq) (erster Beitrag),
sowie an alle Übersetzer auf [Weblate](https://hosted.weblate.org/projects/gramps-project/), die Gramps Web in so vielen Sprachen verfügbar halten.

## Alle Änderungen

Die vollständige Liste der Änderungen mit Links zu jedem Pull Request befindet sich in den Release Notes auf GitHub:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)


Translated document in German:
