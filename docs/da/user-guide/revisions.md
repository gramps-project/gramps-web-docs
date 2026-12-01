---
title: Revisionshistorik
description: Sådan får du vist historikken over alle ændringer af dit slægtstræ i Gramps Web og fortryder dem.
---

Visningen af revisionshistorikken viser alle redigeringer, der er foretaget af slægtstræet.

Listevisningen viser redigeringerne grupperet efter "transaktioner". En transaktion er en gruppe af en eller flere tilføjelser, sletninger eller ændringer af Gramps-objekter. Hvis du f.eks. tilføjer en ny familie med to eksisterende personer som far og mor, genereres der en transaktion med ét tilføjet familieobjekt og to ændrede personobjekter (fordi de indeholder linket til det nye familieobjekt).

Når du klikker på en transaktion, åbnes visningen med transaktionsdetaljer. Den indeholder en liste over individuelle tilføjelser, sletninger og opdateringer efter Gramps-objekt.

Når du vælger en individuel ændring, åbnes en visning af den rå JSON-repræsentation af Gramps-objektet, hvor tilføjelser og sletninger fremhæves med henholdsvis grønt og rødt. En knap over diff-visningen fører dig direkte til objektets egen side.

## Revisioner af et enkelt objekt

Hvis du vil se historikken for en bestemt person, familie, begivenhed eller et andet objekt, skal du åbne objektets side og skifte til fanen **Revisioner**. Den viser alle ændringer, der er foretaget af objektet, med de nyeste først, samt ændringstypen (tilføjet, opdateret eller slettet), brugeren, der foretog ændringen, og tidspunktet. Når du klikker på en post, åbnes den transaktion, som den tilhører, hvor du kan undersøge diff-visningen eller fortryde den.

Klik på **Vis mere** for at indlæse ældre poster. For objekter med en meget lang historik vises kun de seneste revisioner. For objekter, der sidst blev ændret, før revisionshistorikken blev registreret, viser fanen kun tidspunktet for den seneste ændring.

:::note
Fanen Revisioner er synlig for medlemmer og højere roller og kræver Gramps Web API version 3.22 eller nyere.
:::

## Fortrydelse af en revision

På siden med transaktionsdetaljer kan du bruge knappen **Fortryd** til at tilbageføre transaktionen. Når du klikker på den, kontrolleres det, om fortrydelsen kan udføres uden konflikter.

**Ren fortrydelse** – hvis ingen af de objekter, der er berørt af transaktionen, er blevet ændret siden, kan fortrydelsen udføres uden risiko. Der vises en bekræftelsesdialog, og når du klikker på **Fortryd**, tilbageføres transaktionen.

**Gennemtvingelse påkrævet** – hvis et eller flere berørte objekter er blevet ændret af en senere transaktion, er en ren fortrydelse ikke mulig. Dialogen advarer om, at en gennemtvingelse af fortrydelsen kan medføre datainkonsistenser, eftersom senere ændringer, der afhænger af de pågældende objekter, bevares, som de er, selvom de underliggende objekter tilbageføres. Du kan derefter enten annullere eller klikke på **Gennemtving fortrydelse** for alligevel at fortsætte.

I begge tilfælde kører fortrydelsen som en baggrundsopgave, og der vises en statusindikator.
