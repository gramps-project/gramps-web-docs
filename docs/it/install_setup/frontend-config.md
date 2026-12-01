---
title: Personalizzazione del frontend
description: Come modificare il comportamento del frontend di Gramps Web con le opzioni nel file config.js.
---

Il frontend di Gramps Web è un'applicazione Javascript distribuita come insieme di file statici HTML, CSS e Javascript. Normalmente, per il frontend non è necessaria alcuna configurazione speciale. Tuttavia, è possibile modificare alcuni comportamenti impostando le opzioni appropriate nel file `config.js` alla radice della distribuzione.

Il file dovrebbe avere la seguente struttura:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Sono disponibili le seguenti chiavi delle opzioni.

Chiave |Tipo | Descrizione 
----|-----|-----------
`hideDNALink` | boolean | Se è true, nasconde il link al DNA nella barra di navigazione.
`hideRegisterLink` | boolean | Se è true, nasconde il link alla registrazione nella pagina di accesso. Dovresti usare questa opzione per le distribuzioni con più alberi. Nasconde solo il link; per impedire la registrazione, imposta `REGISTRATION_DISABLED` nella [configurazione del server](../configuration/), che, a partire da Gramps Web API 3.26, nasconde anch'essa il link.
`loginRedirect` | string | URL a cui reindirizzare quando non hai effettuato l'accesso e navighi verso una pagina diversa da "login" o "register"
`mapBaseStyleLight` | string | URL dello stile MapLibre per la mappa di base nel tema chiaro (predefinito: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL dello stile MapLibre per la mappa di base nel tema scuro (predefinito: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL dello stile MapLibre per la sovrapposizione OpenHistoricalMap (predefinito: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Se è false, rimuove dal mapa il livello [edifici di Wikidata](../../user-guide/map/#wikidata-buildings) (predefinito: true)
