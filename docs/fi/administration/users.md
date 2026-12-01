---
title: Hallitse käyttäjiä
description: Kuinka puun omistajat voivat tarkastella, lisätä, muokata, poistaa ja viedä käyttäjätilejä sekä määrittää niiden roolit ja tekoälychatin käyttöoikeudet Gramps Webissä.
---

Käyttäjienhallintaliittymä on käytettävissä kohdassa **Asetukset > Hallitse käyttäjiä** (yläpalkin käyttäjäkuvake). Se on käytettävissä vain käyttäjille, joilla on omistajan tai ylläpitäjän rooli.

## Käyttäjäroolit

Katso kohdasta [Käyttäjäjärjestelmä](../../install_setup/users/) täydellinen kuvaus käytettävissä olevista käyttäjärooleista ja niiden käyttöoikeuksista. Vieraiden ja jäsenten tärkein ero on se, että vieraat eivät näe [yksityisiä tietoja](../../user-guide/privacy/), joten valitse rooli yhdessä sen kanssa, mitkä tiedot merkitset yksityisiksi.

## Käyttäjien tarkastelu ja suodatus

Käyttäjienhallintasivulla näkyy kaikkien rekisteröityjen käyttäjätilien taulukko, jossa on seuraavat sarakkeet:

- **Käyttäjänimi** – kirjautumisnimi
- **Koko nimi** – näyttönimi
- **Sähköposti** – käyttäjän sähköpostiosoite
- **Rooli** – määritetty rooli (vieras, jäsen, avustaja, muokkaaja, omistaja tai ylläpitäjä)
- **Tilin lähde** – joko ”Salasana” (paikallinen tili) tai ulkoisen identiteetintarjoajan nimi (esim. OIDC:tä käytettäessä)

Suodata luetteloa käyttämällä taulukon yläosassa olevaa hakukenttää ja roolien avattavaa valikkoa. Nollaa kaikki suodattimet napsauttamalla suodattimien tyhjennyspainiketta.

## Käyttäjän muokkaaminen

Avaa muokkausvalintaikkuna napsauttamalla minkä tahansa rivin muokkauskuvaketta (kynäkuvaketta). Voit muuttaa käyttäjän:

- Koko nimen
- Sähköpostiosoitteen
- Roolin

Tämä on ensisijainen tapa **ottaa juuri itse rekisteröitynyt käyttäjä käyttöön**: vaihda hänen roolinsa *käytöstä poistetusta* mihin tahansa aktiiviseen rooliin (esim. jäseneksi tai muokkaajaksi).

Sähköpostiosoitteiden ei tarvitse olla yksilöllisiä (Gramps Web API:n versiosta 3.22 lähtien), joten useilla tileillä voi olla sama osoite.

Käyttäjän poistaminen käytöstä tai hänen salasanansa vaihtaminen päättää kaikki hänen istuntonsa 15 minuutin kuluessa.

:::note
Omistajat eivät voi muokata sellaisia käyttäjiä, joilla on korkeampi rooli, kuten sivuston ylläpitäjää, eivätkä vaihtaa heidän salasanaansa tai poistaa heitä. Käyttäjät, joilla on sama rooli, kuten puun kaksi omistajaa, voivat hallita toisiaan.
:::

## Käyttäjän lisääminen manuaalisesti

Luo uusi käyttäjätili suoraan ilman itse rekisteröitymistä napsauttamalla taulukon yläpuolella olevaa **lisää käyttäjä** -kuvaketta (henkilö ja plus). Täytä valintaikkunassa käyttäjänimi, koko nimi, sähköpostiosoite, salasana ja rooli ja napsauta **Tallenna**.

## Käyttäjän poistaminen

Napsauta minkä tahansa rivin poistokuvaketta (roskakorikuvaketta) ja vahvista valintaikkuna. Tätä toimintoa ei voi kumota.

:::note
Jotta puu ei jäisi ilman ketään, joka voi hallinnoida sitä, et voi alentaa omaa rooliasi omistajan alapuolelle tai poistaa omaa tiliäsi, jos olet puun ainoa omistaja tai ylläpitäjä. Korota ensin toinen käyttäjä omistajaksi. Ylläpitäjä voi silti vaihtaa toisen käyttäjän puun viimeisen omistajan roolia tai poistaa hänet, koska ylläpitäjä voi nimittää uuden omistajan.
:::

## Käyttäjätilien vieminen ja tuominen

Nämä painikkeet ovat hyödyllisiä, kun [siirryt toiseen Gramps Web -instanssiin](../export/).

- **Vie käyttäjätiedot** (latauskuvake) – lataa JSON-tiedoston, joka sisältää kaikki käyttäjätilit (ilman salasanoja, koska salasanat tallennetaan salatussa muodossa).
- **Tuo käyttäjätilit** (ryhmä ja plus -kuvake) – lataa aiemmin viedyn JSON-tiedoston käyttäjätilien luomiseksi erissä. Kaikkien tuotujen käyttäjien on määritettävä uusi salasana ”Unohditko salasanan” -linkin kautta, koska salasanoja ei voi siirtää.

## Rekisteröitymislinkki (vain usean puun asetuksissa)

Usean puun asetuksissa uusien käyttäjien rekisteröitymislinkki näkyy käyttäjienhallintasivun yläosassa. Voit kopioida tämän linkin ja jakaa sen henkilöille, jotka haluat kutsua rekisteröimään tilin puuhusi.

:::note
Yhden puun asetuksissa kirjautumissivulla on yleinen ”Rekisteröidy”-linkki; puukohtaista rekisteröitymislinkkiä tarvitaan vain usean puun asennuksissa.
:::

## Tekoälychatin käyttöoikeudet

Jos tekoälychat on otettu käyttöön palvelimella, sivun yläosassa olevasta avattavasta valikosta voit määrittää, mitkä käyttäjäroolit saavat käyttää chat-ominaisuutta:

- Kaikki (myös vieraat)
- Jäsenet ja sitä korkeammat roolit
- Avustajat ja sitä korkeammat roolit
- Muokkaajat ja sitä korkeammat roolit
- Vain omistajat ja ylläpitäjät
- Ei kukaan (poista chat käytöstä kaikilta käyttäjiltä)
