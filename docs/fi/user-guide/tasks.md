---
title: Käytä sisäänrakennettua tehtävienhallintaa
description: Kuinka suunnittelet, priorisoit ja dokumentoit sukututkimustasi Gramps Webin sisäänrakennetulla tehtävienhallinnalla.
---

Gramps Web sisältää sisäänrakennetun sukututkimuksen tehtävienhallintatyökalun. Sen avulla voit suunnitella ja priorisoida tehtäviäsi sekä dokumentoida ne. Siksi tehtävät esitetään Gramps-tietokannassa lähteinä. Tehtävän suorittamisen jälkeen siihen liittyvä sisältö voi toimia tutkimusprosessin dokumentoivana lähteenä.

## Tehtävien perusteet

Tehtävillä on seuraavat ominaisuudet:

- Tila. Tämä voi olla ”Avoin”, ”Käynnissä”, ”Estetty” tai ”Valmis”
- Prioriteetti. Tämä voi olla ”Matala”, ”Keskitaso” tai ”Korkea”
- Tunnisteet. Nimet ovat taustalla olevan lähteen tavallisia Gramps-tunnisteita. (Huomaa, että kaikilla tehtävillä on lisäksi `ToDo`-tunniste, joka yksilöi ne tehtäviksi, mutta tämä tunniste piilotetaan tehtäväluettelossa näkymän selkeyttämiseksi.)
- Otsikko. Näytetään tehtäväluettelossa
- Kuvaus. RTF-kenttä, jota voidaan käyttää ongelman kuvaukseen ja myös tehdyn edistymisen dokumentointiin
- Media. Tehtävään liitetyt mediatiedostot

## Tehtävän luominen

Koska tehtävät ovat tavallisia Gramps-objekteja, niitä voivat muokata tai luoda samat käyttäjäryhmät, jotka voivat muokata tai luoda muita objekteja (kuten henkilöitä tai tapahtumia).

Luo tehtävä napsauttamalla tehtäväluettelosivulla olevaa +-painiketta. Anna vähintään otsikko ja halutessasi prioriteetti, kuvaus, liitteet ja tunnisteet. Tila on luomisen yhteydessä aina ”Avoin”.

## Tehtäväluettelo

Oletusarvoisesti tehtäväluettelo lajitellaan tilan mukaan – valmiit tehtävät viimeisinä – ja kunkin tilan sisällä prioriteetin mukaan, suurin ensin. Suodatinpalkin lajitteluvalikossa voit lajitella myös prioriteetin, otsikon tai viimeisimmän muutoksen mukaan (uusin ensin).

Avaa tehtävä napsauttamalla sitä. Muokkausoikeudet omaavat käyttäjät voivat myös napsauttaa tehtävän tilakuvaketta vaihtaakseen sen tilan suoraan luettelossa, esimerkiksi merkitäkseen tehtävän valmiiksi.

Luettelon yläpuolella oleva **suodatus**-painike suodattaa tehtäviä otsikon, tilan, prioriteetin tai tunnisteen mukaan [GOQL](../goql/)-lausekkeella tai [lisäsuodattimella](../lists/#advanced-filter). Useiden tilojen tai prioriteettien valitseminen näyttää tehtävät, joilla on jokin valituista arvoista, esimerkiksi kaikki avoimet ja estetyt tehtävät.

## Tehtävän muokkaaminen

Tehtäväsivulla ei ole erillistä ”muokkaustilaa” kuten muilla Gramps-objekteilla:

- Muokkaa otsikkoa napsauttamalla sitä. Tallenna painamalla Enter-näppäintä, napsauttamalla ✓-painiketta tai napsauttamalla muualla. Peruuta painamalla Escape-näppäintä tai napsauttamalla ✕-painiketta.
- Tilan ja prioriteetin muutokset otetaan käyttöön välittömästi.
- Muokkaa kuvausta tai liitteitä napsauttamalla osion otsikon vieressä olevaa muokkauspainiketta. Kuvaus tallennetaan sen alla olevalla ”tallenna”-painikkeella; liitteiden muokkaaminen päättyy napsauttamalla **Valmis**.
- Lukkopainikkeella määritetään, onko tehtävä yksityinen. Tehtävän kuvauksessa käytetään samaa yksityisyysasetusta.

Käyttäjät, joilla ei ole muokkausoikeuksia, näkevät tilan ja prioriteetin tekstinä, ja sisällöttömät osiot piilotetaan.

Otsikon alapuolella muokkaajat näkevät kaksi muuta painiketta: **Muokkaa lähdettä** avaa tehtävää edustavan lähteen, jossa sen muita muistiinpanoja, viittauksia ja määritteitä voidaan muokata. **Poista** poistaa tehtävän vahvistuksen jälkeen ja palaa tehtäväluetteloon; näkyviin tulevassa viestissä on kumoamispainike, jolla tehtävä voidaan palauttaa.

## Tehtävien ominaisuuksien joukkomuutos

Muokkausoikeudet omaavat käyttäjät näkevät tehtäväluettelon jokaisella rivillä valintaruudun. Valitse tehtävät ja muuta kaikkien valittujen tehtävien asetuksia kerralla luettelon yläpuolella olevilla **Aseta prioriteetti**- tai **Aseta tila** -painikkeilla.

## Tehtävät Gramps Desktopissa

Kun tehtäviä lisätään Gramps Webin kautta, sekä lähteisiin että muistiinpanoihin liitetään `ToDo`-tunniste. Tällöin tehtävät näkyvät työpöytäsovelluksen [To Do Notes Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet)-lisäosassa sekä [To Do Report](https://gramps-project.org/wiki/index.php/Addon:ToDoReport) -raportissa.

Voit lisätä tai muokata tehtävää Gramps Desktopissa seuraavien ohjeiden mukaisesti:

- Lisää lähde, jolla on `ToDo`-tunniste, ja anna tehtävän otsikko otsikoksi
- Voit halutessasi lisätä lähteeseen muistiinpanon, jolla on `ToDo`-tunniste, jonka tyypiksi on määritetty ”To Do” ja jonka tekstiksi on annettu kuvaus
- Lisää ”Status”-määrite ja määritä sen arvoksi ”Avoin”, ”Käynnissä”, ”Estetty” tai ”Valmis”
- Lisää ”Priority”-määrite ja määritä sen arvoksi 9 matalalle, 5 keskitasolle tai 1 korkealle prioriteetille (nämä epäintuitiiviset arvot on otettu iCalendar-määrityksestä)
