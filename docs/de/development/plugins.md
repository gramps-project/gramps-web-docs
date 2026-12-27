---
title: Plugins entwickeln
description: So schreibst, testest und veröffentlichst du ein Plugin, das Gramps Web um zusätzliche Funktionen erweitert.
---

Ein Plugin erweitert Gramps Web beispielsweise um Seiten und Dashboard-Karten, ohne Gramps Web selbst zu verändern. Es ist ein JavaScript-Modul, das im Browser ausgeführt wird und über die [Gramps Web API](../backend/api/) mit dem Stammbaum arbeitet – mit den Berechtigungen des angemeldeten Benutzers. Es kann dem Backend nichts hinzufügen.

:::caution
Die Plugin-API ist experimentell und kann sich weiterhin ändern.
:::

## Wo du was findest

- [Plugin-Vorlage](https://github.com/DavidMStraub/gramps-web-plugin-template) – das Repository als Ausgangspunkt mit Build, Prüfungen sowie einer Beispielseite und -karte
- [Plugin-SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – die Referenz zu allem, was ein Plugin verwenden kann
- [Dateneingabe-Plugin](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – ein vollständiges Beispiel
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – dort werden Plugins veröffentlicht

## Ein Plugin schreiben und testen

1. Erstelle aus der [Plugin-Vorlage](https://github.com/DavidMStraub/gramps-web-plugin-template) ein Repository und wähle einen `key` sowie einen Namen, wie in der README beschrieben. Der Schlüssel kann nach der ersten Veröffentlichung nicht mehr geändert werden.
2. Führe `npm install` und `npm run dev` aus. Dadurch wird das Plugin unter `http://localhost:8002` bereitgestellt und bei jeder Änderung neu erstellt.
3. Lege in der [`config.js`](../../install_setup/frontend-config/) einer [lokalen Gramps-Web-Installation](../frontend/setup/) die Adresse des Plugins fest und lade die Seite neu:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web lädt das Plugin dann bei jedem Laden einer Seite, ohne es zu installieren. Es werden nur Adressen auf deinem eigenen Computer akzeptiert.

## Ein Plugin veröffentlichen

1. Stelle sicher, dass das Repository öffentlich ist, eine von GitHub anerkannte Open-Source-Lizenz besitzt und `package-lock.json` enthält.
2. Veröffentliche ein GitHub-Release, dessen Tag der `version` in `manifest.json` entspricht, beispielsweise `1.0.0` oder `v1.0.0`.
3. Öffne einen Pull Request, der dein Repository in `plugins.yaml` in [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) aufnimmt.

Nachdem ein Maintainer es geprüft und zusammengeführt hat, können Stammbaum-Besitzer das Plugin installieren. Es erscheint innerhalb von etwa einem Tag in der [Liste der Plugins](../../plugins/). Die Liste übernimmt den Namen und die Beschreibung aus `manifest.json` und verlinkt auf dein Repository. Beschreibe daher in der README, was das Plugin tut und wie es verwendet wird.

### Neue Versionen

Jedes weitere GitHub-Release wird innerhalb von etwa einer Stunde veröffentlicht, ohne dass ein weiterer Pull Request erforderlich ist. Die Versionshinweise werden Stammbaum-Besitzern angezeigt, wenn sie das Plugin aktualisieren. Vorabversionen werden nicht veröffentlicht.

Ein Release, das nicht erstellt werden kann oder die Prüfungen nicht besteht, wird übersprungen und nicht erneut versucht. Behebe den Fehler daher mit einem neuen Release. `npm run check` führt dieselben Prüfungen auf deinem Computer aus.

## Eigene Plugins hosten

Um Plugins nur auf deinem eigenen Server anzubieten, kannst du beispielsweise einen Spiegelserver betreiben: eine Website wie `plugins.grampsweb.org` mit einer eigenen Auswahl an Plugins. Die Repositories der Plugins müssen weiterhin öffentlich sein. Informationen zum Erstellen eines solchen Spiegelservers findest du in der [README von gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror). Informationen zu seiner Verwendung findest du unter [`pluginMirrors`](../../install_setup/frontend-config/#plugins).
