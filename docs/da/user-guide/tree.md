---
title: Slægtstræ
description: 'Sådan får du vist og navigerer i de interaktive diagrammer over Gramps Webs slægtstræ: anetræ, efterkommertræ, timeglasgraf, relationsgraf, viftediagram og levetider.'
---

Siden Slægtstræ er tilgængelig fra sidebjælken og viser interaktive diagrammer centreret omkring en valgt person. Der er seks diagramtyper tilgængelige via faner øverst på siden.

## Valg af startperson

Alle diagrammer starter med den person, der aktuelt er valgt i træet (vist på værktøjslinjen). Den aktuelt centrerede person fremhæves med en slagskygge. Brug knappen **Hjemmeperson** til at springe tilbage til din hjemmeperson, eller knappen **Tilbage** for at vende tilbage til den tidligere viste person. Hvis du klikker på en persons kort i et diagram, centreres diagrammet igen omkring denne person.

Hvis der ikke er angivet en hjemmeperson, tilbyder siden knappen **Angiv hjemmeperson**, så du kan søge efter og vælge en direkte. Hvis træet endnu ikke indeholder personer, får brugere med rollen Redaktør eller højere i stedet vist knappen **Ny person** – den første person, der oprettes i et tomt træ, bliver automatisk din hjemmeperson, så diagrammet vises med det samme.

## Diagramtyper

### Anetræ

Et anediagram, der viser den valgte persons aner. Forældre vises til venstre (eller højre, afhængigt af layoutet), bedsteforældre længere ude og så videre.

### Efterkommertræ

Viser den valgte persons efterkommere – børn, børnebørn og så videre.

### Timeglasgraf

Kombinerer aner oven over og efterkommere neden under den valgte person i én visning.

### Relationsgraf

Viser den valgte person med sine slægtninge i alle retninger op til den **Maksimale separationsgrad**, der er angivet i [præferencerne](#chart-preferences).

Hvis du vil se, hvordan to personer er beslægtede, skal du vælge den anden person med knappen **Forbindelse til en anden person** på værktøjslinjen. Diagrammet viser derefter kun personerne på de korteste kæder af familierelationer mellem de to, inklusive relationer gennem ægteskab. **Kun blodsbeslægtede** begrænser dem til relationer gennem fødsel, så adoptiv-, sted- og plejeforhold også udelades. På en persons side er relationen til din hjemmeperson et link til dette diagram. Begge kræver Gramps Web API 3.27 eller nyere.

Hvert par forbindes af en lille familienode mellem de to partnere. Hold markøren over den, eller klik eller tryk på den, for at se familiens detaljer – såsom dato og sted for ægteskabet samt børnene – uden at forlade diagrammet. Knappen **Åbn** i forhåndsvisningen fører til familiens side. Noden for et par, der ikke er gift, har en stiplet omridslinje.

:::note
Den samme person kan forekomme mere end én gang i grafen – for eksempel når en person har været gift flere gange og optræder i flere familieenheder. Dette er tilsigtet og ikke en fejl.
:::

### Viftediagram

Et cirkulært anediagram. Aner stråler udad fra den valgte person i midten.

Hvis du også vil se personens partner og børn, skal du indstille **Viftediagramtype** i [præferencerne](#chart-preferences) til **2-vejs-viftediagram**. Hvis personen har flere familier eller flere børn, end der er plads til, åbner en fane ved siden af partneren eller børnene en menu, hvor du kan vælge.

Knappen **Farve** på værktøjslinjen farvelægger segmenterne efter en egenskab ved hver person: antallet af begivenheder eller noter, fødselsår, dødsår, alder, efternavn, religion eller anfrekvens (hvor ofte en person forekommer i diagrammet). Farvelægning efter efternavn bruger efternavnet fra personens fødenavn eller fra det primære navn, hvis der ikke findes et fødenavn. Hvis du vil fjerne farvelægningen, skal du rydde det chip, der viser den valgte farve.

### Levetider

Viser livet for den valgte person, dennes aner og dennes børn som bjælker på en fælles tidsakse, så du kan se, hvem der levede på samme tid.

- En bjælke toner ud, hvor en dato er usikker eller mangler, og `~` markerer en alder beregnet ud fra en sådan dato.
- En person, der blev født for mere end 100 år siden, behandles som død, selv hvis der ikke er registreret et dødsfald.
- Rullehjulet ruller gennem personerne. Hvis du vil zoome på tidsaksen, skal du holde Ctrl (eller Cmd) nede, mens du ruller, eller bruge zoomknapperne.

## Flytning til slægtninge og udvidelse af grene

I Anetræet og Viftediagrammet har den valgte person en chevronknap, der åbner en menu med dennes børn. I Efterkommertræet åbner den i stedet en menu med dennes forældre. Når du vælger en person fra menuen, centreres diagrammet omkring personen.

I Anetræet, Efterkommertræet og Timeglasgrafen har personer ved kanten af diagrammet, hvis forældre eller børn ikke vises, en chevron på den side, hvor deres gren fortsætter. Hvis du klikker på den, tilføjes én generation til denne gren, mens den valgte person forbliver den samme. På denne måde kan du for eksempel se på alle bedsteforældre og derefter følge blot én linje længere tilbage. Udvidede grene nulstilles, når du vælger en anden person eller skifter til et andet diagram.

## Navigationskontroller

Alle diagramtyper deler en værktøjslinje med følgende knapper:

- **Hjemmeperson** – spring tilbage til din hjemmeperson
- **Tilbage** – gå tilbage til den tidligere centrerede person
- **Personoplysninger** – åbn den fulde profilside for den aktuelt centrerede person
- **Præferencer** – åbn en dialogboks for at justere diagramspecifikke visningsindstillinger (se nedenfor)

Alle diagrammer understøtter **panorering** (klik og træk) og, bortset fra [Levetider](#lifespans), **zoom** med rullehjulet eller ved at knibe.

## Diagrampræferencer

Dialogboksen **Præferencer** (tandhjulsikonet på værktøjslinjen) giver dig mulighed for at justere følgende indstillinger, afhængigt af diagramtypen:

- **Maksimalt antal anegenerationer** – hvor mange generationer af aner der skal vises
- **Maksimalt antal efterkommergenerationer** – hvor mange generationer af efterkommere der skal vises
- **Maksimal separationsgrad** – for Relationsgrafen, hvor mange familierelationer fra den valgte person der skal vises. Høje værdier kan gøre diagrammet langsomt at indlæse i store træer.
- **Maksimalt antal viste billeder** – begrænser de profilbilleder, der vises i diagrammet, af hensyn til ydeevnen
- **Navnevisningsformat** – styrer, hvordan navne vises på personkort

Klik på **Nulstil** for at gendanne standardindstillingerne eller på **Luk** for at anvende dine ændringer.

Indstillinger for diagrampræferencer gemmes i browserens lokale lager, så de bevares mellem sessioner på den samme enhed.

## Standarddiagramtype

Den diagramtype, der vises, når du første gang åbner siden Slægtstræ, kan konfigureres under [Brugerindstillinger](../settings/). Den gemmes i din browser, så du skal vælge den igen på andre enheder.

## Redigering af træet

Brugere med rollen Redaktør eller højere kan tilføje og sammenkæde personer direkte i Anetræet, Efterkommertræet, Timeglasgrafen og Relationsgrafen. Se [Redigering af slægtstræet](../tree-edit/) for flere oplysninger.
