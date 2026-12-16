---
title: Limitar el uso de CPU y memoria
description: Cómo reducir el uso de CPU y memoria de un servidor de Gramps Web limitando el número de trabajadores de Gunicorn y Celery.
---

En la configuración recomendada basada en Docker, Gramps Web utiliza [Gunicorn](https://gunicorn.org/) para servir el
backend y [Celery](https://docs.celeryq.dev) para las tareas en segundo plano. En ambos casos, se pueden ejecutar varios procesos de
trabajo en paralelo, lo que hace que la aplicación responda mejor desde la perspectiva del usuario.
Sin embargo, aumentar el número de trabajadores también aumenta la cantidad de RAM utilizada (incluso cuando la aplicación está inactiva)
y permitir que las solicitudes se procesen en paralelo puede provocar un uso elevado de la CPU (en particular cuando muchos usuarios
utilizan la aplicación simultáneamente). Tanto Gunicorn como Celery permiten limitar el número de trabajadores en paralelo.

## Obtener información sobre tu sistema

En Linux, puedes comprobar el número de núcleos disponibles en tu sistema con el siguiente comando:

```bash
lscpu | grep CPU
```

Para ver cuánta memoria y espacio de intercambio tienes disponible, utiliza

```bash
free -h
```


## Limitar el número de trabajadores de Gunicorn

La forma más sencilla de establecer el número de trabajadores de Gunicorn al utilizar la imagen de Docker predeterminada de Gramps Web
es establecer la variable de entorno `GUNICORN_NUM_WORKERS`, por ejemplo, declarándola
en el archivo `docker-compose.yml`,
en la sección "environment".

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

Consulta [la documentación de Gunicorn](https://gunicorn.org/design/#how-many-workers) para decidir
cuál es el número ideal de trabajadores.

:::note
La imagen de Docker inicia Gunicorn con la opción `--preload`, por lo que los trabajadores comparten la memoria de la aplicación cargada y cada trabajador adicional necesita menos memoria. Si anulas el comando de Gunicorn, conserva `--preload` para aprovechar esto.
:::

## Limitar el número de trabajadores de Celery

Para establecer el número de trabajadores de Celery, adapta la configuración `concurrency` en el archivo Docker Compose:

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

Consulta [la documentación de Celery](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency) para decidir
cuál es el número ideal de trabajadores.

:::note
Si se omite la opción `concurrency` (como ocurría en la documentación de Gramps Web hasta la versión v2.5.0), se
establece de forma predeterminada en el número de núcleos de CPU disponibles en el sistema, lo que podría consumir una cantidad considerable de memoria.
:::
