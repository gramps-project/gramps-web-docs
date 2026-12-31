---
title: Tilpasning af frontend
description: Sådan ændrer du Gramps Web-frontends funktionsmåde med indstillinger i dens config.js-fil.
---

Gramps Web-frontenden er en Javascript-applikation, der distribueres som et sæt statiske HTML-, CSS- og Javascript-filer. Normalt er ingen særlig konfiguration nødvendig for frontenden. Du kan dog ændre visse funktioner ved at angive passende indstillinger i `config.js`-filen i distributionens rodmappe.

Filen skal have følgende struktur:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Med den [Docker Compose-baserede opsætning](../deployment/) skal du oprette `config.js`-filen ved siden af din `docker-compose.yml`. Montér den derefter ved at tilføje den sidste linje nedenfor til `volumes:`-sektionen i `grampsweb:`-blokken:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... behold de eksisterende poster
      - ./config.js:/app/static/config.js:ro
```

Kør `docker compose up -d` for at anvende ændringen. Opret filen, før du gør dette: Hvis den mangler, opretter Docker i stedet en mappe med det navn. Hvis du redigerer filen senere, skal du køre `docker compose restart grampsweb`.

Følgende indstillingsnøgler findes.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Hvis true, skjules DNA-linket på navigationslinjen.
`hideRegisterLink` | boolean | Hvis true, skjules registreringslinket på login-siden. Dette bør bruges til installationer med flere træer. Det skjuler kun linket; for at deaktivere registrering skal du angive `REGISTRATION_DISABLED` i [serverkonfigurationen](../configuration/), hvilket siden Gramps Web API 3.26 også skjuler linket.
`loginRedirect` | string | URL, der skal viderestilles til, når du ikke er logget ind og navigerer til en vilkårlig anden side end "login" eller "register"
`mapBaseStyleLight` | string | MapLibre-stil-URL til grundkortet i lyst tema (standard: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-stil-URL til grundkortet i mørkt tema (standard: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-stil-URL til OpenHistoricalMap-overlayet (standard: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Hvis false, fjernes laget [Wikidata-bygninger](../../user-guide/map/#wikidata-buildings) fra kortet (standard: true)
`pluginDevUrl` | string | Adresse på et plugin, der skal indlæses under [pluginudvikling](../../development/plugins/). Kun lokale adresser accepteres.
`pluginMirrors` | array | Websteder, som plugins kan installeres fra (standard: `https://plugins.grampsweb.org`), se [nedenfor](#plugins)
`pluginsEnabled` | boolean | Hvis false, kan ingen [plugins](../../administration/plugins/) installeres eller indlæses (standard: true)

## Plugins

Ejere af slægtstræer kan installere [plugins](../../administration/plugins/), og hver bruger beslutter, om de skal indlæses. Hvis du vil deaktivere plugins for hele serveren, skal du angive `pluginsEnabled` til `false`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

Plugins installeres fra `https://plugins.grampsweb.org`. Hvis du vil bruge [et andet spejl](../../development/plugins/#host-your-own-plugins), skal du angive `pluginMirrors`. Det erstatter standarden, så angiv begge, hvis du vil beholde den:

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Plugins indlæses kun, hvis Gramps Web leveres over HTTPS eller på `localhost`. Hvis din webserver sender en Content Security Policy, skal den tillade `blob:` i `script-src` og spejlenes adresser i `connect-src`.
