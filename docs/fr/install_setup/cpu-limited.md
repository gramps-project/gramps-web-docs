---
title: Limiter l’utilisation du processeur et de la mémoire
description: Comment réduire l’utilisation du processeur et de la mémoire d’un serveur Gramps Web en limitant le nombre de workers Gunicorn et Celery.
---

Dans la configuration recommandée basée sur Docker, Gramps Web utilise [Gunicorn](https://gunicorn.org/) pour servir le
backend et [Celery](https://docs.celeryq.dev) pour les tâches en arrière-plan. Dans les deux cas, plusieurs processus
workers peuvent être exécutés en parallèle, ce qui rend l’application plus réactive du point de vue de l’utilisateur.
Cependant, augmenter le nombre de workers augmente également la quantité de RAM utilisée (même lorsque l’application est inactive)
et permettre le traitement des requêtes en parallèle peut entraîner une utilisation élevée du processeur (en particulier lorsque de nombreux utilisateurs
utilisent l’application simultanément). Gunicorn et Celery permettent tous deux de limiter le nombre de workers parallèles.

## Obtenir des informations sur votre système

Sous Linux, vous pouvez vérifier le nombre de cœurs disponibles sur votre système à l’aide de la commande suivante :

```bash
lscpu | grep CPU
```

Pour voir la quantité de mémoire et d’espace swap dont vous disposez, utilisez

```bash
free -h
```


## Limiter le nombre de workers Gunicorn

La manière la plus simple de définir le nombre de workers Gunicorn lorsque vous utilisez l’image Docker Gramps Web
par défaut consiste à définir la variable d’environnement `GUNICORN_NUM_WORKERS`, par exemple en la déclarant
dans le fichier `docker-compose.yml`,
sous « environment ».

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

Consultez [la documentation de Gunicorn](https://docs.gunicorn.org/en/stable/design.html#how-many-workers) pour décider
du nombre idéal de workers.

:::note
L’image Docker démarre Gunicorn avec l’option `--preload`, de sorte que les workers partagent la mémoire de l’application chargée et que chaque worker supplémentaire nécessite moins de mémoire. Si vous remplacez la commande Gunicorn, conservez `--preload` pour en bénéficier.
:::

## Limiter le nombre de workers Celery

Pour définir le nombre de workers Celery, adaptez le paramètre `concurrency` dans le fichier Docker Compose :

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

Consultez [la documentation de Celery](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency) pour décider
du nombre idéal de workers.

:::note
Si l’option `concurrency` est omise (ce qui était le cas dans la documentation de Gramps Web jusqu’à la version v2.5.0), elle
prend par défaut la valeur correspondant au nombre de cœurs de processeur disponibles sur le système, ce qui peut consommer une quantité substantielle de mémoire.
:::
