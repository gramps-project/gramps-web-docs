---
title: Ottieni assistenza
description: Dove porre domande su Gramps Web, come ottenere risposte migliori dagli assistenti IA, come segnalare problemi e come suggerire nuove funzionalità.
---

Se riscontri problemi o hai bisogno di aiuto con Gramps Web, scegli una delle seguenti opzioni.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Forum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Problemi del backend</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Problemi del frontend</a>

Di seguito trovi alcune indicazioni su dove rivolgerti per prima cosa.

## Porre domande

Il forum ufficiale Gramps Discourse ha una [categoria separata per Gramps Web](https://gramps.discourse.group/c/gramps-web/). Usala per porre qualsiasi domanda su Gramps Web, ad esempio

- Domande sull'utilizzo di Gramps Web
- Domande sulla configurazione di Gramps Web
- Risoluzione dei problemi relativi a un'installazione di Gramps Web
- Idee per migliorare Gramps Web
- ...

## Chiedere aiuto a un assistente IA

Se l'[assistente IA](../../user-guide/chat/) è abilitato nel tuo Gramps Web, puoi chiedergli direttamente come fare qualcosa in Gramps Web: legge questa documentazione per rispondere a domande di questo tipo (Gramps Web API 3.27+).

Gli assistenti IA generici come ChatGPT o Claude spesso sanno poco di Gramps Web.
Per ottenere risposte migliori, fornisci all'assistente il link [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) insieme alla tua domanda: contiene l'elenco di tutte le pagine di questa documentazione, così l'assistente può leggere quelle di cui ha bisogno.
Le risposte potrebbero comunque essere errate, quindi verificale confrontandole con la documentazione.

## Segnalare problemi

Se riscontri un problema che ritieni essere un bug di Gramps Web, segnalalo tramite GitHub.

Esistono due repository GitHub separati per il codice utilizzato in Gramps Web: uno per l'interfaccia utente (&ldquo;frontend&rdquo;) e uno per il codice del server (&ldquo;backend&rdquo;):

- [Problemi del frontend](https://github.com/gramps-project/gramps-web/issues)
- [Problemi del backend](https://github.com/gramps-project/gramps-web-api/issues)


Se non sai dove aprire una segnalazione, non preoccuparti e scegli semplicemente uno dei due &ndash; i responsabili del progetto potranno trasferirla, se necessario.

In ogni caso, includi sempre nel tuo rapporto le seguenti informazioni:

- Dettagli sulla tua configurazione (ad es. un file docker-compose con i valori sensibili oscurati, oppure indica se stai utilizzando una versione ospitata, come Grampshub, o un'immagine preconfigurata, come DigitalOcean)
- Informazioni sulla versione. Per ottenerle, vai alla scheda "Informazioni di sistema" nella pagina Impostazioni di Gramps Web e copia/incolla i valori presenti nel riquadro, che dovrebbero essere simili a questi:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Suggerire miglioramenti

Per idee e discussioni generali sui miglioramenti futuri, sentiti libero di aprire una discussione nel [forum](https://gramps.discourse.group/c/gramps-web/). Puoi anche controllare le pagine delle segnalazioni (vedi i link sopra) per verificare se una determinata funzionalità è già pianificata o in fase di sviluppo.

Per miglioramenti specifici e di portata limitata, sentiti libero di aprire direttamente una segnalazione con una richiesta di funzionalità nel repository Github appropriato, frontend o backend.
