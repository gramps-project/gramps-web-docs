---
title: Sådan organiserer Gramps data
description: Sådan organiserer Gramps og Gramps Web et slægtstræ som forbundne personer, familier, begivenheder, steder og kilder, og hvordan du indtaster datoer.
---

Gramps Web gemmer ikke et slægtstræ som et diagram, men som separate objekter – personer, familier, begivenheder, steder, kilder og så videre – der er forbundet med hinanden. Når du ved, hvordan disse objekter passer sammen, bliver indtastning af data forudsigelig: Alt, du vil forbinde med noget andet, skal eksistere først.

Gramps Web bruger den samme datamodel som Gramps Desktop, så alt på denne side gælder for begge.

## Byggestenene

| Objekt | Hvad det repræsenterer | Eksempler |
|---|---|---|
| Person | Et individ | Dig, din bedstemor |
| Familie | Et par, deres børn eller begge dele | Dine forældre og deres børn |
| Begivenhed | Noget, der er sket, med en dato og et sted | Fødsel, ægteskab, folketælling, udvandring |
| Sted | En geografisk placering | En landsby, et sogn, et land |
| Kilde | Et dokument eller en samling oplysninger | En kirkebog, en folketælling, en bog |
| Citater | En specifik reference i en kilde | Side 12, indførsel 3 i kirkebogen |
| Arkiv | Hvor en kilde opbevares | Et arkiv, et bibliotek, et websted |
| Note | Fri tekst | En transskription, forskningsbemærkninger |
| Medieobjekt | En fil | Et foto, en scannet attest |

Hver objekttype har sin egen liste i Gramps Web, se [Lister](../lists/).

## Personer og familier

Forældre og børn er ikke forbundet direkte med hinanden, men gennem en **familie**. En familie har op til to partnere og et vilkårligt antal børn:

- Dine forældre og du er forbundet gennem den familie, hvor du er barn.
- Dine søskende er de andre børn i den samme familie.
- Du og din ægtefælle danner en anden familie, hvor I er partnere sammen med jeres børn.

En person kan være barn i én familie og partner i flere. Hvert barn har en relation til hver af forældrene, f.eks. biologisk barn, adopteret barn eller stedbarn, og hver familie har en relationstype, f.eks. gift eller registreret partnerskab.

Derfor betyder "tilføj forældre" til en person, at personen tilføjes som barn i en familie – hvilket [slægtstræet](../tree-edit/) gør for dig i ét trin.

## Begivenheder

En fødsel, død eller et ægteskab er ikke et felt på en person, men en selvstændig **begivenhed** med en type, en dato, et sted og en beskrivelse. Personer forbindes med en begivenhed gennem en **rolle**: Personen, hvis fødsel det er, har rollen "Primær", mens en anden person måske er forbundet med den samme begivenhed som vidne.

Begivenheder, der vedrører et par, f.eks. et ægteskab, tilhører familien frem for en af partnerne. En begivenhed kan også deles af flere personer – f.eks. en folketælling, der viser en hel husstand – i stedet for at blive indtastet én gang pr. person.

Dette påvirker redigering. Selve begivenheden – dens type, dato, sted og beskrivelse – er den samme for alle, der er forbundet med den, så redigering af en delt begivenhed fra én persons side ændrer den for dem alle. Redigeringsdialogen viser derfor først de andre deltagere, og felterne kan først redigeres efter **Rediger for alle**. Det, der hører til én persons forbindelse til begivenheden – rollen samt citater, noter og attributter, der kun gælder for den person – redigeres på begivenhedens side under fanen **Deltagere** i redigeringstilstand. Her kan du også tilføje og fjerne deltagere. For eksempel hører en fadderens rolle og noten "underskrevet med mærke" til fadderens forbindelse til dåben, ikke til selve dåben.

Det samme gælder andre dele af en post. Navne, attributter, adresser, forbindelser, forbindelsen mellem et barn og dets familie samt forbindelsen til et medieobjekt kan have deres egne citater og noter – f.eks. et citat for et navn, der kun findes i én kilde. Tilføj dem i redigeringsdialogen for rækken; for en medieforbindelse skal du bruge blyanten på dens felt i galleriet.

## Delte objekter: steder og kilder

Steder, kilder, citater, arkiver, noter og medieobjekter eksisterer uafhængigt, og et vilkårligt antal andre objekter kan henvise til det samme objekt. Dette har nogle konsekvenser:

- **Opret én gang, vælg mange gange.** Landsbyen, hvor ti af dine forfædre blev født, er ét sted, der vælges i ti fødselsbegivenheder. Hvis du retter dens navn eller koordinater, gælder rettelsen overalt.
- **Opret det, før du vælger det.** Formularer i Gramps Web vælger steder og kilder, der allerede findes. Opret først et nyt sted eller en ny kilde ved hjælp af knappen **+** (Tilføj) i den øverste applinje.
- **Steder er indlejrede.** Et sted kan være indeholdt af et større sted – en landsby af et amt, amtet af et land – så du ikke behøver at gentage hele hierarkiet for hver landsby.
- **Kilder og citater er separate.** En kilde er kirkebogen som helhed; et citat er den specifikke indførsel, der understøtter en oplysning, med dens side, dato og din tillid til den. Mange citater kan pege på den samme kilde.

Hvis du ved en fejl har oprettet det samme sted eller den samme kilde to gange, kan du [flette dubletterne](../lists/#merge).

## Redigering af et objekts side

På siden for en kilde, et arkiv eller et medieobjekt skal du klikke på titlen i redigeringstilstand for at ændre den (for et medieobjekt ændrer du beskrivelsen). Tryk på Enter, klik på ✓, eller klik et andet sted for at gemme; tryk på Escape eller klik på ✕ for at annullere.

De fleste lister på et objekts side bevarer den rækkefølge, du giver dem, f.eks. begivenheder, navne, attributter, adresser, citater eller en families børn. I redigeringstilstand skal du vælge en række og flytte den med op- og nedknapperne eller trække den til dens nye placering: Med musen skal du trykke på rækken og flytte den; på en berøringsskærm skal du trykke på rækken og holde den nede, indtil den løftes. Tryk på Escape under trækning for at annullere. Medier i galleriet kan omarrangeres på samme måde, se [Profilbilleder](../media/#profile-pictures).

## Hjemmepersonen

Hjemmepersonen er den person, som slægtstrædiagrammerne starter med, og standardudgangspunktet for rapporter. Se [Første login](../first-login/) for at se, hvordan du indstiller den.

:::note[Anderledes end Gramps Desktop]
I Gramps Desktop gemmes hjemmepersonen i slægtstræsdatabasen, så den er den samme for alle, der åbner databasen. Gramps Web bruger den ikke. I stedet gemmes hjemmepersonen i din browser, separat for hvert træ: Den deles ikke med andre brugere og følger dig ikke til en anden browser eller enhed. Efter import af et træ fra Gramps Desktop, eller når du bruger Gramps Web på en anden enhed, skal du indstille den igen.
:::

## En anbefalet rækkefølge

Når du indtaster en ny familie manuelt, undgår denne rækkefølge, at du springer frem og tilbage mellem formularer:

1. **Steder og kilder.** Opret de steder, du har brug for, og, hvis du registrerer kilder, den kilde, du arbejder ud fra.
2. **Personer.** Tilføj personerne med deres fødsels- og dødsdatoer og -steder. Dette er hurtigst i redigeringstilstanden for slægtstræsdiagrammet, som opretter familierne for dig – se [Start et nyt træ](../start-tree/) og [Redigering af slægtstræet](../tree-edit/).
3. **Yderligere begivenheder.** Åbn en familie (f.eks. fra fanen Relationer på en persons side) for at tilføje ægteskabet, og en persons side for at tilføje andre begivenheder.
4. **Citater.** På fanen Kildecitater for den person, begivenhed eller det andet objekt, som en kilde understøtter, skal du tilføje et nyt citat, vælge kilden og indtaste siden.
5. **Noter og medier.** Vedhæft transskriptioner, fotos og scanninger – se [Tilføj mediefiler](../media/).

## Indtastning af datoer

En dato indtastes som separate felter for år, måned og dag, som også kan udfyldes ved hjælp af en datovælger. Lad de dele, du ikke kender, stå tomme: Et år alene er en gyldig dato.
I stedet for at gætte på en nøjagtig dag kan du beskrive det, du faktisk ved, ved at vælge datotypen med chipsene over felterne. Et tip under chipsene forklarer den valgte type:

| Hvad du ved | Type | Eksempel |
|---|---|---|
| Den nøjagtige dato eller en del af den | Almindelig | 12. marts 1850 eller kun 1850 |
| En omtrentlig dato | Omkring | omkring 1850 |
| En grænse | Før, Efter | før 1900 |
| Datoen ligger et sted inden for en periode | Interval | mellem 1850 og 1855 (felterne "Tidligst" og "Senest") |
| Noget varede i en periode | Tidsrum | fra 1850 til 1855 |

For et tidsrum kan en af de to datoer ("Fra" og "Til") stå tom, så "fra 1850" eller "til 1855" er et tidsrum med kun én dato.

Felterne **Kvalitet** og **Kalender** findes under **Flere indstillinger**, som åbnes automatisk, når en dato bruger en af dem. Kvaliteten registrerer, hvordan du kom frem til en dato: "Estimeret" for et kvalificeret gæt, "Beregnet" for en dato, der er udledt af andre oplysninger, f.eks. et fødselsår beregnet ud fra alderen ved dødsfaldet.

:::caution[Omtrentlige og estimerede datoer dækker 50 år i hver retning]
Når Gramps sammenligner datoer, behandler programmet en dato af typen "omkring" – og enhver dato med kvaliteten "Estimeret" – som et interval, der strækker sig fra 50 år før til 50 år efter den angivne dato. Hvis du f.eks. filtrerer Personer-listen efter personer født mellem 1840 og 1860, finder du også en person, der er født "omkring 1880", fordi denne dato anses for at dække perioden 1830 til 1930. På samme måde anses "før" og "efter" for at strække sig op til 50 år før eller efter datoen.

Dette kan føre til overraskende resultater, så brug kun "omkring" og "Estimeret", når du ikke kan indsnævre datoen yderligere. Hvis du kender en kortere periode, er et interval som "mellem 1878 og 1882" mere præcist.
:::

Kalenderen giver dig mulighed for at indtaste en dato i den kalender, der blev brugt i den oprindelige post, f.eks. den julianske kalender, i stedet for selv at konvertere den.
