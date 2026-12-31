---
title: Hallitse käyttäjiä
description: Kuinka sukupuun omistajat kutsuvat käyttäjiä, tarkastelevat ja muokkaavat käyttäjätilejä, poistavat niitä ja vievät niitä sekä määrittävät niiden roolit ja tekoälychatin käyttöoikeudet Gramps Webissä.
---

Käyttäjienhallintaliittymä on käytettävissä kohdassa **Asetukset > Hallitse käyttäjiä** (yläpalkin käyttäjäkuvake). Se on käytettävissä vain käyttäjille, joiden rooli on Omistaja tai Järjestelmänvalvoja.

## Käyttäjäroolit

Katso kohdasta [Käyttäjäjärjestelmä](../../install_setup/users/) täydellinen kuvaus käytettävissä olevista käyttäjärooleista ja niiden käyttöoikeuksista. Vierailijoiden ja jäsenten tärkein ero on, etteivät vierailijat voi nähdä [yksityisiä tietoja](../../user-guide/privacy/), joten valitse rooli yhdessä sen kanssa, mitä merkitset yksityiseksi.

## Käyttäjien tarkastelu ja suodatus

Tilit, joilla ei vielä voi kirjautua sisään, näkyvät erikseen kohdassa **Odottavat tilit**: *vahvistamattomat* käyttäjät eivät ole vahvistaneet sähköpostiosoitettaan, ja *poistetut käytöstä* käyttäjät odottavat, että [annat heille roolin](#edit-a-user). Osio näytetään vain, kun tällaisia tilejä on, eivätkä sen alapuolella olevat suodattimet koske sitä.

**Linkitetyt kirjautumistavat** näyttää ulkoiset palveluntarjoajat (katso [OIDC-todennus](../../install_setup/oidc/)), jotka käyttäjä on linkittänyt tiliinsä. Se ei kerro, voiko käyttäjä kirjautua sisään myös salasanalla.

## Kutsu käyttäjiä

Kutsu joku napsauttamalla **Lisää uusi käyttäjä**, valitsemalla hänen roolinsa ja jättämällä **Lähetä tervetuloviesti** valituksi. Hän saa sähköpostin, jossa on linkki salasanan valitsemiseen, ja voi sen jälkeen kirjautua heti sisään. Sähköposti lähetetään kielellä, jota käytät Gramps Webissä.

Jos henkilö kuuluu sukupuuhusi, valitse hänet samassa valintaikkunassa (Gramps Web API 3.27 tai uudempi). Hänestä tulee automaattisesti käyttäjän [kotihenkilö](../../user-guide/first-login/), joten suhteet ja kaaviot perustuvat häneen heti ensimmäisestä kirjautumisesta lähtien. Käyttäjä voi silti valita eri kotihenkilön kullakin laitteella.

Sähköpostissa oleva linkki toimii kerran ja vanhenee seitsemän päivän kuluttua, ellei palvelinta ole [määritetty](../../install_setup/configuration/#optional-settings) toisin. Lähetä uusi viesti valitsemalla käyttäjän rivin ⋮-valikosta **Lähetä tervetuloviesti**.

Jos et näe kohtaa **Lähetä tervetuloviesti** käyttäjää lisätessäsi, syitä voi olla kaksi:

- Palvelinta ei ole määritetty [lähettämään sähköposteja](../../install_setup/configuration/), tai siinä käytetään Gramps Web API:n versiota, joka on vanhempi kuin 3.27. Kummassakin tapauksessa anna uudelle käyttäjälle salasana itse ja välitä se hänelle.
- Palvelin sallii vain [keskitetyn kirjautumisen](../../install_setup/oidc/), joten valittavaa salasanaa ei ole.

### Anna ihmisten rekisteröityä itse

Ihmiset voivat myös [rekisteröityä](../../user-guide/registration/) itse, mutta he voivat kirjautua sisään vasta, kun olet [antanut heille roolin](#edit-a-user). Heille ei ilmoiteta, kun teet tämän.

Monipuisessa määrityksessä he tarvitsevat sivun yläosassa olevan **Rekisteröityminen**-osion linkin. Osio on piilotettu, kun rekisteröityminen on poistettu käytöstä sukupuussa. Yhden sukupuun määrityksessä kirjautumissivulla on rekisteröitymislinkki, ellei palvelimen järjestelmänvalvoja ole poistanut rekisteröitymistä käytöstä.

## Muokkaa käyttäjää

Avaa muokkausvalintaikkuna napsauttamalla minkä tahansa rivin muokkauskuvaketta (kynä). Voit muuttaa käyttäjän:

- Koko nimeä
- Sähköpostiosoitetta
- Roolia

Tämä on ensisijainen tapa **ottaa käyttöön juuri itse rekisteröitynyt käyttäjä**: vaihda hänen roolinsa *poistettu käytöstä* -roolista mihin tahansa aktiiviseen rooliin (esimerkiksi Jäsen tai Muokkaaja).

Voit myös valita, kuka sukupuun henkilö käyttäjä on, tai muuttaa sitä (Gramps Web API 3.27 tai uudempi). Henkilö on hänen [kotihenkilönsä](../../user-guide/first-login/), kunnes hän valitsee toisen. Käyttäjät voivat nähdä tämän henkilön asetuksissaan, mutta eivät voi muuttaa sitä. Monipuisessa määrityksessä voit tehdä tämän vain oman sukupuusi käyttäjille.

Sähköpostiosoitteiden ei tarvitse olla yksilöllisiä (Gramps Web API 3.22:sta lähtien), joten useat tilit voivat käyttää samaa osoitetta.

Käyttäjän poistaminen käytöstä tai hänen salasanansa vaihtaminen päättää kaikki hänen istuntonsa 15 minuutin kuluessa.

:::note
Omistajat eivät voi muokata käyttäjiä, joiden rooli on korkeampi, kuten sivuston järjestelmänvalvojaa, vaihtaa heidän salasanaansa tai poistaa heitä. Käyttäjät, joilla on sama rooli, kuten sukupuun kaksi omistajaa, voivat hallita toisiaan.
:::

## Yhdistä kaksi käyttäjää

Jos jollakulla on kaksi tiliä – esimerkiksi itse rekisteröitymisen ja keskitetyn kirjautumisen kautta luodut tilit – sivuston järjestelmänvalvoja voi yhdistää ne poistettavan tilin ⋮-valikon komennolla **Yhdistä tiliin…** (Gramps Web API 3.26 tai uudempi). Kyseinen tili poistetaan, ja sen kirjautumistavat sekä muokkaushistoria siirretään säilytettävälle tilille.

## Poista käyttäjä

Valitse käyttäjän rivin ⋮-valikosta **Poista käyttäjä** ja vahvista valintaikkunassa. Tätä toimintoa ei voi kumota.

:::note
Jotta sukupuu ei jäisi ilman ketään, joka voi hallinnoida sitä, et voi alentaa omaa rooliasi Omistajaa alemmaksi tai poistaa omaa tiliäsi, jos olet sukupuun ainoa Omistaja tai Järjestelmänvalvoja. Korota ensin toinen käyttäjä Omistajaksi. Järjestelmänvalvoja voi silti muuttaa tai poistaa toisen käyttäjän sukupuun viimeisen omistajan, koska hän voi nimittää uuden omistajan.
:::

## Vie ja tuo käyttäjätilejä

Nämä painikkeet ovat hyödyllisiä, kun [siirryt toiseen Gramps Web -instanssiin](../export/).

- **Vie** – lataa JSON-tiedoston, joka sisältää kaikki käyttäjätilit (ilman salasanoja, koska salasanat tallennetaan salatussa muodossa).
- **Tuo** – lataa aiemmin viedyn JSON-tiedoston käyttäjätilien luomiseksi kerralla. Kaikkien tuotujen käyttäjien on asetettava uusi salasana **Unohditko salasanan** -linkin kautta, koska salasanoja ei voi siirtää.

## Tekoälychatin käyttöoikeudet

Jos tekoälychat on otettu käyttöön palvelimella, sivun yläosassa olevan **Avustaja**-osion avulla voit hallita, mitkä käyttäjäroolit saavat käyttää chat-ominaisuutta:

- Kaikki (myös vierailijat)
- Jäsenet ja sitä korkeammat roolit
- Osallistujat ja sitä korkeammat roolit
- Muokkaajat ja sitä korkeammat roolit
- Vain omistajat ja järjestelmänvalvojat
- Ei kukaan (poista chat käytöstä kaikilta käyttäjiltä)
