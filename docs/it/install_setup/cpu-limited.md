---
title: Limitare l'utilizzo di CPU e memoria
description: Come ridurre l'utilizzo di CPU e memoria di un server Gramps Web limitando il numero di worker Gunicorn e Celery.
---

Nella configurazione consigliata basata su Docker, Gramps Web utilizza [Gunicorn](https://gunicorn.org/) per fornire il
backend e [Celery](https://docs.celeryq.dev) per le attività in background. In entrambi i casi, è possibile eseguire
in parallelo diversi processi worker, rendendo l'applicazione più reattiva dal punto di vista dell'utente.
Tuttavia, aumentare il numero di worker aumenta anche la quantità di RAM utilizzata (anche quando l'applicazione è inattiva)
e consentire l'elaborazione delle richieste in parallelo può portare a un elevato utilizzo della CPU (in particolare quando molti utenti
utilizzano l'applicazione contemporaneamente). Sia Gunicorn sia Celery consentono di limitare il numero di worker paralleli.

## Ottenere informazioni sul sistema

Su Linux, puoi verificare il numero di core disponibili sul sistema con il seguente comando:

```bash
lscpu | grep CPU
```

Per vedere quanta memoria e spazio di swap hai a disposizione, usa

```bash
free -h
```


## Limitare il numero di worker Gunicorn

Il modo più semplice per impostare il numero di worker Gunicorn quando utilizzi l'immagine Docker predefinita di Gramps Web
è impostare la variabile d'ambiente `GUNICORN_NUM_WORKERS`, ad esempio dichiarandola
nel file `docker-compose.yml`,
nella sezione "environment".

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

Consulta [la documentazione di Gunicorn](https://docs.gunicorn.org/en/stable/design.html#how-many-workers) per decidere
il numero ideale di worker.

:::note
L'immagine Docker avvia Gunicorn con l'opzione `--preload`, così i worker condividono la memoria dell'applicazione caricata e ogni worker aggiuntivo richiede meno memoria. Se sovrascrivi il comando di Gunicorn, mantieni `--preload` per sfruttare questo vantaggio.
:::

## Limitare il numero di worker Celery

Per impostare il numero di worker Celery, modifica l'impostazione `concurrency` nel file Docker compose:

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

Consulta [la documentazione di Celery](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency) per decidere
il numero ideale di worker.

:::note
Se il flag `concurrency` viene omesso (come avveniva nella documentazione di Gramps Web fino alla versione v2.5.0), viene
impostato per impostazione predefinita sul numero di core CPU disponibili nel sistema, il che potrebbe consumare una quantità considerevole di memoria.
:::
