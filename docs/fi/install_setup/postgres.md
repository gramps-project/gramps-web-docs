---
title: PostgreSQL-tietokannan käyttäminen
description: Gramps Web -sukupuiden, käyttäjätietokannan ja hakuindeksin tallentaminen PostgreSQL-tietokantaan SQLiten sijaan.
---

Oletusarvoisesti Gramps Web tallentaa jokaisen sukupuun omaan SQLite-tietokantatiedostoonsa. Tämä ei vaadi lisäpalvelua, varmuuskopioiden tekeminen on yhtä helppoa kuin tiedostojen kopioiminen, ja ratkaisu toimii hyvin useimmissa asennuksissa, myös sellaisissa, joissa [ylläpidetään useita puita](../multi-tree/).

Vaihtoehtoisesti voit ylläpitää sukupuita PostgreSQL-palvelimella SharedPostgreSQL-lisäosan avulla, jolloin kaikki puut säilytetään yhdessä tietokannassa. Tämä voi olla järkevää, jos käytät jo PostgreSQL-palvelinta ja haluat hallita varmuuskopioita ja valvontaa siellä tai jos odotat, että monet käyttäjät muokkaavat tietoja samanaikaisesti. PostgreSQL voi myös isännöidä [käyttäjätietokantaa](#using-a-postgresql-database-for-the-user-database) ja [hakuindeksiä](#using-a-postgresql-database-for-the-search-index) riippumatta siitä, minne sukupuut on tallennettu.

:::caution[PostgreSQL-lisäosa vanhentunut]
Vanhempi PostgreSQL-lisäosa, joka tallentaa yhden sukupuun tietokantaa kohden, on vanhentunut Gramps Web API 3.24:stä lähtien, eikä sitä enää tueta Gramps Web API 4.0:ssa, koska se ei ole yhteensopiva useiden puiden ylläpidon kanssa, josta tulee kyseisessä versiossa oletusasetus. Jos käytät sitä, katso ohjeet kohdasta [Puun siirtäminen PostgreSQL-lisäosasta SharedPostgreSQL:ään](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql).
:::

## PostgreSQL-palvelimen määrittäminen

Helpoin vaihtoehto on suorittaa PostgreSQL-palvelin säilössä samalla Docker-isännällä kuin Gramps Web käyttämällä Docker Composea.

Gramps tarvitsee PostgreSQL-palvelimelle asennetut lokaalit, jotta objektit voidaan lajitella oikein eri kielillä, eikä PostgreSQL:n oletusnäköistiedostoissa ole niitä. [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) -näköistiedosto lisää ne. Ota se käyttöön lisäämällä seuraava osio tiedostoon `docker-compose.yml`:
```yaml
  postgres_gramps:
    image: ghcr.io/davidmstraub/gramps-postgres:latest
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: postgres_password_admin
      POSTGRES_PASSWORD_GRAMPS: postgres_password_gramps
      POSTGRES_PASSWORD_GRAMPS_USER: postgres_password_gramps_user
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
ja lisää myös `postgres_data:` tämän YAML-tiedoston `volumes:`-osion alle avaimeksi. Näköistiedosto sisältää kaksi tietokantaa, joilla kummallakin on oma käyttäjänsä ja salasanansa: `gramps` sukututkimustiedoille ja `grampswebuser` Gramps Webin käyttäjätietokannalle.

Jos käytät sen sijaan omaa PostgreSQL-palvelintasi, luo tietokanta nimeltä `gramps`, johon määritetty käyttäjä voi luoda tauluja, ja varmista, että käyttäjiesi tarvitsemat lokaalit on asennettu.

## Gramps Webin määrittäminen

Uudet sukupuut luodaan SharedPostgreSQL-tietokantaan, kun Gramps Web toimii [usean puun tilassa](../multi-tree/) ja `NEW_DB_BACKEND`-määritysvaihtoehdon arvoksi on asetettu `sharedpostgresql`. Lisää yllä kuvatulla Docker Compose -asetuksella seuraava `grampsweb`-palvelun `environment:`-avaimen alle tiedostossa `docker-compose.yml`:

```yaml
      # enable multi-tree mode
      GRAMPSWEB_TREE: "*"
      GRAMPSWEB_MEDIA_PREFIX_TREE: true
      # create new trees in the SharedPostgreSQL database
      GRAMPSWEB_NEW_DB_BACKEND: sharedpostgresql
      # The host and port of the PostgreSQL server. The
      # host is the name of the PostgreSQL service above
      GRAMPSWEB_POSTGRES_HOST: postgres_gramps
      GRAMPSWEB_POSTGRES_PORT: 5432
      # The credentials must agree with the ones used for
      # the PostgreSQL container
      GRAMPSWEB_POSTGRES_USER: gramps
      GRAMPSWEB_POSTGRES_PASSWORD: postgres_password_gramps
```

Katso kohdasta [Määritykset](../configuration/) kaikkien näiden asetusten kuvaukset. Huomaa, että isäntä ja portti tallennetaan jokaisen puun yhteyteen sen luonnin yhteydessä, joten niiden muuttaminen myöhemmin vaikuttaa vain uusiin puihin.

## Puun luominen ja tietojen tuominen

Luo uusi puu lähettämällä POST-pyyntö `/trees/`-päätepisteeseen kohdassa [Useiden puiden ylläpidon määrittäminen](../multi-tree/#create-a-new-tree) kuvatulla tavalla. Vastaus sisältää uuden puun tunnisteen, jota tarvitset [puun omistajan tilin luomiseen](../../administration/owner/#multi-tree-setup-create-tree-owner-account).

Kun puun omistaja on kirjautunut sisään, hän voi [tuoda](../../administration/import/) olemassa olevan sukupuun, esimerkiksi Gramps Desktopista viedyn Gramps XML -tiedoston, verkkokäyttöliittymän kautta.

## PostgreSQL-tietokannan käyttäminen käyttäjätietokannalle

Käyttäjätietokanta on yleensä SQLite-tiedosto riippumatta siitä, minne sukupuut on tallennettu. Jos haluat käyttää sen sijaan PostgreSQL:ää, aseta `USER_DB_URI`-määritysvaihtoehdon arvoksi PostgreSQL-tietokannan URL-osoite. Käytä yllä mainitun `gramps-postgres`-näköistiedoston kanssa sen `grampswebuser`-tietokantaa:
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## PostgreSQL-tietokannan käyttäminen hakuindeksille

Myös hakuindeksi tallennetaan oletusarvoisesti SQLiteen. Jos haluat käyttää sen sijaan PostgreSQL:ää, aseta `SEARCH_INDEX_DB_URI`-määritysvaihtoehdon arvoksi PostgreSQL-tietokannan URL-osoite. Yllä mainitun `gramps-postgres`-näköistiedoston kanssa voit käyttää sen `gramps`-tietokantaa riippumatta siitä, ylläpidetäänkö myös sukupuitasi siellä:
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

Hakuindeksi tarvitsee PostgreSQL 12:n tai uudemman version.

## Puun siirtäminen PostgreSQL-lisäosasta SharedPostgreSQL:ään

Vanhemmissa asennuksissa sukupuuta saatetaan ylläpitää PostgreSQL-lisäosan avulla, jolloin yksi puu tallennetaan tietokantaa kohden. Lisäosa on vanhentunut. Selvitä puun käyttämä lisäosa tarkastelemalla tiedostoa `database.txt` Gramps-tietokantahakemiston puun alihakemistossa: se sisältää arvon `postgresql`, jos käytössä on vanhentunut PostgreSQL-lisäosa, ja arvon `sharedpostgresql`, jos käytössä on SharedPostgreSQL.

Jos haluat siirtää puun PostgreSQL-lisäosasta SharedPostgreSQL:ään saman asennuksen sisällä ja säilyttää käyttäjätilisi sekä mediatiedostosi:

1. [Vie sukupuusi](../../administration/export/#export-the-family-tree-as-gramps-xml) Gramps XML (`.gramps`) -tiedostona käyttäen tiliä, jolla voit tarkastella yksityisiä tietueita.
2. Muuta määrityksiä kohdassa [Gramps Webin määrittäminen](#configuring-gramps-web) kuvatulla tavalla. Voit jatkaa nykyisen `gramps-postgres`-säilösi käyttöä.
3. [Luo uusi puu](../multi-tree/#create-a-new-tree) ja merkitse muistiin sen puun tunniste.
4. Määritä nykyiset käyttäjätilisi uuden puun käyttäjiksi kohdassa [Olemassa olevan käyttäjätietokannan siirtäminen](../multi-tree/#migrate-existing-user-database) kuvatulla tavalla.
5. Siirrä mediatiedostosi uuden puun odottamaan sijaintiin kohdassa [Olemassa olevien mediatiedostojen siirtäminen](../multi-tree/#migrate-existing-media-files) kuvatulla tavalla.
6. Kirjaudu sisään ja [tuo](../../administration/import/) Gramps XML -tiedosto uuteen puuhun.

Säilytä Gramps XML -tiedosto, kunnes olet tarkistanut, että uusi puu on täydellinen.

Jos siirrät puun sen sijaan erilliseen Gramps Web -asennukseen, noudata kohdassa [Siirtyminen toiseen Gramps Web -esiintymään](../../administration/export/#move-to-a-different-gramps-web-instance) kuvattuja vaiheita.

## Ongelmat

Jos kohtaat ongelmia, seuraa Gramps Webin ja PostgreSQL-palvelimen lokitulostetta. Dockerissa tämä onnistuu komennoilla

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Jos epäilet, että Gramps Webissä (tai dokumentaatiossa) on ongelma, ilmoita siitä [Githubissa](https://github.com/gramps-project/gramps-web-api/issues).


Translated document in Finnish:
