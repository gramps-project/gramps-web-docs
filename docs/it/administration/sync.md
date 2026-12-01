---
title: Sincronizzare Gramps Web e Gramps Desktop
description: 'Come mantenere sincronizzati Gramps Desktop e Gramps Web con l’addon Gramps Web Sync: installazione, utilizzo e risoluzione dei problemi.'
---

*Gramps Web Sync* è un addon per Gramps che sincronizza il database di Gramps sul tuo computer desktop con Gramps Web, inclusi i file multimediali. Le modifiche apportate su uno dei due lati vengono trasferite anche sull’altro, così puoi lavorare localmente e sul web sullo stesso albero genealogico.

Come qualsiasi strumento di sincronizzazione, non è un backup: se elimini qualcosa su un lato, verrà eliminato anche sull’altro. Conserva backup regolari del tuo albero genealogico in formato XML di Gramps.

## Installazione

L’addon richiede Gramps 6.0 in esecuzione su Python 3.10 o versione successiva. È disponibile in Gramps Desktop e può essere installato [nel modo consueto](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Questa documentazione descrive la versione più recente dell’addon; se necessario, usa il gestore degli addon di Gramps per aggiornarlo.

Il tuo desktop e il tuo server devono eseguire la stessa versione di Gramps. La versione ha la forma `MAJOR.MINOR.PATCH` e `MAJOR` e `MINOR` devono corrispondere. Consulta [Ottenere aiuto](../../help/help/) per sapere quale versione di Gramps è in esecuzione sul tuo server.

### Requisiti del server

L’addon verifica due aspetti del server non appena si connette, prima di scaricare qualsiasi dato, e si arresta mostrando un messaggio se uno dei due requisiti non è soddisfatto:

- **Versione 3.x dell’API di Gramps Web.** Questa versione dell’addon, per Gramps 6.0, funziona con l’API di Gramps Web 3. Un server più vecchio deve essere aggiornato; un server che esegue una versione *principale* più recente dell’API richiede una versione più recente di Gramps, non un addon più recente, perché ogni linea di rilascio di Gramps è associata a una versione dell’API. Puoi trovare la versione del server in *Impostazioni ▸ Informazioni sulla versione* in Gramps Web.
- **Una coda di attività in background.** Le modifiche vengono applicate sul server come attività in background. Senza una coda di attività, l’operazione verrebbe eseguita in modo sincrono e andrebbe in timeout con qualsiasi albero genealogico reale.

Per applicare modifiche al database remoto, devi avere un account con il ruolo di editor, proprietario o amministratore.

### Restare connessi (facoltativo)

Installa `keyring` (ad es. `sudo apt install python3-keyring` o `sudo dnf install python3-keyring`) affinché l’addon possa mantenere la sessione attiva; consulta [Connessione](#connecting). Se il keyring non può essere utilizzato, l’addon lo comunica e continua senza di esso: ti verrà semplicemente richiesta la password ogni volta.

Nel pacchetto **Snap** di Gramps, il keyring di sistema è bloccato dal confinamento finché non colleghi l’interfaccia una volta. Quando rileva questa situazione, l’addon mostra questo comando:

```bash
snap connect gramps:password-manager-service
```

In molte configurazioni desktop Gnome, un [bug in python keyring](https://github.com/jaraco/keyring/issues/496) significa che devi creare il file di configurazione `~/.config/python_keyring/keyringrc.cfg` con il seguente contenuto:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Utilizzo

L’addon è disponibile in Gramps alla voce *Strumenti ▸ Elaborazione dell’albero genealogico ▸ Gramps&nbsp;Web&nbsp;Sync*. Dopo aver confermato la finestra di dialogo che avvisa che la cronologia degli annullamenti verrà eliminata, si apre la finestra di sincronizzazione. Nessuna modifica viene applicata al tuo albero locale o al server finché non la confermi esplicitamente.

Una barra nella parte superiore della finestra indica il nome dell’albero genealogico con cui stai effettuando la sincronizzazione, l’account e l’indirizzo a cui appartiene e quando è stata eseguita l’ultima sincronizzazione. Nella parte inferiore vengono mostrate la versione dell’addon e quella dell’API Web del server, informazioni utili quando segnali un problema.

### Connessione

Se hai già sincronizzato questo albero genealogico e hai scelto di restare connesso, l’addon si connette non appena viene aperto e passa direttamente al confronto. In caso contrario, ti chiede l’URL di base della tua istanza Gramps Web (esempio: `https://mygrampsweb.com/`), il tuo nome utente e la tua password.

L’URL e il nome utente vengono memorizzati in testo semplice nella directory utente di Gramps. Se lasci selezionata l’opzione **Resta connesso**, l’addon non memorizza la tua password: crea un token di sincronizzazione per questo computer, denominato "Gramps Web Sync on" seguito dal nome del computer, e lo memorizza nel gestore delle password di sistema. Il token può solo leggere e modificare l’albero genealogico, non il tuo account. Puoi visualizzarlo e revocarlo in Gramps Web alla voce *Impostazioni ▸ Token di accesso ▸ Sincronizzazione desktop*, ad esempio in caso di smarrimento del portatile; l’addon ti chiederà quindi nuovamente la password. Effettuare di nuovo l’accesso sostituisce il token precedente di questo computer. I server più vecchi dell’API di Gramps Web 3.23 non dispongono di token di sincronizzazione, quindi in quel caso viene memorizzata la password. Deselezionando **Resta connesso** viene rimosso ciò che è memorizzato per quel server. Se inserisci un indirizzo che inizia con `http://` anziché `https://`, l’addon ti avvisa mentre digiti, perché la password verrebbe inviata in testo non crittografato.

Ogni server con cui effettui la sincronizzazione viene memorizzato separatamente, insieme al proprio registro dell’ultima sincronizzazione, così puoi alternare due server senza interferire con nessuno dei due. Ogni voce registra anche da quale albero genealogico locale è stata eseguita l’ultima sincronizzazione. L’addon si connette automaticamente solo quando questo corrisponde all’albero aperto; in caso contrario mostra i dettagli della connessione e attende che tu prema *Connetti*.

Mentre non è in corso alcuna scrittura sono disponibili due azioni:

- **Cambia server…**, nella barra superiore, torna ai dettagli della connessione, così puoi indirizzare questo albero verso un server diverso. Interrompe un confronto in corso invece di farti attendere che termini.
- **Dimentica questo server**, nel pannello della connessione, rimuove l’indirizzo, il nome utente e il token di sincronizzazione o la password memorizzati, insieme alla registrazione dell’ultima sincronizzazione di questo albero. La sincronizzazione successiva confronterà nuovamente da zero i due alberi. Il token di sincronizzazione rimane valido sul server finché non lo revochi in Gramps Web, alla voce *Impostazioni ▸ Token di accesso ▸ Sincronizzazione desktop*.

### Esaminare le modifiche

L’addon confronta i database locale e remoto e mostra le azioni che propone di eseguire, raggruppate in base al database che modificano:

```
▾ Verrà modificato su questo computer (7 oggetti)
    ▾ Aggiungi 3 oggetti
        Persona   John Smith        I0123
    ▾ Aggiorna 4 oggetti
        …
▾ Verrà modificato sul server (5 oggetti)
    …
```

Ogni riga indica l’oggetto, così puoi sapere chi o cosa è interessato invece di vedere soltanto un ID di Gramps. Se è prevista qualche eliminazione, una nota sopra l’elenco indica quanti oggetti verranno eliminati e su quale lato.

Premi **Applica** per eseguire quanto descritto nell’elenco.

La finestra di sincronizzazione non blocca il resto di Gramps, quindi puoi continuare a lavorare mentre l’elenco è aperto. Se nel frattempo modifichi un oggetto interessato, l’addon lo rileva quando premi Applica, si interrompe senza modificare nulla e ti chiede di eseguire nuovamente il confronto.

#### Modalità di sincronizzazione

La modalità di sincronizzazione viene selezionata sopra l’elenco delle modifiche. Modificandola, l’elenco viene ricostruito, perché la modalità determina il risultato di ogni differenza.

- **Sincronizzazione bidirezionale** (predefinita): le modifiche provenienti da entrambi i lati vengono combinate. Gli oggetti modificati in entrambe le posizioni vengono uniti.
- **Reimposta il server in modo che corrisponda a questo computer**: il server viene reso uguale a questo computer. Tutto ciò che è stato modificato solo sul server viene eliminato.
- **Reimposta questo computer in modo che corrisponda al server**: questo computer viene reso uguale al server. Tutto ciò che è stato modificato solo qui viene eliminato.

La modalità **unisci**, disponibile nelle versioni precedenti alla 1.5, è stata rimossa. Differiva dalla sincronizzazione bidirezionale solo perché ripristinava gli oggetti eliminati su un lato invece di propagare l’eliminazione. Se facevi affidamento su questa modalità, usa la sincronizzazione bidirezionale e ripristina da un backup tutto ciò che vuoi conservare.

### File multimediali

I file multimediali vengono gestiti come parte della stessa conferma, non come un passaggio separato. Se è necessario trasferire dei file, una casella di controllo sotto l’elenco offre la possibilità di spostarli:

```
[x] Trasferisci anche 12 file multimediali (4 da scaricare, 8 da caricare)
```

Deselezionala per sincronizzare le modifiche agli oggetti senza intervenire sui file.

I file mancanti su *entrambi* i lati vengono elencati separatamente, perché non è possibile intervenire su di essi:

```
2 file multimediali mancano su entrambi i lati e non possono essere trasferiti.
```

La sincronizzazione dei file multimediali presenta due limitazioni:

- Se un file locale ha un checksum diverso da quello memorizzato nel database di Gramps (può accadere, ad esempio, per file Word modificati dopo essere stati aggiunti a Gramps), il caricamento non riuscirà e verrà mostrato un messaggio di errore.
- Lo strumento non verifica l’integrità di tutti i file locali. Se esiste un file nel percorso memorizzato per l’oggetto multimediale ma differisce dal file sul server, lo strumento non lo rileverà. Usa l’Addon Media Verify per trovare i file con checksum errati.

### Se una sincronizzazione non riesce

Se una sincronizzazione non riesce a metà, ad esempio a causa di una connessione interrotta, l’addon comunica ciò che aveva già applicato e offre l’opzione **Riprova**, che riprende dal passaggio che non è riuscito invece di ricominciare da capo. La copia scaricata dell’albero remoto viene conservata, quindi il nuovo tentativo non la scarica né la confronta una seconda volta.

I dettagli tecnici dell’errore sono disponibili dietro un’espansione *Dettagli*, con un pulsante per copiarli e utilizzarli in una segnalazione di bug.

## Risoluzione dei problemi

**Modifiche impreviste.** Se l’addon propone un numero preoccupante di eliminazioni, controlla innanzitutto la barra superiore: indica l’albero genealogico sul server su cui stai per scrivere. Sincronizzare un albero con un server che contiene un albero *diverso* produce esattamente questo sintomo.

In caso contrario, le differenze impreviste possono derivare da incoerenze in uno dei database o da orologi non sincronizzati tra il tuo computer e il server. Verifica che entrambi gli orologi siano impostati correttamente (il fuso orario non è importante, perché lo strumento utilizza timestamp Unix) ed esegui lo strumento di verifica e riparazione sul database locale. Come ultima risorsa, esporta il database locale in formato XML di Gramps e reimportalo in un nuovo database vuoto. Si tratta di un’operazione senza perdita di dati, ma garantisce che tutti i dati siano memorizzati in modo coerente.

**Errori dei file multimediali.** Un caricamento non riuscito è spesso causato da una differenza tra il checksum del file sul disco e quello nel database locale di Gramps, cosa che accade con file modificabili come i documenti d’ufficio modificati al di fuori di Gramps. Usa l’Addon Media Verify di Gramps per correggere i checksum.

**Errori di autorizzazione.** Controlla il ruolo del tuo account utente Gramps Web: solo editor, proprietari e amministratori possono applicare modifiche al database remoto.

### Chiedere aiuto

Se nessuna delle soluzioni precedenti è utile, chiedi aiuto alla comunità pubblicando un messaggio nella [categoria Gramps Web del forum di Gramps](https://gramps.discourse.group/c/gramps-web/28). Fornisci:

- la versione dell’addon Gramps Web Sync, mostrata nella parte inferiore della finestra di sincronizzazione accanto alla versione dell’API Web del server (e usa la versione rilasciata più recente)
- la versione di Gramps desktop che stai utilizzando
- le informazioni sulla versione di Gramps Web, disponibili alla voce *Impostazioni ▸ Informazioni sulla versione*
- eventuali dettagli sull’installazione di Gramps Web (self-hosted, Grampshub, ...)
- l’output dei log del server Gramps Web, se puoi accedervi (quando usi Docker: `docker compose logs --tail 100 grampsweb` e `docker compose logs --tail 100 grampsweb-celery`)

Se ti viene richiesto un log di debug, avvia Gramps [dalla riga di comando](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) con il logging di debug abilitato e riproduci il problema:

```bash
gramps --debug grampswebsync
```

## Informazioni di base: come funziona l’addon

L’addon è progettato per mantenere sincronizzato un database Gramps locale con un database Gramps Web remoto, consentendo modifiche sia locali sia remote (modifica collaborativa).

**Non è adatto**

- a sincronizzare un database che non sia un derivato diretto (a partire da una copia del database o da un’esportazione/importazione XML di Gramps) del database locale;
- a unire due database con un numero elevato di modifiche su entrambi i lati che richiedano un intervento manuale per l’unione. A questo scopo usa l’eccellente [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool).

I principi di funzionamento sono semplici:

- Confronta i database locale e remoto.
- Se esistono differenze, controlla il timestamp dell’ultimo oggetto identico; chiamiamolo **t**.
- Se un oggetto modificato più recentemente di **t** esiste in un database ma non nell’altro, viene sincronizzato in entrambi (si presume che sia un oggetto nuovo).
- Se un oggetto modificato l’ultima volta prima di **t** è assente in un database, viene eliminato da entrambi (si presume che sia stato eliminato).
- Se un oggetto è diverso ma è stato modificato dopo **t** solo in uno dei database, viene sincronizzato nell’altro (si presume che sia un oggetto modificato).
- Se un oggetto è diverso ma è stato modificato dopo **t** in entrambi i database, viene unito (si presume che si tratti di una modifica in conflitto).

Viene registrato anche il momento dell’ultima sincronizzazione riuscita, separatamente per ogni server, e viene utilizzato come **t** quando è più recente dell’oggetto identico più recente.

Questo algoritmo è semplice e affidabile, perché non richiede di tenere traccia della cronologia delle sincronizzazioni. Tuttavia, funziona al meglio quando *sincronizzi spesso*.
