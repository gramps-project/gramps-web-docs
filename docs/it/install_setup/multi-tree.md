---
title: Configurazione per ospitare più alberi
description: Come ospitare diversi alberi genealogici separati su un unico server Gramps Web e come aggiungere alberi e utenti.
---

Per impostazione predefinita, Gramps Web consente di accedere a un solo database di alberi genealogici (&ldquo;albero&rdquo;), specificato nel file di configurazione.

Tuttavia, a partire dalla versione 0.7.0 del backend dell'API di Gramps Web, è anche possibile distribuire più alberi da una singola installazione. Tuttavia, ogni utente è (attualmente) associato a un solo albero, quindi questa configurazione non è adatta per condividere alberi tra utenti, ma per ospitare più istanze Gramps Web isolate.

## Abilitare il supporto per più alberi

Per abilitare il supporto per più alberi, l'opzione di configurazione `TREE` deve essere impostata su un singolo asterisco `*`, ad esempio in un file di configurazione:

```python
TREE = "*"
```

In questo modo saranno accessibili tutti gli alberi nella directory del database Gramps del server (con autorizzazioni utente sufficienti). L'ID dell'albero è il nome della sottodirectory. Puoi elencare gli alberi esistenti (nomi e ID) con il comando

```bash
python -m gramps_webapi --config /app/config/config.cfg tree list
```

Inoltre, dovresti impostare l'opzione di configurazione `MEDIA_PREFIX_TREE` su `True` per assicurarti che i file multimediali siano archiviati in sottocartelle separate. In caso contrario, gli utenti possono accedere ai file multimediali appartenenti a un albero per il quale non dispongono dell'autorizzazione!

## Aggiungere un account utente a un albero specifico

Per aggiungere un utente a un albero specifico, aggiungi semplicemente l'opzione della riga di comando `--tree TREEID` al comando per aggiungere un utente. Puoi anche inviare una richiesta POST all'endpoint `/users/` con la proprietà `tree` impostata nel payload JSON.

I nomi utente devono essere univoci in *tutti* gli alberi. Gli indirizzi e-mail non devono essere univoci (a partire da Gramps Web API 3.22), quindi la stessa persona può, ad esempio, avere account in diversi alberi usando un unico indirizzo e-mail.

## Creare un nuovo albero

Per creare un nuovo albero, è consigliabile inviare una richiesta POST all'endpoint `/trees/` invece di usare la CLI di Gramps. In questo modo verrà usato un UUIDv4 come ID dell'albero, garantendo una sicurezza aggiuntiva poiché il nome non può essere indovinato. Per gli alberi appena creati viene usato il backend del database impostato nell'opzione di configurazione `NEW_DB_BACKEND`: SQLite (il valore predefinito) o SharedPostgreSQL. Consulta [Usare un database PostgreSQL](../postgres/) per i dettagli.


## Autorizzare

Per autorizzarti (recuperare un token), sono necessari solo il nome utente e la password, come nella modalità con un solo albero, poiché l'ID dell'albero è noto per ogni utente e quindi non è necessario fornirlo.


## Migrare i file multimediali esistenti

Se vuoi migrare un'istanza Gramps Web esistente al supporto per più alberi e usi file multimediali locali, puoi semplicemente spostarli in una sottocartella della posizione originale, usando l'ID dell'albero come nome.

Se usi file multimediali ospitati su S3, puoi usare lo script fornito nella directory `scripts` del repository `gramps-web-api`:

```bash
python scripts/s3_rename.py BUCKET_NAME TREE_ID
```

Questo presuppone che le chiavi di accesso pertinenti siano già impostate come variabili d'ambiente.


## Migrare il database utenti esistente

Se vuoi abilitare il supporto per più alberi e riutilizzare gli utenti esistenti, devi assegnarli a un albero specifico. Puoi usare il seguente comando fornito a questo scopo,

```bash
python -m gramps_webapi --config /app/config/config.cfg user fill-tree TREE_ID
```


## Personalizzare il frontend

La pagina di registrazione accessibile dalla pagina di accesso non funziona in una configurazione con più alberi, poiché è necessario specificare un albero per la registrazione. È quindi consigliabile impostare `hideRegisterLink` su `true` nella [configurazione del frontend](../frontend-config/).
