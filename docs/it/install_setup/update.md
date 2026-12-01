---
title: Aggiorna Gramps Web
description: Come aggiornare un'installazione di Gramps Web basata su Docker Compose alla versione più recente.
---

Se utilizzi uno dei metodi di installazione basati su Docker Compose, aggiornare Gramps Web alla versione più recente è semplice. Nella cartella in cui si trova il tuo `docker-compose.yml`, esegui i seguenti comandi

```bash
docker compose pull
docker compose up -d
```

Per gli aggiornamenti a versioni minori di [Gramps Web API](https://github.com/gramps-project/gramps-web-api), questo è tutto ciò che serve. Tuttavia, consulta le [note di rilascio di Gramps Web API](https://github.com/gramps-project/gramps-web-api/releases), poiché potrebbero esserci modifiche incompatibili che richiedono ulteriore attenzione o modifiche alla configurazione.

Tieni presente che l'immagine Docker predefinita `grampsweb:latest` combina sempre la versione più recente dell'API con la versione più recente del frontend. Se vuoi aggiornare separatamente i due componenti, operazione possibile, è necessaria una configurazione più complessa di quella descritta qui.
