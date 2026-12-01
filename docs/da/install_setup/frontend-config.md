---
title: Tilpasning af frontend
description: Sådan ændrer du funktionsmåden for Gramps Web-frontendenden med indstillinger i dens config.js-fil.
---

Gramps Web-frontendenden er en Javascript-applikation, der distribueres som et sæt statiske HTML-, CSS- og Javascript-filer. Normalt er det ikke nødvendigt med nogen særlig konfiguration af frontendenden. Du kan dog ændre visse funktioner ved at angive passende indstillinger i filen `config.js` i roden af distributionen.

Filen skal have følgende struktur:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Følgende indstillingsnøgler findes.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Hvis den er true, skjules DNA-linket i navigationslinjen.
`hideRegisterLink` | boolean | Hvis den er true, skjules registreringslinket på login-siden. Dette bør bruges til installationer med flere slægtstræer. Det skjuler kun linket; hvis du vil deaktivere registrering, skal du angive `REGISTRATION_DISABLED` i [serverkonfigurationen](../configuration/), som siden Gramps Web API 3.26 også skjuler linket.
`loginRedirect` | string | URL, som du omdirigeres til, når du ikke er logget ind og navigerer til en side, der ikke er "login" eller "register"
`mapBaseStyleLight` | string | MapLibre-stil-URL til grundkortet i lyst tema (standard: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-stil-URL til grundkortet i mørkt tema (standard: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-stil-URL til OpenHistoricalMap-overlayet (standard: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Hvis den er false, fjernes laget [Wikidata-bygninger](../../user-guide/map/#wikidata-buildings) fra kortet (standard: true)
