---
title: Lisää mediatiedostoja
---

There are two ways to add a new media file (an image, audio file, video file, or any other file), and existing media files can be linked to new objects as they are created:

## Lisää uusi itsenäinen mediafile

Lisätäksesi itsenäisen mediafile, napsauta + kuvaketta sovelluksen yläreunassa ja valitse "Media Object".

Napsauta "valitse tiedosto" valitaksesi tiedoston tietokoneeltasi. Mobiililaitteella napsauttamalla tätä painiketta saat mahdollisuuden ottaa suoraan valokuva laitteen kameralla.

Valinnaisesti,

- syötä mediafilelle kuvaus "otsikon" alle
- syötä päivämäärä
- aseta mediafile yksityiseksi (mikä tekee sen näkyväksi vain käyttäjille, joilla on riittävä valtuutus)

Napsauta "lisää" ladataksesi tiedoston ja luodaksesi mediaobjektin.

## Lisää uusi mediafile ja linkitä se toiseen objektiin

Seuraavat objektityypit Grampsissa voivat sisältää liitettyjä mediaobjekteja: ihmiset, perheet, tapahtumat, paikat, lähteet ja viittaukset.

Minkä tahansa objektin yksityiskohtaisessa näkymässä napsauta sinistä muokkauspainiketta oikeassa alakulmassa (jos et näe sitä, käyttäjälläsi ei ole muokkausoikeuksia). Napsauta "galleria" välilehteä ja napsauta sinistä + painiketta.

Aukee dialogi, joka tarjoaa samat kentät kuin edellisessä osiossa kuvattiin. Napsauta "tallenna" ladataksesi tiedoston, lisätäksesi uuden mediaobjektin ja linkittääksesi sen katsottuun objektiin.

## Profiilikuva

Henkilön gallerian ensimmäistä kuvaa käytetään profiilikuvana. Muokkaustilassa se on merkitty "Profiilikuva" -tunnuksella. Käyttääksesi toista kuvaa, siirrä se ensimmäiseksi nuolipainikkeilla gallerian pikkukuvissa tai vedä se sinne: hiirellä, paina pikkukuvaa ja siirrä sitä; kosketusnäytöllä, paina ja pidä sitä, kunnes se nousee ylös.
Jos henkilöllä ei vielä ole mediaa, muokkaustila näyttää **Lisää profiilikuva** -paikan. Napsauta sitä ladataksesi uuden mediafile tai valitaksesi olemassa olevan.

## Linkitä olemassa olevat mediafilet objektin luomisen yhteydessä

Kun luot uuden henkilön, perheen, tapahtuman, paikan, lähteen tai viittauksen, lomakkeessa on "Media" -osio. Siellä voit valita yhden tai useamman olemassa olevan mediaobjektin, jotka linkitetään uuteen objektiin, kun tallennat sen.

Kun luot henkilön yhdessä hänen syntymä- ja kuolematapahtumiensa kanssa, valitut mediaobjektit linkitetään vain henkilöön, ei tapahtumiin.

## Mediassa selaaminen

Media-näkymä näyttää mediaobjektit galleriana pikkukuvista tai luettelona; valinta muistetaan selaimessasi. Kuten muissa [luettelonäkymissä](../lists/), sitä voidaan lajitella (mukaan lukien päivämäärän mukaan), suodattaa ja käyttää mediaa valitsemiseen ja poistamiseen massana.

Napsauttamalla laatikkoa galleriassa avaa median valokuvatila. Käytä nuolinäppäimiä, pyyhkäise tai napsauta nuolipainikkeita siirtyäksesi suodatettujen ja lajiteltujen tulosten läpi sivujen välillä. **Yksityiskohdat** -painike valokuvatilassa avaa mediaobjektin sivun. Napsauttamalla riviä luettelonäkymässä avaa mediaobjektin sivun suoraan.

Videot näytetään pikkukuvalla ja toistopainikkeella. Ääni- ja videotiedostoja voidaan toistaa mediaobjektin sivulla, valokuvatilassa, [blogikirjoituksissa](../blog/) ja kun ne on upotettu muistiinpanoihin.

## Tekstintunnistus (OCR)

Jos palvelimen ylläpitäjä on ottanut käyttöön OCR-tuen, "Tekstintunnistus" -painike ilmestyy kuvan alle mediaobjektin yksityiskohtaisessa näkymässä.

Napsauta "Tekstintunnistus", valitse kuvassa näkyvän tekstin kieli ja napsauta sitten "Suorita". Kuva käsitellään [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) -ohjelmalla ja tunnistettu teksti näytetään alla.

Jos käyttäjälläsi on muokkausoikeudet, napsauta "Tallenna muistiinpanona" luodaksesi uuden muistiinpanon (tyyppi "Transkriptio"), joka sisältää tunnistetun tekstin ja linkittää sen mediaobjektiin.

:::note
OCR:n tarkkuus riippuu voimakkaasti kuvan laadusta ja valitusta kielestä. Jos tulos näyttää väärältä, kokeile toista kieltä – esimerkiksi historialliset saksalaiset asiakirjat tarvitsevat usein Fraktur-variantin tavallisen saksan sijaan.
:::
