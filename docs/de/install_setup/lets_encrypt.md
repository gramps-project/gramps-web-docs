---
title: Einrichten von HTTPS mit Let's Encrypt und Docker Compose
description: So stellst du Gramps Web mit einem Nginx-Reverse-Proxy und automatischen Let's-Encrypt-Zertifikaten in Docker Compose über HTTPS bereit.
---

Wenn Gramps Web im öffentlichen Internet bereitgestellt wird, **muss** HTTPS-Verschlüsselung verwendet werden.

Eine besonders praktische Möglichkeit ist die Verwendung eines dockerisierten Nginx-Reverse-Proxys mit automatischer Generierung von Let's-Encrypt-Zertifikaten. Dies wird mit dieser [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml) erreicht.
(Die [nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) muss im selben Verzeichnis gespeichert werden, damit das Hochladen großer Mediendateien in Gramps Web möglich ist.)

Informationen zum Einrichten deiner Domain findest du in der Dokumentation zu [acme-companion](https://github.com/nginx-proxy/acme-companion).
