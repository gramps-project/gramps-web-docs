---
title: 'Gramps Web 26.12.2: plugins for alle og et tilbageblik på 2026'
date: 2026-12-31
author: David Straub
description: Gramps Web 26.12.2 aktiverer plugins som standard og tilføjer et valg af datoformater. Vi ser også tilbage på 2026 og frem mod Gramps 6.1.
---

Årets sidste udgivelse (det lover jeg!) aktiverer **plugins** for alle og lader dig vælge, **hvordan datoer vises**.
Det er også et godt tidspunkt at se tilbage på 2026.

## Tilbageblik på 2026

Gramps Web-fællesskabet voksede meget i 2026.
**58 personer bidrog med kode**, tre gange så mange som året før, og **omkring 70 personer arbejdede på oversættelserne** på mere end 35 sprog og regionale varianter.
**Mere end 900 pull requests** blev flettet ind i appen og dens server sammenlignet med knap 200 i 2025.

Der er to hovedårsager til denne vækst.
Den ene er, at flere og flere bruger Gramps Web, og at nogle af dem begynder at forbedre det.
Den anden er **AI**.
Kodeassistenter har ændret den måde, mange af os arbejder på med Gramps Web, og de har gjort det meget lettere at komme i gang, selv for personer, der aldrig før har arbejdet med koden.

Det, vi byggede sammen i år, kan ses overalt i appen.
Du kan nu [fortryde ændringer](../../../../../user-guide/revisions/#undoing-a-revision) i dit slægtstræ, [slægtstrædiagrammerne](../../../../../user-guide/tree/) og [kortet](../../../../../user-guide/map/) er blevet forbedret på mange måder, [Gramps Web Sync](../../../../../administration/sync/) har fået en ny grænseflade, og en inaktiv server bruger omkring en tredjedel så meget hukommelse som før.
[AI-assistenten](../../../../../user-guide/chat/) i appen har også lært meget: Den kan nu foreslå ændringer i dit slægtstræ, læse scanninger og skærmbilleder samt forklare, hvordan du bruger Gramps Web.

Og i dag, nytårsaften, nåede Gramps Web **2.000 stjerner på GitHub**.
Det er en milepæl for os alle: dem, der skriver kode, oversætter, rapporterer fejl, besvarer spørgsmål i forummet eller fortæller andre om Gramps Web.
Vi kan være stolte af det, vi har opnået sammen!

## Plugins

Plugins **tilføjer funktioner til Gramps Web** uden at ændre selve Gramps Web.
De blev introduceret som en forhåndsvisning for udviklere i 26.12.0.
Fra og med denne udgivelse kan **ejere af slægtstræer installere dem**, uden at serveradministratoren først skal aktivere dem.
Hvis du ikke installerer nogen, ændres der ikke noget.

### Hvorfor plugins?

Et voksende fællesskab medfører flere idéer, end én app kan rumme.
Mange af dem er gode for nogle brugere, men alle funktioner i selve Gramps Web skal også vedligeholdes, oversættes og forstås af alle andre.

Plugins skaber plads til disse idéer.
Deres udviklere bestemmer, hvad et plugin gør, og hvornår en ny version udgives, og de tager selv hånd om det.
Og du får et valg: Et plugin med en anden type diagram eller en anderledes måde at indtaste data på er kun tilgængeligt for dem, der ønsker det.

### Brug af plugins

Plugins kan tilføje nye **sider**, **dashboardkort**, **slægtstrædiagrammer** eller **sektioner** på siderne for personer, steder og andre objekter.
[Listen over plugins](../../../../../plugins/) viser, hvad der allerede er tilgængeligt, og vi forventer, at den vokser i de kommende måneder.

Ejere af slægtstræer kan installere plugins under **Indstillinger > Plugins**, og hver bruger kan derefter selv beslutte, om de skal indlæses.
Et plugin kan læse og ændre alt det, du kan, så [læs dette, før du installerer et](../../../../../administration/plugins/#before-you-install-a-plugin).

### For udviklere

Diagrammerne og sektionerne på objektsider er nye i denne udgivelse.
Plugins kan nu også gemme indstillinger, vise billeder fra slægtstræet og lade brugere vælge en person eller et andet objekt i den samme dialog som resten af appen.
Hvis du vil skrive dit eget, kan du begynde med [udviklervejledningen](../../../../../development/plugins/).
Plugin-grænsefladen kan stadig ændre sig, så du kan være nødt til at tilpasse dit plugin til en ny version af Gramps Web.

### Hvad kommer der nu?

Vi vil udvide det, plugins kan gøre, baseret på hvad deres udviklere har brug for.
Vi vil også regelmæssigt vurdere, om et plugin bør blive en del af selve Gramps Web.
Frem for alt ser vi frem til dine idéer!
Hvis du har en idé eller arbejder på et plugin, så del den i [forummet](https://gramps.discourse.group/c/gramps-web/28).

## Nye funktioner og forbedringer

### Større markører for steder med flere hændelser

![Kort over det østlige og centrale USA med små og store markører, hvor den største ligger sydvest for Chicago](/blog/gramps-web-26-12-2/map-markers.png)

På kortet viser størrelsen på en [markør](../../../../../user-guide/map/#place-markers) nu, hvor mange hændelser der fandt sted dér, så de steder, der betyder mest for din familie, skiller sig ud.
Ligesom på varmekortet tælles kun hændelser, der matcher filtrene og tidsskyderen.
Dette blev bidraget af [@ehochwald](https://github.com/ehochwald).

### Andre ændringer

- **Datoformat.** Du kan nu vælge [hvordan datoer vises](../../../../../user-guide/settings/#date-format), for eksempel med månedens navn eller i den rækkefølge, der er almindelig i dit land. Bidraget af [@Nazivon](https://github.com/Nazivon).
- **Links til en side virker, når du er logget ud.** Hvis en slægtning sender dig et link til en person eller et foto, kommer du nu til den pågældende side efter at have logget ind, i stedet for til startsiden. Bidraget af [@kjiwa](https://github.com/kjiwa).
- **Kilder og noter til relationer.** Relationer mellem personer kan nu have deres egne kilder og noter, og forbindelsen mellem en kilde og et arkiv kan have sine egne noter. Fanerne **Kilder** og **Noter** viser nu også dem, der er knyttet til navne, attributter og andre dele af en post. Hvis du fjerner en sådan del, får du vist, hvad der ville blive slettet sammen med den. Bidraget af [@petermgrund](https://github.com/petermgrund).
- **Invitation af slægtninge.** Når du [opretter en konto](../../../../../administration/users/#invite-users) til nogen, kan du direkte vælge, hvem personen er i slægtstræet. Personen bliver derefter vedkommendes startperson fra første login.
- **Fulde stednavne i lister.** Listerne over personer, familier og hændelser viser det fulde stednavn, så du kan skelne mellem steder med samme navn. Bidraget af [@Goldloli](https://github.com/Goldloli).
- **Hurtigere søgeresultater**, især for personer med mange hændelser og slægtninge.
- **Fjernelse af en forælder eller et barn** på en persons side opdaterer nu også familien. Tidligere beholdt familien sin side af forbindelsen. Bidraget af [@akysil](https://github.com/akysil).

## Fremad mod Gramps 6.1

Den første udgivelseskandidat af [Gramps 6.1](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1) er udkommet, og en af de næste versioner af Gramps Web vil være baseret på den.
Opgradering til denne version vil **kræve en databasemigrering**. Vi deler oplysningerne på forhånd.

## Noter til administratorer

**Vi anbefaler, at du opgraderer**, da serverkomponenten, Gramps Web API, indeholder en sikkerhedsrettelse siden version 3.27.3.
Med standardopsætningen i Docker er der ikke behov for yderligere opgraderingstrin.
Hvis du kører appen og API'et separat, skal du opgradere begge.

**Plugins er nu aktiveret som standard**, men ingen plugins er installeret, før en ejer af et slægtstræ installerer et.
Hvis du vil deaktivere dem for hele serveren, skal du indstille [`pluginsEnabled`](../../../../../install_setup/frontend-config/#plugins) til `false`.
Hvis din webserver sender en Content Security Policy, skal den tillade plugins som beskrevet dér.

## Tak

En stor tak til alle, der bidrog med kode til denne udgivelse:
[@akysil](https://github.com/akysil) (første bidrag),
[@andrew-blake](https://github.com/andrew-blake) (første bidrag),
[@ehochwald](https://github.com/ehochwald) (første bidrag),
[@Goldloli](https://github.com/Goldloli) (første bidrag),
[@graydeon](https://github.com/graydeon),
[@Kelpy2004](https://github.com/Kelpy2004) (første bidrag),
[@kjiwa](https://github.com/kjiwa),
[@MichaelErmer](https://github.com/MichaelErmer) (første bidrag),
[@Nazivon](https://github.com/Nazivon) og
[@petermgrund](https://github.com/petermgrund),
samt til alle oversættere på [Weblate](https://hosted.weblate.org/projects/gramps-project/).

Godt nytår!

## Alle ændringer

Den komplette liste over ændringer med links til alle pull requests findes i [udgivelsesnoterne på GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2).
