---
title: HTTPS:n määrittäminen Let's Encryptin ja Docker Composen avulla
description: Gramps Webin tarjoaminen HTTPS:n kautta Nginx-käänteisvälityspalvelimella ja automaattisilla Let's Encrypt -varmenteilla Docker Composessa.
---

Kun Gramps Web tarjotaan julkiseen internetiin, **sen on käytettävä HTTPS-salausta**.

Erityisen kätevä vaihtoehto on käyttää Docker-kontissa toimivaa Nginx-käänteisvälityspalvelinta, joka luo Let's Encrypt -varmenteet automaattisesti. Tämä saavutetaan tällä [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml)-tiedostolla.
([nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf)-tiedosto on tallennettava samaan hakemistoon, jotta suurten mediatiedostojen lataaminen Gramps Webiin on mahdollista.)

Katso [acme-companion](https://github.com/nginx-proxy/acme-companion)-dokumentaatiosta, miten verkkotunnus määritetään.
