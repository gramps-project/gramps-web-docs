---
title: Configurando HTTPS com Let's Encrypt e Docker Compose
description: Como disponibilizar o Gramps Web via HTTPS com um proxy reverso Nginx e certificados Let's Encrypt automáticos no Docker Compose.
---

Quando disponibilizado na internet pública, o Gramps Web **deve** usar criptografia HTTPS.

Uma opção particularmente conveniente é usar um proxy reverso Nginx em contêiner com geração automatizada de certificados Let's Encrypt. Isso é obtido com este [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml).
O arquivo [nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) precisa ser armazenado no mesmo diretório para permitir o upload de arquivos de mídia grandes para o Gramps Web.

Consulte a documentação do [acme-companion](https://github.com/nginx-proxy/acme-companion) para saber como configurar seu domínio.
