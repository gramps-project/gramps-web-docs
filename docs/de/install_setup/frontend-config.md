---
title: Frontend anpassen
description: So änderst du das Verhalten des Gramps-Web-Frontends mit Optionen in seiner config.js-Datei.
---

Das Gramps-Web-Frontend ist eine JavaScript-Anwendung, die als Sammlung statischer HTML-, CSS- und JavaScript-Dateien bereitgestellt wird. Normalerweise ist für das Frontend keine besondere Konfiguration erforderlich. Einige Verhaltensweisen können jedoch durch das Setzen entsprechender Optionen in der Datei `config.js` im Stammverzeichnis der Distribution geändert werden.

Die Datei sollte die folgende Struktur haben:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Bei der [auf Docker Compose basierenden Einrichtung](../deployment/) erstellst du die Datei `config.js` neben deiner `docker-compose.yml`. Binde sie anschließend ein, indem du die letzte unten gezeigte Zeile zu den `volumes:` des Blocks `grampsweb:` hinzufügst:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... vorhandene Einträge beibehalten
      - ./config.js:/app/static/config.js:ro
```

Führe `docker compose up -d` aus, um die Änderung anzuwenden. Erstelle die Datei, bevor du dies ausführst: Wenn sie fehlt, erstellt Docker stattdessen ein Verzeichnis mit diesem Namen. Wenn du die Datei später bearbeitest, führe `docker compose restart grampsweb` aus.

Die folgenden Optionsschlüssel sind verfügbar.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Wenn true, wird der DNA-Link in der Navigationsleiste ausgeblendet.
`hideRegisterLink` | boolean | Wenn true, wird der Registrierungslink auf der Anmeldeseite ausgeblendet. Dies sollte für Bereitstellungen mit mehreren Stammbäumen verwendet werden. Der Link wird dadurch nur ausgeblendet. Um die Registrierung zu deaktivieren, setze `REGISTRATION_DISABLED` in der [Serverkonfiguration](../configuration/). Seit Gramps Web API 3.26 wird dadurch ebenfalls der Link ausgeblendet.
`loginRedirect` | string | URL, zu der weitergeleitet wird, wenn du nicht angemeldet bist und zu einer beliebigen Seite außer „login“ oder „register“ navigierst
`mapBaseStyleLight` | string | MapLibre-Style-URL für die Basiskarte im hellen Design (Standard: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-Style-URL für die Basiskarte im dunklen Design (Standard: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-Style-URL für die OpenHistoricalMap-Überlagerung (Standard: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Wenn false, wird die Ebene [Wikidata-Gebäude](../../user-guide/map/#wikidata-buildings) aus der Karte entfernt (Standard: true)
`pluginDevUrl` | string | Adresse eines Plugins, das während der [Plugin-Entwicklung](../../development/plugins/) geladen werden soll. Es werden nur lokale Adressen akzeptiert.
`pluginMirrors` | array | Websites, von denen Plugins installiert werden können (Standard: `https://plugins.grampsweb.org`), siehe [unten](#plugins)
`pluginsEnabled` | boolean | Wenn true, können Stammbaumverantwortliche [Plugins](../../administration/plugins/) installieren (Standard: false)

## Plugins

Damit Stammbaumverantwortliche [Plugins](../../administration/plugins/) installieren können, setze `pluginsEnabled`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true
}
```

Plugins werden von `https://plugins.grampsweb.org` installiert. Um [einen anderen Spiegelserver](../../development/plugins/#host-your-own-plugins) zu verwenden, setze `pluginMirrors`. Dadurch wird der Standardwert ersetzt. Wenn du ihn beibehalten möchtest, führe beide auf:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true,
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Plugins werden nur geladen, wenn Gramps Web über HTTPS oder auf `localhost` bereitgestellt wird. Wenn dein Webserver eine Content Security Policy sendet, muss sie `blob:` in `script-src` sowie die Adressen der Spiegelserver in `connect-src` erlauben.
