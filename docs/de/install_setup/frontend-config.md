---
title: Das Frontend anpassen
---

Das Gramps-Web-Frontend ist eine JavaScript-Anwendung, die als eine Reihe statischer HTML-, CSS- und JavaScript-Dateien bereitgestellt wird. Normalerweise ist keine spezielle Konfiguration für das Frontend erforderlich. Einige Verhaltensweisen können jedoch durch das Setzen entsprechender Optionen in der Datei `config.js` im Stammverzeichnis der Distribution geändert werden.

Die Datei sollte die folgende Struktur haben:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Die folgenden Optionsschlüssel sind verfügbar.

Schlüssel |Typ | Beschreibung 
----|-----|-----------
`hideDNALink` | boolean | Wenn true, wird der DNA-Link in der Navigationsleiste ausgeblendet.
`hideRegisterLink` | boolean | Wenn true, wird der Registrierungslink auf der Anmeldeseite ausgeblendet. Dies sollte bei Bereitstellungen mit mehreren Stammbäumen verwendet werden. Es wird nur der Link ausgeblendet. Um die Registrierung zu deaktivieren, setze `REGISTRATION_DISABLED` in der [Serverkonfiguration](../configuration/). Seit Gramps Web API 3.26 wird dadurch ebenfalls der Link ausgeblendet.
`loginRedirect` | string | URL, zu der weitergeleitet wird, wenn du nicht angemeldet bist und zu einer beliebigen Seite navigierst, die nicht „login“ oder „register“ ist
`mapBaseStyleLight` | string | MapLibre-Stil-URL für die Basiskarte im hellen Theme (Standard: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-Stil-URL für die Basiskarte im dunklen Theme (Standard: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-Stil-URL für die OpenHistoricalMap-Überlagerung (Standard: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Wenn false, wird die Ebene [Wikidata-Gebäude](../../user-guide/map/#wikidata-buildings) aus der Karte entfernt (Standard: true)
