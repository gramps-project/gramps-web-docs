---
title: 'Gramps Web 26.12.0: helpommat kutsut, selkeämpi muokkaushistoria'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 helpottaa sukulaisten kutsumista, tekee muiden osallistujien muokkausten tarkistamisesta helpompaa ja näyttää puussasi enemmän lähdeviitteitä ja muistiinpanoja.
---

Gramps Web 26.12.0 helpottaa sukulaisten kutsumista ja puun työstämistä yhdessä.
Voit lähettää uusille käyttäjille linkin salasanan määrittämiseen, tarkistaa yhden osallistujan muokkaukset etsimättä kaikkien muiden muokkauksia ja lukea lähdeviitteitä ja muistiinpanoja, jotka olivat aiemmin piilossa Gramps Webissä.
Tässä artikkelissa käsitellään Gramps Web 26.12.0:n ja Gramps Web API 3.27:n muutoksia.

## Sukulaisten kutsuminen

Kun sukulainen on valmis katsomaan puutasi, rekisteröitymisen ja hyväksynnän odottamisen vaatiminen voi riittää lannistamaan hänet.
Sähköpostikutsuja koskevassa pyynnössä kuvattiin toistuva edestakainen viestittely, jota vaadittiin vain jonkun kirjautumiseksi sisään.

Voit nyt luoda hänen tilinsä, valita hänen roolinsa ja lähettää [tervetuloviestin](../../../../../administration/users/#add-a-user-manually) samasta valintaikkunasta.
Hän seuraa linkkiä, valitsee salasanan ja voi kirjautua sisään silloin, kun se hänelle sopii, sillä käyttöoikeus on jo hyväksytty.
Sinun ei tarvitse lähettää väliaikaista salasanaa tai selittää, miten “Unohditko salasanan?” -toimintoa käytetään.

Puun omistajat voivat myös [linkittää tilin sukulaisen henkilötietueeseen](../../../../../administration/users/#edit-a-user).
Jos hän ei ole valinnut kotihenkilöä laitteellaan, Gramps Web käyttää tätä henkilöä, joten sukulaisuussuhteiden nimikkeet ja kaaviot perustuvat häneen heti alusta alkaen.
Myös tekoälyavustaja voi käyttää linkkiä: hän voi kysyä “Ketkä olivat isoisovanhempani?” selittämättä ensin, kuka hän on.
Jos linkitetyllä henkilöllä on valokuva, se näkyy myös yläpalkin tilipainikkeessa.

Jos sukulaiselle on päätynyt erilliset tilit salasana- ja kertakirjautumiskäyttöä varten, sivuston ylläpitäjä voi nyt [yhdistää tilit](../../../../../administration/users/#merge-two-users) säilyttäen molemmat kirjautumistavat ja niiden muokkaushistorian.

## Toisen osallistujan muokkausten tarkistaminen

![Anna Millerin syntymätapahtumaan tekemän muokkauksen muokkaussivu: lähdeviite lisättiin, päivämäärä muuttui muodosta 1852-01-23 muotoon 1853-01-23, kuvaus kirjoitettiin uudelleen ja paikka muuttui Eurekasta Great Fallsiksi](/blog/gramps-web-26-12-0/revision.png)

Eräs ominaisuuspyyntö tuli henkilöltä, joka auttoi vähemmän kokenutta perheenjäsentä muokkaamaan puuta.
Kun virhe tapahtui, muutosten selvittäminen tarkoitti muokkausten avaamista yksi kerrallaan, luetteloon palaamista jokaisen jälkeen ja raakamuotoisen JSONin tulkitsemista.

Olemassa oleva [muokkaushistoria](../../../../../user-guide/revisions/) sisältää tätä varten useita parannuksia:

- **Suodata käyttäjän mukaan** nähdäksesi vain kyseisen henkilön muokkaukset.
- **Aloita päivämäärästä** päästäksesi vanhempiin muutoksiin selaamatta kaikkia viimeaikaisia muutoksia sivu kerrallaan.
- **Edellinen- ja Seuraava-painikkeilla** voit siirtyä muokkauksesta toiseen palaamatta luetteloon.
- **Helppolukuinen kenttänäyttö** näyttää muutokset nimikkeineen, muotoiltuine päivämäärineen ja linkkeineen viitattuihin tietueisiin. Raakamuotoinen JSON on edelleen käytettävissä.

Näiden avulla voit käydä muokkausistunnon helpommin läpi ja päättää, mitkä muutokset on korjattava tai kumottava.

## Nimien, osoitteiden ja muiden tietojen lähdeviitteet ja muistiinpanot

Grampsissa voit liittää lähdeviitteen tai muistiinpanon yksittäiseen nimeen, osoitteeseen tai määritteeseen sekä henkilöön kokonaisuutena.
Suuri osa näistä tiedoista oli aiemmin näkymätöntä Gramps Webissä, vaikka ne olivat jo puussasi.

Voit nyt [tarkastella ja muokata niitä](../../../../../user-guide/data-model/#events) nimissä, määritteissä, osoitteissa, lapsilinkeissä ja medialinkeissä.
Voit esimerkiksi lukea nimen vaihtoehtoisen kirjoitusasun taustalla olevan lähdeviitteen tai tiettyyn henkilöön johtavaan valokuvalinkkiin liitetyn muistiinpanon.
Rivin tai gallerian ruudun lukumäärä avaa tiedot; muokkaustilassa voit lisätä tai muuttaa niitä.

## Sukulaisuussuhteet

Henkilösivuilla näytetään nyt avioliiton kautta muodostuvat sukulaisuussuhteet, kuten **käly** tai **appiukko**, verisukulaisuuksien lisäksi.
Jos henkilö on sekä avioliiton kautta sukua että etäinen verisukulainen, molemmat suhteet näytetään läheisempi ensin.

Verisukulaisuuksien laskenta on myös paljon nopeampaa ja ulottuu kauemmas menneisyyteen, joten se voi löytää etäisiä sukulaisuussuhteita, jotka aiemmin jäivät löytymättä.
Tästä on erityisesti hyötyä puissa, joissa esi-isät esiintyvät monilla jälkeläislinjoilla: tällaisissa puissa laskenta saattoi olla hyvin hidasta jopa läheisten sukulaisten kohdalla.
[Yhteensopivan DNA-osuman](../../../../../user-guide/dna-matches/) yhteyskaaviossa on samanlainen parannus, joka korjaa tilanteet, joissa kaavion aikakatkaisu saattoi tapahtua jopa sisarusten tai pikkuserkkujen kohdalla.

## Tekoälyavustajan apu

Jos et tiedä, miten jokin asia tehdään Gramps Webissä, voit nyt kysyä suoraan [tekoälyavustajalta](../../../../../user-guide/chat/#questions-about-gramps-web).
Kysymyksissä, kuten “Miten yhdistän kaksi henkilöä?” tai “Miten voin tehdä henkilöstä yksityisen?”, se etsii dokumentaatiosta vastauksen ja linkittää käyttämiinsä ohjeisiin.
Se ottaa huomioon myös asentamasi version ja käyttäjäroolisi, mukaan lukien sen, täytyykö palvelimen ylläpitäjän ottaa jokin ominaisuus käyttöön.

## Muokkaaminen ja tutkiminen

- **Lataa mediaa tietuetta luodessasi.** Jos tarvitsemasi asiakirja tai valokuva ei vielä ole puussa, voit [ladata sen suoraan](../../../../../user-guide/media/) uudelta henkilö-, perhe-, tapahtuma-, paikka-, lähde-, lähdeviite- tai tehtäväsivulta. Sinun ei enää tarvitse poistua sivulta ladataksesi sen ensin.
- **Muokkaa muistiinpanoa poistumatta tietueesta.** Muokkaustilassa kunkin Muistiinpanot-välilehden muistiinpanon kynä avaa sen tekstin muokkaamista varten. Jos muistiinpano on liitetty myös muihin tietueisiin, valintaikkuna kertoo, että muutokset näkyvät myös niissä.
- **Muokkaa blogikirjoituksia samalla lomakkeella, jolla ne kirjoitetaan.** Aiemmin kirjoituksen muokkaaminen tarkoitti sen taustalla olevan lähteen ja muistiinpanon käsittelyä. Nyt voit muokata sen tekstiä, kuvia ja tietoja [suoraan kirjoituksessa](../../../../../user-guide/blog/). Kirjoituksilla on myös oma päivämääränsä, joten vanhan tarinan korjaaminen ei siirrä sitä blogin alkuun.
- **Suodata kartta henkilön esi-isiin.** Koko puun tapahtumien näyttämisen sijaan [kartta](../../../../../user-guide/map/#following-a-person-across-the-map) voi näyttää yhden henkilön ja hänen esi-isänsä. Yhdistä tämä päivämäärä- ja tapahtumatyyppisuodattimiin keskittyäksesi tutkimiesi paikkoihin ja ajanjaksoon.
- **Käytä sisäkkäisiä luetteloita muistiinpanoissa.** Enter jatkaa luetteloa; Tab ja Shift+Tab sisentävät ja ulosjentävät sen kohteita.
- **Leveillä näytöillä hallintapaneeliin mahtuu enemmän sisältöä**, enintään kolme saraketta ja tasapainoisempi korttien asettelu.
- **Ensimmäinen tuki oikealta vasemmalle etenevälle asettelulle** parantaa heprean ja arabian käyttöliittymää, mukaan lukien välimerkkien sijoittelu.
- [Ulkoinen haku](../../../../../user-guide/external-search/) sisältää nyt Human Lineagen ja Genealogie Onlinen, paikkatyypit on käännetty paikkaluettelossa, eikä pitkä teksti enää tee luettelon riveistä tarpeettoman korkeita.

## Liitännäisjärjestelmän esikatselu kehittäjille

Tämä julkaisu sisältää kokeellisen esikatselun Gramps Webin liitännäisjärjestelmästä.
Liitännäiset voivat lisätä sivuja ja hallintapaneelin kortteja muuttamatta itse Gramps Webiä.
Liitännäistuki on oletusarvoisesti poistettu käytöstä, ja liitännäis-API on edelleen muotoutumassa.

Jos haluat rakentaa liitännäisen, aloita [SDK-dokumentaatiosta](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) ja [aloitusmallista](https://github.com/DavidMStraub/gramps-web-plugin-template).
[Tietojen syöttämiseen tarkoitettu liitännäinen](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), joka syöttää kokonaisen perheen yhdellä lomakkeella, tarjoaa täydellisen esimerkin.
Kutsumme kehittäjiä kokeilemaan omien liitännäistensä rakentamista ja jakamaan palautetta API:sta sen kehittyessä edelleen.

## Ylläpitäjiä koskevat huomautukset

**Tavallisessa Docker-asennuksessa ei tarvita ylimääräisiä päivitysvaiheita.**

Gramps Web 26.12.0:n julkaistavat näköistiedostot sisältävät Gramps Web API 3.27:n, jota nopeampi sukulaisuussuhteiden laskenta, tervetuloviestit ja tili–henkilö-linkit edellyttävät.
Jos suoritat sovellusta ja APIa erikseen, päivitä molemmat.
Käyttöliittymä edellyttää nyt vähintään Gramps Web API 3.24:ää.
Asennuksissa, joissa ei käytetä Dockerin automaattista siirtoa, on suoritettava myös `python3 -m gramps_webapi --config <config> user migrate`.

Tervetuloviestit edellyttävät, että [lähtevät sähköpostit on määritetty](../../../../../install_setup/configuration/).
Salasanalinkki on oletusarvoisesti voimassa seitsemän päivää; `WELCOME_LINK_EXPIRY_DAYS` muuttaa tätä ajanjaksoa.

Vastatakseen Gramps Webiä koskeviin kysymyksiin tekoälyavustaja lukee dokumentaatiota osoitteesta www.grampsweb.org.
Aseta `LLM_DOCS_URL` tyhjäksi merkkijonoksi, jos palvelimesi ei voi tai sen ei pidä hakea sitä.
Jos kysymys saavuttaa määritetyn [pyyntö- tai tunnusrajan](../../../../../install_setup/chat/#limits-per-question), avustaja yrittää nyt viimeisen kerran vastata jo löytämänsä tiedon perusteella sen sijaan, että se vain lopettaisi.

## Kiitokset

Suuri kiitos kaikille, jotka osallistuivat koodin tuottamiseen tätä julkaisua varten, mukaan lukien **viisi ensimmäistä kertaa osallistunutta**:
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

Täydellinen luettelo muutoksista ja linkit kaikkiin pull requesteihin löytyvät GitHubin julkaisutiedoista:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)


Translated document in Finnish:
