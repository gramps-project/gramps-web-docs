---
title: Mediatiedostojen lisääminen
description: Kuinka lisätä valokuvia, asiakirjoja ja muita mediatiedostoja Gramps Webiin ja linkittää ne henkilöihin ja muihin kohteisiin, mukaan lukien tekstintunnistus (OCR).
---

Uuden mediatiedoston (kuvan, äänitiedoston, videotiedoston tai minkä tahansa muun tiedoston) voi lisätä kahdella tavalla, ja olemassa olevia mediatiedostoja voi linkittää uusiin kohteisiin niiden luonnin yhteydessä:

## Uuden itsenäisen mediatiedoston lisääminen

Lisää itsenäinen mediatiedosto napsauttamalla yläpalkin +-kuvaketta ja valitsemalla "Mediaobjekti".

Napsauta "valitse tiedosto" valitaksesi tiedoston tietokoneeltasi. Mobiililaitteella tätä painiketta napsauttamalla voit ottaa valokuvan suoraan laitteen kameralla.

Voit halutessasi

- kirjoittaa mediatiedoston kuvauksen kohtaan "otsikko"
- antaa päivämäärän
- määrittää mediatiedoston yksityiseksi (jolloin se näkyy vain käyttäjille, joilla on riittävät käyttöoikeudet)

Lataa tiedosto ja luo mediaobjekti napsauttamalla "lisää".

## Uuden mediatiedoston lisääminen ja linkittäminen toiseen kohteeseen

Seuraaviin Grampsin kohdetyyppeihin voi liittää mediaobjekteja: henkilöt, perheet, tapahtumat, paikat, lähteet ja viitteet.

Napsauta minkä tahansa kohteen tietonäkymässä oikeassa alakulmassa olevaa sinistä muokkauspainiketta (jos et näe sitä, käyttäjälläsi ei ole muokkausoikeuksia). Napsauta "galleria"-välilehteä ja sitten sinistä +-painiketta.

Avautuvassa valintaikkunassa on samat kentät kuin edellisessä osiossa. Lataa tiedosto, lisää uusi mediaobjekti ja linkitä se tarkasteltavaan kohteeseen napsauttamalla "tallenna".

Yläpalkin +-valikon uusien kohteiden lomakkeilla voi myös ladata uuden mediatiedoston. Osallistujat, jotka voivat lisätä mutta eivät muokata kohteita, voivat valita siellä vain olemassa olevia mediatiedostoja.

## Profiilikuvat

Henkilön gallerian ensimmäistä kuvaa käytetään hänen profiilikuvanaan. Muokkaustilassa sen kohdalla näkyy "Profiilikuva"-merkintä. Jos haluat käyttää muuta kuvaa, siirrä se ensimmäiseksi galleriassa pikkukuvien nuolipainikkeilla tai vetämällä: paina pikkukuvaa hiirellä ja siirrä sitä; kosketusnäytöllä paina sitä pitkään, kunnes voit siirtää sitä.
Jos henkilöllä ei vielä ole mediatiedostoja, muokkaustilassa näkyy sen sijaan **Lisää profiilikuva** -paikkamerkki. Lataa uusi mediatiedosto tai valitse olemassa oleva napsauttamalla sitä.

## Olemassa olevien mediatiedostojen linkittäminen kohdetta luotaessa

Kun luot uuden henkilön, perheen, tapahtuman, paikan, lähteen tai viitteen, lomakkeessa on "Media"-osio. Siellä voit valita yhden tai useamman olemassa olevan mediaobjektin, jotka linkitetään uuteen kohteeseen, kun tallennat sen.

Kun luot henkilön yhdessä hänen syntymä- ja kuolintapahtumiensa kanssa, valitut mediaobjektit linkitetään vain henkilöön, eivät tapahtumiin.

## Mediatiedostojen selaaminen

Medianäkymässä mediaobjektit näytetään pikkukuvagalleriana tai luettelona; valintasi tallennetaan selaimeesi. Kuten muissa [luettelonäkymissä](../lists/), niitä voi lajitella (myös päivämäärän mukaan), suodattaa sekä käyttää median valitsemiseen ja poistamiseen joukkona.

Galleriassa olevan ruudun napsauttaminen avaa median lightbox-näkymään. Käytä nuolinäppäimiä, pyyhkäise tai napsauta nuolipainikkeita selataksesi suodatettuja ja lajiteltuja tuloksia sivujen yli. Lightbox-näkymän **Tiedot**-painike avaa mediaobjektin sivun. Luettelonäkymässä olevan rivin napsauttaminen avaa mediaobjektin sivun suoraan.

Videot näytetään pikkukuvan ja toistopainikkeen kanssa. Ääni- ja videotiedostoja voi toistaa mediaobjektin sivulla, lightbox-näkymässä, [blogikirjoituksissa](../blog/) ja muistiinpanoihin upotettuina.

## Tekstintunnistus (OCR)

Jos palvelimen ylläpitäjä on ottanut OCR-tuen käyttöön, mediaobjektin tietonäkymässä kuvan alapuolelle ilmestyy "Tekstintunnistus"-painike.

Napsauta "Tekstintunnistus", valitse kuvassa näkyvän tekstin kieli ja napsauta sitten "Suorita". Kuva käsitellään [Tesseract OCR:llä](https://github.com/tesseract-ocr/tesseract), ja tunnistettu teksti näytetään alapuolella.

Jos käyttäjälläsi on muokkausoikeudet, luo uusi muistiinpano (tyyppiä "Litterointi"), joka sisältää tunnistetun tekstin ja linkittyy mediaobjektiin, napsauttamalla "Tallenna muistiinpanoksi".

:::tip
OCR:n tarkkuus riippuu suuresti kuvan laadusta ja valitusta kielestä. Jos tulos näyttää virheelliseltä, kokeile toista kieltä – esimerkiksi saksankieliset historialliset asiakirjat vaativat usein Fraktur-muunnelman tavallisen saksan sijaan.
:::
