---
title: Brug af Gramps Web til Y-DNA-analyse
description: Sådan bestemmer Gramps Web en persons Y-DNA-haplogruppe ud fra rå SNP-data og viser dennes faderlinje i Y-kromosomtræet.
---

:::note[Bemærk]
Denne funktion kræver Gramps Web API version 3.3.0 eller nyere og Gramps Web frontend version 25.9.0 eller nyere.
:::

Y-DNA-visningen i Gramps Web kan bruge rå data om enkelt-nukleotid-polymorfier (SNP'er) på Y-kromosomet til at bestemme en persons mest sandsynlige Y-DNA-haplogruppe og vise de afledte forfædre i det menneskelige Y-kromosomtræ sammen med tidsestimater.

## Sådan indhenter og gemmer du Y-DNA-SNP-data

For at indhente Y-DNA-SNP-data skal du få udført en Y-DNA-test gennem en genetisk testtjeneste. Resultatet repræsenteres som et sæt mutationer (SNP'er), der hver identificeres af en streng (f.eks. `R-BY44535`) og et `+`- eller `-`-tegn, der angiver, om mutationen er til stede eller fraværende. Gramps Web forventer, at strengen med alle testede SNP'er i formatet `SNP1+, SNP2-, SNP3+,...` gemmes i en personattribut af den brugerdefinerede type `Y-DNA` (der skelnes mellem store og små bogstaver). Du kan enten oprette denne attribut manuelt i Gramps Web eller Gramps Desktop eller gå til Y-DNA-visningen i Gramps Web, klikke på den blå knap "Tilføj", vælge den person, som dataene skal tilføjes til, og indsætte SNP-strengen. Under alle omstændigheder gemmes dataene som en personattribut i din Gramps-database.

[Se nedenfor](#instructions-for-obtaining-snp-data-from-testing-services) for instruktioner i, hvordan du indhenter SNP-data fra forskellige testtjenester.

## Sådan fungerer det

Når en person har en `Y-DNA`-attribut, der indeholder SNP-dataene, bruger Gramps Web open source-[Python-biblioteket yclade](https://github.com/DavidMStraub/yclade) til at bestemme personens mest sandsynlige placering i det menneskelige Y-kromosomtræ. Træet er oprettet af projektet [YFull](https://www.yfull.com/) på grundlag af titusindvis af Y-DNA-tests. Bemærk, at Gramps Web bruger en lokal kopi af YFull-træet, så ingen data sendes til tredjeparter.

Træet gennemløbes fra roden til bladene, og ved hver node sammenlignes de SNP'er, der er knyttet til noden, med personens positivt og negativt testede SNP'er, hvorefter den relevante gren følges.

Det endelige resultat er en række klader fra træets rod (den [Y-kromosomale "Adam"](https://en.wikipedia.org/wiki/Y-chromosomal_Adam)) til den mest afledte klade, der stemmer overens med personens SNP-data. Hver klade har en estimeret alder baseret på alderen for de prøver i YFull-databasen, der tilhører kladen.

Da Y-kromosomer nedarves fra far til søn, svarer denne række til et udsnit af personens patrilineære herkomst.

## Sådan fortolker du resultaterne

Den vigtigste information er personens mest sandsynlige haplogruppe, som vises øverst på siden. Navnet indeholder et link til den tilsvarende side på [YFull](https://www.yfull.com/)-webstedet, som indeholder flere oplysninger, f.eks. oprindelseslandet for testede prøver, der tilhører denne haplogruppe.

I træet over patrilineære forfædre, der vises i Gramps Web, er boksen direkte over den testede person den seneste fælles forfader (MRCA) for alle testede prøver, der tilhører personens haplogruppe. Datoen, der vises for denne forfader, er hans estimerede omtrentlige fødselsdato. Forfaderen over ham er den forfader, hvor mutationen, der definerer denne haplogruppe, først opstod.

På grund af Y-kromosomernes langsomme mutationsrate kan MRCA'en ligge mange hundrede år tilbage i tiden. For sjældne haplogrupper (dvs. haplogrupper, hvor kun få personer hidtil er blevet testet) kan det endda være tusindvis af år.

Mellem MRCA'en og den testede person viser diagrammet faderlinjen så langt, som den er dokumenteret i dit træ: faderen, hans far osv., med den ældste først. Den stiplede linje over den ældste dokumenterede forfader repræsenterer de generationer, der ikke er dokumenteret, med et estimat af deres antal. Kun biologiske fædre følges – linjen stopper ved en adoptivfar eller stedfar, da de ikke videregav Y-kromosomet. Klik på en person i linjen for at åbne vedkommendes side.

Ikonet på hver kladeboks åbner kladen på YFull-webstedet.

## Private Y-DNA-data

Dialogboksene til tilføjelse og redigering af Y-DNA-data har en **Privat**-kontakt. Private Y-DNA-data er skjult for brugere, der ikke kan se private poster. Se [Private poster](../privacy/).


## Instruktioner i indhentning af SNP-data fra testtjenester

### [YSEQ](https://www.yseq.net/)

Når du er logget ind på "Min konto", skal du gå til "Mine resultater / Vis mine alleler" og navigere til bunden af siden. Tekstfeltet " Allelliste kompakt" er blevet tilføjet specifikt til Gramps Web og har præcis det rigtige format til indsættelse i `Y-DNA`-attributten.
