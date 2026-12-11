---
title: Vie tiedot
description: Kuinka viet sukupuun Gramps Webistä Gramps XML-, GEDCOM- tai muissa muodoissa ja lataat kaikki mediatiedostot.
---

Vie-sivulla voit ladata sukupuun tiedot eri muodoissa sekä kaikkien mediatiedostojen arkiston.

## Vie sukupuu Gramps XML -muodossa

Saat kopion sukupuun tiedoista avaamalla Gramps Webin Vie-sivun ja valitsemalla Gramps XML -muodon. Luo tiedosto napsauttamalla **Luo** ja lataa se, kun se on valmis, napsauttamalla **Lataa**. Suuren sukupuun tapauksessa tiedoston luominen voi kestää jonkin aikaa. Voit poistua sivulta sillä välin ja ladata tiedoston myöhemmin sen kohdasta [ilmoitukset](../../user-guide/notifications/).

Huomaa, että jos Gramps Web -käyttäjälläsi ei ole oikeutta tarkastella yksityisiä tietueita, vienti ei sisällä yksityisiä tietueita.

## Varmuuskopioi sukupuusi

Jos haluat varmuuskopioida sukupuun kokonaan – mukaan lukien sen asetukset ja käyttäjät – katso kohta [Varmuuskopiointi ja palautus](../backups/). Gramps XML -vienti voi toimia vain sukupuun tietojen varmuuskopiona, ja sen voi palauttaa kohdassa [Palauta varmuuskopiosta](../backups/#restore-from-backup).

## Jaa sukupuusi muiden sukututkimusohjelmien käyttäjien kanssa

Kun sukututkimustietojen jakaminen Gramps XML -muodossa ei ole mahdollista, voit myös viedä GEDCOM-tiedoston. Huomaa, että se ei sovellu Gramps Web -sukupuusi varmuuskopioksi.

Valitse **GEDCOM 7**, jos toinen ohjelma voi tuoda sen, ja muussa tapauksessa **GEDCOM 5.5.1** – lähes kaikki sukututkimusohjelmat pystyvät siihen. GEDCOM 7 -viennin jälkeen sivulla luetellaan tiedot, joita ei voitu kirjoittaa tiedostoon.

GEDCOM-tiedosto viittaa mediatiedostoihisi, mutta ei sisällä niitä. Jos haluat välittää myös ne, luo lisäksi [media-arkisto](#back-up-your-media-files).

## Varmuuskopioi mediatiedostosi

Voit varmuuskopioida mediatiedostosi luomalla ja lataamalla kaikkien mediatiedostojen ZIP-arkiston Vie-sivulla.

Huomaa, että etenkin suurten sukupuiden tapauksessa tämä voi kuormittaa palvelinta huomattavasti, ja toiminto tulisi suorittaa vain, jos se on ehdottoman tarpeellista. Tästä syystä luotavien media-arkistojen määrää on rajoitettu (oletusarvoisesti yhteen tunnissa). Jos saavutat rajan, virheilmoitus kertoo siitä.

Parempi vaihtoehto mediatiedostojen säännölliseen varmuuskopiointiin on käyttää [Gramps Web Sync -lisäosaa](../sync/) (joka itsessään ei ole varmuuskopiointiratkaisu) ja luoda paikallisella tietokoneellasi vaiheittaisia varmuuskopioita.

Molemmissa tapauksissa, jos Gramps Web -käyttäjälläsi ei ole oikeutta tarkastella yksityisiä tietueita, vienti ei sisällä yksityisten mediaobjektien tiedostoja.

## Siirry toiseen Gramps Web -instanssiin

Gramps Web ei sido sinua tiettyyn palveluntarjoajaan, ja voit aina siirtyä toiseen Gramps Web -instanssiin menettämättä tietoja ja ilman suoraa pääsyä kumpaankaan palvelimeen.

Suorita täydellinen siirto seuraavasti (olettaen, että sinulla on puun omistajan oikeudet):

1. Siirry Vie-sivulle ja vie sukupuusi Gramps XML (`.gramps`) -tiedostona. Jos käytät [Sync-lisäosaa](../sync/), voit luoda viennin myös Gramps-työpöytäsovelluksessa.
2. Luo ja lataa media-arkisto Vie-sivulla. Jos käytät [Sync-lisäosaa](../sync/), voit myös yksinkertaisesti pakata paikallisen Gramps-mediakansiosi ZIP-tiedostoksi.
3. Siirry kohtaan Asetukset > Hallinta > Hallitse käyttäjiä ja napsauta painiketta "Vie käyttäjätiedot". JSON-tiedosto ladataan.
4. Avaa uudessa Gramps Web -instanssissa [Tuonti-sivu](../import/). Tuo vaiheessa 1 viety `.gramps`-tiedosto.
5. Lataa uuden Gramps Web -instanssin Tuonti-sivulla media-arkisto (ZIP) kohdassa [Tuo mediatiedostot](../import-media/).
6. Siirry uuden Gramps Web -instanssin kohtaan Asetukset > Hallinta > Hallitse käyttäjiä. Napsauta painiketta "Tuo käyttäjätilit" ja lataa vaiheessa 3 ladattu JSON-tiedosto.

Huomaa, että vaikka käyttäjätilisi siirretään, kaikkien käyttäjien on määritettävä uudet salasanat käyttämällä "salasana unohtunut" -linkkiä, koska salasanat tallennetaan salatussa muodossa eikä niitä voi viedä.
