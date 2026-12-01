---
title: Lister
description: Sådan sorterer, filtrerer, sletter, tagger og sammenfletter du objekter i listevisningerne i Gramps Web, herunder avancerede og gemte filtre.
---

Alle objekttyper i Gramps Web har en listevisning: Personer, Familier, Begivenheder, Steder, Kilder, Citater, Arkiver, Noter og Medier. De fungerer alle på samme måde og deler de samme værktøjer til sortering, filtrering og massevis af redigeringer.

## Sortering og sideinddeling

Klik på en kolonneoverskrift for at sortere efter den pågældende kolonne; klik på den igen for at vende rækkefølgen. Sorteringen udføres af serveren, så den gælder for hele listen og ikke kun for den side, du ser på.

Lange lister opdeles i sider. Brug sideinddelingskontrollerne nederst til at skifte mellem siderne.

På smalle skærme skifter tabellen automatisk til et kompakt layout, så listevisninger fortsat kan bruges på en telefon.

## Valg af kolonner

Klik på tandhjulsikonet yderst til højre på værktøjslinjen over listen for at åbne dialogboksen **Kolonner**. Markér eller fjern markeringen af en kolonne for at vise eller skjule den. **Nulstil** gendanner standardvalget for den pågældende liste.

Mindst én kolonne skal forblive synlig, så den sidste synlige kolonne kan ikke fravælges.

Ud over standardkolonnerne tilbyder hver liste en kolonne med **Tags** og, for brugere der kan se private poster, en kolonne med **Privatliv**, som viser en lås for hvert privat objekt. Hvis du tidligere har ændret kolonnevalget for en liste, tilføjes nye kolonner som **Tags** ikke automatisk; markér dem i dialogboksen.

Dit kolonnevalg huskes pr. objekttype og pr. slægtstræ. Det gemmes i din browser, så det er ikke synligt for andre brugere – men det følger dig heller ikke til en anden browser eller enhed.

## Filtrering

Klik på knappen **filter** for at åbne filterpanelet. Det tilbyder tre måder at filtrere på, som kan kombineres:

- **Færdige filtre** i sammenklappelige sektioner, der afhænger af objekttypen. For personer kan du for eksempel filtrere efter navn, fødselsår, dødsår, forskellige personlige egenskaber, antallet af tilknytninger, tags, og om et objekt er privat eller offentligt. Familier kan filtreres efter farens, morens eller et barns navn, kilder efter forfatter og steder og arkiver efter deres type.
- **Avanceret filter** – en betingelsesbygger til filtre, som de færdige filtre ikke kan udtrykke, beskrevet [nedenfor](#advanced-filter).
- **GOQL** – et tekstfelt til et udtryk i [Gramps Object Query Language](../goql/) med syntaksfremhævning. Skriv udtrykket, og tryk på Enter, eller klik på **Anvend**. Hvis udtrykket er ugyldigt, markeres feltet som en fejl. Et udtryk anvendes oven på de øvrige filtre.

Aktive filtre vises som chips på en række under værktøjslinjen. Fjern et enkelt filter ved at klikke på chippen's ryd-knap, eller brug **Ryd alle filtre** for at fjerne dem alle på én gang.

### Avanceret filter

Klik på **Avanceret filter** nederst i filterpanelet for at åbne betingelsesbyggeren. Dens betingelser er de filterregler, du kender fra Gramps Desktop, såsom "Personer med &lt;navnet&gt;" eller "Forfædre til &lt;person&gt;".

- Klik på **Tilføj betingelse** for at vælge en regel. Reglerne er grupperet i kategorier og kan søges frem efter navn eller beskrivelse.
- Udfyld regelens parametre. Hver parameter har et tilsvarende inputfelt, for eksempel et datofelt, en tagvælger eller en objektvælger til en person eller et sted.
- Vælg, hvordan betingelserne i en gruppe kombineres: **Alle betingelser**, **Enhver betingelse** eller – via menuen ved siden af dem – **Præcis én betingelse**.
- Klik på **Tilføj gruppe** for at tilføje en gruppe af betingelser i en anden gruppe med sin egen måde at kombinere dem på.
- Vælg **Ikke** på en betingelse eller gruppe for at invertere den.

Klik på **Anvend** for at filtrere listen.

De færdige filtre og det GOQL-udtryk, der er aktive, når du åbner byggeren, vises der som betingelser. Et GOQL-udtryk kan også tilføjes som sin egen betingelse, for eksempel for at kombinere flere udtryk med **Enhver betingelse**. Hvis det filter, du opbygger, kan udtrykkes med de færdige filtre, vises det sammen med dem efter anvendelsen. Ellers vises det som en enkelt chip med **Avanceret filter**, og filterpanelet tilbyder en **Rediger**-knap til at genåbne byggeren.

:::note
Regler, der henviser til brugerdefinerede filtre, som er gemt i Gramps Desktop, er ikke tilgængelige i byggeren. Reglerne vises på dit sprog med Gramps Web API 3.24 eller nyere.
:::

#### Gemte filtre

Hvis du vil genbruge et filter, du har opbygget, skal du klikke på **Gem** i betingelsesbyggeren og give det et navn. Hvis du gemmer under et eksisterende navn, erstattes det pågældende filter. **Gemte filtre** i byggeren viser de gemte filtre for den aktuelle objekttype; hvis du vælger et, indlæses det i byggeren, hvor du kan ændre det, før du klikker på **Anvend**.

Gemte filtre opbevares i din browser pr. slægtstræ og objekttype, så de er ikke tilgængelige for andre brugere eller på dine andre enheder.

Et gemt filter kan holde op med at fungere, når træet ændres, for eksempel hvis det henviser til en person, der siden er blevet slettet (objektvælgeren viser så "Ikke fundet"). Et sådant filter kan ikke anvendes eller gemmes, før betingelsen er rettet.

## Valg af objekter og massehandlinger

Brugere med redigeringstilladelser ser en **Vælg**-knap ved siden af filterknappen. Klik på den for at gå i valgtilstand, hvilket tilføjer et afkrydsningsfelt til hver række.

Markér de objekter, du ønsker, hvorefter en værktøjslinje vises med antallet af valgte objekter samt en **Handling**-rullemenu og en **Anvend**-knap.

Afkrydsningsfeltet i tabeloverskriften vælger alle objekter på den aktuelle side. Hvis flere objekter matcher de aktuelle filtre, tilbyder værktøjslinjen derefter **Vælg alle (N)**, som vælger alle N matchende objekter på tværs af alle sider. Hvis du fjerner markeringen af en række, ændrer siden eller filtrene eller forlader valgtilstanden, afsluttes dette valg.

### Slet

Vælg et eller flere objekter, vælg **Slet**, og klik på **Anvend**. En bekræftelsesdialog beder dig bekræfte og advarer om, at handlingen ikke kan fortrydes.

Sletning af mere end ti objekter kører som en baggrundsopgave. Dens status vises ved siden af knappen **Anvend** og i [Notifikationer](../notifications/), og listen genindlæses, når den er færdig.

:::tip
Sletninger registreres i [ændringshistorikken](../revisions/) ligesom alle andre ændringer, så en fejlagtig massesletning kan fortrydes ved at fortryde den tilsvarende transaktion.
:::

### Tags og privatliv

Handlingerne **Tilføj tag**, **Fjern tag** og **Privatliv** ændrer alle valgte objekter på én gang (kræver Gramps Web API 3.26 eller nyere):

- **Tilføj tag** tilføjer et eksisterende tag eller et nyt tag, som du opretter i dialogboksen.
- **Fjern tag** fjerner et tag fra de valgte objekter, der har det.
- **Privatliv** markerer de valgte objekter som private eller offentlige. Dette ændrer kun selve objekterne, ikke deres dele eller de poster, de linker til – se [Private poster](../privacy/).

Ligesom ved sletning kører redigering af mere end ti objekter som en baggrundsopgave. Ændringerne registreres i [ændringshistorikken](../revisions/) som én transaktion, så de kan fortrydes samlet.

### Sammenfletning

Vælg **præcis to** objekter, vælg **Sammenflet**, og klik på **Anvend**. En dialog spørger, hvilket af de to objekter der skal levere de primære data til det sammenflettede objekt; klik på det, du vil beholde som primært. Dataene fra det andet objekt flettes ind i det, og referencerne opdateres.

Sammenfletning er tilgængelig for personer, familier, begivenheder, steder, kilder og citater. Den er ikke tilgængelig for arkiver, noter og medieobjekter.

I medievisningen fungerer valg både i galleriet og listevisningen: i valgtilstand skifter et klik på en flise eller række dens valgte status. Medieobjekter kan ikke sammenflettes.

Hvis du vælger en handling uden et gyldigt valg – for eksempel en sammenfletning med kun ét valgt objekt – forklarer en dialog, hvad der kræves.
