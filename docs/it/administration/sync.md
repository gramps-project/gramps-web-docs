---
title: Sincronizzare Gramps Web e Gramps Desktop
description: 'Come mantenere sincronizzati Gramps Desktop e Gramps Web con l’addon Gramps Web Sync: installazione, utilizzo e risoluzione dei problemi.'
---

*Gramps Web Sync* è un addon per Gramps che sincronizza il database di Gramps sul tuo computer desktop con Gramps Web, inclusi i file multimediali. Le modifiche apportate su uno dei due lati vengono trasferite sull’altro, così puoi lavorare localmente e sul web sullo stesso albero genealogico.

Come qualsiasi strumento di sincronizzazione, non è un backup: se elimini qualcosa su un lato, verrà eliminato anche sull’altro. Conserva backup regolari del tuo albero genealogico in formato XML di Gramps.

## Installazione

L’addon richiede Gramps 6.0 in esecuzione su Python 3.10 o versioni successive. È disponibile in Gramps Desktop e può essere installato [nel modo consueto](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Questa documentazione descrive la versione più recente dell’addon; se necessario, usa il gestore degli addon di Gramps per aggiornarlo.

Il tuo desktop e il tuo server devono eseguire la stessa versione di Gramps. La versione ha il formato `MAJOR.MINOR.PATCH` e `MAJOR` e `MINOR` devono corrispondere. Consulta [Chiedere aiuto](../../help/help/) per sapere quale versione di Gramps è in esecuzione sul tuo server.

### Requisiti del server

L’addon verifica due aspetti del server non appena si connette, prima di scaricare qualsiasi elemento, e si interrompe mostrando un messaggio se uno dei due non è soddisfatto:

- **Versione 3.x dell’API di Gramps Web.** Questa versione dell’addon, per Gramps 6.0, funziona con l’API di Gramps Web 3. Un server più vecchio deve essere aggiornato; un server che esegue una versione *principale* più recente dell’API richiede una versione più recente di Gramps, non un addon più recente, perché ogni linea di rilascio di Gramps corrisponde a una versione dell’API. Puoi trovare la versione del tuo server in *Impostazioni ▸ Informazioni di sistema* in Gramps Web.
- **Una coda di attività in background.** Le modifiche vengono applicate sul server come attività in background. Senza una coda di attività, l’operazione verrebbe eseguita in modo sincrono e andrebbe in timeout su qualsiasi albero genealogico reale.

Per applicare modifiche al database remoto, ti serve un account con il ruolo di editor, proprietario o amministratore.

### Restare connessi (facoltativo)

Installa `keyring` (ad esempio `sudo apt install python3-keyring` o `sudo dnf install python3-keyring`) affinché l’addon possa mantenere la connessione, come descritto in [Connessione](#connecting). Su macOS non è necessario, poiché l’addon usa il portachiavi di macOS. Se non è possibile utilizzare il portachiavi, l’addon lo comunica e continua senza di esso: ti verrà semplicemente richiesta la password ogni volta.

Nel pacchetto **Snap** di Gramps, il portachiavi di sistema è bloccato dal confinamento finché non connetti una volta l’interfaccia. L’addon mostra questo comando quando rileva la situazione:

```bash
snap connect gramps:password-manager-service
```

Su molte configurazioni desktop Gnome, un [bug in python keyring](https://github.com/jaraco/keyring/issues/496) significa che devi creare il file di configurazione `~/.config/python_keyring/keyringrc.cfg` con il seguente contenuto:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Utilizzo

L’addon è disponibile in Gramps sotto *Strumenti ▸ Elaborazione dell’albero genealogico ▸ Gramps&nbsp;Web&nbsp;Sync*. Dopo aver confermato la finestra di dialogo che avvisa che la cronologia degli annullamenti verrà eliminata, si apre la finestra di sincronizzazione. Nessuna modifica viene applicata al tuo albero locale o al server finché non la confermi esplicitamente.

Una barra nella parte superiore della finestra indica il nome dell’albero genealogico con cui stai sincronizzando, l’account e l’indirizzo a cui appartiene e il momento dell’ultima sincronizzazione. In fondo vengono mostrate la versione dell’addon e quella dell’API Web del server, informazioni utili per segnalare un problema.

### Connessione

Se hai già sincronizzato questo albero genealogico e hai scelto di restare connesso, l’addon si connette non appena si apre e passa direttamente al confronto. In caso contrario, ti chiede l’URL di base della tua istanza di Gramps Web (esempio: `https://mygrampsweb.com/`), il tuo nome utente e la tua password.

L’URL e il nome utente vengono memorizzati in testo semplice nella directory utente di Gramps. Se lasci selezionata l’opzione **Resta connesso**, l’addon non memorizza la tua password: crea un token di sincronizzazione per questo computer, denominato "Gramps Web Sync on" seguito dal nome del computer, e lo memorizza nel gestore delle password del sistema. Il token può solo leggere e modificare l’albero genealogico, non il tuo account. Puoi visualizzarlo e revocarlo in Gramps Web sotto [*Impostazioni utente ▸ Token di accesso*](../../user-guide/settings/), ad esempio in caso di smarrimento del laptop; l’addon ti chiederà quindi nuovamente la password. Effettuare di nuovo l’accesso sostituisce il token precedente di questo computer. I server più vecchi dell’API di Gramps Web 3.23 non dispongono di token di sincronizzazione, quindi in quel caso viene memorizzata la password. Deselezionare **Resta connesso** rimuove ciò che è memorizzato per quel server. Se inserisci un indirizzo che inizia con `http://` invece di `https://`, l’addon ti avvisa mentre digiti, perché la password verrebbe inviata in chiaro.

Ogni server con cui sincronizzi viene memorizzato separatamente, insieme al proprio registro del momento dell’ultima sincronizzazione, così puoi alternare due server senza interferire con nessuno dei due. Ogni voce registra anche da quale albero genealogico locale è stata eseguita l’ultima sincronizzazione. L’addon si connette automaticamente solo quando questo corrisponde all’albero aperto; altrimenti mostra i dettagli della connessione e attende che tu prema *Connetti*.

Sono disponibili due azioni quando non è in corso alcuna scrittura:

- **Cambia server…**, nella barra superiore, torna ai dettagli della connessione, così puoi indirizzare questo albero verso un server diverso. Interrompe un confronto in corso invece di farti attendere che termini.
- **Dimentica questo server**, nel pannello della connessione, rimuove l’indirizzo, il nome utente e il token di sincronizzazione o la password memorizzati, insieme al registro dell’ultima sincronizzazione di questo albero. La sincronizzazione successiva confronta quindi i due alberi dall’inizio. Il token di sincronizzazione rimane valido sul server finché non lo revochi in Gramps Web, sotto *Impostazioni utente ▸ Token di accesso*.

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

Ogni riga indica l’oggetto, così puoi capire chi o cosa è interessato invece di vedere soltanto un ID di Gramps. Se sta per essere eliminato qualcosa, una nota sopra l’elenco indica quanti oggetti e su quale lato.

Per vedere perché un oggetto è elencato come aggiornamento o unione, selezionalo. Una tabella sotto l’elenco mostra i campi in cui differiscono la versione su questo computer e quella sul server. I valori lunghi vengono abbreviati; **Copia differenze** li copia per intero, ad esempio per chiedere informazioni sul forum.

Premi **Applica** per eseguire quanto descritto nell’elenco.

La finestra di sincronizzazione non blocca il resto di Gramps, quindi puoi continuare a lavorare mentre l’elenco è aperto. Se nel frattempo modifichi un oggetto interessato, l’addon se ne accorge quando premi Applica, si interrompe senza modificare nulla e ti chiede di eseguire nuovamente il confronto.

#### Modalità di sincronizzazione

La modalità di sincronizzazione viene selezionata sopra l’elenco delle modifiche. Modificandola, l’elenco viene ricostruito, perché la modalità determina in cosa si trasforma ogni differenza.

- **Sincronizzazione bidirezionale** (predefinita) – le modifiche provenienti da entrambi i lati vengono combinate. Gli oggetti modificati in entrambe le posizioni vengono uniti. Se su entrambi i lati sono stati aggiunti oggetti diversi con lo stesso ID di Gramps, all’oggetto aggiunto su questo computer viene assegnato un nuovo ID.
- **Reimposta il server in modo che corrisponda a questo computer** – il server viene reso uguale a questo computer. Tutto ciò che è stato modificato solo sul server viene scartato.
- **Reimposta questo computer in modo che corrisponda al server** – questo computer viene reso uguale al server. Tutto ciò che è stato modificato solo qui viene scartato.

La modalità **unione** disponibile nelle versioni precedenti alla 1.5 è stata rimossa. Differiva dalla sincronizzazione bidirezionale solo perché ripristinava gli oggetti eliminati su un lato invece di propagare l’eliminazione. Se facevi affidamento su questa modalità, usa la sincronizzazione bidirezionale e ripristina da un backup tutto ciò che vuoi conservare.

### File multimediali

I file multimediali vengono gestiti come parte della stessa conferma, non come passaggio separato. Se è necessario trasferire dei file, una casella di controllo sotto l’elenco offre la possibilità di spostarli:

```
[x] Trasferisci anche 12 file multimediali (4 da scaricare, 8 da caricare)
```

Deselezionala per sincronizzare le modifiche agli oggetti senza intervenire sui file.

I file mancanti su *entrambi* i lati vengono elencati separatamente, perché non è possibile intervenire su di essi:

```
2 file multimediali mancano su entrambi i lati e non possono essere trasferiti.
```

La sincronizzazione dei file multimediali presenta due limitazioni:

- Se un file locale ha un checksum diverso da quello memorizzato nel database di Gramps (può accadere, ad esempio, con file Word modificati dopo essere stati aggiunti a Gramps), il caricamento non riuscirà e verrà visualizzato un messaggio di errore.
- Lo strumento non verifica l’integrità di tutti i file locali. Se esiste un file nel percorso memorizzato per l’oggetto multimediale ma differisce dal file sul server, lo strumento non lo rileverà. Usa l’Addon Verifica file multimediali per trovare i file con checksum errati.

### Se una sincronizzazione non riesce

Se una sincronizzazione non riesce a metà, ad esempio a causa di una connessione interrotta, l’addon comunica ciò che aveva già applicato e offre **Riprova**, che riprende dal passaggio non riuscito invece di ricominciare da capo. La copia scaricata dell’albero remoto viene conservata, quindi il nuovo tentativo non la scarica né la confronta una seconda volta.

I dettagli tecnici dell’errore sono disponibili dietro un espansore *Dettagli*, con un pulsante per copiarli e inserirli in una segnalazione di bug.

## Risoluzione dei problemi

**Modifiche impreviste.** Se l’addon propone un numero preoccupante di eliminazioni, controlla prima la barra superiore: indica l’albero genealogico sul server verso cui stai per scrivere. Sincronizzare un albero con un server che contiene un albero *diverso* produce esattamente questo sintomo.

Se molti oggetti che non hai modificato risultano cambiati su entrambi i lati, [selezionane uno](#reviewing-the-changes) per vedere cosa differisce. La differenza può essere difficile da individuare altrove, ad esempio ID di Gramps in un formato diverso (`N0850` su un lato, `N00850` sull’altro) o caratteri invisibili come le interruzioni di riga. Se applichi le modifiche, gli oggetti uniti mantengono l’ID di Gramps del server.

Altrimenti, le differenze inattese possono derivare da incoerenze in uno dei database o da orologi non sincronizzati tra il tuo computer e il server. Verifica che entrambi gli orologi siano impostati correttamente (il fuso orario non è importante, poiché lo strumento usa timestamp Unix) ed esegui lo strumento di controllo e riparazione sul database locale. Come ultima risorsa, esporta il database locale in formato XML di Gramps e importalo nuovamente in un database nuovo e vuoto. Si tratta di un’operazione senza perdita di dati, ma garantisce che tutti i dati siano memorizzati in modo coerente.

**Errori dei file multimediali.** Un caricamento non riuscito è spesso causato da una mancata corrispondenza tra il checksum del file sul disco e quello nel database locale di Gramps, situazione che si verifica con file modificabili come i documenti di Office modificati al di fuori di Gramps. Usa l’Addon Verifica file multimediali di Gramps per correggere i checksum.

**Errori di autorizzazione.** Controlla il ruolo del tuo account utente di Gramps Web: solo editor, proprietari e amministratori possono applicare modifiche al database remoto.

### Chiedere aiuto

Se nessuna delle soluzioni precedenti è utile, chiedi aiuto alla comunità pubblicando un messaggio nella [categoria Gramps Web del forum di Gramps](https://gramps.discourse.group/c/gramps-web/28). Fornisci:

- la versione dell’addon Gramps Web Sync, mostrata in fondo alla finestra di sincronizzazione accanto alla versione dell’API Web del server (e usa la versione rilasciata più recente)
- la versione di Gramps desktop che stai utilizzando
- le informazioni sulla versione di Gramps Web, disponibili sotto *Impostazioni ▸ Informazioni di sistema*
- tutti i dettagli sull’installazione di Gramps Web (self-hosted, Grampshub, ...)
- l’output dei log del server Gramps Web, se hai accesso a essi (quando usi Docker: `docker compose logs --tail 100 grampsweb` e `docker compose logs --tail 100 grampsweb-celery`)

Se ti viene richiesto un log di debug, avvia Gramps [dalla riga di comando](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) con il logging di debug abilitato e riproduci il problema:

```bash
gramps --debug grampswebsync
```

## Contesto: come funziona l’addon

L’addon è progettato per mantenere sincronizzato un database locale di Gramps con un database remoto di Gramps Web, consentendo modifiche sia locali sia remote (modifica collaborativa).

**Non è adatto**

- alla sincronizzazione con un database che non è un derivato diretto (a partire da una copia del database o da un’esportazione/importazione XML di Gramps) del database locale;
- all’unione di due database con un numero elevato di modifiche su entrambi i lati che richiedono interventi manuali per l’unione. A questo scopo usa l’ottimo [Strumento di unione delle importazioni](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool).

I principi di funzionamento sono semplici:

- Confronta i database locale e remoto.
- Se esistono differenze, verifica il timestamp dell’ultimo oggetto identico, che chiameremo **t**.
- Se in un database esiste un oggetto modificato più recentemente di **t**, ma non nell’altro, viene sincronizzato su entrambi (si presume che sia un oggetto nuovo).
- Se un oggetto modificato l’ultima volta prima di **t** è assente in uno dei database, viene eliminato da entrambi (si presume che sia un oggetto eliminato).
- Se un oggetto è diverso ma è stato modificato dopo **t** solo in uno dei database, viene sincronizzato nell’altro (si presume che sia un oggetto modificato).
- Se un oggetto è diverso ma è stato modificato dopo **t** in entrambi i database, viene unito (si presume che sia una modifica in conflitto).

L’ora dell’ultima sincronizzazione riuscita viene registrata separatamente per ogni server e usata come **t** quando è più recente dell’oggetto identico più recente.

Questo algoritmo è semplice e robusto, poiché non richiede il monitoraggio della cronologia delle sincronizzazioni. Tuttavia, funziona meglio quando *sincronizzi spesso*.
