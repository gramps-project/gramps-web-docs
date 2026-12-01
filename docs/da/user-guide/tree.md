---
title: Slægtstræ
description: 'Sådan får du vist og navigerer i de interaktive slægtstræsdiagrammer i Gramps Web: anetræ, efterkommertræ, timeglasgraf, relationsgraf og vifteoversigt.'
---

Siden Slægtstræ er tilgængelig fra sidepanelet og viser interaktive diagrammer centreret omkring en valgt person. Fem diagramtyper er tilgængelige via faner øverst på siden.

## Valg af startperson

Alle diagrammer tager udgangspunkt i den person, der aktuelt er valgt i træet (vist på værktøjslinjen). Den person, der aktuelt er i centrum, fremhæves med en skygge. Brug knappen **Hjemmeperson** for at gå tilbage til din hjemmeperson, eller knappen **Tilbage** for at vende tilbage til den person, du tidligere fik vist. Hvis du klikker på en persons kort i et diagram, centreres diagrammet igen omkring denne person.

Hvis der ikke er angivet nogen hjemmeperson, tilbyder siden en knap med teksten **Angiv hjemmeperson**, så du kan søge efter og vælge en direkte. Hvis træet endnu ikke indeholder personer, får brugere med rollen Redaktør eller højere i stedet vist en knap med teksten **Ny person** – den første person, der oprettes i et tomt træ, bliver automatisk din hjemmeperson, så diagrammet vises med det samme.

## Diagramtyper

### Anetræ

Et anediagram, der viser den valgte persons aner. Forældre vises til venstre (eller højre, afhængigt af layoutet), bedsteforældre længere ude osv.

### Efterkommertræ

Viser den valgte persons efterkommere – børn, børnebørn osv.

### Timeglasgraf

Kombinerer aner oven over og efterkommere neden under den valgte person i én visning.

### Relationsgraf

Viser relationsvejen mellem to personer. Den valgte person er det ene endepunkt; klik på en anden person i diagrammet for at angive det andet endepunkt og vise den korteste relationsvej mellem dem.

Hvert par forbindes af en lille familienode mellem de to partnere. Hold markøren over den, eller klik eller tryk på den, for at se familiens oplysninger – f.eks. vielsesdato og -sted samt børnene – uden at forlade diagrammet. Knappen **Åbn** i forhåndsvisningen fører til familiens side. Noden for et par, der ikke er gift, har en stiplet kontur.

:::note
Den samme person kan forekomme mere end én gang i grafen – f.eks. når en person har været gift flere gange og optræder i flere familieenheder langs vejen. Dette er tilsigtet og ikke en fejl.
:::

### Vifteoversigt

Et cirkulært anediagram. Anerne stråler udad fra den valgte person i midten.

Knappen **Farve** på værktøjslinjen farvelægger segmenterne efter en egenskab for hver person: antallet af hændelser eller noter, fødselsår, dødsår, alder, efternavn, religion eller anfrekvens (hvor ofte en person vises i diagrammet). Farvelægning efter efternavn bruger efternavnet fra personens fødselsnavn eller det primære navn, hvis der ikke findes et fødselsnavn. Hvis du vil fjerne farvelægningen, skal du rydde den chip, der viser den valgte farve.

## Gå til slægtninge og udvidelse af grene

I Anetræet og Vifteoversigten har den valgte person en chevronknap, der åbner en menu med personens børn. I Efterkommertræet åbner den i stedet en menu med personens forældre. Hvis du vælger en person i menuen, centreres diagrammet omkring denne person.

I Anetræet, Efterkommertræet og Timeglasgrafen har personer i kanten af diagrammet, hvis forældre eller børn ikke vises, en chevron på den side, hvor deres gren fortsætter. Hvis du klikker på den, tilføjes én generation mere til den pågældende gren, mens den valgte person forbliver den samme. På den måde kan du f.eks. se alle bedsteforældre og derefter følge kun én linje længere tilbage. Udvidede grene nulstilles, når du vælger en anden person eller skifter til et andet diagram.

## Navigationsknapper

Alle diagramtyper har en fælles værktøjslinje med følgende knapper:

- **Hjemmeperson** – gå tilbage til din hjemmeperson
- **Tilbage** – gå tilbage til den person, der tidligere var i centrum
- **Personoplysninger** – åbn den fulde profilside for den person, der aktuelt er i centrum
- **Indstillinger** – åbn en dialogboks for at justere diagramspecifikke visningsindstillinger (se nedenfor)

Alle diagrammer understøtter **panorering** (klik og træk) og **zoom** (rullehjul eller knibning).

## Diagramindstillinger

Dialogboksen **Indstillinger** (tandhjulsikonet på værktøjslinjen) giver dig mulighed for at justere følgende indstillinger, afhængigt af diagramtypen:

- **Maks. antal anegenerationer** – hvor mange generationer af aner der skal vises
- **Maks. antal efterkommergenerationer** – hvor mange generationer af efterkommere der skal vises
- **Maks. grad af adskillelse** – for Relationsgrafen den maksimale vejlængde, der skal søges efter. Høje værdier kan gøre diagrammet langsomt at indlæse i store træer.
- **Maks. antal viste billeder** – begrænser de profilfotos, der vises i diagrammet, for at forbedre ydeevnen
- **Format for navnevisning** – styrer, hvordan navne vises på personkort

Klik på **Nulstil** for at gendanne standardindstillingerne eller på **Luk** for at anvende dine ændringer.

Indstillinger for diagrammer gemmes i browserens lokale lager, så de bevares mellem sessioner på den samme enhed.

## Standarddiagramtype

Den diagramtype, der vises, når du først åbner siden Slægtstræ, kan konfigureres i [Brugerindstillinger](../settings/). Den valgte standard gælder på alle dine enheder.

## Redigering af træet

Brugere med rollen Redaktør eller højere kan tilføje og sammenkæde personer direkte fra Anetræet. Se [Redigering af slægtstræet](../tree-edit/) for flere oplysninger.
