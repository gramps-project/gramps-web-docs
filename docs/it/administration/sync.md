---
title: Sincronizzare Gramps Web e Gramps Desktop
---

*Gramps Web Sync* è un componente aggiuntivo per Gramps che sincronizza il database di Gramps sul tuo computer desktop con Gramps Web, inclusi i file multimediali. Le modifiche apportate su un lato vengono trasferite sull'altro, così puoi lavorare localmente e sul web sullo stesso albero genealogico.

Come qualsiasi strumento di sincronizzazione, non è un backup: se elimini qualcosa su un lato, verrà eliminato anche sull'altro. Conserva backup regolari del tuo albero genealogico in formato Gramps XML.

## Installazione

Il componente aggiuntivo richiede Gramps 6.0 in esecuzione su Python 3.10 o versione successiva. È disponibile in Gramps Desktop e può essere installato [nel modo consueto](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Questa documentazione descrive la versione più recente del componente aggiuntivo; usa il gestore dei componenti aggiuntivi di Gramps per aggiornarlo, se necessario.

Il tuo desktop e il tuo server devono eseguire la stessa versione di Gramps. La versione ha il formato `MAJOR.MINOR.PATCH` e `MAJOR` e `MINOR` devono corrispondere. Consulta [Richiedere assistenza](../../help/help/) per sapere quale versione di Gramps è in esecuzione sul tuo server.

### Requisiti del server

Il componente aggiuntivo verifica due aspetti del tuo server non appena si connette, prima di scaricare qualsiasi elemento, e interrompe l'operazione mostrando un messaggio se uno dei requisiti non è soddisfatto:

- **Versione 3.x dell'API di Gramps Web.** Questa versione del componente aggiuntivo, per Gramps 6.0, funziona con l'API 3 di Gramps Web. Un server meno recente deve essere aggiornato; un server che esegue una versione *maggiore* più recente dell'API richiede una versione più recente di Gramps, non un componente aggiuntivo più recente, perché ogni linea di rilascio di Gramps corrisponde a una versione dell'API. Puoi trovare la versione del tuo server in *Impostazioni ▸ Informazioni sulla versione* in Gramps Web.
- **Una coda di attività in background.** Le modifiche vengono applicate sul server come attività in background. Senza una coda di attività, l'operazione verrebbe eseguita in modo sincrono e andrebbe in timeout su qualsiasi albero genealogico reale.

Per applicare modifiche al database remoto, ti serve un account con il ruolo di editor, proprietario o amministratore.

### Rimanere connessi (facoltativo)

Installa `keyring` (ad esempio `sudo apt install python3-keyring` o `sudo dnf install python3-keyring`) affinché il componente aggiuntivo possa mantenere attiva la sessione, come descritto in [Connessione](#connecting). Se il portachiavi non può essere utilizzato, il componente aggiuntivo lo segnala e continua senza di esso: ti verrà semplicemente richiesta la password ogni volta.

Nel pacchetto **Snap** di Gramps, il portachiavi di sistema è bloccato dal confinamento finché non connetti una volta l'interfaccia. Quando rileva questa situazione, il componente aggiuntivo mostra questo comando:

```bash
snap connect gramps:password-manager-service
```

In molte configurazioni desktop Gnome, un [bug in python keyring](https://github.com/jaraco/keyring/issues/496) richiede la creazione del file di configurazione `~/.config/python_keyring/keyringrc.cfg` con il seguente contenuto:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Utilizzo

Il componente aggiuntivo è disponibile in Gramps alla voce *Strumenti ▸ Elaborazione dell'albero genealogico ▸ Gramps&nbsp;Web&nbsp;Sync*. Dopo aver confermato la finestra di dialogo che avvisa che la cronologia degli annullamenti verrà eliminata, si apre la finestra di sincronizzazione. Nessuna modifica viene applicata al tuo albero locale o al server finché non la confermi esplicitamente.

Una barra nella parte superiore della finestra indica l'albero genealogico con cui stai effettuando la sincronizzazione, l'account e l'indirizzo a cui appartiene e quando è stata eseguita l'ultima sincronizzazione. In fondo vengono mostrate la versione del componente aggiuntivo e quella dell'API Web del server, informazioni utili per segnalare un problema.

### Connessione

Se hai già sincronizzato questo albero genealogico e hai mantenuto attiva la sessione, il componente aggiuntivo si connette non appena si apre e passa direttamente al confronto. In caso contrario, ti chiede l'URL di base della tua istanza di Gramps Web (esempio: `https://mygrampsweb.com/`), il tuo nome utente e la tua password.

L'URL e il nome utente vengono memorizzati in testo semplice nella directory utente di Gramps. Se lasci selezionata l'opzione **Rimani connesso**, il componente aggiuntivo non memorizza la tua password: crea un token di sincronizzazione per questo computer, denominato "Gramps Web Sync on" seguito dal nome del computer, e lo memorizza nel gestore delle password di sistema. Il token può solo leggere e modificare l'albero genealogico, non il tuo account. Puoi visualizzarlo e revocarlo in Gramps Web alla voce *Impostazioni ▸ Token di accesso ▸ Sincronizzazione desktop*, ad esempio in caso di smarrimento del portatile; il componente aggiuntivo ti chiederà quindi nuovamente la password. Un nuovo accesso sostituisce il token precedente di questo computer. I server precedenti a Gramps Web API 3.23 non dispongono di token di sincronizzazione, quindi in quei casi viene memorizzata la password. Deselezionando **Rimani connesso** vengono rimossi i dati memorizzati per quel server. Se inserisci un indirizzo che inizia con `http://` invece di `https://`, il componente aggiuntivo ti avvisa mentre digiti, perché la tua password verrebbe inviata in testo non cifrato.

Ogni server con cui effettui la sincronizzazione viene memorizzato separatamente, insieme al proprio record dell'ultima sincronizzazione, così puoi alternare due server senza interferire con nessuno dei due. Ogni voce registra anche da quale albero genealogico locale è stata effettuata l'ultima sincronizzazione. Il componente aggiuntivo si connette automaticamente solo quando questo corrisponde all'albero aperto; altrimenti mostra i dettagli della connessione e attende che tu prema *Connetti*.

Sono disponibili due azioni quando non è in corso alcuna scrittura:

- **Cambia server…**, nella barra superiore, torna ai dettagli della connessione per consentirti di indirizzare questo albero verso un server diverso. Interrompe un confronto in corso invece di farti attendere che termini.
- **Dimentica questo server**, nel pannello della connessione, rimuove l'indirizzo, il nome utente e il token di sincronizzazione o la password memorizzati, insieme al record dell'ultima sincronizzazione di questo albero. La sincronizzazione successiva confronterà i due alberi dall'inizio. Il token di sincronizzazione rimane valido sul server finché non lo revochi in Gramps Web, alla voce *Impostazioni ▸ Token di accesso ▸ Sincronizzazione desktop*.

### Esaminare le modifiche

Il componente aggiuntivo confronta i database locale e remoto e mostra le azioni che propone di eseguire, raggruppate in base al database che modificano:

```
▾ Will change on this computer (7 objects)
    ▾ Add 3 objects
        Person   John Smith        I0123
    ▾ Update 4 objects
        …
▾ Will change on the server (5 objects)
    …
```

Ogni riga indica l'oggetto, così puoi capire chi o cosa è interessato invece di vedere soltanto un ID Gramps. Se verrà eliminato qualcosa, una nota sopra l'elenco indica quanti oggetti verranno eliminati e su quale lato.

Premi **Applica** per eseguire quanto descritto nell'elenco.

La finestra di sincronizzazione non blocca il resto di Gramps, quindi puoi continuare a lavorare mentre l'elenco è aperto. Se nel frattempo modifichi un oggetto interessato, il componente aggiuntivo se ne accorge quando premi Applica, interrompe l'operazione senza apportare modifiche e ti chiede di eseguire nuovamente il confronto.

#### Modalità di sincronizzazione

La modalità di sincronizzazione viene selezionata sopra l'elenco delle modifiche. Cambiandola, l'elenco viene ricostruito, perché la modalità determina in cosa viene trasformata ogni differenza.

- **Sincronizzazione bidirezionale** (predefinita): le modifiche provenienti da entrambi i lati vengono combinate. Gli oggetti modificati in entrambe le posizioni vengono uniti.
- **Reimposta il server per adattarlo a questo computer**: il server viene reso uguale a questo computer. Tutto ciò che è stato modificato solo sul server viene scartato.
- **Reimposta questo computer per adattarlo al server**: questo computer viene reso uguale al server. Tutto ciò che è stato modificato solo qui viene scartato.

La modalità **unione**, disponibile nelle versioni precedenti alla 1.5, è stata rimossa. Differiva dalla sincronizzazione bidirezionale solo perché ripristinava gli oggetti eliminati su un lato invece di propagare l'eliminazione. Se facevi affidamento su questa modalità, usa la sincronizzazione bidirezionale e ripristina da un backup tutto ciò che vuoi conservare.

### File multimediali

I file multimediali vengono gestiti come parte della stessa conferma, non come passaggio separato. Se è necessario trasferire dei file, una casella di controllo sotto l'elenco offre la possibilità di spostarli:

```
[x] Also transfer 12 media files (4 to download, 8 to upload)
```

Deselezionala per sincronizzare le modifiche agli oggetti senza intervenire sui file.

I file mancanti su *entrambi* i lati vengono elencati separatamente, perché non è possibile intervenire su di essi:

```
2 media files are missing on both sides and cannot be transferred.
```

La sincronizzazione dei file multimediali presenta due limitazioni:

- Se un file locale ha un checksum diverso da quello memorizzato nel database di Gramps (può accadere, ad esempio, con file Word modificati dopo essere stati aggiunti a Gramps), il caricamento non riuscirà e verrà visualizzato un messaggio di errore.
- Lo strumento non verifica l'integrità di tutti i file locali. Se esiste un file nel percorso memorizzato per l'oggetto multimediale, ma il file è diverso da quello sul server, lo strumento non lo rileverà. Usa il componente aggiuntivo Verifica media per trovare i file con checksum errati.

### Se una sincronizzazione non riesce

Se una sincronizzazione non riesce a metà, ad esempio a causa di una connessione interrotta, il componente aggiuntivo indica cosa è già stato applicato e offre l'opzione **Riprova**, che riprende dal passaggio non riuscito invece di ricominciare. La copia scaricata dell'albero remoto viene conservata, quindi il nuovo tentativo non la scarica e confronta una seconda volta.

I dettagli tecnici dell'errore sono disponibili tramite un pannello espandibile *Dettagli*, con un pulsante per copiarli e utilizzarli in una segnalazione di bug.

## Risoluzione dei problemi

**Modifiche inattese.** Se il componente aggiuntivo propone un numero preoccupante di eliminazioni, controlla prima la barra superiore: indica l'albero genealogico sul server su cui stai per scrivere. La sincronizzazione di un albero con un server che contiene un albero *diverso* produce esattamente questo sintomo.

In caso contrario, differenze inattese possono dipendere da incoerenze in uno dei database o da orologi non sincronizzati tra il tuo computer e il server. Verifica che entrambi gli orologi siano impostati correttamente (il fuso orario non è importante, poiché lo strumento usa timestamp Unix) ed esegui lo strumento di verifica e riparazione sul database locale. Come ultima risorsa, esporta il database locale in formato Gramps XML e reimportalo in un nuovo database vuoto. Si tratta di un'operazione senza perdita di dati, ma garantisce che tutti i dati siano memorizzati in modo coerente.

**Errori dei file multimediali.** Un caricamento non riuscito è spesso causato da una differenza tra il checksum del file sul disco e quello nel database locale di Gramps; ciò accade con i file modificabili, come i documenti Office modificati al di fuori di Gramps. Usa il componente aggiuntivo Verifica media di Gramps per correggere i checksum.

**Errori di autorizzazione.** Controlla il ruolo del tuo account utente di Gramps Web: solo editor, proprietari e amministratori possono applicare modifiche al database remoto.

### Richiedere assistenza

Se nessuna delle soluzioni precedenti è utile, chiedi aiuto alla comunità pubblicando un messaggio nella [categoria Gramps Web del forum di Gramps](https://gramps.discourse.group/c/gramps-web/28). Indica:

- la versione del componente aggiuntivo Gramps Web Sync, mostrata in fondo alla finestra di sincronizzazione accanto alla versione dell'API Web del server (e usa la versione rilasciata più recente)
- la versione di Gramps desktop che stai utilizzando
- le informazioni sulla versione di Gramps Web, disponibili alla voce *Impostazioni ▸ Informazioni sulla versione*
- eventuali dettagli sull'installazione di Gramps Web (self-hosted, Grampshub, ...)
- l'output dei log del server Gramps Web, se puoi accedervi (quando usi Docker: `docker compose logs --tail 100 grampsweb` e `docker compose logs --tail 100 grampsweb-celery`)

Se ti viene richiesto un log di debug, avvia Gramps [dalla riga di comando](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) con la registrazione del debug abilitata e riproduci il problema:

```bash
gramps --debug grampswebsync
```

## Informazioni tecniche: funzionamento del componente aggiuntivo

Il componente aggiuntivo serve a mantenere sincronizzato un database locale di Gramps con un database remoto di Gramps Web, consentendo modifiche sia locali sia remote (modifica collaborativa).

**Non è adatto**

- a sincronizzare un database che non sia una derivazione diretta (a partire da una copia del database o da un'esportazione/importazione Gramps XML) del database locale;
- a unire due database con un numero elevato di modifiche su entrambi i lati che richiedono attenzione manuale per l'unione. A questo scopo usa l'eccellente [Strumento di unione delle importazioni](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool).

I principi di funzionamento sono semplici:

- Confronta i database locale e remoto.
- Se esistono differenze, controlla il timestamp dell'ultimo oggetto identico; chiamiamolo **t**.
- Se in un database esiste un oggetto modificato più recentemente di **t**, ma non nell'altro, viene sincronizzato su entrambi (si presume che sia un nuovo oggetto).
- Se in un database manca un oggetto modificato l'ultima volta prima di **t**, viene eliminato da entrambi (si presume che sia stato eliminato).
- Se un oggetto è diverso, ma è stato modificato dopo **t** solo in uno dei database, viene sincronizzato nell'altro (si presume che sia stato modificato).
- Se un oggetto è diverso, ma è stato modificato dopo **t** in entrambi i database, viene eseguita l'unione (si presume che la modifica sia in conflitto).

L'ora dell'ultima sincronizzazione riuscita viene registrata anch'essa, separatamente per ogni server, e utilizzata come **t** quando è più recente dell'oggetto identico più recente.

Questo algoritmo è semplice e robusto perché non richiede il monitoraggio della cronologia delle sincronizzazioni. Tuttavia, funziona meglio quando *sincronizzi frequentemente*.
