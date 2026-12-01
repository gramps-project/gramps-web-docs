---
title: Opsætning af HTTPS med Let's Encrypt og Docker Compose
description: Sådan leverer du Gramps Web over HTTPS med en Nginx-reverseproxy og automatiske Let's Encrypt-certifikater i Docker Compose.
---

Når Gramps Web er tilgængelig på det offentlige internet, **skal** du bruge HTTPS-kryptering.

En særligt praktisk mulighed er at bruge en Docker-baseret Nginx-reverseproxy med automatisk generering af Let's Encrypt-certifikater. Dette opnås med denne [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml).
Filen [nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) skal gemmes i den samme mappe for at gøre det muligt at uploade store mediefiler til Gramps Web.

Se dokumentationen til [acme-companion](https://github.com/nginx-proxy/acme-companion) for at få oplysninger om, hvordan du opsætter dit domæne.
