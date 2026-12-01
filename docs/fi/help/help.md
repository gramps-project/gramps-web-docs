---
title: Hanki apua
description: Mistä kysyä Gramps Webiä koskevia kysymyksiä, miten saat parempia vastauksia tekoälyavustajilta, miten ilmoittaa ongelmista ja miten ehdottaa uusia ominaisuuksia.
---

Jos kohtaat ongelmia tai tarvitset apua Gramps Webin kanssa, valitse jokin seuraavista vaihtoehdoista.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Foorumi</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Taustajärjestelmän ongelmat</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Käyttöliittymän ongelmat</a>

Alla on ohjeita siitä, mistä sinun kannattaa aloittaa.

## Kysymysten esittäminen

Virallisella Gramps Discourse -foorumilla on [erillinen kategoria Gramps Webille](https://gramps.discourse.group/c/gramps-web/). Käytä sitä esittääksesi kaikki Gramps Webiä koskevat kysymyksesi, esimerkiksi

- Kysymykset Gramps Webin käytöstä
- Kysymykset Gramps Webin määrityksistä
- Gramps Webin käyttöönoton vianmääritys
- Ideat Gramps Webin parantamiseksi
- ...

## Tekoälyavustajan käyttäminen

Yleiset tekoälyavustajat, kuten ChatGPT tai Claude, tietävät usein vain vähän Gramps Webistä.
Saat parempia vastauksia antamalla avustajalle kysymyksesi yhteydessä linkin [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt): se sisältää kaikki tämän dokumentaation sivut, joten avustaja voi lukea tarvitsemansa sivut.
Vastaukset voivat silti olla vääriä, joten tarkista ne dokumentaatiosta.

## Ongelmista ilmoittaminen

Jos kohtaat ongelman, jonka uskot olevan Gramps Webin ohjelmistovirhe, ilmoita siitä GitHubissa.

Gramps Webissä käytetylle koodille on kaksi erillistä GitHub-säilöä: toinen käyttöliittymälle (&ldquo;frontend&rdquo;) ja toinen palvelinkoodille (&ldquo;backend&rdquo;):

- [Käyttöliittymän ongelmat](https://github.com/gramps-project/gramps-web/issues)
- [Taustajärjestelmän ongelmat](https://github.com/gramps-project/gramps-web-api/issues)


Jos et ole varma, mihin säilöön ongelma pitäisi ilmoittaa, älä huoli, vaan valitse jompikumpi &ndash; ylläpitäjät voivat tarvittaessa siirtää ongelman.

Sisällytä ilmoitukseesi aina seuraavat tiedot:

- Tietoja ympäristöstäsi (esim. docker-compose-tiedosto, josta arkaluonteiset arvot on poistettu, tai tieto siitä, käytätkö isännöityä versiota, kuten Grampshubia, tai valmiiksi määritettyä levykuvaa, kuten DigitalOceania)
- Versiotiedot. Saat ne siirtymällä Gramps Webin Asetukset-sivun välilehdelle ”Järjestelmätiedot” ja kopioimalla ruudussa näkyvät arvot. Niiden pitäisi näyttää suunnilleen tältä:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Parannusehdotusten esittäminen

Yleisiä tulevien parannusten ideoita ja keskustelua varten voit avata keskustelun [foorumilla](https://gramps.discourse.group/c/gramps-web/). Voit myös tarkistaa ongelmasivuilta (katso yllä olevat linkit), onko jokin tietty ominaisuus jo suunnitteilla tai työn alla.

Jos kyse on rajattuun alueeseen liittyvästä tietystä parannuksesta, voit avata ominaisuuspyynnön suoraan asianmukaiseen käyttöliittymän tai taustajärjestelmän GitHub-säilöön.
