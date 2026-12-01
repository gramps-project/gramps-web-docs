---
title: OIDC-todennus
description: Kuinka käyttäjät voivat kirjautua Gramps Webiin OpenID Connect -palveluntarjoajien, kuten Googlen, Microsoftin, Keycloakin, Authentikin tai Authelian, avulla sekä määrittää roolien yhdistämisen.
---

Gramps Web tukee OpenID Connect (OIDC) -todennusta, jonka ansiosta käyttäjät voivat kirjautua ulkoisten identiteetintarjoajien avulla. Tuettuihin kuuluvat sisäänrakennetut Google- ja Microsoft-palveluntarjoajat sekä mukautetut OIDC-palveluntarjoajat, kuten Keycloak, Authentik ja Authelia.

:::caution[GitHubia ei enää tueta OIDC-palveluntarjoajana]
Jos olet määrittänyt `OIDC_GITHUB_CLIENT_ID`- tai `OIDC_GITHUB_CLIENT_SECRET`-asetuksen aiemmassa versiossa, poista se – asetukset ohitetaan nyt, eivätkä aiemmin GitHubin kautta kirjautuneet käyttäjät voi enää kirjautua sillä tavalla. GitHub on OAuth 2.0 -palveluntarjoaja, ei OpenID Connect -palveluntarjoaja, eikä se koskaan palauttanut tunnistamiseen tarvittavaa claim-arvoa, joten se ei ole koskaan ollut täysin luotettava.
:::

## Yleiskatsaus

OIDC-todennuksen avulla voit:

- käyttää ulkoisia identiteetintarjoajia käyttäjien todentamiseen
- tukea useita todennuspalveluntarjoajia samanaikaisesti
- yhdistää OIDC-ryhmiä/rooleja Gramps Webin käyttäjärooleihin
- ottaa käyttöön kertakirjautumisen (SSO) ja kertakirjautumisen ulos (Single Sign-Out)
- halutessasi poistaa käytöstä paikallisen käyttäjänimi-/salasanatodennuksen

## Määritys

Ota OIDC-todennus käyttöön määrittämällä asianmukaiset asetukset Gramps Webin määritystiedostossa tai ympäristömuuttujissa. Täydellinen luettelo käytettävissä olevista OIDC-asetuksista on [palvelimen määrityksiä](../configuration/#settings-for-oidc-authentication) käsittelevällä sivulla.

:::note
Kun käytät ympäristömuuttujia, muista lisätä jokaisen asetuksen nimen eteen etuliite `GRAMPSWEB_` (esimerkiksi `GRAMPSWEB_OIDC_ENABLED`). Lisätietoja on kohdassa [Määritystiedosto ja ympäristömuuttujat](../configuration/#configuration-file-vs-environment-variables).
:::

### Sisäänrakennetut palveluntarjoajat

Gramps Web tukee valmiiksi yleisiä identiteetintarjoajia. Niiden käyttämiseen tarvitset vain asiakastunnuksen ja asiakkaan salaisuuden:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` ja `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` ja `OIDC_MICROSOFT_CLIENT_SECRET`

Voit määrittää useita palveluntarjoajia samanaikaisesti. Järjestelmä tunnistaa automaattisesti käytettävissä olevat palveluntarjoajat määritysarvojen perusteella.

:::tip[Microsoft: yhden vuokraajan käyttöönotot]
Sisäänrakennettu Microsoft-palveluntarjoaja käyttää usean vuokraajan `/common`-päätepistettä ja hyväksyy suunnitellusti kirjautumiset miltä tahansa Microsoft-tililtä. Jos haluat sallia käyttäjät vain omasta vuokraajastasi, käytä sen sijaan [mukautettua OIDC-palveluntarjoajaa](#custom-oidc-providers) vuokraajakohtaisen issuer-URL-osoitteesi kanssa. Tällöin issuer-tarkistus pysyy käytössä ja kirjautumiset rajoitetaan kyseiseen vuokraajaan.
:::

### Mukautetut OIDC-palveluntarjoajat

Käytä mukautettujen OIDC-palveluntarjoajien (kuten Keycloak, Authentik, Authelia tai yhden vuokraajan Microsoft Entra -vuokraaja) kanssa seuraavia asetuksia:

Key | Description
----|-------------
`OIDC_ENABLED` | Totuusarvo, joka ilmaisee, otetaanko OIDC-todennus käyttöön. Aseta arvoksi `True`.
`OIDC_ISSUER` | Palveluntarjoajasi issuer-URL-osoite. Discovery haetaan osoitteesta `<issuer>/.well-known/openid-configuration`.
`OIDC_CLIENT_ID` | OIDC-palveluntarjoajasi asiakastunnus
`OIDC_CLIENT_SECRET` | OIDC-palveluntarjoajasi asiakkaan salaisuus
`OIDC_NAME` | Mukautettu näyttönimi (valinnainen, oletusarvo on "OIDC")
`OIDC_SCOPES` | OAuth-rajaukset (valinnainen, oletusarvo on "openid email profile")
`OIDC_USERNAME_CLAIM` | Käyttäjänimen luomiseen käytettävä claim (valinnainen, oletusarvo on "preferred_username")
`OIDC_PKCE` | Käytetäänkö PKCE:tä, katso [PKCE](#pkce) (valinnainen, otetaan automaattisesti käyttöön, jos palveluntarjoaja tukee sitä)

### PKCE

Gramps Web API 3.23 -versiosta lähtien Gramps Web tukee [PKCE:tä](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, `S256`-menetelmä) valtuutuskoodivirrassa. Jotkin identiteetintarjoajat, kuten Pocket ID, voidaan määrittää *vaatimaan* PKCE:tä asiakkaalta ja hylkäämään kirjautumiset, joissa sitä ei käytetä. Gramps Web API:n vanhemmat versiot eivät koskaan käytä PKCE:tä, joten kirjautumiset tällaisella asiakkaalla epäonnistuvat.

PKCE:n käyttö päätetään kirjautumisen yhteydessä seuraavasti:

- Jos `OIDC_PKCE` on asetettu arvoon `True`, PKCE:tä käytetään.
- Jos `OIDC_PKCE` on asetettu arvoon `False`, PKCE:tä ei käytetä, vaikka palveluntarjoaja tukisi sitä.
- Jos `OIDC_PKCE`-asetusta ei ole määritetty tai se on tyhjä, PKCE:tä käytetään, jos palveluntarjoajan discovery-asiakirjan (`/.well-known/openid-configuration`) `code_challenge_methods_supported`-kentässä luetellaan `S256`; muussa tapauksessa sitä ei käytetä.

Useimmissa määrityksissä sinun ei tarvitse asettaa mitään. Aseta `OIDC_PKCE` arvoon `True`, jos palveluntarjoajasi vaatii PKCE:tä mutta ei ilmoita `S256`-tukea discovery-asiakirjassaan, ja arvoon `False`, jos palveluntarjoajasi ilmoittaa `S256`-tuen mutta käsittelee sitä virheellisesti. Ympäristömuuttujina totuusarvojen on oltava pieniä kirjaimia (`GRAMPSWEB_OIDC_PKCE=true`); katso [Määritykset](../configuration/).

Sisäänrakennettujen palveluntarjoajien vastaavat asetukset ovat `OIDC_GOOGLE_PKCE` ja `OIDC_MICROSOFT_PKCE`.

PKCE-koodin verifioija säilytetään käyttäjän istunnossa palveluntarjoajalle tehtävän uudelleenohjauksen ja callback-kutsun välillä, joten uudelleenohjaus-URL-osoitteisiin ei tarvita muutoksia.

### Usean puun määritykset

Usean puun palvelimella käyttäjä, joka kirjautuu identiteetillä, joka on jo yhdistetty Gramps Web -tiliin, kirjataan kyseisen tilin puuhun, joten tavallinen kirjautumissivu toimii hänelle.

Jos haluat luoda *uuden* tilin OIDC-identiteetillä, Gramps Webin on tiedettävä, mihin puuhun tilin tulee kuulua. Uusien käyttäjien on siksi aloitettava puun rekisteröintilinkistä (`/register/<tree_id>`, katso [Rekisteröintilinkki](../../administration/users/#registration-link-multi-tree-setup-only)) tai puun kirjautumissivulta (`/login/<tree_id>`). Molemmissa näkyvät määritetyt palveluntarjoajat. Tuntemattomalla identiteetillä tavalliselta kirjautumissivulta kirjautuminen hylätään viestillä, joka ohjaa rekisteröintilinkkiin. Tämä edellyttää Gramps Web API 3.25.3:a ja Gramps Web 26.11.2:ta tai uudempaa.

Taustalla kirjautuminen alkaa seuraavasti:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

`tree` on valinnainen, ellei uutta tiliä luoda. Jos annettu puun tunnus ei ole olemassa, kirjautuminen epäonnistuu. Yhden puun palvelimella `tree` on valinnainen, mutta jos se annetaan, sen on vastattava määritettyä `TREE`-arvoa.

OIDC-identiteetti yhdistetään täsmälleen yhteen Gramps Web -tiliin, joka puolestaan kuuluu täsmälleen yhteen puuhun – kirjautuminen eri puuhun epäonnistuu sen sijaan, että tili siirrettäisiin. Yhtä palveluntarjoajan identiteettiä ei voi yhdistää useiden puiden tileihin. Jos käyttäjän on käytettävä useita puita, hän tarvitsee palveluntarjoajalle erilliset identiteetit (esimerkiksi eri käyttäjänimet tai tilit).

:::caution
Sivuston ylläpitäjätiliä, johon ei liity puuta (katso [ylläpitäjätilin luominen](../../administration/owner/)), ei voi luoda OIDC:n kautta, koska OIDC-kirjautumisella luotu tili kuuluu aina puuhun. Luo tällaiset tilit paikallisella käyttäjänimellä ja salasanalla.
:::

### Natiivisovellukset

Natiivisovellukset, kuten Gramps Webin mobiilisovellukset, voivat antaa käyttäjän kirjautua järjestelmän selaimessa ja vastaanottaa tuloksen sovelluksen `https`-linkissä. Gramps Web API 3.26 -versiosta lähtien tämä toimii, jos linkki on lueteltu `OIDC_ALLOWED_REDIRECT_URIS`-asetuksessa, esimerkiksi:

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

Sovelluksen ohjeissa kerrotaan, mikä linkki on lisättävä. Identiteetintarjoajalle rekisteröidyt uudelleenohjaus-URL-osoitteet pysyvät samoina.

## Vaaditut uudelleenohjaus-URL-osoitteet

Kun määrität OIDC-palveluntarjoajaa, sinun on rekisteröitävä seuraava uudelleenohjaus-URL-osoite:

**Wildcard-merkkejä tukevat OIDC-palveluntarjoajat (esimerkiksi Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

`*` on säännöllisen lausekkeen wildcard-merkki. Palveluntarjoajan säännöllisten lausekkeiden tulkinnasta riippuen tämä voi olla myös `.*` tai vastaava.
Varmista, että säännölliset lausekkeet ovat käytössä, jos palveluntarjoaja niitä vaatii (esimerkiksi Authentik).

**Wildcard-merkkejä tukemattomat OIDC-palveluntarjoajat (esimerkiksi Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

Puu ei koskaan kuulu uudelleenohjaus-URL-osoitteeseen, edes usean puun palvelimilla – se välitetään erikseen istunnossa, koska palveluntarjoajat edellyttävät, että uudelleenohjaus-URL vastaa rekisteröityä osoitetta täsmälleen.

## Roolien yhdistäminen

Gramps Web voi yhdistää identiteetintarjoajan OIDC-ryhmät tai roolit automaattisesti Gramps Webin käyttäjärooleihin. Näin voit hallita käyttäjäoikeuksia keskitetysti identiteetintarjoajassa. Roolien yhdistäminen toimii samalla tavalla kaikilla palveluntarjoajilla, sekä sisäänrakennetuilla että mukautetuilla.

### Määritys

Määritä roolien yhdistäminen seuraavilla asetuksilla:

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | OIDC-tunnisteessa olevan claim-kentän nimi, joka sisältää käyttäjän ryhmät/roolit. Oletusarvo on "groups". Pisteellisiä polkuja tuetaan, esimerkiksi `realm_access.roles`.
`OIDC_GROUP_ADMIN` | OIDC-palveluntarjoajan ryhmän/roolin nimi, joka yhdistetään Grampsin "Admin"-rooliin
`OIDC_GROUP_OWNER` | OIDC-palveluntarjoajan ryhmän/roolin nimi, joka yhdistetään Grampsin "Owner"-rooliin
`OIDC_GROUP_EDITOR` | OIDC-palveluntarjoajan ryhmän/roolin nimi, joka yhdistetään Grampsin "Editor"-rooliin
`OIDC_GROUP_CONTRIBUTOR` | OIDC-palveluntarjoajan ryhmän/roolin nimi, joka yhdistetään Grampsin "Contributor"-rooliin
`OIDC_GROUP_MEMBER` | OIDC-palveluntarjoajan ryhmän/roolin nimi, joka yhdistetään Grampsin "Member"-rooliin
`OIDC_GROUP_GUEST` | OIDC-palveluntarjoajan ryhmän/roolin nimi, joka yhdistetään Grampsin "Guest"-rooliin

### Roolien yhdistämisen toiminta

Jos yhtäkään `OIDC_GROUP_*`-asetusta ei ole määritetty, roolien yhdistäminen ei ole käytössä ja rooleja hallitaan manuaalisesti Gramps Webissä. Tällöin uudet OIDC-tilit luodaan käytöstä poistettuina, ja olemassa olevan omistajan tai ylläpitäjän on hyväksyttävä ne (katso jäljempänä [Ensimmäinen kirjautuminen ja käyttöönotto](#first-login-and-bootstrapping)).

Kun roolien yhdistäminen on määritetty, jokaisella kirjautumiskerralla:

- Jos rooliclaim on mukana ja käyttäjä kuuluu yhdistettyyn ryhmään, hänelle määritetään vastaava rooli.
- Jos rooliclaim on mukana mutta käyttäjä ei kuulu mihinkään yhdistettyyn ryhmään, hänen roolikseen asetetaan disabled. Tämä on vikasulkeinen oletus, ei virhe – Gramps Web ei voi päätellä roolia ryhmälle, jota se ei tunnista.
- Jos rooliclaim puuttuu tunnisteesta kokonaan, nykyinen rooli säilytetään; uuden tilin oletusrooli on silti disabled.

:::caution[Google ei lähetä groups-claimia]
Googlen tunnisteet eivät koskaan sisällä `groups`-claimia, joten roolien yhdistämisen ollessa käytössä Google-kirjautumiset kuuluvat edellä kuvattuun "claim puuttuu" -tapaukseen: olemassa olevat käyttäjät säilyttävät roolinsa, mutta uudet Google-käyttäjät luodaan käytöstä poistettuina ja ne on hyväksyttävä manuaalisesti. Ota tämä huomioon ennen kuin otat roolien yhdistämisen käyttöön vain toiselle palveluntarjoajalle – se ei itsessään poista olemassa olevien Google-käyttäjien käyttöoikeuksia.
:::

Microsoft Entra palauttaa sovellusroolit ja ryhmäjäsenyydet vain ID-tunnisteessa, ei userinfo-päätepisteestä. Gramps Web yhdistää ID-tunnisteen claim-arvot userinfo-vastaukseen, jotta `OIDC_ROLE_CLAIM` toimii samalla tavalla kuin muilla palveluntarjoajilla. Jos claim esiintyy molemmissa, userinfo-arvo on etusijalla.

## Ensimmäinen kirjautuminen ja käyttöönotto

OIDC:n kautta luodut uudet tilit ovat aluksi käytöstä poistettuja, ellei roolien yhdistäminen määritä niille roolia (katso edellä). Uudessa instanssissa kukaan ei voi hyväksyä käytöstä poistettua tiliä, ja jos myös `OIDC_DISABLE_LOCAL_AUTH` on käytössä, varalle ei ole salasanakirjautumista.

:::caution[Määritä omistaja-/ylläpitäjäryhmä ennen ensimmäistä kirjautumista]
Ennen kuin kukaan kirjautuu OIDC:n kautta ensimmäistä kertaa, määritä `OIDC_GROUP_OWNER` (tai `OIDC_GROUP_ADMIN`) ja varmista, että ensimmäinen käyttäjä kuuluu kyseiseen ryhmään palveluntarjoajalla. Muutoin instanssia ei voi ottaa käyttöön OIDC:n kautta lainkaan.
:::

## Tilit ja käyttäjänimet

OIDC:n kautta luodut tilit saavat muodostetun käyttäjänimen, joka määritetään tilin luonnin yhteydessä eikä sitä muuteta myöhemmillä kirjautumiskerroilla:

- Sisäänrakennetut palveluntarjoajat: `<provider>_<claim value>`, esimerkiksi `microsoft_alice@contoso.com`
- Mukautettu palveluntarjoaja: pelkkä claim-arvo, esimerkiksi `alice`

Törmäystilanteessa perään lisätään numeerinen pääte. OIDC:n kautta luodun tilin käyttäjänimeä ei voi myöhemmin nimetä uudelleen. Sen sijaan koko nimi ja sähköpostiosoite päivitetään jokaisella kirjautumiskerralla.

OIDC-kirjautuminen ei koskaan liitä itseään olemassa olevaan paikalliseen tiliin, jolla sattuu olemaan sama sähköpostiosoite – tämä on tarkoituksellista, koska tilien yhdistäminen sähköpostiosoitteen perusteella mahdollistaisi tilin haltuunoton. Käyttäjä, jolla on jo paikallinen tili, saa ensimmäisellä OIDC-kirjautumiskerralla toisen, erillisen tilin, ellei hän ensin yhdistä palveluntarjoajaa tiliinsä.

Gramps Web API 3.24 -versiosta lähtien käyttäjät voivat yhdistää OIDC-identiteettejä olemassa olevaan tiliinsä sekä luetella ja poistaa niiden yhdistämisen kohdassa [Käyttäjäasetukset > Yhdistetyt kirjautumistavat](../../user-guide/settings/#linked-sign-in-methods). Yhdistäminen edellyttää äskettäistä kirjautumista ja vahvistetaan käyttäjän omalla tunnisteella, joten se toimii myös silloin, kun käyttöliittymä on eri alkuperässä kuin API. Identiteetti voi kuulua vain yhdelle tilille. Jos haluat yhdistää identiteetin, jolla on jo oma tili, ylläpitäjän on ensin poistettava kyseinen tili (sen muokkaukset säilyvät, mutta versiohistoriassa ei enää näy sen nimeä). Viimeisen yhdistetyn identiteetin voi poistaa vain tilin nykyisellä salasanalla, eikä sitä voi poistaa lainkaan, jos `OIDC_DISABLE_LOCAL_AUTH` on määritetty.

Palveluntarjoajan sähköpostiosoitteet tallennetaan vain, jos palveluntarjoaja merkitsee ne vahvistetuiksi (tai jättää `email_verified`-claimin kokonaan pois). Muussa tapauksessa kirjautuminen jatkuu ilman sähköpostiosoitteen tallentamista. Koska sähköpostiosoitteiden ei tarvitse olla yksilöllisiä (Gramps Web API 3.22 -versiosta lähtien), osoite tallennetaan, vaikka toinen tili käyttäisi sitä jo.

## OIDC:stä uloskirjautuminen

Gramps Web tukee OIDC-palveluntarjoajien kertakirjautumisesta uloskirjautumista (Single Sign-Out, SSO logout). `GET /api/oidc/logout/` etsii palveluntarjoajan `end_session_endpoint`-päätepisteen ja palauttaa sen vastauksessa `logout_url`-arvona. Gramps Webin käyttöliittymä siirtyy selaimella kyseiseen osoitteeseen päättääkseen istunnon identiteetintarjoajalla. `logout_url` on `null`, jos palveluntarjoajalla ei ole `end_session_endpoint`-päätepistettä.

:::caution[Tunnisteita ei kumota uloskirjautumisen yhteydessä]
Uloskirjautuminen päättää vain selainistunnon. Jo myönnettyä Gramps Web -tunnistetta ei tällä hetkellä voi kumota. Tunnisteet pysyvät voimassa vanhenemiseensa asti (`JWT_ACCESS_TOKEN_EXPIRES`, oletusarvoisesti käyttöoikeustunnisteille 15 minuuttia) riippumatta siitä, onko käyttäjä sen jälkeen kirjautunut ulos Gramps Webistä tai identiteetintarjoajalta.
:::

## Vianmääritys

Aloita kohdasta, jossa kirjautuminen pysähtyy, ja seuraa vastaavaa haaraa. Gramps Web kirjaa epäonnistuneen callback-kutsun syyn (etsi palvelimen lokista tekstiä `OIDC callback error for provider`). Syy on yleensä tarkempi kuin selaimessa näkyvä viesti.

**1. Puuttuuko kirjautumispainike?**

- Tarkista `<BASE_URL>/api/oidc/config/`. Jos `enabled` on `false` tai `providers` on tyhjä, OIDC:tä ei ole määritetty: `OIDC_ENABLED`-asetuksen on oltava `True`, ja mukautettu palveluntarjoaja tarvitsee sekä `OIDC_ISSUER`- että `OIDC_CLIENT_ID`-asetuksen.
- Sisäänrakennettu palveluntarjoaja (Google, Microsoft) rekisteröidään vain, jos sekä sen asiakastunnus että asiakkaan salaisuus on määritetty.
- Tarkista palvelimen käynnistyksen aikaisesta lokista teksti `Could not load discovery document`. Tämä tarkoittaa, ettei palvelin voinut käyttää osoitetta `<issuer>/.well-known/openid-configuration` (tai `OIDC_OPENID_CONFIG_URL`). Järjestelmä yrittää uudelleen ensimmäisellä käyttökerralla, mutta Gramps Web -säilön on pystyttävä ratkaisemaan ja saavuttamaan issuer-URL itse, ei vain selaimesi.

**2. Näkyykö selaimessa virhe heti palveluntarjoajalle siirtymisen jälkeen?**

Identiteetintarjoaja näyttää virheen ennen kirjautumista.

- *"redirect URI mismatch"* (tai vastaava): palveluntarjoajalle rekisteröidyn uudelleenohjaus-URL-osoitteen on vastattava täsmälleen, mukaan lukien skeema, isäntä, portti ja palveluntarjoajan tunnus. Katso [Vaaditut uudelleenohjaus-URL-osoitteet](#required-redirect-uris). Huomaa, että URL muodostetaan `BASE_URL`-arvosta, joten virheellinen `BASE_URL` tuottaa virheellisen uudelleenohjaus-URL:n.
- *PKCE-virhe* (esimerkiksi `invalid_request`, "code challenge required" tai puuttuva `code_challenge`-parametri): palveluntarjoaja vaatii PKCE:tä, mutta Gramps Web ei lähettänyt sitä. Siirry alla olevaan [PKCE-haaraan](#pkce-branch).

**3. Hyväksyykö palveluntarjoaja kirjautumisen, mutta Gramps Web näyttää sen jälkeen virheen?**

- *`mismatching_state`, tai virheessä mainitaan istunto tai state*: selain ei lähettänyt takaisin istuntoevästettä, jonka Gramps Web asetti kirjautumisen alkaessa. Tämä eväste sisältää myös PKCE-koodin verifioijan. Varmista, että selaimen osoite vastaa `BASE_URL`-arvoa (sama skeema ja isäntä), että käänteisvälityspalvelin välittää evästeet ja alkuperäisen isännän eteenpäin ja että kirjautuminen aloitetaan ja viimeistellään samassa selaimen välilehdessä tai ikkunassa.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: tarkista palvelimen lokista taustalla oleva syy. Yleisiä syitä ovat virheellinen asiakkaan salaisuus, issuer-URL, joka ei vastaa tunnisteiden `iss`-claimia, sekä palveluntarjoajan callback-kutsuun palauttama virhe (esimerkiksi PKCE, katso alla).
- *Liian monta yritystä*: kirjautumis- ja callback-päätepisteiden käyttöä rajoitetaan (5 pyyntöä minuutissa). Odota minuutti ja yritä uudelleen.

**4. Onnistuuko kirjautuminen, mutta näet tekstin "Account Under Review" tai et voi tehdä mitään?**

Uudet tilit luodaan käytöstä poistettuina, ellei roolien yhdistäminen määritä niille roolia. Katso [Ensimmäinen kirjautuminen ja käyttöönotto](#first-login-and-bootstrapping) sekä [Roolien yhdistämisen toiminta](#role-mapping-behavior). Ylläpitäjä voi myös aktivoida tilin kohdassa Settings > Administration > Manage users.

### PKCE-haara

Gramps Web päättää PKCE:n käytöstä kirjautumisen alkaessa (katso [PKCE](#pkce)). Selvitä määrityksesi toiminta käymällä seuraavat kysymykset läpi järjestyksessä:

1. **Onko `OIDC_PKCE` määritetty?** (Sisäänrakennetuilla palveluntarjoajilla `OIDC_GOOGLE_PKCE` tai `OIDC_MICROSOFT_PKCE`.)
    - `True`: PKCE:tä käytetään. Siirry kysymykseen 3.
    - `False`: PKCE on tarkoituksellisesti pois käytöstä ja palveluntarjoajan discovery-asiakirja ohitetaan. Jos palveluntarjoajasi vaatii PKCE:tä, poista asetus tai aseta sen arvoksi `True`.
    - Ei määritetty tai tyhjä: jatka kysymykseen 2.
2. **Luetellaanko discovery-asiakirjassa `S256`?** Avaa `<issuer>/.well-known/openid-configuration` ja etsi `S256` kohdasta `code_challenge_methods_supported`.
    - Kyllä: PKCE:tä käytetään automaattisesti. Jatka kysymykseen 3.
    - Ei tai kenttä puuttuu: PKCE:tä **ei** käytetä. Aseta `OIDC_PKCE` arvoon `True`, jos palveluntarjoajasi vaatii sitä. Tarkista myös palvelimen lokista teksti `Could not check the provider for PKCE support`. Se tarkoittaa, ettei discovery-asiakirjaa voitu noutaa, joten PKCE jätettiin pois käytöstä.
3. **Lähetettiinkö PKCE todella?** Aloita kirjautuminen ja tarkastele palveluntarjoajan kirjautumissivun osoitetta (tai selaimesi verkkovälilehden ensimmäistä uudelleenohjausta). Sen pitäisi sisältää `code_challenge=` ja `code_challenge_method=S256`.
    - Mukana, mutta kirjautuminen epäonnistuu silti callbackissa: palveluntarjoaja hylkäsi koodin verifioijan. Istuntoeväste on saattanut kadota uudelleenohjauksen ja callbackin välillä (katso haara 3 edellä), tai palveluntarjoaja ei tue `S256`:ta. Aseta tällöin `OIDC_PKCE` arvoon `False`, jos palveluntarjoaja ei vaadi PKCE:tä.
    - Puuttuu: edellä kuvattuja asetuksia ei otettu käyttöön. Tarkista, että ympäristömuuttujalla on oikea etuliite ja pieniä kirjaimia käyttävä arvo (esimerkiksi Dockerissa `GRAMPSWEB_OIDC_PKCE=true`; arvoa `True` ei tulkita totuusarvoksi), käynnistä palvelin uudelleen ja tarkista määritys uudelleen.

:::note
Kun PKCE on palveluntarjoajalla valinnainen tai sitä ei ole otettu käyttöön lainkaan, kirjautumiset toimivat riippumatta siitä, lähettääkö Gramps Web haasteen. Tämä asetus on merkityksellinen vain palveluntarjoajille (tai asiakkaille), jotka on määritetty *vaatimaan* PKCE:tä.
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

Voit ottaa käyttöön useita OIDC-palveluntarjoajia samanaikaisesti:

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

Luo Pocket ID:ssä OIDC-asiakas, jonka uudelleenohjaus-URL on `<BASE_URL>/api/oidc/callback/custom` (katso [Vaaditut uudelleenohjaus-URL-osoitteet](#required-redirect-uris)). Jos otat asiakkaalle käyttöön asetuksen "Require PKCE", Gramps Webin lisämäärityksiä ei tarvita, koska Pocket ID ilmoittaa PKCE-tuesta discovery-asiakirjassaan. Määritä sen jälkeen:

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

Suurimman osan Keycloakin määrityksistä voi jättää oletusarvoihinsa (*Client → Create client → Client authentication ON*).
Poikkeuksia on muutama:

1. **OpenID-scope** – `openid`-scope ei sisälly oletusarvoisesti kaikkiin Keycloak-versioihin. Ongelmat vältät lisäämällä sen manuaalisesti: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Roolit** – Roolit voidaan määrittää joko asiakastasolla tai maailmanlaajuisesti realm-kohtaisesti.

    * Jos käytät asiakasrooleja, määritä `OIDC_ROLE_CLAIM`-määritysasetukseksi: `resource_access.[gramps-client-name].roles`
    * Jotta roolit näkyvät Grampsille, siirry kohtaan *Client Scopes* (ylätason osio, ei tietyn asiakkaan alla) ja valitse: *Roles → Mappers → client roles → Add to userinfo → ON.*
