---
title: Käyttöopas
description: 'Gramps Webin käyttö: käyttöliittymässä liikkuminen, kotisivu ja Gramps Webin asentaminen sovelluksena.'
---

Tässä osiossa dokumentoidaan Gramps Webin käyttäjille käytettävissä olevat ominaisuudet.

:::note[Kaikki ominaisuudet eivät näy?]
Gramps Web käyttää roolipohjaista käyttöoikeusjärjestelmää. Jotkin ominaisuudet – kuten tietojen muokkaaminen, tunnisteiden hallinta tai yksityisten tietueiden tarkasteleminen – ovat käytettävissä vain käyttäjille, joilla on riittävät käyttöoikeudet. Voit tarkistaa nykyisen roolisi kohdassa [Käyttäjäasetukset](settings/). Jos tarvitset laajemmat käyttöoikeudet, ota yhteyttä sukupuusi omistajaan tai ylläpitäjään. Katso [Käyttäjäjärjestelmä](../install_setup/users/) nähdäksesi kuvauksen kaikista rooleista.
:::

## Käyttöliittymässä liikkuminen

### Päänavigointi

Sivupalkki (tai mobiililaitteilla hampurilaisvalikko) on ensisijainen tapa siirtyä osioiden välillä:

- **Koti** – koontinäyttö (katso alla)
- **Blogi** – blogikirjoituksina kirjoitetut sukuhistoriat
- **Sukupuu** – interaktiiviset sukupuukaaviot
- **Aikajana** – sukupuun tapahtumien aikajärjestyksessä esitetty näkymä (edellyttää riittävän uutta Gramps Web API -versiota)
- **Kartta** – sukupuun paikkojen maantieteellinen näkymä
- **DNA** – DNA-osumien analysointityökalut
- **Luettelot** – selaa kaikentyyppisiä kohteita: henkilöt, perheet, tapahtumat, paikat, lähteet, lähdeviitteet, arkistot, muistiinpanot
- **Media** – selaa kaikkia mediatiedostoja (valokuvia, asiakirjoja jne.)
- **Avustaja** – tekoälypohjainen chat-avustaja (jos ylläpitäjä on ottanut sen käyttöön)
- **Historia** – äskettäin muutetut kohteet
- **Kirjanmerkit** – tallentamasi kirjanmerkit
- **Tehtävät** – tutkimustehtävät
- **Raportit** – luo raportteja
- **Vienti** – vie sukupuu
- **Versiot** – täydellinen tapahtumahistoria (näkyy jäsenille ja ylemmän tason käyttäjille)

:::note
Tunnisteita ei enää hallita sivupalkista – tunnisteiden hallinta on siirretty kohtaan [Ylläpitoasetukset](../administration/settings/#tags) (vain omistajille ja ylläpitäjille). Katso [Tunnisteet](tags/) saadaksesi tietoja tunnisteiden käytöstä.
:::

### Sovelluksen yläpalkki

Jokaisen sivun yläreunassa oleva palkki sisältää seuraavat:

- **Lisää** (pluskuvake, näkyy osallistujille ja ylemmän tason käyttäjille) – avaa valikon uuden kohteen luomista varten: henkilö, perhe, tapahtuma, paikka, lähde, lähdeviite, arkisto, muistiinpano, mediakohde tai tehtävä
- **Haku** (suurennuslasi) – avaa hakusivun
- **Kello** – avaa [ilmoitukset](notifications/), mukaan lukien muiden käyttäjien tekemät muutokset ja valmistuneet taustatehtävät
- **Käyttäjäkuvake** – avaa asetusvalikon: Käyttäjäasetukset, Ylläpito (vain omistajille), Käyttäjien hallinta (vain omistajille), Järjestelmätiedot

## Kotisivu (koontinäyttö)

Koontinäyttö näytetään, kun kirjaudut ensimmäisen kerran sisään. Siinä on kaksi saraketta:

**Vasen sarake:**

- **Kotihenkilökortti** – näyttää valitsemasi kotihenkilön nimen, valokuvan (jos saatavilla) ja keskeiset tiedot sekä linkin hänen täydelliseen profiiliinsa ja pikasiirtymisen sukupuuhun. Napsauta kortin **Aseta kotihenkilö** -painiketta etsiäksesi ja valitaksesi toisen henkilön.
- **Merkkipäivät** – sukupuusta löytyvät tulevat syntymäpäivät ja merkkipäivät, jotka perustuvat tämänpäiväiseen päivämäärään.
- **Äskettäin muutetut** – lyhyt luettelo viimeksi muokatuista kohteista, josta on hyötyä yhteistyössä tehtyjen muokkausten seuraamisessa.

**Oikea sarake:**

- **Viimeisimmät blogikirjoitukset** – uusimmat merkinnät [blogista](blog/), jos niitä on.
- **Tilastot** – yhteenveto sukupuun kohteiden määristä (henkilöiden, perheiden, tapahtumien jne. määrä).

Kun sukupuu on vielä tyhjä, koontinäyttö piilottaa paneelit, joissa ei olisi näytettävää, ja näyttää sen sijaan **Aloita**-kortin käyttäjille, joilla on muokkausoikeudet: ensin siinä tarjotaan mahdollisuutta luoda henkilö tai tuoda sukupuutiedosto, ja kun henkilöitä on olemassa, yhdistää heidät luomalla perhe. Kortti katoaa heti, kun sukupuussa on perhe.

Jos sukupuun ylläpitäjä on määrittänyt **kotisivun muistiinpanon** ja/tai **kotisivun kuvan**, ne näytetään näkyvästi pääsarakkeiden yläpuolella. Kuva näkyy muistiinpanotekstin vieressä, kun molemmat on määritetty. Katso [Ylläpitoasetukset](../administration/customization/) saadaksesi tietoja niiden määrittämisestä.

:::tip
Jos sukupuu on tyhjä ja sinulla on muokkausoikeudet, koontinäytössä näkyy "Aloita"-kehote, jossa on painikkeet ensimmäisen henkilön lisäämiseen tai sukupuutiedoston tuomiseen.
:::

## Gramps Webin asentaminen sovelluksena

Gramps Web on progressiivinen verkkosovellus (PWA), mikä tarkoittaa, että selaimesi voi asentaa sen muiden sovellustesi rinnalle sen sijaan, että pitäisit sitä avoinna selaimen välilehdessä. Tällöin se saa oman kuvakkeensa ja avautuu omaan ikkunaansa ilman osoiteriviä ja selaimen työkalurivejä.

Asennustapa riippuu selaimestasi:

- **Android (Chrome)** – avaa valikko ja valitse "Asenna sovellus" tai "Lisää aloitusnäytölle".
- **iOS/iPadOS (Safari)** – napauta jakopainiketta ja valitse "Lisää Koti-valikkoon".
- **Työpöytä (Chrome, Edge)** – napsauta osoiterivin oikeassa reunassa olevaa asennuskuvaketta tai käytä selaimen valikon "Asenna"-kohtaa.
- **Työpöytä (Firefox, Safari)** – asentamista ei tueta; käytä tavallista selaimen välilehteä tai ikkunaa.

Gramps Webin toimintatapa ei muutu, eikä tietoja tallenneta eri tavalla – kyseessä on sama sovellus, joka vain esitetään erillisenä sovelluksena.

:::note
Gramps Web tarvitsee edelleen yhteyden palvelimeesi tietojesi näyttämistä varten, joten asennettu sovellus ei mahdollista sukupuusi selaamista offline-tilassa.
:::
