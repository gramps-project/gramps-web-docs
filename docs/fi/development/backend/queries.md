---
title: Manuaaliset kyselyt
description: Miten Gramps Web API:lle lähetetään manuaalisia, todennettuja kyselyitä komentoriviltä HTTPien ja jq:n avulla.
---

Tausta- ja käyttöliittymäkehityksessä voi olla hyödyllistä lähettää manuaalisia kyselyitä Gramps Web API:lle. HTTPien ja jq:n avulla tämä onnistuu kätevästi JWT-todennusta käyttäen.

## Asennus

HTTPie asennetaan `pip`:llä:

```bash
python3 -m pip install httpie
```

Tarvitset HTTPien version 3.0.0 tai uudemman.

jq voidaan asentaa Ubuntussa komennolla

```bash
sudo apt install jq
```

## Käyttöoikeustunnuksen hakeminen

Voit hakea käyttöoikeustunnuksen kyselyllä tunnuspäätepisteeseen. Jos kehitysinstanssisi on käynnissä osoitteessa `localhost:5555`, voit käyttää komentoa

```bash
http POST http://localhost:5555/api/token/ username=owner password=owner
```

JSON-muotoiset tunnukset näytetään tulosteena.

jq:n avulla voit myös tallentaa käyttöoikeustunnuksen ympäristömuuttujaan:

```bash
export ACCESS_TOKEN=$(http POST http://localhost:5555/api/token/ \
  username=owner password=owner | jq -r '.access_token')
```

Voit nyt käyttää tätä tunnusta kaikissa todennusta vaativissa API-kutsuissa, esimerkiksi:

```bash
http -A bearer -a $ACCESS_TOKEN GET http://localhost:5555/api/metadata/
```

Huomaa, että käyttöoikeustunnukset vanhenevat oletusarvoisesti 15 minuutin kuluttua.
