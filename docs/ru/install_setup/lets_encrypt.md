---
title: Настройка HTTPS с Let's Encrypt и Docker Compose
description: Как обслуживать Gramps Web по HTTPS с помощью обратного прокси Nginx и автоматических сертификатов Let's Encrypt в Docker Compose.
---

При публикации в интернете Gramps Web **обязательно должен** использовать шифрование HTTPS.

Особенно удобный вариант — использовать контейнеризированный обратный прокси Nginx с автоматической генерацией сертификатов Let's Encrypt. Это реализуется с помощью этого файла [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml).
(Файл [nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) необходимо сохранить в том же каталоге, чтобы разрешить загрузку больших медиафайлов в Gramps Web.)

Инструкции по настройке домена см. в документации [acme-companion](https://github.com/nginx-proxy/acme-companion).
