---
title: Arbejde med DNA-match
description: Sådan indtaster, viser og redigerer du autosomale DNA-matchdata i Gramps Web, og hvordan du kontrollerer relationsestimater i forhold til dit slægtstræ.
---

DNA-match er DNA-segmenter, der stemmer overens mellem to personer, identificeret ved tilstedeværelsen af markører, såkaldte SNP'er (forkortelsen for single nucleotide polymorphisms, udtalt &ldquo;snips&rdquo;).

For at få disse data skal du have adgang til en DNA-test, der er uploadet til en matchdatabase, som gør det muligt at se data om DNA-segmentmatch (f.eks. MyHeritage, Gedmatch, FamilytreeDNA). Gramps Web udfører ikke selv matchningen, da programmet kun har adgang til de data, du uploader.

## Indtastning af DNA-matchdata

For at indtaste DNA-matchdata skal du have [redigeringstilladelser](../../install_setup/users/), da dataene gemmes som en note i Gramps-databasen. DNA-visningen, som er tilgængelig fra hovedmenuen, giver en praktisk måde at indtaste disse data i det korrekte format.

Hvis du vil indtaste et nyt match, skal du klikke på knappen + nederst til højre. I den dialogboks, der åbnes, skal du vælge de to personer. Bemærk, at &ldquo;First person&rdquo; og &ldquo;Second person&rdquo; behandles forskelligt: Matchet gemmes som en tilknytning fra den første til den anden person. Kun den første person kan vælges i DNA-matchvisningen og kromosombrowseren. Den første person er typisk den, hvis DNA-test du har adgang til, og den anden person er en fjernere slægtning.

Hvis den anden person ikke findes i databasen, skal du først oprette personen ved hjælp af knappen &ldquo;Create person&rdquo; øverst til højre i brugergrænsefladen. Når du har oprettet personen, kan du vende tilbage til DNA-matchvisningen og vælge den nyoprettede person.

Indsæt derefter rådataene i tekstfeltet. Dataene skal være en kommasepareret eller tabulatorsepareret tabel med match, som typisk indeholder kromosomnummeret, matchens start- og slutposition, antallet af SNP'er i matchet og matchens længde i centimorganer (cM). Du kan også trække og slippe en fil med matchdata ind i tekstfeltet.

Et minimalt eksempel på en sådan tabel er:

```csv
Chromosome,Start Location,End Location,Centimorgans,SNPs
6,6358001,18115715,19.6,7424
7,150135758,154205894,10.9,2816
```

Hvis formatet er gyldigt, vises en forhåndsvisning neden under tekstfeltet som en tabel. 

Klik til sidst på knappen &ldquo;Save&rdquo; for at gemme matchet i databasen.

## Visning af DNA-matchdata

DNA-matchvisningen har en rullemenu, hvor du kan vælge hver person i databasen, der har et tilknyttet DNA-match. Når en person er valgt, vises vedkommendes match i en tabel: matchpersonens navn, vedkommendes relation til den valgte person, den samlede længde af delt DNA i centimorganer (cM), antallet af delte segmenter og længden af det største af disse segmenter.

For match, der allerede er placeret i slægtstræet, viser relationskolonnen den relation, der er registreret i slægtstræet (automatisk bestemt ud fra Gramps-databasen). For match, der ikke er relateret til den valgte person i slægtstræet, vises den relation, der er estimeret ud fra det delte DNA, markeret med "≈".

Hvis du klikker på et match, åbnes dets side med en oversigt over det delte DNA, [relationsestimatet](#relationship-estimate), et diagram over relationen i slægtstræet og listen over segmenter. Hvert segment viser, om det er på den fædrene eller mødrene side. Siden kan enten indtastes manuelt (ved at angive et `P` for fædrene eller `M` for mødrene i en kolonne med navnet `Side` i rådataene) eller bestemmes automatisk ud fra den seneste fælles ane. Downloadknappen ved siden af segmenterne gemmer dem som en CSV-fil i det format, som matchdialogboksen accepterer.

## Relationsestimat

Delt DNA er ikke et bevis på en bestemt relation: Mængden af DNA, som to slægtninge deler, varierer meget, og forskellige relationer overlapper hinanden. Gramps Web viser derfor et interval af mulige relationer med deres sandsynligheder, beregnet ud fra antallet af delte segmenter og deres længder (kræver Gramps Web API 3.26 eller nyere).

Relationer grupperes efter deres *grad*:

- **Forælder eller barn** og **Helsøskende** vises separat.
- **Slægtning af grad 2** omfatter halvsøskende, bedsteforældre og børnebørn samt tanter, onkler, niecer og nevøer.
- **Slægtning af grad 3** omfatter fætre og kusiner, oldeforældre, grandtanter og grandonkler samt halv-tanter og halv-onkler.
- Hver yderligere grad svarer til cirka én ekstra generation imellem personerne, f.eks. er fætre og kusiner én gang forskudt grad 4, og næstsøskendebørn er grad 5. Grad 9 og derover grupperes som "9+".

Relationer med samme grad deler i gennemsnit omtrent samme mængde DNA, så DNA alene kan ikke skelne mellem dem. Brug personernes alder til at afgøre forskellen – en 30-årig slægtning af grad 2 til en 60-årig er mere sandsynligt en niece eller nevø end en bedsteforælder.

Estimaterne er mest pålidelige for nære slægtninge. Ved fjerne relationer deler matchene kun få segmenter, og sandsynlighederne fordeler sig over flere grader.

### Kontrol af slægtstræet i forhold til DNA'et

Hvis matchet er placeret i slægtstræet, kontrollerer Gramps Web, om det delte DNA passer med den relation, der er registreret dér. Hvis DNA'et er meget usandsynligt for denne relation, vises et advarselsikon i matchtabellen samt en advarsel på match-siden. Tallet i parentes, f.eks. "1 : 500", sammenligner, hvor sandsynligt DNA'et er for den registrerede relation, med hvor sandsynligt det er for den mest sandsynlige relation.

En advarsel er en grund til at undersøge sagen nærmere, ikke et bevis på en fejl. Almindelige årsager er:

- en fejl i slægtstræet, f.eks. en forkert forælder,
- et forkert tilskrevet forældreskab, f.eks. en ukendt adoption eller en anden biologisk far,
- ufuldstændige matchdata, f.eks. hvis kun segmenter over en høj tærskel blev kopieret fra testtjenesten,
- relationer gennem mere end én linje, f.eks. personer, der er relateret gennem både deres mor og far ("pedigree collapse"), og som derfor deler mere DNA end forventet.

Relationer, der ikke er biologiske, f.eks. gennem en adoption, kontrolleres ikke.

## Redigering af et match

Hvis du vil redigere et match, skal du åbne dets side og klikke på redigeringsknappen eller trykke på `e`. Bemærk, at du kan ændre rådataene, men ikke de personer, der er knyttet til matchet – du skal slette matchet og oprette et nyt, hvis du vil ændre personerne.

## Private match

Dialogboksene til tilføjelse og redigering af et match har en **Private**-kontakt. Et privat match, inklusive dets segmenter, er skjult for brugere, der ikke kan se private poster. Private match er markeret med en lås for alle andre. Se [Private poster](../privacy/) for flere oplysninger om privatliv.

## Arbejde med matchdata i Gramps Desktop

DNA-matchdataene gemmes som en note i Gramps-databasen. Formatet er kompatibelt med 
[DNA Segment Map Addon](https://gramps-project.org/wiki/index.php/Addon:DNASegmentMapGramplet),
som er tilgængelig til Gramps Desktop. Dets wikiside indeholder flere oplysninger om, hvordan du henter dataene, fortolker dem og indtaster dem i Gramps.

:::note
Gramps Web API v2.8.0 introducerede nogle ændringer, der gør det muligt at acceptere et bredere udvalg af rå DNA-matchdata, hvilket endnu ikke er tilgængeligt i Gramps Desktop-tilføjelsen. Gramps Desktop-tilføjelsen vil blive opdateret i fremtiden, så den også understøtter de samme formater.
:::
