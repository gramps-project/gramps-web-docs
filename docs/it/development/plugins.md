---
title: Sviluppare plugin
description: Come scrivere, testare e pubblicare un plugin che estende Gramps Web con funzionalità aggiuntive.
---

Un plugin estende Gramps Web, ad esempio con pagine e schede del dashboard, senza modificare Gramps Web. È un modulo JavaScript che viene eseguito nel browser e funziona con l'albero tramite la [Gramps Web API](../backend/api/), con i permessi dell'utente che ha effettuato l'accesso. Non può aggiungere nulla al backend.

:::caution
L'API dei plugin è sperimentale e può ancora cambiare.
:::

## Dove trovare cosa

- [Modello di plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) – il repository da cui iniziare, con build, controlli e una pagina e una scheda di esempio
- [SDK dei plugin](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – il riferimento a tutto ciò che un plugin può usare
- [Plugin per l'inserimento dei dati](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – un esempio completo
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – dove vengono pubblicati i plugin

## Scrivere e testare un plugin

1. Crea un repository dal [modello di plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) e scegli una `key` e un nome come descritto nel relativo README. La key non può essere modificata dopo la prima release.
2. Esegui `npm install` e `npm run dev`. Il plugin sarà disponibile all'indirizzo `http://localhost:8002` e verrà ricompilato a ogni modifica.
3. Nel file [`config.js`](../../install_setup/frontend-config/) di un'installazione [locale di Gramps Web](../frontend/setup/), imposta l'indirizzo del plugin e ricarica la pagina:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web caricherà quindi il plugin a ogni caricamento della pagina, senza installarlo. Sono accettati solo gli indirizzi del tuo computer.

## Pubblicare un plugin

1. Assicurati che il repository sia pubblico, abbia una licenza open source riconosciuta da GitHub e contenga `package-lock.json`.
2. Pubblica una release GitHub il cui tag sia la `version` in `manifest.json`, ad esempio `1.0.0` o `v1.0.0`.
3. Apri una pull request che aggiunga il tuo repository a `plugins.yaml` in [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins).

Dopo che un responsabile lo avrà esaminato e unito, i proprietari degli alberi potranno installare il plugin, che comparirà nella [lista dei plugin](../../plugins/) entro circa un giorno. La lista prende nome e descrizione, nonché le relative `translations`, se presenti, da `manifest.json` e contiene un link al tuo repository; descrivi quindi nel README cosa fa il plugin e come usarlo.

### Nuove versioni

Ogni release GitHub successiva viene pubblicata entro circa un'ora, senza bisogno di un'altra pull request. Le relative note di rilascio vengono mostrate ai proprietari degli alberi quando effettuano l'aggiornamento. Le pre-release non vengono pubblicate.

Una release che non viene compilata o non supera i controlli viene ignorata e non viene riprovata, quindi correggila con una nuova release. `npm run check` esegue gli stessi controlli sul tuo computer.

## Ospitare i tuoi plugin

Per offrire plugin solo sul tuo server, ad esempio, puoi eseguire un mirror: un sito come `plugins.grampsweb.org` con i plugin che scegli tu. I repository dei plugin devono comunque essere pubblici. Consulta il [README di gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror) per sapere come crearne uno e [`pluginMirrors`](../../install_setup/frontend-config/#plugins) per sapere come usarlo.
