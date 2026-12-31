---
title: OIDC-todennus
description: Kuinka sallit käyttäjien kirjautua Gramps Webiin OpenID Connect -palveluntarjoajien, kuten Googlen, Microsoftin, Keycloakin, Authentikin tai Authelian, avulla sekä määrität roolien yhdistämisen.
---

Gramps Web tukee OpenID Connect (OIDC) -todennusta, jonka ansiosta käyttäjät voivat kirjautua ulkoisten identiteetintarjoajien avulla. Tuettuja ovat sisäänrakennetut Google- ja Microsoft-palveluntarjoajat sekä mukautetut OIDC-palveluntarjoajat, kuten Keycloak, Authentik ja Authelia.

:::caution[GitHubia ei enää tueta OIDC-palveluntarjoajana]
Jos olet määrittänyt `OIDC_GITHUB_CLIENT_ID`- ja `OIDC_GITHUB_CLIENT_SECRET`-asetukset aiemmassa versiossa, poista ne – ne ohitetaan nykyään, eivätkä GitHubin kautta aiemmin kirjautuneet käyttäjät voi enää kirjautua sitä kautta. GitHub on OAuth 2.0 -palveluntarjoaja, ei OpenID Connect -palveluntarjoaja, eikä se koskaan palauttanut Gramps Webin identiteettiin käyttämää claim-arvoa, joten se ei ole koskaan ollut täysin luotettava.
:::

## Yleiskatsaus

OIDC-todennuksen avulla voit:

- käyttää ulkoisia identiteetintarjoajia käyttäjien todentamiseen
- tukea useita todennuspalveluntarjoajia samanaikaisesti
- yhdistää OIDC-ryhmiä/rooleja Gramps Webin käyttäjärooleihin
- ottaa käyttöön kertakirjautumisen (SSO) ja kertakirjautumisesta poistumisen
- halutessasi poistaa paikallisen käyttäjänimi-/salasanatodennuksen käytöstä

## Määritys

Ota OIDC-todennus käyttöön määrittämällä asianmukaiset asetukset Gramps Webin määritystiedostossa tai ympäristömuuttujissa. Katso [Palvelimen määritys](../configuration/#settings-for-oidc-authentication) -sivulta täydellinen luettelo käytettävissä olevista OIDC-asetuksista.

:::note
Kun käytät ympäristömuuttujia, muista lisätä jokaisen asetuksen nimen eteen `GRAMPSWEB_` (esimerkiksi `GRAMPSWEB_OIDC_ENABLED`). Lisätietoja on kohdassa [Määritystiedosto vs. ympäristömuuttujat](../configuration/#configuration-file-vs-environment-variables).
:::

### Sisäänrakennetut palveluntarjoajat

Gramps Web tukee sisäänrakennetusti suosittuja identiteetintarjoajia. Niiden käyttöön tarvitaan vain asiakastunnus ja asiakassalaisuus:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` ja `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` ja `OIDC_MICROSOFT_CLIENT_SECRET`

Voit määrittää useita palveluntarjoajia samanaikaisesti. Järjestelmä tunnistaa automaattisesti, mitkä palveluntarjoajat ovat käytettävissä määritysarvojen perusteella.

:::tip[Microsoft: yhden vuokraajan käyttöönotot]
Sisäänrakennettu Microsoft-palveluntarjoaja käyttää usean vuokraajan `/common`-päätepistettä ja hyväksyy oletusarvoisesti kirjautumiset mistä tahansa Microsoft-tilistä. Jos haluat sallia käyttäjät vain omasta vuokraajastasi, käytä sen sijaan [mukautettua OIDC-palveluntarjoajaa](#custom-oidc-providers) vuokraajakohtaisella issuer-URL-osoitteellasi. Tällöin issuer-varmennus pysyy käytössä ja kirjautumiset rajoitetaan kyseiseen vuokraajaan.
:::

### Mukautetut OIDC-palveluntarjoajat

Käytä mukautettujen OIDC-palveluntarjoajien (kuten Keycloakin, Authentikin, Authelian tai yhden vuokraajan Microsoft Entra -vuokraajan) kanssa seuraavia asetuksia:

Avain | Kuvaus
----|-------------
`OIDC_ENABLED` | Totuusarvo, joka määrittää, otetaanko OIDC-todennus käyttöön. Aseta arvoksi `True`.
`OIDC_ISSUER` | Palveluntarjoajasi issuer-URL-osoite. Discovery haetaan osoitteesta `<issuer>/.well-known/openid-configuration`.
`OIDC_CLIENT_ID` | OIDC-palveluntarjoajasi asiakastunnus
`OIDC_CLIENT_SECRET` | OIDC-palveluntarjoajasi asiakassalaisuus
`OIDC_NAME` | Mukautettu näyttönimi (valinnainen, oletusarvo on "OIDC")
`OIDC_SCOPES` | OAuth-scope-alueet (valinnainen, oletusarvo on "openid email profile")
`OIDC_USERNAME_CLAIM` | Claim, jota käytetään käyttäjänimen luomiseen (valinnainen, oletusarvo on "preferred_username")
`OIDC_PKCE` | Määrittää, käytetäänkö PKCE:tä, katso [PKCE](#pkce) (valinnainen, otetaan automaattisesti käyttöön, jos palveluntarjoaja tukee sitä)

### PKCE

Gramps Web API 3.23:sta lähtien Gramps Web tukee [PKCE:tä](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, `S256`-menetelmä) valtuutuskoodivirrassa. Jotkin identiteetintarjoajat, kuten Pocket ID, voidaan määrittää vaatimaan PKCE:tä asiakasohjelmalta ja hylkäämään kirjautumiset, joissa sitä ei käytetä. Gramps Web API:n vanhemmat versiot eivät koskaan käytä PKCE:tä, joten kirjautumiset tällaisella asiakasohjelmalla epäonnistuvat.

PKCE:n käyttö päätetään kirjautumisen yhteydessä seuraavasti:

- Jos `OIDC_PKCE` on asetettu arvoon `True`, PKCE:tä käytetään.
- Jos `OIDC_PKCE` on asetettu arvoon `False`, PKCE:tä ei käytetä, vaikka palveluntarjoaja tukisi sitä.
- Jos `OIDC_PKCE`-asetusta ei ole määritetty tai se on tyhjä, PKCE:tä käytetään, jos palveluntarjoajan discovery-asiakirjassa (`/.well-known/openid-configuration`) on `S256` kentässä `code_challenge_methods_supported`; muussa tapauksessa sitä ei käytetä.

Useimmissa kokoonpanoissa sinun ei tarvitse määrittää mitään. Aseta `OIDC_PKCE` arvoon `True`, jos palveluntarjoajasi vaatii PKCE:tä mutta ei ilmoita `S256`:ta discovery-asiakirjassaan, ja arvoon `False`, jos palveluntarjoajasi ilmoittaa `S256`:n mutta käsittelee sitä virheellisesti. Ympäristömuuttujina totuusarvojen on oltava pieniä kirjaimia (`GRAMPSWEB_OIDC_PKCE=true`); katso [Määritys](../configuration/).

Sisäänrakennettujen palveluntarjoajien vastaavat asetukset ovat `OIDC_GOOGLE_PKCE` ja `OIDC_MICROSOFT_PKCE`.

PKCE-koodin varmistin säilytetään käyttäjän istunnossa palveluntarjoajalle tehtävän uudelleenohjauksen ja callback-kutsun välillä, joten uudelleenohjaus-URI-osoitteisiin ei tarvita muutoksia.

### Usean puun kokoonpanot

Usean puun palvelimella käyttäjä, joka kirjautuu sisään identiteetillä, joka on jo yhdistetty Gramps Web -tiliin, kirjataan kyseisen tilin puuhun, joten tavallinen kirjautumissivu toimii hänelle.

Uuden tilin luomista varten OIDC-identiteetillä Gramps Webin on tiedettävä, mihin puuhun tili kuuluu. Uusien käyttäjien on siksi aloitettava puun rekisteröintilinkistä (`/register/<tree_id>`, katso [Rekisteröintilinkki](../../administration/users/#let-people-register-themselves)) tai puun kirjautumissivulta (`/login/<tree_id>`). Molemmat tarjoavat määritetyt palveluntarjoajat. Tuntemattomalla identiteetillä tavalliselta kirjautumissivulta kirjautuminen hylätään ja viestissä ohjataan rekisteröintilinkkiin. Tämä edellyttää Gramps Web API:n versiota 3.25.3 ja Gramps Webin versiota 26.11.2 tai uudempaa.

Taustalla kirjautuminen alkaa seuraavasti:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

Tässä `tree` on valinnainen, ellei uutta tiliä luoda. Jos annettu puun tunnus ei ole olemassa, kirjautuminen epäonnistuu. Yhden puun palvelimella `tree` on valinnainen, mutta jos se annetaan, sen on vastattava määritettyä `TREE`-asetusta.

OIDC-identiteetti yhdistetään täsmälleen yhteen Gramps Web -tiliin, joka puolestaan kuuluu täsmälleen yhteen puuhun – kirjautuminen eri puuta vastaan epäonnistuu sen sijaan, että tili siirrettäisiin. Yksittäistä palveluntarjoajan identiteettiä ei voi yhdistää useiden puiden tileihin. Jos käyttäjä tarvitsee pääsyn useisiin puihin, hän tarvitsee palveluntarjoajalta erilliset identiteetit (esimerkiksi eri käyttäjänimet tai tilit).

:::caution
Sivuston ylläpitäjätiliä, johon ei liity puuta (katso [ylläpitäjätilin luominen](../../administration/owner/)), ei voi luoda OIDC:n kautta, koska OIDC-kirjautumisella luotu tili kuuluu aina puuhun. Luo tällaiset tilit paikallisella käyttäjänimellä ja salasanalla.
:::

### Natiivisovellukset

Natiivisovellukset, kuten Gramps Webin mobiilisovellukset, voivat sallia käyttäjän kirjautua järjestelmän selaimessa ja vastaanottaa tuloksen sovelluksen `https`-linkissä. Gramps Web API 3.26:sta lähtien tämä toimii, jos linkki on lueteltu `OIDC_ALLOWED_REDIRECT_URIS`-asetuksessa, esimerkiksi:

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

Sovelluksen dokumentaatiossa kerrotaan, mikä linkki sinun tulee lisätä. Identiteetintarjoajalle rekisteröidyt uudelleenohjaus-URI-osoitteet pysyvät samoina.

## Vaaditut uudelleenohjaus-URI-osoitteet

Kun määrität OIDC-palveluntarjoajaa, sinun on rekisteröitävä seuraava uudelleenohjaus-URI:

**Villikortteja tukevat OIDC-palveluntarjoajat (esimerkiksi Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Tässä `*` on säännöllisen lausekkeen villikortti. Palveluntarjoajan säännöllisten lausekkeiden tulkinnasta riippuen tämä voi olla myös `.*` tai vastaava.
Varmista, että säännölliset lausekkeet ovat käytössä, jos palveluntarjoajasi niitä vaatii (esimerkiksi Authentik).

**Villikortteja tukemattomat OIDC-palveluntarjoajat (esimerkiksi Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

Puu ei koskaan ole osa uudelleenohjaus-URI-osoitetta, ei edes usean puun palvelimilla – se kulkee erikseen istunnossa, koska palveluntarjoajat edellyttävät, että uudelleenohjaus-URI vastaa rekisteröityä URI-osoitetta täsmälleen.

## Roolien yhdistäminen

Gramps Web voi yhdistää identiteetintarjoajasi OIDC-ryhmät tai -roolit automaattisesti Gramps Webin käyttäjärooleihin. Näin voit hallita käyttäjien oikeuksia keskitetysti identiteetintarjoajassasi. Roolien yhdistäminen toimii samalla tavalla kaikilla palveluntarjoajilla, sekä sisäänrakennetuilla että mukautetuilla.

### Määritys

Määritä roolien yhdistäminen seuraavilla asetuksilla:

Avain | Kuvaus
----|-------------
`OIDC_ROLE_CLAIM` | OIDC-tunnisteessa olevan käyttäjän ryhmät/roolit sisältävän claim-arvon nimi. Oletus on "groups". Pistepolkuja tuetaan, esimerkiksi `realm_access.roles`.
`OIDC_GROUP_ADMIN` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin "Admin"-rooliin
`OIDC_GROUP_OWNER` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin "Owner"-rooliin
`OIDC_GROUP_EDITOR` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin "Editor"-rooliin
`OIDC_GROUP_CONTRIBUTOR` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin "Contributor"-rooliin
`OIDC_GROUP_MEMBER` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin "Member"-rooliin
`OIDC_GROUP_GUEST` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin "Guest"-rooliin

### Roolien yhdistämisen toiminta

Jos yhtäkään `OIDC_GROUP_*`-asetusta ei ole määritetty, roolien yhdistäminen on poissa käytöstä ja rooleja hallitaan manuaalisesti Gramps Webissä. Uudet OIDC-tilit luodaan tällöin käytöstä poistettuina, ja olemassa olevan omistajan tai ylläpitäjän on hyväksyttävä ne (katso jäljempänä [Ensimmäinen kirjautuminen ja käyttöönotto](#first-login-and-bootstrapping)).

Kun roolien yhdistäminen on määritetty, jokaisen kirjautumisen yhteydessä:

- Jos rooliclaim on olemassa ja käyttäjä kuuluu yhdistettyyn ryhmään, hän saa vastaavan roolin.
- Jos rooliclaim on olemassa mutta käyttäjä ei kuulu mihinkään yhdistettyyn ryhmään, hänen roolikseen asetetaan disabled. Tämä on vikasulkeinen oletus, ei virhe – Gramps Web ei voi päätellä roolia ryhmälle, jota se ei tunnista.
- Jos rooliclaim puuttuu tunnisteesta kokonaan, olemassa oleva rooli säilytetään; uuden tilin oletusrooli on silti disabled.

:::caution[Google ei lähetä groups-claimia]
Googlen tunnisteet eivät koskaan sisällä `groups`-claimia, joten roolien yhdistämisen ollessa käytössä Google-kirjautumiset kuuluvat edellä kuvattuun "claim puuttuu" -tapaukseen: olemassa olevien käyttäjien rooli säilyy, mutta uudet Google-käyttäjät luodaan käytöstä poistettuina ja ne edellyttävät manuaalista hyväksyntää. Ota tämä huomioon ennen kuin otat roolien yhdistämisen käyttöön vain toiselle palveluntarjoajalle – se ei yksinään poista olemassa olevia Google-käyttäjiä käytöstä.
:::

Microsoft Entra palauttaa sovellusroolit ja ryhmäjäsenyydet vain ID-tunnisteessa, ei userinfo-päätepisteestä. Gramps Web yhdistää ID-tunnisteen claim-arvot userinfo-vastaukseen, jotta `OIDC_ROLE_CLAIM` toimii samalla tavalla kuin muilla palveluntarjoajilla. Jos molemmissa on sama claim, userinfo-arvo on ensisijainen.

## Ensimmäinen kirjautuminen ja käyttöönotto

OIDC:n kautta luodut uudet tilit ovat aluksi poissa käytöstä, ellei roolien yhdistäminen määritä niille roolia (katso edellä). Täysin uudessa instanssissa kukaan ei voi hyväksyä käytöstä poistettua tiliä, ja jos myös `OIDC_DISABLE_LOCAL_AUTH` on käytössä, käytettävissä ei ole salasanaan perustuvaa kirjautumista.

:::caution[Määritä omistaja-/ylläpitäjäryhmä ennen ensimmäistä kirjautumista]
Ennen kuin kukaan kirjautuu ensimmäisen kerran OIDC:n kautta, määritä `OIDC_GROUP_OWNER` (tai `OIDC_GROUP_ADMIN`) ja varmista, että ensimmäinen käyttäjä kuuluu kyseiseen ryhmään palveluntarjoajalla. Muussa tapauksessa instanssia ei voi ottaa lainkaan käyttöön OIDC:n kautta.
:::

## Tilit ja käyttäjänimet

OIDC:n kautta luoduille tileille annetaan luotu käyttäjänimi, joka määritetään tilin luonnin yhteydessä eikä sitä muuteta myöhemmissä kirjautumisissa:

- Sisäänrakennetut palveluntarjoajat: `<provider>_<claim value>`, esimerkiksi `microsoft_alice@contoso.com`
- Mukautettu palveluntarjoaja: pelkkä claim-arvo, esimerkiksi `alice`

Törmäystilanteessa loppuun lisätään numeerinen pääte. OIDC:n kautta luodun tilin käyttäjänimeä ei voi myöhemmin nimetä uudelleen. Sen sijaan koko nimi ja sähköpostiosoite päivitetään jokaisella kirjautumisella.

OIDC-kirjautuminen ei koskaan liitä itseään olemassa olevaan paikalliseen tiliin, jolla sattuu olemaan sama sähköpostiosoite – tämä on tarkoituksellista, koska tilien yhdistäminen sähköpostiosoitteen perusteella mahdollistaisi tilin kaappaamisen. Käyttäjä, jolla on jo paikallinen tili, saa toisen, erillisen tilin kirjautuessaan ensimmäisen kerran OIDC:n kautta, ellei hän ensin yhdistä palveluntarjoajaa tiliinsä.

Gramps Web API 3.24:stä lähtien käyttäjät voivat yhdistää OIDC-identiteettejä olemassa olevaan tiliinsä sekä luetella ja poistaa niiden yhteyden kohdassa [Käyttäjäasetukset > Yhdistetyt kirjautumistavat](../../user-guide/settings/#linked-sign-in-methods). Yhdistäminen edellyttää äskettäistä kirjautumista, ja se vahvistetaan käyttäjän omalla tunnisteella, joten se toimii myös silloin, kun käyttöliittymä on eri alkuperässä kuin API. Identiteetti voi kuulua vain yhdelle tilille. Jos haluat yhdistää identiteetin, jolla on jo oma tili, ylläpitäjän on ensin poistettava kyseinen tili (sen muokkaukset säilyvät, mutta muutoshistoriassa ei enää näy sen nimeä). Viimeisen yhdistetyn identiteetin voi poistaa vain tilin nykyisellä salasanalla, eikä lainkaan, jos `OIDC_DISABLE_LOCAL_AUTH` on määritetty.

Palveluntarjoajan sähköpostiosoitteet tallennetaan vain, jos palveluntarjoaja merkitsee ne vahvistetuiksi (tai jättää `email_verified`-claimin kokonaan pois). Muussa tapauksessa kirjautuminen jatkuu ilman sähköpostiosoitteen tallentamista. Koska sähköpostiosoitteiden ei tarvitse olla yksilöllisiä (Gramps Web API 3.22:sta lähtien), osoite tallennetaan, vaikka toinen tili käyttäisi sitä jo.

## OIDC:stä uloskirjautuminen

Gramps Web tukee OIDC-palveluntarjoajien kertakirjautumisesta poistumista (SSO-uloskirjautumista). `GET /api/oidc/logout/` etsii palveluntarjoajan `end_session_endpoint`-päätepisteen ja palauttaa sen vastauksessa `logout_url`-arvona. Gramps Webin käyttöliittymä ohjaa selaimen tähän osoitteeseen istunnon päättämiseksi identiteetintarjoajalla. `logout_url` on `null`, jos palveluntarjoajalla ei ole `end_session_endpoint`-päätepistettä.

:::caution[Tunnisteita ei mitätöidä uloskirjautumisen yhteydessä]
Uloskirjautuminen päättää vain selainistunnon. Gramps Webin jo myöntämää tunnistetta ei tällä hetkellä voi mitätöidä. Tunnisteet pysyvät voimassa vanhenemiseensa asti (`JWT_ACCESS_TOKEN_EXPIRES`, käyttöoikeustunnisteiden oletusarvo 15 minuuttia) riippumatta siitä, onko käyttäjä sittemmin kirjautunut ulos Gramps Webistä tai identiteetintarjoajalta.
:::

## Vianmääritys

Aloita kohdasta, jossa kirjautuminen pysähtyy, ja seuraa haaraa. Gramps Web kirjaa epäonnistuneen callback-kutsun syyn (etsi palvelimen lokista merkkijonoa `OIDC callback error for provider`), joka on yleensä tarkempi kuin selaimessa näkyvä viesti.

**1. Puuttuuko kirjautumispainike?**

- Tarkista `<BASE_URL>/api/oidc/config/`. Jos `enabled` on `false` tai `providers` on tyhjä, OIDC:tä ei ole määritetty: `OIDC_ENABLED` on asetettava arvoon `True`, ja mukautettu palveluntarjoaja tarvitsee sekä `OIDC_ISSUER`- että `OIDC_CLIENT_ID`-asetuksen.
- Sisäänrakennettu palveluntarjoaja (Google, Microsoft) rekisteröidään vain, jos sekä sen asiakastunnus että asiakassalaisuus on määritetty.
- Tarkista palvelimen käynnistysloki merkinnän `Could not load discovery document` varalta. Se tarkoittaa, ettei palvelin voinut saavuttaa osoitetta `<issuer>/.well-known/openid-configuration` (tai `OIDC_OPENID_CONFIG_URL`-osoitetta). Palvelin yrittää uudelleen ensimmäisellä käyttökerralla, mutta Gramps Web -säiliön on pystyttävä selvittämään ja saavuttamaan issuer-URL itse, ei vain selaimesi.

**2. Näkyykö selaimessa virhe heti sen jälkeen, kun selain on ohjattu palveluntarjoajalle?**

Virheen näyttää identiteetintarjoaja ennen kirjautumistasi.

- *"redirect URI mismatch"* (tai vastaava): palveluntarjoajalle rekisteröidyn uudelleenohjaus-URI:n on vastattava täsmälleen oikeaa osoitetta, mukaan lukien skeema, isäntä, portti ja palveluntarjoajan tunnus. Katso [Vaaditut uudelleenohjaus-URI-osoitteet](#required-redirect-uris). Huomaa, että URI muodostetaan `BASE_URL`-asetuksesta, joten väärä `BASE_URL` tuottaa väärän uudelleenohjaus-URI:n.
- *PKCE-virhe* (esimerkiksi `invalid_request`, "code challenge required" tai puuttuva `code_challenge`-parametri): palveluntarjoaja vaatii PKCE:tä, mutta Gramps Web ei lähettänyt sitä. Siirry jäljempänä olevaan [PKCE-haaraan](#pkce-branch).

**3. Hyväksyykö palveluntarjoaja kirjautumisen, mutta Gramps Web näyttää sen jälkeen virheen?**

- *`mismatching_state` tai istuntoon tai tilaan liittyvä virhe*: selain ei lähettänyt takaisin istuntoevästettä, jonka Gramps Web asetti kirjautumisen alkaessa. Tämä eväste sisältää myös PKCE-koodin varmistimen. Varmista, että selaimen osoite vastaa `BASE_URL`-asetusta (sama skeema ja isäntä), että käänteinen välityspalvelin välittää evästeet ja alkuperäisen isännän sekä että kirjautuminen aloitetaan ja saatetaan loppuun samassa selaimen välilehdessä tai ikkunassa.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: tarkista palvelimen lokista taustalla oleva syy. Yleisiä syitä ovat väärä asiakassalaisuus, issuer-URL, joka ei vastaa tunnisteiden `iss`-claimia, sekä palveluntarjoajan callback-kutsuun palauttama virhe (esimerkiksi PKCE, katso jäljempänä).
- *Liian monta yritystä*: kirjautumis- ja callback-päätepisteillä on nopeusrajoitus (5 pyyntöä minuutissa). Odota minuutti ja yritä uudelleen.

**4. Onnistuuko kirjautuminen, mutta näet viestin "Account Under Review" tai et voi tehdä mitään?**

Uudet tilit luodaan käytöstä poistettuina, ellei roolien yhdistäminen määritä niille roolia. Katso [Ensimmäinen kirjautuminen ja käyttöönotto](#first-login-and-bootstrapping) ja [Roolien yhdistämisen toiminta](#role-mapping-behavior). Ylläpitäjä voi myös aktivoida tilin kohdassa Asetukset > Hallinta > Hallitse käyttäjiä.

### PKCE-haara

Gramps Web päättää PKCE:n käytöstä kirjautumisen alkaessa (katso [PKCE](#pkce)). Selvitä kokoonpanosi toiminta vastaamalla seuraaviin kysymyksiin järjestyksessä:

1. **Onko `OIDC_PKCE` määritetty?** (Sisäänrakennetuilla palveluntarjoajilla `OIDC_GOOGLE_PKCE` tai `OIDC_MICROSOFT_PKCE`.)
    - `True`: PKCE:tä käytetään. Siirry kysymykseen 3.
    - `False`: PKCE on tarkoituksellisesti poissa käytöstä ja palveluntarjoajan discovery-asiakirja ohitetaan. Jos palveluntarjoajasi vaatii PKCE:tä, poista asetus tai aseta sen arvoksi `True`.
    - Ei määritetty tai tyhjä: jatka kysymykseen 2.
2. **Luetellaanko discovery-asiakirjassa `S256`?** Avaa `<issuer>/.well-known/openid-configuration` ja etsi `S256` kentästä `code_challenge_methods_supported`.
    - Kyllä: PKCE:tä käytetään automaattisesti. Jatka kysymykseen 3.
    - Ei tai kenttä puuttuu: PKCE:tä **ei** käytetä. Aseta `OIDC_PKCE` arvoon `True`, jos palveluntarjoajasi vaatii sitä. Tarkista myös palvelimen lokista merkintä `Could not check the provider for PKCE support`. Se tarkoittaa, ettei discovery-asiakirjaa voitu noutaa ja PKCE jätettiin siksi pois käytöstä.
3. **Lähetettiinkö PKCE todella?** Aloita kirjautuminen ja tarkista palveluntarjoajan kirjautumissivun osoite (tai ensimmäinen uudelleenohjaus selaimen verkkovälilehdeltä). Sen pitäisi sisältää `code_challenge=` ja `code_challenge_method=S256`.
    - Läsnä, mutta kirjautuminen epäonnistuu edelleen callback-kutsussa: palveluntarjoaja hylkäsi koodin varmistimen. Istuntoeväste on voinut kadota uudelleenohjauksen ja callback-kutsun välillä (katso edellä haara 3), tai palveluntarjoaja ei tue `S256`:ta. Tällöin aseta `OIDC_PKCE` arvoon `False`, jos palveluntarjoaja ei vaadi PKCE:tä.
    - Puuttuu: edellä kuvattuja asetuksia ei sovellettu. Tarkista, että ympäristömuuttujalla on oikea etuliite ja pieniä kirjaimia käyttävä arvo (esimerkiksi Dockerissa `GRAMPSWEB_OIDC_PKCE=true`; arvoa `True` ei lueta totuusarvoksi), käynnistä palvelin uudelleen ja tarkista määritys uudelleen.

:::note
Kun PKCE on palveluntarjoajalla valinnainen tai sitä ei ole otettu käyttöön lainkaan, kirjautumiset toimivat riippumatta siitä, lähettääkö Gramps Web haasteen. Vain PKCE:n **pakolliseksi** määrittävät palveluntarjoajat (tai asiakasohjelmat) tekevät tästä asetuksesta merkityksellisen.
:::

## Esimerkkimääritykset

### Mukautettu OIDC-palveluntarjoaja (Keycloak)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom OIDC Configuration
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Family SSO"
OIDC_SCOPES="openid email profile"
OIDC_AUTO_REDIRECT=True  # Optional: automatically redirect to SSO login
OIDC_DISABLE_LOCAL_AUTH=True  # Optional: disable username/password login

# Optional: Role mapping from OIDC groups to Gramps roles
OIDC_ROLE_CLAIM="groups"  # or "roles" depending on your provider
OIDC_GROUP_ADMIN="gramps-admins"
OIDC_GROUP_EDITOR="gramps-editors"
OIDC_GROUP_MEMBER="gramps-members"

EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Use implicit SSL for port 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # your SMTP password
DEFAULT_FROM_EMAIL="gramps@example.com"
```

### Sisäänrakennettu palveluntarjoaja (Google)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Useita palveluntarjoajia

Voit ottaa useita OIDC-palveluntarjoajia käyttöön samanaikaisesti:

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom provider
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Company SSO"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Microsoft OAuth
OIDC_MICROSOFT_CLIENT_ID="your-microsoft-client-id"
OIDC_MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"
```

### Pocket ID

Luo Pocket ID:ssä OIDC-asiakas, jonka uudelleenohjaus-URI on `<BASE_URL>/api/oidc/callback/custom` (katso [Vaaditut uudelleenohjaus-URI-osoitteet](#required-redirect-uris)). Jos otat asiakkaalle käyttöön asetuksen "Require PKCE", Gramps Webiin ei tarvitse tehdä lisämäärityksiä, koska Pocket ID ilmoittaa PKCE-tuesta discovery-asiakirjassaan. Määritä sen jälkeen:

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Yhteisön laatima OIDC-määritysopas Gramps Webille on saatavilla [Authelian virallisella dokumentaatiosivustolla](https://www.authelia.com/integration/openid-connect/clients/gramps/).

### Keycloak

Suurimman osan Keycloakin määrityksistä voi jättää oletusarvoihin (*Client → Create client → Client authentication ON*).
Poikkeuksia on muutama:

1. **OpenID-scope** – `openid`-scope ei sisälly oletusarvoisesti kaikkiin Keycloak-versioihin. Vältä ongelmat lisäämällä se manuaalisesti: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Roolit** – Roolit voidaan määrittää joko asiakastasolla tai maailmanlaajuisesti realm-kohtaisesti.

    * Jos käytät asiakasrooleja, aseta `OIDC_ROLE_CLAIM`-määritysasetukseksi: `resource_access.[gramps-client-name].roles`
    * Jotta roolit näkyvät Grampsille, siirry kohtaan *Client Scopes* (ylätason osio, ei tietyn asiakkaan alla) ja valitse: *Roles → Mappers → client roles → Add to userinfo → ON.*
