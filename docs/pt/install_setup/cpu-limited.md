---
title: Limitar o uso de CPU e memória
description: Como reduzir o uso de CPU e memória de um servidor Gramps Web limitando o número de workers do Gunicorn e do Celery.
---

Na configuração recomendada baseada em Docker, o Gramps Web usa o [Gunicorn](https://gunicorn.org/) para disponibilizar o
backend e o [Celery](https://docs.celeryq.dev) para tarefas em segundo plano. Em ambos os casos, vários processos de worker
podem ser executados em paralelo, o que torna o aplicativo mais responsivo do ponto de vista do usuário.
No entanto, aumentar o número de workers também aumenta a quantidade de RAM usada (mesmo quando o aplicativo está ocioso)
e permitir que as solicitações sejam processadas em paralelo pode levar a um alto uso de CPU (em particular quando muitos usuários
estão usando o aplicativo simultaneamente). Tanto o Gunicorn quanto o Celery permitem limitar o número de workers paralelos.

## Obter informações sobre o seu sistema

No Linux, você pode verificar o número de núcleos disponíveis no seu sistema com o seguinte comando:

```bash
lscpu | grep CPU
```

Para ver quanta memória e espaço de swap você tem disponível, use

```bash
free -h
```


## Limitar o número de workers do Gunicorn

A maneira mais fácil de definir o número de workers do Gunicorn ao usar a imagem Docker padrão do Gramps Web
é definir a variável de ambiente `GUNICORN_NUM_WORKERS`, por exemplo, declarando-a
no arquivo `docker-compose.yml`,
na seção "environment".

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

Consulte [a documentação do Gunicorn](https://gunicorn.org/design/#how-many-workers) para decidir
qual é o número ideal de workers.

:::note
A imagem Docker inicia o Gunicorn com a opção `--preload`, portanto os workers compartilham a memória do aplicativo carregado e cada worker adicional precisa de menos memória. Se você substituir o comando do Gunicorn, mantenha `--preload` para aproveitar esse recurso.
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
Se a opção `concurrency` for omitida (como acontecia na documentação do Gramps Web até a v2.5.0), ela
assumirá como padrão o número de núcleos de CPU disponíveis no sistema, o que pode consumir uma quantidade considerável de memória.
:::
