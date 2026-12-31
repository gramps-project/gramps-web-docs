---
title: Plugins
description: Sådan installerer, opdaterer og fjerner træejere Gramps Web-plugins, og hvorfor hver bruger skal slå dem til.
---

Plugins udvider Gramps Web med yderligere funktioner. [Listen over plugins](../../plugins/) viser, hvad der er tilgængeligt. Træejere installerer dem til deres træ under **Indstillinger > Plugins**.

:::note[Hvis du ikke kan se Plugins i indstillingerne]
Den, der driver din server, kan have [slået plugins fra](../../install_setup/frontend-config/#plugins). Frem til Gramps Web 26.12.1 er de slået fra, medmindre `pluginsEnabled` er sat til `true`.
:::

## Før du installerer et plugin

Et plugin kører med tilladelserne for den person, der bruger det: Det kan læse, ændre og slette alt, hvad personen kan, inklusive private poster.

Plugins er tredjepartssoftware, der udvikles uafhængigt af Gramps Web. En vedligeholder af Gramps Web gennemgår et plugin, før det vises første gang på listen, men ikke hver ny version. Installer kun plugins, du har tillid til; kildekoden er linket på listen.

## Hver bruger slår plugins til

Installation af et plugin gør det tilgængeligt for alle i træet, men det kører kun for brugere, der accepterer det. Du accepterer det ved at installere det; alle andre skal slå **Indlæs** til under **Indstillinger > Plugins**.

Dette valg gælder for én browser, så det skal foretages igen på en anden enhed. Det gælder også for én version: Efter en opdatering, der ændrer pluginets kode, skal brugerne slå **Indlæs** til igen.

Hvis du vil føje et plugins sider til hovedmenuen for alle, skal du slå **Vis i menu** til. Brugere, der ikke indlæser pluginet, kan ikke se dem.

## Opdateringer

Nye versioner installeres aldrig automatisk. Når der er en ny version, vises en **Opdater**-knap og versionsnoterne ved siden af det installerede plugin.

Hvis en version viser sig at være skadelig, kan vedligeholderne trække den tilbage. Gramps Web indlæser den derefter ikke længere og viser i stedet årsagen.

## Hvis et plugin ikke indlæses

- **Gramps Web leveres ikke over HTTPS.** Browsere leverer kun den funktion, der kontrollerer et plugins kode, på HTTPS-sider og på `localhost`, så plugins indlæses ikke på en adresse som `http://192.168.1.10:5055`. Se [Docker med Let's Encrypt](../../install_setup/lets_encrypt/) for en måde at konfigurere HTTPS på.
- **Du er logget ind som administrator.** Plugins kører aldrig med Admin-rollen, som har adgang til alle træer på serveren. Administratorer kan installere dem, men skal bruge en konto med rollen Ejer eller en lavere rolle for at kunne bruge dem.
- **Serveren sender en Content Security Policy.** Den skal [tillade plugins](../../install_setup/frontend-config/#plugins).
