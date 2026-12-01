---
title: Configurazione dello sviluppo frontend
description: Come configurare un ambiente di sviluppo per il frontend di Gramps Web ed eseguire il relativo server di sviluppo.
---

Questa pagina descrive i passaggi necessari per iniziare a sviluppare il frontend. 

## Prerequisiti

La configurazione di sviluppo consigliata utilizza Visual Studio Code con i devcontainer. Questo approccio creerà un ambiente di sviluppo preconfigurato con tutti gli strumenti necessari.

Consulta [Configurazione dello sviluppo backend](../../backend/setup/#prerequisites) per conoscere i prerequisiti necessari.

## Per iniziare

1. Apri il [repository del frontend di Gramps Web](https://github.com/gramps-project/gramps-web) e fai clic su "fork"
2. Clona il repository forkato sul tuo computer locale utilizzando Git
3. Apri il repository clonato in Visual Studio Code. Quando richiesto, seleziona "Riapri nel container" oppure apri manualmente la tavolozza dei comandi (Ctrl+Shift+P o Cmd+Shift+P) e seleziona "Dev Containers: Ricostruisci e riapri nel container".
4. Attendi che il dev container venga compilato e avviato. Potrebbero essere necessari alcuni minuti, soprattutto la prima volta.


## Esecuzione del server di sviluppo frontend

Per eseguire il server di sviluppo frontend e visualizzare in anteprima nel browser l'impatto delle modifiche, puoi utilizzare le attività predefinite nel dev container.

Per farlo, devi prima avviare un'istanza del [backend dell'API di Gramps Web](../../backend/setup/#tasks). Il modo più semplice per farlo è utilizzare il dev container del backend ed [eseguire l'attività "Serve Web API"](../../backend/setup/#tasks) in una finestra separata di VS Code.

Una volta avviato il backend, puoi eseguire il server di sviluppo frontend selezionando "Attività: Esegui attività" dalla tavolozza dei comandi (Ctrl+Shift+P o Cmd+Shift+P) e scegliendo quindi "Serve Gramps Web frontend".

In questo modo verrà avviato il server di sviluppo frontend sulla porta 8001, al quale potrai accedere nel browser all'indirizzo `http://localhost:8001`. Il browser si ricaricherà automaticamente quando apporterai modifiche al codice frontend, permettendoti di visualizzarne immediatamente l'impatto.
