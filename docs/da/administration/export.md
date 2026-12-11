---
title: Eksportér data
description: Sådan eksporterer du et slægtstræ fra Gramps Web som Gramps XML, GEDCOM eller andre formater og downloader alle mediefiler.
---

På eksportsiden kan du downloade slægtstræets data i forskellige formater samt et arkiv med alle mediefiler.

## Eksportér slægtstræet som Gramps XML

Hvis du vil hente en kopi af slægtstræets data, skal du åbne eksportsiden i Gramps Web og vælge Gramps XML-formatet. Klik på **Generér** for at oprette filen og på **Download**, når den er klar. For et stort træ kan det tage et stykke tid at generere filen. Du kan forlade siden imens og downloade filen senere fra dens post i [notifikationerne](../../user-guide/notifications/).

Bemærk, at hvis din Gramps Web-bruger ikke har tilladelse til at se private poster, vil eksporten ikke indeholde private poster.

## Sikkerhedskopiér dit slægtstræ

Se [Sikkerhedskopiér og gendan](../backups/) for komplette sikkerhedskopier af træet – inklusive dets indstillinger og brugere. En Gramps XML-eksport kan fungere som en sikkerhedskopi af slægtstræets data alene og kan gendannes via [Gendan fra sikkerhedskopi](../backups/#restore-from-backup).

## Del dit slægtstræ med brugere af andre slægtsforskningsprogrammer

Når deling af slægtsforskningsdata som Gramps XML ikke er mulig, kan du også eksportere en GEDCOM-fil. Bemærk, at denne ikke egner sig som sikkerhedskopi af dit Gramps Web-træ.

Vælg **GEDCOM 7**, hvis det andet program kan importere det, og ellers **GEDCOM 5.5.1** – det kan næsten alle slægtsforskningsprogrammer. Efter en GEDCOM 7-eksport viser siden data, som ikke kunne skrives til filen.

GEDCOM-filen refererer til dine mediefiler, men indeholder dem ikke. Hvis du også vil overføre dem, skal du oprette et [mediearkiv](#back-up-your-media-files).

## Sikkerhedskopiér dine mediefiler

Hvis du vil sikkerhedskopiere dine mediefiler, kan du oprette og downloade et ZIP-arkiv med alle mediefiler på eksportsiden.

Bemærk, at dette især for store træer kan være en ressourcekrævende handling for serveren og kun bør udføres, hvis det er absolut nødvendigt. Derfor er antallet af mediearkiver, der kan oprettes, begrænset (som standard til ét pr. time). Hvis du når grænsen, vises det i fejlmeddelelsen.

En bedre mulighed for regelmæssigt at sikkerhedskopiere dine mediefiler er at bruge [Gramps Web Sync-tilføjelsen](../sync/) (som ikke selv er en sikkerhedskopieringsløsning) og oprette trinvise sikkerhedskopier på din lokale computer.

I begge tilfælde vil eksporten ikke indeholde filer fra private medieobjekter, hvis din Gramps Web-bruger ikke har tilladelse til at se private poster.

## Flyt til en anden Gramps Web-instans

Gramps Web låser dig ikke fast til en bestemt udbyder, og du kan altid flytte til en anden Gramps Web-instans uden at miste data og uden at have direkte adgang til nogen af serverne.

Følg disse trin for at gennemføre en fuld migrering (forudsat at du har tilladelser som treejer):

1. Gå til eksportsiden, og eksportér dit træ som en Gramps XML-fil (`.gramps`). Hvis du bruger [Sync-tilføjelsen](../sync/), kan du også generere eksporten i Gramps Desktop.
2. Generér og download et mediearkiv på eksportsiden. Hvis du bruger [Sync-tilføjelsen](../sync/), kan du også blot ZIP-komprimere din lokale Gramps-medie-mappe.
3. Gå til Indstillinger > Administration > Administrér brugere, og klik på knappen "Eksportér brugeroplysninger". Der downloades en JSON-fil.
4. Åbn [importsiden](../import/) i den nye Gramps Web-instans. Importér `.gramps`-filen, som blev eksporteret i trin 1.
5. Upload mediearkivet (ZIP) under [Importér mediefiler](../import-media/) på importsiden i den nye Gramps Web-instans.
6. Gå til Indstillinger > Administration > Administrér brugere i den nye Gramps Web-instans. Klik på knappen "Importér brugerkonti", og upload JSON-filen, der blev downloadet i trin 3.

Bemærk, at selvom dine brugerkonti migreres, skal alle dine brugere angive nye adgangskoder ved at bruge linket "glemt adgangskode", eftersom adgangskoder gemmes i krypteret form og ikke kan eksporteres.
