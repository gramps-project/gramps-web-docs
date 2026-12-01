---
title: Distribuire Gramps Web con Docker
description: Guida passo passo all'hosting autonomo di Gramps Web sul tuo server con Docker Compose.
---

L'opzione più conveniente per ospitare Gramps Web sul tuo server (o server virtuale) consiste nell'utilizzare Docker Compose.

Supporremo che Docker e Docker Compose siano già installati sul tuo sistema. Puoi usare Windows, Mac OS o Linux come sistema host. Le architetture supportate includono non solo x86-64 (sistemi desktop), ma anche sistemi ARM come un Raspberry Pi, che può fungere da server web economico, ma sufficientemente potente.

:::note
Non è necessario installare Gramps sul server, poiché è incluso nell'immagine Docker.
:::

## Passaggio 1: configurazione di Docker

Crea un nuovo file sul server denominato `docker-compose.yml` e inserisci il seguente contenuto: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Verranno creati sei volumi denominati per assicurarti che tutti i dati rilevanti persistano al riavvio del container.

Imposta `GRAMPSWEB_BASE_URL` sull'indirizzo al quale sarà possibile raggiungere Gramps Web, ad esempio `https://gramps.mydomain.com`. Viene utilizzato per creare i link nelle e-mail, ad esempio per la reimpostazione delle password. Per inviare e-mail, aggiungi anche le impostazioni e-mail descritte nella [configurazione](../configuration/).

:::caution
Quanto sopra renderà l'API disponibile sulla porta 80 della macchina host **senza protezione SSL/TLS**. Puoi utilizzarlo per i test locali, ma non esporlo direttamente a Internet: è completamente insicuro!
:::

## Passaggio 2: proteggere l'accesso con SSL/TLS

L'API web **deve** essere resa disponibile su Internet tramite HTTPS. Esistono diverse opzioni, ad esempio:

- Utilizzare un hosting Docker che includa automaticamente SSL/TLS
- Utilizzare un reverse proxy Nginx con un certificato Let's Encrypt

Consulta [Docker con Let's Encrypt](../lets_encrypt/) per sapere come configurare la prima opzione.

Se prevedi di utilizzare Gramps Web solo sulla tua rete locale, puoi saltare questo passaggio.

## Passaggio 3: avviare il server

Esegui

```
docker compose up -d
```

Al primo avvio, l'app visualizzerà una procedura guidata iniziale che ti consentirà di

- Creare un account per l'utente proprietario (amministratore)
- Importare un albero genealogico nel formato XML di Gramps (`.gramps`)

## Passaggio 4: caricare i file multimediali

Esistono diverse opzioni per caricare i file multimediali.

- Quando utilizzi file archiviati sullo stesso server di Gramps Web, puoi montare una directory nel container Docker invece di utilizzare un volume denominato, ovvero `/home/server_user/gramps_media/:/app/media`invece di `gramps_media:/app/media`, e caricare lì i tuoi file multimediali.
- Quando utilizzi file multimediali [ospitati su S3](../s3/), puoi utilizzare l'addon S3 Media Uploader
- L'opzione probabilmente più conveniente consiste nell'utilizzare [Gramps Web Sync](../../administration/sync/).
