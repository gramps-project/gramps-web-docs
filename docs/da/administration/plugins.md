---
title: Plugins
description: Sådan installerer, opdaterer og fjerner treejere Gramps Web-plugins, og hvorfor hver bruger skal slå dem til.
---

Plugins udvider Gramps Web med yderligere funktioner. [Listen over plugins](../../plugins/) viser, hvad der er tilgængeligt. Treejere installerer dem til deres træ under **Indstillinger > Plugins**.

:::note[Plugins skal aktiveres på serveren]
Plugins er som standard slået fra. Hvis du ikke kan se **Plugins** i indstillingerne, skal den person, der driver din server, først indstille [`pluginsEnabled`](../../install_setup/frontend-config/#plugins). Dette kræver Gramps Web 26.12.0 eller nyere.
:::

## Før du installerer et plugin

Et plugin kører med de tilladelser, som den person, der bruger det, har: Det kan læse, ændre og slette alt, hvad personen kan, inklusive private poster.

Plugins er tredjepartssoftware, der udvikles uafhængigt af Gramps Web. En vedligeholder af Gramps Web gennemgår et plugin, før det vises på listen første gang, men ikke hver ny version. Installer kun plugins, du har tillid til; deres kildekode er linket på listen.

## Hver bruger slår plugins til

Når du installerer et plugin, bliver det tilgængeligt for alle i træet, men det kører kun for brugere, der accepterer det. Du accepterer det ved at installere det; alle andre skal slå **Indlæs** til under **Indstillinger > Plugins**.

Dette valg gælder for én browser, så det skal foretages igen på en anden enhed. Det gælder også for én version: efter en opdatering, der ændrer pluginets kode, skal brugerne slå **Indlæs** til igen.

Hvis du vil føje et plugins sider til hovedmenuen for alle, skal du slå **Vis i menu** til. Brugere, der ikke indlæser pluginet, kan ikke se dem.

## Opdateringer

Nye versioner installeres aldrig automatisk. Når der er en ny version, vises en **Opdater**-knap og versionsnoterne ved siden af det installerede plugin.

Hvis en version viser sig at være skadelig, kan vedligeholderne trække den tilbage. Gramps Web indlæser den derefter ikke længere og viser i stedet årsagen.

## Hvis et plugin ikke indlæses

- **Gramps Web leveres ikke via HTTPS.** Browsere leverer kun den funktion, der kontrollerer et plugins kode, på HTTPS-sider og på `localhost`, så plugins indlæses ikke på en adresse som `http://192.168.1.10:5055`. Se [Docker med Let's Encrypt](../../install_setup/lets_encrypt/) for én måde at konfigurere HTTPS på.
- **Du er logget ind som administrator.** Plugins kører aldrig med Admin-rollen, som har adgang til alle træer på serveren. Administratorer kan installere dem, men skal bruge en konto med rollen Ejer eller lavere for at bruge dem.
- **Serveren sender en Content Security Policy.** Den skal [tillade plugins](../../install_setup/frontend-config/#plugins).
