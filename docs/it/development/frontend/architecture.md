---
title: Architettura
description: 'Architettura del frontend di Gramps Web: componenti web, flusso dei dati e autenticazione.'
---

## Componenti

Il frontend è costituito da componenti web. Questi sono definiti nei file Javascript nella directory `src`.

In genere, ogni file definisce un componente, iniziando con
```javascript
class GrampsjsSomeElement extends LitElement
```
e terminando con
```javascript
customElements.define('grampsjs-some-element', GrampsjsSomeElement)`
```
che definisce il nuovo elemento HTML `grampsjs-some-element`, utilizzabile altrove.

Il punto di ingresso principale, incluso in `index.html` , è l'elemento `gramps-js` definito in `GrampsJs.js`. Questo contiene la definizione di tutte le singole pagine (che corrispondono semplicemente a elementi mostrati o nascosti in base al percorso/URL), del menu e del routing.

I componenti nella directory `src/views` corrispondono solitamente a componenti a pagina intera che recuperano dati dal backend (ad esempio, la vista dell'elenco delle persone), mentre i componenti in `src/components` sono solitamente blocchi costitutivi più piccoli, utilizzati all'interno delle viste, che ricevono i propri dati dagli attributi forniti dall'elemento padre. Tuttavia, questa separazione non è rigida.

## Flusso dei dati

I dati vengono scambiati con il Backend/API tramite i metodi `apiGet`, `apiPut` e `apiPost` in `src/api.js`, che gestiscono automaticamente l'autenticazione.

I dati vengono passati dai componenti padre ai componenti figlio tramite proprietà (vedi ad esempio la [documentazione di Lit](https://lit.dev/docs/components/properties/)).

Quando è necessario rimandare i dati da un componente figlio a un componente padre, vengono utilizzati eventi personalizzati, che possono essere generati con la funzione `fireEvent` in `src/api.js` e ascoltati utilizzando la sintassi `@` di Lit [(documentazione)](https://lit.dev/docs/components/events/).

## Autenticazione

Il token di aggiornamento e il token di autenticazione vengono archiviati nell'archiviazione locale del browser. Ogni volta che viene effettuata una chiamata API e il token è scaduto, il token di aggiornamento archiviato viene utilizzato per recuperare un nuovo token di accesso e la chiamata API viene ripetuta.

L'ambito di autorizzazione dell'utente, archiviato nelle attestazioni del token di accesso, viene ottenuto con la funzione `getPermissions` e utilizzato nell'elemento di primo livello `GrampsJs` per impostare le proprietà booleane `canAdd`, `canEdit`, `canManageUsers`, che vengono propagate agli elementi figlio per implementare funzionalità specifiche per l'autorizzazione.
