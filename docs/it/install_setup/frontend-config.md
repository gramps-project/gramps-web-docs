---
title: Personalizzazione del frontend
description: Come modificare il comportamento del frontend di Gramps Web con le opzioni nel suo file config.js.
---

Il frontend di Gramps Web è un'applicazione JavaScript distribuita come insieme di file statici HTML, CSS e JavaScript. Normalmente non è necessaria alcuna configurazione speciale per il frontend. Tuttavia, è possibile modificare alcuni comportamenti impostando le opzioni appropriate nel file `config.js` nella radice della distribuzione.

Il file deve avere la seguente struttura:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Con la [configurazione basata su Docker Compose](../deployment/), crea il file `config.js` accanto al tuo `docker-compose.yml`. Poi montalo aggiungendo l'ultima riga qui sotto ai `volumes:` del blocco `grampsweb:`:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... mantieni le voci esistenti
      - ./config.js:/app/static/config.js:ro
```

Esegui `docker compose up -d` per applicare la modifica. Crea il file prima di farlo: se non esiste, Docker crea invece una directory con quel nome. Se modifichi il file in seguito, esegui `docker compose restart grampsweb`.

Sono disponibili le seguenti chiavi delle opzioni.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Se è true, nasconde il link al DNA nella barra di navigazione.
`hideRegisterLink` | boolean | Se è true, nasconde il link di registrazione nella pagina di accesso. Dovrebbe essere usato per le distribuzioni con più alberi. Nasconde solo il link; per impedire la registrazione, imposta `REGISTRATION_DISABLED` nella [configurazione del server](../configuration/), che a partire da Gramps Web API 3.26 nasconde anch'essa il link.
`loginRedirect` | string | URL a cui reindirizzare quando non hai effettuato l'accesso e navighi verso una pagina diversa da "login" o "register"
`mapBaseStyleLight` | string | URL dello stile MapLibre per la mappa di base nel tema chiaro (valore predefinito: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL dello stile MapLibre per la mappa di base nel tema scuro (valore predefinito: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL dello stile MapLibre per la sovrapposizione OpenHistoricalMap (valore predefinito: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Se è false, rimuove dal mapa il livello degli [edifici Wikidata](../../user-guide/map/#wikidata-buildings) (valore predefinito: true)
`pluginDevUrl` | string | Indirizzo di un plugin da caricare durante lo [sviluppo dei plugin](../../development/plugins/). Sono accettati solo indirizzi locali.
`pluginMirrors` | array | Siti da cui è possibile installare i plugin (valore predefinito: `https://plugins.grampsweb.org`); vedi [sotto](#plugins)
`pluginsEnabled` | boolean | Se è true, i proprietari degli alberi possono installare i [plugin](../../administration/plugins/) (valore predefinito: false)

## Plugin

Per consentire ai proprietari degli alberi di installare i [plugin](../../administration/plugins/), imposta `pluginsEnabled`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true
}
```

I plugin vengono installati da `https://plugins.grampsweb.org`. Per usare [un altro mirror](../../development/plugins/#host-your-own-plugins), imposta `pluginMirrors`. Sostituisce quello predefinito, quindi elencali entrambi se vuoi mantenerlo:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true,
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'Il mio mirror', url: 'https://plugins.example.org'}
    ]
}
```

I plugin vengono caricati solo se Gramps Web è servito tramite HTTPS o su `localhost`. Se il tuo server web invia una Content Security Policy, deve consentire `blob:` in `script-src` e gli indirizzi dei mirror in `connect-src`.
