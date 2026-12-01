---
title: Filtrering med Gramps Object Query Language
description: 'Sådan filtrerer du lister i Gramps Web med Gramps Object Query Language (GOQL): syntaks, felter og eksempler.'
---

Visningerne af [objektlister](../lists/) (personer, familier, hændelser, ...) og [opgavelisten](../tasks/) har et filterfelt til udtryk i [Gramps Object Query Language](https://github.com/DavidMStraub/gramps-object-query-language) (GOQL).

For at bruge det skal du åbne filterpanelet, skrive et udtryk i feltet **GOQL** og trykke på Enter (eller klikke på **Anvend**). Listen filtreres efter udtrykket oven i eventuelle andre aktive filtre. Hvis udtrykket er ugyldigt, markeres feltet som en fejl.

Udtrykket gælder altid for objekterne på den liste, du er på: På personlisten finder `surname == 'Smith'` personer med efternavnet Smith.

:::note
GOQL-feltet kræver Gramps Web API 3.24 eller nyere.
:::

## Syntaks

Et GOQL-udtryk ligner en betingelse i programmeringssproget Python. Du behøver ikke kende Python for at bruge det – eksemplerne nedenfor dækker de fleste behov.

### Sammenligninger

En sammenligning har formen `field operator value`, for eksempel `surname == 'Smith'`.

Operator | Betydning
---------|--------
`==` | er lig med
`!=` | er ikke lig med
`<`, `<=` | er mindre end, mindre end eller lig med (tidligere, mindre)
`>`, `>=` | er større end, større end eller lig med (senere, større)
`in [ ... ]` | er en af de angivne værdier, f.eks. `surname in ['Meyer', 'Maier']`
`not in [ ... ]` | er ingen af de angivne værdier
`'text' in field` | feltet indeholder teksten, f.eks. `'mill' in surname`
`is None` | feltet er tomt eller findes ikke, f.eks. `death.date.sortval is None`

Tekst skrives i enkelte eller dobbelte anførselstegn (`'Smith'`), tal skrives uden (`1850`). Sammenligninger kan kædes sammen, f.eks. `Date('1850') <= birth.date.sortval < Date('1900')`.

### Kombination af betingelser

Betingelser kan kombineres med `and` og `or` og inverteres med `not`. `and` har forrang frem for `or`; brug parenteser til at gruppere betingelser:

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### Tekstmønstre

- `like(field, 'pattern')` matcher et mønster, hvor `%` står for vilkårlig tekst, og `_` for et enkelt tegn, f.eks. `like(given_name, 'J%')` for alle fornavne, der begynder med "J".
- `regex(field, 'pattern')` matcher et [regulært udtryk](https://en.wikipedia.org/wiki/Regular_expression), f.eks. `regex(surname, '^M[ae][iy]er$')`.

`like` og `'text' in field` ignorerer forskellen på store og små bogstaver (i SQLite gælder dette kun bogstaverne A–Z uden accenter). `regex` skelner mellem store og små bogstaver.

### Felter

Et felt er navnet på en egenskab ved objektet, f.eks. `gender` eller `gramps_id`, eller en sti til en indlejret egenskab, f.eks. `primary_name.first_name` eller `primary_name.surname_list[0].surname`. De kantede parenteser vælger et element på en liste ud fra dets position, der begynder ved 0. De tilgængelige egenskaber er dem i [Gramps-datamodellen](https://gramps-project.org/wiki/index.php/Gramps_Data_Model). Hvis et felt ikke findes, viser fejlmeddelelsen de felter, der findes.

Der findes nogle genveje:

- Personer har `given_name` og `surname`, fornavnet og efternavnet fra det primære navn.
- Personer har `birth` og `death`, deres fødsels- og dødsbegivenheder, f.eks. `birth.date.sortval` eller `death.place.name.value`.
- Familier har `father` og `mother`, f.eks. `father.surname == 'Smith'`.
- Hændelser har `place`, kildehenvisninger har `source`, og steder har `enclosed_by`, det overordnede sted.

Disse kan kædes sammen, f.eks. `father.birth.place.name.value` på familielisten. To felter kan også sammenlignes med hinanden, f.eks. `father.surname == mother.surname`.

### Lister over relaterede objekter

`any(collection, condition)` matcher, hvis mindst ét element i en samling opfylder betingelsen, og `len(collection)` tæller elementerne. Uden en betingelse matcher `any(collection)`, hvis samlingen ikke er tom. Samlinger er:

- på næsten alle objekter: `notes`, `citations`, `media` og `tags`
- på personer: `events`, `families` (som partner), `parent_families` (som barn) og `associations`
- på familier: `children`
- på alle objekter: `backlinks`, de objekter, der henviser til det, hvis type kan testes med `_class`, f.eks. `any(backlinks, _class == 'Person')`

`any` og `len` fungerer også for lister, der er gemt direkte i objektet, f.eks. `alternate_names` eller `primary_name.surname_list`.

### Konstanter og typer

Faste værdier i Gramps er tilgængelige som konstanter, f.eks. `Person.MALE`, `Person.FEMALE`, `Person.UNKNOWN` eller konfidensniveauerne `Citation.CONF_VERY_LOW` til `Citation.CONF_VERY_HIGH`. Typer sammenlignes via deres `value` med konstanter som `EventType.BIRTH`, `FamilyRelType.MARRIED`, `NameType.BIRTH`, `PlaceType.VILLAGE` eller `RepositoryType.ARCHIVE`:

```python
type.value == EventType.BAPTISM
```

Brugerdefinerede typer, som du selv har indtastet, har ingen egen konstant.

### Datoer

`Date('...')` omdanner en dato skrevet som tekst til en værdi, der kan sammenlignes med `sortval` for en dato, f.eks. `birth.date.sortval < Date('1800')`.

`sortval` er et enkelt tidspunkt og ignorerer datoens type og præcision: "før 1800", "omkring 1800" og "1800" har alle samme `sortval`, og for et interval eller en periode er det begyndelsen. Hvis du vil tage dette med i betragtningen, skal du sammenligne datoens `modifier` eller `quality` med konstanter som `Date.MOD_ABOUT`, `Date.MOD_BEFORE`, `Date.MOD_AFTER`, `Date.MOD_RANGE`, `Date.MOD_SPAN` eller `Date.QUAL_ESTIMATED`:

```python
date.modifier == Date.MOD_ABOUT
```

## Kommenterede eksempler

Personliste:

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

Kvinder, hvis fornavn begynder med "Mar".

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

Personer født fra 1850 til 1899.

```python
birth.place.name.value == death.place.name.value
```

Personer, der blev født og døde på et sted med samme navn.

```python
not any(notes)
```

Personer uden noter.

```python
any(events, type.value == EventType.BURIAL)
```

Personer med en begravelsesbegivenhed.

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

Personer med et alternativt navn med efternavnet Meyer.

Familieliste:

```python
len(children) > 10
```

Familier med mere end 10 børn.

```python
len(children, gender == Person.FEMALE) == 3
```

Familier med tre døtre.

```python
mother.death.date.sortval < father.death.date.sortval
```

Familier, hvor moderen døde før faderen.

Hændelsesliste:

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

Dåb på et sted med navnet Berlin.

Kildehenvisningsliste:

```python
confidence >= Citation.CONF_HIGH
```

Kildehenvisninger med høj eller meget høj konfidens.

Noteliste:

```python
'David' in text.string and private == True
```

Private noter, der indeholder "David".

```python
not any(backlinks)
```

Noter, der ikke er knyttet til noget objekt.

## Fuld reference

Den fulde sprogreference finder du i [GOQL-dokumentationen](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md).
