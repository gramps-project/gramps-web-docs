---
title: Hallitse käyttäjiä
description: Kuinka puun omistajat tarkastelevat, lisäävät, muokkaavat, poistavat ja vievät käyttäjätilejä sekä määrittävät niiden roolit ja tekoälykeskustelun käyttöoikeudet Gramps Webissä.
---

Käyttäjien hallintaliittymä on käytettävissä kohdassa **Asetukset > Hallitse käyttäjiä** (yläpalkin käyttäjäkuvake). Se on käytettävissä vain käyttäjille, joilla on omistajan tai ylläpitäjän rooli.

## Käyttäjäroolit

Katso kohdasta [Käyttäjäjärjestelmä](../../install_setup/users/) täydellinen kuvaus käytettävissä olevista käyttäjärooleista ja niiden käyttöoikeuksista. Vierailijoiden ja jäsenten tärkein ero on, että vierailijat eivät voi nähdä [yksityisiä tietoja](../../user-guide/privacy/), joten valitse rooli yhdessä sen kanssa, mitä merkitset yksityiseksi.

## Käyttäjien tarkastelu ja suodatus

Tilit, joilla ei vielä voi kirjautua sisään, luetellaan erikseen kohdassa **Odottavat tilit**: *vahvistamattomat* käyttäjät eivät ole vahvistaneet sähköpostiosoitettaan, ja *käytöstä poistetut* käyttäjät odottavat, että [annat heille roolin](#edit-a-user). Osio näytetään vain, kun tällaisia tilejä on, eivätkä sen alapuolella olevat suodattimet vaikuta siihen.

**Linkitetyt kirjautumistavat** näyttää ulkoiset palveluntarjoajat (katso [OIDC-todennus](../../install_setup/oidc/)), jotka käyttäjä on linkittänyt. Se ei kerro, voiko käyttäjä kirjautua sisään myös salasanalla.

## Käyttäjän muokkaaminen

Avaa muokkausikkuna napsauttamalla minkä tahansa rivin muokkauskuvaketta (kynä). Voit muuttaa käyttäjän:

- Koko nimen
- Sähköpostiosoitteen
- Roolin

Tämä on ensisijainen tapa **ottaa juuri itse rekisteröitynyt käyttäjä käyttöön**: vaihda hänen roolinsa *käytöstä poistetusta* mihin tahansa aktiiviseen rooliin (esimerkiksi jäseneksi tai muokkaajaksi).

Muokkausikkunassa voit myös linkittää tilin sitä käyttävään sukupuussa olevaan henkilöön (Gramps Web API 3.27 tai uudempi). Jos käyttäjä ei ole valinnut [kotihenkilöä](../../user-guide/first-login/) laitteella, käytetään linkitettyä henkilöä. Käyttäjät voivat nähdä linkin asetuksissaan, mutta eivät muuttaa sitä. Usean puun asetuksessa vain omaan puuhusi kuuluvat käyttäjät voidaan linkittää.

Jos tervetuliaissähköpostiviestissä oleva linkki (katso [alla](#add-a-user-manually)) on vanhentunut, muokkausikkunan **Lähetä tervetuliaissähköposti** lähettää uuden viestin.

Sähköpostiosoitteiden ei tarvitse olla yksilöllisiä (Gramps Web API 3.22:sta alkaen), joten useilla tileillä voi olla sama osoite.

Käyttäjän poistaminen käytöstä tai salasanan vaihtaminen päättää kaikki hänen istuntonsa 15 minuutin kuluessa.

:::note
Omistajat eivät voi muokata käyttäjiä, joilla on korkeampi rooli, kuten sivuston ylläpitäjää, vaihtaa heidän salasanaansa tai poistaa heitä. Käyttäjät, joilla on sama rooli, kuten kaksi puun omistajaa, voivat hallita toisiaan.
:::

## Käyttäjän lisääminen manuaalisesti

Luo tili ilman itse rekisteröitymistä napsauttamalla **Lisää uusi käyttäjä**.

Jos palvelin voi [lähettää sähköposteja](../../install_setup/configuration/) ja käyttää Gramps Web API:n versiota 3.27 tai uudempaa, voit sen sijaan jättää salasanan käyttäjän asetettavaksi: kun **Lähetä tervetuliaissähköposti** on valittuna, käyttäjä saa sähköpostiviestin, jossa on linkki salasanan valitsemista varten.

## Kahden käyttäjän yhdistäminen

Jos jollakulla on kaksi tiliä – esimerkiksi toinen itse rekisteröitymistä ja toinen kertakirjautumista varten – sivuston ylläpitäjä voi yhdistää ne käyttämällä poistettavan tilin muokkausikkunan toimintoa **Yhdistä tiliin…** (Gramps Web API 3.26 tai uudempi). Kyseinen tili poistetaan, ja sen kirjautumistavat sekä muokkaushistoria siirretään säilytettävälle tilille.

## Käyttäjän poistaminen

Napsauta minkä tahansa rivin poisto- (roskakori-) kuvaketta ja vahvista valinta valintaikkunassa. Tätä toimintoa ei voi kumota.

:::note
Jotta puu ei jäisi ilman ketään, joka voi hallinnoida sitä, et voi alentaa omaa rooliasi omistajaa alemmalle tasolle tai poistaa omaa tiliäsi, jos olet puun ainoa omistaja tai ylläpitäjä. Ylennä toinen käyttäjä ensin omistajaksi. Ylläpitäjä voi silti vaihtaa toisen käyttäjän puun viimeisen omistajan tai poistaa hänet, koska ylläpitäjä voi nimittää uuden omistajan.
:::

## Käyttäjätilien vienti ja tuonti

Nämä painikkeet ovat hyödyllisiä, kun [siirrät tietoja toiseen Gramps Web -instanssiin](../export/).

- **Vienti** – lataa JSON-tiedoston, joka sisältää kaikki käyttäjätilit (ilman salasanoja, koska salasanat tallennetaan salatussa muodossa).
- **Tuonti** – lataa aiemmin viedyn JSON-tiedoston käyttäjätilien luomiseksi joukkona. Kaikkien tuotujen käyttäjien on asetettava uusi salasana **Unohditko salasanasi** -linkin kautta, koska salasanoja ei voi siirtää.

## Rekisteröitymislinkki (vain usean puun asetuksessa)

Usean puun asetuksessa uusien käyttäjien rekisteröitymislinkki on käyttäjien hallintasivun yläosassa olevassa **Rekisteröityminen**-osiossa. Voit kopioida tämän linkin ja jakaa sen henkilöille, jotka haluat kutsua rekisteröimään tilin puuhusi. Osio piilotetaan, kun rekisteröityminen on poistettu käytöstä puussa.

:::note
Yhden puun asetuksessa kirjautumissivulla on yleinen **Rekisteröidy**-linkki; puukohtaista rekisteröitymislinkkiä tarvitaan vain usean puun asennuksissa.
:::

## Tekoälykeskustelun käyttöoikeudet

Jos tekoälykeskustelu on otettu käyttöön palvelimella, sivun yläosassa olevan **Avustaja**-osion avulla voit hallita, mitkä käyttäjäroolit saavat käyttää keskusteluominaisuutta:

- Kaikki (myös vierailijat)
- Jäsenet ja sitä ylemmät
- Osallistujat ja sitä ylemmät
- Muokkaajat ja sitä ylemmät
- Vain omistajat ja ylläpitäjät
- Ei kukaan (poista keskustelu käytöstä kaikilta käyttäjiltä)
