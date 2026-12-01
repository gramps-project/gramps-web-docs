---
title: Begræns CPU- og hukommelsesforbrug
description: Sådan reducerer du CPU- og hukommelsesforbruget på en Gramps Web-server ved at begrænse antallet af Gunicorn- og Celery-workers.
---

I den anbefalede docker-baserede opsætning bruger Gramps Web [Gunicorn](https://gunicorn.org/) til at levere
backend'en og [Celery](https://docs.celeryq.dev) til baggrundsopgaver. I begge tilfælde kan flere worker-processer
køre parallelt, hvilket gør applikationen mere responsiv set fra brugerens perspektiv.
Men hvis du øger antallet af workers, øges mængden af brugt RAM også (selv når applikationen er inaktiv),
og hvis anmodninger behandles parallelt, kan det føre til højt CPU-forbrug (især når mange brugere
bruger applikationen samtidig). Både Gunicorn og Celery giver mulighed for at begrænse antallet af parallelle workers.

## Få oplysninger om dit system

På Linux kan du kontrollere antallet af kerner, der er tilgængelige på dit system, med følgende kommando:

```bash
lscpu | grep CPU
```

Hvis du vil se, hvor meget hukommelse og swap-plads du har til rådighed, skal du bruge

```bash
free -h
```


## Begrænsning af antallet af Gunicorn-workers

Den nemmeste måde at angive antallet af Gunicorn-workers på, når du bruger det
standardmæssige Gramps Web-docker-image, er at angive miljøvariablen `GUNICORN_NUM_WORKERS`, f.eks. ved at erklære den
i filen `docker-compose.yml`
under "environment".

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

Se [Gunicorn-dokumentationen](https://docs.gunicorn.org/en/stable/design.html#how-many-workers) for at beslutte
det ideelle antal workers.

:::note
Docker-imaget starter Gunicorn med indstillingen `--preload`, så workers deler hukommelsen for den indlæste applikation, og hver ekstra worker kræver mindre hukommelse. Hvis du tilsidesætter Gunicorn-kommandoen, skal du beholde `--preload` for at drage fordel af dette.
:::

## Begrænsning af antallet af Celery-workers

Hvis du vil angive antallet af Celery-workers, skal du tilpasse indstillingen `concurrency` i Docker compose-filen:

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

Se [Celery-dokumentationen](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency) for at beslutte
det ideelle antal workers.

:::note
Hvis flaget `concurrency` udelades (hvilket var tilfældet i Gramps Web-dokumentationen indtil v2.5.0), angives
det som standard til antallet af CPU-kerner, der er tilgængelige på systemet, hvilket kan bruge en betydelig mængde hukommelse.
:::
