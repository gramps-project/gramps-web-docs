---
title: Käyttäjäjärjestelmä
description: Gramps Webin käyttäjäroolien käyttöoikeudet ja se, miten palvelimen ylläpitäjät hallitsevat käyttäjiä komentoriviltä.
---

Gramps Webiä ei ole tarkoitettu asetettavaksi internetiin julkista käyttöä varten, vaan ainoastaan todennettujen käyttäjien käyttöön. Sivuston omistaja voi luoda käyttäjätilejä komentoriviltä tai verkkokäyttöliittymästä, tai käyttäjät voivat rekisteröityä itse, minkä jälkeen sivuston omistaja hyväksyy heidät.

## Käyttäjäroolit

Seuraavat käyttäjäroolit on tällä hetkellä määritelty.

Role | Role ID | Permissions
-----|---------|------------
Vieras | 0 | Ei-yksityisten kohteiden tarkasteleminen
Jäsen | 1 | Vieras + yksityisten kohteiden tarkasteleminen
Avustaja* | 2 | Jäsen + kohteiden lisääminen
Muokkaaja | 3 | Avustaja + kohteiden muokkaaminen ja poistaminen
Omistaja | 4 | Muokkaaja + käyttäjien hallinta
Ylläpitäjä | 5 | Omistaja + muiden puiden muokkaaminen usean puun kokoonpanossa

Se, onko tietue yksityinen, määritetään tietuekohtaisesti. Katso [Yksityiset tietueet](../../user-guide/privacy/). Mikään ei ole oletusarvoisesti yksityistä, eivät edes elossa olevat henkilöt.

\* Huomaa, että Avustaja-roolia tuetaan tällä hetkellä vain osittain. Esimerkiksi perhekohteita ei voi lisätä, koska niiden lisääminen edellyttäisi perheenjäsenten taustalla olevien Gramps-henkilökohteiden muokkaamista. Muita rooleja suositellaan käyttämään aina kun mahdollista.

## Tekoälychatin käyttöoikeuksien määrittäminen

Jos olet [määrittänyt tekoälychatin](../chat/), näet täällä vaihtoehdon, jolla voit valita, mitkä käyttäjäryhmät saavat käyttää chat-ominaisuutta.

## Käyttäjien hallinta

Käyttäjiä voi hallita kahdella tavalla:

- Omistajan käyttöoikeuksilla verkkokäyttöliittymässä
- Palvelimen komentoriviltä

Omistajatili, jota tarvitaan verkkosovelluksen ensimmäiseen käyttöön, voidaan lisätä ohjatussa käyttöönottotoiminnossa, joka käynnistyy automaattisesti, kun Gramps Webiä käytetään tyhjän käyttäjätietokannan kanssa.

### Käyttäjien hallinta komentoriviltä

Kun käytät [Docker Composea](../deployment/), peruskomento on

```bash
docker compose run grampsweb python3 -m gramps_webapi user COMMAND [ARGS]
```

`COMMAND` voi olla `add`, `set-password` tai `delete`. Käytä komentoa `--help` saadaksesi kohteelle `[ARGS]` syntaksin ja mahdolliset määritysasetukset.

`set-password NAME` asettaa olemassa olevalle käyttäjälle uuden salasanan ilman vanhaa salasanaa. Tämä on hyödyllistä esimerkiksi silloin, kun kukaan ei enää voi kirjautua eikä sähköpostia ole määritetty salasanojen palauttamista varten (Gramps Web API 3.26+). Komento pyytää salasanaa kahdesti näyttämättä sitä, joten salasana ei päädy komentotulkin historiaan. Kaikki käyttäjän istunnot lopetetaan.

### Itse rekisteröityneiden käyttäjien hyväksyminen

Kun käyttäjä rekisteröityy itse, hänelle ei myönnetä välitöntä käyttöoikeutta. Puun omistajalle lähetetään sähköpostiviesti uudesta käyttäjärekisteröinnistä, ja käyttäjälle lähetetään sähköpostipyyntö sähköpostiosoitteen vahvistamiseksi. Sähköpostiosoitteen onnistunut vahvistaminen muuttaa käyttäjän roolin arvosta `unconfirmed` arvoon `disabled`. Kun käyttäjätilillä on jompikumpi näistä kahdesta roolista, käyttäjä ei voi kirjautua sisään. Puun omistajan on tarkistettava käyttäjän pyyntö ja määritettävä käyttäjälle asianmukainen rooli, ennen kuin käyttäjä voi kirjautua sisään.
