---
title: Brugerindstillinger
description: Sådan ændrer du din egen konto, adgangskode, loginmetoder, sprog, tema og slægtstræindstillinger i Gramps Web samt får et API-token.
---

Brugerindstillinger er tilgængelige via brugerikonet i den øverste applinje og derefter **Brugerindstillinger**. Siden er organiseret i sektioner, der kan foldes sammen. Ændringer træder i kraft med det samme, medmindre andet er angivet.

:::note
Ændringer i Brugerindstillinger påvirker kun din egen konto. Indstillinger, der påvirker alle brugere af træet, administreres under [Administrationsindstillinger](../../administration/settings/).
:::

## Konto

Omfatter dine profiloplysninger, legitimationsoplysninger og kontosikkerhed.

### Brugeroplysninger

Viser dit **brugernavn** og din aktuelle **brugerrolle** (f.eks. Gæst, Medlem, Redaktør). Disse oplysninger er skrivebeskyttede.

### Skift e-mail

Indtast en ny e-mailadresse, og klik på **Indsend** for at opdatere den adresse, der er knyttet til din konto. E-mailadressen bruges til nulstilling af adgangskoder og (hvis det er konfigureret) meddelelser.

### Skift adgangskode

Indtast din nuværende adgangskode og en ny adgangskode, og klik derefter på **Indsend**. Du forbliver logget ind på den aktuelle enhed, mens dine sessioner på andre enheder og i andre browsere afsluttes inden for 15 minutter. Hvis du har glemt din nuværende adgangskode, skal du i stedet bruge linket **Glemt adgangskode** på login-siden.

Denne sektion er skjult, hvis serveren kun tillader login via en ekstern udbyder (se [OIDC-godkendelse](../../install_setup/oidc/)).

### Tilknyttede loginmetoder

Hvis din server tilbyder single sign-on (se [OIDC-godkendelse](../../install_setup/oidc/)), kan du knytte en konto fra en udbyder, f.eks. Google eller din organisations login, til din Gramps Web-konto. Du kan derefter logge ind med denne udbyder og komme ind på din eksisterende konto med din rolle og dine redigeringer. Denne sektion vises kun, når single sign-on er aktiveret, og serveren understøtter tilknytning (Gramps Web API 3.24 og nyere).

Hvis du vil knytte en konto, skal du klikke på **Tilknyt med** og udbyderens navn, logge ind hos udbyderen, hvorefter du føres tilbage til dine indstillinger. Hvis du ikke har logget ind for nylig, bliver du først bedt om at logge ind igen.

En udbyderkonto kan kun knyttes til én Gramps Web-konto. Hvis du ser "Dette login er allerede knyttet til en anden konto", er det knyttet et andet sted, f.eks. til en konto, der blev oprettet, da du første gang loggede ind med denne udbyder. En administrator kan slette den anden konto, hvorefter du kan knytte den til din konto.

Hvis du vil fjerne tilknytningen til en konto, skal du klikke på **Fjern tilknytning**. Hvis det er din sidste tilknyttede loginmetode, skal du også indtaste din adgangskode, så du stadig kan logge ind bagefter. Hvis din konto blev oprettet via single sign-on, og du aldrig har indstillet en adgangskode, skal du bruge **Glemt adgangskode** på login-siden for at indstille en først (dette kræver, at serveren kan sende e-mails). Hvis serveren kun tillader login via en udbyder, kan tilknytningen til den sidste konto ikke fjernes.

### Adgangstokens

Viser de tokens, der giver andre programmer begrænset adgang til din konto, f.eks. [Gramps Web Sync-tilføjelsen](../../administration/sync/) på hver af dine computere. Hvis du mister en enhed eller ikke længere bruger et program, skal du klikke på **Tilbagekald** for at afslutte dets adgang.

## Udseende

Styrer visningsindstillinger, der er gemt på din enhed.

### Sprog

Vælg sproget til Gramps Web-grænsefladen. Sprogindstillingen gemmes i browserens lokale lager og gælder kun for den aktuelle enhed.

### Datoformat

Vælg, hvordan datoer vises (Gramps Web API 3.27 eller nyere). De tilgængelige formater afhænger af sproget, så hvis du ændrer sproget, nulstilles formatet til standarden `YYYY-MM-DD`. Nogle få datoer, f.eks. datoer for adresser, vises altid i standardformatet.

Ligesom sproget gælder datoformatet kun for den aktuelle enhed.

### Tema

Vælg mellem:

- **System** – følger operativsystemets indstilling for lyst/mørkt tema (standard)
- **Lyst** – brug altid det lyse tema
- **Mørkt** – brug altid det mørke tema

Temaindstillingen gemmes i browserens lokale lager.

### Indstillinger for slægtstræ

#### Standardvisning for slægtstræ

Angiver, hvilken diagramtype der åbnes som standard, når du navigerer til siden [Slægtstræ](../tree/). Mulighederne er Stamtræ, Efterkommertræ, Timeglasdiagram, Relationsdiagram, Viftekort og Levetider.

Denne indstilling gemmes i browserens lokale lager.

## Plugins

Hvis ejeren af dit træ har installeret [plugins](../../administration/plugins/), vises de under **Indstillinger > Plugins**. Et plugin kører kun for dig, når du aktiverer **Indlæs**, separat i hver browser. Det kan derefter se og ændre alt, hvad du selv kan se og ændre.

## Udviklerværktøjer

### API-token

Kopierer dit aktuelle sessionstoken til udklipsholderen. Tokenet kan bruges til at godkende direkte mod REST-API'et, f.eks. i den interaktive Swagger-brugerflade, der leveres af din Gramps Web-instans på `/api/swagger-ui`.

Klik på **Start Swagger** for at åbne Swagger-brugerfladen i en ny fane med din session allerede tilgængelig.

:::note
Sessionstokenet er kortvarigt. Kopiér det umiddelbart før du bruger det i Swagger, da det kan udløbe.
:::
