---
title: Personalizzare il frontend
description: Come modificare il comportamento del frontend di Gramps Web con le opzioni nel file config.js.
---

Il frontend di Gramps Web è un'applicazione Javascript distribuita come insieme di file statici HTML, CSS e Javascript. Normalmente non è necessaria alcuna configurazione speciale per il frontend. Tuttavia, è possibile modificare alcuni comportamenti impostando le opzioni appropriate nel file `config.js` alla radice della distribuzione.

Il file deve avere la seguente struttura:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Con la [configurazione basata su Docker Compose](../deployment/), crea il file `config.js` accanto al tuo `docker-compose.yml`. Poi montalo aggiungendo l'ultima riga qui sotto a `volumes:` del blocco `grampsweb:`:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Esegui `docker compose up -d` per applicare la modifica. Crea il file prima di farlo: se manca, Docker crea invece una directory con quel nome. Se modifichi il file in seguito, esegui `docker compose restart grampsweb`.

Sono disponibili le seguenti chiavi di opzione.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Se è true, nasconde il link al DNA nella barra di navigazione.
`hideRegisterLink` | boolean | Se è true, nasconde il link di registrazione nella pagina di accesso. Dovrebbe essere utilizzata per le distribuzioni con più alberi. Nasconde solo il link; per disabilitare la registrazione, imposta `REGISTRATION_DISABLED` nella [configurazione del server](../configuration/), che a partire da Gramps Web API 3.26 nasconde anch'essa il link.
`loginRedirect` | string | URL a cui reindirizzare quando non hai effettuato l'accesso e navighi verso una pagina diversa da "login" o "register"
`mapBaseStyleLight` | string | URL dello stile MapLibre per la mappa di base nel tema chiaro (impostazione predefinita: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL dello stile MapLibre per la mappa di base nel tema scuro (impostazione predefinita: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL dello stile MapLibre per la sovrapposizione OpenHistoricalMap (impostazione predefinita: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Se è false, rimuove dal riquadro la cartografia degli [edifici di Wikidata](../../user-guide/map/#wikidata-buildings) (impostazione predefinita: true)
`pluginDevUrl` | string | Indirizzo di un plugin da caricare durante lo [sviluppo dei plugin](../../development/plugins/). Sono accettati solo indirizzi locali.
`pluginMirrors` | array | Siti da cui è possibile installare i plugin (impostazione predefinita: `https://plugins.grampsweb.org`), vedi [sotto](#plugins)
`pluginsEnabled` | boolean | Se è false, non è possibile installare o caricare [plugin](../../administration/plugins/) (impostazione predefinita: true)

## Plugin

I proprietari degli alberi possono installare [plugin](../../administration/plugins/) e ogni utente decide se caricarli. Per disattivare i plugin per l'intero server, imposta `pluginsEnabled` su `false`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

I plugin vengono installati da `https://plugins.grampsweb.org`. Per utilizzare [un altro mirror](../../development/plugins/#host-your-own-plugins), imposta `pluginMirrors`. Sostituisce quello predefinito, quindi elencali entrambi se vuoi mantenerlo:

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

I plugin vengono caricati solo se Gramps Web è servito tramite HTTPS o su `localhost`. Se il tuo server web invia una Content Security Policy, deve consentire `blob:` in `script-src` e gli indirizzi dei mirror in `connect-src`.
