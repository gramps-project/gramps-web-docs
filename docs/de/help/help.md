---
title: Hilfe erhalten
description: Wo du Fragen zu Gramps Web stellen, Probleme melden und neue Funktionen vorschlagen kannst.
---

Wenn du auf Probleme stößt oder Hilfe zu Gramps Web benötigst, wähle bitte eine der folgenden Optionen.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Forum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Backend-Probleme</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Frontend-Probleme</a>

Weiter unten findest du Hinweise dazu, wohin du dich zuerst wenden solltest.

## Fragen stellen

Das offizielle Gramps-Discourse-Forum hat eine [eigene Kategorie für Gramps Web](https://gramps.discourse.group/c/gramps-web/). Bitte nutze sie, um Fragen zu Gramps Web zu stellen, zum Beispiel

- Fragen zur Nutzung von Gramps Web
- Fragen zur Konfiguration von Gramps Web
- Fehlerbehebung bei einer Bereitstellung von Gramps Web
- Ideen zur Verbesserung von Gramps Web
- ...

## Probleme melden

Wenn du auf ein Problem stößt, bei dem es sich deiner Meinung nach um einen Fehler in Gramps Web handelt, melde es bitte über GitHub.

Für den in Gramps Web verwendeten Code gibt es zwei separate GitHub-Repositories: eines für die Benutzeroberfläche („Frontend“) und eines für den Servercode („Backend“):

- [Frontend-Probleme](https://github.com/gramps-project/gramps-web/issues)
- [Backend-Probleme](https://github.com/gramps-project/gramps-web-api/issues)


Wenn du unsicher bist, wo du ein Problem melden sollst, mach dir keine Sorgen und wähle einfach eines der beiden – die Maintainer können das Problem bei Bedarf übertragen.

Füge deinem Bericht in jedem Fall immer die folgenden Informationen hinzu:

- Details zu deiner Einrichtung (z. B. eine docker-compose-Datei, bei der vertrauliche Werte entfernt wurden, oder ob du eine gehostete Version wie Grampshub oder ein vorkonfiguriertes Image wie DigitalOcean verwendest)
- Versionsinformationen. Um sie abzurufen, gehe in Gramps Web auf der Einstellungsseite zum Tab „Systeminformationen“ und kopiere die Werte aus dem Feld. Sie sollten ungefähr so aussehen:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Verbesserungen vorschlagen

Für allgemeine Ideen und Diskussionen über zukünftige Verbesserungen kannst du gerne eine Diskussion im [Forum](https://gramps.discourse.group/c/gramps-web/) eröffnen. Du kannst auch die Problemseiten (siehe Links oben) daraufhin überprüfen, ob eine bestimmte Funktion bereits geplant ist oder daran gearbeitet wird.

Für konkrete Verbesserungen mit begrenztem Umfang kannst du gerne direkt ein Problem mit einer Funktionsanfrage im entsprechenden Frontend- oder Backend-GitHub-Repository eröffnen.
