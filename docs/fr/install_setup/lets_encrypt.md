---
title: Configurer HTTPS avec Let's Encrypt et Docker Compose
description: Comment servir Gramps Web via HTTPS avec un proxy inverse Nginx et des certificats Let's Encrypt générés automatiquement dans Docker Compose.
---

Lorsqu’il est accessible depuis Internet, Gramps Web **doit** utiliser le chiffrement HTTPS.

Une option particulièrement pratique consiste à utiliser un proxy inverse Nginx conteneurisé avec la génération automatisée de certificats Let's Encrypt. Pour ce faire, utilisez ce fichier [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml).
(Le fichier [nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) doit être stocké dans le même répertoire afin d’autoriser le téléversement de fichiers multimédias volumineux vers Gramps Web.)

Veuillez consulter la documentation d’[acme-companion](https://github.com/nginx-proxy/acme-companion) pour savoir comment configurer votre domaine.
