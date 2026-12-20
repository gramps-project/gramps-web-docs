---
title: 'Gramps Web 26.12.1: nye slægtsdiagrammer, opgavetavle og varmekort'
date: 2026-12-20
author: David Straub
description: Gramps Web 26.12.1 tilføjer et diagram over levetider, et 2-vejs vifte-diagram, et diagram over hvordan to personer er beslægtede, en tavle til forskningsopgaver og et varmekort over dine steder.
---

Lige i tide til højtiden tilføjer Gramps Web 26.12.1 flere nye måder at se dit slægtstræ på: dine forfædres levetider på én tidsakse, et vifte-diagram, der inkluderer partner og børn, og et diagram over hvordan to personer er beslægtede.
Forskningsopgaver kan vises som en tavle, kortet har et varmekort, og siden til administration af brugere er blevet redesignet.

## Slægtsdiagrammer

### Levetider

![Diagram over George V's levetid med søjler for hans bedsteforældre, forældre og børn på en fælles tidsakse](/blog/gramps-web-26-12-1/lifespans.png)

Det nye diagram [Levetider](../../../../../user-guide/tree/#lifespans) viser en person, deres forfædre og deres børn som søjler på en fælles tidsakse, grupperet efter generation.
Du kan med et enkelt blik se, hvem der var i live på samme tid, for eksempel om nogen kunne have kendt deres oldeforældre.
Ægteskaber og børns fødsler er markeret på søjlerne sammen med forælderens alder.
Hvis en dato kun er omtrentligt angivet eller mangler, fader søjlen ud.
Dette diagram er bidraget af [@sharst](https://github.com/sharst).

### 2-vejs vifte-diagram

![2-vejs vifte-diagram over George V med tre generationer af forfædre bredt ud over ham samt hans hustru Mary af Teck og deres børn nedenfor](/blog/gramps-web-26-12-1/two-way-fan-chart.png)

Vifte-diagrammet kan nu vise en persons partner og børn under forfædrene.
For at skifte til det skal du indstille vifte-diagramtypen til **2-Way Fan Chart** i [diagramindstillingerne](../../../../../user-guide/tree/#fan-chart).
Navne i begge typer vifte-diagrammer er også placeret mere jævnt og er lettere at læse.
Begge forbedringer er bidraget af [@michaelarnauts](https://github.com/michaelarnauts).

### Hvordan to personer er beslægtede

![Slægtskabsdiagram, der forbinder George V og Nicholas II gennem deres mødre, søstrene Alexandra og Dagmar af Danmark, samt deres bedsteforældre Christian IX og Louise af Hessen-Kassel](/blog/gramps-web-26-12-1/relationship.png)

I [slægtskabsdiagrammet](../../../../../user-guide/tree/#relationship-graph) kan du nu vælge en anden person for at se, hvordan de to er forbundet.
Diagrammet viser derefter kun de personer, der forbinder dem, gennem blod eller ægteskab eller kun gennem blodsslægtninge.
På en persons side linker slægtskabet til din hjemperson nu til dette diagram, så du kan se, hvad der ligger bag en betegnelse som “fætter/kusine i andet led én generation forskudt”.

Slægtskabsdiagrammet er også lettere at følge i store familier: parallelle linjer er spredt længere fra hinanden, og linjer fra forskellige familier har et lille mellemrum, hvor de krydser hinanden.

## Opgavetavle

![Opgavetavle med kolonnerne Åben, I gang, Blokeret og Færdig samt forskningsopgaver som “Find dåbsattesten for Mary af Teck” med mærker, prioritet og alder](/blog/gramps-web-26-12-1/task-board.png)

[Forskningsopgaver](../../../../../user-guide/tasks/#board-view) kan nu vises som en tavle med én kolonne pr. status.
Træk en opgave til en anden kolonne, når du begynder at arbejde på den, går i stå eller afslutter den.
Listen er stadig tilgængelig og grupperer nu opgaverne efter status eller prioritet.
Tavlen og den grupperede liste er bidraget af [@Spenhouet](https://github.com/Spenhouet).

Færdige opgaver skjules nu 14 dage efter deres seneste ændring, både i listen og på tavlen.
De slettes ikke: du kan til enhver tid vise dem igen eller [ændre antallet af dage eller slå dette fra](../../../../../user-guide/tasks/#hidden-done-tasks).

## Varmekort

![Varmekort over steder i England og Irland med flest begivenheder omkring London og Windsor samt lagvælgeren med indstillinger for størrelse og intensitet](/blog/gramps-web-26-12-1/heat-map.png)

I et stort træ gør hundredvis af markører på kortet det svært at se, hvor det meste af din families liv fandt sted.
[Varmekortet](../../../../../user-guide/map/#heat-map) viser dette ud fra antallet af begivenheder hvert sted.
Det fungerer sammen med filtrene og tidsskyderen, så du kan følge, hvordan en familie flyttede gennem århundrederne, eller kun se på én persons forfædre.
Varmekortet er også bidraget af [@Spenhouet](https://github.com/Spenhouet).

## Administration af brugere

![Side til administration af brugere med én afventende konto over listen over brugere, som vises med deres billede eller initialer, e-mailadresse, rolle og tilknyttede person](/blog/gramps-web-26-12-1/manage-users.png)

Siden til [administration af brugere](../../../../../administration/users/) er blevet redesignet.
Nye konti, der venter på godkendelse, vises nu separat øverst, så du ikke længere skal lede efter dem blandt alle brugere.
Listen viser, hvilken person i træet hver konto er knyttet til, kan sorteres og kan bruges på en telefon.

## Andre forbedringer

- **Tydeligere rapportindstillinger.** Hver indstilling viser nu sit eget navn. Tidligere viste rapporter som statistikdiagrammet den samme hjælpetekst ud for flere indstillinger.
- **Objektnavne forbliver læsbare i lister**, f.eks. på dashboardet, når et objekt har mange mærker.
- **Korrigerede slægtskaber.** Direkte forfædre fra oldeforældre og opefter betegnes ikke længere også som stedfortrædere.
- **Usikre datoer på tidslinjen** håndteres nu korrekt, når du begrænser den til en periode.
- **Meget store træer** med mere end omkring 330.000 objekter kan importeres igen uden en fejl fra søgeindekset.

## Bemærkninger til administratorer

**Vi anbefaler at opgradere alle servere, fordi Gramps Web API 3.27.2 indeholder rettelser til to sikkerhedsproblemer:**

- Redaktører kunne bruge rapporter til at læse billedfiler [uden for mediemappen](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-4vx2-pvp9-2784). Mediefiler i S3 eller anden objektlagring var ikke eksponeret. Billeder i [rapporter](../../../../../user-guide/reports/#running-a-report) har aldrig været officielt understøttet, og billedindstillingerne er blevet fjernet.
- Uploadede HTML-filer kunne [køre scripts i browseren](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-7v6r-9v3h-2jcc) hos en bruger, der åbnede dem. HTML-filer og SVG-billeder downloades nu i stedet for at blive åbnet.

Med standardopsætningen til Docker er der ikke behov for ekstra opgraderingstrin. Hvis du kører appen og API'et separat, skal du opgradere begge.

## Tak

En stor tak til alle, der har bidraget med kode til denne udgivelse:
[@jat255](https://github.com/jat255) (første bidrag),
[@michaelarnauts](https://github.com/michaelarnauts) (første bidrag),
[@sharst](https://github.com/sharst) og
[@Spenhouet](https://github.com/Spenhouet) (første bidrag),
samt til alle oversættere på [Weblate](https://hosted.weblate.org/projects/gramps-project/), som sørger for, at Gramps Web er tilgængelig på så mange sprog.

## Alle ændringer

Den komplette liste over ændringer med links til alle pull requests findes i [udgivelsesnoterne på GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.1).
