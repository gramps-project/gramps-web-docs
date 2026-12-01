---
title: Varmuuskopiointi ja palauttaminen
description: Kuinka puun omistajat luovat, lataavat ja palauttavat sukupuun varmuuskopioita, mukaan lukien sen asetukset ja käyttäjät, Gramps Webissä.
---

Puun omistajat voivat luoda, ladata ja palauttaa puun varmuuskopioita [hallinta-asetusten](../settings/) **Varmuuskopiot**-osiossa.

Varmuuskopio sisältää sukupuun tiedot, mukaan lukien yksityiset tietueet, puun asetukset ja puun käyttäjät. Mediatiedostoja ei sisällytetä; katso [Mediatiedostojen varmuuskopiointi](../export/#back-up-your-media-files).

## Tallennetut varmuuskopiot

Jos palvelimen ylläpitäjä on määrittänyt varmuuskopiohakemiston (`BACKUP_DIR`, katso [Palvelimen määritys](../../install_setup/configuration/)), varmuuskopiot voidaan tallentaa palvelimelle. Muussa tapauksessa osiossa näytetään ilmoitus, ettei varmuuskopioiden tallennusta ole määritetty, ja käytettävissä on vain palauttaminen ladatusta tiedostosta.

Luo varmuuskopio napsauttamalla **Luo varmuuskopio...**. Se luodaan taustatehtävänä ja näkyy sen jälkeen tallennettujen varmuuskopioiden luettelossa, jossa näytetään sen päivämäärä, henkilöiden määrä ja koko. Palvelin säilyttää vain uusimmat varmuuskopiot (oletuksena viisi) ja poistaa vanhemmat automaattisesti. Myös päivässä luotavien varmuuskopioiden määrää rajoitetaan.

Jokaisen tallennetun varmuuskopion kohdalla voit:

- **Ladata** sen `.tar`-tiedostona esimerkiksi säilyttääksesi kopion muualla.
- **Palauttaa** sen alla kuvatulla tavalla.
- **Poistaa** sen vahvistamisen jälkeen.

Varmuuskopio, joka on tehty palvelimella käytössä olevaa Gramps Webin versiota uudemmalla versiolla, merkitään varoituskuvakkeella eikä sitä voi palauttaa.

## Palauttaminen varmuuskopiosta

Palauttaa puun tallennetusta varmuuskopiosta tai ladatusta tiedostosta. Palauta tallennettu varmuuskopio napsauttamalla sen vieressä olevaa palautuspainiketta. Palauta tiedostosta valitsemalla Gramps Web -varmuuskopio (`.tar`) tai Gramps XML -tiedosto (`.gramps`) ja napsauttamalla **Palauta**.

:::danger
Tietojen palauttaminen korvaa tiedot tuhoavasti, eikä kyseessä ole yhdistäminen. Kaikki varmuuskopiosta puuttuvat olemassa olevat objektit poistetaan.
:::

Gramps Web -varmuuskopiosta näytetään valintaikkunassa, milloin varmuuskopio on tehty, mitä puuta varten ja millä versiolla, ja voit valita palautettavat osat:

- **Tiedot** – sukupuun objektit
- **Puun asetukset** – Hallinta-sivun asetukset, kuten teeman värit, sovelluksen otsikko ja etusivun huomautus
- **Käyttäjät** – puun käyttäjät

Napsauta **Esikatselu** nähdäksesi, mitä palauttaminen muuttaisi. Gramps XML -tiedosto sisältää vain tietoja, joten tällaisen tiedoston esikatselu alkaa heti. Sinua pyydetään todentamaan henkilöllisyytesi uudelleen, jos istuntosi ei ole riittävän tuore. Esikatselu suoritetaan taustatehtävänä, ja sen valmistuttua avautuvassa valintaikkunassa esitetään muutosten yhteenveto objektityypeittäin (henkilöt, perheet, tapahtumat, paikat, viittaukset, lähteet, tietovarastot, mediaobjektit, muistiinpanot ja tunnisteet) sekä puun asetuksille ja käyttäjille, jos ne on valittu:

- **Lisää** – varmuuskopiossa olevat mutta nykyisestä puusta puuttuvat objektit
- **Päivitä** – molemmissa olevat mutta toisistaan poikkeavat objektit
- **Poista** – nykyisessä puussa olevat mutta varmuuskopiosta puuttuvat objektit
- **Muuttumaton** – molemmissa olevat samanlaiset objektit

Jos objekteja poistettaisiin, valintaikkuna varoittaa niiden määrästä. Tarkista yhteenveto ja napsauta sitten **Palauta** ottaaksesi muutokset käyttöön tai **Peruuta** keskeyttääksesi toiminnon.

Palautuksen jälkeen varmuuskopiosta lisätyt käyttäjät luetellaan. He saavat satunnaisen salasanan, joten heidän on vaihdettava salasanansa ennen kuin he voivat kirjautua sisään. Palvelimella jo olevia käyttäjiä ei koskaan muuteta. Myös niiden mediaobjektien luettelo näytetään, joiden tiedostot puuttuvat palvelimelta; lataa ne toiminnolla [Mediatiedostojen tuonti](../import-media/).

:::note
Tietojen palauttaminen palauttaa vain objektien tiedot ja mediaan liittyvät viittaukset. Itse binaarisia mediatiedostoja ja puun metatietoja (oletushenkilö, kirjanmerkit ja nimiryhmät) ei muuteta.
:::

:::tip
Käytä tätä palauttaaksesi puun tunnetusti toimivaan varmuuskopioon esimerkiksi epäonnistuneen tuonnin tai ei-toivotun joukkokäsittelyn jälkeen.
:::

## Gramps XML varmuuskopiona

Jos varmuuskopioiden tallennus ei ole käytettävissä tai haluat vain säilyttää kopion sukupuun tiedoista, [vie](../export/) puu Gramps XML -muodossa. Tällainen tiedosto voidaan myös palauttaa toiminnolla [Palauttaminen varmuuskopiosta](#restore-from-backup).

Huomaa, että jos Gramps Web -käyttäjälläsi ei ole oikeutta tarkastella yksityisiä tietueita, vienti ei ole täydellinen varmuuskopio, koska se ei sisällä yksityisiä tietueita.
