---
title: Palvelimen määritys
description: Gramps Web -palvelimen määrittäminen määritystiedoston tai ympäristömuuttujien avulla sekä kaikkien asetusten luettelo ja esimerkki.
---

Oletusarvoista Docker-levykuvaa käytettäessä kaikki tarvittavat määritykset voidaan tehdä selaimessa. Käyttöönotosta riippuen palvelimen määrityksiä voi kuitenkin olla tarpeen mukauttaa.

Tällä sivulla luetellaan kaikki tavat muuttaa määrityksiä sekä kaikki olemassa olevat määritysasetukset.


## Määritystiedosto vs. ympäristömuuttujat

Asetuksia voi määrittää joko määritystiedoston tai ympäristömuuttujien avulla.

Kun käytät [Docker Composeen perustuvaa käyttöönottoa](../deployment/), voit sisällyttää määritystiedoston lisäämällä seuraavan luettelokohdan `volumes:`-avaimen alle `grampsweb:`-lohkossa:

```yaml
      - /path/to/config.cfg:/app/config/config.cfg
```
jossa `/path/to/config.cfg` on määritystiedoston polku palvelimesi tiedostojärjestelmässä (oikeanpuoleinen arvo viittaa säilössä olevaan polkuun, eikä sitä saa muuttaa).

Kun käytät ympäristömuuttujia,

- lisää jokaisen asetuksen nimen eteen etuliite `GRAMPSWEB_` ympäristömuuttujan nimen muodostamiseksi
- Käytä sisäkkäisten sanakirja-asetusten kohdalla kahta alaviivaa, esimerkiksi `GRAMPSWEB_THUMBNAIL_CACHE_CONFIG__CACHE_DEFAULT_TIMEOUT` määrittää määritysasetuksen `THUMBNAIL_CACHE_CONFIG['CACHE_DEFAULT_TIMEOUT']` arvon

Huomaa, että ympäristön kautta määritetyt määritysasetukset ovat etusijalla määritystiedoston asetuksiin nähden. Jos molemmat ovat käytössä, ympäristömuuttuja ”voittaa”.

:::caution[Etuliitteettömät ympäristömuuttujat ovat vanhentuneita]
Historiallisista syistä muutamat asetukset – `TREE`, `SECRET_KEY`, `USER_DB_URI`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `MEDIA_BASE_DIR`, `SEARCH_INDEX_DIR`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `BASE_URL` ja `STATIC_PATH` – voidaan edelleen määrittää ympäristömuuttujalla *ilman* `GRAMPSWEB_`-etuliitettä. Tämä on vanhentunutta, siitä kirjataan varoitus käynnistyksen yhteydessä, ja sen käyttö lakkaa toimimasta tulevassa versiossa. Käytä aina etuliitteellistä muotoa, esimerkiksi `GRAMPSWEB_TREE` muuttujan `TREE` sijaan.

Huomaa, että tämä koskee vain ympäristömuuttujia. Määritystiedostossa asetusten nimet ovat aina ilman etuliitettä.
:::

:::tip[Vanhentuneiden asetusten tarkistaminen]
Vanhentuneet määritysasetukset, joihin palvelimesi edelleen tukeutuu – kuten etuliitteettömät ympäristömuuttujat, `SEARCH_INDEX_DIR` tai `EMAIL_USE_TLS` – kirjataan varoituksina käynnistyksen yhteydessä. Gramps Web API:n versiosta 3.22 alkaen ne luetellaan myös korvaavan asetuksen ja tuen poistavan version kanssa **Järjestelmätiedot**-sivun yläosassa (sivulle pääsee yläpalkin käyttäjäkuvakkeesta), kun olet kirjautunut järjestelmänvalvojana.

Myös vanhempien versioiden ensimmäisen käynnistyksen ohjatun toiminnon tietokantaan tallentamat sähköpostiasetukset ja perus-URL-osoite luetellaan siellä. Määritä ne määrityksissä tallennettujen arvojen mukaisesti; varoitus poistuu, kun arvot vastaavat toisiaan.
:::

## Olemassa olevat määritysasetukset
Seuraavat määritysasetukset ovat käytettävissä.

### Pakolliset asetukset

Avain | Kuvaus
----|-------------
`TREE` | Käytettävän sukupuun tietokannan nimi. Näytä käytettävissä olevat sukupuut komennolla `gramps -l`. Jos tämännimistä sukupuuta ei ole olemassa, luodaan uusi tyhjä sukupuu.
`SECRET_KEY` | Flaskin salainen avain. Salaisuutta ei saa jakaa julkisesti. Sen muuttaminen mitätöi kaikki käyttöoikeustunnukset.
`USER_DB_URI` | Käyttäjätietokannan tietokannan URL-osoite. Kaikki SQLAlchemyn kanssa yhteensopivat URL-osoitteet ovat sallittuja.
`CELERY_CONFIG` | Celeryn taustatehtäväjonon asetukset. Pakollinen tuotannossa yhdessä käynnissä olevan Celery-työntekijän kanssa; ilman tätä pitkät tehtävät estävät palvelinta ja ne voidaan lopettaa ennen valmistumista. Voidaan jättää pois vain kehitystä tai Gramps Webin kokeilemista varten. Määritä vähintään `GRAMPSWEB_CELERY_CONFIG__broker_url` ja `GRAMPSWEB_CELERY_CONFIG__result_backend`, esimerkiksi arvoksi `redis://grampsweb_redis:6379/0`. Katso kaikki asetukset kohdasta [Celery](https://docs.celeryq.dev/en/stable/userguide/configuration.html).

:::note
Voit luoda turvallisen salaisen avaimen esimerkiksi komennolla

```
python3 -c "import secrets;print(secrets.token_urlsafe(32))"
```
:::

### Valinnaiset asetukset

Avain | Kuvaus
----|-------------
`MEDIA_BASE_DIR` | Mediatiedostojen perushakemistona käytettävä polku, joka ohittaa Grampsissa määritetyn median perushakemiston. [S3](../s3/)ia käytettäessä muodon on oltava `s3://<bucket_name>`
`TREE_ID` | Yksittäisen sukupuun tilassa käytettävän sukupuun tietokannan hakemiston nimi (kun `TREE`-asetuksena ei ole `*`). Kun tämä on määritetty, palvelin tunnistaa sukupuun hakemiston nimen eikä näyttönimen perusteella, mikä kestää paremmin uudelleennimeämistä. Pakollinen, jos haluat nimetä sukupuun uudelleen API:n kautta. Hakemiston nimi löytyy kutsulla `GET /api/trees/-` (`id`-kenttä).
`SEARCH_INDEX_DB_URI` | Hakuindeksin tietokannan URL-osoite. Taustajärjestelmänä sallitaan vain `sqlite` tai `postgresql`. Oletusarvo on `sqlite:///indexdir/search_index.db`, jolloin SQLite-tiedosto luodaan `indexdir`-kansioon suhteessa komentosarjan suorituspolkuun
`SEARCH_INDEX_DIR` | **Vanhentunut** (käytä sen sijaan asetusta `SEARCH_INDEX_DB_URI`). Hakuindeksin sisältävä hakemisto. Jos tämä on määritetty eikä `SEARCH_INDEX_DB_URI`-asetusta ole määritetty, hakuindeksin URL-osoite johdetaan muodossa `sqlite:///<SEARCH_INDEX_DIR>/search_index.db`.
`STATIC_PATH` | Staattisten tiedostojen tarjoamiseen käytettävä polku (esimerkiksi staattinen web-käyttöliittymä)
`BASE_URL` | Perus-URL-osoite, josta API on saavutettavissa (esimerkiksi `https://mygramps.mydomain.com/`). Tätä tarvitaan esimerkiksi oikeiden salasanan palautuslinkkien muodostamiseen. Web Push edellyttää myös julkisesti saavutettavaa HTTPS-URL-osoitetta; oletusarvo `http://localhost/` poistaa Web Pushin käytöstä. Kun määrität tämän asetuksen ympäristön kautta, käytä asetusta `GRAMPSWEB_BASE_URL`.
`CORS_ORIGINS` | Alkuperät, joista CORS-pyynnöt sallitaan. Oletusarvoisesti kaikki estetään. Käytä arvoa `"*"` salliaksesi pyynnöt mistä tahansa toimialueesta.
`EMAIL_HOST` | SMTP-palvelimen isäntä (esimerkiksi salasanan palautussähköpostien lähettämistä varten)
`EMAIL_PORT` | SMTP-palvelimen portti. oletusarvo on 465
`EMAIL_HOST_USER` | SMTP-palvelimen käyttäjänimi
`EMAIL_HOST_PASSWORD` | SMTP-palvelimen salasana
`EMAIL_USE_TLS` | **Vanhentunut** (käytä sen sijaan asetusta `EMAIL_USE_SSL` tai `EMAIL_USE_STARTTLS`). Totuusarvo, joka määrittää, käytetäänkö sähköpostien lähettämiseen TLS:ää. Oletusarvo on `True`. Kun käytät STARTTLS:ää, aseta tämän arvoksi `False` ja käytä muuta porttia kuin 25.
`EMAIL_USE_SSL` | Totuusarvo, joka määrittää, käytetäänkö SMTP:ssä implisiittistä SSL/TLS:ää (v3.6.0+). Oletusarvo on `True`, jos asetusta `EMAIL_USE_TLS` ei ole määritetty eksplisiittisesti. Käytetään yleensä portin 465 kanssa.
`EMAIL_USE_STARTTLS` | Totuusarvo, joka määrittää, käytetäänkö eksplisiittistä STARTTLS:ää (v3.6.0+). Oletusarvo on `False`. Käytetään yleensä portin 587 tai 25 kanssa.
`DEFAULT_FROM_EMAIL` | Automaattisten sähköpostien ”Lähettäjä”-osoite
`WELCOME_LINK_EXPIRY_DAYS` | Päivien määrä, jonka ajan uuden käyttäjän [tervetulosähköpostin](../../administration/users/#invite-users) linkki on voimassa (v3.27.0+). Oletusarvo on `7`
`THUMBNAIL_CACHE_CONFIG` | Pienoiskuvavälimuistin asetukset sisältävä sanakirja. Katso mahdolliset asetukset kohdasta [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/).
`REQUEST_CACHE_CONFIG` | Pyyntövälimuistin asetukset sisältävä sanakirja. Katso mahdolliset asetukset kohdasta [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/).
`PERSISTENT_CACHE_CONFIG` | Pysyvän välimuistin, jota käytetään esimerkiksi telemetriaan, asetukset sisältävä sanakirja. Katso mahdolliset asetukset kohdasta [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/).
`REPORT_DIR` | Väliaikainen hakemisto, johon suoritettavien Gramps-raporttien tulosteet tallennetaan
`EXPORT_DIR` | Väliaikainen hakemisto, johon Gramps-tietokannan viennin tulosteet tallennetaan
`BACKUP_DIR` | Hakemisto, johon [varmuuskopiot](../../administration/backups/) tallennetaan sukupuukohtaiseen alihakemistoon (v3.24.0+). Jos tätä ei ole määritetty (oletus), varmuuskopioita ei voi tallentaa palvelimelle, mutta ne voidaan edelleen palauttaa ladatusta tiedostosta. Käytä pysyvää sijaintia, kuten Docker-taltiota, ja mieluiten sijaintia, joka itsessään varmuuskopioidaan tai synkronoidaan muualle.
`BACKUP_KEEP` | Sukupuukohtaisesti säilytettävien tallennettujen varmuuskopioiden määrä; vanhemmat poistetaan, kun uusi varmuuskopio luodaan (v3.24.0+). Oletusarvo on `5`
`RATE_LIMIT_BACKUP` | Varmuuskopioiden luomisen nopeusrajoitus sukupuuta kohti (v3.24.0+). Oletusarvo on `"10 per day"`
`RATE_LIMIT_MEDIA_ARCHIVE` | Media-arkistojen luomisen nopeusrajoitus Vienti-sivulla. Oletusarvo on `"1 per hour"`
`REGISTRATION_DISABLED` | Jos arvo on `True`, uusien käyttäjien rekisteröinti estetään (oletus `False`). Gramps Web API:n versiosta 3.26 alkaen kirjautumissivulla piilotetaan tällöin myös rekisteröitymislinkki.
`PROXY_FIX_X_FOR` | Gramps Webin edessä olevien luotettujen käänteisvälityspalvelinten määrä (v3.26.0+). Aseta arvoksi `1`, jos yhden käänteisvälityspalvelimen takana, jotta nopeusrajoitukset koskevat asiakkaita yksittäin eivätkä kaikkia käyttäjiä yhdessä. Oletusarvo on `0`. Määritä tämä vain, jos palvelin on saavutettavissa yksinomaan näiden välityspalvelinten kautta.
`DISABLE_TELEMETRY` | Jos arvo on `True`, tilastotelemetria poistetaan käytöstä (oletus `False`). Lisätietoja on kohdassa [telemetria](../telemetry/).
`PILLOW_MAX_IMAGE_PIXELS` | Määrittää PIL.Image.MAX_IMAGE_PIXELS-parametrin, joka ilmaisee käsiteltävän kuvan sisältämien pikselien enimmäismäärän. Lisätietoja on [ohjeissa](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS).
`MAX_THUMBNAIL_FILE_BYTES` | Määrittää pienoiskuvien tiedostokoon ehdottoman enimmäisarvon. Oletusarvo on `50 * 1024 * 1024` (50 Mt). Sen suurentaminen voi kasvattaa muistin käyttöä huomattavasti ja aiheuttaa muistin loppumisesta johtuvia kaatumisia tai tietojen menetyksiä, jos suuria tiedostoja puretaan muistiin.


:::note
Kun käytät ympäristömuuttujia määrityksiin, totuusarvoisten asetusten, kuten `EMAIL_USE_SSL`, on oltava merkkijono `true` tai `false` (kirjainkoko on merkitsevä!).
:::

### PostgreSQL-tietokantojen asetukset

Nämä asetukset ovat pakollisia, jos sukupuusi sijaitsevat [PostgreSQL-tietokannassa](../postgres/) SharedPostgreSQL-lisäosaa käyttäen.

Avain | Kuvaus
----|-------------
`POSTGRES_USER` | Tietokantayhteyden käyttäjänimi
`POSTGRES_PASSWORD` | Tietokantakäyttäjän salasana


### Useiden sukupuiden isännöinnin kannalta merkitykselliset asetukset

Seuraavat asetukset ovat merkityksellisiä, kun [isännöit useita sukupuita](../multi-tree/).


Avain | Kuvaus
----|-------------
`MEDIA_PREFIX_TREE` | Totuusarvo, joka määrittää, käytetäänkö kunkin sukupuun mediatiedostoille erillistä alikansiota. Oletusarvo on `False`, mutta usean sukupuun käyttöönotossa on erittäin suositeltavaa käyttää arvoa `True`
`NEW_DB_BACKEND` | Uusille sukupuille käytettävä tietokantataustajärjestelmä. Arvon on oltava joko `sqlite` tai `sharedpostgresql`. Oletusarvo on `sqlite`. Arvo `postgresql` hyväksytään edelleen, mutta se on vanhentunut, koska PostgreSQL-taustajärjestelmä poistetaan Gramps Web API:n versiossa 4.0.
`POSTGRES_HOST` | Uusien sukupuiden luomiseen käytettävän PostgreSQL-palvelimen isäntänimi käytettäessä usean sukupuun käyttöönottoa SharedPostgreSQL-taustajärjestelmällä
`POSTGRES_PORT` | Uusien sukupuiden luomiseen käytettävän PostgreSQL-palvelimen portti käytettäessä usean sukupuun käyttöönottoa SharedPostgreSQL-taustajärjestelmällä


### OIDC-todennuksen asetukset

Näitä asetuksia tarvitaan, jos haluat käyttää OpenID Connect (OIDC) -todennusta ulkoisten palveluntarjoajien kanssa. Yksityiskohtaiset käyttöönotto-ohjeet ja esimerkit ovat kohdassa [OIDC-todennus](../oidc/).

Avain | Kuvaus
----|-------------
`OIDC_ENABLED` | Totuusarvo, joka määrittää, otetaanko OIDC-todennus käyttöön. Oletusarvo on `False`.
`OIDC_ISSUER` | OIDC-palveluntarjoajan myöntäjän URL-osoite (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_CLIENT_ID` | OAuth-asiakastunnus (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_CLIENT_SECRET` | OAuth-asiakassalaisuus (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_NAME` | Palveluntarjoajan mukautettu näyttönimi. Oletusarvo on "OIDC"
`OIDC_SCOPES` | OAuth-laajuudet. Oletusarvo on "openid email profile"
`OIDC_USERNAME_CLAIM` | Käyttäjänimeen käytettävä claim. Oletusarvo on "preferred_username"
`OIDC_OPENID_CONFIG_URL` | Valinnainen: OpenID Connect -määrityksen päätepisteen URL-osoite (jos standardin `/.well-known/openid-configuration` sijaan käytetään muuta)
`OIDC_PKCE` | Totuusarvo, joka määrittää, käytetäänkö PKCE:tä. Jos tätä ei ole määritetty, PKCE:tä käytetään, kun palveluntarjoajan discovery-asiakirjassa luetellaan `S256`. Katso [PKCE](../oidc/#pkce)
`OIDC_DISABLE_LOCAL_AUTH` | Totuusarvo, joka määrittää, poistetaanko paikallinen käyttäjänimi-/salasanatodennus käytöstä. Oletusarvo on `False`
`OIDC_AUTO_REDIRECT` | Totuusarvo, joka määrittää, ohjataanko käyttäjä automaattisesti OIDC:hen, kun vain yksi palveluntarjoaja on määritetty. Oletusarvo on `False`
`OIDC_ALLOWED_REDIRECT_URIS` | Luettelo `https`-URI-osoitteista, joissa natiivisovellukset voivat vastaanottaa kirjautumistuloksen (v3.26.0+); määritetään ympäristömuuttujassa JSON-luettelona. Oletusarvoisesti tyhjä. Tarvitaan vain, jos natiivisovelluksen ohjeissa sitä pyydetään. Katso [natiivisovellukset](../oidc/#native-apps)

#### Sisäänrakennetut OIDC-palveluntarjoajat

Käytä sisäänrakennetuilla palveluntarjoajilla (Google, Microsoft) seuraavia asetuksia:

Avain | Kuvaus
----|-------------
`OIDC_GOOGLE_CLIENT_ID` | Google OAuth -asiakastunnus
`OIDC_GOOGLE_CLIENT_SECRET` | Google OAuth -asiakassalaisuus
`OIDC_MICROSOFT_CLIENT_ID` | Microsoft OAuth -asiakastunnus
`OIDC_MICROSOFT_CLIENT_SECRET` | Microsoft OAuth -asiakassalaisuus
`OIDC_GOOGLE_PKCE` | Googlen PKCE-asetus, katso [PKCE](../oidc/#pkce)
`OIDC_MICROSOFT_PKCE` | Microsoftin PKCE-asetus, katso [PKCE](../oidc/#pkce)

#### OIDC-roolien yhdistäminen

Näiden asetusten avulla voit yhdistää identiteetintarjoajasi OIDC-ryhmät/roolit Gramps Webin käyttäjärooleihin:

Avain | Kuvaus
----|-------------
`OIDC_ROLE_CLAIM` | OIDC-tunnuksen claim-nimi, joka sisältää käyttäjän ryhmät/roolit. Oletusarvo on "groups"
`OIDC_GROUP_ADMIN` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Admin”-rooliin
`OIDC_GROUP_OWNER` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Owner”-rooliin
`OIDC_GROUP_EDITOR` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Editor”-rooliin
`OIDC_GROUP_CONTRIBUTOR` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Contributor”-rooliin
`OIDC_GROUP_MEMBER` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Member”-rooliin
`OIDC_GROUP_GUEST` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Guest”-rooliin

### Vain tekoälyominaisuuksien asetukset

Näitä asetuksia tarvitaan, jos haluat käyttää tekoälykeskustelua. Lisätietoja on kohdassa [Tekoälykeskustelun määrittäminen](../chat/).

:::note
Semanttiseen hakuun tarkoitetut asetukset `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ja `VECTOR_EMBEDDING_API_KEY` ohitetaan Gramps Web API:n versiosta 3.25 alkaen, jossa semanttinen haku poistettiin. Tekoälykeskustelu tarvitsee vain asetuksen `LLM_MODEL`.
:::

Avain | Kuvaus
----|-------------
`LLM_BASE_URL` | OpenAI-yhteensopivan keskustelu-API:n perus-URL-osoite. Oletusarvo on `None`, jolloin käytetään OpenAI API:a.
`LLM_MODEL` | OpenAI-yhteensopivalle keskustelu-API:lle käytettävä malli. Jos tätä ei ole määritetty (oletus), keskustelu on poistettu käytöstä. Versiosta v3.6.0 alkaen tekoälyavustaja käyttää Pydantic AI:ta työkalukutsutoiminnoilla.
`LLM_MAX_OUTPUT_TOKENS` | Suurin tunnusten määrä, jonka malli voi luoda yhdessä vastauksessa. Oletusarvoisesti määrittämätön, jolloin rajoitus jää mallipalvelimen määritettäväksi. Hyödyllinen mallipalvelimille, joilla ei ole omaa rajoitusta ja joiden vastaus voisi muuten jatkua loputtomiin.
`LLM_MAX_REQUESTS` | Yhden kysymyksen mallille tehtävien pyyntöjen enimmäismäärä. Oletusarvo on 15. Katso [Kysymyskohtaiset rajat](../chat/#limits-per-question)
`LLM_MAX_TOKENS` | Yhden kysymyksen kaikkien pyyntöjen yhteensä käyttämien tunnusten enimmäismäärä, syöte ja tuloste mukaan lukien. Oletusarvo on 200000. Katso [Kysymyskohtaiset rajat](../chat/#limits-per-question)
`LLM_MAX_CONTEXT_LENGTH` | LLM:lle toimitettavan sukupuun kontekstin merkkiraja. Oletusarvo on 50000.
`LLM_SYSTEM_PROMPT` | LLM-keskusteluavustajan mukautettu järjestelmäkehote (v3.6.0+). Jos tätä ei ole määritetty, käytetään oletuskehotetta, joka on optimoitu sukututkimukseen.
`LLM_VISION` | Totuusarvo, joka määrittää, voivatko käyttäjät liittää kuvia kysymyksiinsä (v3.26.0+). Ota tämä käyttöön vain, jos malli hyväksyy kuvia. Oletusarvo on `False`. Katso [Kuvat kysymyksissä](../chat/#images-in-questions)
`LLM_ALLOW_WRITE_PROPOSALS` | Totuusarvo, joka määrittää, voiko avustaja ehdottaa sukupuuhun muutoksia käyttäjien tarkistettaviksi ja sovellettaviksi (v3.26.0+). Oletusarvo on `False`. Katso [Avustajan ehdottamien muutosten salliminen](../chat/#letting-the-assistant-propose-changes)
`LLM_DOCS_URL` | Sen dokumentaation hakemiston URL-osoite, jota avustaja lukee vastatakseen itse Gramps Webiä koskeviin kysymyksiin (v3.27.0+). Oletusarvo on `https://www.grampsweb.org/llms.txt`. Aseta arvoksi tyhjä merkkijono poistaaksesi dokumentaatiotyökalun käytöstä. Katso [Gramps Webiä koskevat kysymykset](../chat/#questions-about-gramps-web)


## Esimerkkimääritystiedosto

Tuotantokäyttöön tarkoitettu vähimmäismääritystiedosto voisi näyttää tältä:
```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # salainen avaimesi
USER_DB_URI="sqlite:////path/to/users.sqlite"
EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Käytä implisiittistä SSL:ää portille 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # SMTP-salasanasi
DEFAULT_FROM_EMAIL="gramps@example.com"
```
