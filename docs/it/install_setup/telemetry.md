---
title: Telemetria
description: Quali dati di telemetria anonimi invia un server Gramps Web, perché e come disabilitarli.
---

A partire dalla versione 3.2.0 dell'API di Gramps Web, Gramps Web invia per impostazione predefinita ogni 24 ore dati di telemetria completamente anonimizzati a un endpoint di analisi controllato dal team di Gramps Web. Questa pagina contiene informazioni sui dati di telemetria raccolti, sul loro utilizzo e su come disabilitarli, se lo desideri.

## Quali dati vengono raccolti?

I dati di telemetria sono un piccolo payload JSON nella forma seguente:

```json
{
  "server_uuid": "c04325bfa7ae4578bcf134ec8fc046a7",
  "tree_uuid": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
  "timestamp": 1701234567,
}
```

Come puoi verificare tu stesso [nel codice sorgente](https://github.com/gramps-project/gramps-web-api/blob/master/gramps_webapi/api/telemetry.py#L83-L87), gli identificatori del server e dell'albero sono univoci per il server e l'albero, ma non contengono informazioni personali identificabili. Il `timestamp` è l'ora corrente espressa come timestamp Unix

## Perché vengono raccolti i dati?

L'invio di un identificatore univoco una volta al giorno consente al team di Gramps Web di monitorare quanti server univoci eseguono Gramps Web e quanti alberi univoci vengono utilizzati.

Questo è importante per comprendere l'impatto sui servizi esterni utilizzati da Gramps Web, come le mappe.

## Come vengono raccolti i dati?

Quando viene effettuata una richiesta al tuo server API di Gramps Web, il sistema verifica se la telemetria è stata inviata nelle ultime 24 ore (controllando una chiave nella cache locale). In caso contrario, il payload precedente viene inviato a un endpoint che registra i dati.

L'endpoint di registrazione è ospitato su Google Cloud Run e viene distribuito direttamente da un [repository open source](https://github.com/DavidMStraub/cloud-run-telemetry), quindi puoi verificare come vengono elaborati i dati.

## Cosa verrà fatto con i dati?

Innanzitutto, il team di Gramps Web non utilizzerà dati oltre al payload anonimizzato, che potrebbero essere ipoteticamente raccolti (come l'indirizzo IP del server).

Gli ID anonimizzati e il timestamp raccolti saranno aggregati per produrre grafici come:

- Numero di installazioni attive di Gramps Web in funzione del tempo
- Numero di alberi attivi di Gramps Web in funzione del tempo

Questi grafici saranno pubblicati sul sito della documentazione di Gramps Web.

## Come disabilitare la telemetria?

Poiché i dati statistici sono utili al team di Gramps Web e abbiamo garantito che non vengano inviati dati personali identificabili, **ti saremmo grati se non disabilitassi la telemetria!**

Tuttavia, Gramps Web lascia agli utenti il pieno controllo, quindi naturalmente puoi scegliere di disabilitare la funzionalità, se lo desideri.

Per farlo, imposta semplicemente l'opzione di configurazione `DISABLE_TELEMETRY` su `True` (ad esempio impostando la variabile di ambiente `GRAMPSWEB_DISABLE_TELEMETRY` su `true` &ndash; consulta la [documentazione sulla configurazione](../configuration/) per i dettagli).
