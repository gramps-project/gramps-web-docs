---
title: Frontend anpassen
description: So änderst du das Verhalten des Gramps-Web-Frontends mit Optionen in der Datei config.js.
---

Das Gramps-Web-Frontend ist eine JavaScript-Anwendung, die als eine Reihe statischer HTML-, CSS- und JavaScript-Dateien bereitgestellt wird. Normalerweise ist keine spezielle Konfiguration für das Frontend erforderlich. Einige Verhaltensweisen können jedoch durch das Festlegen entsprechender Optionen in der Datei `config.js` im Stammverzeichnis der Distribution geändert werden.

Die Datei sollte die folgende Struktur haben:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Die folgenden Optionsschlüssel sind verfügbar.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Wenn true, wird der DNA-Link in der Navigationsleiste ausgeblendet.
`hideRegisterLink` | boolean | Wenn true, wird der Registrierungslink auf der Anmeldeseite ausgeblendet. Dies sollte für Bereitstellungen mit mehreren Stammbäumen verwendet werden. Es wird nur der Link ausgeblendet. Um die Registrierung zu deaktivieren, setze `REGISTRATION_DISABLED` in der [Serverkonfiguration](../configuration/), die seit Gramps Web API 3.26 den Link ebenfalls ausblendet.
`loginRedirect` | string | URL, zu der weitergeleitet wird, wenn du nicht angemeldet bist und zu einer anderen Seite als „login“ oder „register“ navigierst
`mapBaseStyleLight` | string | MapLibre-Stil-URL für die Basiskarte im hellen Design (Standard: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-Stil-URL für die Basiskarte im dunklen Design (Standard: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-Stil-URL für die OpenHistoricalMap-Überlagerung (Standard: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Wenn false, wird die Ebene [Wikidata-Gebäude](../../user-guide/map/#wikidata-buildings) aus der Karte entfernt (Standard: true)
