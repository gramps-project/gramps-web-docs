---
title: Hilfe erhalten
description: Wo du Fragen zu Gramps Web stellen kannst, wie du bessere Antworten von KI-Assistenten erhältst, wie du Probleme meldest und wie du neue Funktionen vorschlägst.
---

Wenn du auf Probleme stößt oder Hilfe zu Gramps Web benötigst, wähle bitte eine der folgenden Optionen.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Forum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Backend-Probleme</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Frontend-Probleme</a>

Weiter unten findest du Hinweise dazu, wohin du dich zuerst wenden solltest.

## Fragen stellen

Das offizielle Gramps-Discourse-Forum verfügt über eine [separate Kategorie für Gramps Web](https://gramps.discourse.group/c/gramps-web/). Bitte nutze sie, um Fragen zu Gramps Web zu stellen, zum Beispiel:

- Fragen zur Verwendung von Gramps Web
- Fragen zur Konfiguration von Gramps Web
- Fehlerbehebung bei einer Bereitstellung von Gramps Web
- Ideen zur Verbesserung von Gramps Web
- ...

## Einen KI-Assistenten fragen

Allgemeine KI-Assistenten wie ChatGPT oder Claude wissen oft nur wenig über Gramps Web.
Für bessere Antworten gib dem Assistenten zusammen mit deiner Frage den Link [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt): Er enthält eine Liste aller Seiten dieser Dokumentation, sodass der Assistent die benötigten Seiten lesen kann.
Die Antworten können trotzdem falsch sein, überprüfe sie daher anhand der Dokumentation.

## Probleme melden

Wenn du auf ein Problem stößt, bei dem es sich deiner Ansicht nach um einen Fehler in Gramps Web handelt, melde es bitte über GitHub.

Für den in Gramps Web verwendeten Code gibt es zwei separate GitHub-Repositorys: eines für die Benutzeroberfläche („Frontend“) und eines für den Servercode („Backend“):

- [Frontend-Probleme](https://github.com/gramps-project/gramps-web/issues)
- [Backend-Probleme](https://github.com/gramps-project/gramps-web-api/issues)


Wenn du nicht sicher bist, wo du ein Problem melden solltest, mach dir keine Sorgen und wähle einfach eines der beiden Repositorys – die Maintainer können das Problem bei Bedarf übertragen.

Füge deinem Bericht in jedem Fall immer die folgenden Informationen hinzu:

- Details zu deiner Einrichtung (z. B. eine docker-compose-Datei mit unkenntlich gemachten vertraulichen Werten oder die Information, ob du eine gehostete Version wie Grampshub oder ein vorkonfiguriertes Image wie DigitalOcean verwendest)
- Versionsinformationen. Um diese abzurufen, gehe in Gramps Web auf der Einstellungsseite zum Tab „Systeminformationen“ und kopiere die Werte aus dem Feld. Sie sollten ungefähr so aussehen:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Verbesserungen vorschlagen

Für allgemeine Ideen und Diskussionen über zukünftige Verbesserungen kannst du gerne eine Diskussion im [Forum](https://gramps.discourse.group/c/gramps-web/) eröffnen. Du kannst auch die Problemseiten überprüfen (siehe Links oben), um herauszufinden, ob eine bestimmte Funktion bereits geplant ist oder daran gearbeitet wird.

Für konkrete Verbesserungen mit begrenztem Umfang kannst du gerne direkt ein Problem mit einem Funktionswunsch im entsprechenden GitHub-Repository für das Frontend oder Backend eröffnen.
