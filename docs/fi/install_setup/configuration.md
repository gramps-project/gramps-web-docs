---
title: Palvelimen määritykset
description: Gramps Web -palvelimen määrittäminen määritystiedoston tai ympäristömuuttujien avulla, kaikkien asetusten luettelo ja esimerkki.
---

Oletusarvoista Docker-vedosta käytettäessä kaikki tarvittavat määritykset voidaan tehdä selaimessa. Käyttöönotosta riippuen palvelimen määrityksiä voi kuitenkin olla tarpeen mukauttaa.

Tällä sivulla luetellaan kaikki määritysten muuttamiseen käytettävissä olevat menetelmät ja kaikki olemassa olevat määritysasetukset.


## Määritystiedosto vs. ympäristömuuttujat

Voit käyttää asetuksiin joko määritystiedostoa tai ympäristömuuttujia.

Kun käytät [Docker Composeen perustuvaa käyttöönottoa](../deployment/), voit sisällyttää määritystiedoston lisäämällä seuraavan luettelokohdan `grampsweb:`-lohkon `volumes:`-avaimen alle:

```yaml
      - /path/to/config.cfg:/app/config/config.cfg
```
jossa `/path/to/config.cfg` on määritystiedoston polku palvelimesi tiedostojärjestelmässä (oikea puoli viittaa säilössä olevaan polkuun, eikä sitä saa muuttaa).

Kun käytät ympäristömuuttujia,

- lisää jokaisen asetuksen nimen eteen etuliite `GRAMPSWEB_` saadaksesi ympäristömuuttujan nimen
- Käytä sisäkkäisille sanakirja-asetuksille kahta alaviivaa, esimerkiksi `GRAMPSWEB_THUMBNAIL_CACHE_CONFIG__CACHE_DEFAULT_TIMEOUT` asettaa `THUMBNAIL_CACHE_CONFIG['CACHE_DEFAULT_TIMEOUT']`-määritysasetuksen arvon

Huomaa, että ympäristön kautta asetetut määritysasetukset ohittavat määritystiedostossa olevat asetukset. Jos molemmat ovat käytössä, ympäristömuuttuja ”voittaa”.

:::caution[Etuliitteettömät ympäristömuuttujat ovat vanhentuneita]
Historiallisista syistä kourallinen asetuksia – `TREE`, `SECRET_KEY`, `USER_DB_URI`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `MEDIA_BASE_DIR`, `SEARCH_INDEX_DIR`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `BASE_URL` ja `STATIC_PATH` – voidaan edelleen asettaa ympäristömuuttujalla *ilman* `GRAMPSWEB_`-etuliitettä. Tämä on vanhentunutta, siitä kirjataan varoitus käynnistyksen yhteydessä, ja se lakkaa toimimasta tulevassa versiossa. Käytä aina etuliitteellistä muotoa, esimerkiksi `GRAMPSWEB_TREE` eikä `TREE`.

Huomaa, että tämä koskee vain ympäristömuuttujia. Määritystiedostossa asetusten nimet ovat aina ilman etuliitettä.
:::

:::tip[Vanhentuneiden asetusten tarkistaminen]
Vanhentuneet määritysasetukset, joihin palvelimesi edelleen tukeutuu – kuten etuliitteettömät ympäristömuuttujat, `SEARCH_INDEX_DIR` tai `EMAIL_USE_TLS` – kirjataan varoituksina käynnistyksen yhteydessä. Gramps Web API 3.22:sta lähtien ne luetellaan yhdessä korvaavan asetuksen ja tuen poistavan version kanssa myös **Järjestelmätiedot**-sivun yläosassa (jonne pääset yläsovelluspalkin käyttäjäkuvakkeen kautta), kun olet kirjautunut järjestelmänvalvojana.

Vanhempien versioiden ensimmäisen käyttökerran ohjattu toiminto tietokantaan tallentamat sähköpostiasetukset ja perus-URL-osoite luetellaan siellä myös. Aseta ne määritykseesi tallennettujen arvojen mukaisesti; varoitus katoaa, kun ne vastaavat toisiaan.
:::

## Olemassa olevat määritysasetukset
Seuraavat määritysasetukset ovat käytettävissä.

### Pakolliset asetukset

Key | Description
----|-------------
`TREE` | Käytettävän sukupuun tietokannan nimi. Näytä käytettävissä olevat puut komennolla `gramps -l`. Jos tämännimistä puuta ei ole olemassa, luodaan uusi tyhjä puu.
`SECRET_KEY` | Flaskin salainen avain. Salaisuutta ei saa jakaa julkisesti. Sen muuttaminen mitätöi kaikki käyttöoikeustunnukset.
`USER_DB_URI` | Käyttäjätietokannan tietokanta-URL-osoite. Kaikki SQLAlchemyn kanssa yhteensopivat URL-osoitteet ovat sallittuja.

:::note
Voit luoda turvallisen salaisen avaimen esimerkiksi seuraavalla komennolla

```
python3 -c "import secrets;print(secrets.token_urlsafe(32))"
```
:::

### Valinnaiset asetukset

Key | Description
----|-------------
`MEDIA_BASE_DIR` | Mediatiedostojen perushakemistona käytettävä polku, joka ohittaa Grampsissa määritetyn median perushakemiston. Kun käytössä on [S3](../s3/), muodon on oltava `s3://<bucket_name>`
`TREE_ID` | Yhden puun tilassa käytettävän sukupuun tietokannan hakemiston nimi (kun `TREE`-asetukseksi ei ole määritetty `*`). Kun tämä on asetettu, palvelin tunnistaa puun hakemistonimen eikä näyttönimen perusteella, mikä kestää uudelleennimeämistä paremmin. Pakollinen, jos haluat nimetä puun uudelleen API:n kautta. Hakemistonimen voi selvittää komennolla `GET /api/trees/-` (`id`-kenttä).
`SEARCH_INDEX_DB_URI` | Hakuindeksin tietokanta-URL-osoite. Taustajärjestelminä sallitaan vain `sqlite` tai `postgresql`. Oletusarvo on `sqlite:///indexdir/search_index.db`, jolloin SQLite-tiedosto luodaan `indexdir`-kansioon suhteessa komentosarjan suorituspolkuun
`SEARCH_INDEX_DIR` | **Vanhentunut** (käytä sen sijaan asetusta `SEARCH_INDEX_DB_URI`). Hakuindeksin sisältävä hakemisto. Jos tämä on asetettu mutta `SEARCH_INDEX_DB_URI` ei ole asetettu, hakuindeksin URL-osoite johdetaan muodossa `sqlite:///<SEARCH_INDEX_DIR>/search_index.db`.
`STATIC_PATH` | Staattisten tiedostojen tarjoamiseen käytettävä polku (esimerkiksi staattinen verkkokäyttöliittymä)
`BASE_URL` | Perus-URL-osoite, josta API on tavoitettavissa (esimerkiksi `https://mygramps.mydomain.com/`). Tätä tarvitaan esimerkiksi oikeiden salasanan palautuslinkkien muodostamiseen. Web Push edellyttää myös julkisesti tavoitettavaa HTTPS-osoitetta; oletusarvo `http://localhost/` poistaa Web Pushin käytöstä. Kun määrität tämän asetuksen ympäristön kautta, käytä asetusta `GRAMPSWEB_BASE_URL`.
`CORS_ORIGINS` | Alkuperät, joista CORS-pyynnöt sallitaan. Oletusarvoisesti kaikki estetään. Käytä arvoa `"*"` salliaksesi pyynnöt miltä tahansa toimialueelta.
`EMAIL_HOST` | SMTP-palvelimen isäntä (esimerkiksi salasanan palautussähköpostien lähettämistä varten)
`EMAIL_PORT` | SMTP-palvelimen portti. oletusarvo on 465
`EMAIL_HOST_USER` | SMTP-palvelimen käyttäjänimi
`EMAIL_HOST_PASSWORD` | SMTP-palvelimen salasana
`EMAIL_USE_TLS` | **Vanhentunut** (käytä sen sijaan asetusta `EMAIL_USE_SSL` tai `EMAIL_USE_STARTTLS`). Totuusarvo, joka ilmaisee, käytetäänkö sähköpostien lähettämiseen TLS:ää. Oletusarvo on `True`. Kun käytät STARTTLS:ää, aseta tämän arvoksi `False` ja käytä muuta kuin porttia 25.
`EMAIL_USE_SSL` | Totuusarvo, joka ilmaisee, käytetäänkö SMTP:lle implisiittistä SSL/TLS:ää (v3.6.0+). Oletusarvo on `True`, jos asetusta `EMAIL_USE_TLS` ei ole erikseen asetettu. Käytetään tyypillisesti portin 465 kanssa.
`EMAIL_USE_STARTTLS` | Totuusarvo, joka ilmaisee, käytetäänkö eksplisiittistä STARTTLS:ää SMTP:lle (v3.6.0+). Oletusarvo on `False`. Käytetään tyypillisesti portin 587 tai 25 kanssa.
`DEFAULT_FROM_EMAIL` | Automaattisten sähköpostien lähettäjäosoite
`THUMBNAIL_CACHE_CONFIG` | Pikkukuvavälimuistin asetuksia sisältävä sanakirja. Katso mahdolliset asetukset [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/)-dokumentaatiosta.
`REQUEST_CACHE_CONFIG` | Pyyntövälimuistin asetuksia sisältävä sanakirja. Katso mahdolliset asetukset [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/)-dokumentaatiosta.
`PERSISTENT_CACHE_CONFIG` | Pysyvän välimuistin asetuksia sisältävä sanakirja, jota käytetään esimerkiksi telemetriaan. Katso mahdolliset asetukset [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/)-dokumentaatiosta.
`CELERY_CONFIG` | Celery-taustatehtäväjonon asetukset. Katso mahdolliset asetukset [Celery](https://docs.celeryq.dev/en/stable/userguide/configuration.html)-dokumentaatiosta.
`REPORT_DIR` | Väliaikainen hakemisto, johon suoritettujen Gramps-raporttien tulos tallennetaan
`EXPORT_DIR` | Väliaikainen hakemisto, johon Gramps-tietokannan viennin tulos tallennetaan
`BACKUP_DIR` | Hakemisto, johon [varmuuskopiot](../../administration/backups/) tallennetaan puukohtaiseen alihakemistoon (v3.24.0+). Jos tätä ei ole asetettu (oletus), varmuuskopioita ei voi tallentaa palvelimelle, mutta ne voidaan edelleen palauttaa ladatusta tiedostosta. Käytä pysyvää sijaintia, esimerkiksi Docker-taltiota, ja mieluiten sijaintia, joka itse varmuuskopioidaan tai synkronoidaan muualle.
`BACKUP_KEEP` | Puukohtaisesti säilytettävien varmuuskopioiden määrä; vanhemmat poistetaan, kun uusi varmuuskopio luodaan (v3.24.0+). Oletusarvo on `5`
`RATE_LIMIT_BACKUP` | Varmuuskopioiden luomisen nopeusrajoitus puuta kohden (v3.24.0+). Oletusarvo on `"10 per day"`
`RATE_LIMIT_MEDIA_ARCHIVE` | Mediatiedostoarkistojen luomisen nopeusrajoitus Vienti-sivulla. Oletusarvo on `"1 per hour"`
`REGISTRATION_DISABLED` | Jos arvo on `True`, uusien käyttäjien rekisteröinti estetään (oletus `False`). Gramps Web API 3.26:sta lähtien kirjautumissivu piilottaa tällöin myös rekisteröintilinkin.
`PROXY_FIX_X_FOR` | Gramps Webin edessä olevien luotettujen käänteisvälityspalvelinten määrä (v3.26.0+). Aseta arvoksi `1`, kun käytössä on yksi käänteisvälityspalvelin, jotta nopeusrajoituksia sovelletaan asiakaskohtaisesti eikä kaikkiin käyttäjiin yhdessä. Oletusarvo on `0`. Aseta tämä vain, jos palvelin on tavoitettavissa yksinomaan näiden välityspalvelinten kautta.
`DISABLE_TELEMETRY` | Jos arvo on `True`, tilastotelemetria poistetaan käytöstä (oletus `False`). Lisätietoja on [telemetriaa](../telemetry/) käsittelevällä sivulla.
`PILLOW_MAX_IMAGE_PIXELS` | Asettaa PIL.Image.MAX_IMAGE_PIXELS-parametrin, joka ilmaisee käsiteltävän kuvan sisältämien pikselien enimmäismäärän. Lisätietoja on [dokumentaatiossa](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS).
`MAX_THUMBNAIL_FILE_BYTES` | Asettaa pikkukuvien tiedostokoon ehdottoman enimmäisrajan. Oletusarvo on `50 * 1024 * 1024` (50 Mt). Arvon kasvattaminen voi lisätä muistin käyttöä huomattavasti ja aiheuttaa muistin loppumisesta johtuvia kaatumisia tai tietojen menetyksiä, jos suuria tiedostoja puretaan muistiin.


:::note
Kun käytät määritykseen ympäristömuuttujia, totuusarvoisten asetusten, kuten `EMAIL_USE_SSL`, on oltava merkkijono `true` tai `false` (kirjainkoko on merkitsevä!).
:::

### PostgreSQL-tietokantojen asetukset

Nämä asetukset ovat pakollisia, jos sukupuusi sijaitsevat [PostgreSQL-tietokannassa](../postgres/) SharedPostgreSQL-lisäosaa käyttäen.

Key | Description
----|-------------
`POSTGRES_USER` | Tietokantayhteyden käyttäjänimi
`POSTGRES_PASSWORD` | Tietokannan käyttäjän salasana


### Useiden puiden isännöinnin asetukset

Seuraavat asetukset liittyvät tilanteeseen, jossa [isännöit useita puita](../multi-tree/).


Key | Description
----|-------------
`MEDIA_PREFIX_TREE` | Totuusarvo, joka ilmaisee, käytetäänkö kunkin puun mediatiedostoille erillistä alikansiota. Oletusarvo on `False`, mutta usean puun käyttöönotossa on erittäin suositeltavaa käyttää arvoa `True`
`NEW_DB_BACKEND` | Uusille sukupuille käytettävä tietokantataustajärjestelmä. Arvon on oltava joko `sqlite` tai `sharedpostgresql`. Oletusarvo on `sqlite`. Arvo `postgresql` hyväksytään edelleen, mutta se on vanhentunut, koska PostgreSQL-taustajärjestelmä poistetaan Gramps Web API 4.0:ssa.
`POSTGRES_HOST` | Uusien puiden luomiseen käytettävän PostgreSQL-palvelimen isäntänimi, kun käytössä on usean puun käyttöönotto SharedPostgreSQL-taustajärjestelmällä
`POSTGRES_PORT` | Uusien puiden luomiseen käytettävän PostgreSQL-palvelimen portti, kun käytössä on usean puun käyttöönotto SharedPostgreSQL-taustajärjestelmällä


### OIDC-todennuksen asetukset

Näitä asetuksia tarvitaan, jos haluat käyttää OpenID Connect (OIDC) -todennusta ulkoisten palveluntarjoajien kanssa. Katso yksityiskohtaiset käyttöönotto-ohjeet ja esimerkit kohdasta [OIDC-todennus](../oidc/).

Key | Description
----|-------------
`OIDC_ENABLED` | Totuusarvo, joka ilmaisee, otetaanko OIDC-todennus käyttöön. Oletusarvo on `False`.
`OIDC_ISSUER` | OIDC-palveluntarjoajan myöntäjän URL-osoite (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_CLIENT_ID` | OAuth-asiakastunnus (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_CLIENT_SECRET` | OAuth-asiakkaan salaisuus (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_NAME` | Palveluntarjoajan mukautettu näyttönimi. Oletusarvo on ”OIDC”
`OIDC_SCOPES` | OAuth-scope-alueet. Oletusarvo on ”openid email profile”
`OIDC_USERNAME_CLAIM` | Käyttäjänimeen käytettävä claim. Oletusarvo on ”preferred_username”
`OIDC_OPENID_CONFIG_URL` | Valinnainen: OpenID Connect -määrityksen päätepisteen URL-osoite (jos standardin `/.well-known/openid-configuration` sijaan käytetään muuta)
`OIDC_PKCE` | Totuusarvo, joka ilmaisee, käytetäänkö PKCE:tä. Jos tätä ei ole asetettu, PKCE:tä käytetään, kun palveluntarjoajan discovery-asiakirja ilmoittaa `S256`. Katso [PKCE](../oidc/#pkce)
`OIDC_DISABLE_LOCAL_AUTH` | Totuusarvo, joka ilmaisee, poistetaanko paikallinen käyttäjänimi-/salasanatodennus käytöstä. Oletusarvo on `False`
`OIDC_AUTO_REDIRECT` | Totuusarvo, joka ilmaisee, ohjataanko käyttäjä automaattisesti OIDC:hen, kun vain yksi palveluntarjoaja on määritetty. Oletusarvo on `False`
`OIDC_ALLOWED_REDIRECT_URIS` | `https`-URI-osoitteiden luettelo, joissa natiivisovellukset voivat vastaanottaa kirjautumistuloksen (v3.26.0+); asetetaan ympäristömuuttujassa JSON-luettelona. Oletusarvoisesti tyhjä. Tarvitaan vain, jos natiivisovelluksen dokumentaatio pyytää sitä. Katso [natiivisovellukset](../oidc/#native-apps)

#### Sisäänrakennetut OIDC-palveluntarjoajat

Käytä sisäänrakennetuilla palveluntarjoajilla (Google, Microsoft) seuraavia asetuksia:

Key | Description
----|-------------
`OIDC_GOOGLE_CLIENT_ID` | Google OAuth -asiakastunnus
`OIDC_GOOGLE_CLIENT_SECRET` | Google OAuth -asiakkaan salaisuus
`OIDC_MICROSOFT_CLIENT_ID` | Microsoft OAuth -asiakastunnus
`OIDC_MICROSOFT_CLIENT_SECRET` | Microsoft OAuth -asiakkaan salaisuus
`OIDC_GOOGLE_PKCE` | Googlen PKCE-asetus, katso [PKCE](../oidc/#pkce)
`OIDC_MICROSOFT_PKCE` | Microsoftin PKCE-asetus, katso [PKCE](../oidc/#pkce)

#### OIDC-roolien yhdistäminen

Näiden asetusten avulla voit yhdistää identiteetintarjoajasi OIDC-ryhmät/roolit Gramps Webin käyttäjärooleihin:

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | OIDC-tunnuksen claim-nimi, joka sisältää käyttäjän ryhmät/roolit. Oletusarvo on ”groups”
`OIDC_GROUP_ADMIN` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Admin”-rooliin
`OIDC_GROUP_OWNER` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Owner”-rooliin
`OIDC_GROUP_EDITOR` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Editor”-rooliin
`OIDC_GROUP_CONTRIBUTOR` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Contributor”-rooliin
`OIDC_GROUP_MEMBER` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Member”-rooliin
`OIDC_GROUP_GUEST` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Guest”-rooliin

### Vain tekoälyominaisuuksien asetukset

Näitä asetuksia tarvitaan, jos haluat käyttää tekoälykeskustelua. Lisätietoja on kohdassa [Tekoälykeskustelun määrittäminen](../chat/).

:::note
Semanttiseen hakuun tarkoitetut asetukset `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ja `VECTOR_EMBEDDING_API_KEY` ohitetaan Gramps Web API 3.25:stä lähtien, koska kyseinen versio poisti semanttisen haun. Tekoälykeskustelu tarvitsee vain asetuksen `LLM_MODEL`.
:::

Key | Description
----|-------------
`LLM_BASE_URL` | OpenAI-yhteensopivan keskustelu-API:n perus-URL-osoite. Oletusarvo on `None`, jolloin käytetään OpenAI APIa.
`LLM_MODEL` | OpenAI-yhteensopivassa keskustelu-API:ssa käytettävä malli. Jos tätä ei ole asetettu (oletus), keskustelu on poistettu käytöstä. Versiosta v3.6.0 lähtien tekoälyavustaja käyttää Pydantic AI:ta, joka tukee työkalukutsuja.
`LLM_MAX_OUTPUT_TOKENS` | Mallin yhdessä vastauksessa tuottamien tunnisteiden enimmäismäärä. Oletusarvoisesti tätä ei ole asetettu, jolloin raja määräytyy mallipalvelimen mukaan. Hyödyllinen mallipalvelimille, joilla ei ole omaa rajaa ja joiden vastaus voisi muuten jatkua loputtomiin.
`LLM_MAX_CONTEXT_LENGTH` | LLM:lle toimitettavan sukupuun kontekstin merkkiraja. Oletusarvo on 50000.
`LLM_SYSTEM_PROMPT` | LLM-keskusteluavustajan mukautettu järjestelmäkehote (v3.6.0+). Jos tätä ei ole asetettu, käytetään oletuskehotetta, joka on optimoitu sukututkimukseen.
`LLM_VISION` | Totuusarvo, joka ilmaisee, voivatko käyttäjät liittää kysymyksiinsä kuvia (v3.26.0+). Ota tämä käyttöön vain, jos malli hyväksyy kuvia. Oletusarvo on `False`. Katso [kuvat kysymyksissä](../chat/#images-in-questions)
`LLM_ALLOW_WRITE_PROPOSALS` | Totuusarvo, joka ilmaisee, voiko avustaja ehdottaa puuhun muutoksia käyttäjien tarkistettaviksi ja sovellettaviksi (v3.26.0+). Oletusarvo on `False`. Katso [avustajan ehdottamien muutosten salliminen](../chat/#letting-the-assistant-propose-changes)


## Esimerkkimääritystiedosto

Tuotantokäyttöön tarkoitettu vähimmäismääritystiedosto voisi näyttää tältä:
```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"
EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Use implicit SSL for port 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # your SMTP password
DEFAULT_FROM_EMAIL="gramps@example.com"
```
