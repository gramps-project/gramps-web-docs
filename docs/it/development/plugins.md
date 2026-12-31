---
title: Sviluppare plugin
description: Come scrivere, testare e pubblicare un plugin che estende Gramps Web con funzionalità aggiuntive.
---

Un plugin estende Gramps Web, ad esempio con pagine, schede del dashboard, grafici dell'albero genealogico e sezioni nelle pagine delle persone o dei luoghi, senza modificare Gramps Web. È un modulo JavaScript che viene eseguito nel browser e interagisce con l'albero tramite la [Gramps Web API](../backend/api/), con i permessi dell'utente che ha effettuato l'accesso. Non può aggiungere nulla al backend.

:::caution
L'API dei plugin è sperimentale e può ancora cambiare.
:::

## Dove trovare cosa

- [Modello di plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) – il repository da cui iniziare, con build, controlli e una pagina e una scheda di esempio
- [SDK dei plugin](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – il riferimento per tutto ciò che un plugin può utilizzare
- [Plugin per l'inserimento dei dati](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – un esempio completo
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – dove vengono pubblicati i plugin

## Scrivere e testare un plugin

1. Crea un repository a partire dal [modello di plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) e scegli una `key` e un nome come descritto nel relativo README. La key non può essere modificata dopo la prima release.
2. Esegui `npm install` e `npm run dev`. Il plugin sarà disponibile all'indirizzo `http://localhost:8002` e verrà ricompilato a ogni modifica.
3. Nel file [`config.js`](../../install_setup/frontend-config/) di un'installazione [locale di Gramps Web](../frontend/setup/), imposta l'indirizzo del plugin e ricarica la pagina:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web carica quindi il plugin a ogni caricamento della pagina, senza installarlo. Sono accettati solo gli indirizzi del tuo computer.

## Pubblicare un plugin

1. Assicurati che il repository sia pubblico, abbia una licenza open source riconosciuta da GitHub e contenga `package-lock.json`.
2. Pubblica una release GitHub il cui tag corrisponda alla `version` in `manifest.json`, ad esempio `1.0.0` o `v1.0.0`.
3. Apri una pull request per aggiungere il tuo repository a `plugins.yaml` in [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins).

Dopo che un maintainer lo avrà esaminato e unito, i proprietari degli alberi potranno installare il plugin, che apparirà nella [lista dei plugin](../../plugins/) entro circa un giorno. La lista prende da `manifest.json` il nome e la descrizione, oltre alle relative `translations`, se presenti, e rimanda al tuo repository; descrivi quindi nel README cosa fa il plugin e come utilizzarlo.

### Nuove versioni

Ogni release GitHub successiva viene pubblicata entro circa un'ora, senza un'altra pull request. Le relative note di rilascio vengono mostrate ai proprietari degli alberi quando effettuano l'aggiornamento. Le versioni preliminari non vengono pubblicate.

Una release che non viene compilata o non supera i controlli viene ignorata e non viene sottoposta a un nuovo tentativo, quindi correggila con una nuova release. `npm run check` esegue gli stessi controlli sul tuo computer.

## Ospitare i propri plugin

Per offrire plugin solo sul tuo server, ad esempio, puoi eseguire un mirror: un sito come `plugins.grampsweb.org` con la tua selezione di plugin. I repository dei plugin devono comunque essere pubblici. Consulta il [README di gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror) per sapere come crearne uno e [`pluginMirrors`](../../install_setup/frontend-config/#plugins) per sapere come utilizzarlo.
