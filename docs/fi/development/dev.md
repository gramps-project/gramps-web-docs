---
title: 'Gramps Webin kehitys: yleiskatsaus'
description: Yleiskatsaus Gramps Webin kahteen komponenttiin – Python-taustajärjestelmään Gramps Web APIin ja JavaScript-käyttöliittymään – sekä niiden versiointiin.
---

Gramps Web on verkkosovellus, joka koostuu kahdesta erikseen kehitettävästä komponentista:

- **Gramps Web API** on Pythonilla kirjoitettu Flaskiin perustuva RESTful-rajapinta. Lähdekoodi on osoitteessa [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/). Se hallinnoi tietokannan käyttöä ja sukututkimustoimintoja hyödyntäen suoraan Grampsin Python-kirjastoa. Se toimii Gramps Webin taustajärjestelmänä. Kehitysdokumentaation löydät sivulta [Backend](../backend/).
- **Gramps Web Frontend** on Javascript-verkkosovellus, joka toimii Gramps Webin käyttöliittymänä. Lähdekoodi on osoitteessa [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/). Kehitysdokumentaation löydät sivulta [Frontend](../frontend/).

Huomautus versioinnista: Gramps Web API ja Gramps Webin käyttöliittymä versioidaan toisistaan riippumatta. Tällä hetkellä "Gramps Web" &ndash; yhdistetyllä sovelluksella &ndash; ei ole erillistä versionumeroa. Molemmat projektit noudattavat [SemVer-käytännön](https://semver.org/) mukaista versiointia.

Jos et ole Python- tai Javascript-kehittäjä mutta haluaisit silti osallistua Gramps Webin kehittämiseen, tutustu sivuun [Osallistu](../../contribute/contribute/).
