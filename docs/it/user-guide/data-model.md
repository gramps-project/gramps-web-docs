---
title: Come Gramps organizza i dati
description: Come Gramps e Gramps Web organizzano un albero genealogico come persone, famiglie, eventi, luoghi e fonti collegati tra loro, e come inserire le date.
---

Gramps Web memorizza un albero genealogico non come un diagramma, ma come oggetti separati – persone, famiglie, eventi, luoghi, fonti e così via – collegati tra loro. Una volta capito come si relazionano questi oggetti, l'inserimento dei dati diventa prevedibile: tutto ciò a cui vuoi collegarti deve esistere prima.

Gramps Web utilizza lo stesso modello di dati di Gramps Desktop, quindi tutto ciò che trovi in questa pagina si applica a entrambi.

## Gli elementi costitutivi

| Oggetto | Cosa rappresenta | Esempi |
|---|---|---|
| Persona | Un individuo | Tu, tua nonna |
| Famiglia | Una coppia, i suoi figli o entrambi | I tuoi genitori e i loro figli |
| Evento | Qualcosa che è accaduto, con una data e un luogo | Nascita, matrimonio, censimento, emigrazione |
| Luogo | Una posizione geografica | Un villaggio, una parrocchia, un paese |
| Fonte | Un documento o una raccolta di informazioni | Un registro parrocchiale, un censimento, un libro |
| Citazione | Un riferimento specifico all'interno di una fonte | Pagina 12, voce 3 del registro parrocchiale |
| Archivio | Il luogo in cui viene conservata una fonte | Un archivio, una biblioteca, un sito web |
| Nota | Testo libero | Una trascrizione, osservazioni sulla ricerca |
| Oggetto multimediale | Un file | Una foto, un certificato scansionato |

Ogni tipo di oggetto ha il proprio elenco in Gramps Web; vedi [Elenchi](../lists/).

## Persone e famiglie

Genitori e figli non sono collegati direttamente tra loro, ma attraverso una **famiglia**. Una famiglia può avere fino a due partner e un numero qualsiasi di figli:

- Tu e i tuoi genitori siete collegati attraverso la famiglia in cui sei figlio.
- I tuoi fratelli sono gli altri figli della stessa famiglia.
- Tu e il tuo coniuge formate un'altra famiglia, in cui siete partner, insieme ai vostri figli.

Una persona può essere figlio in una famiglia e partner in diverse famiglie. Ogni figlio ha una relazione con ciascuno dei genitori, come nascita, adozione o figlio acquisito, e ogni famiglia ha un tipo di relazione, come matrimonio o unione civile.

Per questo motivo, "aggiungere i genitori" a una persona significa aggiungere la persona come figlio a una famiglia: è ciò che il [diagramma ad albero](../tree-edit/) fa per te in un solo passaggio.

## Eventi

Una nascita, una morte o un matrimonio non è un campo di una persona, ma un **evento** autonomo, con un tipo, una data, un luogo e una descrizione. Le persone sono collegate a un evento con un **ruolo**: la persona a cui si riferisce la nascita ha il ruolo "Principale", mentre qualcun altro potrebbe essere collegato allo stesso evento come testimone.

Gli eventi che riguardano una coppia, come un matrimonio, appartengono alla famiglia anziché a uno dei due partner. Un evento può anche essere condiviso da più persone – per esempio un documento del censimento che elenca un'intera famiglia – invece di essere inserito una volta per persona.

Questo influisce sulla modifica. L'evento in sé – il tipo, la data, il luogo e la descrizione – è lo stesso per tutti quelli che vi sono collegati, quindi modificare un evento condiviso dalla pagina di una persona lo modifica per tutti. Per questo motivo, la finestra di modifica elenca prima gli altri partecipanti e i campi diventano modificabili solo dopo **Modifica per tutti**. Ciò che appartiene al collegamento di una persona all'evento – il ruolo, nonché le citazioni, le note e gli attributi applicabili solo a quella persona – viene modificato nella pagina dell'evento, nella scheda **Partecipanti** in modalità di modifica. Qui puoi anche aggiungere e rimuovere partecipanti. Ad esempio, il ruolo di padrino e la nota "firmato con un segno" appartengono al collegamento del padrino al battesimo, non al battesimo in sé.

Lo stesso vale per le altre parti di una scheda. Nomi, attributi, indirizzi, il collegamento tra un figlio e la sua famiglia e il collegamento a un oggetto multimediale possono avere citazioni e note proprie – per esempio, una citazione per un nome che si trova solo in una fonte. Aggiungili nella finestra di modifica della riga; per un collegamento multimediale, usa la matita sul relativo riquadro nella galleria.

## Oggetti condivisi: luoghi e fonti

Luoghi, fonti, citazioni, archivi, note e oggetti multimediali esistono di per sé e un numero qualsiasi di altri oggetti può fare riferimento allo stesso oggetto. Questo comporta alcune conseguenze:

- **Crealo una volta, selezionalo molte volte.** Il villaggio in cui sono nati dieci dei tuoi antenati è un solo luogo, selezionato in dieci eventi di nascita. Se ne correggi il nome o le coordinate, la correzione viene applicata ovunque.
- **Crealo prima di selezionarlo.** I moduli di Gramps Web permettono di selezionare luoghi e fonti che già esistono. Crea prima un nuovo luogo o una nuova fonte usando il pulsante **+** (Aggiungi) nella barra superiore dell'app.
- **I luoghi sono nidificati.** Un luogo può essere contenuto in uno più grande – un villaggio in una contea, la contea in un paese – quindi non devi ripetere l'intera gerarchia per ogni villaggio.
- **Fonti e citazioni sono separate.** Una fonte è il registro parrocchiale nel suo insieme; una citazione è la voce specifica che documenta un'informazione, con la relativa pagina, data e il tuo livello di attendibilità. Molte citazioni possono fare riferimento alla stessa fonte.

Se hai creato accidentalmente due volte lo stesso luogo o la stessa fonte, puoi [unire i duplicati](../lists/#merge).

## Modificare la pagina di un oggetto

Nella pagina di una fonte, di un archivio o di un oggetto multimediale, fai clic sul titolo in modalità di modifica per cambiarlo (per un oggetto multimediale, cambia la descrizione). Premi Invio, fai clic su ✓ oppure fai clic altrove per salvare; premi Esc o fai clic su ✕ per annullare.

La maggior parte degli elenchi nella pagina di un oggetto mantiene l'ordine che hai assegnato, ad esempio gli eventi, i nomi, gli attributi, gli indirizzi, le citazioni o i figli di una famiglia. In modalità di modifica, seleziona una riga e spostala usando i pulsanti su e giù, oppure trascinala nella nuova posizione: con il mouse, premi sulla riga e spostala; su uno schermo tattile, premi e tieni premuta la riga finché non viene sollevata. Premi Esc durante il trascinamento per annullare. I contenuti multimediali nella galleria possono essere riordinati allo stesso modo; vedi [Immagini del profilo](../media/#profile-pictures).

## La persona principale

La persona principale è la persona da cui iniziano i diagrammi dell'albero genealogico e il punto di partenza predefinito per i rapporti. Vedi [Primo accesso](../first-login/) per sapere come impostarla.

:::note[Diversa da Gramps Desktop]
In Gramps Desktop, la persona principale viene memorizzata nel database dell'albero genealogico, quindi è la stessa per tutti coloro che aprono quel database. Gramps Web non la utilizza. La persona principale viene invece memorizzata nel browser, separatamente per ogni albero: non è condivisa con gli altri utenti e non ti segue in un browser o dispositivo diverso. Dopo aver importato un albero da Gramps Desktop, oppure quando usi Gramps Web su un altro dispositivo, devi impostarla nuovamente.
:::

## Un ordine consigliato

Quando inserisci manualmente una nuova famiglia, questo ordine evita di passare continuamente da un modulo all'altro:

1. **Luoghi e fonti.** Crea i luoghi necessari e, se registri le fonti, la fonte da cui stai lavorando.
2. **Persone.** Aggiungi le persone con le relative date e luoghi di nascita e morte. Il modo più rapido è usare la modalità di modifica del diagramma dell'albero genealogico, che crea le famiglie per te: vedi [Iniziare un nuovo albero](../start-tree/) e [Modificare l'albero genealogico](../tree-edit/).
3. **Ulteriori eventi.** Apri una famiglia (ad esempio dalla scheda Relazioni di una persona) per aggiungere il matrimonio, e la pagina di una persona per aggiungere altri eventi.
4. **Citazioni.** Nella scheda Citazioni delle fonti della persona, dell'evento o di un altro oggetto a cui si riferisce una fonte, aggiungi una nuova citazione, seleziona la fonte e inserisci la pagina.
5. **Note e contenuti multimediali.** Allega trascrizioni, foto e scansioni: vedi [Aggiungere file multimediali](../media/).

## Inserire le date

Una data viene inserita usando campi separati per anno, mese e giorno, che possono essere compilati anche tramite un selettore di date. Lascia vuote le parti che non conosci: il solo anno è una data valida.
Invece di indovinare un giorno preciso, descrivi ciò che sai effettivamente scegliendo il tipo di data tramite i pulsanti sopra i campi. Un suggerimento sotto i pulsanti spiega il tipo selezionato:

| Ciò che sai | Tipo | Esempio |
|---|---|---|
| La data esatta o una sua parte | Regolare | 12 marzo 1850, oppure solo 1850 |
| Una data approssimativa | Circa | circa 1850 |
| Un limite | Prima, Dopo | prima del 1900 |
| La data si trova da qualche parte all'interno di un periodo | Intervallo | tra il 1850 e il 1855 (campi "Più antico" e "Più recente") |
| Qualcosa è durato per un periodo | Durata | dal 1850 al 1855 |

Per una Durata, una delle due date ("Da" e "A") può essere lasciata vuota, quindi "dal 1850" o "fino al 1855" è una Durata con una sola data.

I campi **Qualità** e **Calendario** si trovano sotto **Altre opzioni**, che si apre automaticamente quando una data utilizza uno dei due. La qualità registra come sei arrivato a una data: "Stimata" per un'ipotesi ragionata, "Calcolata" per una data ricavata da altre informazioni, come un anno di nascita calcolato a partire dall'età al momento della morte.

:::caution[Le date approssimative e stimate coprono 50 anni in entrambe le direzioni]
Quando Gramps confronta le date, considera una data del tipo "circa" – e qualsiasi data con la qualità "Stimata" – come un intervallo che va da 50 anni prima a 50 anni dopo la data indicata. Ad esempio, filtrando l'elenco delle persone per trovare quelle nate tra il 1840 e il 1860, viene trovata anche una persona nata "circa nel 1880", perché quella data viene considerata come comprendente il periodo dal 1830 al 1930. Allo stesso modo, "prima" e "dopo" vengono considerati come estesi fino a 50 anni prima o dopo la data.

Questo può produrre risultati sorprendenti, quindi usa "circa" e "Stimata" solo quando non puoi restringere la data. Se conosci un periodo più breve, un Intervallo come "tra il 1878 e il 1882" è più preciso.
:::

Il calendario ti permette di inserire una data nel calendario usato nel documento originale, come il calendario giuliano, invece di convertirla tu stesso.
