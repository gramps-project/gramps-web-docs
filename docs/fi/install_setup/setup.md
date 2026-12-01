---
title: Gramps Webin asennus / käyttöönotto
description: 'Kuinka valita tapa Gramps Webin käyttöönottamiseksi: itse ylläpidettynä omalla laitteistolla tai pilvessä tai rekisteröitymällä ylläpidettyyn instanssiin.'
---

Tässä osiossa käsitellään Gramps Webin asennusta ja käyttöönottoa sekä muita vaihtoehtoja käytön aloittamiseen.

## Gramps Webin käytön aloittaminen

Gramps Web on palvelimella toimiva verkkosovellus, jota käytetään verkkoselaimella. Se on tarkoitettu saataville todennetuille käyttäjille internetin kautta.

Jos haluat käyttää Gramps Webiä sukututkimustietojesi käsittelyyn, sinun on valittava jokin seuraavista vaihtoehdoista:

1. Ylläpidä sitä itse omalla laitteistollasi
2. Ylläpidä sitä itse pilvessä
3. Rekisteröidy ylläpidettyyn instanssiin

Ensimmäinen vaihtoehto tarjoaa sinulle eniten joustavuutta ja hallintaa, mutta se voi olla myös teknisesti haastava.

:::tip
Yksi Gramps Webin pääperiaatteista on antaa käyttäjille mahdollisuus hallita omia tietojaan milloin tahansa, joten tietojen siirtäminen instanssista toiseen on helppoa. Älä huolehdi siitä, että jäisit käyttöönottamasi vaihtoehdon vangiksi!
:::

## Ylläpito itse omalla laitteistolla

Kätevin tapa ylläpitää Gramps Webiä itse on käyttää Docker Composea. Tarjoamme myös Docker-kuvat ARM-arkkitehtuurille, joten voit käyttää Gramps Webiä kellarissasi olevalla Raspberry Pi -laitteella.

Katso [Käyttöönotto Dockerilla](../deployment/) saadaksesi asennusohjeet.


## Ylläpito itse pilvessä

Gramps Webin asentaminen voi olla haastavampaa kuin muiden yksinkertaisten verkkosovellusten asentaminen, eikä se ole yhteensopiva tavallisten ”jaetun hosting-palvelun” tarjoajien kanssa. Voit hankkia virtuaalipalvelimen ja asentaa Gramps Webin [manuaalisesti](../deployment/).

Yksinkertaisempi vaihtoehto on käyttää valmiiksi asennettua pilvikuvaa. Yksi esimerkki on [DigitalOceanin yhden napsautuksen sovelluksemme](../digital_ocean/).

## Rekisteröityminen ylläpidettyyn instanssiin

Ylläpidetty Gramps Web on helpoin tapa aloittaa Gramps Webin käyttö, koska asennusta tai määritystä ei tarvita.

Tässä on luettelo Gramps Webille omistetuista hosting-palveluntarjoajista (Grampsin avoimen lähdekoodin yhteisö ei vastaa niiden palveluista):

- Grampshub ([www.grampshub.com](https://www.grampshub.com)), jonka tarjoaa yksi Gramps Webin pääasiallisista avustajista

Jos käytät Gramps Webin ylläpidettyä vaihtoehtoa, voit ohittaa tämän osion loput ja siirtyä suoraan [Hallinta](../../administration/admin/) -osioon.
