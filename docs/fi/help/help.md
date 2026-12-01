---
title: Hanki apua
description: Missä esittää kysymyksiä Gramps Webistä, miten ilmoittaa ongelmista ja miten ehdottaa uusia ominaisuuksia.
---

Jos kohtaat ongelmia tai tarvitset apua Gramps Webin kanssa, valitse jokin seuraavista vaihtoehdoista.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Foorumi</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Backend-ongelmat</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Frontend-ongelmat</a>

Alla on ohjeita siitä, mistä sinun kannattaa aloittaa.

## Kysymysten esittäminen

Virallisella Gramps Discourse -foorumilla on [erillinen kategoria Gramps Webille](https://gramps.discourse.group/c/gramps-web/). Käytä sitä, kun haluat esittää Gramps Webiä koskevia kysymyksiä, esimerkiksi

- Gramps Webin käyttöä koskevat kysymykset
- Gramps Webin määritystä koskevat kysymykset
- Gramps Webin käyttöönoton vianmääritys
- Ideat Gramps Webin parantamiseksi
- ...

## Ongelmistailmoittaminen

Jos kohtaat ongelman, jonka uskot olevan Gramps Webin ohjelmavirhe, ilmoita siitä GitHubissa.

Gramps Webissä käytettävälle koodille on kaksi erillistä GitHub-tietovarastoa: toinen käyttöliittymälle (&ldquo;frontend&rdquo;) ja toinen palvelinkoodille (&ldquo;backend&rdquo;):

- [Frontend-ongelmat](https://github.com/gramps-project/gramps-web/issues)
- [Backend-ongelmat](https://github.com/gramps-project/gramps-web-api/issues)


Jos et ole varma, mihin ilmoitus pitäisi tehdä, älä huoli, vaan valitse jompikumpi näistä &ndash; ylläpitäjät voivat tarvittaessa siirtää ilmoituksen.

Kummassakin tapauksessa ilmoita raportissasi aina seuraavat tiedot:

- Tiedot kokoonpanostasi (esimerkiksi docker-compose-tiedosto, josta arkaluonteiset arvot on poistettu, tai tieto siitä, käytätkö isännöityä versiota, kuten Grampshubia, tai esimääritettyä levykuvaa, kuten DigitalOceania)
- Versiotiedot. Saat ne näkyviin siirtymällä Gramps Webin Asetukset-sivun "System information" -välilehdelle ja kopioimalla kentässä näkyvät arvot. Niiden pitäisi näyttää suunnilleen tältä:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Parannusehdotukset

Voit vapaasti aloittaa yleisiä tulevia parannuksia koskevan keskustelun [foorumilla](https://gramps.discourse.group/c/gramps-web/). Voit myös tarkistaa ongelmasivuilta (katso linkit yllä), onko jokin tietty ominaisuus jo suunnitteilla tai työn alla.

Jos haluat ehdottaa rajattua erityisparannusta, voit vapaasti avata ominaisuuspyynnön sisältävän ilmoituksen suoraan asianmukaiseen frontend- tai backend-GitHub-tietovarastoon.
