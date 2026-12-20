---
title: 'Gramps Web 26.12.1: uudet sukupuu-kaaviot, tehtävätaulu ja lämpökartta'
date: 2026-12-20
author: David Straub
description: Gramps Web 26.12.1 lisää elinikäkaavion, kaksisuuntaisen viuhkakaavion, kaavion kahden henkilön sukulaisuussuhteesta, tutkimustehtävien taulun ja paikkojesi lämpökartan.
---

Juuri sopivasti jouluksi Gramps Web 26.12.1 lisää useita uusia tapoja tarkastella sukupuuta: esivanhempiesi elinajat yhdellä aika-akselilla, viuhkakaavion, joka sisältää puolison ja lapset, sekä kaavion kahden henkilön sukulaisuussuhteesta.
Tutkimustehtävät voidaan näyttää tauluna, kartassa on lämpökartta, ja käyttäjien hallintasivu on suunniteltu uudelleen.

## Sukupuu-kaaviot

### Elinajat

![Yrjö V:n elinikäkaavio, jossa hänen isovanhemmilleen, vanhemmilleen ja lapsilleen on palkit yhteisellä aika-akselilla](/blog/gramps-web-26-12-1/lifespans.png)

Uusi [Elinajat](../../../../../user-guide/tree/#lifespans)-kaavio näyttää henkilön, hänen esivanhempansa ja lapsensa palkkeina yhteisellä aika-akselilla sukupolvittain ryhmiteltyinä.
Näet yhdellä silmäyksellä, ketkä olivat elossa samaan aikaan, esimerkiksi oliko joku voinut tuntea isoisovanhempansa.
Avioliitot ja lasten syntymät merkitään palkkeihin vanhemman iän kanssa.
Jos päivämäärä on vain likimääräinen tai puuttuu, palkki häipyy näkyvistä.
Tämän kaavion toteutti [@sharst](https://github.com/sharst).

### Kaksisuuntainen viuhkakaavio

![Yrjö V:n kaksisuuntainen viuhkakaavio, jossa kolme esivanhempien sukupolvea levittäytyy hänen yläpuolelleen ja hänen vaimonsa Mary Teck sekä heidän lapsensa alapuolelleen](/blog/gramps-web-26-12-1/two-way-fan-chart.png)

Viuhkakaavio voi nyt näyttää henkilön puolison ja lapset esivanhempien alapuolella.
Voit ottaa sen käyttöön valitsemalla viuhkakaavion tyypiksi **Kaksisuuntainen viuhkakaavio** [kaavion asetuksissa](../../../../../user-guide/tree/#fan-chart).
Molempien viuhkakaaviotyyppien nimet sijoitetaan nyt myös tasaisemmin, joten niitä on helpompi lukea.
Molemmat parannukset toteutti [@michaelarnauts](https://github.com/michaelarnauts).

### Kahden henkilön sukulaisuussuhde

![Yrjö V:n ja Nikolai II:n yhdistävä sukulaisuuskaavio, jossa yhteys kulkee heidän äitiensä, sisarusten, Tanskan Alexandran ja Dagmarin, sekä heidän isovanhempiensa, Christian IX:n ja Hessen-Kasselin Louisen, kautta](/blog/gramps-web-26-12-1/relationship.png)

[ Sukulaisuuskaaviossa](../../../../../user-guide/tree/#relationship-graph) voit nyt valita toisen henkilön nähdäksesi, miten nämä kaksi henkilöä liittyvät toisiinsa.
Kaavio näyttää sen jälkeen vain henkilöt, jotka yhdistävät heidät joko verisukulaisuuden tai avioliiton kautta tai ainoastaan verisukulaisuuden kautta.
Henkilön sivulla suhde kotihenkilöön linkittää nyt tähän kaavioon, joten voit nähdä, mitä esimerkiksi nimityksen ”serkku kahden sukupolven takaa” taustalla on.

Sukulaisuuskaaviota on myös helpompi seurata suurissa perheissä: yhdensuuntaiset viivat on sijoitettu kauemmas toisistaan, ja eri perheiden viivojen risteämiskohdissa on pieni väli.

## Tehtävätaulu

![Tehtävätaulu, jossa sarakkeet Avoin, Työn alla, Estynyt ja Valmis sekä tutkimustehtäviä, kuten ”Etsi Mary Teckin kastetodistus”, tunnisteineen, prioriteetteineen ja ikineen](/blog/gramps-web-26-12-1/task-board.png)

[Tutkimustehtävät](../../../../../user-guide/tasks/#board-view) voidaan nyt näyttää tauluna, jossa on yksi sarake kutakin tilaa varten.
Vedä tehtävä toiseen sarakkeeseen, kun aloitat sen tekemisen, jäät jumiin tai saat sen valmiiksi.
Luettelo on edelleen käytettävissä, ja nyt se ryhmittelee tehtävät tilan tai prioriteetin mukaan.
Taulun ja ryhmitellyn luettelon toteutti [@Spenhouet](https://github.com/Spenhouet).

Valmiit tehtävät piilotetaan nyt 14 päivän kuluttua niiden viimeisestä muutoksesta sekä luettelossa että taululla.
Niitä ei poisteta: voit näyttää ne uudelleen milloin tahansa tai [muuttaa päivien määrää tai poistaa tämän käytöstä](../../../../../user-guide/tasks/#hidden-done-tasks).

## Lämpökartta

![Englannin ja Irlannin paikkojen lämpökartta, jossa useimmat tapahtumat ovat Lontoon ja Windsorin ympärillä, sekä kerrosten vaihtaja, jossa ovat koon ja voimakkuuden asetukset](/blog/gramps-web-26-12-1/heat-map.png)

Suuressa puussa kartalla olevat sadat merkinnät vaikeuttavat sen hahmottamista, missä suurin osa perheesi elämästä tapahtui.
[Lämpökartta](../../../../../user-guide/map/#heat-map) näyttää tämän kussakin paikassa olevien tapahtumien määrän perusteella.
Se toimii yhdessä suodattimien ja aikajanan kanssa, joten voit seurata, miten perhe muutti vuosisatojen kuluessa, tai tarkastella vain yhden henkilön esivanhempia.
Lämpökartan toteutti myös [@Spenhouet](https://github.com/Spenhouet).

## Käyttäjien hallinta

![Käyttäjien hallintasivu, jolla yksi hyväksyntää odottava tili on käyttäjäluettelon yläpuolella; käyttäjät näytetään kuvansa tai nimikirjaintensa, sähköpostiosoitteensa, roolinsa ja linkitetyn henkilönsä kanssa](/blog/gramps-web-26-12-1/manage-users.png)

[Käyttäjien hallintasivu](../../../../../administration/users/) on suunniteltu uudelleen.
Hyväksyntää odottavat uudet tilit luetellaan nyt erikseen yläosassa, joten sinun ei enää tarvitse etsiä niitä kaikkien käyttäjien joukosta.
Luettelossa näkyy, mihin puun henkilöön kukin tili on linkitetty, sen voi lajitella ja sitä voi käyttää puhelimella.

## Muut parannukset

- **Selkeämmät raporttiasetukset.** Jokainen asetus näyttää nyt oman nimensä. Aiemmin esimerkiksi tilastokaavio näytti saman ohjetekstin usean asetuksen vieressä.
- **Kohteiden nimet pysyvät luettavina luetteloissa**, kuten koontinäytössä, kun kohteella on paljon tunnisteita.
- **Sukulaisuussuhteet korjattu.** Suoria esivanhempia isoisovanhemmista ylöspäin ei enää merkitä myös uusperheen sukulaisiksi.
- **Aikajanan epävarmat päivämäärät** käsitellään nyt oikein, kun rajoitat aikajanan tiettyyn ajanjaksoon.
- **Erittäin suuria puita**, joissa on yli noin 330 000 kohdetta, voidaan jälleen tuoda ilman hakuindeksin aiheuttamaa virhettä.

## Huomautuksia ylläpitäjille

**Suosittelemme kaikkien palvelinten päivittämistä, koska Gramps Web API 3.27.2 sisältää korjaukset kahteen tietoturvaongelmaan:**

- Muokkaajat saattoivat raporttien avulla lukea kuvatiedostoja [mediakansion ulkopuolelta](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-4vx2-pvp9-2784). S3:ssa tai muussa objektitallennustilassa olevat mediatiedostot eivät olleet vaarassa paljastua. Kuvia [raporteissa](../../../../../user-guide/reports/#running-a-report) ei ole koskaan virallisesti tuettu, ja kuva-asetukset on poistettu.
- Ladatut HTML-tiedostot saattoivat [suorittaa komentosarjoja selaimessa](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-7v6r-9v3h-2jcc) käyttäjällä, joka avasi ne. HTML-tiedostot ja SVG-kuvat ladataan nyt avautumisen sijaan.

Tavallisessa Docker-asennuksessa ylimääräisiä päivitystoimia ei tarvita. Jos ajat sovellusta ja API:a erikseen, päivitä molemmat.

## Kiitokset

Suuri kiitos kaikille, jotka osallistuivat koodin tekemiseen tähän julkaisuun:
[@jat255](https://github.com/jat255) (ensimmäinen osallistuminen),
[@michaelarnauts](https://github.com/michaelarnauts) (ensimmäinen osallistuminen),
[@sharst](https://github.com/sharst) ja
[@Spenhouet](https://github.com/Spenhouet) (ensimmäinen osallistuminen),
sekä kaikille [Weblaten](https://hosted.weblate.org/projects/gramps-project/) kääntäjille, jotka pitävät Gramps Webin saatavilla niin monilla kielillä.

## Kaikki muutokset

Täydellinen luettelo muutoksista ja linkit kaikkiin pull requesteihin löytyvät [GitHubin julkaisutiedoista](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.1).
