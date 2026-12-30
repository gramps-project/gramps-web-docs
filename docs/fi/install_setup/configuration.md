---
title: Palvelimen määritys
description: Gramps Web -palvelimen määrittäminen määritystiedoston tai ympäristömuuttujien avulla sekä kaikkien asetusten luettelo ja esimerkki.
---

Oletusarvoista Docker-vedosta käytettäessä kaikki tarvittavat määritykset voidaan tehdä selaimella. Käyttöönotosta riippuen palvelimen määrityksiä voi kuitenkin olla tarpeen mukauttaa.

Tällä sivulla luetellaan kaikki määritysten muuttamiseen käytettävät menetelmät ja kaikki olemassa olevat määritysasetukset.


## Määritystiedosto vs. ympäristömuuttujat

Asetuksiin voit käyttää joko määritystiedostoa tai ympäristömuuttujia.

Kun käytät [Docker Composeen perustuvaa käyttöönottoa](../deployment/), voit sisällyttää määritystiedoston lisäämällä seuraavan luettelokohdan `volumes:`-avaimen alle `grampsweb:`-lohkossa:

```yaml
      - /path/to/config.cfg:/app/config/config.cfg
```
jossa `/path/to/config.cfg` on määritystiedoston polku palvelimesi tiedostojärjestelmässä (oikeanpuoleinen osa viittaa säilössä olevaan polkuun, eikä sitä saa muuttaa).

Kun käytät ympäristömuuttujia,

- lisää jokaisen asetuksen nimen eteen etuliite `GRAMPSWEB_` saadaksesi ympäristömuuttujan nimen
- Käytä sisäkkäisille sanakirja-asetuksille kahta alaviivaa, esimerkiksi `GRAMPSWEB_THUMBNAIL_CACHE_CONFIG__CACHE_DEFAULT_TIMEOUT` asettaa `THUMBNAIL_CACHE_CONFIG['CACHE_DEFAULT_TIMEOUT']`-määritysasetuksen arvon

Huomaa, että ympäristön kautta asetetut määritysasetukset ovat etusijalla määritystiedostossa oleviin nähden. Jos molemmat ovat olemassa, ympäristömuuttuja ”voittaa”.

:::caution[Etuliitteettömät ympäristömuuttujat ovat vanhentuneita]
Historiallisista syistä kourallinen asetuksia – `TREE`, `SECRET_KEY`, `USER_DB_URI`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `MEDIA_BASE_DIR`, `SEARCH_INDEX_DIR`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `BASE_URL` ja `STATIC_PATH` – voidaan edelleen asettaa ympäristömuuttujalla *ilman* `GRAMPSWEB_`-etuliitettä. Tämä on vanhentunutta, lokiin kirjataan käynnistyksen yhteydessä varoitus, ja toiminta lakkaa tulevassa julkaisussa. Käytä aina etuliitteellistä muotoa, esimerkiksi `GRAMPSWEB_TREE` muuttujan `TREE` sijaan.

Huomaa, että tämä koskee vain ympäristömuuttujia. Määritystiedostossa asetusten nimet ovat aina ilman etuliitettä.
:::

:::tip[Vanhentuneiden asetusten tarkistaminen]
Käynnistyksen yhteydessä varoituksina kirjataan vanhentuneet määritysasetukset, joihin palvelimesi edelleen tukeutuu – kuten etuliitteettömät ympäristömuuttujat, `SEARCH_INDEX_DIR` tai `EMAIL_USE_TLS`. Gramps Web API:n versiosta 3.22 alkaen ne luetellaan yhdessä korvaavan asetuksen ja tuen poistavan version kanssa myös **Järjestelmätiedot**-sivun yläosassa (sivulle pääsee yläpalkin käyttäjäkuvakkeesta), kun olet kirjautuneena järjestelmänvalvojana.

Myös vanhempien versioiden ensimmäisen käyttökerran ohjatun toiminnon tietokantaan tallentamat sähköpostiasetukset ja perus-URL luetellaan siellä. Aseta ne määrityksissä tallennettuihin arvoihin; varoitus katoaa, kun arvot täsmäävät.
:::

## Olemassa olevat määritysasetukset
Seuraavat määritysasetukset ovat käytettävissä.

### Pakolliset asetukset

Avain | Kuvaus
----|-------------
`TREE` | Käytettävän sukupuun tietokannan nimi. Näytä käytettävissä olevat puut komennolla `gramps -l`. Jos tämännimistä puuta ei ole olemassa, luodaan uusi tyhjä puu.
`SECRET_KEY` | Flaskin salainen avain. Salaisuutta ei saa jakaa julkisesti. Sen muuttaminen mitätöi kaikki käyttöoikeustunnukset.
`USER_DB_URI` | Käyttäjätietokannan tietokanta-URL. Kaikki SQLAlchemyn kanssa yhteensopivat URL-osoitteet sallitaan.
`CELERY_CONFIG` | Celery-taustatehtäväjonon asetukset. Tuotannossa pakollinen yhdessä käynnissä olevan Celery-työntekijän kanssa; ilman sitä pitkät tehtävät estävät palvelimen toiminnan, ja ne voidaan lopettaa ennen valmistumista. Voidaan jättää pois vain kehitystä tai Gramps Webin kokeilemista varten. Aseta vähintään `GRAMPSWEB_CELERY_CONFIG__broker_url` ja `GRAMPSWEB_CELERY_CONFIG__result_backend`, esimerkiksi arvoon `redis://grampsweb_redis:6379/0`. Katso kaikki asetukset kohdasta [Celery](https://docs.celeryq.dev/en/stable/userguide/configuration.html).

:::note
Voit luoda suojatun salaisen avaimen esimerkiksi komennolla

```
python3 -c "import secrets;print(secrets.token_urlsafe(32))"
```
:::

### Valinnaiset asetukset

Avain | Kuvaus
----|-------------
`MEDIA_BASE_DIR` | Mediatiedostojen perushakemistona käytettävä polku, joka ohittaa Grampsissa asetetun median perushakemiston. [S3:a](../s3/) käytettäessä muodon on oltava `s3://<bucket_name>`
`TREE_ID` | Yhden puun tilassa käytettävän sukupuutietokannan hakemiston nimi (kun `TREE`-asetuksena ei ole `*`). Kun tämä on asetettu, palvelin tunnistaa puun hakemiston nimen eikä näyttönimen perusteella, mikä kestää uudelleennimeämistä paremmin. Pakollinen, jos haluat nimetä puun uudelleen API:n kautta. Hakemiston nimi löytyy komennolla `GET /api/trees/-` (`id`-kenttä).
`SEARCH_INDEX_DB_URI` | Hakuindeksin tietokannan URL. Taustajärjestelmänä sallitaan vain `sqlite` tai `postgresql`. Oletusarvo on `sqlite:///indexdir/search_index.db`, jolloin SQLite-tiedosto luodaan `indexdir`-kansioon suhteessa skriptin suorituspolkuun
`SEARCH_INDEX_DIR` | **Vanhentunut** (käytä sen sijaan asetusta `SEARCH_INDEX_DB_URI`). Hakuindeksin sisältävä hakemisto. Jos tämä on asetettu, mutta `SEARCH_INDEX_DB_URI` ei ole asetettu, hakuindeksin URL johdetaan muodossa `sqlite:///<SEARCH_INDEX_DIR>/search_index.db`.
`STATIC_PATH` | Polku, josta staattiset tiedostot tarjotaan (esimerkiksi staattinen verkkokäyttöliittymä)
`BASE_URL` | Perus-URL, josta API on tavoitettavissa (esimerkiksi `https://mygramps.mydomain.com/`). Tätä tarvitaan esimerkiksi oikeiden salasanan palautuslinkkien luomiseen. Web Push edellyttää myös julkisesti tavoitettavaa HTTPS-URL-osoitetta; oletusarvo `http://localhost/` poistaa Web Pushin käytöstä. Kun määrität tämän asetuksen ympäristön kautta, käytä asetusta `GRAMPSWEB_BASE_URL`.
`CORS_ORIGINS` | Alkuperät, joista CORS-pyynnöt sallitaan. Oletuksena kaikki estetään. Käytä arvoa `"*"` salliaksesi pyynnöt mistä tahansa verkkotunnuksesta.
`EMAIL_HOST` | SMTP-palvelimen isäntä (esimerkiksi salasanan palautussähköpostien lähettämistä varten)
`EMAIL_PORT` | SMTP-palvelimen portti. Oletusarvo on 465
`EMAIL_HOST_USER` | SMTP-palvelimen käyttäjänimi
`EMAIL_HOST_PASSWORD` | SMTP-palvelimen salasana
`EMAIL_USE_TLS` | **Vanhentunut** (käytä sen sijaan asetusta `EMAIL_USE_SSL` tai `EMAIL_USE_STARTTLS`). Totuusarvo, joka määrittää, käytetäänkö sähköpostien lähettämiseen TLS:ää. Oletusarvo on `True`. Kun käytät STARTTLS:ää, aseta tämän arvoksi `False` ja käytä muuta porttia kuin 25.
`EMAIL_USE_SSL` | Totuusarvo, joka määrittää, käytetäänkö implisiittistä SSL/TLS:ää SMTP:lle (v3.6.0+). Oletusarvo on `True`, jos `EMAIL_USE_TLS`-asetusta ei ole nimenomaisesti määritetty. Käytetään yleensä portin 465 kanssa.
`EMAIL_USE_STARTTLS` | Totuusarvo, joka määrittää, käytetäänkö eksplisiittistä STARTTLS:ää SMTP:lle (v3.6.0+). Oletusarvo on `False`. Käytetään yleensä portin 587 tai 25 kanssa.
`DEFAULT_FROM_EMAIL` | Automaattisten sähköpostien ”Lähettäjä”-osoite
`THUMBNAIL_CACHE_CONFIG` | Pikkukuvavälimuistin asetuksia sisältävä sanakirja. Katso mahdolliset asetukset kohdasta [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/).
`REQUEST_CACHE_CONFIG` | Pyyntövälimuistin asetuksia sisältävä sanakirja. Katso mahdolliset asetukset kohdasta [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/).
`PERSISTENT_CACHE_CONFIG` | Pysyvän välimuistin asetuksia sisältävä sanakirja, jota käytetään esimerkiksi telemetriaan. Katso mahdolliset asetukset kohdasta [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/).
`REPORT_DIR` | Väliaikainen hakemisto, johon suoritettujen Gramps-raporttien tuloste tallennetaan
`EXPORT_DIR` | Väliaikainen hakemisto, johon Gramps-tietokannan viennin tuloste tallennetaan
`BACKUP_DIR` | Hakemisto, johon [varmuuskopiot](../../administration/backups/) tallennetaan puukohtaiseen alihakemistoon (v3.24.0+). Jos tätä ei ole asetettu (oletus), varmuuskopioita ei voi tallentaa palvelimelle, mutta ne voidaan edelleen palauttaa ladatusta tiedostosta. Käytä pysyvää sijaintia, esimerkiksi Docker-taltiota, ja mieluiten sijaintia, joka itsessään varmuuskopioidaan tai synkronoidaan muualle.
`BACKUP_KEEP` | Puukohtaisesti säilytettävien varmuuskopioiden määrä; vanhemmat poistetaan, kun uusi varmuuskopio luodaan (v3.24.0+). Oletusarvo on `5`
`RATE_LIMIT_BACKUP` | Varmuuskopioiden luomisen nopeusrajoitus puukohtaisesti (v3.24.0+). Oletusarvo on `"10 per day"`
`RATE_LIMIT_MEDIA_ARCHIVE` | Mediatiedostojen arkistojen luomisen nopeusrajoitus Vienti-sivulla. Oletusarvo on `"1 per hour"`
`REGISTRATION_DISABLED` | Jos arvo on `True`, uusien käyttäjien rekisteröityminen estetään (oletus `False`). Gramps Web API:n versiosta 3.26 alkaen kirjautumissivulla piilotetaan tällöin myös rekisteröitymislinkki.
`PROXY_FIX_X_FOR` | Gramps Webin edessä olevien luotettujen käänteisten välityspalvelinten määrä (v3.26.0+). Aseta arvoksi `1` yhden käänteisen välityspalvelimen takana, jotta nopeusrajoitukset koskevat kutakin asiakasta eivätkä kaikkia käyttäjiä yhdessä. Oletusarvo on `0`. Aseta tämä vain, jos palvelimeen pääsee yksinomaan näiden välityspalvelinten kautta.
`DISABLE_TELEMETRY` | Jos arvo on `True`, tilastotelemetria poistetaan käytöstä (oletus `False`). Katso lisätietoja kohdasta [telemetria](../telemetry/).
`PILLOW_MAX_IMAGE_PIXELS` | Asettaa PIL.Image.MAX_IMAGE_PIXELS-parametrin, joka ilmaisee käsiteltävän kuvan sisältämien pikselien enimmäismäärän. Katso lisätietoja [dokumentaatiosta](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS).
`MAX_THUMBNAIL_FILE_BYTES` | Asettaa pikkukuvien tiedostokoon ehdottoman enimmäisrajan. Oletusarvo on `50 * 1024 * 1024` (50 Mt). Sen suurentaminen voi lisätä muistin käyttöä huomattavasti ja johtaa muistin loppumisesta johtuviin kaatumisiin tai tietojen menetykseen, jos suuria tiedostoja puretaan muistissa.


:::note
Kun käytät ympäristömuuttujia määrityksiin, totuusarvoisten asetusten, kuten `EMAIL_USE_SSL`, on oltava merkkijono `true` tai `false` (kirjainkoko on merkitsevä!).
:::

### PostgreSQL-tietokantojen asetukset

Nämä asetukset ovat pakollisia, jos sukupuusi isännöidään [PostgreSQL-tietokannassa](../postgres/) SharedPostgreSQL-lisäosaa käyttäen.

Avain | Kuvaus
----|-------------
`POSTGRES_USER` | Tietokantayhteyden käyttäjänimi
`POSTGRES_PASSWORD` | Tietokannan käyttäjän salasana


### Useiden puiden isännöinnin kannalta olennaiset asetukset

Seuraavat asetukset ovat olennaisia, kun [isännöit useita puita](../multi-tree/).


Avain | Kuvaus
----|-------------
`MEDIA_PREFIX_TREE` | Totuusarvo, joka määrittää, käytetäänkö kunkin puun mediatiedostoille erillistä alikansiota. Oletusarvo on `False`, mutta monen puun ympäristössä on erittäin suositeltavaa käyttää arvoa `True`
`NEW_DB_BACKEND` | Äskettäin luotaville sukupuille käytettävä tietokantataustajärjestelmä. Sen on oltava joko `sqlite` tai `sharedpostgresql`. Oletusarvo on `sqlite`. Arvo `postgresql` hyväksytään edelleen, mutta se on vanhentunut, koska PostgreSQL-taustajärjestelmä poistetaan Gramps Web API:n versiossa 4.0.
`POSTGRES_HOST` | Uusien puiden luomiseen käytettävän PostgreSQL-palvelimen isäntänimi, kun käytössä on SharedPostgreSQL-taustajärjestelmää käyttävä monen puun ympäristö
`POSTGRES_PORT` | Uusien puiden luomiseen käytettävän PostgreSQL-palvelimen portti, kun käytössä on SharedPostgreSQL-taustajärjestelmää käyttävä monen puun ympäristö


### OIDC-todennuksen asetukset

Näitä asetuksia tarvitaan, jos haluat käyttää OpenID Connect (OIDC) -todennusta ulkoisten palveluntarjoajien kanssa. Katso yksityiskohtaiset määritysohjeet ja esimerkit kohdasta [OIDC-todennus](../oidc/).

Avain | Kuvaus
----|-------------
`OIDC_ENABLED` | Totuusarvo, joka määrittää, otetaanko OIDC-todennus käyttöön. Oletusarvo on `False`.
`OIDC_ISSUER` | OIDC-palveluntarjoajan myöntäjän URL (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_CLIENT_ID` | OAuth-asiakastunnus (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_CLIENT_SECRET` | OAuth-asiakassalaisuus (mukautettuja OIDC-palveluntarjoajia varten)
`OIDC_NAME` | Palveluntarjoajan mukautettu näyttönimi. Oletusarvo on ”OIDC”
`OIDC_SCOPES` | OAuth-käyttöalueet. Oletusarvo on ”openid email profile”
`OIDC_USERNAME_CLAIM` | Käyttäjänimessä käytettävä claim. Oletusarvo on ”preferred_username”
`OIDC_OPENID_CONFIG_URL` | Valinnainen: OpenID Connect -määrityksen päätepisteen URL (jos standardin `/.well-known/openid-configuration` mukaista päätepistettä ei käytetä)
`OIDC_PKCE` | Totuusarvo, joka määrittää, käytetäänkö PKCE:tä. Jos tätä ei ole asetettu, PKCE:tä käytetään, kun palveluntarjoajan etsintäasiakirjassa luetellaan `S256`. Katso [PKCE](../oidc/#pkce)
`OIDC_DISABLE_LOCAL_AUTH` | Totuusarvo, joka määrittää, poistetaanko paikallinen käyttäjänimi-/salasanatodennus käytöstä. Oletusarvo on `False`
`OIDC_AUTO_REDIRECT` | Totuusarvo, joka määrittää, ohjataanko käyttäjä automaattisesti OIDC:hen, kun määritettynä on vain yksi palveluntarjoaja. Oletusarvo on `False`
`OIDC_ALLOWED_REDIRECT_URIS` | Luettelo `https`-URI-osoitteista, joissa natiivisovellukset voivat vastaanottaa kirjautumistuloksen (v3.26.0+); asetetaan ympäristömuuttujassa JSON-luettelona. Oletuksena tyhjä. Tarvitaan vain, jos natiivisovelluksen dokumentaatio pyytää sitä. Katso [natiivisovellukset](../oidc/#native-apps)

#### Sisäänrakennetut OIDC-palveluntarjoajat

Sisäänrakennettuja palveluntarjoajia (Google, Microsoft) varten käytä näitä asetuksia:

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
`OIDC_ROLE_CLAIM` | OIDC-tunnisteen claim-nimi, joka sisältää käyttäjän ryhmät/roolit. Oletusarvo on ”groups”
`OIDC_GROUP_ADMIN` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Admin”-rooliin
`OIDC_GROUP_OWNER` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Owner”-rooliin
`OIDC_GROUP_EDITOR` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Editor”-rooliin
`OIDC_GROUP_CONTRIBUTOR` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Contributor”-rooliin
`OIDC_GROUP_MEMBER` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Member”-rooliin
`OIDC_GROUP_GUEST` | OIDC-palveluntarjoajasi ryhmän/roolin nimi, joka yhdistetään Grampsin ”Guest”-rooliin

### Vain tekoälyominaisuuksien asetukset

Näitä asetuksia tarvitaan, jos haluat käyttää tekoälychattia. Katso lisätietoja kohdasta [tekoälychatin määrittäminen](../chat/).

:::note
Semanttiseen hakuun tarkoitetut asetukset `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ja `VECTOR_EMBEDDING_API_KEY` ohitetaan Gramps Web API:n versiosta 3.25 alkaen, jolloin semanttinen haku poistettiin. Tekoälychat tarvitsee vain asetuksen `LLM_MODEL`.
:::

Avain | Kuvaus
----|-------------
`LLM_BASE_URL` | OpenAI-yhteensopivan chat-rajapinnan perus-URL. Oletusarvo on `None`, jolloin käytetään OpenAI API:a.
`LLM_MODEL` | OpenAI-yhteensopivalle chat-rajapinnalle käytettävä malli. Jos tätä ei ole asetettu (oletus), chat on poistettu käytöstä. Versiosta v3.6.0 alkaen tekoälyavustaja käyttää Pydantic AI:ta, jossa on työkalukutsujen tuki.
`LLM_MAX_OUTPUT_TOKENS` | Enimmäismäärä tunnisteita, jotka malli voi tuottaa yhdessä vastauksessa. Oletuksena ei asetettu, jolloin raja jää mallipalvelimen määritettäväksi. Hyödyllinen mallipalvelimille, joilla ei ole omaa rajaa ja joiden vastaus voisi muuten jatkua loputtomasti.
`LLM_MAX_REQUESTS` | Mallille yhden kysymyksen aikana tehtävien pyyntöjen enimmäismäärä. Oletusarvo on 15. Katso [kysymyskohtaiset rajoitukset](../chat/#limits-per-question)
`LLM_MAX_TOKENS` | Kaikkien yhden kysymyksen pyyntöjen yhteensä käyttämien syöte- ja tulostetunnisteiden enimmäismäärä. Oletusarvo on 200000. Katso [kysymyskohtaiset rajoitukset](../chat/#limits-per-question)
`LLM_MAX_CONTEXT_LENGTH` | LLM:lle annettavan sukupuun kontekstin merkkiraja. Oletusarvo on 50000.
`LLM_SYSTEM_PROMPT` | LLM-chat-avustajan mukautettu järjestelmäkehote (v3.6.0+). Jos tätä ei ole asetettu, käytetään sukuhautaustutkimukseen optimoitua oletuskehotetta.
`LLM_VISION` | Totuusarvo, joka määrittää, voivatko käyttäjät liittää kuvia kysymyksiinsä (v3.26.0+). Ota tämä käyttöön vain, jos malli hyväksyy kuvia. Oletusarvo on `False`. Katso [kuvat kysymyksissä](../chat/#images-in-questions)
`LLM_ALLOW_WRITE_PROPOSALS` | Totuusarvo, joka määrittää, voiko avustaja ehdottaa käyttäjien tarkistettaviksi ja sovellettaviksi muutoksia puuhun (v3.26.0+). Oletusarvo on `False`. Katso [avustajan ehdottamien muutosten salliminen](../chat/#letting-the-assistant-propose-changes)
`LLM_DOCS_URL` | Dokumentaatiohakemiston URL, jota avustaja lukee vastatakseen itse Gramps Webiä koskeviin kysymyksiin (v3.27.0+). Oletusarvo on `https://www.grampsweb.org/llms.txt`. Aseta tyhjäksi merkkijonoksi, jos haluat poistaa dokumentaatiotyökalun käytöstä. Katso [Gramps Webiä koskevat kysymykset](../chat/#questions-about-gramps-web)


## Esimerkki määritystiedostosta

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
