---
title: Frontend anpassen
description: So änderst du das Verhalten des Gramps-Web-Frontends mit Optionen in seiner config.js-Datei.
---

Das Gramps-Web-Frontend ist eine Javascript-Anwendung, die als eine Reihe statischer HTML-, CSS- und Javascript-Dateien bereitgestellt wird. Normalerweise ist keine spezielle Konfiguration für das Frontend erforderlich. Einige Verhaltensweisen können jedoch durch das Setzen geeigneter Optionen in der Datei `config.js` im Stammverzeichnis der Distribution geändert werden.

Die Datei sollte folgende Struktur haben:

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
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Führe `docker compose up -d` aus, um die Änderung anzuwenden. Erstelle die Datei, bevor du dies tust: Wenn sie fehlt, erstellt Docker stattdessen ein Verzeichnis mit diesem Namen. Wenn du die Datei später bearbeitest, führe `docker compose restart grampsweb` aus.

Die folgenden Optionsschlüssel sind vorhanden.

Schlüssel |Typ | Beschreibung 
----|-----|-----------
`hideDNALink` | boolean | Wenn true, wird der DNA-Link in der Navigationsleiste ausgeblendet.
`hideRegisterLink` | boolean | Wenn true, wird der Registrierungslink auf der Anmeldeseite ausgeblendet. Dies sollte für Bereitstellungen mit mehreren Stammbäumen verwendet werden. Es wird nur der Link ausgeblendet; um die Registrierung zu deaktivieren, setze `REGISTRATION_DISABLED` in der [Serverkonfiguration](../configuration/), die seit Gramps Web API 3.26 ebenfalls den Link ausblendet.
`loginRedirect` | string | URL, zu der weitergeleitet wird, wenn du nicht angemeldet bist und zu einer beliebigen Seite außer „login“ oder „register“ navigierst
`mapBaseStyleLight` | string | MapLibre-Stil-URL für die Basiskarte im hellen Theme (Standard: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-Stil-URL für die Basiskarte im dunklen Theme (Standard: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-Stil-URL für die OpenHistoricalMap-Überlagerung (Standard: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Wenn false, wird die Ebene [Wikidata-Gebäude](../../user-guide/map/#wikidata-buildings) aus der Karte entfernt (Standard: true)
`pluginDevUrl` | string | Adresse eines Plugins, das während der [Plugin-Entwicklung](../../development/plugins/) geladen werden soll. Es werden nur lokale Adressen akzeptiert.
`pluginMirrors` | array | Websites, von denen Plugins installiert werden können (Standard: `https://plugins.grampsweb.org`), siehe [unten](#plugins)
`pluginsEnabled` | boolean | Wenn false, können keine [Plugins](../../administration/plugins/) installiert oder geladen werden (Standard: true)

## Plugins

Stammb树besitzer können [Plugins](../../administration/plugins/) installieren, und jeder Benutzer entscheidet, ob sie geladen werden. Um Plugins für den gesamten Server zu deaktivieren, setze `pluginsEnabled` auf `false`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

Plugins werden von `https://plugins.grampsweb.org` installiert. Um [einen anderen Mirror](../../development/plugins/#host-your-own-plugins) zu verwenden, setze `pluginMirrors`. Dadurch wird der Standard-Mirror ersetzt. Liste daher beide auf, wenn du ihn beibehalten möchtest:

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Plugins werden nur geladen, wenn Gramps Web über HTTPS oder auf `localhost` bereitgestellt wird. Wenn dein Webserver eine Content Security Policy sendet, muss sie `blob:` in `script-src` sowie die Adressen der Mirrors in `connect-src` erlauben.
