---
title: Registrering
description: Sådan registrerer du en ny brugerkonto på en Gramps Web-instans og får den aktiveret af treejeren.
---

I en installation med ét træ kan alle registrere en ny konto på en Gramps Web-instans, men den skal aktiveres manuelt af en webstedsejer, før den kan bruges til at logge ind.

I en installation med flere træer skal brugere desuden bruge træets ID for at tilmelde sig; i praksis betyder det, at de kan tilmelde sig ved hjælp af et registreringslink, som treejeren har delt.

## 1. Find registreringsformularen

På loginformularen på Gramps Webs startside er der normalt et link med teksten "Registrer ny konto".

Hvis dette link mangler, er registrering enten deaktiveret på denne server, eller også er det en installation af Gramps Web med flere træer. Kontakt i begge tilfælde treejeren, som kan oprette en konto til dig eller sende dig et registreringslink.

Hvis serveren understøtter login med en ekstern konto (f.eks. Google, Microsoft eller din organisations single sign-on), tilbyder registreringssiden også disse muligheder. Hvis du vælger en af dem, oprettes din konto uden en adgangskode og uden den e-mailbekræftelse, der er beskrevet nedenfor. Medmindre serveren tildeler roller automatisk, skal kontoen stadig aktiveres af treejeren (trin 4).

Treejeren kan finde og kopiere registreringslinket under [Indstillinger > Administrer brugere](../../administration/users/#registration-link-multi-tree-setup-only).

## 2. Indsend registreringsformularen

Registreringsformularen har fire obligatoriske felter: brugernavn, adgangskode, e-mailadresse og fulde navn. Når alle fire felter er udfyldt, skal du klikke på "indsend" for at starte registreringsprocessen.


## 3. Bekræft e-mailadressen

Når formularen er indsendt, sendes der automatisk en e-mail til den angivne e-mailadresse med et link til bekræftelse af e-mailadressen. Når du klikker på det, åbnes en bekræftelsesside.

Hvis bekræftelses-e-mailen ikke kommer frem (og du har kontrolleret din spammappe), kan det skyldes, at e-mail ikke er blevet konfigureret korrekt af Gramps Web-serverens administrator.

## 4. Aktivér kontoen

Når e-mailadressen er blevet bekræftet, modtager treejeren en e-mailnotifikation og kan aktivere den nye brugerkonto under **Indstillinger > Administrer brugere**, hvor den står under **Afventende konti**, ved at ændre brugerrollen fra "deaktiveret" til en af de [andre roller](../../install_setup/users/).

Bemærk, at den nye bruger *ikke* modtager en automatisk notifikation om, at kontoen er blevet aktiveret, så det anbefales, at administratoren underretter vedkommende personligt.
