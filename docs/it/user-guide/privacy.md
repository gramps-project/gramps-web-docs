---
title: Record privati
description: 'Come funzionano i record privati in Gramps Web: chi può vederli, come contrassegnare i record come privati e cosa tenere presente.'
---

Qualsiasi record nell'albero può essere contrassegnato come privato. Insieme ai [ruoli utente](../../install_setup/users/#user-roles), questo determina chi vede cosa.

## Chi può vedere cosa

Gramps Web non è mai aperto al pubblico: solo gli utenti con un account possono vedere qualcosa. In Gramps, "Pubblico" significa semplicemente "non privato", cioè visibile a ogni utente che ha effettuato l'accesso all'albero.

| Ruolo | Record pubblici | Record privati |
|---|---|---|
| Ospite | visualizzazione | – |
| Membro | visualizzazione | visualizzazione |
| Collaboratore | visualizzazione, aggiunta | visualizzazione, aggiunta |
| Redattore, Proprietario, Amministratore | visualizzazione, aggiunta, modifica, eliminazione | visualizzazione, aggiunta, modifica, eliminazione |

Per gli ospiti, i record privati non esistono: vengono esclusi da pagine, elenchi, risultati di ricerca, grafici, rapporti, esportazioni e risposte dell'assistente AI. Questo viene applicato nel punto in cui il server legge il database, non nascondendo gli elementi nell'app, quindi un ospite non può accedere ai dati privati neanche in altri modi.

Gli account che non sono ancora stati approvati (dopo l'[auto-registrazione](../registration/)) non possono effettuare l'accesso.

Quindi, se i parenti o altre persone con un account ospite non devono vedere determinate informazioni, contrassegnale come private. Se tutti gli utenti di un albero possono vedere tutto, assegna loro il ruolo di membro (o superiore) e non sarà necessario contrassegnare nulla come privato.

## Le persone viventi non sono private automaticamente

Niente viene reso privato automaticamente, nemmeno le persone ancora in vita. I dati delle persone viventi sono visibili agli ospiti finché non li contrassegni come privati. Questo vale anche per gli alberi importati.

Per rendere private in Gramps Web le persone che probabilmente sono ancora in vita:

1. Nell'elenco delle persone, apri il [filtro avanzato](../lists/#advanced-filter) e aggiungi la condizione "Persone probabilmente viventi" (lascia vuota la data per usare quella odierna). Applica il filtro.
2. Fai clic su **Seleziona**, spunta la casella nell'intestazione e scegli **Seleziona tutto**.
3. Scegli l'azione **Privacy** e contrassegna i record come privati.

"Probabilmente viventi" viene stimato in base alle date della persona e dei suoi parenti. Le persone senza date utilizzabili vengono considerate viventi. Controlla il risultato e tieni presente che la stima può cambiare man mano che aggiungi dati.

Contrassegnare una persona come privata nasconde la persona, ma non i suoi eventi, le note, i contenuti multimediali o le famiglie: vedi sotto. Gramps Desktop offre altri strumenti per impostare contemporaneamente la privacy di molti record correlati, che puoi usare con il [componente aggiuntivo Sync](../../administration/sync/).

Le persone che muoiono in seguito non diventano automaticamente pubbliche. Sta a te decidere se lo desideri: molti ricercatori preferiscono mantenere private per un certo periodo le informazioni raccolte.

## Interpretare le icone del lucchetto

Gli utenti che possono visualizzare i dati privati vedono un lucchetto accanto agli elementi privati. Ne esistono due tipi:

- **Lucchetto pieno** – il record stesso è privato. Nella pagina di una persona, per esempio, un lucchetto pieno accanto a un evento significa che l'evento è privato, mentre accanto a un figlio significa che il figlio è privato.
- **Lucchetto vuoto** – solo il *collegamento* è privato, non il record a cui conduce. Per esempio, il collegamento di una persona a un evento può essere privato mentre l'evento stesso è pubblico. L'evento viene quindi nascosto nella pagina di quella persona, ma rimane visibile altrove, ad esempio nelle pagine degli altri partecipanti o nell'elenco degli eventi.

Se sia il record sia il suo collegamento sono privati, viene mostrato il lucchetto pieno.

La stessa distinzione si applica ai figli (il figlio o il collegamento del figlio alla famiglia), alle associazioni, ai collegamenti ai repository di una fonte e ai contenuti multimediali di una galleria. Nomi, attributi, indirizzi e URL appartengono al loro record e hanno solo il lucchetto pieno.

## Rendere qualcosa privato

Per modificare la privacy sono necessarie le autorizzazioni di modifica.

- **Un intero record**: apri la relativa pagina, accedi alla modalità di modifica e fai clic sul pulsante del lucchetto nella barra degli strumenti.
- **Parte di un record** – un nome alternativo, un attributo, un indirizzo, un URL, un'associazione, un collegamento a un figlio o un collegamento a un repository: apri la finestra di modifica dell'elemento e attiva l'interruttore **Privato**. Il nome principale non ha questo interruttore, perché altrimenti la persona verrebbe visualizzata come "Privata".
- **Un evento dalla pagina di una persona o di una famiglia**: la finestra di modifica dell'evento contiene un interruttore per la privacy dell'evento stesso. Se l'evento è condiviso con altre persone, diventa modificabile solo dopo **Modifica per tutti**, poiché è privato per tutte le persone coinvolte.
- **Il collegamento di una persona a un evento**: nella pagina dell'evento, apri la riga del partecipante in modalità di modifica. L'interruttore della privacy si applica solo al collegamento di quel partecipante, quindi l'evento rimane visibile agli altri partecipanti.
- **Un oggetto multimediale in una galleria**: in modalità di modifica, fai clic sul lucchetto nell'angolo del riquadro.
- **Molti record contemporaneamente**: selezionali in un elenco e usa l'azione **Privacy**; vedi [Elenchi](../lists/#tags-and-privacy).

Per verificare quali record di un elenco sono privati, attiva la colonna **Privacy** nel selettore di colonne dell'elenco.

## Aspetti da tenere presenti

- Rendere privato un record non rende privati i record a cui si collega. Se una persona è privata, i suoi eventi, le famiglie a cui appartiene e le note a essa collegate rimangono visibili, a meno che non siano private a loro volta. Usa il filtro avanzato o la colonna **Privacy** per controllare i record correlati.
- Rendere privata una famiglia o un evento lo nasconde, ma non nasconde le persone che ne fanno parte.
- Gli [abbinamenti DNA e i dati Y-DNA](../dna-matches/#private-matches) hanno un proprio interruttore **Privato** nelle rispettive finestre di dialogo.
- Le esportazioni e gli archivi multimediali creati da un utente che non può visualizzare i dati privati non contengono record o file privati.
- La privacy è una funzionalità di Gramps, quindi i record contrassegnati come privati in Gramps Desktop sono privati anche in Gramps Web e viceversa.
