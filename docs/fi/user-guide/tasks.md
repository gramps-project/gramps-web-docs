---
title: Sisäänrakennetun tehtävienhallinnan käyttäminen
description: Sukututkimuksen suunnittelu, priorisointi ja dokumentointi Gramps Webin sisäänrakennetulla tehtävienhallinnalla.
---

Gramps Web sisältää sisäänrakennetun sukututkimuksen tehtävienhallintatyökalun. Sen tarkoitus on auttaa sinua suunnittelemaan ja priorisoimaan tehtäviä sekä dokumentoimaan ne. Siksi tehtävät esitetään Gramps-tietokannassa lähteinä. Tehtävän suorittamisen jälkeen siihen liittyvä sisältö voi toimia tutkimusprosessin dokumentoivana lähteenä.

## Tehtävien perusteet

Tehtävillä on seuraavat ominaisuudet:

- Tila. Tämä voi olla "Avoin", "Käynnissä", "Estetty" tai "Valmis"
- Prioriteetti. Tämä voi olla "Matala", "Keskitaso" tai "Korkea"
- Tunnisteet. Tunnisteet ovat taustalla olevan lähteen tavallisia Gramps-tunnisteita. (Huomaa, että kaikilla tehtävillä on lisäksi `ToDo`-tunniste niiden tunnistamiseksi tehtäviksi, mutta tämä tunniste piilotetaan tehtäväluettelossa näkymän selkeyttämiseksi.)
- Otsikko. Näytetään tehtäväluettelossa
- Kuvaus. Rich-text-kenttä, jota voidaan käyttää ongelman kuvaamiseen sekä edistymisen dokumentointiin
- Media. Tehtävään liitetyt mediatiedostot

## Tehtävän luominen

Koska tehtävät ovat tavallisia Gramps-objekteja, sama käyttäjäryhmä, joka voi muokata tai luoda muita objekteja (kuten henkilöitä tai tapahtumia), voi myös muokata tai luoda tehtäviä.

Luo tehtävä napsauttamalla tehtäväluettelosivulla olevaa +-painiketta. Anna vähintään otsikko ja halutessasi prioriteetti, kuvaus, liitteet ja tunnisteet. Tila on luonnin yhteydessä aina "Avoin".

## Tehtäväluettelo

Oletusarvoisesti tehtäväluettelo lajitellaan tilan mukaan – valmiit tehtävät viimeiseksi – ja kunkin tilan sisällä prioriteetin mukaan korkeimmasta alkaen. Suodatinpalkin lajitteluvalikossa voit lajitella myös prioriteetin, otsikon tai viimeisimmän muutoksen mukaan (uusin ensin).

Avaa tehtävä napsauttamalla sitä. Käyttäjät, joilla on muokkausoikeudet, voivat myös napsauttaa tehtävän tilakuvaketta ja muuttaa sen tilaa suoraan luettelossa, esimerkiksi merkitä sen valmiiksi.

Luettelon yläpuolella oleva **suodatus**-painike suodattaa tehtäviä otsikon, tilan, prioriteetin tai tunnisteen perusteella [GOQL](../goql/)-lausekkeella tai [edistyneellä suodattimella](../lists/#advanced-filter). Useiden tilojen tai prioriteettien valitseminen näyttää tehtävät, joilla on jokin valituista arvoista, esimerkiksi kaikki avoimet ja estetyt tehtävät.

### Taulukkonäkymä

Suodatinpalkin lopussa olevilla painikkeilla voit vaihtaa luettelon ja taulun välillä. Taulussa on yksi sarake kutakin tilaa kohden. Käyttäjät, joilla on muokkausoikeudet, voivat muuttaa tehtävän tilaa vetämällä sen toiseen sarakkeeseen. Sarakkeen sisällä tehtävät lajitellaan aina ensin prioriteetin ja sitten viimeisimmän muutoksen mukaan. Jos haluat muuttaa useita tehtäviä kerralla, käytä luetteloa.

### Valmiiden tehtävien piilottaminen

Valmiit tehtävät piilotetaan 14 päivän kuluttua niiden viimeisimmästä muutoksesta sekä luettelossa että taulussa. **Näytä … vanhemmat valmiit tehtävät** -painike tuo ne väliaikaisesti takaisin näkyviin. Suodatinpalkin **Piilota valmiit tehtävät** -painikkeella voit määrittää toisen päivien määrän tai näyttää kaikki tehtävät pysyvästi.

Tämä asetus sekä luettelo- ja taulukkonäkymän välinen valinta tallennetaan selaimeesi erikseen kunkin puun osalta, eivätkä ne vaikuta muihin käyttäjiin.

## Tehtävän muokkaaminen

Tehtäväsivulla ei ole muiden Gramps-objektien tapaan erillistä "muokkaustilaa":

- Muokkaa otsikkoa napsauttamalla sitä. Tallenna painamalla Enter-näppäintä, napsauttamalla ✓-kuvaketta tai napsauttamalla muualle; peruuta painamalla Escape-näppäintä tai napsauttamalla ✕-kuvaketta.
- Tilaan ja prioriteettiin tehdyt muutokset otetaan käyttöön heti.
- Jos haluat muokata kuvausta tai liitteitä, napsauta osion otsikon vieressä olevaa muokkauspainiketta. Kuvaus tallennetaan sen alla olevalla "tallenna"-painikkeella; liitteiden muokkaus lopetetaan napsauttamalla **Valmis**.
- Lukituspainikkeella määrität, onko tehtävä yksityinen. Tehtävän kuvaus saa saman yksityisyysasetuksen.

Käyttäjät, joilla ei ole muokkausoikeuksia, näkevät tilan ja prioriteetin tekstinä, ja sisällöttömät osiot piilotetaan.

Otsikon alapuolella muokkaajat näkevät kaksi muuta painiketta: **Muokkaa lähdettä** avaa tehtävää edustavan lähteen, jossa sen muita muistiinpanoja, viitteitä ja määritteitä voidaan muokata. **Poista** poistaa tehtävän vahvistuksen jälkeen ja palaa tehtäväluetteloon; näkyviin tulevassa viestissä on kumoamispainike, jolla tehtävä voidaan palauttaa.

## Tehtävien ominaisuuksien joukkotoiminnot

Käyttäjät, joilla on muokkausoikeudet, näkevät valintaruudun tehtäväluettelon jokaisella rivillä. Valitse tehtävät ja muuta kaikki valitut tehtävät kerralla käyttämällä luettelon yläpuolella olevia **Aseta prioriteetti**- tai **Aseta tila** -painikkeita.

## Tehtävät Gramps Desktopissa

Kun lisäät tehtäviä Gramps Webin kautta, sekä lähteisiin että muistiinpanoihin liitetään `ToDo`-tunniste, joten tehtävät näkyvät työpöydän [To Do Notes Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet)-lisäosassa sekä [To Do Report](https://gramps-project.org/wiki/index.php/Addon:ToDoReport) -raportissa.

Voit lisätä tai muokata tehtävää Gramps Desktopissa seuraavien ohjeiden mukaisesti

- Lisää lähde, jolla on `ToDo`-tunniste, ja anna tehtävän otsikko otsikoksi
- Voit halutessasi lisätä lähteeseen muistiinpanon, jolla on `ToDo`-tunniste, tyypiksi "To Do" ja tekstiksi kuvaus
- Lisää määrite "Status" ja aseta sen arvoksi "Open", "In Progress", "Blocked" tai "Done"
- Lisää määrite "Priority" ja aseta sen arvoksi 9 matalalle, 5 keskitasolle tai 1 korkealle (nämä epäintuitiiviset arvot ovat peräisin iCalendar-määrityksestä)
