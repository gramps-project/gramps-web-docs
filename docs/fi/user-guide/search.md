---
title: Haku
description: Kuinka löydät ihmisiä, paikkoja, lähteitä ja muita tietueita Gramps Webin kokotekstihaulla sekä haun syntaksi.
---

Hakusivulle pääset napsauttamalla suurennuslasikuvaketta sovelluksen yläpalkissa tai painamalla `s` [pikanäppäintä](../shortcuts/).

## Kokotekstihaku

Kirjoita kysely hakukenttään. Tulokset näkyvät kirjoittaessasi toisesta merkistä alkaen; hae yhden merkin sisältävällä kyselyllä painamalla Enter-näppäintä. Gramps Web hakee kaikista kohdetyypeistä – ihmisistä, perheistä, tapahtumista, paikoista, lähteistä, viittauksista, arkistoista, muistiinpanoista ja mediasta – ja palauttaa osumat merkityksellisyyden mukaan järjestettyinä. Tyhjennä haku napsauttamalla kentän tyhjennyspainiketta tai painamalla Escape-näppäintä.

Jokaisessa tuloksessa näkyvät kohdetyyppi, sen nimi ja joitakin tietoja, kuten henkilön syntymä ja kuolema, perheen avioliitto, lähteen tekijä tai muistiinpanon ensimmäinen rivi. Avaa vastaava tietosivu napsauttamalla mitä tahansa tulosta.

## Haun syntaksi

- **Kaikkien sanojen on täsmättävä.** `Müller Berlin` löytää kohteet, jotka sisältävät molemmat sanat.
- **`or`** löytää kohteet, jotka sisältävät jommankumman sanan, esimerkiksi `Meyer or Maier`. Sanojen väliin voi kirjoittaa myös `and`, mutta sillä ei ole vaikutusta.
- `or` koskee suoraan sen vieressä olevia sanoja: `Meyer or Maier Berlin` tarkoittaa "(Meyer or Maier) and Berlin". Sulkeita ei tueta.
- **Lainausmerkit** täsmäävät lauseeseen eli sanoihin tässä järjestyksessä: `"Johann Georg"`.
- **Jokerimerkki:** lopussa oleva `*` täsmää mihin tahansa loppuosaan, esimerkiksi `Mey*` täsmää sanoihin "Meyer", "Meyers", "Meyerhofer" jne. Tämä toimii myös lauseissa: `"Johann Georg"*`.
- **Viimeinen sana täydennetään.** Jos kysely päättyy kirjaimeen tai numeroon, se haetaan ikään kuin kysely päättyisi merkkiin `*`, joten `Anna Smi` löytää jo nimen "Anna Smith". Jos haluat hakea viimeisen sanan täsmälleen, päätä kysely välilyöntiin tai kirjoita sana lainausmerkkeihin. Sama koskee kohdetyyppien valitsinten hakukenttiä ja [karttaa](../map/#search).
- `or` ja `and` tunnistetaan kirjainkoosta riippumatta. Jos haluat hakea jompaakumpaa näistä sanoista itsestään, kirjoita se lainausmerkkeihin.
- Sanoja ei voi jättää pois; "not"-toimintoa ei ole.

## Mitä haku löytää

- Aksenttimerkkien ei tarvitse täsmätä: "Müller" löytää myös sanan "Muller", ja "muller" löytää sanan "Müller".
- Perheet ja tapahtumat löytyvät myös niiden henkilöiden nimillä, esimerkiksi "Müller" löytää kaikkien Müller-nimisten henkilöiden perheet ja tapahtumat. Nämä tulokset sijoitetaan suorien osumien alapuolelle.
- Vakiotyypit löytyvät niiden käyttöliittymässä käytetyillä nimillä, esimerkiksi "Taufe" löytää kasteet saksankielisessä käyttöliittymässä.
- Alaviivat erottavat sanat, joten "microfilm" löytää mediatiedoston nimeltä `scanned_microfilm.png`.
- Käyttäjät, jotka eivät voi tarkastella yksityisiä tietueita, eivät löydä kohteita yksityisten tietojen kautta, kuten perhettä yksityisen jäsenen nimen perusteella.

## Suodatus kohdetyypin mukaan

Hakukentän alapuolella olevilla kunkin kohdetyypin vaihtopainikkeilla (Ihmiset, Perheet, Tapahtumat, Paikat, …) voit rajata tulokset yhteen tai useampaan tiettyyn tyyppiin. Oletusarvoisesti haku tehdään kaikista tyypeistä. Yhden tai useamman vaihtopainikkeen aktivointi rajoittaa tulokset vain kyseisiin tyyppeihin.
