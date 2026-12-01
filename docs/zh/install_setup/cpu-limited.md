---
title: 限制 CPU 和内存使用量
description: 通过限制 Gunicorn 和 Celery worker 的数量，减少 Gramps Web 服务器的 CPU 和内存使用量。
---

在推荐的基于 Docker 的设置中，Gramps Web 使用 [Gunicorn](https://gunicorn.org/) 提供
后端服务，并使用 [Celery](https://docs.celeryq.dev) 处理后台任务。在这两种情况下，都可以并行运行多个 worker
进程，从用户角度来看，这会使应用程序响应更迅速。
但是，增加 worker 数量也会增加 RAM 的使用量（即使应用程序处于空闲状态），
而允许并行处理请求可能会导致 CPU 使用率较高（尤其是在许多用户同时使用应用程序时）。Gunicorn 和 Celery 都允许限制并行 worker 的数量。

## 获取系统信息

在 Linux 上，您可以使用以下命令检查系统中可用的核心数：

```bash
lscpu | grep CPU
```

要查看可用的内存和交换空间大小，请使用

```bash
free -h
```


## 限制 Gunicorn worker 的数量

使用默认的 Gramps Web Docker 镜像时，设置 Gunicorn worker 数量的最简单方法是设置环境变量 `GUNICORN_NUM_WORKERS`，例如将其声明在
`docker-compose.yml` 文件的
"environment" 下。

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

请参阅 [Gunicorn 文档](https://docs.gunicorn.org/en/stable/design.html#how-many-workers)，以决定
理想的 worker 数量。

:::note
Docker 镜像使用 `--preload` 选项启动 Gunicorn，因此 worker 会共享已加载应用程序所占用的内存，每个额外的 worker 所需的内存更少。如果您覆盖 Gunicorn 命令，请保留 `--preload`，以从中受益。
:::

## 限制 Celery worker 的数量

要设置 Celery worker 的数量，请调整 Docker compose 文件中的 `concurrency` 设置：

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

请参阅 [Celery 文档](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency)，以决定
理想的 worker 数量。

:::note
如果省略 `concurrency` 标志（Gramps Web 文档直到 v2.5.0 都是如此），它
默认使用系统中可用的 CPU 核心数，这可能会消耗大量内存。
:::
