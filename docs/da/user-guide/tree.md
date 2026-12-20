---
title: Slægtstræ
description: 'Sådan får du vist og navigerer i de interaktive slægtstrædiagrammer i Gramps Web: stamtræ, efterkommertræ, timeglasgraf, relationsgraf, viftevisning og livsforløb.'
---

Siden Slægtstræ er tilgængelig fra sidepanelet og viser interaktive diagrammer centreret om en valgt person. Seks diagramtyper er tilgængelige via faner øverst på siden.

## Valg af startperson

Alle diagrammer starter med den person, der aktuelt er valgt i træet (vist på værktøjslinjen). Den aktuelt centrerede person fremhæves med en skygge. Brug knappen **Hjemmeperson** for at gå tilbage til din hjemmeperson, eller knappen **Tilbage** for at vende tilbage til den tidligere viste person. Hvis du klikker på en persons kort i et diagram, centreres diagrammet på denne person.

Hvis der ikke er angivet en hjemmeperson, viser siden en knap til **Angiv hjemmeperson**, så du kan søge efter og vælge en direkte. Hvis træet endnu ikke indeholder personer, får brugere med rollen Redaktør eller højere i stedet vist en knap til **Ny person** – den første person, der oprettes i et tomt træ, bliver automatisk din hjemmeperson, så diagrammet vises med det samme.

## Diagramtyper

### Stamtræ

Et anetavlediagram, der viser den valgte persons aner. Forældrene vises til venstre (eller højre, afhængigt af layoutet), bedsteforældrene længere ude og så videre.

### Efterkommertræ

Viser den valgte persons efterkommere – børn, børnebørn og så videre.

### Timeglasgraf

Kombinerer aner oven over og efterkommere under den valgte person i en enkelt visning.

### Relationsgraf

Viser den valgte person med vedkommendes slægtninge i alle retninger, op til den **Maksimale separationsgrad**, der er angivet i [indstillingerne](#chart-preferences).

Hvis du vil se, hvordan to personer er beslægtede, skal du vælge den anden person med knappen **Forbindelse til en anden person** på værktøjslinjen. Diagrammet viser derefter kun personerne på de korteste kæder af familierelationer mellem de to, inklusive forbindelser gennem ægteskab. **Kun blodsbeslægtede** begrænser dem til forbindelser gennem fødsel, så adoptiv-, sted- og plejeforhold også udelades. På en persons side er relationen til din hjemmeperson et link til dette diagram. Begge kræver Gramps Web API 3.27 eller nyere.

Hvert par forbindes af en lille familienode mellem de to partnere. Hold markøren over den, eller klik eller tryk på den, for at se familiens oplysninger – f.eks. dato og sted for ægteskabet samt børnene – uden at forlade diagrammet. Knappen **Åbn** i forhåndsvisningen fører til familiens side. Noden for et par, der ikke er gift, har en stiplet omridslinje.

:::note
Den samme person kan vises mere end én gang i grafen – f.eks. når en person har været gift flere gange og optræder i flere familieenheder. Dette er tilsigtet og ikke en fejl.
:::

### Viftediagram

Et cirkulært anetavlediagram. Anerne stråler udad fra den valgte person i midten.

Hvis du også vil se personens partner og børn, skal du indstille **Viftediagramtype** i [indstillingerne](#chart-preferences) til **2-vejs viftediagram**. Hvis personen har flere familier eller flere børn, end der er plads til, åbner en fane ved siden af partneren eller børnene en menu, hvor du kan vælge.

Knappen **Farve** på værktøjslinjen farvelægger segmenterne efter en egenskab ved hver person: antallet af begivenheder eller noter, fødselsår, dødsår, alder, efternavn, religion eller anfrekvens (hvor ofte en person vises i diagrammet). Farvelægning efter efternavn bruger efternavnet fra personens fødenavn eller fra det primære navn, hvis der ikke findes et fødenavn. Fjern farvelægningen ved at rydde det mærke, der viser den valgte farve.

### Livsforløb

Viser den valgte persons, deres aners og deres børns liv som søjler på en fælles tidsakse, så du kan se, hvem der levede samtidig.

- En søjle toner ud, hvor en dato er usikker eller mangler, og `~` markerer en alder, der er beregnet ud fra en sådan dato.
- En person, der blev født for mere end 100 år siden, behandles som død, selv hvis der ikke er registreret et dødsfald.
- Rullehjulet ruller gennem personerne. Zoom tidsaksen ved at holde Ctrl (eller Cmd) nede, mens du ruller, eller brug zoomknapperne.

## Gå til slægtninge og udvidelse af grene

I Stamtræet og Viftediagrammet har den valgte person en chevronknap, der åbner en menu med personens børn. I Efterkommertræet åbner den i stedet en menu med personens forældre. Hvis du vælger en person i menuen, centreres diagrammet på vedkommende.

I Stamtræet, Efterkommertræet og Timeglasgrafen har personer ved diagrammets kant, hvis forældre eller børn ikke vises, en chevron på den side, hvor deres gren fortsætter. Hvis du klikker på den, føjes der en generation til denne gren, mens den valgte person forbliver den samme. På den måde kan du f.eks. se alle bedsteforældre og derefter følge kun én linje længere tilbage. Udvidede grene nulstilles, når du vælger en anden person eller skifter til et andet diagram.

## Navigationskontroller

Alle diagramtyper deler en værktøjslinje med følgende knapper:

- **Hjemmeperson** – gå tilbage til din hjemmeperson
- **Tilbage** – gå tilbage til den tidligere centrerede person
- **Personoplysninger** – åbn den fulde profilside for den aktuelt centrerede person
- **Indstillinger** – åbn en dialogboks, hvor du kan justere diagramspecifikke visningsindstillinger (se nedenfor)

Alle diagrammer understøtter **panorering** (klik og træk) og, bortset fra [Livsforløb](#lifespans), **zoom** med rullehjulet eller ved at knibe.

## Diagramindstillinger

Dialogboksen **Indstillinger** (tandhjulsikonet på værktøjslinjen) giver dig mulighed for at justere følgende indstillinger, afhængigt af diagramtypen:

- **Maksimalt antal anegenerationer** – hvor mange generationer af aner der skal vises
- **Maksimalt antal efterkommergenerationer** – hvor mange generationer af efterkommere der skal vises
- **Maksimal separationsgrad** – for Relationsgrafen, hvor mange familierelationer fra den valgte person der skal vises. Høje værdier kan gøre diagrammet langsomt at indlæse i store træer.
- **Maksimalt antal viste billeder** – begrænser profilbilleder, der vises i diagrammet, af hensyn til ydeevnen
- **Navnevisningsformat** – styrer, hvordan navne vises på personkort

Klik på **Nulstil** for at gendanne standardindstillingerne eller på **Luk** for at anvende dine ændringer.

Indstillinger for diagrammer gemmes i browserens lokale lager, så de bevares mellem sessioner på den samme enhed.

## Standarddiagramtype

Den diagramtype, der vises, når du åbner siden Slægtstræ første gang, kan konfigureres i [Brugerindstillinger](../settings/). Din valgte standard gælder på alle dine enheder.

## Redigering af træet

Brugere med rollen Redaktør eller højere kan tilføje og sammenkæde personer direkte fra Stamtræet. Se [Redigering af slægtstræet](../tree-edit/) for flere oplysninger.
