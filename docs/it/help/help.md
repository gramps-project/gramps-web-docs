---
title: Ottenere aiuto
description: Dove porre domande su Gramps Web, come segnalare problemi e come suggerire nuove funzionalità.
---

Se riscontri problemi o hai bisogno di aiuto con Gramps Web, scegli una delle seguenti opzioni.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Forum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Problemi del backend</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Problemi del frontend</a>

Di seguito trovi alcune indicazioni su dove rivolgerti per prima cosa.

## Porre domande

Il forum ufficiale Gramps Discourse ha una [categoria separata per Gramps Web](https://gramps.discourse.group/c/gramps-web/). Usala per porre qualsiasi domanda tu possa avere su Gramps Web, ad esempio

- Domande sull'utilizzo di Gramps Web
- Domande sulla configurazione di Gramps Web
- Risoluzione dei problemi relativi a un'installazione di Gramps Web
- Idee per migliorare Gramps Web
- ...

## Segnalare problemi

Se riscontri un problema che ritieni essere un bug di Gramps Web, segnalalo tramite GitHub.

Esistono due repository GitHub distinti per il codice utilizzato in Gramps Web: uno per l'interfaccia utente (&ldquo;frontend&rdquo;) e uno per il codice del server (&ldquo;backend&rdquo;):

- [Problemi del frontend](https://github.com/gramps-project/gramps-web/issues)
- [Problemi del backend](https://github.com/gramps-project/gramps-web-api/issues)


Se non sai con certezza dove aprire una segnalazione, non preoccuparti e scegli semplicemente uno dei due &ndash; i responsabili del progetto potranno trasferire la segnalazione, se necessario.

In ogni caso, includi sempre nella segnalazione le seguenti informazioni:

- Dettagli sulla tua configurazione (ad esempio un file docker-compose con i valori sensibili oscurati, oppure indica se stai utilizzando una versione ospitata, come Grampshub, o un'immagine preconfigurata, come DigitalOcean)
- Informazioni sulla versione. Per ottenerle, vai alla scheda "Informazioni di sistema" nella pagina Impostazioni di Gramps Web e copia/incolla i valori nella casella, che dovrebbe essere simile a questa:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Suggerire miglioramenti

Per idee generali e discussioni sui miglioramenti futuri, sentiti libero di aprire una discussione nel [forum](https://gramps.discourse.group/c/gramps-web/). Potresti anche voler controllare le pagine delle segnalazioni (vedi i link sopra) per verificare se una determinata funzionalità è già pianificata o in fase di sviluppo.

Per miglioramenti specifici e di portata limitata, sentiti libero di aprire direttamente una segnalazione con una richiesta di funzionalità nel repository Github appropriato, frontend o backend.
