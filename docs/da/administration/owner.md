---
title: Opret en konto til treejeren
description: Sådan opretter du den første administrator- eller treejerkonto for en ny Gramps Web-instans til opsætninger med ét eller flere træer.
---

Før du kan begynde at bruge Gramps Web, skal du oprette en konto til treejeren. Hvis der ikke findes nogen brugerkonto for et bestemt træ, vises en formular til oprettelse af en konto. Formularen afhænger af, om serveren er konfigureret til ét træ eller flere træer.

## Opsætning med ét træ: opret administratorkonto

På en server med en opsætning med ét træ vises der en formular til oprettelse af en administratorkonto, når der endnu ikke findes nogen brugerkonto. Administratorbrugeren er både ejer af det (enkelte) træ og administrator for installationen. Formularen giver også mulighed for at angive den e-mailkonfiguration, der er nødvendig for e-mailnotifikationer (f.eks. nulstilling af en brugeradgangskode). Hvis e-mailkonfigurationen allerede er blevet tilføjet via en konfigurationsfil eller miljøvariabler på serveren, kan denne del af formularen efterlades tom.

Adgangskoden skal indtastes to gange; formularen kan kun sendes, når begge indtastninger stemmer overens.

Hvis instansen allerede er blevet opsat, viser formularens adresse en meddelelse, der beder dig om at logge ind med en eksisterende konto i stedet.

## Opsætning med flere træer: opret administratorkonto

I en opsætning med flere træer vises den samme formular til oprettelse af en administratorkonto, hvis der ikke findes nogen brugere *i noget træ*, dvs. når serveren netop er blevet oprettet.

## Opsætning med flere træer: opret treejerkonto

I en opsætning med flere træer er hver bruger knyttet til ét enkelt træ. Selv hvis der allerede findes brugere i andre træer, kan der oprettes en treejer i webgrænsefladen, hvis der endnu ikke findes nogen ejer *for dette træ*.

Formularen til oprettelse af ejeren vises dog ikke automatisk på Gramps Webs startside, som er den samme for alle træer. I stedet kan den tilgås på `https://my-gramps-instance/firstrun/my-tree-id`, hvor `https://my-gramps-instance` er basisadressen for din Gramps Web-installation, og `my-tree-id` er ID'et for dit træ.

En mulig arbejdsgang for en webstedsadministrator til at oprette et nyt træ er at

- Oprette et træ via REST API'et og hente træ-ID'et for det nye træ
- Dele linket til formularen til oprettelse af ejeren med det relevante træ-ID med den kommende treejer

Formularen til oprettelse af treejeren svarer til formularen til oprettelse af administratoren, der er beskrevet ovenfor, bortset fra at den ikke giver mulighed for at ændre e-mailkonfigurationen (hvilket kun er tilladt for administratorer).
