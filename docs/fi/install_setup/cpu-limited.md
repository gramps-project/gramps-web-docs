---
title: Suorittimen ja muistin käytön rajoittaminen
description: Gramps Web -palvelimen suorittimen ja muistin käytön vähentäminen rajoittamalla Gunicorn- ja Celery-työntekijöiden määrää.
---

Suositellussa Docker-pohjaisessa käyttöönotossa Gramps Web käyttää [Gunicornia](https://gunicorn.org/) taustajärjestelmän
palvelemiseen ja [Celeryä](https://docs.celeryq.dev) taustatehtäviin. Molemmissa tapauksissa useita työntekijäprosesseja
voidaan suorittaa rinnakkain, mikä tekee sovelluksesta käyttäjän näkökulmasta responsiivisemman.
Työntekijöiden määrän lisääminen kuitenkin kasvattaa myös käytetyn RAM-muistin määrää (vaikka sovellus olisi joutilaana),
ja pyyntöjen käsittelyn salliminen rinnakkain voi johtaa suorittimen suureen käyttöasteeseen (erityisesti silloin, kun monet käyttäjät
käyttävät sovellusta samanaikaisesti). Sekä Gunicorn että Celery mahdollistavat rinnakkaisten työntekijöiden määrän rajoittamisen.

## Järjestelmän tietojen tarkistaminen

Linuxissa voit tarkistaa järjestelmässä käytettävissä olevien ytimien määrän seuraavalla komennolla:

```bash
lscpu | grep CPU
```

Näet käytettävissä olevan muistin ja sivutustilan määrän komennolla

```bash
free -h
```


## Gunicorn-työntekijöiden määrän rajoittaminen

Helpoin tapa määrittää Gunicorn-työntekijöiden määrä käytettäessä Gramps Webin oletusarvoista
Docker-vedosta on määrittää ympäristömuuttuja `GUNICORN_NUM_WORKERS`, esimerkiksi ilmoittamalla se
`docker-compose.yml`-tiedostossa
kohdassa "environment".

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

Katso [Gunicornin dokumentaatiosta](https://gunicorn.org/design/#how-many-workers), miten
voit päättää työntekijöiden ihanteellisen määrän.

:::note
Docker-vedos käynnistää Gunicornin `--preload`-valitsimella, joten työntekijät jakavat ladatun sovelluksen muistin ja jokainen lisätyöntekijä tarvitsee vähemmän muistia. Jos ohitat Gunicorn-komennon, pidä `--preload` mukana hyötyäksesi tästä.
:::

## Celery-työntekijöiden määrän rajoittaminen

Voit määrittää Celery-työntekijöiden määrän mukauttamalla Docker Compose -tiedoston `concurrency`-asetusta:

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

Katso [Celeryn dokumentaatiosta](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency), miten
voit päättää työntekijöiden ihanteellisen määrän.

:::note
Jos `concurrency`-valitsin puuttuu (kuten Gramps Webin dokumentaatiossa v2.5.0-versioon asti), se
oletusarvoisesti vastaa järjestelmässä käytettävissä olevien suoritinytimien määrää, mikä voi kuluttaa huomattavan paljon muistia.
:::
