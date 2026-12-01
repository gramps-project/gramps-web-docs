---
title: Filtrare usando il linguaggio di query degli oggetti di Gramps
description: 'Come filtrare gli elenchi in Gramps Web con il linguaggio di query degli oggetti di Gramps (GOQL): sintassi, campi ed esempi.'
---

Le [viste degli elenchi degli oggetti](../lists/) (persone, famiglie, eventi, ...) e l'[elenco delle attività](../tasks/) hanno un campo per filtrare le espressioni nel [linguaggio di query degli oggetti di Gramps](https://github.com/DavidMStraub/gramps-object-query-language) (GOQL).

Per usarlo, apri il pannello dei filtri, inserisci un'espressione nel campo **GOQL** e premi Invio (oppure fai clic su **Applica**). L'elenco viene filtrato in base all'espressione, oltre che a qualsiasi altro filtro attivo. Se l'espressione non è valida, il campo viene contrassegnato come contenente un errore.

L'espressione si applica sempre agli oggetti dell'elenco in cui ti trovi: nell'elenco delle persone, `surname == 'Smith'` trova le persone con il cognome Smith.

:::note
Il campo GOQL richiede Gramps Web API 3.24 o versione successiva.
:::

## Sintassi

Un'espressione GOQL ha l'aspetto di una condizione nel linguaggio di programmazione Python. Non devi conoscere Python per usarla: gli esempi seguenti coprono la maggior parte delle esigenze.

### Confronti

Un confronto ha la forma `field operator value`, ad esempio `surname == 'Smith'`.

Operator | Significato
---------|--------
`==` | è uguale a
`!=` | non è uguale a
`<`, `<=` | è minore di, minore o uguale a (precedente, più piccolo)
`>`, `>=` | è maggiore di, maggiore o uguale a (successivo, più grande)
`in [ ... ]` | è uno dei valori elencati, ad es. `surname in ['Meyer', 'Maier']`
`not in [ ... ]` | non è nessuno dei valori elencati
`'text' in field` | il campo contiene il testo, ad es. `'mill' in surname`
`is None` | il campo è vuoto o non esiste, ad es. `death.date.sortval is None`

Il testo va racchiuso tra virgolette singole o doppie (`'Smith'`), mentre i numeri no (`1850`). I confronti possono essere concatenati, ad es. `Date('1850') <= birth.date.sortval < Date('1900')`.

### Combinazione delle condizioni

Le condizioni possono essere combinate con `and` e `or` e invertite con `not`. `and` ha la precedenza su `or`; usa le parentesi per raggruppare le condizioni:

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### Modelli di testo

- `like(field, 'pattern')` trova una corrispondenza con un modello in cui `%` rappresenta qualsiasi testo e `_` un singolo carattere, ad es. `like(given_name, 'J%')` per tutti i nomi che iniziano con "J".
- `regex(field, 'pattern')` trova una corrispondenza con una [espressione regolare](https://en.wikipedia.org/wiki/Regular_expression), ad es. `regex(surname, '^M[ae][iy]er$')`.

`like` e `'text' in field` non distinguono tra maiuscole e minuscole (su SQLite, questo vale solo per le lettere dalla A alla Z senza accenti). `regex` distingue tra maiuscole e minuscole.

### Campi

Un campo è il nome di una proprietà dell'oggetto, come `gender` o `gramps_id`, oppure un percorso a una proprietà annidata, come `primary_name.first_name` o `primary_name.surname_list[0].surname`. Le parentesi quadre selezionano un elemento di un elenco in base alla sua posizione, a partire da 0. Le proprietà disponibili sono quelle del [modello dati di Gramps](https://gramps-project.org/wiki/index.php/Gramps_Data_Model). Se un campo non esiste, il messaggio di errore elenca i campi disponibili.

Sono disponibili alcune abbreviazioni:

- Le persone hanno `given_name` e `surname`, il nome e il cognome del nome principale.
- Le persone hanno `birth` e `death`, i rispettivi eventi di nascita e morte, ad es. `birth.date.sortval` o `death.place.name.value`.
- Le famiglie hanno `father` e `mother`, ad es. `father.surname == 'Smith'`.
- Gli eventi hanno `place`, le citazioni hanno `source` e i luoghi hanno `enclosed_by`, il luogo che li contiene.

Questi elementi possono essere concatenati, ad es. `father.birth.place.name.value` nell'elenco delle famiglie. È inoltre possibile confrontare due campi tra loro, ad es. `father.surname == mother.surname`.

### Elenchi di oggetti correlati

`any(collection, condition)` restituisce una corrispondenza se almeno un elemento di una raccolta soddisfa la condizione, mentre `len(collection)` conta gli elementi. Senza una condizione, `any(collection)` restituisce una corrispondenza se la raccolta non è vuota. Le raccolte sono:

- su quasi tutti gli oggetti: `notes`, `citations`, `media` e `tags`
- sulle persone: `events`, `families` (in qualità di partner), `parent_families` (in qualità di figlio) e `associations`
- sulle famiglie: `children`
- su tutti gli oggetti: `backlinks`, gli oggetti che vi fanno riferimento, il cui tipo può essere verificato con `_class`, ad es. `any(backlinks, _class == 'Person')`

`any` e `len` funzionano anche per gli elenchi memorizzati nell'oggetto stesso, come `alternate_names` o `primary_name.surname_list`.

### Costanti e tipi

I valori fissi di Gramps sono disponibili come costanti, come `Person.MALE`, `Person.FEMALE`, `Person.UNKNOWN` o i livelli di affidabilità da `Citation.CONF_VERY_LOW` a `Citation.CONF_VERY_HIGH`. I tipi vengono confrontati tramite il loro `value` con costanti come `EventType.BIRTH`, `FamilyRelType.MARRIED`, `NameType.BIRTH`, `PlaceType.VILLAGE` o `RepositoryType.ARCHIVE`:

```python
type.value == EventType.BAPTISM
```

I tipi personalizzati che hai inserito tu non hanno una costante propria.

### Date

`Date('...')` trasforma una data scritta come testo in un valore che può essere confrontato con il `sortval` di una data, ad es. `birth.date.sortval < Date('1800')`.

Il `sortval` rappresenta un singolo momento nel tempo e ignora il tipo e la precisione di una data: "prima del 1800", "circa 1800" e "1800" hanno tutti lo stesso `sortval`, mentre per un intervallo o un arco di tempo rappresenta l'inizio. Per tenere conto di questi aspetti, confronta il `modifier` o la `quality` della data con costanti come `Date.MOD_ABOUT`, `Date.MOD_BEFORE`, `Date.MOD_AFTER`, `Date.MOD_RANGE`, `Date.MOD_SPAN` o `Date.QUAL_ESTIMATED`:

```python
date.modifier == Date.MOD_ABOUT
```

## Esempi commentati

Elenco delle persone:

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

Donne il cui nome inizia con "Mar".

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

Persone nate dal 1850 al 1899.

```python
birth.place.name.value == death.place.name.value
```

Persone nate e morte in un luogo con lo stesso nome.

```python
not any(notes)
```

Persone senza note.

```python
any(events, type.value == EventType.BURIAL)
```

Persone con un evento di sepoltura.

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

Persone con un nome alternativo avente il cognome Meyer.

Elenco delle famiglie:

```python
len(children) > 10
```

Famiglie con più di 10 figli.

```python
len(children, gender == Person.FEMALE) == 3
```

Famiglie con tre figlie.

```python
mother.death.date.sortval < father.death.date.sortval
```

Famiglie in cui la madre è morta prima del padre.

Elenco degli eventi:

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

Battesimi in un luogo chiamato Berlino.

Elenco delle citazioni:

```python
confidence >= Citation.CONF_HIGH
```

Citazioni con un'affidabilità alta o molto alta.

Elenco delle note:

```python
'David' in text.string and private == True
```

Note private che contengono "David".

```python
not any(backlinks)
```

Note che non sono associate ad alcun oggetto.

## Riferimento completo

Per il riferimento completo del linguaggio, consulta la [documentazione di GOQL](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md).
