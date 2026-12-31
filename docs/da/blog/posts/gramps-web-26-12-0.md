---
title: 'Gramps Web 26.12.0: nemmere invitationer, tydeligere redigeringshistorik'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 gør det enklere at invitere slægtninge, gør det nemmere at gennemgå andre bidragyderes redigeringer og viser flere af kildehenvisningerne og noterne i dit træ.
---

Gramps Web 26.12.0 gør det nemmere at invitere slægtninge og arbejde sammen på et træ.
Du kan sende nye brugere et link til at vælge deres adgangskode, gennemgå én bidragyders redigeringer uden at søge gennem alle andres og læse kildehenvisninger og noter, som tidligere var skjult i Gramps Web.
Dette indlæg gennemgår ændringerne i Gramps Web 26.12.0 og Gramps Web API 3.27.

## Invitér slægtninge

Når en slægtning er klar til at se på dit træ, kan det være nok til at afskrække dem, at de skal registrere sig og derefter vente på godkendelse.
Anmodningen om invitationer via e-mail beskrev de gentagne frem-og-tilbage-trin, der skulle til, bare for at få nogen logget ind.

Du kan nu oprette deres konto, vælge deres rolle og sende en [velkomst-e-mail](../../../../../administration/users/#invite-users) fra den samme dialog.
De følger linket, vælger en adgangskode og kan logge ind, når det passer dem, med adgang, der allerede er godkendt.
Du behøver ikke sende en midlertidig adgangskode eller forklare, hvordan man bruger “Glemt adgangskode”.

Treeejere kan også [knytte kontoen til slægtningens personpost](../../../../../administration/users/#edit-a-user).
Hvis de ikke har valgt en hjemme-person på deres enhed, bruger Gramps Web denne person, så slægtskabsbetegnelser og diagrammer fra starten er relative til dem.
AI-assistenten kan også bruge forbindelsen: De kan spørge “Hvem var mine oldeforældre?” uden først at forklare, hvem de er.
Hvis den tilknyttede person har et foto, vises det også på kontoknappen i toplinjen.

For slægtninge, der endte med separate konti til adgangskode- og single sign-on-adgang, kan en webstedsadministrator nu [flette kontiene](../../../../../administration/users/#merge-two-users), så begge måder at logge ind på og deres redigeringshistorik bevares.

## Gennemgå en anden bidragyders redigeringer

![Revisionsside for en redigering af Anna Miller af en fødselshændelse: en kildehenvisning blev tilføjet, datoen blev ændret fra 1852-01-23 til 1853-01-23, beskrivelsen blev omskrevet, og stedet blev ændret fra Eureka til Great Falls](/blog/gramps-web-26-12-0/revision.png)

Et funktionsønske kom fra en person, der hjalp et mindre erfarent familiemedlem med at redigere deres træ.
Når der opstod en fejl, betød det at finde ud af, hvad der var ændret, at man skulle åbne revisionerne én efter én, vende tilbage til listen efter hver enkelt og tyde rå JSON.

Den eksisterende [revisionshistorik](../../../../../user-guide/revisions/) har flere forbedringer til dette:

- **Filtrér efter bruger** for kun at se den pågældende persons redigeringer.
- **Start på en dato** for at nå ældre ændringer uden at bladre gennem alle de seneste.
- **Knapperne Forrige og Næste** lader dig gå gennem revisionerne uden at vende tilbage til listen.
- **En læsevenlig feltvisning** viser ændringerne med betegnelser, formaterede datoer og links til refererede poster. Den rå JSON er stadig tilgængelig.

Det gør det nemmere at genskabe en redigeringssession og afgøre, hvilke ændringer der skal rettes eller fortrydes.

## Kildehenvisninger og noter til navne, adresser og andre detaljer

Gramps lader dig knytte en kildehenvisning eller note til et individuelt navn, en adresse eller en attribut samt til en person som helhed.
Meget af disse oplysninger var tidligere usynlige i Gramps Web, selv når de allerede fandtes i dit træ.

Du kan nu [se og redigere dem](../../../../../user-guide/data-model/#events) for navne, attributter, adresser, forbindelser til børn og medieforbindelser.
Du kan for eksempel læse kildehenvisningen bag en alternativ stavemåde af et navn eller noten, der er knyttet til et fotos forbindelse til en bestemt person.
Et antal på rækken eller gallerifeltet åbner detaljerne; i redigeringstilstand kan du tilføje eller ændre dem.

## Slægtskaber

Personsider viser nu slægtskaber gennem ægteskab, såsom **svigerinde** eller **svigerfar**, såvel som biologiske slægtskaber.
Hvis nogen både er svigerfamilie og en fjern biologisk slægtning, vises begge slægtskaber, med det nærmeste først.

Beregninger af biologiske slægtskaber er også meget hurtigere og søger længere tilbage, så de kan finde fjerne slægtskaber, der tidligere blev overset.
Det hjælper især træer, hvor forfædre optræder langs mange nedstamningslinjer: Disse træer kunne gøre beregninger meget langsomme, selv for nære slægtninge.
Forbindelsesdiagrammet for et [DNA-match](../../../../../user-guide/dna-matches/) har en lignende forbedring, som løser tilfælde, hvor diagrammet kunne få timeout, selv for søskende eller fætter/kusiner i første led.

## Hjælp fra AI-assistenten

Hvis du ikke ved, hvordan du gør noget i Gramps Web, kan du nu spørge [AI-assistenten](../../../../../user-guide/chat/#questions-about-gramps-web) direkte.
For spørgsmål som “Hvordan fletter jeg to personer?” eller “Hvordan kan jeg gøre en person privat?”, slår den dokumentationen op og linker til de instruktioner, den brugte.
Den tager også højde for din installerede version og brugerrolle, herunder om en funktion skal aktiveres af serveradministratoren.

## Redigering og udforskning

- **Upload medier, mens du opretter en post.** Hvis det dokument eller foto, du har brug for, endnu ikke er i træet, kan du [uploade det direkte](../../../../../user-guide/media/) fra siden for den nye person, familie, hændelse, sted, kilde, kildehenvisning eller opgave. Du behøver ikke længere forlade siden for at uploade det først.
- **Redigér en note uden at forlade posten.** I redigeringstilstand åbner en blyant på hver note under fanen Noter dens tekst til redigering. Hvis noten også er knyttet til andre poster, fortæller dialogen dig, at ændringerne også vises dér.
- **Redigér blogindlæg med den samme formular, som bruges til at skrive dem.** Tidligere betød redigering af et indlæg, at man skulle arbejde med dets underliggende kilde og note. Du kan nu redigere dets tekst, billeder og detaljer [på selve indlægget](../../../../../user-guide/blog/). Indlæg har også deres egen dato, så en rettelse af en gammel historie ikke flytter den til toppen af bloggen.
- **Filtrér kortet til en persons forfædre.** I stedet for at vise hændelser fra hele træet kan [kortet](../../../../../user-guide/map/#following-a-person-across-the-map) vise én person og dennes forfædre. Kombinér dette med filtrene for dato og hændelsestype for at fokusere på de steder og den periode, du undersøger.
- **Brug indlejrede lister i noter.** Enter fortsætter en liste; Tab og Shift+Tab indrykker og rykker elementerne ud.
- **Der er plads til mere dashboardindhold på brede skærme**, med op til tre kolonner og en mere afbalanceret placering af kortene.
- **Den indledende understøttelse af højre-til-venstre-layout** forbedrer brugerfladen for hebraisk og arabisk, herunder placeringen af tegnsætning.
- [Ekstern søgning](../../../../../user-guide/external-search/) omfatter nu Human Lineage og Genealogie Online, stedtyper oversættes på stedlisten, og lang tekst gør ikke længere listerækker unødigt høje.

## Forhåndsvisning af pluginsystemet for udviklere

Denne udgivelse indeholder en eksperimentel forhåndsvisning af et pluginsystem til Gramps Web.
Plugins kan tilføje sider og dashboardkort uden at ændre selve Gramps Web.
Pluginunderstøttelse er deaktiveret som standard, og plugin-API'et er stadig under udvikling.

Hvis du gerne vil bygge et plugin, kan du begynde med [SDK-dokumentationen](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) og [startskabelonen](https://github.com/DavidMStraub/gramps-web-plugin-template).
[Dataindtastningspluginet](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), som indtaster en hel familie i én formular, er et komplet eksempel.
Vi inviterer udviklere til at prøve at bygge deres egne plugins og dele feedback om API'et, mens det stadig udvikler sig.

## Noter til administratorer

**Med den almindelige Docker-opsætning er der ikke behov for ekstra opgraderingstrin.**

Udgivelsesafbildningerne af Gramps Web 26.12.0 indeholder Gramps Web API 3.27, som den hurtigere beregning af slægtskaber, velkomst-e-mails og forbindelser mellem konti og personer kræver.
Hvis du kører appen og API'et separat, skal du opgradere begge.
Frontend'en kræver nu mindst Gramps Web API 3.24.
Installationer, der ikke bruger Dockers automatiske migrering, skal også køre `python3 -m gramps_webapi --config <config> user migrate`.

Velkomst-e-mails kræver, at [udgående e-mail er konfigureret](../../../../../install_setup/configuration/).
Adgangskodelinket er som standard gyldigt i syv dage; `WELCOME_LINK_EXPIRY_DAYS` ændrer denne periode.

For at besvare spørgsmål om Gramps Web læser AI-assistenten dokumentation fra www.grampsweb.org.
Indstil `LLM_DOCS_URL` til en tom streng, hvis din server ikke kan eller bør hente den.
Hvis et spørgsmål når den konfigurerede [anmodnings- eller tokenbegrænsning](../../../../../install_setup/chat/#limits-per-question), gør assistenten nu et sidste forsøg på at svare ud fra de oplysninger, den allerede har fundet, i stedet for blot at stoppe.

## Tak

En stor tak til alle, der bidrog med kode til denne udgivelse, herunder **fem bidragydere for første gang**:
[@arjanz](https://github.com/arjanz) (første bidrag),
[@Dheirav](https://github.com/Dheirav) (første bidrag),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (første bidrag),
[@nataliapc](https://github.com/nataliapc) (første bidrag),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) og
[@x4sq](https://github.com/x4sq) (første bidrag),
samt alle oversættere på [Weblate](https://hosted.weblate.org/projects/gramps-project/), som sørger for, at Gramps Web er tilgængeligt på så mange sprog.

## Alle ændringer

Den komplette liste over ændringer med links til alle pull requests findes i udgivelsesnoterne på GitHub:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)
