---
title: Prova in locale
description: Come provare Gramps Web sul tuo computer con un singolo comando Docker.
---

Per provare Gramps Web sul tuo computer (Linux, Mac o Windows) senza interferire con la tua installazione di Gramps Desktop, puoi usare Docker con il comando seguente:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

In questo modo sarà disponibile una nuova istanza vuota di Gramps Web all'indirizzo [http://localhost:5055](http://localhost:5055), dove potrai creare un utente amministratore e importare un file XML di Gramps.

:::note
Poiché questa configurazione semplice non consente di eseguire attività lunghe in un processo separato, l'importazione di un file XML di Gramps di grandi dimensioni potrebbe non riuscire a causa di un timeout nell'assistente alla prima esecuzione.
:::

Per usare i file multimediali dal tuo computer, puoi montare la cartella multimediale di Gramps nel container con

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Tieni presente che le modifiche apportate al database non saranno mantenute quando riavvierai il container. Per configurare correttamente Gramps Web, continua a leggere la sezione [Deployment](../deployment/).
