---
title: Prova in locale
description: Come provare Gramps Web sul tuo computer con un singolo comando Docker.
---

Per provare Gramps Web sul tuo computer locale (Linux, Mac o Windows) senza interferire con l'installazione di Gramps Desktop, puoi usare Docker con il seguente comando:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

In questo modo una nuova istanza vuota di Gramps Web sarà accessibile all'indirizzo [http://localhost:5055](http://localhost:5055), dove puoi creare un utente amministratore e importare un file XML di Gramps.

:::note
Questa configurazione semplice è pensata solo per provare Gramps Web e non è supportata per l'uso in produzione.
Poiché non consente di eseguire attività lunghe in un processo separato, l'importazione di un file XML di Gramps di grandi dimensioni potrebbe non riuscire a causa di un timeout nell'assistente al primo avvio.
:::

Per usare i file multimediali dal tuo computer, puoi montare la cartella dei file multimediali di Gramps nel container con

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Tieni presente che le modifiche apportate al database non saranno persistenti quando riavvii il container. Per configurare correttamente Gramps Web, continua a leggere la sezione [Distribuzione](../deployment/).
