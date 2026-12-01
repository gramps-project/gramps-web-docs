---
title: Suodatus Gramps Object Query Language -kielellä
description: 'Gramps Webin luetteloiden suodattaminen Gramps Object Query Language (GOQL) -kielellä: syntaksi, kentät ja esimerkit.'
---

[Objektiluetteloiden näkymissä](../lists/) (henkilöt, perheet, tapahtumat, ...) ja [tehtäväluettelossa](../tasks/) on suodatinkenttä [Gramps Object Query Language](https://github.com/DavidMStraub/gramps-object-query-language) (GOQL) -kielen lausekkeille.

Käyttääksesi sitä avaa suodatinpaneeli, kirjoita lauseke **GOQL**-kenttään ja paina Enter-näppäintä (tai napsauta **Apply**). Luettelo suodatetaan lausekkeen perusteella muiden aktiivisten suodattimien lisäksi. Jos lauseke ei kelpaa, kenttä merkitään virheelliseksi.

Lauseke koskee aina sen luettelon objekteja, jossa olet: Henkilöt-luettelossa `surname == 'Smith'` etsii henkilöt, joiden sukunimi on Smith.

:::note
GOQL-kenttä edellyttää Gramps Web API:n versiota 3.24 tai uudempaa.
:::

## Syntaksi

GOQL-lauseke näyttää Python-ohjelmointikielen ehdolta. Sinun ei tarvitse tuntea Pythonia käyttääksesi sitä – alla olevat esimerkit kattavat useimmat tarpeet.

### Vertailut

Vertailu on muotoa `field operator value`, esimerkiksi `surname == 'Smith'`.

Operator | Meaning
---------|--------
`==` | on yhtä suuri kuin
`!=` | ei ole yhtä suuri kuin
`<`, `<=` | on pienempi kuin, pienempi tai yhtä suuri kuin (aikaisempi, pienempi)
`>`, `>=` | on suurempi kuin, suurempi tai yhtä suuri kuin (myöhempi, suurempi)
`in [ ... ]` | on jokin luetelluista arvoista, esim. `surname in ['Meyer', 'Maier']`
`not in [ ... ]` | ei ole mikään luetelluista arvoista
`'text' in field` | kenttä sisältää tekstin, esim. `'mill' in surname`
`is None` | kenttä on tyhjä tai sitä ei ole, esim. `death.date.sortval is None`

Teksti kirjoitetaan yksi- tai kaksinkertaisiin lainausmerkkeihin (`'Smith'`), numeroita ei (`1850`). Vertailuja voi ketjuttaa, esim. `Date('1850') <= birth.date.sortval < Date('1900')`.

### Ehtojen yhdistäminen

Ehtoja voi yhdistää operaattoreilla `and` ja `or` sekä kääntää operaattorilla `not`. `and`-operaattorilla on etusija `or`-operaattoriin nähden; ryhmittele ehdot sulkeilla:

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### Tekstimallit

- `like(field, 'pattern')` vastaa mallia, jossa `%` tarkoittaa mitä tahansa tekstiä ja `_` yhtä merkkiä, esim. `like(given_name, 'J%')` kaikille etunimille, jotka alkavat kirjaimella "J".
- `regex(field, 'pattern')` vastaa [säännöllistä lauseketta](https://en.wikipedia.org/wiki/Regular_expression), esim. `regex(surname, '^M[ae][iy]er$')`.

`like` ja `'text' in field` eivät erottele isoja ja pieniä kirjaimia (SQLitessa tämä koskee vain kirjaimia A–Z ilman aksentteja). `regex` erottelee isot ja pienet kirjaimet.

### Kentät

Kenttä on objektin ominaisuuden nimi, kuten `gender` tai `gramps_id`, tai polku sisäkkäiseen ominaisuuteen, kuten `primary_name.first_name` tai `primary_name.surname_list[0].surname`. Hakasulkeilla valitaan luettelon alkio sen sijainnin perusteella, alkaen kohdasta 0. Käytettävissä olevat ominaisuudet ovat [Grampsin tietomallin](https://gramps-project.org/wiki/index.php/Gramps_Data_Model) ominaisuuksia. Jos kenttää ei ole olemassa, virheilmoituksessa luetellaan olemassa olevat kentät.

Käytettävissä on muutamia oikopolkuja:

- Henkilöillä on `given_name` ja `surname`, ensisijaisen nimen etunimi ja sukunimi.
- Henkilöillä on `birth` ja `death`, heidän syntymä- ja kuolintapahtumansa, esim. `birth.date.sortval` tai `death.place.name.value`.
- Perheillä on `father` ja `mother`, esim. `father.surname == 'Smith'`.
- Tapahtumilla on `place`, lähdeviitteillä `source` ja paikoilla `enclosed_by`, ympäröivä paikka.

Näitä voi ketjuttaa, esim. `father.birth.place.name.value` Perheet-luettelossa. Kahta kenttää voi myös verrata keskenään, esim. `father.surname == mother.surname`.

### Läheisten objektien luettelot

`any(collection, condition)` vastaa, jos vähintään yksi kokoelman alkio täyttää ehdon, ja `len(collection)` laskee alkiot. Ilman ehtoa `any(collection)` vastaa, jos kokoelma ei ole tyhjä. Kokoelmia ovat:

- lähes jokaisessa objektissa: `notes`, `citations`, `media` ja `tags`
- henkilöillä: `events`, `families` (kumppanina), `parent_families` (lapsena) ja `associations`
- perheillä: `children`
- kaikilla objekteilla: `backlinks`, objektit, jotka viittaavat siihen; niiden tyyppi voidaan tarkistaa `_class`-kentällä, esim. `any(backlinks, _class == 'Person')`

`any` ja `len` toimivat myös itse objektiin tallennetuissa luetteloissa, kuten `alternate_names` tai `primary_name.surname_list`.

### Vakiot ja tyypit

Grampsin kiinteät arvot ovat käytettävissä vakioina, kuten `Person.MALE`, `Person.FEMALE`, `Person.UNKNOWN` tai luotettavuustasot `Citation.CONF_VERY_LOW`–`Citation.CONF_VERY_HIGH`. Tyyppejä verrataan niiden `value`-arvoon vakioilla, kuten `EventType.BIRTH`, `FamilyRelType.MARRIED`, `NameType.BIRTH`, `PlaceType.VILLAGE` tai `RepositoryType.ARCHIVE`:

```python
type.value == EventType.BAPTISM
```

Itse syöttämilläsi mukautetuilla tyypeillä ei ole omaa vakiota.

### Päivämäärät

`Date('...')` muuntaa tekstinä kirjoitetun päivämäärän arvoksi, jota voi verrata päivämäärän `sortval`-arvoon, esim. `birth.date.sortval < Date('1800')`.

`sortval` on yksi ajanhetki, eikä se huomioi päivämäärän tyyppiä tai tarkkuutta: "ennen vuotta 1800", "noin vuonna 1800" ja "1800" saavat kaikki saman `sortval`-arvon, ja ajanjaksolle se on sen alku. Näiden huomioimiseksi vertaa päivämäärän `modifier`- tai `quality`-arvoa vakioihin, kuten `Date.MOD_ABOUT`, `Date.MOD_BEFORE`, `Date.MOD_AFTER`, `Date.MOD_RANGE`, `Date.MOD_SPAN` tai `Date.QUAL_ESTIMATED`:

```python
date.modifier == Date.MOD_ABOUT
```

## Kommentoidut esimerkit

Henkilöt-luettelo:

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

Naiset, joiden etunimi alkaa merkkijonolla "Mar".

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

Vuosina 1850–1899 syntyneet henkilöt.

```python
birth.place.name.value == death.place.name.value
```

Henkilöt, jotka syntyivät ja kuolivat paikassa, jolla on sama nimi.

```python
not any(notes)
```

Henkilöt, joilla ei ole muistiinpanoja.

```python
any(events, type.value == EventType.BURIAL)
```

Henkilöt, joilla on hautaustapahtuma.

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

Henkilöt, joilla on vaihtoehtoinen nimi, jonka sukunimi on Meyer.

Perheet-luettelo:

```python
len(children) > 10
```

Perheet, joissa on yli 10 lasta.

```python
len(children, gender == Person.FEMALE) == 3
```

Perheet, joissa on kolme tytärtä.

```python
mother.death.date.sortval < father.death.date.sortval
```

Perheet, joissa äiti kuoli ennen isää.

Tapahtumat-luettelo:

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

Kasteet paikassa nimeltä Berlin.

Lähdeviitteet-luettelo:

```python
confidence >= Citation.CONF_HIGH
```

Lähdeviitteet, joiden luotettavuus on korkea tai erittäin korkea.

Muistiinpanot-luettelo:

```python
'David' in text.string and private == True
```

Yksityiset muistiinpanot, jotka sisältävät tekstin "David".

```python
not any(backlinks)
```

Muistiinpanot, joita ei ole liitetty mihinkään objektiin.

## Täydellinen viite

Katso koko kielen viiteopas [GOQL-dokumentaatiosta](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md).
