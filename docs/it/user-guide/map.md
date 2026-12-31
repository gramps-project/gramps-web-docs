---
title: Mappa
description: Come esplorare i luoghi del tuo albero genealogico sulla mappa di Gramps Web, con mappe storiche, sovrapposizioni personalizzate e un cursore temporale.
---

La pagina Mappa mostra tutti i luoghi del tuo albero genealogico come indicatori interattivi su una mappa geografica. È accessibile dalla barra laterale.

## Indicatori dei luoghi

Sulla mappa vengono mostrati solo i luoghi per i quali nel database di Gramps sono memorizzate le coordinate GPS. I luoghi senza coordinate vengono omessi senza alcuna notifica. Le coordinate GPS possono essere impostate nella pagina dei dettagli del luogo (modifica il luogo e compila i campi di latitudine e longitudine).

:::tip
Se molti dei tuoi luoghi mancano dalla mappa, apri la pagina dei dettagli di un luogo e verifica se latitudine e longitudine sono impostate. Puoi aggiungere o correggere le coordinate direttamente dalla vista di modifica del luogo.
:::

Ogni luogo con coordinate viene mostrato come un indicatore. Più eventi ha un luogo, più grande è il suo indicatore; contano solo gli eventi che corrispondono ai filtri e al cursore temporale. Facendo clic su un indicatore si apre una scheda di riepilogo che mostra il nome del luogo e gli eventi e le persone a esso collegati. Fai clic sul nome del luogo nella scheda per aprire la pagina completa dei dettagli del luogo.

## Ricerca

La casella di ricerca nell'angolo superiore sinistro della mappa cerca durante la digitazione e raggruppa i risultati sotto tre intestazioni:

- **Luoghi** – luoghi nel tuo albero genealogico. Selezionandone uno, la mappa si sposta su di esso e ne evidenzia l'indicatore.
- **Persone** – persone nel tuo albero genealogico. Selezionandone una, la mappa passa alla vista della persona descritta [di seguito](#seguire-una-persona-sulla-mappa).
- **Esterni** – località da [OpenStreetMap](https://www.openstreetmap.org/), in qualsiasi parte del mondo. Selezionandone una, la mappa si sposta semplicemente su quella località e la ingrandisce; i luoghi del tuo albero non vengono filtrati né modificati.

I risultati esterni sono utili anche quando aggiungi le coordinate a un luogo: puoi cercare qui la località per vedere dove si trova prima di inserire latitudine e longitudine.

## Seguire una persona sulla mappa

Selezionando una persona – dalla casella di ricerca della mappa o con il pulsante **Apri nella mappa** nella pagina dei dettagli di una persona – vengono mostrati i luoghi collegati agli eventi di quella persona, inclusi gli eventi delle sue famiglie, come i matrimoni, collegati da linee in ordine cronologico. Piccole frecce lungo ogni linea indicano la direzione dello spostamento, così puoi seguire la vita di una persona dalla nascita alla morte sulla mappa.

**Antenati** nella scheda della persona aggiunge gli eventi di tutti i suoi antenati.

Anche i luoghi nella pagina dei dettagli di un luogo hanno un pulsante **Apri nella mappa**, che apre la mappa centrata su quel luogo.

## Cursore temporale

Il cursore temporale nella parte inferiore della pagina filtra gli indicatori dei luoghi mostrati in base all'anno degli eventi associati:

- Trascina il cursore per selezionare un anno.
- Vengono mostrati solo i luoghi collegati a eventi che rientrano nell'intervallo temporale selezionato.
- Usalo per ricostruire dove vivevano i tuoi antenati in un determinato momento della storia.

## Livelli della mappa

Un pulsante per la selezione dei livelli (icona con livelli sovrapposti, in basso a sinistra) ti permette di scegliere tra due mappe di base. Sotto di esse sono elencati i tuoi livelli sotto "Le tue mappe" (vedi [Sovrapposizioni personalizzate della mappa](#sovrapposizioni-personalizzate-della-mappa) e [File di mappa dei luoghi](#file-di-mappa-dei-luoghi)) e il livello [Edifici Wikidata](#edifici-wikidata) sotto "Esterni"; ciascuno può essere attivato e disattivato.

Le etichette di entrambe le mappe di base vengono mostrate nella lingua selezionata in Gramps Web, quando i dati della mappa hanno un nome in quella lingua, e altrimenti nel nome locale.

### Mappa di base

Il livello predefinito, fornito da [OpenFreeMap](https://openfreemap.org) (stile Liberty per la modalità chiara, stile scuro per la modalità scura). È una mappa moderna per uso generale, adatta a localizzare i luoghi.

### Mappa storica

Passa alla mappa di base di [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM), un progetto gestito dalla comunità che mappa il mondo così com'era in diversi momenti storici – consideralo una controparte storica di OpenStreetMap.

Quando il livello Mappa storica è attivo, il cursore temporale filtra anche le tessere della mappa: OHM mostra la mappa così come appariva nell'anno selezionato, quindi vengono visualizzati i confini, i nomi dei luoghi e gli elementi storici invece di quelli moderni. In questo modo puoi vedere sia la posizione del tuo antenato sia il contesto geografico e politico contemporaneo in un'unica vista.

:::note
La copertura di OpenHistoricalMap varia in base alla regione e al periodo. Le aree o le epoche con pochi contributi possono mostrare dettagli storici limitati. Se noti dati storici mancanti o inesatti, considera la possibilità di [contribuire a OpenHistoricalMap](https://www.openhistoricalmap.org) – è un progetto aperto della comunità che chiunque può modificare.
:::

### Mappa di calore

In **Luoghi**, il selettore dei livelli può mostrare una mappa di calore invece degli indicatori. Ogni luogo viene conteggiato in base al numero dei suoi eventi che corrispondono ai filtri e al cursore temporale, non in base al numero di persone. Quando ingrandisci fino al livello delle singole città, la mappa di calore lascia il posto agli indicatori.

## Sovrapposizioni personalizzate della mappa

Oltre ai livelli di base integrati, puoi trasformare qualsiasi immagine scansionata di una mappa storica – memorizzata in Gramps come oggetto **Media** – in una sovrapposizione personalizzata posizionata sulla mappa attuale. È utile per scansioni di vecchie mappe cittadine, mappe parrocchiali o mappe catastali che vuoi confrontare direttamente con la geografia moderna o storica.

### Georeferenziare un'immagine

1. Apri l'oggetto multimediale contenente l'immagine della mappa scansionata e passa alla modalità di modifica.
2. Apri la scheda "Mappa" e fai clic su **Modifica coordinate**. Si apre una finestra di georeferenziazione con l'immagine accanto a una mappa.
3. Fai clic su **Seleziona un punto sulla mappa**, quindi fai clic sulla posizione della mappa a cui deve corrispondere un punto dell'immagine. L'immagine viene posizionata sulla mappa per la prima volta non appena viene selezionato un punto.
4. Usa il cursore **Scala** per ridimensionare l'immagine e il cursore **Opacità** per vedere la mappa di base attraverso di essa durante il posizionamento.
5. Fai clic su **Allinea l'immagine** e fai nuovamente clic sulla mappa per spostare l'immagine in modo che il punto fissato sia allineato con precisione.
6. Ripeti i passaggi relativi a scala, opacità e allineamento finché l'immagine non corrisponde alla geografia sottostante, quindi salva.

In background, le coordinate degli angoli dell'immagine vengono memorizzate in un attributo `map:bounds` dell'oggetto multimediale.

### Visualizzare le sovrapposizioni nella pagina Mappa

Dopo che un oggetto multimediale è stato georeferenziato in questo modo, diventa automaticamente disponibile come livello attivabile e disattivabile nella pagina Mappa. Apri il selettore dei livelli (icona con livelli sovrapposti, in basso a sinistra) per mostrare o nascondere ogni sovrapposizione indipendentemente dalla mappa di base. Le sovrapposizioni sono elencate in base al titolo dell'oggetto multimediale.

Ogni sovrapposizione ha un cursore dell'opacità sotto il proprio nome, così puoi vedere la mappa di base attraverso di essa.

## File di mappa dei luoghi

Ai luoghi possono essere associati file di mappa come oggetti multimediali – ad esempio i confini di una parrocchia, di un distretto o di una tenuta, oppure un percorso. Sono supportati file KML (`.kml`), GeoJSON (`.geojson`) e GPX (`.gpx`).

Quando selezioni un luogo sulla mappa, i relativi file di mappa vengono disegnati sopra la mappa, usando i colori memorizzati nel file, se presenti. Funziona anche per i luoghi senza coordinate: in tal caso la mappa viene ingrandita fino all'area coperta dai file. Mentre il luogo è selezionato, i suoi file sono elencati nel selettore dei livelli sotto "Le tue mappe", dove puoi disattivarli singolarmente.

Per aggiungere un file di mappa a un luogo, aggiungilo alla galleria del luogo come qualsiasi altro [file multimediale](../media/).

## Edifici Wikidata

Il livello "Edifici Wikidata" mostra gli edifici registrati in [Wikidata](https://www.wikidata.org/), come chiese, fattorie o case cittadine. È disattivato per impostazione predefinita e può essere attivato nel selettore dei livelli sotto "Esterni". Gli edifici vengono mostrati solo quando la mappa è sufficientemente ingrandita. Quando il cursore temporale è attivo, vengono mostrati solo gli edifici esistenti nel momento selezionato.

Fai clic su un edificio per visualizzarne i dettagli da Wikidata, ad esempio quando è stato costruito o demolito, i suoi indirizzi, gli occupanti e i proprietari.

### Salvare un edificio come luogo

Gli utenti che possono aggiungere oggetti vedono un pulsante **Salva come luogo** nei dettagli dell'edificio. Il pulsante apre il modulo per un nuovo luogo, precompilato con il nome dell'edificio nella tua lingua, un tipo di luogo (`Farm` per le fattorie, altrimenti `Building`), le relative coordinate e un collegamento all'elemento Wikidata. Completa il modulo, ad esempio selezionando il luogo contenitore, e salvalo.

Se un luogo del tuo albero si trova nella stessa posizione dell'edificio, il pulsante riporta **Apri luogo salvato** e mostra quel luogo.

:::note
L'amministratore del server può rimuovere il livello degli edifici Wikidata con l'opzione `mapWikidata` della [configurazione del frontend](../../install_setup/frontend-config/).
:::
