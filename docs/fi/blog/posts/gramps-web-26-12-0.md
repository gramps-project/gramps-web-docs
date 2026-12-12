---
title: 'Gramps Web 26.12.0: helpommat kutsut, selkeämpi muokkaushistoria'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 helpottaa sukulaisten kutsumista, tekee muiden käyttäjien muokkausten tarkistamisesta helpompaa ja näyttää puussasi enemmän lähdeviitteitä ja muistiinpanoja.
---

Gramps Web 26.12.0 helpottaa sukulaisten kutsumista ja puun yhteistä muokkaamista.
Voit lähettää uusille käyttäjille linkin salasanan määrittämistä varten, tarkistaa yhden osallistujan muokkaukset ilman kaikkien muiden muokkausten läpikäymistä sekä lukea lähdeviitteitä ja muistiinpanoja, jotka olivat aiemmin piilossa Gramps Webissä.
Tässä kirjoituksessa käsitellään Gramps Web 26.12.0:n ja Gramps Web API 3.27:n muutoksia.

## Sukulaisten kutsuminen

Kun sukulainen on valmis katsomaan puutasi, rekisteröitymisen ja hyväksynnän odottamisen vaatiminen voi riittää karkottamaan hänet.
[Sähköpostikutsuja koskevassa pyynnössä](https://github.com/gramps-project/gramps-web/issues/842) kuvattiin edestakaista viestittelyä, jota tarvittiin aiemmin vain jonkun kirjautumista varten.

Voit nyt luoda hänen tilinsä, valita hänen roolinsa ja lähettää [tervetuloviestin](../../../../../administration/users/#add-a-user-manually) samasta valintaikkunasta.
Hän seuraa linkkiä, valitsee salasanan ja voi kirjautua sisään itselleen sopivana ajankohtana, sillä käyttöoikeus on jo hyväksytty.
Sinun ei tarvitse lähettää väliaikaista salasanaa tai selittää, miten “Unohditko salasanan?” -toimintoa käytetään.

Puun omistajat voivat myös [linkittää tilin sukulaisen henkilötietueeseen](../../../../../administration/users/#edit-a-user).
Jos hän ei ole valinnut laitteellaan kotihenkilöä, Gramps Web käyttää tätä henkilöä, joten sukulaisuussuhteiden nimitykset ja kaaviot perustuvat häneen heti alusta alkaen.
Myös tekoälyavustaja voi käyttää linkkiä: hän voi kysyä ”Keitä olivat isovanhempieni vanhemmat?” selittämättä ensin, kuka hän on.
Jos linkitetyllä henkilöllä on valokuva, se näkyy myös yläpalkin tilipainikkeessa.

Jos sukulaiselle on muodostunut erilliset tilit salasana- ja kertakirjautumiskäyttöä varten, sivuston ylläpitäjä voi nyt [yhdistää tilit](../../../../../administration/users/#merge-two-users) niin, että molemmat kirjautumistavat ja niiden muokkaushistoria säilyvät.

## Toisen osallistujan muokkausten tarkistaminen

![Anna Millerin syntymätapahtumaan tekemän muokkauksen tarkistussivu: lähdeviite lisättiin, päivämäärä muuttui muodosta 1852-01-23 muotoon 1853-01-23, kuvaus kirjoitettiin uudelleen ja paikka muuttui Eurekasta Great Fallsiksi](/blog/gramps-web-26-12-0/revision.png)

Eräs [ominaisuuspyyntö](https://github.com/gramps-project/gramps-web/issues/1717) tuli henkilöltä, joka auttoi vähemmän kokenutta perheenjäsentä tämän puun muokkaamisessa.
Kun tapahtui virhe, muuttuneiden tietojen selvittäminen tarkoitti tarkistusten avaamista yksi kerrallaan, palaamista luetteloon jokaisen jälkeen ja raakamuotoisen JSONin tulkitsemista.

Nykyiseen [tarkistushistoriaan](../../../../../user-guide/revisions/) on tehty tätä varten useita parannuksia:

- **Suodata käyttäjän mukaan** nähdäksesi vain kyseisen henkilön muokkaukset.
- **Aloita päivämäärästä** päästäksesi vanhempiin muutoksiin selaamatta kaikkia uudempia muutoksia sivu kerrallaan.
- **Edellinen- ja Seuraava-painikkeilla** voit siirtyä tarkistuksesta toiseen palaamatta luetteloon.
- **Helppolukuinen kenttänäyttö** näyttää muutokset nimikkeineen, muotoiltuine päivämäärineen ja linkkeineen viitattuihin tietueisiin. Raakamuotoinen JSON on edelleen saatavilla.

Näiden ansiosta voit jäljittää muokkausistunnon helpommin ja päättää, mitkä muutokset on korjattava tai kumottava.

## Nimien, osoitteiden ja muiden tietojen lähdeviitteet ja muistiinpanot

Grampsissa voit liittää lähdeviitteen tai muistiinpanon yksittäiseen nimeen, osoitteeseen tai määritteeseen sekä henkilöön kokonaisuutena.
Suuri osa näistä tiedoista oli aiemmin näkymättömissä Gramps Webissä, vaikka ne olivat jo puussasi.

Voit nyt [tarkastella ja muokata niitä](../../../../../user-guide/data-model/#events) nimissä, määritteissä, osoitteissa, lapsilinkeissä ja medialinkeissä.
Voit esimerkiksi lukea nimen vaihtoehtoisen kirjoitusasun taustalla olevan lähdeviitteen tai henkilön valokuvaan liitetyn muistiinpanon.
Rivin tai gallerian ruudun laskuri avaa tiedot; muokkaustilassa voit lisätä tai muuttaa niitä.

## Sukulaisuussuhteet

Henkilösivuilla näytetään nyt avioliiton kautta muodostuvat sukulaisuussuhteet, kuten **käly** tai **appiukko**, verisukulaisuussuhteiden lisäksi.
Jos henkilö on sekä avioliiton kautta sukua että kaukainen verisukulainen, molemmat suhteet näytetään siten, että läheisempi on ensin.

Verisukulaisuuksien laskeminen on myös paljon nopeampaa, ja haku ulottuu kauemmas menneisyyteen, joten se löytää aiemmin huomaamatta jääneitä kaukaisia sukulaisuussuhteita.
Tästä on erityisesti hyötyä puissa, joissa esi-isät ja -äidit esiintyvät monilla alenevan polven linjoilla: tällaisissa puissa laskeminen saattoi olla hyvin hidasta jopa läheisten sukulaisten kohdalla.
[DNA-osuman](../../../../../user-guide/dna-matches/) yhteyskaaviossa on vastaava parannus, joka korjaa tilanteet, joissa kaavion aikakatkaisu saattoi tapahtua jopa sisarusten tai serkusten kohdalla.

## Tekoälyavustajan apu

Jos et tiedä, miten jokin toiminto tehdään Gramps Webissä, voit nyt kysyä siitä suoraan [tekoälyavustajalta](../../../../../user-guide/chat/#questions-about-gramps-web).
Kysymysten, kuten ”Miten yhdistän kaksi henkilöä?” tai ”Miten voin tehdä henkilöstä yksityisen?”, kohdalla se etsii dokumentaatiosta vastauksen ja linkittää käyttämiinsä ohjeisiin.
Se ottaa huomioon myös asentamasi version ja käyttäjäroolisi, mukaan lukien sen, edellyttääkö jokin ominaisuus palvelimen ylläpitäjän käyttöönottoa.

## Muokkaaminen ja tutkiminen

- **Lataa mediaa tietuetta luodessasi.** Jos tarvitsemasi asiakirja tai valokuva ei ole vielä puussa, voit [ladata sen suoraan](../../../../../user-guide/media/) uudelta henkilö-, perhe-, tapahtuma-, paikka-, lähde-, lähdeviite- tai tehtäväsivulta. Sinun ei enää tarvitse poistua sivulta ladataksesi sen ensin.
- **Muokkaa muistiinpanoa poistumatta tietueesta.** Muokkaustilassa kunkin Muistiinpanot-välilehden muistiinpanon kynä avaa sen tekstin muokkausta varten. Jos muistiinpano on liitetty myös muihin tietueisiin, valintaikkuna kertoo, että muutokset näkyvät sielläkin.
- **Muokkaa blogikirjoituksia samalla lomakkeella, jolla kirjoitat ne.** Aiemmin kirjoituksen muokkaaminen tarkoitti sen alla olevan lähteen ja muistiinpanon käsittelyä. Nyt voit muokata sen tekstiä, kuvia ja tietoja [itse kirjoituksessa](../../../../../user-guide/blog/). Kirjoituksilla on myös oma päivämääränsä, joten vanhan tarinan korjaaminen ei siirrä sitä blogin alkuun.
- **Suodata kartta henkilön esi-isien ja -äitien mukaan.** Koko puun tapahtumien näyttämisen sijaan [kartta](../../../../../user-guide/map/#following-a-person-across-the-map) voi näyttää yhden henkilön ja hänen esi-isänsä ja -äitinsä. Yhdistä tämä päivämäärä- ja tapahtumatyyppisuodattimiin keskittyäksesi tutkimiesi paikkoihin ja ajanjaksoon.
- **Käytä sisäkkäisiä luetteloita muistiinpanoissa.** Enter jatkaa luetteloa; Tab ja Shift+Tab sisentävät ja vähentävät sisennystä.
- **Leveillä näytöillä hallintapaneelille mahtuu enemmän sisältöä**, sillä kortit voidaan järjestää enintään kolmeen sarakkeeseen tasapainoisemmin.
- **Alustava tuki oikealta vasemmalle etenevälle asettelulle** parantaa heprean ja arabian käyttöliittymää, mukaan lukien välimerkkien sijoittelu.
- [Ulkoinen haku](../../../../../user-guide/external-search/) sisältää nyt Human Lineagen ja Genealogie Onlinen, paikannimityypit on käännetty paikkaluettelossa, eikä pitkä teksti enää tee luetteloriveistä tarpeettoman korkeita.

## Laajennusjärjestelmän esikatselu kehittäjille

Tämä julkaisu sisältää kokeellisen esikatselun Gramps Webin laajennusjärjestelmästä.
Laajennuksilla voidaan lisätä sivuja ja hallintapaneelin kortteja muuttamatta itse Gramps Webiä.
Laajennusten tuki on oletusarvoisesti poistettu käytöstä, ja laajennusrajapinta on edelleen muotoutumassa.

Jos haluat rakentaa laajennuksen, aloita [SDK-dokumentaatiosta](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) ja [aloitusmallista](https://github.com/DavidMStraub/gramps-web-plugin-template).
[Datansyöttölaajennus](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), jolla koko perhe syötetään yhdellä lomakkeella, tarjoaa täydellisen esimerkin.
Kutsumme kehittäjiä kokeilemaan omien laajennustensa rakentamista ja jakamaan palautetta rajapinnasta sen kehittyessä.

## Huomautuksia ylläpitäjille

**Tavallisessa Docker-asennuksessa ylimääräisiä päivitysvaiheita ei tarvita.**

Gramps Web 26.12.0:n julkaistut näköistiedostot sisältävät Gramps Web API 3.27:n, jota nopeampi sukulaisuuksien laskenta, tervetuloviestit ja tili–henkilö-linkit edellyttävät.
Jos ajat sovellusta ja rajapintaa erikseen, päivitä molemmat.
Käyttöliittymä vaatii nyt vähintään Gramps Web API 3.24:n.
Asennuksissa, joissa ei käytetä Dockerin automaattista siirtoa, on suoritettava myös `python3 -m gramps_webapi --config <config> user migrate`.

Tervetuloviestit edellyttävät, että [lähtevät sähköpostit on määritetty](../../../../../install_setup/configuration/).
Salasanalinkki on oletusarvoisesti voimassa seitsemän päivää; `WELCOME_LINK_EXPIRY_DAYS` muuttaa tätä ajanjaksoa.

Vastatakseen Gramps Webiä koskeviin kysymyksiin tekoälyavustaja lukee dokumentaatiota osoitteesta www.grampsweb.org.
Aseta `LLM_DOCS_URL` tyhjäksi merkkijonoksi, jos palvelimesi ei voi tai sen ei pidä hakea sitä.
Jos kysymys saavuttaa määritetyn [pyyntö- tai tunnusrajoituksen](../../../../../install_setup/chat/#limits-per-question), avustaja yrittää nyt vielä kerran vastata jo löytämänsä tiedon perusteella sen sijaan, että se vain lopettaisi.

## Kiitokset

Suuri kiitos kaikille, jotka osallistuivat koodin kirjoittamiseen tähän julkaisuun, mukaan lukien **viisi ensimmäistä kertaa osallistunutta**:
[@arjanz](https://github.com/arjanz) (ensimmäinen osallistuminen),
[@Dheirav](https://github.com/Dheirav) (ensimmäinen osallistuminen),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (ensimmäinen osallistuminen),
[@nataliapc](https://github.com/nataliapc) (ensimmäinen osallistuminen),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) ja
[@x4sq](https://github.com/x4sq) (ensimmäinen osallistuminen),
sekä kaikille [Weblaten](https://hosted.weblate.org/projects/gramps-project/) kääntäjille, jotka auttavat pitämään Gramps Webin saatavilla niin monilla kielillä.

## Kaikki muutokset

Täydellinen luettelo muutoksista ja linkit kaikkiin pull request -pyyntöihin ovat GitHubin julkaisutiedoissa:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)


Translated document in Finnish:
