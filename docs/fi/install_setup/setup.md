---
title: Gramps Webin asennus / käyttöönotto
description: 'Gramps Webin käyttöönottotavan valitseminen: rekisteröityminen ylläpidettyyn instanssiin tai itse ylläpito omalla laitteistolla tai pilvessä.'
---

Tässä osiossa käsitellään Gramps Webin asennusta ja käyttöönottoa sekä muita tapoja aloittaa käyttö.

## Gramps Webin käytön aloittaminen

Gramps Web on palvelimella toimiva verkkosovellus, jota käytetään verkkoselaimella. Se on tarkoitettu internetin kautta todennettujen käyttäjien saataville.

Jos haluat käyttää Gramps Webiä sukututkimustietojesi hallintaan, sinun on valittava jokin seuraavista vaihtoehdoista:

| Vaihtoehto | Tekninen käyttöönotto | Kenelle se sopii |
|--------|-----------------|--------------|
| [Rekisteröidy ylläpidettyyn instanssiin](#sign-up-for-a-hosted-instance) | Ei mitään | Kaikille, jotka haluavat aloittaa heti ilman palvelimen ylläpitoa |
| [Ylläpidä itse pilvessä](#self-host-in-the-cloud) | Jonkin verran | Käyttäjille, jotka haluavat oman palvelimen mutta eivät omaa laitteistoa |
| [Ylläpidä itse omalla laitteistolla](#self-host-on-your-own-hardware) | Eniten | Dockerin tunteville käyttäjille, jotka haluavat mahdollisimman paljon joustavuutta ja hallintaa |

Kaikissa vaihtoehdoissa käytetään samaa avoimen lähdekoodin ohjelmistoa – maksullista versiota ei ole.

:::tip
Yksi Gramps Webin pääperiaatteista on antaa käyttäjille mahdollisuus hallita omia tietojaan milloin tahansa, joten tietojen siirtäminen instanssista toiseen on helppoa. Sinun ei tarvitse huolehtia toimittajalukosta, vaikka olisit valinnut jonkin vaihtoehdoista!
:::

## Rekisteröidy ylläpidettyyn instanssiin

Ylläpidetty Gramps Web on helpoin tapa aloittaa Gramps Webin käyttö, sillä asennusta tai määrityksiä ei tarvita.
Palveluntarjoaja ylläpitää palvelinta, asentaa päivitykset ja tekee varmuuskopiot; sinä tarvitset vain verkkoselaimen.

Ylläpidettyjä Gramps Web -instansseja tarjoaa [Grampshub](https://www.grampshub.com), David Straubin, Gramps Webin pääkehittäjän, ylläpitämä maksullinen hosting-palvelu.
Grampshub rahoittaa osan projektin infrastruktuurista ja osallistuu sen kehittämiseen; katso [Miten Grampshub tukee Gramps Webiä](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html).
Grampsin avoimen lähdekoodin yhteisö ei vastaa sen palveluista.

Jos käytät Gramps Webin ylläpidettyä vaihtoehtoa, voit ohittaa tämän osion lopun ja siirtyä suoraan [Hallinta](../../administration/admin/) -osioon.

## Ylläpidä itse pilvessä

Helpoin tapa käyttää Gramps Webiä omalla pilvipalvelimellasi on esiasennettu pilvikuva, kuten [DigitalOceanin 1-click-sovellus](../digital_ocean/).
Se määrittää palvelimen puolestasi, mutta sinä vastaat päivityksistä ja varmuuskopioista.

Vaihtoehtoisesti voit vuokrata minkä tahansa virtuaalipalvelimen ja asentaa Gramps Webin Docker Composella, kuten kohdassa [Käyttöönotto Dockerilla](../deployment/) kuvataan.

:::note
Gramps Web toimii omalla palvelimellaan, eikä se ole yhteensopiva verkkosivustojen tavallisten ”jaetun hosting-palvelun” tarjousten kanssa.
:::

## Ylläpidä itse omalla laitteistolla

Gramps Web toimii millä tahansa tietokoneella, jolla voidaan käyttää Dockeria, mukaan lukien kellarissasi oleva Raspberry Pi, sillä tarjoamme Docker-kuvia myös ARM-arkkitehtuurille.
Asennat sen Docker Composella ja huolehdit itse päivityksistä, varmuuskopioista ja sen saatavuudesta internetin kautta.

Katso käyttöönotto-ohjeet kohdasta [Käyttöönotto Dockerilla](../deployment/).
