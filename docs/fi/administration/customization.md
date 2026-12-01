---
title: Mukauta puuta
description: Kuinka puun omistajat muuttavat Gramps Web -puun nimeä, värejä, sovelluksen otsikkoa ja kotisivua kaikille käyttäjille.
---

Puun omistajat ja ylläpitäjät voivat mukauttaa puun nimeä ja ulkoasua sekä sen kotisivua kaikille käyttäjille. Nämä asetukset löytyvät [hallinta-asetusten](../settings/) osioista **Puun asetukset** ja **Mukauttaminen**.

## Sukupuun nimi

:::note
Puun uudelleennimeäminen toimii vain [monipuuympäristössä](../../install_setup/multi-tree/) tai kun `TREE_ID` on määritetty erikseen [palvelimen määrityksissä](../../install_setup/configuration/). Oletusarvoisessa yhden puun asennuksessa, jossa `TREE_ID`-asetusta ei ole määritetty, tämä aiheuttaa virheen.
:::

Tämän avulla voit muuttaa taustalla olevan Gramps-sukutietokantapuun nimeä. Anna uusi nimi ja ota se käyttöön napsauttamalla **Nimeä uudelleen**.

:::tip
Jos haluat muuttaa vain sovelluspalkissa näkyvää nimeä nimeämättä tietokantaa uudelleen, käytä sen sijaan [Sovelluksen otsikko](#app-title) -asetusta.
:::

## Tutkijan tiedot

Aseta ensisijaisen tutkijan nimi, osoite ja yhteystiedot. Nämä tiedot upotetaan vientitiedostoihin (esim. GEDCOM-tiedostoihin).

## Teeman värit

Aseta Gramps Web -käyttöliittymälle mukautettu **ensisijainen väri** ja **korostusväri**. Nämä värit otetaan käyttöön kaikille tämän puun käyttäjille heti tallentamisen jälkeen.

Valitse värit värivalitsimilla ja napsauta sitten **Tallenna**. Palauta oletusarvot napsauttamalla **Palauta**.

## Sovelluksen otsikko

Aseta sovellukselle mukautettu otsikko. Jos otsikko on asetettu, se ohittaa sukupuun nimen selaimen otsikkorivillä ja sovelluksen yläpalkissa.

Anna otsikko ja napsauta **Tallenna**. Jätä kenttä tyhjäksi, jos haluat käyttää oletusarvoa (sukupuun nimeä).

## Kotisivun huomautus

Valitse Grampsin **Huomautus**-objekti näytettäväksi hallintapaneelin kotisivulla. Huomautuksen sisältö näytetään hallintapaneelin pääsarakkeiden alapuolella, ja se näkyy kaikille käyttäjille, joilla on käyttöoikeus puuhun.

Etsi ja valitse huomautus objektivalitsimella ja tallenna sitten. Tyhjennä nykyinen kotisivun huomautus napsauttamalla **Poista**.

## Kotisivun kuva

Valitse Grampsin **Media**-objekti näytettäväksi kuvana hallintapaneelin kotisivulla. Kun kuvaan yhdistetään kotisivun huomautus, kuva näkyy huomautustekstin vieressä. Ilman huomautusta näytetään vain kuva.

Etsi ja valitse mediaobjekti objektivalitsimella ja tallenna sitten. Tyhjennä nykyinen kotisivun kuva napsauttamalla **Poista**.

## Vienti-/tuontiasetukset

Puutason asetukset (sovelluksen otsikko, teeman värit, kotisivun huomautus/kuva jne.) voidaan viedä JSON-tiedostona varmuuskopiointia varten tai kopioitaviksi toiseen Gramps Web -esiintymään.

- Lataa nykyiset asetukset JSON-tiedostona napsauttamalla **Vie asetukset**.
- Lataa aiemmin viety JSON-tiedosto ja ota asetukset käyttöön napsauttamalla **Tuo puun asetukset**.
