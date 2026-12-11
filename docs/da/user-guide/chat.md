---
title: Brug af AI-assistenten
description: Sådan stiller du AI-assistenten i Gramps Web spørgsmål om dit slægtstræ eller om Gramps Web og lader den foreslå ændringer.
---

Visningen **Assistent** i Gramps Web (hvis den er aktiveret i din installation) giver adgang til en AI-assistent, der besvarer spørgsmål om dit slægtstræ – og om, hvordan du bruger Gramps Web.

:::caution
Som med enhver AI-assistent kan svarene være forkerte. Brug linkene i svaret til at kontrollere de poster, det er baseret på.
:::

## Sådan fungerer det

Assistenten kender ikke dit træ på forhånd. For at besvare et spørgsmål slår en stor sprogmodel de nødvendige poster op, omtrent som du selv ville gøre:

- den søger i træet med [fuldtekstsøgningen](../search/),
- den filtrerer personer, begivenheder og familier efter kriterier som navne, datoer, steder eller antal børn,
- den finder en persons aner, efterkommere og andre slægtninge samt deres relation,
- den læser komplette poster for personer, familier, begivenheder, steder og noter.

Derefter svarer den ud fra de poster, den har fundet, med links til dem. Mens den arbejder, vises de værktøjer, den bruger, så du kan følge med. Spørgsmål, der tager længere tid, kører i baggrunden – du kan navigere væk og komme tilbage.

Assistenten besvarer kun spørgsmål om din familie ud fra dit træ, ikke ud fra sprogmodellens generelle viden – heller ikke om kendte personer. Hvis træet ikke indeholder oplysninger om noget, siger den det og nævner relaterede oplysninger, den har fundet, for eksempel i en note. Den kan kun se det, du har tilladelse til at se: Links til private poster vises som almindelig tekst for brugere, der ikke kan se dem.

Opfølgende spørgsmål bevarer konteksten fra tidligere spørgsmål i den samme samtale, så du kan spørge "Og hvornår døde han?" efter at have spurgt om en person.

## Hvad du kan spørge om

- **Fakta om personer**: "Hvornår blev Mary Smith født?" eller "Hvad hedder John Does børn?"
- **Slægtninge**: "Hvem er Jane Smiths bedsteforældre?" eller "Hvilke efterkommere af Johann Meyer emigrerede til Amerika?"
- **Søgninger med kriterier**: "Hvem blev født i London efter 1850?", "Vis vielser mellem 1920 og 1950" eller "Hvilke par havde fem eller flere børn?"
- **Steder**: "Hvilke begivenheder fandt sted i Paris?" eller "Hvem blev født i Danmark?" – steder inden for et større sted medtages.
- **Noter**: "Hvad siger noterne om Meyer-familiens gård?"

Spørgsmål, der kræver hele træet på én gang, såsom "Hvad er det mest almindelige fornavn?", fungerer mindre godt, eftersom assistenten kun ser et begrænset antal poster pr. opslag.

## Spørgsmål om Gramps Web

Du kan også spørge, hvordan du gør noget i Gramps Web, for eksempel "Hvordan slår jeg to personer sammen?" eller "Hvordan gør jeg en person privat?". Ved sådanne spørgsmål læser assistenten denne dokumentation i stedet for dit træ og linker til den side, som svaret er baseret på. Den fortæller dig også, hvis en funktion kræver en rolle, du ikke har, eller skal aktiveres af serveradministratoren. Dette fungerer, medmindre serveradministratoren har slået det fra.

## Spørgsmål om billeder

Hvis serveradministratoren har aktiveret det, har prompten en knap til at vedhæfte billeder. Du kan også indsætte et billede eller trække billedfiler til prompten. Der kan vedhæftes op til fire billeder til et spørgsmål, for eksempel en scanning af en kirkebog for at spørge "Hvem er nævnt i denne post, og findes de i mit træ?"

Billederne sendes kun sammen med det spørgsmål, de er vedhæftet. Opfølgende spørgsmål kan henvise til det, assistenten sagde om dem, men ikke til selve billederne, så vedhæft dem igen efter behov. Hvis dit træ har en grænse for AI-brug, tæller hvert billede som et ekstra spørgsmål.

## Lad assistenten ændre dit træ

Hvis serveradministratoren har aktiveret det, kan redaktører, ejere og administratorer bede assistenten om at ændre træet, for eksempel "Tilføj en dåb den 3. maj 1802 i St. Mary's for Johann Meyer" eller "Ret Annas Smiths fødselsår, det skal være 1871".

Assistenten ændrer aldrig noget af sig selv. Den svarer med et kort med **Foreslåede ændringer**, der viser alle poster, den vil tilføje, redigere eller slette, med de gamle værdier gennemstreget og de nye værdier fremhævet. Der sker ikke noget, før du klikker på **Anvend**. Ændringerne foretages derefter i ét trin, som du kan fortryde ligesom enhver anden redigering, fra den meddelelse, der vises, eller i [ændringshistorikken](../revisions/).

Gennemgå forslaget omhyggeligt, før du anvender det – især om assistenten har valgt den rigtige person, og om den ikke har tilføjet en ny post (såsom et sted eller en kilde), der allerede findes i dit træ under et lidt anderledes navn. Hvis et forslag ikke er helt rigtigt, skal du fortælle, hvad der skal ændres, så foreslår assistenten igen.

Når et forslag er blevet anvendt, kan ældre forslag i den samme samtale ikke længere anvendes, eftersom de blev lavet til træet, som det så ud før. Det samme sker, hvis en af de berørte poster er blevet ændret i mellemtiden.

## Tips til at stille spørgsmål

- **Navngiv personerne.** Assistenten ved ikke, hvem du er, eller hvem din startperson er, så spørg i stedet for "min bedstemor" om "Annas Smiths bedstemor (født 1950)". Du kan også bruge Gramps-id'er, f.eks. "børnene til I0042".
- **Vær specifik**, når navne er almindelige: "Hvornår blev den John Smith, der blev født i 1850 i Boston, gift?" er bedre end "Hvornår blev John Smith gift?"
- **Brug dit eget sprog.** Du kan spørge på dit eget sprog og få svar på samme sprog.
- **Spørg igen på en anden måde**, hvis et svar virker ufuldstændigt – for eksempel ved at angive det sted eller den tidsperiode, du er interesseret i.

:::tip
Del gerne dine erfaringer med ting, der fungerer og ikke fungerer, med fællesskabet.
:::
