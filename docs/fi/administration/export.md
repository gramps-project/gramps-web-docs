---
title: Tietojen vienti
description: Kuinka viet sukupuun Gramps Webistä Gramps XML-, GEDCOM- tai muissa muodoissa ja lataat kaikki mediatiedostot.
---

Vienti-sivulla voit ladata sukupuun tiedot eri muodoissa sekä kaikkien mediatiedostojen arkiston.

## Sukupuun vienti Gramps XML -muodossa

Saat kopion sukupuun tiedoista avaamalla Gramps Webin Vienti-sivun ja valitsemalla Gramps XML -muodon. Luo tiedosto napsauttamalla **Luo** ja lataa se, kun se on valmis, napsauttamalla **Lataa**. Suuren puun tapauksessa tiedoston luominen voi kestää jonkin aikaa. Voit poistua sivulta siksi aikaa ja ladata tiedoston myöhemmin sen kohdasta [ilmoitukset](../../user-guide/notifications/).

Huomaa, että jos Gramps Web -käyttäjälläsi ei ole oikeutta tarkastella yksityisiä tietueita, vienti ei sisällä yksityisiä tietueita.

## Varmuuskopioi sukupuusi

Jos haluat varmuuskopioida puun kokonaan – mukaan lukien sen asetukset ja käyttäjät – katso [Varmuuskopiointi ja palautus](../backups/). Gramps XML -vienti voi toimia vain sukupuun tietojen varmuuskopiona, ja sen voi palauttaa [Palauta varmuuskopiosta](../backups/#restore-from-backup) -toiminnolla.

## Jaa sukupuusi muiden sukututkimusohjelmien käyttäjien kanssa

Kun sukututkimustietojen jakaminen Gramps XML -muodossa ei ole mahdollista, voit myös viedä GEDCOM-tiedoston. Huomaa, että se ei sovellu Gramps Web -puusi varmuuskopioksi.

## Varmuuskopioi mediatiedostosi

Voit varmuuskopioida mediatiedostosi luomalla ja lataamalla kaikkien mediatiedostojen ZIP-arkiston Vienti-sivulla.

Huomaa, että tämä voi etenkin suurten puiden kohdalla kuormittaa palvelinta paljon, ja se tulisi tehdä vain, jos se on ehdottoman välttämätöntä. Tästä syystä luotavien media-arkistojen määrää on rajoitettu (oletuksena yhteen tunnissa). Jos saavutat rajan, virheilmoitus kertoo siitä.

Parempi tapa varmuuskopioida mediatiedostosi säännöllisesti on käyttää [Gramps Web Sync -lisäosaa](../sync/) (joka ei itsessään ole varmuuskopiointiratkaisu) ja luoda paikallisella tietokoneellasi asteittaisia varmuuskopioita.

Molemmissa tapauksissa, jos Gramps Web -käyttäjälläsi ei ole oikeutta tarkastella yksityisiä tietueita, vienti ei sisällä yksityisiin mediaobjekteihin liittyviä tiedostoja.

## Siirry toiseen Gramps Web -instanssiin

Gramps Web ei sido sinua tiettyyn palveluntarjoajaan, ja voit aina siirtyä toiseen Gramps Web -instanssiin menettämättä tietoja tai tarvitsematta suoraa pääsyä kumpaankaan palvelimeen.

Suorita täydellinen siirto seuraavien ohjeiden mukaan (olettaen, että sinulla on puun omistajan oikeudet):

1. Siirry Vienti-sivulle ja vie puusi Gramps XML (`.gramps`) -tiedostona. Jos käytät [Sync-lisäosaa](../sync/), voit luoda viennin myös Gramps-työpöytäsovelluksessa.
2. Luo ja lataa media-arkisto Vienti-sivulla. Jos käytät [Sync-lisäosaa](../sync/), voit myös yksinkertaisesti pakata paikallisen Gramps-mediakansiosi ZIP-tiedostoksi.
3. Siirry kohtaan Asetukset > Hallinta > Hallitse käyttäjiä ja napsauta "Vie käyttäjätiedot" -painiketta. JSON-tiedosto ladataan.
4. Avaa uuden Gramps Web -instanssin [Tuonti-sivu](../import/). Tuo vaiheessa 1 viety `.gramps`-tiedosto.
5. Lataa uuden Gramps Web -instanssin Tuonti-sivulla media-arkisto (ZIP) kohdassa [Tuo mediatiedostot](../import-media/).
6. Siirry uuden Gramps Web -instanssin kohtaan Asetukset > Hallinta > Hallitse käyttäjiä. Napsauta "Tuo käyttäjätilit" -painiketta ja lataa vaiheessa 3 ladattu JSON-tiedosto.

Huomaa, että vaikka käyttäjätilisi siirretään, kaikkien käyttäjien on asetettava uudet salasanat käyttämällä "Unohditko salasanasi?" -linkkiä, koska salasanat tallennetaan salatussa muodossa eikä niitä voi viedä.
