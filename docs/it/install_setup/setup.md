---
title: Installazione / configurazione di Gramps Web
description: 'Come scegliere una modalità per utilizzare Gramps Web: self-hosting sul tuo hardware o nel cloud, oppure sottoscrivendo un''istanza ospitata.'
---

Questa sezione tratta dell'installazione e della configurazione di Gramps Web, nonché delle altre opzioni per iniziare.

## Iniziare a usare Gramps Web

Gramps Web è un'app web che viene eseguita su un server e a cui si accede tramite il browser web. È pensata per essere resa accessibile agli utenti autenticati tramite Internet.

Se vuoi utilizzare Gramps Web per i tuoi dati di ricerca genealogica, devi scegliere una delle seguenti opzioni:

1. Ospitarlo sul tuo hardware
2. Ospitarlo nel cloud
3. Sottoscrivere un'istanza ospitata

Sebbene la prima opzione offra la massima flessibilità e il massimo controllo, può anche essere tecnicamente impegnativa.

:::tip
Uno dei principi fondamentali di Gramps Web è lasciare agli utenti il controllo dei propri dati in qualsiasi momento, quindi migrare i dati da un'istanza a un'altra è semplice. Non preoccuparti di rimanere vincolato dopo aver scelto una delle opzioni!
:::

## Ospitare Gramps Web sul tuo hardware

Il modo più pratico per ospitare autonomamente Gramps Web è tramite Docker Compose. Forniamo anche immagini Docker per l'architettura ARM, quindi puoi eseguire Gramps Web su un Raspberry Pi nella tua cantina.

Consulta [Distribuire con Docker](../deployment/) per le istruzioni di configurazione.


## Ospitare Gramps Web nel cloud

Installare Gramps Web può essere più impegnativo rispetto ad altre semplici applicazioni web e non è compatibile con i normali provider di "hosting condiviso". Puoi sottoscrivere un server virtuale e installare Gramps Web [manualmente](../deployment/).

Un'opzione più semplice consiste nell'utilizzare un'immagine cloud preinstallata. Un esempio è la nostra [app DigitalOcean con installazione in un clic](../digital_ocean/).

## Sottoscrivere un'istanza ospitata

Un'istanza ospitata di Gramps Web è il modo più semplice per iniziare a utilizzare Gramps Web, poiché non è richiesta alcuna installazione o configurazione.

Ecco un elenco di provider di hosting dedicati a Gramps Web (la comunità open source di Gramps non si assume alcuna responsabilità per i loro servizi):

- Grampshub ([www.grampshub.com](https://www.grampshub.com)), offerto da uno dei principali collaboratori di Gramps Web

Se utilizzi un'opzione ospitata per Gramps Web, puoi saltare il resto di questa sezione e passare direttamente alla sezione [Amministrazione](../../administration/admin/).
