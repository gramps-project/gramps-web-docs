---
title: Mediatiedostojen lisääminen
description: Kuinka voit lisätä valokuvia, asiakirjoja ja muita mediatiedostoja Gramps Webiin ja linkittää ne henkilöihin ja muihin kohteisiin, mukaan lukien tekstintunnistus (OCR).
---

Uuden mediatiedoston (kuvan, äänitiedoston, videotiedoston tai minkä tahansa muun tiedoston) voi lisätä kahdella tavalla, ja olemassa olevia mediatiedostoja voi linkittää uusiin kohteisiin niiden luonnin yhteydessä:

## Uuden itsenäisen mediatiedoston lisääminen

Voit lisätä itsenäisen mediatiedoston napsauttamalla sovelluksen yläpalkissa olevaa +-kuvaketta ja valitsemalla "Mediaobjekti".

Napsauta "valitse tiedosto" valitaksesi tiedoston tietokoneeltasi. Mobiililaitteella tämän painikkeen napsauttaminen antaa sinulle mahdollisuuden ottaa valokuva suoraan laitteesi kameralla.

Halutessasi

- anna mediatiedostolle kuvaus kohdan "otsikko" alle
- anna päivämäärä
- määritä mediatiedosto yksityiseksi (jolloin se näkyy vain käyttäjille, joilla on riittävät käyttöoikeudet)

Napsauta "lisää" ladataksesi tiedoston ja luodaksesi mediaobjektin.

## Uuden mediatiedoston lisääminen ja linkittäminen toiseen kohteeseen

Seuraaviin Grampsin kohdetyyppeihin voi liittää mediaobjekteja: henkilöt, perheet, tapahtumat, paikat, lähteet ja viitteet.

Napsauta minkä tahansa kohteen tietonäkymässä oikeassa alakulmassa olevaa sinistä muokkauspainiketta (jos et näe sitä, käyttäjälläsi ei ole muokkausoikeuksia). Napsauta "galleria"-välilehteä ja sitten sinistä +-painiketta.

Näyttöön avautuu valintaikkuna, joka tarjoaa samat kentät kuin edellisessä osiossa. Napsauta "tallenna" ladataksesi tiedoston, lisätäksesi uuden mediaobjektin ja linkittääksesi sen tarkasteltavaan kohteeseen.

## Profiilikuvat

Henkilön gallerian ensimmäistä kuvaa käytetään hänen profiilikuvanaan. Muokkaustilassa sen yhteydessä näkyy "Profiilikuva"-merkintä. Jos haluat käyttää jotakin toista kuvaa, siirrä se ensimmäiseksi galleriassa olevien pikkukuvien nuolipainikkeilla tai vedä se sinne: paina hiirellä pikkukuvaa ja siirrä sitä; kosketusnäytöllä paina sitä pitkään, kunnes voit siirtää sitä.
Jos henkilöllä ei vielä ole mediaa, muokkaustilassa näkyy sen sijaan **Lisää profiilikuva** -paikkamerkki. Napsauta sitä ladataksesi uuden mediatiedoston tai valitaksesi olemassa olevan.

## Olemassa olevien mediatiedostojen linkittäminen kohdetta luotaessa

Kun luot uuden henkilön, perheen, tapahtuman, paikan, lähteen tai viitteen, lomakkeessa on "Media"-osio. Siinä voit valita yhden tai useamman olemassa olevan mediaobjektin, jotka linkitetään uuteen kohteeseen, kun tallennat sen.

Kun luot henkilön yhdessä hänen syntymä- ja kuolintapahtumiensa kanssa, valitut mediaobjektit linkitetään vain henkilöön, eivät tapahtumiin.

## Median selaaminen

Medianäkymässä mediaobjektit näytetään pikkukuvagalleriana tai luettelona; valinta tallennetaan selaimeesi. Kuten muutkin [luettelonäkymät](../lists/), näkymää voi lajitella (myös päivämäärän mukaan), suodattaa sekä käyttää median valitsemiseen ja poistamiseen kerralla.

Kun napsautat gallerian ruutua, media avautuu lightbox-näkymään. Voit siirtyä suodatettujen ja lajiteltujen tulosten välillä ja sivulta toiselle nuolinäppäimillä, pyyhkäisemällä tai napsauttamalla nuolipainikkeita. Lightbox-näkymän **Tiedot**-painike avaa mediaobjektin sivun. Luettelonäkymässä rivin napsauttaminen avaa mediaobjektin sivun suoraan.

Videot näytetään pikkukuvan ja toistopainikkeen kanssa. Ääni- ja videotiedostoja voi toistaa mediaobjektin sivulla, lightbox-näkymässä, [blogikirjoituksissa](../blog/) ja muistiinpanoihin upotettuina.

## Tekstintunnistus (OCR)

Jos palvelimen ylläpitäjä on ottanut OCR-tuen käyttöön, mediaobjektin tietonäkymässä kuvan alapuolelle ilmestyy "Tekstintunnistus"-painike.

Napsauta "Tekstintunnistus", valitse kuvassa näkyvän tekstin kieli ja napsauta sitten "Suorita". Kuva käsitellään [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) -ohjelmalla, ja tunnistettu teksti näytetään alapuolella.

Jos käyttäjälläsi on muokkausoikeudet, luo uusi muistiinpano napsauttamalla "Tallenna muistiinpanona". Muistiinpanon tyyppi on "Litterointi", ja se sisältää tunnistetun tekstin sekä linkin mediaobjektiin.

:::tip
OCR-tarkkuus riippuu suuresti kuvan laadusta ja valitusta kielestä. Jos tulos näyttää virheelliseltä, kokeile toista kieltä – esimerkiksi historialliset saksankieliset asiakirjat vaativat usein Fraktur-muunnelman tavallisen saksan sijaan.
:::
