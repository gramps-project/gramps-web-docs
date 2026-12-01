---
title: Tunnisteet
description: Kuinka luot tunnisteita Gramps Webissä, käytät niitä henkilöihin ja muihin kohteisiin sekä suodatat niiden perusteella.
---

Tunnisteet ovat nimikkeitä, joita voidaan käyttää mihin tahansa Gramps-tietokannan kohteeseen – henkilöihin, perheisiin, tapahtumiin, paikkoihin, lähteisiin, viitteisiin, arkistoihin, muistiinpanoihin ja mediaan. Ne ovat hyödyllisiä kohteiden ryhmittelyssä ja suodattamisessa. Tunnisteet tallennetaan Gramps-sukutietokantaan, ja ne ovat kaikkien käyttäjien yhteisiä. Ne ovat myös täysin yhteensopivia Gramps Desktopissa luotujen tunnisteiden kanssa.


## Tunnisteiden hallinta

Tunnisteita hallitaan [Hallinta-asetusten](../../administration/settings/#tags) **Tunnisteet**-osiossa, joka on käytettävissä vain käyttäjille, joilla on omistajan tai ylläpitäjän rooli. Osiossa näkyvät kaikki olemassa olevat tunnisteet, ja voit:

- **Luoda** uuden tunnisteen **Uusi tunniste** -painikkeella
- **Nimetä** tunnisteen uudelleen muokkauskuvakkeella (kynä)
- **Vaihtaa tunnisteen väriä** värivalitsimella
- **Poistaa** tunnisteen poistokuvakkeella

:::note
Tunnisteen poistaminen poistaa sen kaikista kohteista, joihin sitä on käytetty.
:::

## Tunnisteiden käyttäminen kohteissa

Voit lisätä tunnisteita kohteeseen tai poistaa niitä kohteesta sen tietosivulla muokkaustilassa. Jos haluat merkitä useita kohteita kerralla, valitse ne luettelosta ja käytä **Lisää tunniste**- tai **Poista tunniste** -toimintoa. Katso [Luettelot](../lists/#tags-and-privacy).

Tunnisteet näkyvät luetteloiden **Tunnisteet**-sarakkeessa sekä hakutuloksissa, kirjanmerkeissä ja historiassa. Jos luettelossa ei näy saraketta, ota se käyttöön sarakevalitsimessa.

## Suodattaminen tunnisteen perusteella

Kaikilla [kohteiden luettelosivuilla](../lists/) (Henkilöt, Perheet, Tapahtumat, Paikat, Lähteet, Viitteet, Arkistot, Muistiinpanot, Media) on tunnistesuodatin. Sen avulla voit näyttää vain kohteet, joihin on lisätty tietty tunniste.

## Erityistunnisteet

Kahdella tunnisteella on Gramps Webissä erityinen merkitys:

- **`Blog`** – mitä tahansa `Blog`-tunnisteella merkittyä lähdettä käsitellään blogikirjoituksena, ja se näkyy [Blogi](../blog/) -näkymässä
- **`ToDo`** – mitä tahansa `ToDo`-tunnisteella merkittyä muistiinpanoa käsitellään tutkimustehtävänä, ja se näkyy [Tehtävät](../tasks/) -näkymässä

Nämä tunnisteet luodaan automaattisesti, kun käytät Blogi- tai Tehtävät-toimintoja ensimmäisen kerran. Niiden uudelleennimeäminen tai poistaminen rikkoo vastaavan toiminnon.
