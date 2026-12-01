---
title: Configuración de HTTPS con Let's Encrypt y Docker Compose
description: Cómo servir Gramps Web mediante HTTPS con un proxy inverso de Nginx y certificados de Let's Encrypt automáticos en Docker Compose.
---

Cuando se sirve en la Internet pública, Gramps Web **debe** utilizar cifrado HTTPS.

Una opción especialmente práctica es utilizar un proxy inverso de Nginx en Docker con generación automatizada de certificados de Let's Encrypt. Esto se consigue con este [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml).
(El archivo [nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) debe almacenarse en el mismo directorio para permitir la carga de archivos multimedia grandes en Gramps Web).

Consulta la documentación de [acme-companion](https://github.com/nginx-proxy/acme-companion) para saber cómo configurar tu dominio.
