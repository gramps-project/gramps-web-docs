---
title: Hallitse käyttäjiä
description: Kuinka puun omistajat voivat tarkastella, lisätä, muokata, poistaa ja viedä käyttäjätilejä sekä määrittää niiden roolit ja tekoälychatin käyttöoikeudet Gramps Webissä.
---

Käyttäjienhallintaliittymä on käytettävissä kohdassa **Asetukset > Hallitse käyttäjiä** (yläpalkin käyttäjäkuvake). Se on käytettävissä vain käyttäjille, joilla on omistajan tai ylläpitäjän rooli.

## Käyttäjäroolit

Katso kohdasta [Käyttäjäjärjestelmä](../../install_setup/users/) täydellinen kuvaus käytettävissä olevista käyttäjärooleista ja niiden käyttöoikeuksista. Vieraiden ja jäsenten tärkein ero on se, että vieraat eivät voi nähdä [yksityisiä tietoja](../../user-guide/privacy/), joten valitse rooli yhdessä sen kanssa, mitkä tiedot merkitset yksityisiksi.

## Käyttäjien tarkastelu ja suodatus

Käyttäjienhallintasivu näyttää taulukon kaikista rekisteröidyistä käyttäjätileistä seuraavilla sarakkeilla:

- **Käyttäjänimi** – kirjautumisnimi
- **Koko nimi** – näyttönimi
- **Sähköposti** – käyttäjän sähköpostiosoite
- **Rooli** – määritetty rooli (Vieras, Jäsen, Avustaja, Muokkaaja, Omistaja tai Ylläpitäjä)
- **Tilin lähde** – joko ”Salasana” (paikallinen tili) tai ulkoisen identiteetintarjoajan nimi (esimerkiksi OIDC:tä käytettäessä)

Suodata luetteloa käyttämällä taulukon yläpuolella olevaa hakukenttää ja roolien avattavaa valikkoa. Nollaa kaikki suodattimet napsauttamalla suodattimien tyhjennyspainiketta.

## Käyttäjän muokkaaminen

Avaa muokkausikkuna napsauttamalla minkä tahansa rivin muokkauskuvaketta (kynäkuvaketta). Voit muuttaa käyttäjän:

- koko nimeä
- sähköpostiosoitetta
- roolia

Tämä on ensisijainen tapa **ottaa käyttöön äskettäin itse rekisteröitynyt käyttäjä**: muuta hänen roolinsa *käytöstä poistetusta* mihin tahansa aktiiviseen rooliin (esimerkiksi jäseneksi tai muokkaajaksi).

Muokkausikkunassa tili voidaan myös yhdistää puussa olevaan henkilöön, joka käyttää tiliä (Gramps Web API 3.27 tai uudempi). Jos käyttäjä ei ole valinnut [kotihenkilöä](../../user-guide/first-login/) laitteella, käytetään yhdistettyä henkilöä. Käyttäjät voivat nähdä yhdistämisen asetuksissaan, mutta eivät muuttaa sitä. Usean puun asetuksissa vain oman puusi käyttäjät voidaan yhdistää.

Jos tervetuliaisviestissä oleva linkki (katso [alla](#add-a-user-manually)) on vanhentunut, muokkausikkunan **Lähetä tervetuliaisviesti** lähettää uuden viestin.

Sähköpostiosoitteiden ei tarvitse olla yksilöllisiä (Gramps Web API 3.22:sta lähtien), joten useat tilit voivat käyttää samaa osoitetta.

Käyttäjän poistaminen käytöstä tai hänen salasanansa vaihtaminen lopettaa kaikki hänen istuntonsa 15 minuutin kuluessa.

:::note
Omistajat eivät voi muokata käyttäjiä, vaihtaa heidän salasanaansa tai poistaa käyttäjiä, joilla on korkeampi rooli, kuten sivuston ylläpitäjää. Käyttäjät, joilla on sama rooli, kuten puun kaksi omistajaa, voivat hallita toistensa tilejä.
:::

## Käyttäjän lisääminen manuaalisesti

Luo uusi käyttäjätili suoraan ilman itse rekisteröitymistä napsauttamalla taulukon yläpuolella olevaa **lisää käyttäjä** -kuvaketta (henkilö ja plus). Täytä valintaikkunassa käyttäjänimi, koko nimi, sähköpostiosoite, salasana ja rooli ja napsauta **Tallenna**.

Jos palvelin voi [lähettää sähköposteja](../../install_setup/configuration/) ja käytössä on Gramps Web API 3.27 tai uudempi, voit vaihtoehtoisesti jättää salasanan käyttäjän määritettäväksi: kun **Lähetä tervetuliaisviesti** on valittuna, käyttäjä saa sähköpostin, jossa on linkki salasanan valitsemista varten.

## Kahden käyttäjän yhdistäminen

Jos jollakulla on kaksi tiliä – esimerkiksi yksi itse rekisteröitymistä ja toinen kertakirjautumista varten – sivuston ylläpitäjä voi yhdistää ne käyttämällä poistettavan tilin muokkausikkunan toimintoa **Yhdistä tiliin…** (Gramps Web API 3.26 tai uudempi). Kyseinen tili poistetaan, ja sen kirjautumistavat ja muokkaushistoria siirretään säilytettävään tiliin.

## Käyttäjän poistaminen

Napsauta minkä tahansa rivin poistokuvaketta (roskakorikuvaketta) ja vahvista valintaikkunassa. Tätä toimintoa ei voi kumota.

:::note
Jotta puu ei jäisi ilman ketään, joka voi hallinnoida sitä, et voi alentaa omaa rooliasi omistajaa alemmalle tasolle etkä poistaa omaa tiliäsi, jos olet puun ainoa omistaja tai ylläpitäjä. Ylennä ensin toinen käyttäjä omistajaksi. Ylläpitäjä voi silti muuttaa toisen käyttäjän puun viimeisen omistajan roolia tai poistaa hänet, koska ylläpitäjä voi nimittää uuden omistajan.
:::

## Käyttäjätilien vieminen ja tuominen

Nämä painikkeet ovat hyödyllisiä, kun [siirrät tietoja toiseen Gramps Web -instanssiin](../export/).

- **Vie käyttäjätiedot** (latauskuvake) – lataa JSON-tiedoston, joka sisältää kaikki käyttäjätilit (ilman salasanoja, koska salasanat tallennetaan salatussa muodossa).
- **Tuo käyttäjätilit** (ryhmä ja plus) – lataa aiemmin viedyn JSON-tiedoston käyttäjätilien luomiseksi joukkona. Kaikkien tuotujen käyttäjien on määritettävä uusi salasana **Unohditko salasanan** -linkin kautta, koska salasanoja ei voi siirtää.

## Rekisteröitymislinkki (vain usean puun asetuksissa)

Usean puun asetuksissa uusien käyttäjien rekisteröitymislinkki näkyy käyttäjienhallintasivun yläosassa. Voit kopioida tämän linkin ja jakaa sen henkilöille, jotka haluat kutsua rekisteröimään tilin puuhusi.

:::note
Yhden puun asetuksissa kirjautumissivulla on yleinen **Rekisteröidy**-linkki; puukohtaista rekisteröitymislinkkiä tarvitaan vain usean puun asennuksissa.
:::

## Tekoälychatin käyttöoikeudet

Jos tekoälychat on otettu palvelimella käyttöön, sivun yläosassa olevasta avattavasta valikosta voit hallita, mitkä käyttäjäroolit saavat käyttää chat-ominaisuutta:

- Kaikki (myös vieraat)
- Jäsenet ja sitä korkeammat roolit
- Avustajat ja sitä korkeammat roolit
- Muokkaajat ja sitä korkeammat roolit
- Vain omistajat ja ylläpitäjät
- Ei kukaan (poista chat käytöstä kaikilta käyttäjiltä)
