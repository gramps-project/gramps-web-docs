---
title: Private poster
description: 'Sådan fungerer private poster i Gramps Web: hvem der kan se dem, hvordan du markerer poster som private, og hvad du skal være opmærksom på.'
---

Alle poster i træet kan markeres som private. Sammen med [brugerrollerne](../../install_setup/users/#user-roles) afgør dette, hvem der kan se hvad.

## Hvem kan se hvad

Gramps Web er aldrig åbent for offentligheden: kun brugere med en konto kan se noget. "Offentlig" i Gramps betyder ganske enkelt "ikke privat", dvs. synlig for alle brugere, der er logget ind på træet.

| Rolle | Offentlige poster | Private poster |
|---|---|---|
| Gæst | vis | – |
| Medlem | vis | vis |
| Bidragyder | vis, tilføj | vis, tilføj |
| Redaktør, ejer, administrator | vis, tilføj, rediger, slet | vis, tilføj, rediger, slet |

For gæster findes private poster ikke: de udelades fra sider, lister, søgeresultater, diagrammer, rapporter, eksporter og svar fra AI-assistenten. Dette håndhæves, når serveren læser databasen, ikke ved at skjule ting i appen, så en gæst kan heller ikke få adgang til private data på nogen anden måde.

Konti, der endnu ikke er blevet godkendt (efter [selvregistrering](../registration/)), kan slet ikke logge ind.

Hvis slægtninge eller andre personer med en gæstekonto derfor ikke skal kunne se bestemte oplysninger, skal du markere dem som private. Hvis alle brugere af et træ må se alt, skal du give dem medlemsrollen (eller en højere rolle), og så er der ikke behov for at markere noget som privat.

## Nulevende personer er ikke private automatisk

Intet gøres automatisk privat – heller ikke personer, der stadig er i live. Data om nulevende personer er synlige for gæster, indtil du markerer dem som private. Dette gælder også importerede træer.

Sådan gør du personer, der sandsynligvis er i live, private i Gramps Web:

1. Åbn [det avancerede filter](../lists/#advanced-filter) på personlisten, og tilføj betingelsen "Personer sandsynligvis i live" (lad datoen være tom for i dag). Anvend filteret.
2. Klik på **Vælg**, markér afkrydsningsfeltet i overskriften, og vælg **Vælg alle**.
3. Vælg handlingen **Privatliv**, og markér posterne som private.

"Personer sandsynligvis i live" estimeres ud fra personens og deres slægtninges datoer. Personer uden anvendelige datoer betragtes som levende. Kontrollér resultatet, og vær opmærksom på, at estimatet kan ændre sig, efterhånden som du tilføjer data.

Når du markerer en person som privat, skjules personen, men ikke deres begivenheder, noter, medier eller familier – se nedenfor. Gramps Desktop har flere værktøjer til at indstille privatliv for mange relaterede poster på én gang, og dem kan du bruge sammen med [Sync-tilføjelsen](../../administration/sync/).

Personer, der dør senere, bliver heller ikke automatisk offentlige. Om du ønsker det, er op til dig – mange forskere foretrækker at holde indsamlede oplysninger private i en periode.

## Sådan læser du låseikonerne

Brugere, der kan se private data, får vist en lås ved siden af private elementer. Der findes to slags:

- **Udfyldt lås** – selve posten er privat. På en persons side betyder en udfyldt lås ved siden af en begivenhed for eksempel, at begivenheden er privat, og ved siden af et barn, at barnet er privat.
- **Konturlås** – kun *linket* er privat, ikke den post, det fører til. En persons link til en begivenhed kan for eksempel være privat, mens selve begivenheden er offentlig. Begivenheden skjules så på personens side, men er stadig synlig andre steder, f.eks. på siderne for andre deltagere eller på begivenhedslisten.

Hvis både posten og dens link er private, vises den udfyldte lås.

Den samme skelnen gælder for børn (barnet eller barnets link til familien), relationer, kildearkivernes links og medier i et galleri. Navne, attributter, adresser og URL'er hører til deres post og har kun den udfyldte lås.

## Sådan gør du noget privat

Du skal have redigeringstilladelser for at ændre privatlivsindstillinger.

- **En hel post**: Åbn dens side, gå i redigeringstilstand, og klik på låseknappen på værktøjslinjen.
- **En del af en post** – et alternativt navn, en attribut, en adresse, en URL, en relation, et barnelink eller et arkivlink: Åbn redigeringsdialogen for elementet, og slå kontakten **Privat** til. Det primære navn har ingen kontakt, eftersom personen ellers ville blive vist som "Privat".
- **En begivenhed fra en persons eller families side**: Begivenhedens redigeringsdialog har en privatlivskontakt for selve begivenheden. Hvis begivenheden deles med andre personer, kan den først redigeres efter **Rediger for alle**, eftersom den er privat for dem alle.
- **En persons link til en begivenhed**: Åbn deltagerens række i redigeringstilstand på begivenhedssiden. Privatlivskontakten dér gælder kun denne deltagers link, så begivenheden forbliver synlig for de øvrige deltagere.
- **Et medieobjekt i et galleri**: Klik på låsen i hjørnet af feltet i redigeringstilstand.
- **Mange poster på én gang**: Vælg dem på en liste, og brug handlingen **Privatliv**; se [Lister](../lists/#tags-and-privacy).

Hvis du vil kontrollere, hvilke poster på en liste der er private, skal du slå kolonnen **Privatliv** til i listens kolonnevælger.

## Ting, du skal være opmærksom på

- Når du gør en post privat, bliver de poster, den linker til, ikke private. Hvis en person er privat, er deres begivenheder, de familier, de tilhører, og de noter, der er knyttet til dem, stadig synlige, medmindre de selv er private. Brug det avancerede filter eller kolonnen **Privatliv** til at kontrollere relaterede poster.
- Når du gør en familie eller begivenhed privat, skjules den, men ikke personerne i den.
- [DNA-match og Y-DNA-data](../dna-matches/#private-matches) har deres egen **Privat**-kontakt i dialogerne.
- Eksporter og mediearkiver, der er oprettet af en bruger, som ikke kan se private data, indeholder ingen private poster eller filer.
- Privatliv er en Gramps-funktion, så poster, der er markeret som private i Gramps Desktop, også er private i Gramps Web, og omvendt.
