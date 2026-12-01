---
title: Limitar o uso de CPU e memória
description: Como reduzir o uso de CPU e memória de um servidor Gramps Web limitando o número de workers do Gunicorn e do Celery.
---

Na configuração recomendada baseada em Docker, o Gramps Web usa o [Gunicorn](https://gunicorn.org/) para servir o
backend e o [Celery](https://docs.celeryq.dev) para tarefas em segundo plano. Em ambos os casos, vários processos de
worker podem ser executados em paralelo, o que torna a aplicação mais responsiva do ponto de vista do usuário.
No entanto, aumentar o número de workers também aumenta a quantidade de RAM usada (mesmo quando a aplicação está ociosa)
e permitir que as solicitações sejam processadas em paralelo pode levar a um alto uso de CPU (em particular quando muitos usuários
estão usando a aplicação simultaneamente). Tanto o Gunicorn quanto o Celery permitem limitar o número de workers paralelos.

## Obter informações sobre o sistema

No Linux, você pode verificar o número de núcleos disponíveis no sistema com o seguinte comando:

```bash
lscpu | grep CPU
```

Para ver quanta memória e espaço de swap estão disponíveis, use

```bash
free -h
```


## Limitar o número de workers do Gunicorn

A maneira mais fácil de definir o número de workers do Gunicorn ao usar a imagem padrão do Gramps Web para
Docker é definir a variável de ambiente `GUNICORN_NUM_WORKERS`, por exemplo, declarando-a
no arquivo `docker-compose.yml`,
na seção "environment".

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

Consulte [a documentação do Gunicorn](https://docs.gunicorn.org/en/stable/design.html#how-many-workers) para decidir
qual é o número ideal de workers.

:::note
A imagem do Docker inicia o Gunicorn com a opção `--preload`, portanto os workers compartilham a memória da aplicação carregada e cada worker adicional precisa de menos memória. Se você substituir o comando do Gunicorn, mantenha `--preload` para se beneficiar disso.
:::

## Limitar o número de workers do Celery

Para definir o número de workers do Celery, adapte a configuração `concurrency` no arquivo Docker Compose:

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

Consulte [a documentação do Celery](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency) para decidir
qual é o número ideal de workers.

:::note
Se a opção `concurrency` for omitida (como ocorria na documentação do Gramps Web até a v2.5.0), ela
assumirá como padrão o número de núcleos de CPU disponíveis no sistema, o que pode consumir uma quantidade substancial de memória.
:::
