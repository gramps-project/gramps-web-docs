---
title: 'Gramps Web 26.12.2: lisäosat kaikille ja katsaus vuoteen 2026'
date: 2026-12-31
author: David Straub
description: Gramps Web 26.12.2 ottaa lisäosat oletusarvoisesti käyttöön ja lisää valittavat päivämäärämuodot. Lisäksi katsomme taaksepäin vuoteen 2026 ja eteenpäin Grampsin versioon 6.1.
---

Vuoden viimeinen julkaisu (lupaan!) ottaa **lisäosat** käyttöön kaikille ja antaa sinun valita, **miten päivämäärät näytetään**.
Nyt on myös hyvä hetki katsoa taaksepäin vuoteen 2026.

## Katsaus vuoteen 2026

Gramps Web -yhteisö kasvoi paljon vuonna 2026.
**Koodia osallistui kirjoittamaan 58 henkilöä**, kolme kertaa enemmän kuin edellisenä vuonna, ja **noin 70 henkilöä työskenteli käännösten parissa** yli 35 kielellä ja alueellisella muunnelmalla.
**Sovellukseen ja sen palvelimeen yhdistettiin yli 900 pull requestia**, kun vuonna 2025 niitä oli hieman alle 200.

Kasvulle on kaksi pääsyytä.
Yksi on se, että yhä useammat ihmiset käyttävät Gramps Webiä ja jotkut heistä alkavat parantaa sitä.
Toinen on **tekoäly**.
Koodiavustajat ovat muuttaneet monien tapaa työskennellä Gramps Webin parissa ja tehneet aloittamisesta paljon helpompaa myös niille, jotka eivät olleet aiemmin työskennelleet koodin kanssa.

Tänä vuonna yhdessä rakentamamme näkyy kaikkialla sovelluksessa.
Voit nyt [peruuttaa muutoksia](../../../../../user-guide/revisions/#undoing-a-revision) puussasi, [sukupuu-kaavioita](../../../../../user-guide/tree/) ja [karttaa](../../../../../user-guide/map/) on parannettu monin tavoin, [Gramps Web Syncillä](../../../../../administration/sync/) on uusi käyttöliittymä, ja käyttämätön palvelin tarvitsee noin kolmanneksen aiemmasta muistimäärästä.
Sovelluksen [tekoälyavustaja](../../../../../user-guide/chat/) on myös oppinut paljon: se voi nyt ehdottaa muutoksia puuhusi, lukea skannauksia ja kuvakaappauksia sekä selittää, miten Gramps Webiä käytetään.

Tänään, uudenvuodenaattona, Gramps Web saavutti **2 000 tähteä GitHubissa**.
Tämä on virstanpylväs meille kaikille: niille, jotka kirjoittavat koodia, kääntävät, ilmoittavat virheistä, vastaavat kysymyksiin keskustelufoorumilla tai kertovat muille Gramps Webistä.
Voimme olla ylpeitä siitä, mitä olemme yhdessä saavuttaneet!

## Lisäosat

Lisäosat **lisäävät ominaisuuksia Gramps Webiin** muuttamatta itse Gramps Webiä.
Ne esiteltiin kehittäjien esikatseluna versiossa 26.12.0.
Tästä julkaisusta alkaen **sukupuiden omistajat voivat asentaa niitä** ilman, että palvelimen ylläpitäjän tarvitsee ottaa niitä ensin käyttöön.
Jos et asenna yhtään lisäosaa, mikään ei muutu.

### Miksi lisäosia?

Kasvava yhteisö tuo mukanaan enemmän ideoita kuin yksi sovellus voi sisältää.
Monet niistä ovat joillekin käyttäjille hyödyllisiä, mutta jokainen Gramps Webin itsensä sisältämä ominaisuus on myös ylläpidettävä, käännettävä ja ymmärrettävä kaikkien muiden toimesta.

Lisäosat antavat näille ideoille tilaa.
Niiden kehittäjät päättävät, mitä lisäosa tekee ja milloin uusi versio julkaistaan, sekä huolehtivat siitä itse.
Sinä saat valita: lisäosa, joka tarjoaa toisenlaisen kaavion tai erilaisen tavan syöttää tietoja, on saatavilla vain niille, jotka sitä haluavat.

### Lisäosien käyttäminen

Lisäosat voivat lisätä uusia **sivuja**, **koontinäytön kortteja**, **sukupuu-kaavioita** tai **osioita** henkilöiden, paikkojen ja muiden kohteiden sivuille.
[Lisäosaluettelossa](../../../../../plugins/) näkyy, mitä on jo saatavilla, ja odotamme sen kasvavan tulevien kuukausien aikana.

Sukupuiden omistajat voivat asentaa lisäosia kohdassa **Asetukset > Lisäosat**, minkä jälkeen jokainen käyttäjä päättää, lataako ne.
Lisäosa voi lukea ja muuttaa kaikkea, mitä sinäkin voit, joten [lue tämä ennen lisäosan asentamista](../../../../../administration/plugins/#before-you-install-a-plugin).

### Kehittäjille

Kaaviot ja kohdesivujen osiot ovat uusia tässä julkaisussa.
Lisäosat voivat nyt myös tallentaa asetuksia, näyttää puusta peräisin olevia kuvia ja antaa käyttäjien valita henkilön tai muun kohteen samassa valintaikkunassa kuin muu sovellus.
Jos haluat kirjoittaa oman lisäosan, aloita [kehittäjän oppaasta](../../../../../development/plugins/).
Lisäosien rajapinta voi edelleen muuttua, joten sinun on ehkä mukautettava lisäosasi Gramps Webin uuteen versioon.

### Mitä seuraavaksi?

Laajennamme lisäosien mahdollisuuksia niiden kehittäjien tarpeiden perusteella.
Tarkistamme myös säännöllisesti, pitäisikö lisäosan tulla osaksi itse Gramps Webiä.
Ennen kaikkea odotamme innolla ideoitasi!
Jos sinulla on idea tai työskentelet lisäosan parissa, jaa se [foorumilla](https://gramps.discourse.group/c/gramps-web/28).

## Uudet ominaisuudet ja parannukset

### Suuremmat merkit paikoille, joissa on enemmän tapahtumia

![Yhdysvaltojen itä- ja keskiosien kartta, jossa on pieniä ja suuria merkkejä; suurin niistä on Chicagon lounaispuolella](/blog/gramps-web-26-12-2/map-markers.png)

Kartalla [merkin](../../../../../user-guide/map/#place-markers) koko näyttää nyt, kuinka monta tapahtumaa kyseisessä paikassa tapahtui, joten perheellesi tärkeimmät paikat erottuvat.
Kuten lämpökartassa, vain suodattimia ja aikajanaa vastaavat tapahtumat lasketaan.
Tämän toteutti [@ehochwald](https://github.com/ehochwald).

### Muut muutokset

- **Päivämäärämuoto.** Voit nyt valita, [miten päivämäärät näytetään](../../../../../user-guide/settings/#date-format), esimerkiksi kuukauden nimen kanssa tai maassasi yleisessä järjestyksessä. Toteuttanut [@Nazivon](https://github.com/Nazivon).
- **Sivulle johtavat linkit toimivat, kun et ole kirjautunut sisään.** Jos sukulainen lähettää sinulle linkin henkilöön tai valokuvaan, pääset nyt kirjautumisen jälkeen kyseiselle sivulle etkä etusivulle. Toteuttanut [@kjiwa](https://github.com/kjiwa).
- **Lähdeviitteet ja muistiinpanot liitoksille.** Henkilöiden välisillä liitoksilla voi nyt olla omat lähdeviitteensä ja muistiinpanonsa, ja lähteen ja arkiston välisellä linkillä omat muistiinpanonsa. **Lähdeviitteet**- ja **Muistiinpanot**-välilehdillä näytetään nyt myös nimille, määritteille ja muille tietueen osille liitetyt lähdeviitteet ja muistiinpanot. Jos poistat tällaisen osan, sinulle näytetään, mitä sen mukana poistetaan. Toteuttanut [@petermgrund](https://github.com/petermgrund).
- **Sukulaisten kutsuminen.** Kun [luot tilin](../../../../../administration/users/#invite-users) jollekin, voit valita suoraan, kuka hän on puussa. Kyseinen henkilö on sitten hänen kotihenkilönsä heti ensimmäisestä kirjautumisesta lähtien.
- **Paikkojen täydet nimet luetteloissa.** Henkilöiden, perheiden ja tapahtumien luetteloissa näytetään paikan täydellinen nimi, jotta voit erottaa samannimiset paikat toisistaan. Toteuttanut [@Goldloli](https://github.com/Goldloli).
- **Nopeammat hakutulokset**, erityisesti henkilöille, joilla on paljon tapahtumia ja sukulaisia.
- **Vanhemman tai lapsen poistaminen** henkilön sivulla päivittää nyt myös perheen. Aiemmin perhe säilytti oman puolensa linkistä. Toteuttanut [@akysil](https://github.com/akysil).

## Tulevaisuudessa: Gramps 6.1

[Gramps 6.1:n](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1) ensimmäinen julkaisuehdokas on saatavilla, ja yksi Gramps Webin seuraavista versioista perustuu siihen.
Päivitys tähän versioon **edellyttää tietokannan siirtoa**. Kerromme yksityiskohdista etukäteen.

## Ylläpitäjien huomioitavaa

**Suosittelemme päivittämistä**, sillä palvelinkomponentti Gramps Web API sisältää tietoturvakorjauksen versiosta 3.27.3 alkaen.
Tavallisessa Docker-asennuksessa ylimääräisiä päivitysvaiheita ei tarvita.
Jos ajat sovellusta ja APIa erikseen, päivitä molemmat.

**Lisäosat ovat nyt oletusarvoisesti käytössä**, mutta yhtäkään ei asenneta ennen kuin sukupuun omistaja asentaa sen.
Poista ne käytöstä koko palvelimelta asettamalla [`pluginsEnabled`](../../../../../install_setup/frontend-config/#plugins) arvoon `false`.
Jos verkkopalvelimesi lähettää Content Security Policyn, sen on sallittava lisäosat kyseisessä kohdassa kuvatulla tavalla.

## Kiitokset

Suuri kiitos kaikille, jotka osallistuivat koodilla tähän julkaisuun:
[@akysil](https://github.com/akysil) (ensimmäinen osallistuminen),
[@andrew-blake](https://github.com/andrew-blake) (ensimmäinen osallistuminen),
[@ehochwald](https://github.com/ehochwald) (ensimmäinen osallistuminen),
[@Goldloli](https://github.com/Goldloli) (ensimmäinen osallistuminen),
[@graydeon](https://github.com/graydeon),
[@Kelpy2004](https://github.com/Kelpy2004) (ensimmäinen osallistuminen),
[@kjiwa](https://github.com/kjiwa),
[@MichaelErmer](https://github.com/MichaelErmer) (ensimmäinen osallistuminen),
[@Nazivon](https://github.com/Nazivon) ja
[@petermgrund](https://github.com/petermgrund),
sekä kaikille [Weblaten](https://hosted.weblate.org/projects/gramps-project/) kääntäjille.

Hyvää uutta vuotta!

## Kaikki muutokset

Täydellinen luettelo muutoksista ja linkit kaikkiin pull requesteihin ovat [GitHubin julkaisutiedoissa](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2).
