---
title: Brug den indbyggede opgavestyring
description: Sådan planlægger, prioriterer og dokumenterer du din slægtsforskning med Gramps Webs indbyggede opgavestyring.
---

Gramps Web indeholder et indbygget værktøj til styring af slægtsforskningsopgaver. Det er beregnet til at gøre det muligt for dig at planlægge og prioritere, men også dokumentere dine opgaver. Derfor repræsenteres opgaver som kilder i Gramps-databasen. Når du har fuldført en opgave, kan det tilknyttede indhold fungere som en kilde, der dokumenterer forskningsprocessen.

## Grundlæggende om opgaver

Opgaver har følgende egenskaber:

- Status. Denne kan være "Åben", "I gang", "Blokeret" eller "Færdig"
- Prioritet. Denne kan være "Lav", "Mellem" eller "Høj"
- Mærker. Etiketterne er normale Gramps-mærker for den underliggende kilde. (Bemærk, at alle opgaver desuden har mærket `ToDo` for at identificere dem som opgaver, men dette mærke er skjult i opgavelisten for at undgå rod.)
- Titel. Vises i opgavelisten
- Beskrivelse. Et rich-text-felt, der kan bruges til at beskrive problemstillingen, men også dokumentere de fremskridt, der er gjort
- Medier. Eventuelle mediefiler, der er vedhæftet opgaven

## Opret en opgave

Da opgaver er normale Gramps-objekter, kan de redigeres eller oprettes af den samme gruppe brugere, som kan redigere eller oprette andre objekter (såsom personer eller begivenheder).

Klik på knappen + på siden med opgavelisten for at oprette en opgave. Angiv mindst en titel og eventuelt en prioritet, en beskrivelse, vedhæftede filer og mærker. Statussen vil altid være "Åben", når opgaven oprettes.

## Opgavelisten

Som standard sorteres opgavelisten efter status – færdige opgaver sidst – og inden for hver status efter prioritet, højeste først. Sorteringsmenuen i filterbjælken sorterer også efter prioritet, titel eller seneste ændring (nyeste først).

Klik på en opgave for at åbne den. Brugere med redigeringstilladelser kan også klikke på statusikonet for en opgave for at ændre dens status direkte i listen, f.eks. for at markere den som færdig.

Knappen **filter** over listen filtrerer opgaverne efter titel, status, prioritet eller mærke med et [GOQL](../goql/)-udtryk eller med det [avancerede filter](../lists/#advanced-filter). Hvis du markerer flere statustyper eller prioriteter, vises opgaver med en hvilken som helst af dem, f.eks. alle åbne og blokerede opgaver.

### Tavlevisning

Knapperne i slutningen af filterbjælken skifter mellem listen og en tavle med én kolonne pr. status. Brugere med redigeringstilladelser kan trække en opgave til en anden kolonne for at ændre dens status. I en kolonne sorteres opgaver altid efter prioritet og derefter efter seneste ændring. Brug listen, hvis du vil ændre flere opgaver på én gang.

### Skjulte færdige opgaver

Færdige opgaver skjules 14 dage efter deres seneste ændring, både i listen og på tavlen. Knappen **Vis … ældre færdige opgaver** viser dem midlertidigt igen. Knappen **Skjul færdige opgaver** i filterbjælken indstiller et andet antal dage eller viser dem alle permanent.

Denne indstilling og valget mellem liste og tavle gemmes i din browser separat for hvert træ og påvirker ikke andre brugere.

## Rediger en opgave

Opgavesiden har ikke en separat "redigeringstilstand" som andre Gramps-objekter:

- Klik på titlen for at redigere den. Tryk på Enter, klik på ✓, eller klik et andet sted for at gemme; tryk på Escape eller klik på ✕ for at annullere.
- Ændringer af status og prioritet anvendes med det samme.
- Klik på redigeringsknappen ved siden af sektionens overskrift for at redigere beskrivelsen eller de vedhæftede filer. Beskrivelsen gemmes med knappen "gem" under den; redigering af vedhæftede filer afsluttes med **Færdig**.
- Låseknappen angiver, om opgaven er privat. Opgavens beskrivelse får samme privatlivsindstilling.

Brugere uden redigeringstilladelser ser status og prioritet som tekst, og sektioner uden indhold er skjult.

Under titlen ser redaktører yderligere to knapper: **Rediger kilde** åbner den kilde, der repræsenterer opgaven, hvor dens øvrige noter, kildehenvisninger og attributter kan redigeres. **Slet** sletter opgaven efter en bekræftelse og vender tilbage til opgavelisten; den meddelelse, der vises, har en fortryd-knap, som kan gendanne opgaven.

## Masseændring af opgaveegenskaber

Brugere med redigeringstilladelser ser et afkrydsningsfelt på hver række i opgavelisten. Vælg opgaver, og brug **Angiv prioritet** eller **Angiv status** over listen for at ændre alle valgte opgaver på én gang.

## Opgaver i Gramps Desktop

Når du tilføjer opgaver via Gramps Web, får både kilderne og noterne tilknyttet mærket `ToDo`, så opgaverne vises i desktopversionens [To Do Notes Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) samt i [To Do Report](https://gramps-project.org/wiki/index.php/Addon:ToDoReport).

Følg disse retningslinjer for at tilføje eller redigere en opgave i Gramps Desktop:

- Tilføj en kilde med mærket `ToDo` og opgavens titel som titel
- Tilføj eventuelt en note til kilden med mærket `ToDo`, typen "To Do" og beskrivelsen som tekst
- Tilføj en attribut "Status", og angiv den til "Åben", "I gang", "Blokeret" eller "Færdig"
- Tilføj en attribut "Prioritet", og angiv den til 9 for lav, 5 for mellem eller 1 for høj (disse kontraintuitive værdier er hentet fra iCalendar-specifikationen)
