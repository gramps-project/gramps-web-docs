---
title: Налаштування HTTPS за допомогою Let's Encrypt і Docker Compose
description: Як обслуговувати Gramps Web через HTTPS за допомогою зворотного проксі Nginx та автоматичних сертифікатів Let's Encrypt у Docker Compose.
---

Під час публікації в загальнодоступному Інтернеті Gramps Web **обов’язково** має використовувати шифрування HTTPS.

Особливо зручним варіантом є використання контейнеризованого зворотного проксі Nginx з автоматизованою генерацією сертифікатів Let's Encrypt. Це реалізовано за допомогою цього [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml).
Файл [nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) потрібно зберігати в тому самому каталозі, щоб дозволити завантаження великих медіафайлів до Gramps Web.

Дивіться документацію [acme-companion](https://github.com/nginx-proxy/acme-companion), щоб дізнатися, як налаштувати свій домен.
