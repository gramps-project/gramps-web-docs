---
title: Tilføj mediefiler
description: Sådan tilføjer du fotos, dokumenter og andre mediefiler til Gramps Web og knytter dem til personer og andre objekter, herunder tekstgenkendelse (OCR).
---

Der er to måder at tilføje en ny mediefil på (et billede, en lydfil, en video eller en hvilken som helst anden fil), og eksisterende mediefiler kan knyttes til nye objekter, når de oprettes:

## Tilføj en ny selvstændig mediefil

Hvis du vil tilføje en selvstændig mediefil, skal du klikke på ikonet + i den øverste applinje og vælge "Medieobjekt".

Klik på "vælg en fil" for at vælge en fil fra din computer. På en mobilenhed giver et klik på denne knap dig mulighed for at tage et foto direkte med enhedens kamera.

Valgfrit:

- indtast en beskrivelse af mediefilen under "titel"
- indtast en dato
- angiv mediefilen som privat (så den kun er synlig for brugere med tilstrækkelig godkendelse)

Klik på "tilføj" for at uploade filen og oprette medieobjektet.

## Tilføj en ny mediefil, og knyt den til et andet objekt

Følgende objekttyper i Gramps kan have tilknyttede medieobjekter: personer, familier, begivenheder, steder, kilder og kildehenvisninger.

I detaljevisningen for et objekt skal du klikke på den blå redigeringsknap nederst til højre (hvis du ikke kan se den, har din bruger ikke redigeringstilladelser). Klik på fanen "galleri", og klik på den blå +-knap.

Der åbnes en dialogboks, som indeholder de samme felter som beskrevet i det foregående afsnit. Klik på "gem" for at uploade filen, tilføje et nyt medieobjekt og knytte det til det viste objekt.

Formularerne til nye objekter i +-menuen i den øverste applinje kan også uploade en ny mediefil. Bidragydere, som kan tilføje, men ikke redigere objekter, kan kun vælge eksisterende mediefiler her.

## Profilbilleder

Det første billede i en persons galleri bruges som vedkommendes profilbillede. I redigeringstilstand er det markeret med mærket "Profilbillede". Hvis du vil bruge et andet billede, skal du flytte det til den første position med pileknapperne på galleriets miniaturebilleder eller trække det derhen: med musen skal du trykke på miniaturebilledet og flytte det; på en berøringsskærm skal du trykke på det og holde det nede, indtil det løftes.
Hvis en person endnu ikke har nogen mediefiler, viser redigeringstilstanden i stedet pladsholderen **Tilføj profilbillede**. Klik på den for at uploade en ny mediefil eller vælge en eksisterende.

## Knyt eksisterende mediefiler til et objekt, når det oprettes

Når du opretter en ny person, familie, begivenhed, sted, kilde eller kildehenvisning, indeholder formularen en sektion med navnet "Medie". Her kan du vælge et eller flere eksisterende medieobjekter, som knyttes til det nye objekt, når du gemmer det.

Når du opretter en person sammen med vedkommendes fødsels- og dødsbegivenheder, knyttes de valgte medieobjekter kun til personen, ikke til begivenhederne.

## Gennemse mediefiler

Medievisningen viser medieobjekterne som et galleri med miniaturebilleder eller som en liste; dit valg huskes i din browser. Ligesom de andre [listevisninger](../lists/) kan den sorteres (herunder efter dato), filtreres og bruges til at vælge og slette mediefiler samlet.

Hvis du klikker på en flise i galleriet, åbnes mediet i lightboxen. Brug piletasterne, stryg, eller klik på pileknapperne for at gå gennem de filtrerede og sorterede resultater på tværs af sider. Knappen **Detaljer** i lightboxen åbner medieobjektets side. Hvis du klikker på en række i listevisningen, åbnes medieobjektets side direkte.

Videoer vises med et miniaturebillede og en afspilningsknap. Lyd- og videofiler kan afspilles på medieobjektets side, i lightboxen, i [blogindlæg](../blog/) og ved indlejring i noter.

## Tekstgenkendelse (OCR)

Hvis serveradministratoren har aktiveret understøttelse af OCR, vises knappen "Tekstgenkendelse" under billedet i et medieobjekts detaljevisning.

Klik på "Tekstgenkendelse", vælg sproget for den tekst, der vises på billedet, og klik derefter på "Kør". Billedet behandles med [Tesseract OCR](https://github.com/tesseract-ocr/tesseract), og den genkendte tekst vises nedenunder.

Hvis din bruger har redigeringstilladelser, skal du klikke på "Gem som note" for at oprette en ny note (af typen "Afskrift"), der indeholder den genkendte tekst, og knytte den til medieobjektet.

:::tip
OCR-nøjagtigheden afhænger i høj grad af billedkvaliteten og det valgte sprog. Hvis resultatet ser forkert ud, kan du prøve et andet sprog – historiske tyske dokumenter kræver for eksempel ofte Fraktur-varianten i stedet for almindeligt tysk.
:::
