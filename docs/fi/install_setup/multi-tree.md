---
title: Useiden puiden isännöinti
description: Kuinka isännöit useita erillisiä sukupuita yhdellä Gramps Web -palvelimella ja kuinka lisäät puita ja käyttäjiä niihin.
---

Oletusarvoisesti Gramps Web sallii pääsyn vain yhteen sukupuutietokantaan (&ldquo;puuhun&rdquo;), joka määritetään asetustiedostossa.

Gramps Web API -taustajärjestelmän versiosta 0.7.0 alkaen yhdestä asennuksesta on kuitenkin mahdollista palvella myös useita puita. Kukin käyttäjä on kuitenkin (tällä hetkellä) yhdistetty yhteen puuhun, joten tämä määritys ei sovellu puiden jakamiseen käyttäjien kesken, vaan useiden eristettyjen Gramps Web -esiintymien isännöintiin.

## Monipuutuen käyttöönotto

Ota monipuutuki käyttöön asettamalla `TREE`-määritysvaihtoehdoksi yksi tähti `*`, esimerkiksi asetustiedostossa:

```python
TREE = "*"
```

Tämä tekee kaikista palvelimen Gramps-tietokantahakemiston puista käytettävissä olevia (riittävien käyttäjäoikeuksien perusteella). Puun tunnus on alihakemiston nimi. Voit luetella olemassa olevat puut (nimet ja tunnukset) komennolla

```bash
python -m gramps_webapi --config /app/config/config.cfg tree list
```

Lisäksi sinun pitäisi asettaa `MEDIA_PREFIX_TREE`-määritysvaihtoehdoksi `True` varmistaaksesi, että mediatiedostot tallennetaan erillisiin alihakemistoihin. Muuten käyttäjät voivat käyttää mediatiedostoja, jotka kuuluvat puuhun, johon heillä ei ole käyttöoikeutta!

## Käyttäjätilin lisääminen tiettyyn puuhun

Voit lisätä käyttäjän tiettyyn puuhun yksinkertaisesti lisäämällä `--tree TREEID`-komentorivivaihtoehdon käyttäjän lisäämiskomentoon. Voit myös tehdä POST-pyynnön `/users/`-päätepisteeseen ja asettaa `tree`-ominaisuuden JSON-hyötykuormassa.

Käyttäjänimien on oltava yksilöllisiä *kaikissa* puissa. Sähköpostiosoitteiden ei tarvitse olla yksilöllisiä (Gramps Web API 3.22:sta alkaen), joten samalla henkilöllä voi esimerkiksi olla tilejä useissa puissa käyttäen yhtä sähköpostiosoitetta.

## Uuden puun luominen

Uuden puun luomiseen suositellaan POST-pyynnön tekemistä `/trees/`-päätepisteeseen Gramps CLI:n käyttämisen sijaan. Tämä käyttää puun tunnuksena UUIDv4-tunnusta, mikä parantaa tietoturvaa, koska nimeä ei voi arvata. Uudet puut käyttävät `NEW_DB_BACKEND`-määritysvaihtoehdossa asetettua tietokantataustajärjestelmää: SQLitea (oletus) tai SharedPostgreSQL:ää. Lisätietoja on kohdassa [PostgreSQL-tietokannan käyttäminen](../postgres/).


## Valtuuttaminen

Valtuuttamiseen (tunnuksen hakemiseen) tarvitaan vain käyttäjänimi ja salasana, kuten yksipuutilassa, koska puun tunnus tunnetaan kunkin käyttäjän kohdalla, joten sitä ei tarvitse antaa.


## Olemassa olevien mediatiedostojen siirtäminen

Jos haluat siirtää olemassa olevan Gramps Web -esiintymän monipuutukeen ja käytät paikallisia mediatiedostoja, voit yksinkertaisesti siirtää ne alkuperäisen sijainnin alihakemistoon, jonka nimenä on puun tunnus.

Jos käytät S3-palvelussa isännöityjä mediatiedostoja, voit käyttää `gramps-web-api`-repositorion `scripts`-hakemistossa olevaa komentosarjaa:

```bash
python scripts/s3_rename.py BUCKET_NAME TREE_ID
```

Tämä edellyttää, että tarvittavat käyttöavaimet on jo asetettu ympäristömuuttujiksi.


## Olemassa olevan käyttäjätietokannan siirtäminen

Jos haluat ottaa monipuutuen käyttöön ja käyttää olemassa olevia käyttäjiä uudelleen, sinun on määritettävä heidät tiettyyn puuhun. Voit käyttää tähän tarkoitettua seuraavaa komentoa:

```bash
python -m gramps_webapi --config /app/config/config.cfg user fill-tree TREE_ID
```


## Käyttöliittymän mukauttaminen

Kirjautumissivulta käytettävissä oleva rekisteröitymissivu ei toimi monipuuasetuksessa, koska rekisteröintiä varten on määritettävä puu. Siksi on suositeltavaa asettaa `hideRegisterLink` arvoon `true` [käyttöliittymän asetuksissa](../frontend-config/).
