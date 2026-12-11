---
title: Hanki apua
description: Missä esittää Gramps Webiä koskevia kysymyksiä, miten saat parempia vastauksia tekoälyavustajilta, miten ilmoittaa ongelmista ja miten ehdottaa uusia ominaisuuksia.
---

Jos kohtaat ongelmia tai tarvitset apua Gramps Webin kanssa, valitse jokin seuraavista vaihtoehdoista.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Foorumi</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Backend-ongelmat</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Frontend-ongelmat</a>

Alla on ohjeita siitä, mistä sinun kannattaa aloittaa.

## Kysymysten esittäminen

Virallisella Gramps Discourse -foorumilla on [erillinen kategoria Gramps Webille](https://gramps.discourse.group/c/gramps-web/). Käytä sitä esittääksesi Gramps Webiä koskevia kysymyksiä, esimerkiksi

- Kysymykset Gramps Webin käytöstä
- Kysymykset Gramps Webin määrityksistä
- Gramps Webin käyttöönoton vianmääritys
- Ideat Gramps Webin parantamiseksi
- ...

## Tekoälyavustajan käyttäminen

Jos [tekoälyavustaja](../../user-guide/chat/) on otettu käyttöön Gramps Webissäsi, voit kysyä siltä suoraan, miten jokin asia tehdään Gramps Webissä: se lukee tätä dokumentaatiota vastatakseen tällaisiin kysymyksiin (Gramps Web API 3.27+).

Yleiset tekoälyavustajat, kuten ChatGPT tai Claude, tietävät usein vain vähän Gramps Webistä.
Saat parempia vastauksia antamalla avustajalle kysymyksesi yhteydessä linkin [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt): se sisältää kaikki tämän dokumentaation sivut, joten avustaja voi lukea tarvitsemansa sivut.
Vastaukset voivat silti olla vääriä, joten tarkista ne dokumentaatiosta.

## Ongelmatilanteista ilmoittaminen

Jos kohtaat ongelman, jonka uskot olevan Gramps Webin ohjelmistovirhe, ilmoita siitä GitHubissa.

Gramps Webissä käytetylle koodille on kaksi erillistä GitHub-säilöä: toinen käyttöliittymälle (&ldquo;frontend&rdquo;) ja toinen palvelinkoodille (&ldquo;backend&rdquo;):

- [Frontend-ongelmat](https://github.com/gramps-project/gramps-web/issues)
- [Backend-ongelmat](https://github.com/gramps-project/gramps-web-api/issues)


Jos et ole varma, mihin sinun pitäisi ilmoitus tehdä, älä huoli, vaan valitse jompikumpi &ndash; ylläpitäjät voivat tarvittaessa siirtää ilmoituksen oikeaan paikkaan.

Liitä ilmoitukseesi aina seuraavat tiedot:

- Tietoja määrityksistäsi (esim. docker-compose-tiedosto, josta arkaluonteiset arvot on poistettu, tai tieto siitä, käytätkö isännöityä versiota, kuten Grampshubia, tai valmiiksi määritettyä näköistiedostoa, kuten DigitalOceania)
- Versiotiedot. Saat ne siirtymällä Gramps Webin Settings-sivun "System information" -välilehdelle ja kopioimalla kentässä näkyvät arvot. Niiden pitäisi näyttää suunnilleen tältä:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Parannusehdotukset

Voit vapaasti aloittaa keskustelun yleisistä ideoista ja tulevista parannuksista [foorumilla](https://gramps.discourse.group/c/gramps-web/). Voit myös tarkistaa ongelmasivuilta (katso yllä olevat linkit), onko jokin tietty ominaisuus jo suunniteltu tai työn alla.

Jos sinulla on tarkasti rajattu parannusehdotus, voit avata ominaisuuspyynnön suoraan asianmukaiseen frontend- tai backend-GitHub-säilöön.


Translated document in Finnish:
