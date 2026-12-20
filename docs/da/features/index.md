---
title: Funktioner
description: 'Oversigt over funktionerne i Gramps Web: interaktive stamtrædiagrammer, kort, tidslinje, AI-assistent, DNA-værktøjer, samarbejde, rapporter og dataeksport.'
---

Gramps Web er en webapp til samarbejdsbaseret slægtsforskning. Den er bygget på [Gramps](https://gramps-project.org/), det open source-baserede slægtsforskningsprogram, og fungerer med de samme data. Du kan køre den på din egen server eller bruge en hostingudbyder.

<a class="gw-button gw-button--primary" href="#demo">Prøv demoen</a> <a class="gw-button" href="../install_setup/setup/">Kom i gang</a>

## Udforsk dit stamtræ
<img src="/features/screenshots/fan.png" alt="Viftefigur, der viser syv generationer af forfædre" width="400" class="align-right" />

### Interaktive stamtræsdiagrammer

Naviger i dit stamtræ som et forfædetræ, efterkommertræ, timeglasdiagram, relationsdiagram, viftediagram eller som levetider på en fælles tidsakse, med interaktiv grafik i høj kvalitet og et konfigurerbart antal generationer.

Hold markøren over en person for at se et forhåndsvisningskort med de vigtigste oplysninger, og gå direkte fra diagrammet til den fulde detaljeside.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Tidslinje over familiebegivenheder mellem 1940'erne og 1970'erne" width="400" class="align-left" />

### Kronologisk tidslinje

Se alle begivenheder i dit stamtræ lagt ud på en vandret tidslinje, der kan zoomes. Rul og zoom gennem århundrederne, og filtrer derefter ned til én person – eller til alle personens forfædre eller efterkommere – eller til alt, hvad der skete ét bestemt sted.

Se [Tidslinje](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Kort over London med et valgt sted, der viser dets foto og begivenheder" width="400" class="align-right" />

### Interaktivt kort

Vis alle steder i dit stamtræ på et interaktivt kort, der kan søges i. Søg efter nye steder direkte på OpenStreetMap, når du opretter et sted, plot personerne i din database geografisk, følg én persons liv ved at forbinde vedkommendes begivenheder med linjer på kortet, eller se, hvor din families begivenheder koncentrerer sig, på et varmekort.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="London på laget OpenHistoricalMap med tidsskyderen indstillet til 1707" width="400" class="align-left" />

### Historiske kort

Omdan et historisk kort, der er gemt som et medieobjekt i Gramps, til et brugerdefineret kortlag.

Du kan også skifte til de historiske vektorkort fra projektet [OpenHistoricalMap](https://www.openhistoricalmap.org/). Brug tidsskyderen til at rulle gennem udviklingen af stederne i din familiehistorie, og vis de steder, hvor forfædre boede, eller hvor begivenheder fandt sted.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Søgeresultater for "Albert" blandt personer, begivenheder og medier" width="400" class="align-right" />

### Find hvad som helst

Søgemaskinen med fuldtekstsøgning dækker alle Gramps-objekttyper, herunder indholdet af tekstnoter, og understøtter jokertegn og logiske operatorer.

Til præcise forespørgsler tilbyder objektlistevisningerne en avanceret filtreringstilstand baseret på [Gramps Object Query Language](../user-guide/goql/) samt hurtige filtre efter tekst, mærke og privatliv.

Fra enhver persons side åbner [Ekstern søgning](../user-guide/external-search/) en forudfyldt søgning på FamilySearch, Ancestry, CompGen og andre websteder – og du kan tilføje dine egne.

<div style="clear:both;"></div>

## Opbygning og forskning
<img src="/features/screenshots/tree-edit.png" alt="Forfædetræ i redigeringstilstand med dialogboksen til tilføjelse af et familiemedlem" width="400" class="align-left" />

### Opbyg dit træ direkte i diagrammet

Skift trævisningen til redigeringstilstand, og udvid dit stamtræ uden at forlade diagrammet. Hvert personkort får en **+**-knap til at tilføje en far, mor, et barn eller en ægtefælle – enten ved at knytte en person, der allerede findes i din database, eller ved at oprette en helt ny person med det samme. Alle ændringer gemmes med det samme.

Se [Redigering af stamtræet](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="AI-assistenten læser en fødselsattest og foreslår nye poster" width="400" class="align-right" />

### Integreret AI-assistent

Stil spørgsmål om dit stamtræ på dit eget sprog, og få svar baseret på dine data.

Assistenten søger ikke bare: Den forespørger direkte i din database ved hjælp af et sæt værktøjer, filtrerer personer, begivenheder, familier og steder og beregner relationer mellem personer. Du kan se, hvilke værktøjer den bruger, mens den opbygger et svar, og længere spørgsmål køres som baggrundsopgaver, så du kan navigere væk og vende tilbage senere.

Assistenten er valgfri og skal [konfigureres af serveradministratoren](../install_setup/chat/) med en AI-modeludbyder.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Kromosombrowser, der viser de delte DNA-segmenter for elleve match" width="400" class="align-left" />

### DNA-match, kromosombrowser og Y-DNA

Upload DNA-matchdata fra din DNA-testudbyder, gem dem sammen med dit stamtræ, og se dine match i en interaktiv kromosombrowser.

Rå SNP-data fra Y-kromosomet kan bruges til at bestemme en persons mest sandsynlige [Y-DNA-haplogruppe](../user-guide/y-dna/) og vise personens fædrene forfædre i det menneskelige Y-kromosomtræ med tidsestimater. Analysen kører udelukkende på din egen server – ingen data sendes til tredjeparter.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Maleri med to taggede personer og de øvrige registrerede ansigter markeret med omrids" width="400" class="align-right" />

### Tag personer på fotos med automatisk ansigtsgenkendelse

Identificer forfædre på gamle familiefotos sammen med dine slægtninge. Ansigter registreres automatisk, så det kun kræver to klik at tagge en person.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Liste over forskningsopgaver med status, prioritet og mærker" width="400" class="align-left" />

### Integreret app til opgavestyring

Gramps Web leveres med en integreret app til opgavestyring, så du kan organisere og planlægge din slægtsforskning. Se dine opgaver som en liste eller som et board, tildel hver opgave en status, en prioritet og mærker, dokumentér dine fremskridt i en formateret tekstbeskrivelse, og vedhæft de medier, du har indsamlet undervejs.

Opgaverne gemmes som kilder i Gramps-databasen, så de udgør en del af dine slægtsforskningsdata og også kan tilgås og redigeres i Gramps Desktop.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Blogindlæg om identifikation af personerne på et familiefoto" width="400" class="align-right" />

### Slægtsforskningsblog inkluderet

Opsummer din forskning i form af bloghistorier med billeder, og del dem med dine slægtninge. En dedikeret editor gør det nemt at skrive et nyt indlæg. Alle data gemmes i Gramps-databasen.

<div style="clear:both;"></div>

## Arbejd sammen
<img src="/features/screenshots/list.png" alt="Liste over personer i stamtræet" width="400" class="align-left" />

### Privatlivsniveauer og brugeradgang

Du kan [markere poster som private](../user-guide/privacy/) – helt ned til et enkelt navn, et begivenhedslink eller et DNA-match – og kontrollere, hvilke brugere der må se private poster. Private poster filtreres fra på databaselaget for maksimal sikkerhed. Derudover kan du kontrollere, hvad brugerne må tilføje og redigere.

Brugere kan logge ind med en adgangskode eller via en ekstern identitetsudbyder ved hjælp af [OpenID Connect](../install_setup/oidc/) – Google og Microsoft er tilgængelige med det samme, og du kan også bruge brugerdefinerede udbydere som Keycloak, Authentik og Authelia.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="En revision, der viser de ændrede felter i en personpost" width="400" class="align-right" />

### Fuld revisionshistorik – med fortryd

Alle redigeringer af dit stamtræ registreres. Gennemse den komplette historik grupperet efter transaktion, gå i detaljer med enhver individuel ændring for at se præcis, hvilke felter der blev tilføjet, fjernet eller ændret, og fortryd en transaktion, hvis det viser sig at være en fejl. Hvert objekts side har også sin egen revisionsfane, der viser, hvem der ændrede det, og hvornår det skete.

Se [Revisionshistorik](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Menuen Værktøjer i Gramps Desktop med punktet Gramps Web Sync" width="300" class="align-left" />

### Fuld integration med Gramps Desktop

Gramps Web bruger den samme datamodel og database som [Gramps Desktop](https://gramps-project.org/). Du kan gennemse og redigere alle de samme [posttyper](https://gramps-project.org/wiki/index.php/Gramps_Data_Model): personer, familier, begivenheder, steder, arkiver, kilder, kildehenvisninger, medieobjekter og noter.

Med [Gramps Web Sync-tilføjelsen](../administration/sync/) til Gramps Desktop kan du synkronisere dine data i begge retninger, så du kan fortsætte arbejdet i Gramps Desktop og Gramps Web side om side.

<div style="clear:both;"></div>

## Rapporter og dataeksport
<img src="/features/screenshots/report.png" alt="Forfædresrapport genereret som PDF" width="400" class="align-right" />

### Generér rapporter, der kan udskrives

Gramps Web er bygget på den samme kerne som Gramps Desktop, så du kan generere næsten alle de [rapporter](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports), som desktopappen understøtter, direkte fra browseren, herunder relationsdiagrammer eller bograpporter som PDF.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Eksportside med listen over tilgængelige filformater" width="300" class="align-left" />

### Ingen leverandørlåsning – import og eksport af data

Importér data i forskellige formater, herunder Gramps XML og GEDCOM, og download alle dine data når som helst – stamtræsdata, mediefiler og brugerkonti – til sikkerhedskopiering eller flytning til en anden server.

Import kan forhåndsvises som en prøvekørsel, før noget skrives, og en komplet sikkerhedskopi kan gendannes til træet.

<div style="clear:both;"></div>

## Brug det overalt
<img src="/features/screenshots/mobile.png" alt="Den samme persons side på en computer og en telefon" width="400" class="align-right" />

### Fungerer på alle enheder

Brug Gramps Web på enhver enhed med en webbrowser: upload fotos, opret eller redigér poster, eller vis dit stamtræ til slægtninge ved den næste familiesammenkomst.

Gramps Web er en progressiv webapp: installér den på din startskærm eller dit skrivebord, så fungerer den som en indbygget app. På skrivebordet giver [tastaturgenveje](../user-guide/shortcuts/) dig adgang til alt med et par tastetryk – tryk på `?` for at se dem alle.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Menu til valg af sprog" width="300" class="align-left" />

### Fuldt internationaliseret

Brug grænsefladen på et hvilket som helst af de mere end 50 sprog, der er oversat af Gramps-fællesskabet.

<div style="clear:both;"></div>

## Og mere

- **Notifikationer og baggrundsopgaver** – import, eksport, rapporter og genopbygning af indeks kører i baggrunden, mens fremskridt og fejl samles ét sted
- **Mærker, bogmærker og historik** – organisér objekter med farvekodede mærker, og vend tilbage til det, du arbejdede på
- **Masseredigering** – vælg flere objekter i listevisningerne for at slette dem på én gang eller sammenflette duplikerede objekter
- **Tilpasningsbare listevisninger** – vælg, hvilke kolonner der skal vises, og filtrér efter tekst, mærke eller privatliv
- **Tekstgenkendelse (OCR)** – udtræk tekst fra scannede dokumenter i dit mediegalleri
- **Dataverificering** – kontrollér dit træ for usandsynlige datoer og andre dataproblemer
- **Kalendere** – indtast datoer i den gregorianske, julianske, hebraiske, franske republikanske, persiske, islamiske eller svenske kalender
- **Gør det til dit eget** – giv dit websted sit eget navn, temafarver samt tekst og billede på startsiden

## Demo

Log ind på demoen ved hjælp af et af følgende brugeradgangskode-par. Hvert par repræsenterer en af brugerrollerne i Gramps Web.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

Demoen nulstilles hver anden time, så alle ændringer, du foretager, er midlertidige.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Gå til demo-login</a>

### Tak

Demoen støttes venligst af DigitalOcean.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOcean-henvisningsmærke" /></a>
