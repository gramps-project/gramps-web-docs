---
title: Deploying Gramps Web with Docker
description: Step-by-step guide to self-hosting Gramps Web on your own server with Docker Compose.
---

The most convenient option to host Gramps Web on your own server (or virtual server) is with Docker Compose.

We will assume that Docker and Docker Compose are already installed in your system. You can use Windows, Mac OS, or Linux as a host system. The supported architectures include not only x86-64 (desktop systems), but also ARM systems such as a Raspberry Pi, which can serve as a low-cost, but powerful (enough) web server.

:::note
You do not need to install Gramps on the server as it is contained in the docker image.
:::

## Step 1: Docker configuration

Create a new file on the server named `docker-compose.yml` and insert the following contents:

```yaml
services:
  grampsweb: &grampsweb
    image: ghcr.io/gramps-project/grampsweb:latest
    restart: always
    ports:
      - "80:5000"  # host:docker
    environment:
      GRAMPSWEB_TREE: "Gramps Web"  # will create a new tree if not exists
      GRAMPSWEB_BASE_URL: "http://localhost"  # the address Gramps Web is reached at, used in links in e-mails
      GRAMPSWEB_CELERY_CONFIG__broker_url: "redis://grampsweb_redis:6379/0"
      GRAMPSWEB_CELERY_CONFIG__result_backend: "redis://grampsweb_redis:6379/0"
      GRAMPSWEB_RATELIMIT_STORAGE_URI: redis://grampsweb_redis:6379/1
      # GUNICORN_NUM_WORKERS: 8 # optional variable, each worker increases efficiency, but takes resources (CPU and RAM)
    depends_on:
      - grampsweb_redis
    volumes:
      - gramps_users:/app/users  # persist user database
      - gramps_index:/app/indexdir  # persist search index
      - gramps_thumb_cache:/app/thumbnail_cache  # persist thumbnails
      - gramps_cache:/app/cache  # persist export and report caches
      - gramps_secret:/app/secret  # persist flask secret
      - gramps_db:/root/.gramps/grampsdb  # persist Gramps database
      - gramps_media:/app/media  # persist media files
      - gramps_tmp:/tmp

  grampsweb_celery:
    <<: *grampsweb  # YAML merge key copying the entire grampsweb service config
    ports: []
    container_name: grampsweb_celery
    depends_on:
      - grampsweb
      - grampsweb_redis
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
    # don't inherit the labels of grampsweb, e.g. Traefik routing labels, which would
    # make the reverse proxy send web requests to the celery container as well
    labels: []

  grampsweb_redis:
    image: docker.io/valkey/valkey:8-alpine
    container_name: grampsweb_redis
    restart: always

volumes:
  gramps_users:
  gramps_index:
  gramps_thumb_cache:
  gramps_cache:
  gramps_secret:
  gramps_db:
  gramps_media:
  gramps_tmp:
```


This will generate six named volumes to make sure that all relevant data will persist when restarting the container.

:::note
If you adapt this file or use a different container platform, keep all three services: the web server, the Celery worker and Redis (or Valkey).
The worker runs long tasks such as imports, search indexing and reports, and needs the same configuration and volumes as the web server.
Running only the web server container is not supported in production, and setting `CELERY_CONFIG` without a running worker leaves tasks stuck in the queue.
:::

Set `GRAMPSWEB_BASE_URL` to the address Gramps Web will be reached at, e.g. `https://gramps.mydomain.com`. It is used to build links in e-mails, such as password resets. To send e-mails, also add the e-mail settings described in the [configuration](../configuration/).

:::caution
The above will make the API available on port 80 of the host machine **without SSL/TLS protection**. You can use this for local testing, but do not expose this directly to the internet, it is completely insecure!
:::

## Step 2: Secure access with SSL/TLS

The web API **must** be served to the public internet over HTTPS. There are several options, e.g.

- Using docker hosting that includes SSL/TLS automatically
- Using an Nginx Reverse Proxy with a Let's Encrypt certificate

See [Docker with Let's Encrypt](../lets_encrypt/) for how to set up the latter.

If you plan to use Gramps Web only on your local network, you can skip this step.

## Step 3: Start the server

Run

```
docker compose up -d
```

On first run, the app will display a first-run wizard that will allow you to

- Create an account for the owner (admin) user
- Import a family tree in Gramps XML (`.gramps`) format

## Step 4: Upload media files

There are several options for uploading media files.

- When using files stored on the same server as Gramps Web, you can mount a directory into the Docker container instead of using a named volume, i.e. `/home/server_user/gramps_media/:/app/media`instead of `gramps_media:/app/media`, and upload your media files there.
- When using media files [hosted on S3](../s3/), you can use he S3 Media Uploader Addon
- The arguably most convenient option is to use [Gramps Web Sync](../../administration/sync/).
