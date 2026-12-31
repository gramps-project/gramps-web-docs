---
title: Distribuire Gramps Web con Docker
description: Guida passo passo all'hosting autonomo di Gramps Web sul tuo server con Docker Compose.
---

L'opzione più conveniente per ospitare Gramps Web sul tuo server (o server virtuale) consiste nell'utilizzare Docker Compose.

Supporremo che Docker e Docker Compose siano già installati nel tuo sistema. Puoi usare Windows, Mac OS o Linux come sistema host. Le architetture supportate includono non solo x86-64 (sistemi desktop), ma anche sistemi ARM come Raspberry Pi, che può fungere da server web economico, ma sufficientemente potente.

:::note
Non devi installare Gramps sul server, perché è incluso nell'immagine Docker.
:::

## Passaggio 1: configurazione di Docker

Crea un nuovo file sul server denominato `docker-compose.yml` e inserisci il seguente contenuto: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Verranno generati sei volumi denominati per garantire la persistenza di tutti i dati rilevanti al riavvio del container.

:::note
Se adatti questo file o usi una piattaforma per container diversa, mantieni tutti e tre i servizi: il server web, il worker Celery e Redis (o Valkey).
Il worker esegue attività lunghe come importazioni, indicizzazione delle ricerche e report, e richiede la stessa configurazione e gli stessi volumi del server web.
In produzione non è supportato eseguire solo il container del server web; inoltre, impostare `CELERY_CONFIG` senza un worker in esecuzione lascia le attività bloccate nella coda.
:::

Imposta `GRAMPSWEB_BASE_URL` sull'indirizzo al quale sarà raggiungibile Gramps Web, ad esempio `https://gramps.mydomain.com`. Viene usato per creare i link nelle e-mail, ad esempio per la reimpostazione delle password. Per inviare e-mail, aggiungi anche le impostazioni e-mail descritte nella [configurazione](../configuration/).

:::caution
Quanto sopra renderà disponibile l'API sulla porta 80 della macchina host **senza protezione SSL/TLS**. Puoi usarla per i test locali, ma non esporla direttamente su Internet: è completamente insicuro!
:::

## Passaggio 2: proteggere l'accesso con SSL/TLS

L'API web **deve** essere resa disponibile su Internet tramite HTTPS. Esistono diverse opzioni, ad esempio:

- Usare un servizio di hosting Docker che includa automaticamente SSL/TLS
- Usare un reverse proxy Nginx con un certificato Let's Encrypt

Consulta [Docker con Let's Encrypt](../lets_encrypt/) per informazioni su come configurare quest'ultima opzione.

Se prevedi di usare Gramps Web solo sulla tua rete locale, puoi saltare questo passaggio.

## Passaggio 3: avviare il server

Esegui

```
docker compose up -d
```

Al primo avvio, l'applicazione visualizzerà una procedura guidata iniziale che ti permetterà di

- Creare un account per l'utente proprietario (amministratore)
- Importare un albero genealogico in formato Gramps XML (`.gramps`)

## Passaggio 4: caricare i file multimediali

Esistono diverse opzioni per caricare i file multimediali.

- Se usi file archiviati sullo stesso server di Gramps Web, puoi montare una directory nel container Docker invece di usare un volume denominato, ovvero `/home/server_user/gramps_media/:/app/media`invece di `gramps_media:/app/media`, e caricare lì i tuoi file multimediali.
- Se usi file multimediali [ospitati su S3](../s3/), puoi usare l'add-on S3 Media Uploader
- L'opzione probabilmente più conveniente consiste nell'usare [Gramps Web Sync](../../administration/sync/).
