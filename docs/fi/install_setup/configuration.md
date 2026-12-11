---
title: Palvelimen määritys
description: Gramps Web -palvelimen määritys määritystiedoston tai ympäristömuuttujien avulla sekä kaikkien asetusten luettelo ja esimerkki.
---

Oletusarvoista Docker-levykuvaa käytettäessä kaikki tarvittavat määritykset voidaan tehdä selaimella. Käyttöönotosta riippuen palvelimen määrityksiä voi kuitenkin olla tarpeen mukauttaa.

Tällä sivulla luetellaan kaikki määritysten muuttamiseen käytettävissä olevat menetelmät ja kaikki olemassa olevat määritysasetukset.


## Määritystiedosto vai ympäristömuuttujat

Asetukset voidaan määrittää joko määritystiedoston tai ympäristömuuttujien avulla.

Kun käytät [Docker Compose -pohjaista käyttöönottoa](../deployment/), voit sisällyttää määritystiedoston lisäämällä seuraavan luettelokohdan `volumes:`-avaimen alle `grampsweb:`-lohkossa:

```yaml
      - /path/to/config.cfg:/app/config/config.cfg
```
jossa `/path/to/config.cfg` on määritystiedoston polku palvelimesi tiedostojärjestelmässä (oikeanpuoleinen osa viittaa säilön polkuun, eikä sitä saa muuttaa).

Kun käytät ympäristömuuttujia,

- lisää jokaisen asetuksen nimen eteen etuliite `GRAMPSWEB_` saadaksesi ympäristömuuttujan nimen
- Käytä sisäkkäisille sanakirja-asetuksille kahta alaviivaa, esimerkiksi `GRAMPSWEB_THUMBNAIL_CACHE_CONFIG__CACHE_DEFAULT_TIMEOUT` asettaa `THUMBNAIL_CACHE_CONFIG['CACHE_DEFAULT_TIMEOUT']`-määritysasetuksen arvon

Huomaa, että ympäristön kautta asetetut määritysasetukset ovat etusijalla määritystiedostossa oleviin nähden. Jos molemmat ovat käytössä, ympäristömuuttuja ”voittaa”.

:::caution[Etuliitteettömät ympäristömuuttujat ovat vanhentuneita]
Historiallisista syistä muutamat asetukset – `TREE`, `SECRET_KEY`, `USER_DB_URI`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `MEDIA_BASE_DIR`, `SEARCH_INDEX_DIR`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `BASE_URL` ja `STATIC_PATH` – voidaan edelleen asettaa ympäristömuuttujalla *ilman* `GRAMPSWEB_`-etuliitettä. Tämä on vanhentunutta, aiheuttaa käynnistyksen yhteydessä varoituksen ja lakkaa toimimasta tulevassa julkaisussa. Käytä aina etuliitteellistä muotoa, esimerkiksi `GRAMPSWEB_TREE` muuttujan `TREE` sijaan.

Huomaa, että tämä koskee vain ympäristömuuttujia. Määritystiedostossa asetusten nimet ovat aina ilman etuliitettä.
:::

:::tip[Vanhentuneiden asetusten tarkistaminen]
Vanhentuneet määritysasetukset, joihin palvelimesi edelleen tukeutuu – kuten etuliitteettömät ympäristömuuttujat, `SEARCH_INDEX_DIR` tai `EMAIL_USE_TLS` – kirjataan varoituksina käynnistyksen yhteydessä. Gramps Web API:n versiosta 3.22 alkaen ne luetellaan myös korvaavan asetuksen ja tuen poistavan version kanssa **Järjestelmätiedot**-sivun yläosassa (sivulle pääsee yläpalkin käyttäjäkuvakkeesta), kun olet kirjautunut järjestelmänvalvojana.

Myös vanhempien versioiden ensimmäisen käyttökerran ohjatun toiminnon tietokantaan tallentamat sähköpostiasetukset ja perus-URL-osoite luetellaan siellä. Aseta ne määritykseesi tallennettujen arvojen mukaisesti; varoitus katoaa, kun arvot vastaavat toisiaan.
:::

## Olemassa olevat määritysasetukset
Seuraavat määritysasetukset ovat käytettävissä.

### Pakolliset asetukset

Avain | Kuvaus
----|-------------
`TREE` | Käytettävän sukupuun tietokannan nimi. Näytä käytettävissä olevat sukupuut komennolla `gramps -l`. Jos tämännimistä sukupuuta ei ole, luodaan uusi tyhjä sukupuu.
`SECRET_KEY` | Flaskin salainen avain. Salaisuutta ei saa jakaa julkisesti. Sen muuttaminen mitätöi kaikki käyttöoikeustunnukset.
`USER_DB_URI` | Käyttäjätietokannan tietokanta-URL-osoite. Kaikki SQLAlchemyn kanssa yhteensopivat URL-osoitteet ovat sallittuja.

:::note
Voit luoda turvallisen salaisen avaimen esimerkiksi seuraavalla komennolla

```
python3 -c "import secrets;print(secrets.token_urlsafe(32))"
```
:::

### Valinnaiset asetukset

Avain | Kuvaus
----|-------------
`MEDIA_BASE_DIR` | Mediatiedostojen perushakemistona käytettävä polku, joka ohittaa Grampsissa asetetun median perushakemiston. [S3:a](../s3/) käytettäessä muodon on oltava `s3://<bucket_name>`
`TREE_ID` | Yksittäisen sukupuun tilassa käytettävän sukupuun tietokannan hakemiston nimi (kun `TREE`-asetuksena ei ole `*`). Kun tämä on asetettu, palvelin tunnistaa sukupuun hakemistonimen eikä näyttönimen perusteella, mikä kestää uudelleennimeämistä paremmin. Pakollinen, jos haluat nimetä sukupuun uudelleen API:n kautta. Hakemiston nimi löytyy pyynnön `GET /api/trees/-` `id`-kentästä.
`SEARCH_INDEX_DB_URI` | Hakuindeksin tietokanta-URL-osoite. Taustajärjestelminä sallitaan vain `sqlite` tai `postgresql`. Oletusarvo on `sqlite:///indexdir/search_index.db`, jolloin SQLite-tiedosto luodaan `indexdir`-kansioon suhteessa komentosarjan suorituspolkuun.
`SEARCH_INDEX_DIR` | **Vanhentunut** (käytä sen sijaan asetusta `SEARCH_INDEX_DB_URI`). Hakuindeksin sisältävä hakemisto. Jos tämä on asetettu mutta `SEARCH_INDEX_DB_URI` ei ole, hakuindeksin URL-osoite johdetaan muodossa `sqlite:///<SEARCH_INDEX_DIR>/search_index.db`.
`STATIC_PATH` | Staattisten tiedostojen tarjoamiseen käytettävä polku (esimerkiksi staattinen verkkokäyttöliittymä)
`BASE_URL` | Perus-URL-osoite, josta API on käytettävissä (esimerkiksi `https://mygramps.mydomain.com/`). Tätä tarvitaan esimerkiksi oikeiden salasanan palautuslinkkien muodostamiseen. Web Push edellyttää myös julkisesti saavutettavaa HTTPS-osoitetta; oletusarvo `http://localhost/` poistaa Web Pushin käytöstä. Kun määrität tämän asetuksen ympäristön kautta, käytä asetusta `GRAMPSWEB_BASE_URL`.
`CORS_ORIGINS` | Alkuperät, joista CORS-pyynnöt sallitaan. Oletusarvoisesti kaikki estetään. Käytä arvoa `"*"` salliaksesi pyynnöt mistä tahansa verkkotunnuksesta.
`EMAIL_HOST` | SMTP-palvelimen isäntä (esimerkiksi salasanan palautussähköpostien lähettämistä varten)
`EMAIL_PORT` | SMTP-palvelimen portti. Oletusarvo on 465.
`EMAIL_HOST_USER` | SMTP-palvelimen käyttäjänimi
`EMAIL_HOST_PASSWORD` | SMTP-palvelimen salasana
`EMAIL_USE_TLS` | **Vanhentunut** (käytä sen sijaan asetusta `EMAIL_USE_SSL` tai `EMAIL_USE_STARTTLS`). Totuusarvo, joka määrittää, käytetäänkö sähköpostien lähettämiseen TLS:ää. Oletusarvo on `True`. Kun käytät STARTTLS:ää, aseta tämän arvoksi `False` ja käytä muuta porttia kuin 25.
`EMAIL_USE_SSL` | Totuusarvo, joka määrittää, käytetäänkö SMTP:ssä implisiittistä SSL/TLS:ää (v3.6.0+). Oletusarvo on `True`, jos `EMAIL_USE_TLS`-asetusta ei ole nimenomaisesti asetettu. Käytetään yleensä portin 465 kanssa.
`EMAIL_USE_STARTTLS` | Totuusarvo, joka määrittää, käytetäänkö SMTP:ssä eksplisiittistä STARTTLS:ää (v3.6.0+). Oletusarvo on `False`. Käytetään yleensä portin 587 tai 25 kanssa.
`DEFAULT_FROM_EMAIL` | Automaattisten sähköpostien ”Lähettäjä”-osoite
`THUMBNAIL_CACHE_CONFIG` | Pikkukuvavälimuistin asetukset sisältävä sanakirja. Katso mahdolliset asetukset [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/)-ohjeista.
`REQUEST_CACHE_CONFIG` | Pyyntövälimuistin asetukset sisältävä sanakirja. Katso mahdolliset asetukset [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/)-ohjeista.
`PERSISTENT_CACHE_CONFIG` | Pysyvän välimuistin asetukset sisältävä sanakirja, jota käytetään esimerkiksi telemetriaan. Katso mahdolliset asetukset [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/)-ohjeista.
`CELERY_CONFIG` | Celery-taustatehtäväjonon asetukset. Katso mahdolliset asetukset [Celery](https://docs.celeryq.dev/en/stable/userguide/configuration.html)-ohjeista.
`REPORT_DIR` | Tilapäinen hakemisto, johon suoritettujen Gramps-raporttien tulosteet tallennetaan
`EXPORT_DIR` | Tilapäinen hakemisto, johon Gramps-tietokannan viennin tulosteet tallennetaan
`BACKUP_DIR` | Hakemisto, johon [varmuuskopiot](../../administration/backups/) tallennetaan sukupuukohtaiseen alihakemistoon (v3.24.0+). Jos tätä ei ole asetettu (oletus), varmuuskopioita ei voi tallentaa palvelimelle, mutta ne voidaan edelleen palauttaa ladatusta tiedostosta. Käytä pysyvää sijaintia, kuten Docker-taltiota, ja mieluiten sellaista, joka myös varmuuskopioidaan tai synkronoidaan muualle.
`BACKUP_KEEP` | Sukupuukohtaisesti säilytettävien varmuuskopioiden määrä; vanhemmat poistetaan uuden varmuuskopion luonnin yhteydessä (v3.24.0+). Oletusarvo on `5`.
`RATE_LIMIT_BACKUP` | Varmuuskopioiden luonnin nopeusrajoitus sukupuuta kohden (v3.24.0+). Oletusarvo on `"10 per day"`.
`RATE_LIMIT_MEDIA_ARCHIVE` | Mediatiedostoarkistojen luonnin nopeusrajoitus Vie-sivulla. Oletusarvo on `"1 per hour"`.
`REGISTRATION_DISABLED` | Jos arvo on `True`, uusien käyttäjien rekisteröityminen estetään (oletusarvo `False`). Gramps Web API:n versiosta 3.26 alkaen kirjautumissivulla piilotetaan tällöin myös rekisteröitymislinkki.
`PROXY_FIX_X_FOR` | Gramps Webin edessä olevien luotettujen käänteisten välityspalvelinten määrä (v3.26.0+). Aseta arvoksi `1`, kun käytössä on yksi käänteinen välityspalvelin, jotta nopeusrajoitukset kohdistuvat asiakkaaseen kaikkien käyttäjien sijaan. Oletusarvo on `0`. Aseta tämä vain, jos palvelimeen pääsee yksinomaan näiden välityspalvelinten kautta.
`DISABLE_TELEMETRY` | Jos arvo on `True`, tilastotelemetria poistetaan käytöstä (oletusarvo `False`). Lisätietoja on [telemetriaa](../telemetry/) käsittelevällä sivulla.
`PILLOW_MAX_IMAGE_PIXELS` | Asettaa PIL.Image.MAX_IMAGE_PIXELS-parametrin, joka ilmaisee käsiteltävän kuvan sallitun pikselimäärän. Lisätietoja on [ohjeissa](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS).
`MAX_THUMBNAIL_FILE_BYTES` | Asettaa pikkukuvien tiedostokoolle ehdottoman enimmäisarvon. Oletusarvo on `50 * 1024 * 1024` (50 Mt). Arvon kasvattaminen voi lisätä muistin käyttöä huomattavasti ja aiheuttaa muistin loppumisesta johtuvia kaatumisia tai tietojen menetyksiä, jos suuria tiedostoja puretaan muistiin.


:::note
Kun käytät ympäristömuuttujia määrityksiin, totuusarvoasetusten, kuten `EMAIL_USE_SSL`, on oltava joko merkkijono `true` tai `false` (kirjainkoko on merkitsevä!).
:::

### PostgreSQL-tietokantojen asetukset

Nämä asetukset ovat pakollisia, jos sukupuusi sijaitsevat [PostgreSQL-tietokannassa](../postgres/) SharedPostgreSQL-lisäosaa käyttäen.

Avain | Kuvaus
----|-------------
`POSTGRES_USER` | Tietokantayhteyden käyttäjänimi
`POSTGRES_PASSWORD` | Tietokannan käyttäjän salasana


### Useiden sukupuiden ylläpidon asetukset

Seuraavat asetukset ovat merkityksellisiä, kun [ylläpidät useita sukupuita](../multi-tree/).


Avain | Kuvaus
----|-------------
`MEDIA_PREFIX_TREE` | Totuusarvo, joka määrittää, käytetäänkö kunkin sukupuun mediatiedostoille erillistä alikansiota. Oletusarvo on `False`, mutta usean sukupuun käyttöönotossa on erittäin suositeltavaa käyttää arvoa `True`.
`NEW_DB_BACKEND` | Uusille sukupuille käytettävä tietokantataustajärjestelmä. Arvon on oltava `sqlite` tai `sharedpostgresql`. Oletusarvo on `sqlite`. Arvo `postgresql` hyväksytään edelleen, mutta se on vanhentunut, koska PostgreSQL-taustajärjestelmä poistetaan Gramps Web API:n versiossa 4.0.
`POSTGRES_HOST` | Uusien sukupuiden luomiseen käytettävän PostgreSQL-palvelimen isäntänimi, kun käytössä on usean sukupuun käyttöönotto SharedPostgreSQL-taustajärjestelmällä
`POSTGRES_PORT` | Uusien sukupuiden luomiseen käytettävän PostgreSQL-palvelimen portti, kun käytössä on usean sukupuun käyttöönotto SharedPostgreSQL-taustajärjestelmällä


### OIDC-todennuksen asetukset

Näitä asetuksia tarvitaan, jos haluat käyttää OpenID Connect (OIDC) -todennusta ulkoisten palveluntarjoajien kanssa. Yksityiskohtaiset käyttöönotto-ohjeet ja esimerkit ovat sivulla [OIDC-todennus](../oidc/).

Avain | Kuvaus
----|-------------
`OIDC_ENABLED` | Totuusarvo, joka määrittää, otetaanko OIDC-todennus käyttöön. Oletusarvo on `False`.
`OIDC_ISSUER` | OIDC-palveluntarjoajan myöntäjän URL-osoite (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_CLIENT_ID` | OAuth-asiakastunnus (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_CLIENT_SECRET` | OAuth-asiakassalaisuus (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_NAME` | Palveluntarjoajan mukautettu näyttönimi. Oletusarvo on ”OIDC”.
`OIDC_SCOPES` | OAuth-käyttöalueet. Oletusarvo on ”openid email profile”.
`OIDC_USERNAME_CLAIM` | Käyttäjänimessä käytettävä claim-arvo. Oletusarvo on ”preferred_username”.
`OIDC_OPENID_CONFIG_URL` | Valinnainen: OpenID Connect -määrityksen päätepisteen URL-osoite (jos standardin `/.well-known/openid-configuration` sijaan käytetään muuta)
`OIDC_PKCE` | Totuusarvo, joka määrittää, käytetäänkö PKCE:tä. Jos arvoa ei ole asetettu, PKCE:tä käytetään, kun palveluntarjoajan etsintäasiakirjassa ilmoitetaan `S256`. Katso [PKCE](../oidc/#pkce).
`OIDC_DISABLE_LOCAL_AUTH` | Totuusarvo, joka määrittää, poistetaanko paikallinen käyttäjänimi-/salasanatodennus käytöstä. Oletusarvo on `False`.
`OIDC_AUTO_REDIRECT` | Totuusarvo, joka määrittää, ohjataanko käyttäjä automaattisesti OIDC:hen, kun määritettynä on vain yksi palveluntarjoaja. Oletusarvo on `False`.
`OIDC_ALLOWED_REDIRECT_URIS` | Luettelo `https`-URI-osoitteista, joissa natiivisovellukset voivat vastaanottaa kirjautumistuloksen (v3.26.0+); asetetaan ympäristömuuttujassa JSON-luettelona. Oletusarvoisesti tyhjä. Tarvitaan vain, jos natiivisovelluksen ohjeissa pyydetään sitä. Katso [natiivisovellukset](../oidc/#native-apps).

#### Sisäänrakennetut OIDC-palveluntarjoajat

Käytä sisäänrakennettujen palveluntarjoajien (Google, Microsoft) kanssa seuraavia asetuksia:

Avain | Kuvaus
----|-------------
`OIDC_GOOGLE_CLIENT_ID` | Google OAuth -asiakastunnus
`OIDC_GOOGLE_CLIENT_SECRET` | Google OAuth -asiakassalaisuus
`OIDC_MICROSOFT_CLIENT_ID` | Microsoft OAuth -asiakastunnus
`OIDC_MICROSOFT_CLIENT_SECRET` | Microsoft OAuth -asiakassalaisuus
`OIDC_GOOGLE_PKCE` | Googlen PKCE-asetus, katso [PKCE](../oidc/#pkce)
`OIDC_MICROSOFT_PKCE` | Microsoftin PKCE-asetus, katso [PKCE](../oidc/#pkce)

#### OIDC-roolien määritys

Näiden asetusten avulla voit yhdistää identiteetintarjoajasi OIDC-ryhmät/roolit Gramps Webin käyttäjärooleihin:

Avain | Kuvaus
----|-------------
`OIDC_ROLE_CLAIM` | OIDC-tunnuksen claim-nimi, joka sisältää käyttäjän ryhmät/roolit. Oletusarvo on ”groups”.
`OIDC_GROUP_ADMIN` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka vastaa Grampsin ”Admin”-roolia
`OIDC_GROUP_OWNER` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka vastaa Grampsin ”Owner”-roolia
`OIDC_GROUP_EDITOR` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka vastaa Grampsin ”Editor”-roolia
`OIDC_GROUP_CONTRIBUTOR` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka vastaa Grampsin ”Contributor”-roolia
`OIDC_GROUP_MEMBER` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka vastaa Grampsin ”Member”-roolia
`OIDC_GROUP_GUEST` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka vastaa Grampsin ”Guest”-roolia

### Vain tekoälyominaisuuksien asetukset

Näitä asetuksia tarvitaan, jos haluat käyttää tekoälykeskustelua. Lisätietoja on sivulla [Tekoälykeskustelun käyttöönotto](../chat/).

:::note
Semanttiseen hakuun tarkoitetut asetukset `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ja `VECTOR_EMBEDDING_API_KEY` ohitetaan Gramps Web API:n versiosta 3.25 alkaen, koska semanttinen haku poistettiin. Tekoälykeskustelu tarvitsee vain asetuksen `LLM_MODEL`.
:::

Avain | Kuvaus
----|-------------
`LLM_BASE_URL` | OpenAI-yhteensopivan keskustelu-API:n perus-URL-osoite. Oletusarvo on `None`, jolloin käytetään OpenAI API:a.
`LLM_MODEL` | OpenAI-yhteensopivan keskustelu-API:n kanssa käytettävä malli. Jos asetusta ei ole määritetty (oletus), keskustelu on poistettu käytöstä. Versiosta v3.6.0 alkaen tekoälyavustaja käyttää Pydantic AI:ta, joka tukee työkalujen kutsumista.
`LLM_MAX_OUTPUT_TOKENS` | Enimmäismäärä tunnisteita, jotka malli voi tuottaa yhdessä vastauksessa. Oletusarvoisesti ei asetettu, jolloin rajoituksen määrittää mallipalvelin. Hyödyllinen mallipalvelimille, joilla ei ole omaa rajoitusta ja joiden vastaus voisi muuten jatkua loputtomasti.
`LLM_MAX_REQUESTS` | Mallille yhden kysymyksen aikana lähetettävien pyyntöjen enimmäismäärä. Oletusarvo on 15. Katso [kysymyskohtaiset rajoitukset](../chat/#limits-per-question).
`LLM_MAX_TOKENS` | Tunnisteiden enimmäismäärä, jota kaikki yhden kysymyksen pyynnöt voivat käyttää yhteensä syötteessä ja tulosteessa. Oletusarvo on 200000. Katso [kysymyskohtaiset rajoitukset](../chat/#limits-per-question).
`LLM_MAX_CONTEXT_LENGTH` | LLM:lle toimitettavan sukupuun kontekstin merkkirajoitus. Oletusarvo on 50000.
`LLM_SYSTEM_PROMPT` | LLM-keskusteluavustajan mukautettu järjestelmäkehote (v3.6.0+). Jos asetusta ei ole, käytetään sukututkimukseen optimoitua oletuskehotetta.
`LLM_VISION` | Totuusarvo, joka määrittää, voivatko käyttäjät liittää kuvia kysymyksiinsä (v3.26.0+). Ota tämä käyttöön vain, jos malli hyväksyy kuvia. Oletusarvo on `False`. Katso [kuvat kysymyksissä](../chat/#images-in-questions).
`LLM_ALLOW_WRITE_PROPOSALS` | Totuusarvo, joka määrittää, voiko avustaja ehdottaa sukupuuhun muutoksia käyttäjien tarkistettaviksi ja sovellettaviksi (v3.26.0+). Oletusarvo on `False`. Katso [avustajan ehdottamien muutosten salliminen](../chat/#letting-the-assistant-propose-changes).
`LLM_DOCS_URL` | Dokumentaatiohakemiston URL-osoite, josta avustaja lukee vastatakseen itse Gramps Webiä koskeviin kysymyksiin (v3.27.0+). Oletusarvo on `https://www.grampsweb.org/llms.txt`. Aseta tyhjä merkkijono poistaaksesi dokumentaatiotyökalun käytöstä. Katso [Gramps Webiä koskevat kysymykset](../chat/#questions-about-gramps-web).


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
