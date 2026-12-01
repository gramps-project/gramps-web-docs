---
title: Ilmoitukset
description: Kuinka seuraat muiden käyttäjien tekemiä muutoksia ja taustatehtävien, kuten tuontien ja raporttien, edistymistä Gramps Webin ilmoituksissa.
---

Yläreunan sovelluspalkissa oleva kello avaa ilmoitukset. Kellossa oleva merkki näyttää lukemattomien ilmoitusten määrän. Valikossa näkyvät käynnissä olevat tehtävät ja uusimmat ilmoitukset; **Näytä kaikki** avaa koko ilmoituslokin. Pienillä näytöillä kello avaa lokin suoraan.

Ilmoitukset koskevat seuraavia:

- **Muiden käyttäjien tekemät muutokset.** Kun muut käyttäjät muuttavat sukupuuta Gramps Webin käytön aikana, ilmoituksessa kerrotaan, kuka muutti mitäkin, esimerkiksi ”Muokkaa henkilöä” tai ”12 muutosta”. Avaa muutos napsauttamalla sitä [muutoshistoriassa](../revisions/). Muutokset, joilla ei ole Gramps Web -käyttäjää, kuten suoraan jaettuun tietokantaan Gramps Desktopilla tehdyt muutokset, näytetään ilman nimeä. Tämä on käytettävissä vain käyttäjille, jotka voivat nähdä muutoshistorian (jäsenet ja sitä ylemmät käyttäjät).
- **Taustatehtävät** – kuten tuonnit ja viennit, raporttien luominen, tekstintunnistus OCR:llä, tietokannan päivitykset, useiden kohteiden poistaminen tai muokkaaminen sekä hakuindeksien uudelleenluonti – näyttävät tilansa (esim. odottaa, aloitettu, käynnissä) ja ilmoittavat, kun ne valmistuvat tai epäonnistuvat.
- **Istunnon aikana tapahtuneet virheet** – epäonnistuneet API-pyynnöt, taustatehtävien virheet, tallennusvirheet tai selaintason virheet.

Valmiit viennit ja media-arkistot voidaan ladata niiden ilmoituksesta myös sen jälkeen, kun olet poistunut [Vienti-sivulta](../../administration/export/).

Jotkin ilmoitukset sisältävät jäsenneltyjä tietoja, kuten epäonnistuneen tehtävän virheilmoituksen. Kun napsautat tällaista kohtaa ilmoituslokissa, avautuu valintaikkuna, jossa virhetiedot on eriteltynä, sekä **Kopioi JSON** -painike. Tämä on hyödyllistä virheestä ilmoitettaessa, sillä JSON sisältää palvelimelta saadut tarkat virhetiedot.

Tyhjennä kaikki ilmoitukset ilmoituslokissa valitsemalla **Tyhjennä kaikki**.

Koko sukupuuhun vaikuttavia tehtäviä, kuten tuontia, palautusta, kaikkien kohteiden poistamista tai hakuindeksin uudelleenluontia, ei voi suorittaa samanaikaisesti. Jos aloitat yhden tehtävän toisen ollessa käynnissä, viesti kertoo, että tässä sukupuussa on jo käynnissä toinen tehtävä, ja käynnissä oleva tehtävä näytetään edistymisineen.

:::note
Ilmoitukset tallennetaan vain muistiin, ja ne tyhjennetään, kun lataat sivun uudelleen. Gramps Web tarkistaa muiden käyttäjien tekemät muutokset vain sen ollessa avoinna, joten poissa ollessasi tehtyjä muutoksia ei ilmoiteta; katso [muutoshistoriasta](../revisions/) ne.
:::
