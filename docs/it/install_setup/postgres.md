---
title: Utilizzo di un database PostgreSQL
description: Come archiviare gli alberi genealogici di Gramps Web, il database degli utenti e l'indice di ricerca in PostgreSQL anziché in SQLite.
---

Per impostazione predefinita, Gramps Web archivia ogni albero genealogico nel proprio file di database SQLite. Non richiede servizi aggiuntivi, i backup sono semplici quanto copiare i file e funziona bene per la maggior parte delle installazioni, comprese quelle che [ospitano più alberi](../multi-tree/).

In alternativa, gli alberi genealogici possono essere ospitati su un server PostgreSQL utilizzando l'addon SharedPostgreSQL, che mantiene tutti gli alberi in un unico database. Questa soluzione può essere utile se esegui già un server PostgreSQL e vuoi gestire lì i backup e il monitoraggio, oppure se prevedi che molti utenti modifichino i dati contemporaneamente. PostgreSQL può anche ospitare il [database degli utenti](#using-a-postgresql-database-for-the-user-database) e l'[indice di ricerca](#using-a-postgresql-database-for-the-search-index), indipendentemente da dove sono archiviati gli alberi genealogici.

:::caution[Addon PostgreSQL deprecato]
Il precedente addon PostgreSQL, che archivia un singolo albero genealogico per database, è deprecato a partire da Gramps Web API 3.24 e non sarà più supportato in Gramps Web API 4.0, perché non è compatibile con l'hosting di più alberi, che diventerà l'impostazione predefinita in quella versione. Se lo stai utilizzando, consulta [Spostamento di un albero dall'addon PostgreSQL a SharedPostgreSQL](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql).
:::

## Configurazione del server PostgreSQL

L'opzione più semplice consiste nell'eseguire il server PostgreSQL in un container sullo stesso host Docker di Gramps Web, utilizzando Docker Compose.

Gramps richiede che sul server PostgreSQL siano installate le impostazioni locali per ordinare correttamente gli oggetti nelle diverse lingue, mentre le immagini PostgreSQL predefinite non ne includono alcuna. L'immagine [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) le aggiunge. Per utilizzarla, aggiungi la seguente sezione al file `docker-compose.yml`:
```yaml
  postgres_gramps:
    image: ghcr.io/davidmstraub/gramps-postgres:latest
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: postgres_password_admin
      POSTGRES_PASSWORD_GRAMPS: postgres_password_gramps
      POSTGRES_PASSWORD_GRAMPS_USER: postgres_password_gramps_user
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
e aggiungi anche `postgres_data:` come chiave nella sezione `volumes:` di questo file YAML. L'immagine contiene due database, ciascuno con il proprio utente e la propria password: `gramps` per i dati genealogici e `grampswebuser` per il database degli utenti di Gramps Web.

Se invece utilizzi un tuo server PostgreSQL, crea un database denominato `gramps` in cui l'utente configurato possa creare tabelle e assicurati che siano installate le impostazioni locali necessarie ai tuoi utenti.

## Configurazione di Gramps Web

I nuovi alberi genealogici vengono creati nel database SharedPostgreSQL quando Gramps Web viene eseguito in [modalità multi-albero](../multi-tree/) e l'opzione di configurazione `NEW_DB_BACKEND` è impostata su `sharedpostgresql`. Con la configurazione Docker Compose precedente, aggiungi quanto segue sotto la chiave `environment:` del servizio `grampsweb` in `docker-compose.yml`:

```yaml
      # enable multi-tree mode
      GRAMPSWEB_TREE: "*"
      GRAMPSWEB_MEDIA_PREFIX_TREE: true
      # create new trees in the SharedPostgreSQL database
      GRAMPSWEB_NEW_DB_BACKEND: sharedpostgresql
      # The host and port of the PostgreSQL server. The
      # host is the name of the PostgreSQL service above
      GRAMPSWEB_POSTGRES_HOST: postgres_gramps
      GRAMPSWEB_POSTGRES_PORT: 5432
      # The credentials must agree with the ones used for
      # the PostgreSQL container
      GRAMPSWEB_POSTGRES_USER: gramps
      GRAMPSWEB_POSTGRES_PASSWORD: postgres_password_gramps
```

Consulta [Configurazione](../configuration/) per una descrizione di tutte queste opzioni. Nota che l'host e la porta vengono salvati con ogni albero al momento della sua creazione, quindi modificarli in seguito avrà effetto solo sui nuovi alberi.

## Creazione di un albero e importazione dei dati

Per creare un nuovo albero, invia una richiesta POST all'endpoint `/trees/` come descritto in [Configurazione per l'hosting di più alberi](../multi-tree/#create-a-new-tree). La risposta contiene l'ID del nuovo albero, che ti serve per [creare l'account del proprietario dell'albero](../../administration/owner/#multi-tree-setup-create-tree-owner-account).

Dopo che il proprietario dell'albero ha effettuato l'accesso, può [importare](../../administration/import/) un albero genealogico esistente, ad esempio un file XML di Gramps esportato da Gramps Desktop, tramite l'interfaccia web.

## Utilizzo di un database PostgreSQL per il database degli utenti

Il database degli utenti è solitamente un file SQLite, indipendentemente da dove sono ospitati gli alberi genealogici. Per utilizzare PostgreSQL, imposta l'opzione di configurazione `USER_DB_URI` sull'URL di un database PostgreSQL. Con l'immagine `gramps-postgres` precedente, utilizza il database `grampswebuser`:
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## Utilizzo di un database PostgreSQL per l'indice di ricerca

Anche l'indice di ricerca viene archiviato in SQLite per impostazione predefinita. Per utilizzare PostgreSQL, imposta l'opzione di configurazione `SEARCH_INDEX_DB_URI` sull'URL di un database PostgreSQL. Con l'immagine `gramps-postgres` precedente, puoi utilizzare il database `gramps`, indipendentemente dal fatto che anche gli alberi genealogici siano ospitati lì:
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

L'indice di ricerca richiede PostgreSQL 12 o versioni successive.

## Spostamento di un albero dall'addon PostgreSQL a SharedPostgreSQL

Le installazioni meno recenti possono ospitare il proprio albero genealogico con l'addon PostgreSQL, che archivia un singolo albero per database ed è deprecato. Per sapere quale addon utilizza un albero, controlla il file `database.txt` nella sottodirectory dell'albero all'interno della directory del database di Gramps: contiene `postgresql` per il deprecato addon PostgreSQL e `sharedpostgresql` per SharedPostgreSQL.

Per spostare un albero dall'addon PostgreSQL a SharedPostgreSQL nella stessa installazione, mantenendo gli account utente e i file multimediali:

1. [Esporta il tuo albero genealogico](../../administration/export/#export-the-family-tree-as-gramps-xml) come file XML di Gramps (`.gramps`), utilizzando un account che possa visualizzare i record privati.
2. Modifica la configurazione come descritto in [Configurazione di Gramps Web](#configuring-gramps-web). Puoi continuare a utilizzare il container `gramps-postgres` esistente.
3. [Crea un nuovo albero](../multi-tree/#create-a-new-tree) e annota il relativo ID.
4. Assegna gli account utente esistenti al nuovo albero, come descritto in [Migrazione del database degli utenti esistente](../multi-tree/#migrate-existing-user-database).
5. Sposta i file multimediali nella posizione prevista per il nuovo albero, come descritto in [Migrazione dei file multimediali esistenti](../multi-tree/#migrate-existing-media-files).
6. Accedi e [importa](../../administration/import/) il file XML di Gramps nel nuovo albero.

Conserva il file XML di Gramps fino a quando non avrai verificato che il nuovo albero sia completo.

Se invece stai effettuando lo spostamento verso un'installazione separata di Gramps Web, segui i passaggi descritti in [Spostamento verso un'altra istanza di Gramps Web](../../administration/export/#move-to-a-different-gramps-web-instance).

## Problemi

In caso di problemi, controlla l'output dei log di Gramps Web e del server PostgreSQL. Nel caso di Docker, puoi farlo con

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Se sospetti che ci sia un problema con Gramps Web (o con la documentazione), segnala un problema [su Github](https://github.com/gramps-project/gramps-web-api/issues).


Translated document in Italian:
