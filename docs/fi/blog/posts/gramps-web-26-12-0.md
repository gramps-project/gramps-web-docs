---
title: 'Gramps Web 26.12.0: helpommat kutsut, selkeämpi muokkaushistoria'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 helpottaa sukulaisten kutsumista, tekee muiden osallistujien muokkausten tarkistamisesta helpompaa ja näyttää puussasi enemmän lähdeviitteitä ja muistiinpanoja.
---

Gramps Web 26.12.0 helpottaa sukulaisten kutsumista ja puun yhteistä työstämistä.
Voit lähettää uusille käyttäjille linkin salasanan määrittämistä varten, tarkistaa yhden osallistujan muokkaukset etsimättä kaikkien muiden muokkauksia ja lukea lähdeviitteitä ja muistiinpanoja, jotka olivat aiemmin piilossa Gramps Webissä.
Tässä kirjoituksessa käsitellään Gramps Web 26.12.0:n ja Gramps Web API 3.27:n muutoksia.

## Sukulaisten kutsuminen

Kun sukulainen on valmis tutustumaan puuhusi, rekisteröitymisen ja hyväksynnän odottamisen vaiva voi riittää lannistamaan hänet.
Sähköpostikutsuja koskevassa pyynnössä kuvattiin, kuinka paljon toistuvaa edestakaista viestittelyä tarvittiin vain jonkun kirjautumiseksi sisään.

Voit nyt luoda hänen tilinsä, valita hänen roolinsa ja lähettää [tervetuliaisähköpostin](../../../../../administration/users/#invite-users) samasta valintaikkunasta.
Hän seuraa linkkiä, valitsee salasanan ja voi kirjautua sisään silloin kun hänelle sopii, sillä käyttöoikeus on jo hyväksytty.
Sinun ei tarvitse lähettää väliaikaista salasanaa tai selittää, miten “Unohditko salasanan?” -toimintoa käytetään.

Puun omistajat voivat myös [linkittää tilin sukulaisen henkilötietueeseen](../../../../../administration/users/#edit-a-user).
Jos hän ei ole valinnut kotihenkilöä laitteellaan, Gramps Web käyttää tätä henkilöä, joten sukulaisuussuhteiden nimikkeet ja kaaviot suhteutetaan häneen heti alusta alkaen.
Tekoälyavustaja voi myös käyttää linkitystä: hän voi kysyä “Keitä olivat isovanhempieni vanhemmat?” selittämättä ensin, kuka hän on.
Jos linkitetyllä henkilöllä on valokuva, se näkyy myös yläpalkin tilipainikkeessa.

Jos sukulaiselle on päätynyt erilliset tilit salasana- ja kertakirjautumiskäyttöä varten, sivuston ylläpitäjä voi nyt [yhdistää tilit](../../../../../administration/users/#merge-two-users) säilyttäen molemmat kirjautumistavat ja muokkaushistorian.

## Toisen osallistujan muokkausten tarkistaminen

![Anna Millerin syntymätapahtumaan tekemän muokkauksen versiosivu: lähdeviite lisättiin, päivämäärä muuttui muodosta 1852-01-23 muotoon 1853-01-23, kuvaus kirjoitettiin uudelleen ja paikka muuttui Eurekasta Great Fallsiksi](/blog/gramps-web-26-12-0/revision.png)

Eräs ominaisuuspyyntö tuli henkilöltä, joka auttoi vähemmän kokenutta perheenjäsentä muokkaamaan puutaan.
Kun virhe tapahtui, muutosten selvittäminen tarkoitti versioiden avaamista yksi kerrallaan, palaamista luetteloon jokaisen jälkeen ja raakamuotoisen JSONin tulkitsemista.

Nykyiseen [versiohistoriaan](../../../../../user-guide/revisions/) on tehty useita parannuksia tätä varten:

- **Suodata käyttäjän mukaan** nähdäksesi vain kyseisen henkilön muokkaukset.
- **Aloita päivämäärästä** päästäksesi vanhempiin muutoksiin selaamatta kaikkia viimeaikaisia muutoksia sivu kerrallaan.
- **Edellinen- ja Seuraava-painikkeilla** voit siirtyä versioiden välillä palaamatta luetteloon.
- **Helppolukuinen kenttänäyttö** näyttää muutokset nimikkeineen, muotoiltuine päivämäärineen ja linkkeineen viitattuihin tietueisiin. Raakamuotoinen JSON on edelleen saatavilla.

Näiden ansiosta voit helpommin jäljittää muokkausistunnon ja päättää, mitkä muutokset on korjattava tai kumottava.

## Nimien, osoitteiden ja muiden tietojen lähdeviitteet ja muistiinpanot

Grampsissa voit liittää lähdeviitteen tai muistiinpanon yksittäiseen nimeen, osoitteeseen tai määritteeseen sekä henkilöön kokonaisuutena.
Suuri osa näistä tiedoista oli aiemmin näkymättömissä Gramps Webissä, vaikka ne olivat jo puussasi.

Voit nyt [tarkastella ja muokata niitä](../../../../../user-guide/data-model/#events) nimissä, määritteissä, osoitteissa, lapsilinkeissä ja medialinkeissä.
Voit esimerkiksi lukea nimen vaihtoehtoisen kirjoitusasun taustalla olevan lähdeviitteen tai tiettyyn henkilöön liitetyn valokuvan linkin muistiinpanon.
Rivin tai gallerian ruudun lukumäärä avaa tiedot; muokkaustilassa voit lisätä tai muuttaa niitä.

## Sukulaisuussuhteet

Henkilösivut näyttävät nyt avioliiton kautta muodostuvat sukulaisuussuhteet, kuten **lanko** tai **appiukko**, verisukulaisuuksien lisäksi.
Jos joku on sekä avioliiton kautta sukua että kaukainen verisukulainen, molemmat suhteet näytetään läheisempi ensin.

Verisukulaisuuksien laskeminen on myös paljon nopeampaa, ja haku ulottuu kauemmas taaksepäin, joten se löytää kaukaisia sukulaisuussuhteita, jotka jäivät aiemmin löytämättä.
Tämä auttaa erityisesti puissa, joissa esi-isät esiintyvät monilla jälkeläisyyden linjoilla: tällaisissa puissa laskenta saattoi olla hyvin hidasta jopa läheisten sukulaisten kohdalla.
[DNA-osuman](../../../../../user-guide/dna-matches/) yhteyskaaviossa on vastaava parannus, joka korjaa tilanteet, joissa kaavion aikakatkaisu saattoi tapahtua jopa sisarusten tai serkusten kohdalla.

## Tekoälyavustajan apu

Jos et tiedä, miten jokin tehdään Gramps Webissä, voit nyt kysyä suoraan [tekoälyavustajalta](../../../../../user-guide/chat/#questions-about-gramps-web).
Kysymyksissä, kuten “Miten yhdistän kaksi henkilöä?” tai “Miten voin tehdä henkilöstä yksityisen?”, se etsii dokumentaatiosta vastauksen ja linkittää käyttämiinsä ohjeisiin.
Se ottaa huomioon myös asennetun versiosi ja käyttäjäroolisi, mukaan lukien sen, tarvitseeko palvelimen ylläpitäjän ottaa jokin ominaisuus käyttöön.

## Muokkaaminen ja tutkiminen

- **Lataa mediaa tietuetta luodessasi.** Jos tarvitsemasi asiakirja tai valokuva ei vielä ole puussa, voit [ladata sen suoraan](../../../../../user-guide/media/) uuden henkilön, perheen, tapahtuman, paikan, lähteen, lähdeviitteen tai tehtävän sivulta. Sinun ei enää tarvitse poistua sivulta ladataksesi sen ensin.
- **Muokkaa muistiinpanoa poistumatta tietueesta.** Muokkaustilassa jokaisen Muistiinpanot-välilehden muistiinpanon kynä avaa sen tekstin muokkausta varten. Jos muistiinpano on liitetty myös muihin tietueisiin, valintaikkuna kertoo, että muutokset näkyvät myös niissä.
- **Muokkaa blogikirjoituksia samalla lomakkeella, jolla kirjoitat ne.** Aiemmin kirjoituksen muokkaaminen tarkoitti sen taustalla olevan lähteen ja muistiinpanon käsittelyä. Nyt voit muokata sen tekstiä, kuvia ja tietoja [itse kirjoituksessa](../../../../../user-guide/blog/). Kirjoituksilla on myös oma päivämääränsä, joten vanhan tarinan korjaaminen ei siirrä sitä blogin alkuun.
- **Suodata kartta henkilön esivanhempiin.** Koko puun tapahtumien näyttämisen sijaan [kartta](../../../../../user-guide/map/#following-a-person-across-the-map) voi näyttää yhden henkilön ja hänen esivanhempansa. Yhdistä tämä päivämäärä- ja tapahtumatyypin suodattimiin keskittyäksesi tutkimiesi paikkojen ja ajanjakson tarkasteluun.
- **Käytä sisäkkäisiä luetteloita muistiinpanoissa.** Enter jatkaa luetteloa; sarkain ja Shift+sarkain sisentävät ja vähentävät kohteiden sisennystä.
- **Leveillä näytöillä hallintapaneeliin mahtuu enemmän sisältöä**, enintään kolme saraketta ja tasapainoisempi korttien asettelu.
- **Ensimmäinen tuki oikealta vasemmalle etenevälle asettelulle** parantaa heprean ja arabian käyttöliittymää, mukaan lukien välimerkkien sijoittelu.
- [Ulkoinen haku](../../../../../user-guide/external-search/) sisältää nyt Human Lineagen ja Genealogie Onlinen, paikkatyypit on käännetty paikkaluettelossa, eikä pitkä teksti enää tee luetteloriveistä tarpeettoman korkeita.

## Liitännäisjärjestelmän esikatselu kehittäjille

Tämä julkaisu sisältää kokeellisen esikatselun Gramps Webin liitännäisjärjestelmästä.
Liitännäiset voivat lisätä sivuja ja hallintapaneelin kortteja muuttamatta itse Gramps Webiä.
Liitännäistuki on oletusarvoisesti poistettu käytöstä, ja liitännäis-API on vielä muotoutumassa.

Jos haluat rakentaa liitännäisen, aloita [SDK-dokumentaatiosta](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) ja [aloitusmallista](https://github.com/DavidMStraub/gramps-web-plugin-template).
[Tietojen syöttämiseen tarkoitettu liitännäinen](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), joka syöttää kokonaisen perheen yhdellä lomakkeella, tarjoaa täydellisen esimerkin.
Kutsumme kehittäjiä kokeilemaan omien liitännäisten rakentamista ja antamaan palautetta API:sta sen vielä kehittyessä.

## Huomautuksia ylläpitäjille

**Tavallisessa Docker-asennuksessa ei tarvita ylimääräisiä päivitysvaiheita.**

Gramps Web 26.12.0:n julkaistavat näköistiedostot sisältävät Gramps Web API 3.27:n, jota nopeampi sukulaisuuksien laskenta, tervetuliaisviestit ja tilien ja henkilöiden väliset linkit edellyttävät.
Jos käytät sovellusta ja APIa erikseen, päivitä molemmat.
Käyttöliittymä vaatii nyt vähintään Gramps Web API 3.24:n.
Asennuksissa, joissa ei käytetä Dockerin automaattista siirtoa, on myös suoritettava `python3 -m gramps_webapi --config <config> user migrate`.

Tervetuliaisviestit edellyttävät, että [lähtevän sähköpostin asetukset on määritetty](../../../../../install_setup/configuration/).
Salasanalinkki on oletusarvoisesti voimassa seitsemän päivää; `WELCOME_LINK_EXPIRY_DAYS` muuttaa tätä ajanjaksoa.

Vastatakseen Gramps Webiä koskeviin kysymyksiin tekoälyavustaja lukee dokumentaatiota osoitteesta www.grampsweb.org.
Aseta `LLM_DOCS_URL` tyhjäksi merkkijonoksi, jos palvelimesi ei voi tai sen ei pidä hakea sitä.
Jos kysymys saavuttaa määritetyn [pyyntö- tai tunnusrajoituksen](../../../../../install_setup/chat/#limits-per-question), avustaja yrittää nyt vielä kerran vastata jo löytämänsä tiedon perusteella sen sijaan, että se yksinkertaisesti lopettaisi.

## Kiitokset

Suuri kiitos kaikille, jotka osallistuivat koodin tekemiseen tätä julkaisua varten, mukaan lukien **viisi ensimmäistä kertaa osallistunutta**:
[@arjanz](https://github.com/arjanz) (ensimmäinen osallistuminen),
[@Dheirav](https://github.com/Dheirav) (ensimmäinen osallistuminen),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (ensimmäinen osallistuminen),
[@nataliapc](https://github.com/nataliapc) (ensimmäinen osallistuminen),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) ja
[@x4sq](https://github.com/x4sq) (ensimmäinen osallistuminen),
sekä kaikille [Weblaten](https://hosted.weblate.org/projects/gramps-project/) kääntäjille, jotka pitävät Gramps Webin saatavilla niin monilla kielillä.

## Kaikki muutokset

Täydellinen luettelo muutoksista sekä linkit jokaiseen pull requestiin on GitHubin julkaisutiedoissa:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)
