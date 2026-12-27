---
title: Udvikling af plugins
description: Sådan skriver, tester og publicerer du et plugin, der udvider Gramps Web med ekstra funktioner.
---

Et plugin udvider Gramps Web, f.eks. med sider og dashboardkort, uden at ændre selve Gramps Web. Det er et JavaScript-modul, der kører i browseren og fungerer med træet gennem [Gramps Web API](../backend/api/) med den loggede brugers tilladelser. Det kan ikke tilføje noget til backend'en.

:::caution
Plugin-API'et er eksperimentelt og kan stadig ændre sig.
:::

## Hvor du finder hvad

- [Pluginskabelon](https://github.com/DavidMStraub/gramps-web-plugin-template) – repositoryet, du starter med, inklusive build, kontroller og et eksempel på en side og et kort
- [Plugin-SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – reference til alt, et plugin kan bruge
- [Dataindtastningsplugin](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – et komplet eksempel
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – stedet, hvor plugins publiceres

## Skriv og test et plugin

1. Opret et repository ud fra [pluginskabelonen](https://github.com/DavidMStraub/gramps-web-plugin-template), og vælg en `key` og et navn som beskrevet i dens README. Nøglen kan ikke ændres efter den første udgivelse.
2. Kør `npm install` og `npm run dev`. Dette gør pluginet tilgængeligt på `http://localhost:8002` og bygger det igen ved hver ændring.
3. Angiv pluginets adresse i [`config.js`](../../install_setup/frontend-config/) i en [lokal Gramps Web](../frontend/setup/), og genindlæs siden:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web indlæser derefter pluginet ved hver sideindlæsning uden at installere det. Kun adresser på din egen computer accepteres.

## Publicer et plugin

1. Sørg for, at repositoryet er offentligt, har en open source-licens, som GitHub genkender, og indeholder `package-lock.json`.
2. Publicer en GitHub-udgivelse, hvis tag er `version` i `manifest.json`, f.eks. `1.0.0` eller `v1.0.0`.
3. Opret en pull request, der tilføjer dit repository til `plugins.yaml` i [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins).

Når en vedligeholder har gennemgået og flettet den, kan ejere af træer installere pluginet, og det vises på [listen over plugins](../../plugins/) efter cirka en dag. Listen henter navn og beskrivelse fra `manifest.json` og linker til dit repository, så beskriv i README-filen, hvad pluginet gør, og hvordan det bruges.

### Nye versioner

Hver efterfølgende GitHub-udgivelse publiceres inden for cirka en time uden endnu en pull request. Udgivelsens noter vises for ejere af træer, når de opdaterer. Forudgivelser publiceres ikke.

En udgivelse, der ikke kan bygges eller ikke består kontrollerne, springes over og forsøges ikke igen, så ret den med en ny udgivelse. `npm run check` kører de samme kontroller på din computer.

## Host dine egne plugins

Hvis du kun vil tilbyde plugins på din egen server, kan du f.eks. køre et spejl: et websted som `plugins.grampsweb.org` med dit eget udvalg af plugins. Pluginernes repositories skal stadig være offentlige. Se [README-filen til gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror) for at se, hvordan du opretter et, og [`pluginMirrors`](../../install_setup/frontend-config/#plugins) for at se, hvordan du bruger det.
