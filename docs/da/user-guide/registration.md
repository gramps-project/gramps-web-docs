---
title: Registrering
---

I en enkelt-træ installation kan enhver registrere en ny konto på en Gramps Web instans, men den skal aktiveres manuelt af en site-ejer, før den kan bruges til at logge ind.

I en multi-træ installation kræver brugerne desuden træ-ID'et for at tilmelde sig; i praksis betyder det, at de kan tilmelde sig ved hjælp af et registreringslink delt af træejeren.

## 1. Find registreringsformular

På loginformularen på Gramps Web's startside er der normalt et link "Registrer ny konto".

Hvis dette link mangler, er registrering enten deaktiveret på denne server, eller det er en multi-træ installation af Gramps Web. I begge tilfælde, kontakt træejeren, som kan oprette en konto til dig eller sende dig et registreringslink.

Hvis serveren understøtter login med en ekstern konto (såsom Google, Microsoft eller din organisations single sign-on), tilbyder registreringssiden også disse. Valg af en af dem opretter din konto uden en adgangskode og uden e-mailbekræftelsen nedenfor. Medmindre serveren automatisk tildeler roller, skal kontoen stadig aktiveres af træejeren (trin 4).

Træejeren kan finde og kopiere registreringslinket under Indstillinger/Administration.

## 2. Indsend registreringsformular

Registreringsformularen har fire obligatoriske felter: brugernavn, adgangskode, e-mailadresse og fuldt navn. Når alle fire felter er udfyldt, skal du klikke på "indsend" for at starte registreringsprocessen.

## 3. Bekræft e-mailadresse

Efter formularen er indsendt, vil en automatiseret e-mail blive sendt til den angivne e-mailadresse med et e-mailbekræftelseslink. Klik på det for at åbne en bekræftelsesside.

Hvis bekræftelses-e-mailen ikke ankommer (og du har tjekket din Spam-mappe), kan det være, at e-mail ikke er blevet konfigureret korrekt af Gramps Web serveradministrator.

## 4. Aktiver konto

Efter e-mailadressen er blevet bekræftet, vil træejeren modtage en e-mailnotifikation og kan aktivere den nye brugerkonto ved at gå til sektionen "Brugeradministration" på indstillingssiden (tilgængelig via brugerikonet i den øverste app-bar) og ændre brugerrollen fra "deaktiveret" til en af de [andre roller](../../install_setup/users/).

Bemærk, at den nye bruger *ikke* vil modtage en automatiseret notifikation om, at deres konto er blevet aktiveret, så det er tilrådeligt for administratoren at informere dem personligt.
