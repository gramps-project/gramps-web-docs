---
title: Personalizzazione del frontend
---

Il frontend di Gramps Web è un'applicazione Javascript distribuita come insieme di file statici HTML, CSS e Javascript. Normalmente, per il frontend non è necessaria alcuna configurazione speciale. Tuttavia, è possibile modificare alcuni comportamenti impostando le opzioni appropriate nel file `config.js` nella radice della distribuzione.

Il file dovrebbe avere la seguente struttura:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Sono disponibili le seguenti chiavi di opzione.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Se true, nasconde il link al DNA nella barra di navigazione.
`hideRegisterLink` | boolean | Se true, nasconde il link di registrazione nella pagina di accesso. Dovresti usarlo per le distribuzioni con più alberi. Nasconde solo il link; per disabilitare la registrazione, imposta `REGISTRATION_DISABLED` nella [configurazione del server](../configuration/), che a partire da Gramps Web API 3.26 nasconde anch'essa il link.
`loginRedirect` | string | URL a cui reindirizzare quando non hai effettuato l'accesso e navighi verso una pagina diversa da "login" o "register"
`mapBaseStyleLight` | string | URL dello stile MapLibre per la mappa di base nel tema chiaro (impostazione predefinita: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL dello stile MapLibre per la mappa di base nel tema scuro (impostazione predefinita: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL dello stile MapLibre per la sovrapposizione OpenHistoricalMap (impostazione predefinita: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Se false, rimuove il livello [edifici Wikidata](../../user-guide/map/#wikidata-buildings) dalla mappa (impostazione predefinita: true)
