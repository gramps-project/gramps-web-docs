---
title: Come Gramps organizza i dati
description: Come Gramps e Gramps Web organizzano un albero genealogico come persone, famiglie, eventi, luoghi e fonti collegati tra loro, e come inserire le date.
---

Gramps Web memorizza un albero genealogico non come un diagramma, ma come oggetti separati – persone, famiglie, eventi, luoghi, fonti e così via – collegati tra loro. Una volta capito come si integrano questi oggetti, l'inserimento dei dati diventa prevedibile: qualsiasi elemento a cui vuoi collegarti deve esistere prima.

Gramps Web usa lo stesso modello di dati di Gramps Desktop, quindi tutto ciò che trovi in questa pagina si applica a entrambi.

## Gli elementi fondamentali

| Oggetto | Cosa rappresenta | Esempi |
|---|---|---|
| Persona | Un individuo | Tu, tua nonna |
| Famiglia | Una coppia, i loro figli o entrambi | I tuoi genitori e i loro figli |
| Evento | Qualcosa che è accaduto, con una data e un luogo | Nascita, matrimonio, censimento, emigrazione |
| Luogo | Una posizione geografica | Un villaggio, una parrocchia, un paese |
| Fonte | Un documento o una raccolta di informazioni | Un registro parrocchiale, un censimento, un libro |
| Citazione | Un riferimento specifico all'interno di una fonte | Pagina 12, voce 3 del registro parrocchiale |
| Archivio | Il luogo in cui è conservata una fonte | Un archivio, una biblioteca, un sito web |
| Nota | Testo libero | Una trascrizione, annotazioni di ricerca |
| Oggetto multimediale | Un file | Una foto, un certificato digitalizzato |

Ogni tipo di oggetto ha il proprio elenco in Gramps Web; vedi [Elenchi](../lists/).

## Persone e famiglie

Genitori e figli non sono collegati direttamente tra loro, ma attraverso una **famiglia**. Una famiglia ha fino a due partner e un numero qualsiasi di figli:

- Tu e i tuoi genitori siete collegati attraverso la famiglia in cui sei un figlio.
- I tuoi fratelli e le tue sorelle sono gli altri figli della stessa famiglia.
- Tu e il tuo coniuge formate un'altra famiglia, in cui siete partner, insieme ai vostri figli.

Una persona può essere figlia in una famiglia e partner in diverse famiglie. Ogni figlio ha una relazione con ciascuno dei genitori, come nascita, adozione o figliastro, e ogni famiglia ha un tipo di relazione, come sposati o unione civile.

Per questo motivo, "aggiungere i genitori" a una persona significa aggiungere la persona come figlio a una famiglia: è ciò che il [diagramma ad albero](../tree-edit/) fa per te in un solo passaggio.

## Eventi

Una nascita, una morte o un matrimonio non è un campo di una persona, ma un **evento** autonomo, con un tipo, una data, un luogo e una descrizione. Le persone sono collegate a un evento con un **ruolo**: la persona a cui si riferisce la nascita ha il ruolo "Principale", mentre un'altra persona potrebbe essere collegata allo stesso evento come testimone.

Gli eventi che riguardano una coppia, come un matrimonio, appartengono alla famiglia anziché a uno dei due partner. Un evento può anche essere condiviso da più persone – per esempio un censimento che elenca un'intera famiglia – invece di essere inserito una volta per persona.

Ciò influisce sulla modifica. L'evento in sé – il tipo, la data, il luogo e la descrizione – è lo stesso per tutti coloro che vi sono collegati, quindi modificare un evento condiviso dalla pagina di una persona lo cambia per tutti. Perciò la finestra di modifica elenca prima gli altri partecipanti, e i campi diventano modificabili solo dopo aver selezionato **Modifica per tutti**. Ciò che appartiene al collegamento di una persona all'evento – il ruolo, le citazioni, le note e gli attributi applicabili solo a quella persona – viene modificato nella pagina dell'evento, nella scheda **Partecipanti** in modalità modifica. Qui puoi anche aggiungere e rimuovere partecipanti. Per esempio, il ruolo di padrino o madrina e la nota "firmato con un segno" appartengono al collegamento del padrino o della madrina al battesimo, non al battesimo in sé.

Lo stesso vale per altre parti di un record. Nomi, attributi, indirizzi, associazioni, il collegamento tra un figlio e la sua famiglia e il collegamento a un oggetto multimediale possono avere citazioni e note proprie – per esempio, una citazione per un nome che si trova solo in una fonte. Aggiungile nella finestra di modifica della riga; per un collegamento multimediale, usa la matita sulla relativa scheda nella galleria.

## Oggetti condivisi: luoghi e fonti

Luoghi, fonti, citazioni, archivi, note e oggetti multimediali esistono di per sé e un numero qualsiasi di altri oggetti può fare riferimento allo stesso elemento. Questo comporta alcune conseguenze:

- **Crealo una volta, selezionalo molte volte.** Il villaggio in cui sono nati dieci dei tuoi antenati è un solo luogo, selezionato in dieci eventi di nascita. Se ne correggi il nome o le coordinate, la correzione si applica ovunque.
- **Crealo prima di selezionarlo.** I moduli di Gramps Web selezionano luoghi e fonti già esistenti. Crea prima un nuovo luogo o una nuova fonte usando il pulsante **+** (Aggiungi) nella barra superiore dell'app.
- **I luoghi sono nidificati.** Un luogo può essere racchiuso in uno più grande – un villaggio in una contea, la contea in un paese – quindi non devi ripetere l'intera gerarchia per ogni villaggio.
- **Fonti e citazioni sono separate.** Una fonte è il registro parrocchiale nel suo insieme; una citazione è la voce specifica che supporta un fatto, con la relativa pagina, data e il tuo livello di affidabilità. Molte citazioni possono rimandare alla stessa fonte.

Se hai creato accidentalmente due volte lo stesso luogo o la stessa fonte, puoi [unire i duplicati](../lists/#merge).

## Modificare la pagina di un oggetto

Nella pagina di una fonte, di un archivio o di un oggetto multimediale, fai clic sul titolo in modalità modifica per cambiarlo (per un oggetto multimediale, cambia la descrizione). Premi Invio, fai clic su ✓ oppure fai clic altrove per salvare; premi Esc o fai clic su ✕ per annullare.

La maggior parte degli elenchi nella pagina di un oggetto mantiene l'ordine che assegni, per esempio quello degli eventi, dei nomi, degli attributi, degli indirizzi, delle citazioni o dei figli di una famiglia. In modalità modifica, seleziona una riga e spostala con i pulsanti su e giù, oppure trascinala nella nuova posizione: con il mouse, premi sulla riga e spostala; su uno schermo tattile, tieni premuta la riga finché non viene sollevata. Premi Esc durante il trascinamento per annullare. I contenuti multimediali nella galleria possono essere riordinati allo stesso modo; vedi [Immagini del profilo](../media/#profile-pictures).

## La persona principale

La persona principale è la persona da cui iniziano i diagrammi dell'albero genealogico e il punto di partenza predefinito per i rapporti. Consulta [Primo accesso](../first-login/) per sapere come impostarla.

:::note[Diversa da Gramps Desktop]
In Gramps Desktop, la persona principale è memorizzata nel database dell'albero genealogico, quindi è la stessa per chiunque apra quel database. Gramps Web non la usa. La persona principale viene invece memorizzata nel tuo browser, separatamente per ogni albero: non è condivisa con gli altri utenti e non ti segue su un browser o dispositivo diverso. Dopo aver importato un albero da Gramps Desktop, oppure quando usi Gramps Web su un altro dispositivo, devi impostarla di nuovo.
:::

## Un ordine consigliato

Quando inserisci manualmente una nuova famiglia, questo ordine evita di passare avanti e indietro tra i moduli:

1. **Luoghi e fonti.** Crea i luoghi che ti servono e, se registri le fonti, la fonte da cui stai lavorando.
2. **Persone.** Aggiungi le persone con le date e i luoghi di nascita e morte. Il modo più rapido è usare la modalità modifica del diagramma dell'albero genealogico, che crea le famiglie per te: vedi [Inizia un nuovo albero](../start-tree/) e [Modificare l'albero genealogico](../tree-edit/).
3. **Altri eventi.** Apri una famiglia (per esempio dalla scheda Relazioni di una persona) per aggiungere il matrimonio, e la pagina di una persona per aggiungere altri eventi.
4. **Citazioni.** Nella scheda Citazioni delle fonti della persona, dell'evento o di un altro oggetto supportato da una fonte, aggiungi una nuova citazione, seleziona la fonte e inserisci la pagina.
5. **Note e contenuti multimediali.** Allega trascrizioni, foto e scansioni: vedi [Aggiungere file multimediali](../media/).

## Inserire le date

Una data viene inserita nei campi separati per anno, mese e giorno, che possono anche essere compilati usando un selettore di date. Lascia vuote le parti che non conosci: anche il solo anno è una data valida.
Invece di indovinare un giorno preciso, descrivi ciò che sai effettivamente scegliendo il tipo di data con i chip sopra i campi. Un suggerimento sotto i chip spiega il tipo selezionato:

| Ciò che sai | Tipo | Esempio |
|---|---|---|
| La data esatta, o una sua parte | Regolare | 12 marzo 1850, oppure solo 1850 |
| Una data approssimativa | Circa | circa 1850 |
| Un limite | Prima, Dopo | prima del 1900 |
| La data si trova in un determinato intervallo | Intervallo | tra il 1850 e il 1855 (campi "Più antico" e "Più recente") |
| Qualcosa è durato per un periodo | Periodo | dal 1850 al 1855 |

Per un Periodo, è possibile lasciare vuota una delle due date ("Da" e "A"), quindi "dal 1850" o "al 1855" è un Periodo con una sola data.

I campi **Qualità** e **Calendario** si trovano sotto **Altre opzioni**, che si apre automaticamente quando una data usa uno dei due. La qualità registra come sei arrivato a una data: "Stimata" per un'ipotesi ragionata, "Calcolata" per una data ricavata da altre informazioni, come un anno di nascita calcolato dall'età alla morte.

:::caution[Le date approssimative e stimate coprono 50 anni in entrambe le direzioni]
Quando Gramps confronta le date, tratta una data del tipo "circa" – e qualsiasi data con la qualità "Stimata" – come un intervallo che va da 50 anni prima a 50 anni dopo la data indicata. Per esempio, filtrando l'elenco delle persone per trovare quelle nate tra il 1840 e il 1860, troverai anche una persona nata "circa nel 1880", perché quella data viene considerata compresa tra il 1830 e il 1930. Allo stesso modo, si considera che "prima" e "dopo" si estendano fino a 50 anni prima o dopo la data.

Questo può portare a risultati sorprendenti, quindi usa "circa" e "Stimata" solo quando non puoi restringere l'intervallo della data. Se conosci un periodo più breve, un Intervallo come "tra il 1878 e il 1882" è più preciso.
:::

Il calendario ti consente di inserire una data nel calendario usato nel documento originale, come il calendario giuliano, invece di convertirla autonomamente.
