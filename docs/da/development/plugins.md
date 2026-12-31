---
title: Udvikling af plugins
description: Sådan skriver, tester og udgiver du et plugin, der udvider Gramps Web med ekstra funktioner.
---

Et plugin udvider Gramps Web, f.eks. med sider, dashboardkort, slægtstræsdiagrammer og sektioner på siderne for personer eller steder uden at ændre selve Gramps Web. Det er et JavaScript-modul, der kører i browseren og fungerer med træet via [Gramps Web API](../backend/api/) med den loggede brugers tilladelser. Det kan ikke tilføje noget til backend'en.

:::caution
Plugin-API'et er eksperimentelt og kan stadig ændre sig.
:::

## Hvor du finder hvad

- [Pluginskabelon](https://github.com/DavidMStraub/gramps-web-plugin-template) – det repository, du starter fra, med build, kontroller samt et eksempel på en side og et kort
- [Plugin-SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – referencen til alt, hvad et plugin kan bruge
- [Dataindtastningsplugin](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – et komplet eksempel
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – her udgives plugins

## Skriv og test et plugin

1. Opret et repository ud fra [pluginskabelonen](https://github.com/DavidMStraub/gramps-web-plugin-template), og vælg en `key` og et navn som beskrevet i dets README. Nøglen kan ikke ændres efter den første udgivelse.
2. Kør `npm install` og `npm run dev`. Dette gør plugin'et tilgængeligt på `http://localhost:8002` og genopbygger det ved enhver ændring.
3. Angiv plugin'ets adresse i [`config.js`](../../install_setup/frontend-config/) for en [lokal Gramps Web](../frontend/setup/), og genindlæs siden:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web indlæser derefter plugin'et ved hver sideindlæsning uden at installere det. Kun adresser på din egen computer accepteres.

## Udgiv et plugin

1. Sørg for, at repository'et er offentligt, har en open source-licens, som GitHub genkender, og indeholder `package-lock.json`.
2. Udgiv en GitHub-udgivelse, hvis tag er `version` i `manifest.json`, f.eks. `1.0.0` eller `v1.0.0`.
3. Opret en pull request, der tilføjer dit repository til `plugins.yaml` i [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins).

Når en vedligeholder har gennemgået og flettet den, kan treeejere installere plugin'et, og det vises på [listen over plugins](../../plugins/) inden for cirka en dag. Listen henter navnet og beskrivelsen samt deres `translations`, hvis de findes, fra `manifest.json` og linker til dit repository, så beskriv i README'en, hvad plugin'et gør, og hvordan man bruger det.

### Nye versioner

Hver efterfølgende GitHub-udgivelse publiceres inden for cirka en time uden en ny pull request. Udgivelsens noter vises for treeejere, når de opdaterer. Forududgivelser publiceres ikke.

En udgivelse, der ikke kan bygges eller ikke består kontrollerne, springes over og forsøges ikke igen, så ret den med en ny udgivelse. `npm run check` kører de samme kontroller på din computer.

## Host dine egne plugins

Hvis du kun vil tilbyde plugins på din egen server, kan du f.eks. køre et spejl: et websted som `plugins.grampsweb.org` med dit eget udvalg af plugins. Plugin'ernes repositories skal stadig være offentlige. Se [README'en til gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror) for at se, hvordan du opretter et, og [`pluginMirrors`](../../install_setup/frontend-config/#plugins) for at se, hvordan du bruger det.
