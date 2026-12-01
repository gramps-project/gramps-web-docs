---
title: Configurazione di HTTPS con Let's Encrypt e Docker Compose
description: Come servire Gramps Web tramite HTTPS con un proxy inverso Nginx e certificati Let's Encrypt automatici in Docker Compose.
---

Quando viene reso accessibile su Internet, Gramps Web **deve** utilizzare la crittografia HTTPS.

Un'opzione particolarmente comoda consiste nell'utilizzare un proxy inverso Nginx containerizzato con la generazione automatica dei certificati Let's Encrypt. Questo risultato si ottiene con questo [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml).
(Il file [nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) deve essere salvato nella stessa directory per consentire il caricamento di file multimediali di grandi dimensioni su Gramps Web.)

Consulta la documentazione di [acme-companion](https://github.com/nginx-proxy/acme-companion) per scoprire come configurare il tuo dominio.
