---
title: Sikkerhedskopiering og gendannelse
description: Sådan opretter, downloader og gendanner ejere af slægtstræer sikkerhedskopier af et slægtstræ, herunder dets indstillinger og brugere, i Gramps Web.
---

Ejere af slægtstræer kan oprette, downloade og gendanne sikkerhedskopier af slægtstræet i sektionen **Sikkerhedskopier** under [Administrationsindstillinger](../settings/).

En sikkerhedskopi indeholder slægtstræets data, herunder private poster, træets indstillinger og træets brugere. Mediefiler er ikke inkluderet; se [Sikkerhedskopiér dine mediefiler](../export/#back-up-your-media-files).

## Gemte sikkerhedskopier

Hvis serveradministratoren har angivet en mappe til sikkerhedskopier (`BACKUP_DIR`, se [Serverkonfiguration](../../install_setup/configuration/)), kan sikkerhedskopier gemmes på serveren. Ellers viser sektionen en meddelelse om, at lagring af sikkerhedskopier ikke er konfigureret, og kun gendannelse fra en uploadet fil er tilgængelig.

Klik på **Opret sikkerhedskopi...** for at oprette en sikkerhedskopi. Den oprettes som en baggrundsopgave og vises derefter på listen over gemte sikkerhedskopier sammen med datoen, antallet af personer og størrelsen. Serveren beholder kun de nyeste sikkerhedskopier (fem som standard) og sletter automatisk ældre sikkerhedskopier. Antallet af sikkerhedskopier, der kan oprettes pr. dag, er også begrænset.

For hver gemt sikkerhedskopi kan du:

- **Downloade** den som en `.tar`-fil, f.eks. for at gemme en kopi et andet sted.
- **Gendanne** den som beskrevet nedenfor.
- **Slette** den efter bekræftelse.

En sikkerhedskopi, der er oprettet med en nyere version af Gramps Web end den, der kører på serveren, er markeret med et advarselsikon og kan ikke gendannes.

## Gendan fra sikkerhedskopi

Gendanner slægtstræet fra en gemt sikkerhedskopi eller fra en uploadet fil. Hvis du vil gendanne en gemt sikkerhedskopi, skal du klikke på gendannelsesknappen ud for den. Hvis du vil gendanne fra en fil, skal du vælge en Gramps Web-sikkerhedskopi (`.tar`) eller en Gramps XML-fil (`.gramps`) og klikke på **Gendan**.

:::danger
Gendannelse af data erstatter eksisterende data destruktivt; det er ikke en sammenlægning. Alle eksisterende objekter, der ikke findes i sikkerhedskopien, slettes.
:::

For en Gramps Web-sikkerhedskopi viser en dialog, hvornår sikkerhedskopien blev oprettet, hvilket slægtstræ den gælder for, og med hvilken version, og lader dig vælge, hvilke dele der skal gendannes:

- **Data** – slægtstræets objekter
- **Træindstillinger** – indstillingerne på administrationssiden, f.eks. temafarver, appens titel og noten på startsiden
- **Brugere** – slægtstræets brugere

Klik på **Forhåndsvisning** for at se, hvad gendannelsen vil ændre. En Gramps XML-fil indeholder kun data, så for en sådan fil starter forhåndsvisningen med det samme. Du bliver bedt om at godkende dig igen, hvis din session ikke er tilstrækkeligt ny. Forhåndsvisningen kører som en baggrundsopgave og åbner, når den er færdig, en dialog, der opsummerer ændringerne pr. objekttype (personer, familier, begivenheder, steder, kildehenvisninger, kilder, arkiver, medieobjekter, noter, mærker) samt for træindstillinger og brugere, hvis de er valgt:

- **Tilføj** – objekter, der findes i sikkerhedskopien, men mangler i det aktuelle slægtstræ
- **Opdater** – objekter, der findes begge steder, men er forskellige
- **Slet** – objekter i det aktuelle slægtstræ, der ikke findes i sikkerhedskopien
- **Uændret** – objekter, der er identiske begge steder

Hvis nogen objekter vil blive slettet, advarer dialogen om antallet. Gennemgå oversigten, og klik derefter på **Gendan** for at anvende ændringerne eller på **Annuller** for at afbryde.

Efter gendannelsen vises de brugere, der blev tilføjet fra sikkerhedskopien. De får en tilfældig adgangskode og skal derfor nulstille deres adgangskode, før de kan logge ind. Brugere, der allerede findes på serveren, ændres aldrig. Medieobjekter, hvis filer mangler på serveren, vises også; upload dem via [Importér mediefiler](../import-media/).

:::note
Gendannelse af data gendanner kun objektdata og mediereferencer. Selve de binære mediefiler og træmetadata (standardperson, bogmærker, navnegrupper) påvirkes ikke.
:::

:::tip
Brug dette til at rulle et slægtstræ tilbage til en kendt, velfungerende sikkerhedskopi, f.eks. efter en fejlslagen import eller en uønsket masseændring.
:::

## Gramps XML som sikkerhedskopi

Hvis lagring af sikkerhedskopier ikke er tilgængelig, eller hvis du kun vil gemme en kopi af slægtstræets data, kan du [eksportere](../export/) slægtstræet som Gramps XML. En sådan fil kan også gendannes via [Gendan fra sikkerhedskopi](#restore-from-backup).

Bemærk, at hvis din Gramps Web-bruger ikke har tilladelse til at se private poster, vil eksporten ikke være en fuldstændig sikkerhedskopi, da den ikke vil indeholde private poster.
