---
title: Query manuali
description: Come inviare query manuali e autenticate all'API Web di Gramps dalla riga di comando con HTTPie e jq.
---

Per lo sviluppo del backend e del frontend, può essere utile inviare query manuali all'API Web di Gramps. Utilizzando HTTPie e jq, puoi farlo comodamente includendo l'autenticazione JWT.

## Installazione

HTTPie viene installato con `pip`:

```bash
python3 -m pip install httpie
```

Avrai bisogno di HTTPie versione 3.0.0 o successiva.

Puoi installare jq in Ubuntu tramite

```bash
sudo apt install jq
```

## Recupero di un token di accesso

Per recuperare un token di accesso, interroga l'endpoint dei token. Supponendo che la tua istanza di sviluppo sia in esecuzione su `localhost:5555`, puoi utilizzare il comando

```bash
http POST http://localhost:5555/api/token/ username=owner password=owner
```

Vedrai i token JSON come output.

Utilizzando jq, puoi anche memorizzare il token di accesso in una variabile d'ambiente:

```bash
export ACCESS_TOKEN=$(http POST http://localhost:5555/api/token/ \
  username=owner password=owner | jq -r '.access_token')
```

Ora puoi utilizzare questo token in tutte le chiamate API che richiedono l'autenticazione, ad esempio

```bash
http -A bearer -a $ACCESS_TOKEN GET http://localhost:5555/api/metadata/
```

Tieni presente che, per impostazione predefinita, i token di accesso scadono dopo 15 minuti.
