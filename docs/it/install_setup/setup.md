---
title: Installazione / configurazione di Gramps Web
description: 'Come scegliere un modo per ottenere Gramps Web: registrandoti per un''istanza ospitata oppure effettuando l''hosting autonomamente sul tuo hardware o nel cloud.'
---

Questa sezione tratta dell'installazione e della configurazione di Gramps Web, nonché delle altre opzioni per iniziare.

## Per iniziare con Gramps Web

Gramps Web è un'app web che viene eseguita su un server e a cui si accede tramite il browser web. È pensata per essere resa accessibile agli utenti autenticati tramite Internet.

Se vuoi usare Gramps Web per i tuoi dati di ricerca genealogica, devi scegliere una delle seguenti opzioni:

| Opzione | Configurazione tecnica | A chi è adatta |
|--------|-----------------|--------------|
| [Registrati per un'istanza ospitata](#sign-up-for-a-hosted-instance) | Nessuna | A chiunque voglia iniziare subito, senza gestire un server |
| [Hosting autonomo nel cloud](#self-host-in-the-cloud) | Parziale | Agli utenti che vogliono un server proprio, ma non il proprio hardware |
| [Hosting autonomo sul tuo hardware](#self-host-on-your-own-hardware) | Completa | Agli utenti che conoscono Docker e vogliono la massima flessibilità e il massimo controllo |

Tutte le opzioni eseguono lo stesso software open source: non esiste un'edizione a pagamento.

:::tip
Uno dei principi fondamentali di Gramps Web è lasciare agli utenti il controllo dei propri dati in qualsiasi momento, quindi migrare i dati da un'istanza a un'altra è semplice. Non preoccuparti di rimanere vincolato dopo aver scelto una delle opzioni!
:::

## Registrati per un'istanza ospitata

Un'istanza di Gramps Web ospitata è il modo più semplice per iniziare a usare Gramps Web, poiché non è richiesta alcuna installazione o configurazione.
Il provider gestisce il server, installa gli aggiornamenti ed esegue i backup; tu hai bisogno solo di un browser web.

Le istanze di Gramps Web ospitate sono offerte da [Grampshub](https://www.grampshub.com), un servizio di hosting a pagamento gestito da David Straub, lo sviluppatore principale di Gramps Web.
Grampshub finanzia parte dell'infrastruttura del progetto e contribuisce al suo sviluppo; consulta [Come Grampshub sostiene Gramps Web](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html).
La comunità open source di Gramps non si assume la responsabilità dei suoi servizi.

Se usi un'opzione ospitata per Gramps Web, puoi saltare il resto di questa sezione e passare direttamente alla sezione [Amministrazione](../../administration/admin/).

## Hosting autonomo nel cloud

Il modo più semplice per eseguire Gramps Web sul tuo server cloud è usare un'immagine cloud preinstallata, come la nostra [app DigitalOcean con installazione in un clic](../digital_ocean/).
Configura il server per te, ma sei tu responsabile degli aggiornamenti e dei backup.

In alternativa, puoi noleggiare un qualsiasi server virtuale e installare Gramps Web con Docker Compose, come descritto in [Esegui il deployment con Docker](../deployment/).

:::note
Gramps Web viene eseguito su un server dedicato e non è compatibile con le normali offerte di "hosting condiviso" per i siti web.
:::

## Hosting autonomo sul tuo hardware

Gramps Web viene eseguito su qualsiasi computer in grado di eseguire Docker, incluso un Raspberry Pi nel tuo seminterrato, poiché forniamo anche immagini Docker per l'architettura ARM.
Lo installi con Docker Compose e ti occupi autonomamente degli aggiornamenti, dei backup e di renderlo raggiungibile da Internet.

Consulta [Esegui il deployment con Docker](../deployment/) per le istruzioni di configurazione.
