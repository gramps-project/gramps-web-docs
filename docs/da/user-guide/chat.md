---
title: Brug af AI-assistenten
description: Sådan stiller du spørgsmål til AI-assistenten i Gramps Web om dit stamtræ og lader den foreslå ændringer.
---

Visningen **Assistent** i Gramps Web (hvis den er aktiveret i din installation) giver adgang til en AI-assistent, der besvarer spørgsmål om dit stamtræ.

:::caution
Som med enhver AI-assistent kan svarene være forkerte. Brug linksene i svaret til at kontrollere de poster, det er baseret på.
:::

## Sådan fungerer det

Assistenten kender ikke dit træ på forhånd. For at besvare et spørgsmål slår en stor sprogmodel de nødvendige poster op, omtrent som du selv ville gøre:

- den søger i træet med [fuldtekstsøgning](../search/),
- den filtrerer personer, begivenheder og familier efter kriterier som navne, datoer, steder eller antal børn,
- den finder en persons aner, efterkommere og andre slægtninge samt deres relation,
- den læser komplette poster for personer, familier, begivenheder, steder og noter.

Derefter svarer den ud fra de poster, den har fundet, med links til dem. Mens den arbejder, vises de værktøjer, den bruger, så du kan følge med. Spørgsmål, der tager længere tid, kører i baggrunden – du kan navigere væk og vende tilbage.

Assistenten svarer kun ud fra dit træ, ikke ud fra sprogmodellens generelle viden – heller ikke om kendte personer. Hvis træet ikke indeholder oplysninger om noget, siger den det og nævner relaterede oplysninger, den har fundet, f.eks. i en note. Den kan kun se det, du har tilladelse til at se: links til private poster vises som almindelig tekst for brugere, der ikke kan se dem.

Opfølgende spørgsmål bevarer konteksten fra tidligere spørgsmål i den samme samtale, så du kan spørge "Og hvornår døde han?" efter at have spurgt om en person.

## Hvad du kan spørge om

- **Fakta om personer**: "Hvornår blev Mary Smith født?" eller "Hvad hedder John Does børn?"
- **Slægtninge**: "Hvem er Jane Smiths bedsteforældre?" eller "Hvilke efterkommere af Johann Meyer emigrerede til Amerika?"
- **Søgninger med kriterier**: "Hvem blev født i London efter 1850?", "Vis vielser mellem 1920 og 1950" eller "Hvilke par fik fem eller flere børn?"
- **Steder**: "Hvilke begivenheder fandt sted i Paris?" eller "Hvem blev født i Danmark?" – steder inden for et større sted er inkluderet.
- **Noter**: "Hvad siger noterne om Meyer-familiens gård?"

Spørgsmål, der kræver hele træet på én gang, f.eks. "Hvad er det mest almindelige fornavn?", fungerer mindre godt, eftersom assistenten kun ser et begrænset antal poster pr. opslag.

## Spørgsmål om billeder

Hvis serveradministratoren har aktiveret det, har prompten en knap til at vedhæfte billeder. Du kan også indsætte et billede eller trække billedfiler over på prompten. Op til fire billeder kan vedhæftes et spørgsmål, f.eks. en scanning af en kirkebog for at spørge "Hvem er nævnt i denne post, og findes de i mit træ?"

Billederne sendes kun sammen med det spørgsmål, de er vedhæftet. Opfølgende spørgsmål kan referere til det, assistenten sagde om dem, men ikke til selve billederne, så vedhæft dem igen efter behov. Hvis dit træ har en grænse for AI-brug, tæller hvert billede som et ekstra spørgsmål.

## Lad assistenten ændre dit træ

Hvis serveradministratoren har aktiveret det, kan redaktører, ejere og administratorer bede assistenten om at ændre træet, f.eks. "Tilføj en dåb den 3. maj 1802 i St. Mary's for Johann Meyer" eller "Ret Annas Smiths fødselsår, det skal være 1871".

Assistenten ændrer aldrig noget på egen hånd. Den svarer med et kort med **Foreslåede ændringer**, som viser hver post, den ville tilføje, redigere eller slette, med de gamle værdier gennemstreget og de nye værdier fremhævet. Der sker ikke noget, før du klikker på **Anvend**. Ændringerne foretages derefter i ét trin, som du kan fortryde ligesom enhver anden redigering, enten fra den meddelelse, der vises, eller i [revisionshistorikken](../revisions/).

Kontrollér et forslag omhyggeligt, før du anvender det – især at assistenten har valgt den rigtige person, og at den ikke har tilføjet en ny post (f.eks. et sted eller en kilde), der allerede findes i dit træ under et lidt andet navn. Hvis et forslag ikke er helt rigtigt, skal du sige, hvad der skal ændres, hvorefter assistenten foreslår det igen.

Når et forslag er blevet anvendt, kan ældre forslag i den samme samtale ikke længere anvendes, eftersom de blev lavet til den version af træet, der fandtes før. Det samme sker, hvis en af de berørte poster er blevet ændret i mellemtiden.

## Tips til at stille spørgsmål

- **Nævn personerne.** Assistenten ved ikke, hvem du er, eller hvem din startperson er, så i stedet for "min bedstemor" skal du spørge om "Annas Smiths bedstemor (født 1950)". Du kan også bruge Gramps-id'er, f.eks. "børnene til I0042".
- **Vær specifik**, når navne er almindelige: "Hvornår blev den John Smith, der blev født i 1850 i Boston, gift?" er bedre end "Hvornår blev John Smith gift?"
- **Brug dit eget sprog.** Du kan spørge på dit eget sprog og få svar på det samme sprog.
- **Spørg igen på en anden måde**, hvis et svar virker ufuldstændigt – f.eks. ved at nævne det sted eller den tidsperiode, du er interesseret i.

:::tip
Del gerne dine erfaringer med ting, der fungerer og ikke fungerer, med fællesskabet.
:::
