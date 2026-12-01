---
title: Configurazione dell'ambiente di sviluppo del backend
description: Come configurare un ambiente di sviluppo per Gramps Web API con Docker, VS Code e i dev container, nonché come eseguire attività ed eseguire il debug.
---

Questa pagina elenca i passaggi necessari per iniziare a sviluppare [Gramps Web API](https://github.com/gramps-project/gramps-web-api/), il backend (componente server) di Gramps Web.


## Prerequisiti

La configurazione di sviluppo consigliata utilizza Visual Studio Code con i dev container. Questo approccio creerà un ambiente di sviluppo preconfigurato con tutti gli strumenti necessari. Per iniziare, ti serviranno i seguenti elementi:

- [Docker](https://docs.docker.com/get-docker/)
- [Visual Studio Code](https://code.visualstudio.com/) con l'estensione [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) installata
- [Git](https://git-scm.com)

Puoi utilizzare Linux, macOS o Windows come sistema operativo.


## Per iniziare

1. Apri il repository [Gramps Web API](https://github.com/gramps-project/gramps-web-api) e fai clic su "fork"
2. Clona il repository forkato sul tuo computer locale utilizzando Git
3. Apri il repository clonato in Visual Studio Code. Quando richiesto, seleziona "Riapri nel container" oppure apri manualmente la tavolozza dei comandi (Ctrl+Shift+P o Cmd+Shift+P) e seleziona "Dev Containers: Ricostruisci e riapri nel container".
4. Attendi che il dev container venga compilato e avviato. Questa operazione potrebbe richiedere alcuni minuti, soprattutto la prima volta.

    **Dopo che la compilazione del Dev Container è andata a buon fine, il comando restituirà:**

    `Successfully installed gramps-webapi-x.x.x.`

    :::note
    Per ricostruire il container in Visual Studio Code:

    - Se ti trovi nel container, utilizza il comando della tavolozza "Ricostruisci nel container".

    - Se ti trovi nella visualizzazione delle cartelle (cioè non nel container), utilizza il comando della tavolozza "Ricostruisci e riapri nel container".
    :::

## Attività

Se stai modificando solo il codice del backend, non è necessariamente necessario avviare un server web: i test unitari utilizzano un client di test Flask che consente di simulare le richieste all'API senza dover eseguire un server.

Tuttavia, eseguire un server è utile se

- vuoi provare le tue modifiche con richieste HTTP reali (consulta le [query manuali](../queries/)), 
- vuoi visualizzare in anteprima l'impatto delle modifiche sull'intera applicazione Gramps Web, oppure
- vuoi anche apportare modifiche simultanee al frontend (consulta la [configurazione dell'ambiente di sviluppo del frontend](../../frontend/setup/)).

L'esecuzione del server è semplificata nel dev container grazie alle attività predefinite. Puoi eseguire queste attività dalla tavolozza dei comandi (Ctrl+Shift+P o Cmd+Shift+P) selezionando "Attività: esegui attività" e scegliendo quindi una delle seguenti:
- "Avvia Web API" - avvia il server di sviluppo Flask sulla porta 5555 con la registrazione di debug abilitata
- "Avvia worker Celery" - avvia un worker Celery per elaborare le attività in background.


## Debug

Il debug può a volte essere impegnativo, soprattutto quando si cerca di tracciare un comportamento complesso o identificare problemi sottili. Per semplificare questa operazione, puoi eseguire il debug sia di un'istanza API in esecuzione sia di singoli casi di test direttamente in Visual Studio Code.

### Eseguire il debug di Gramps Web API

Per eseguire il debug dell'API in esecuzione:

1. Apri Visual Studio Code e vai alla visualizzazione **Esegui e debug**.  
2. Seleziona la configurazione **"Web API"** dal menu a discesa.  
3. Avvia il debug.  
4. Quando invii richieste al backend (manualmente o tramite la GUI di Gramps Web), l'esecuzione si interromperà in corrispondenza di eventuali breakpoint impostati nel codice.  
   Questo ti consente di esaminare le variabili, il flusso di controllo e altri dettagli di runtime.

### Eseguire il debug dei casi di test

Per eseguire il debug di un caso di test specifico:

1. Apri il file di test di cui vuoi eseguire il debug (ad esempio, `test_people.py`).  
2. In Visual Studio Code, apri la visualizzazione **Esegui e debug**.  
3. Scegli la configurazione **"File di test corrente"**.  
4. Avvia il debug: l'esecuzione si interromperà in corrispondenza di eventuali breakpoint impostati all'interno del file di test.  

Questa configurazione ti consente di eseguire passo passo la logica del test, esaminare i valori delle variabili e comprendere meglio i test non riusciti o i risultati imprevisti.
