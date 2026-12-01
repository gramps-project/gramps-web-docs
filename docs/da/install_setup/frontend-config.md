---
title: Tilpasning af frontend
---

Gramps Web-frontend'en er en Javascript-applikation, der implementeres som et sæt statiske HTML-, CSS- og Javascript-filer. Normalt er ingen særlig konfiguration nødvendig for frontend'en. Du kan dog ændre visse funktioner ved at angive de relevante indstillinger i filen `config.js` i distributionens rodmappe.

Filen skal have følgende struktur:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Følgende indstillingsnøgler findes.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Hvis den er true, skjules DNA-linket på navigationslinjen.
`hideRegisterLink` | boolean | Hvis den er true, skjules registreringslinket på login-siden. Dette bør bruges til implementeringer med flere slægtstræer. Det skjuler kun linket; hvis du vil deaktivere registrering, skal du angive `REGISTRATION_DISABLED` i [serverkonfigurationen](../configuration/), som siden Gramps Web API 3.26 også skjuler linket.
`loginRedirect` | string | URL, som du omdirigeres til, når du ikke er logget ind og navigerer til en anden side end "login" eller "register"
`mapBaseStyleLight` | string | MapLibre-stil-URL for grundkortet i lyst tema (standard: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-stil-URL for grundkortet i mørkt tema (standard: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-stil-URL for OpenHistoricalMap-overlayet (standard: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Hvis den er false, fjernes laget [Wikidata-bygninger](../../user-guide/map/#wikidata-buildings) fra kortet (standard: true)
