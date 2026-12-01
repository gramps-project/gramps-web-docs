---
title: Registrering
description: Sådan registrerer du en ny brugerkonto på en Gramps Web-instans og får den aktiveret af træejeren.
---

I en installation med ét træ kan alle registrere en ny konto på en Gramps Web-instans, men den skal aktiveres manuelt af en webstedsejer, før den kan bruges til at logge ind.

I en installation med flere træer skal brugere desuden bruge træets ID for at tilmelde sig; i praksis betyder det, at de kan tilmelde sig ved hjælp af et registreringslink, som træejeren har delt.

## 1. Find registreringsformularen

På loginformularen på Gramps Webs startside er der normalt et link med teksten "Registrer en ny konto".

Hvis dette link mangler, er registrering enten deaktiveret på denne server, eller også er det en installation af Gramps Web med flere træer. Kontakt i begge tilfælde træejeren, som kan oprette en konto til dig eller sende dig et registreringslink.

Hvis serveren understøtter login med en ekstern konto (f.eks. Google, Microsoft eller din organisations single sign-on), tilbyder registreringssiden også disse muligheder. Hvis du vælger en af dem, oprettes din konto uden en adgangskode og uden den e-mailbekræftelse, der er beskrevet nedenfor. Medmindre serveren automatisk tildeler roller, skal kontoen stadig aktiveres af træejeren (trin 4).

Træejeren kan finde og kopiere registreringslinket under Settings/Administration.

## 2. Indsend registreringsformularen

Registreringsformularen har fire obligatoriske felter: brugernavn, adgangskode, e-mailadresse og fulde navn. Når alle fire felter er udfyldt, skal du klikke på "submit" for at starte registreringsprocessen.


## 3. Bekræft e-mailadressen

Når formularen er indsendt, sendes der en automatisk e-mail til den angivne e-mailadresse med et link til bekræftelse af e-mailadressen. Når du klikker på det, åbnes en bekræftelsesside.

Hvis bekræftelses-e-mailen ikke ankommer (og du har kontrolleret mappen Spam), kan det skyldes, at e-mail ikke er konfigureret korrekt af administratoren af Gramps Web-serveren.

## 4. Aktivér kontoen

Når e-mailadressen er blevet bekræftet, modtager træejeren en e-mailnotifikation og kan aktivere den nye brugerkonto ved at gå til sektionen "User administration" på indstillingssiden (som er tilgængelig via brugerikonet i den øverste applinje) og ændre brugerrollen fra "disabled" til en af de [andre roller](../../install_setup/users/).

Bemærk, at den nye bruger *ikke* modtager en automatisk notifikation om, at kontoen er blevet aktiveret, så det anbefales, at administratoren underretter brugeren personligt.
