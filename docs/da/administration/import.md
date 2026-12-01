---
title: Importér data
description: Sådan importerer du et slægtstræ til Gramps Web fra GEDCOM, Gramps XML eller andre slægtsforskningsprogrammer, og sådan løser du almindelige importproblemer.
---

Du kan overføre et eksisterende slægtstræ til Gramps Web ved at uploade en fil, der er eksporteret fra et andet slægtsforskningsprogram, en onlinetjeneste eller Gramps Desktop.

Import har sin egen side, som er tilgængelig for ejere og administratorer af slægtstræet. Åbn den med **Importér slægtstræ** i sektionen **Data** under [Administrationsindstillinger](../settings/) (brugerikonet i den øverste applinje ▸ Administration). Mens slægtstræet stadig er tomt, fører knappen **Importér slægtstræ** i kortet "Kom godt i gang" på startsiden, i slægtstræet og i listerne også dertil.

## Hvilken fil skal du bruge

| Kommer fra | Eksportér dit træ som | Filtypenavn |
|---|---|---|
| Et andet slægtsforskningsprogram eller en onlinetjeneste | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| Et regneark | Gramps CSV | `.csv` |
| En adressebog | vCard | `.vcf` |

GEDCOM er det almindelige udvekslingsformat, som næsten alle slægtsforskningsprogrammer og onlinetjenester kan eksportere. Se efter en indstilling som "Eksportér" eller "Download" i dit program eller på webstedet, og vælg GEDCOM, hvis du får tilbudt flere formater. Gramps Wiki-siden [Importér fra et andet slægtsforskningsprogram](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) indeholder oplysninger om bestemte programmer.

Hvis du bruger Gramps Desktop, skal du vælge Gramps XML (`.gramps`) i stedet for GEDCOM. Det indeholder alle Gramps-data uden tab, og dine online- og offlinetræer beholder de samme identifikatorer, så de kan [synkroniseres](../sync/). Se [Hvis du kommer fra Gramps Desktop](#coming-from-gramps-desktop) nedenfor.

## Importér en slægtstræsfil

1. Åbn importsiden som beskrevet ovenfor.
2. Under "Importér slægtstræ" skal du vælge din fil og klikke på **Importér**. Uploadforløbet vises.
3. Filen læses først, og en dialogboks med "Bekræft import" viser, hvor mange objekter den indeholder (personer, familier, begivenheder, steder osv.), samt importørens [rapport](#the-import-report), hvis der er en. Der er endnu ikke blevet føjet noget til dit slægtstræ. Kontrollér, at antallene ser rimelige ud, og klik derefter på **Importér** for at fortsætte eller på **Annuller** for at afbryde uden at ændre noget. Hvis dit slægtstræ allerede indeholder personer, advarer dialogboksen om, at import af de samme data igen opretter dubletter.
4. Importen kører i baggrunden, og der vises en statusindikator. Når dataene er importeret, opdateres søgeindekset, hvilket kan tage noget tid for et stort slægtstræ. Hvis importen mislykkes, vises årsagen.
5. Hvis slægtstræet endnu ikke har en hjemmeperson, får du mulighed for at vælge en.

Når importen er færdig, skal du kontrollere resultatet: sammenlign antallet af personer i panelet **Statistik** på startsiden med antallet i dit gamle program, og åbn en familie, du kender godt, for at se, om forældre, børn, datoer og steder er kommet med som forventet. Hvis filen henviser til fotos eller andre mediefiler, skal du tilføje dem bagefter under [Importér mediefiler](../import-media/) på samme side.

:::caution
En almindelig import er rent tilføjende: Den opretter altid nye objekter og opdaterer eller sletter aldrig eksisterende, heller ikke objekter, der allerede findes i dit slægtstræ med samme Gramps-id eller handle. Hvis du importerer den samme fil to gange – eller importerer en fil, der overlapper med data, som allerede findes i slægtstræet – bliver hvert matchende objekt duplikeret i stedet for flettet eller sprunget over.

Hvis du har brug for at hente ændringer, der er foretaget et andet sted, ind i et slægtstræ, som allerede er importeret, skal du i stedet bruge [Gendan fra sikkerhedskopi](../backups/#restore-from-backup), som erstatter slægtstræet, så det svarer til den uploadede fil, i stedet for at føje noget til det. Dette kræver en Gramps XML-fil eller en Gramps Web-sikkerhedskopi.
:::

## Importeringsrapporten

Importører rapporterer, hvad de ikke kunne importere fuldstændigt, f.eks. GEDCOM-linjer, de ikke forstod, henvisninger til poster, der mangler i filen, eller et forældet filformat. Rapporten vises under **Rapport**, både i bekræftelsesdialogboksen og efter importen. Læs den, før du bekræfter: Den forklarer ofte problemer, som du ellers først ville opdage senere i slægtstræet.

Ikke alle meddelelser er et problem – mange GEDCOM-filer indeholder programspecifikke data, som rapporteres, men gemmes, se [Programs­pecifikke data](#program-specific-data). Brug knapperne ved siden af rapporten til at kopiere den eller downloade den som en tekstfil, f.eks. for at bede om hjælp i [forummet](../../help/help/).

## Brugsbegrænsninger

Serveradministratoren kan angive grænser for dit slægtstræ (se [Serverkonfiguration](../../install_setup/configuration/)). Øverst i sektionen **Data** vises det aktuelle forbrug i forhold til disse grænser:

- **Personer** – antallet af personobjekter i slægtstræet sammenlignet med den konfigurerede maksimumgrænse (∞ hvis ubegrænset)
- **Medielager** – den samlede størrelse af uploadede mediefiler sammenlignet med den konfigurerede lagerkvote (∞ hvis ubegrænset)

En import, der ville overskride grænsen for antallet af personer, afvises som helhed.

## GEDCOM-filer

Både GEDCOM 5.5.1- og GEDCOM 7-filer kan importeres. Der er nogle få ting, du skal være opmærksom på.

### Tegnkodning

En GEDCOM 5.5.1-fil angiver sin tegnkodning i headeren. UTF-8-, UTF-16-, ANSEL- og Windows-kodninger (ANSI) understøttes. Hvis navne med accenter eller andre specialtegn ser forkerte ud efter importen (f.eks. `MÃ¼ller` i stedet for `Müller`), blev filen sandsynligvis eksporteret med en anden kodning end den, den angiver. Eksportér filen igen fra dit gamle program, og vælg UTF-8, hvis du får mulighed for at vælge, og [start forfra](#starting-over).

GEDCOM 7-filer skal altid være kodet som UTF-8; andre filer afvises med fejlen "Ugyldig GEDCOM-fil".

### Programs­pecifikke data

Mange programmer tilføjer deres egne udvidelser til GEDCOM, som andre programmer ikke forstår. Gramps sletter ikke sådanne data uden videre: Linjer, som programmet ikke kan fortolke, samles i en note af typen "GEDCOM-import", der knyttes til den person, familie eller det andet objekt, de hører til. Gennemgå disse noter for at se, om noget vigtigt ikke blev overført.

### Mediefiler

En GEDCOM-fil indeholder henvisninger til mediefiler (f.eks. fotos eller scannede dokumenter), men ikke selve filerne. Efter importen findes medieobjekterne i dit slægtstræ, men deres filer mangler, hvilket vises under [Status for mediefiler](../import-media/#media-file-status). Se [Importér mediefiler](../import-media/) for at tilføje filerne.

## Hvis du kommer fra Gramps Desktop

Hvis du bruger Gramps Desktop, er der to trin til at forberede din database og sikre, at alt fungerer problemfrit fremover.

1. Kontrollér og reparér databasen
    - Valgfrit: Opret en sikkerhedskopi af databasen ved at eksportere til Gramps XML
    - Kør værktøjet [Kontrollér og reparér database](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database). Det løser nogle interne uoverensstemmelser, som kan føre til problemer i Gramps Web.
2. Konvertér mediestier til relative stier
    - Brug Gramps Media Manager til at [konvertere alle mediestier fra absolutte til relative](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Bemærk, at mediefiler uden for din Gramps-mediebiblioteksmappe ikke vil fungere korrekt ved synkronisering med Gramps Web, selv med relative stier.

Eksportér derefter dit slægtstræ til Gramps XML (`.gramps`), importér det som beskrevet ovenfor, og [upload dine mediefiler](../import-media/). Hvis du vil fortsætte med at arbejde på det samme slægtstræ på din computer og på nettet, skal du bruge tilføjelsesprogrammet [Gramps Web Sync](../sync/).

### Hvorfor understøttes Gramps XML-pakker ikke?

Selvom Gramps XML (`.gramps`) er det foretrukne format til import af data, understøttes Gramps XML-*pakker* (`.gpkg`) ikke af Gramps Web. Det skyldes, at import- og eksportrutinerne for mediefiler ikke er egnede til brug på en webserver.

## Almindelige problemer

**"Ikke-understøttet format".** Kun de filtypenavne, der er angivet [ovenfor](#which-file-to-use), kan importeres. Hvis dit program eller din onlinetjeneste gav dig et ZIP-arkiv, skal du pakke det ud og uploade `.ged`-filen indeni.

**Alt vises to gange.** Den samme fil blev importeret to gange. Da importer aldrig fletter data, skal du [starte forfra](#starting-over).

**Forvrængede specialtegn.** Se [Tegnkodning](#character-encoding).

**Fotos mangler.** Se [Importér mediefiler](../import-media/).

### Start forfra

Hvis en import gik galt, eller hvis du vil rette noget i dit gamle program og importere igen, skal du først tømme slægtstræet ved hjælp af [Slet alle objekter](#delete-all-objects) og derefter importere den rettede fil. Bemærk, at dette også sletter alle ændringer, du har foretaget i Gramps Web siden importen.

### Slet alle objekter

:::danger
Sletning af objekter er **uigenkaldelig**. Opret en [sikkerhedskopi](../backups/), før du fortsætter.
:::

**Slet alle objekter** findes i sektionen **Farezone** under [Administrationsindstillinger](../settings/). Når du klikker på **Slet**, åbnes en dialogboks, hvor du kan vælge at slette:

- **Alle objekter** – rydder slægtstræet fuldstændigt
- **Bestemte objekttyper** – f.eks. kun begivenheder eller kun medieobjekter

Du bliver bedt om at godkende igen (logge ind igen) for at bekræfte handlingen. Sletningen kører som en baggrundsopgave, og der vises en statusindikator.

:::caution
Sletning af kun et udvalg af objekttyper (i stedet for alle objekter på én gang) kan tage meget lang tid for store slægtstræer, da serveren skal kontrollere og opdatere alle relationer mellem objekter.
:::
