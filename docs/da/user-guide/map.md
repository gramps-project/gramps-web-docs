---
title: Kort
description: Sådan udforsker du stederne i dit slægtstræ på Gramps Webs kort med historiske kort, brugerdefinerede overlejringer og en tidsskyder.
---

Siden Kort viser alle steder i dit slægtstræ som interaktive markører på et geografisk kort. Du kan åbne den fra sidepanelet.

## Stedsmarkører

Kun steder, der har GPS-koordinater gemt i Gramps-databasen, vises på kortet. Steder uden koordinater udelades uden meddelelse. GPS-koordinater kan angives på siden med stedsdetaljer (redigér stedet, og udfyld felterne for breddegrad og længdegrad).

:::tip
Hvis mange af dine steder mangler på kortet, skal du åbne en side med stedsdetaljer og kontrollere, om breddegrad og længdegrad er angivet. Du kan tilføje eller rette koordinater direkte fra stedets redigeringsvisning.
:::

Hvert sted med koordinater vises som en markør. Når du klikker på en markør, åbnes et oversigtskort med stednavnet og de tilknyttede begivenheder og personer. Klik på stednavnet på kortet for at åbne siden med de fulde stedsdetaljer.

## Søgning

Søgefeltet øverst til venstre på kortet søger, mens du skriver, og grupperer resultaterne under tre overskrifter:

- **Steder** – steder i dit slægtstræ. Når du vælger et sted, flyttes kortet hen til det, og dets markør fremhæves.
- **Personer** – personer i dit slægtstræ. Når du vælger en person, skifter kortet til den personvisning, der er beskrevet [nedenfor](#følgning-af-en-person-på-kortet).
- **Eksterne** – steder fra [OpenStreetMap](https://www.openstreetmap.org/) overalt i verden. Når du vælger et sted, flyttes og zoomes kortet blot hen til stedet; det filtrerer eller ændrer ikke stederne i dit slægtstræ.

De eksterne resultater er også nyttige, når du tilføjer koordinater til et sted: Du kan slå stedet op her for at se, hvor det ligger, før du indtaster breddegrad og længdegrad.

## Følgning af en person på kortet

Når du vælger en person – fra kortets søgefelt eller med knappen **Åbn på kort** på en persons detaljeside – vises de steder, der er knyttet til personens begivenheder – herunder begivenheder for personens familier, f.eks. vielser – forbundet med linjer i kronologisk rækkefølge. Små pile langs hver linje angiver bevægelsesretningen, så du kan følge en persons liv fra fødsel til død hen over kortet.

Steder på en side med stedsdetaljer har også en knap **Åbn på kort**, som åbner kortet centreret på det pågældende sted.

## Tidsskyder

Tidsskyderen nederst på siden filtrerer, hvilke stedsmarkører der vises, baseret på året for deres tilknyttede begivenheder:

- Træk håndtaget for at vælge et år.
- Kun steder, der er knyttet til begivenheder inden for det valgte tidsinterval, vises.
- Brug dette til at følge, hvor dine forfædre boede på et bestemt tidspunkt i historien.

## Kortlag

Med en knap til lagvælgeren (ikon med stablede lag, nederst til venstre) kan du vælge mellem to grundkort. Nedenunder vises dine egne kortlag under "Dine kort" (se [Brugerdefinerede kortoverlejringer](#brugerdefinerede-kortoverlejringer) og [Kortfiler for steder](#kortfiler-for-steder)) samt laget [Wikidata-bygninger](#wikidata-bygninger) under "Eksterne". Hvert lag kan slås til og fra.

Navnene på begge grundkort vises på det sprog, du har valgt i Gramps Web, hvis kortdataene har et navn på dette sprog, og ellers på det lokale navn.

### Grundkort

Standardlaget, der leveres af [OpenFreeMap](https://openfreemap.org) (Liberty-stil i lyst tema, mørk stil i mørkt tema). Dette er et moderne kort til generelle formål, der er velegnet til at finde steder.

### Historisk kort

Skifter grundkortet til [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM), et fællesskabsdrevet projekt, der kortlægger verden, som den så ud på forskellige tidspunkter – tænk på det som en historisk pendant til OpenStreetMap.

Når laget Historisk kort er aktivt, filtrerer tidsskyderen også selve kortfelterne: OHM gengiver kortet, som det så ud i det valgte år, så historiske grænser, stednavne og geografiske elementer vises i stedet for de moderne. Det gør det muligt at se både dine forfædres placering og den samtidige geografiske og politiske kontekst i én visning.

:::note
Dækningen i OpenHistoricalMap varierer efter region og periode. Områder eller tidsaldre med få bidrag kan have begrænsede historiske detaljer. Hvis du opdager manglende eller unøjagtige historiske data, kan du overveje at [bidrage til OpenHistoricalMap](https://www.openhistoricalmap.org) – det er et åbent fællesskabsprojekt, som alle kan redigere.
:::

## Brugerdefinerede kortoverlejringer

Ud over de indbyggede grundkort kan du omdanne et hvilket som helst scannet historisk kortbillede – gemt i Gramps som et **Medie**-objekt – til en brugerdefineret overlejring, der placeres på det aktuelle kort. Dette er nyttigt til scanninger af gamle byplaner, sognekort eller ejendomskort, som du vil sammenligne direkte med moderne eller historisk geografi.

### Georeferering af et billede

1. Åbn medieobjektet for det scannede kortbillede, og skift til redigeringstilstand.
2. Åbn fanen "Kort", og klik på **Redigér koordinater**. Dette åbner en georefereringsdialog med billedet ved siden af et kort.
3. Klik på **Vælg et punkt på kortet**, og klik derefter på den placering på kortet, som et punkt på billedet skal svare til. Billedet placeres på kortet første gang, så snart et punkt er valgt.
4. Brug skyderen **Skala** til at ændre billedets størrelse og skyderen **Gennemsigtighed** til at se grundkortet igennem det, mens du placerer det.
5. Klik på **Justér billedet**, og klik igen på kortet for at flytte billedet, så det markerede punkt flugter præcist.
6. Gentag trinnene for skala, gennemsigtighed og justering, indtil billedet passer med den underliggende geografi, og gem derefter.

Bag kulisserne gemmes billedets hjørnekoordinater i attributten `map:bounds` på medieobjektet.

### Visning af overlejringer på siden Kort

Når et medieobjekt er blevet georefereret på denne måde, bliver det automatisk tilgængeligt som et lag, der kan slås til og fra, på siden Kort. Åbn lagvælgeren (ikon med stablede lag, nederst til venstre) for at vise eller skjule hver overlejring uafhængigt af grundkortet. Overlejringer vises efter medieobjektets titel.

Hver overlejring har en skyder for gennemsigtighed under navnet, så du kan se grundkortet igennem den.

## Kortfiler for steder

Steder kan have kortfiler tilknyttet som medieobjekter – f.eks. grænser for et sogn, et distrikt eller en ejendom eller en rute. Der understøttes KML-filer (`.kml`), GeoJSON-filer (`.geojson`) og GPX-filer (`.gpx`).

Når du vælger et sted på kortet, tegnes dets kortfiler oven på kortet med de farver, der er gemt i filen, hvis den indeholder sådanne. Dette fungerer også for steder uden koordinater: Kortet zoomer i så fald ind på det område, som filerne dækker. Mens stedet er valgt, vises dets filer i lagvælgeren under "Dine kort", hvor du kan slå hver af dem fra.

Hvis du vil føje en kortfil til et sted, skal du føje den til stedets galleri ligesom enhver anden [mediefil](../media/).

## Wikidata-bygninger

Laget "Wikidata-bygninger" viser bygninger, der er registreret i [Wikidata](https://www.wikidata.org/), f.eks. kirker, gårde eller byhuse. Det er som standard slået fra og kan slås til i lagvælgeren under "Eksterne". Bygninger vises kun, når der er zoomet tilstrækkeligt langt ind på kortet. Når tidsskyderen er aktiv, vises kun bygninger, der eksisterede på det valgte tidspunkt.

Klik på en bygning for at se dens detaljer fra Wikidata, f.eks. hvornår den blev bygget eller revet ned, dens adresser, beboere og ejere.

### Gem en bygning som et sted

Brugere, der kan tilføje objekter, ser knappen **Gem som sted** i bygningens detaljer. Den åbner formularen til et nyt sted, som på forhånd er udfyldt med bygningens navn på dit sprog, en stedtype (`Farm` for gårde, ellers `Building`), dens koordinater og et link til Wikidata-elementet. Udfyld formularen, f.eks. ved at vælge det omgivende sted, og gem den.

Hvis et sted i dit træ ligger på samme placering som bygningen, hedder knappen i stedet **Åbn gemt sted**, og den viser det pågældende sted.

:::note
Serveradministratoren kan fjerne laget Wikidata-bygninger med indstillingen `mapWikidata` i [frontend-konfigurationen](../../install_setup/frontend-config/).
:::
