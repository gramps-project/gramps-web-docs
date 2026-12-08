---
title: Vie tietoja
description: Kuinka viet sukupuun Gramps Webistä Gramps XML-, GEDCOM- tai muissa muodoissa ja lataat kaikki mediatiedostot.
---

Vie-sivulla voit ladata sukupuun tiedot eri muodoissa sekä kaikkien mediatiedostojen arkiston.

## Vie sukupuu Gramps XML -muodossa

Jos haluat kopion sukupuun tiedoista, avaa Gramps Webin Vie-sivu ja valitse Gramps XML -muoto. Luo tiedosto napsauttamalla **Luo** ja lataa se, kun se on valmis, napsauttamalla **Lataa**. Suuren puun tapauksessa tiedoston luominen voi kestää jonkin aikaa. Voit poistua sivulta sillä välin ja ladata tiedoston myöhemmin sen kohdasta [ilmoitukset](../../user-guide/notifications/).

Huomaa, että jos Gramps Web -käyttäjälläsi ei ole oikeutta tarkastella yksityisiä tietueita, vienti ei sisällä yksityisiä tietueita.

## Varmuuskopioi sukupuusi

Jos haluat varmuuskopioida puun täydellisesti – mukaan lukien sen asetukset ja käyttäjät – katso [Varmuuskopiointi ja palautus](../backups/). Gramps XML -vienti voi toimia vain sukupuun tietojen varmuuskopiona, ja sen voi palauttaa toiminnolla [Palauta varmuuskopiosta](../backups/#restore-from-backup).

## Jaa sukupuusi muiden sukututkimusohjelmien käyttäjille

Kun sukututkimustietojen jakaminen Gramps XML -muodossa ei ole mahdollista, voit myös viedä GEDCOM-tiedoston. Huomaa, että se ei sovellu Gramps Web -puusi varmuuskopioksi.

Valitse **GEDCOM 7**, jos toinen ohjelma pystyy tuomaan sen, ja muussa tapauksessa **GEDCOM** (versio 5.5.1) – lähes kaikki sukututkimusohjelmat pystyvät tuomaan sen. GEDCOM 7 -viennin jälkeen sivulla luetellaan tiedot, joita ei voitu kirjoittaa tiedostoon.

GEDCOM-tiedosto viittaa mediatiedostoihisi, mutta ei sisällä niitä. Jos haluat siirtää myös ne, luo lisäksi [media-arkisto](#back-up-your-media-files).

## Varmuuskopioi mediatiedostosi

Voit varmuuskopioida mediatiedostosi luomalla ja lataamalla kaikkien Vie-sivulla olevien mediatiedostojen ZIP-arkiston.

Huomaa, että etenkin suurten puiden tapauksessa tämä voi kuormittaa palvelinta paljon, joten se pitäisi tehdä vain, jos se on ehdottoman välttämätöntä. Tästä syystä luotavien media-arkistojen määrää on rajoitettu (oletuksena yhteen tunnissa). Jos saavutat rajan, virheilmoitus ilmoittaa siitä.

Parempi vaihtoehto mediatiedostojen säännölliseen varmuuskopiointiin on käyttää [Gramps Web Sync -lisäosaa](../sync/) (joka itsessään ei ole varmuuskopiointiratkaisu) ja luoda paikalliselle tietokoneellesi varmuuskopioita vaiheittain.

Molemmissa tapauksissa, jos Gramps Web -käyttäjälläsi ei ole oikeutta tarkastella yksityisiä tietueita, vienti ei sisällä yksityisten mediaobjektien tiedostoja.

## Siirry toiseen Gramps Web -instanssiin

Gramps Web ei sido sinua tiettyyn palveluntarjoajaan, ja voit aina siirtyä toiseen Gramps Web -instanssiin menettämättä tietoja ja ilman suoraa pääsyä kumpaankaan palvelimeen.

Suorita täydellinen siirto seuraavasti (olettaen, että sinulla on puun omistajan oikeudet):

1. Siirry Vie-sivulle ja vie puusi Gramps XML (`.gramps`) -tiedostona. Jos käytät [Sync-lisäosaa](../sync/), voit luoda viennin myös Gramps-työpöytäsovelluksessa.
2. Luo ja lataa media-arkisto Vie-sivulla. Jos käytät [Sync-lisäosaa](../sync/), voit myös yksinkertaisesti pakata paikallisen Gramps-mediakansiosi ZIP-tiedostoksi.
3. Siirry kohtaan Asetukset > Hallinta > Hallitse käyttäjiä ja napsauta painiketta ”Vie käyttäjätiedot”. JSON-tiedosto ladataan.
4. Avaa uudessa Gramps Web -instanssissa [Tuonti-sivu](../import/). Tuo vaiheessa 1 viety `.gramps`-tiedosto.
5. Lataa uuden Gramps Web -instanssin Tuonti-sivulla media-arkisto (ZIP) kohdassa [Tuo mediatiedostot](../import-media/).
6. Siirry uuden Gramps Web -instanssin kohtaan Asetukset > Hallinta > Hallitse käyttäjiä. Napsauta painiketta ”Tuo käyttäjätilit” ja lataa vaiheessa 3 ladattu JSON-tiedosto.

Huomaa, että vaikka käyttäjätilisi siirretään, kaikkien käyttäjien on määritettävä uudet salasanat käyttämällä ”Unohditko salasanasi?” -linkkiä, koska salasanat tallennetaan salatussa muodossa eikä niitä voi viedä.
