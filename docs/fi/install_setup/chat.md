---
title: Tekoälychatin käyttöönotto
description: Gramps Webin tekoälychat-avustajan käyttöönotto isännöidyn tai paikallisen suuren kielimallin avulla (OpenAI, Mistral, Ollama ja muut).
---

:::note
Tekoälychat vaatii Gramps Web API:n version 2.5.0 tai uudemman. Versio 3.6.0 toi käyttöön työkalukutsut älykkäämpiä vuorovaikutuksia varten.
:::

Gramps Web API tukee sukututkimustietokantaa koskevien kysymysten esittämistä suurten kielimallien (LLM) avulla työkalukutsuilla.

## Miten se toimii

Tekoälyavustaja käyttää erikoistuneita työkaluja sukututkimustietojesi kyselyyn suoraan. Näiden työkalujen avulla avustaja voi hakea tietokannasta kokotekstihaulla, suodattaa henkilöitä/tapahtumia/perheitä/paikkoja tiettyjen ehtojen perusteella, laskea henkilöiden välisiä suhteita ja noutaa täydellisiä tietueita, mukaan lukien muistiinpanot. Avustaja vastaa sitten löytämiensä tietueiden perusteella ja linkittää niihin vastauksessaan. Se vastaa vain puun tietojen perusteella, ei yleisen tietämyksen pohjalta: jos puussa ei ole jotakin tietoa, avustaja kertoo sen. Linkit kohteisiin, joita ei ole olemassa tai jotka ovat käyttäjälle yksityisiä, korvataan niiden tekstillä.

Tekoälychat ei tarvitse vektoriesitysmallia. Gramps Web API:n versiot ennen versiota 3.24 käyttivät myös *semanttista hakua* (retrieval-augmented generation, RAG), joka vertasi kysymyksen merkitystä kaikkien tietokannan kohteiden perusteella laskettujen numeeristen vektorien hakemistoon. Semanttinen haku poistettiin Gramps Web API:n versiosta 3.25; asetukset `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ja `VECTOR_EMBEDDING_API_KEY` ohitetaan, ja voit poistaa ne määrityksistäsi.

Chat-päätepisteen ottaminen käyttöön Gramps Web API:ssa edellyttää kahta vaihetta:

1. Tarvittavien riippuvuuksien asentaminen,
2. LLM-palveluntarjoajan määrittäminen.

Nämä kaksi vaihetta kuvataan alla vuorollaan. Lopuksi omistajan tai ylläpitäjän on [määritettävä, ketkä käyttäjät voivat käyttää chat-ominaisuutta](../users/#configuring-who-can-use-ai-chat) käyttäjien hallinnan asetuksissa.

## Tarvittavien riippuvuuksien asentaminen

Gramps Webin vakio-Docker-näköistiedostoihin on jo esiasennettu kaikki tekoälychatiin tarvittavat riippuvuudet.

Kun asennat Gramps Web API:n `pip`:n avulla (tämä ei ole tarpeen Docker-näköistiedostoja käytettäessä), tarvittavat riippuvuudet asennetaan komennolla

```bash
pip install gramps_webapi[ai]
```


## LLM-palveluntarjoajan määrittäminen

Viestintä LLM:n kanssa käyttää Pydantic AI -kehystä, joka tukee OpenAI-yhteensopivia ohjelmointirajapintoja. Näin voit käyttää paikallisesti käyttöönotettua LLM:ää Ollaman avulla (katso [Ollaman OpenAI-yhteensopivuus](https://ollama.com/blog/openai-compatibility)) tai isännöityjä ohjelmointirajapintoja, kuten OpenAI, Anthropic tai Hugging Face TGI (Text Generation Inference). LLM määritetään määritysparametrien `LLM_MODEL` ja `LLM_BASE_URL` avulla.

OpenAI-yhteensopivien ohjelmointirajapintojen lisäksi voit käyttää Pydantic AI:n palveluntarjoajakohtaisia mallietuliitteitä OpenAI:lle, Anthropicille, Googlelle, Mistralille, Groqille, AWS Bedrockille ja Ollamalle. Muita palveluntarjoajia, kuten Coherea, Hugging Facea ja xAI:ta, ei ole asennettu; Hugging Face Inference Providers -palvelua voi silti käyttää sen OpenAI-yhteensopivan päätepisteen kautta (`LLM_BASE_URL` asetettuna arvoon `https://router.huggingface.co/v1`).

Jos mallipalvelimesi ei rajoita vastauksen pituutta, aseta `LLM_MAX_OUTPUT_TOKENS` niiden tunnisteiden enimmäismääräksi, jotka malli voi tuottaa vastausta kohden (katso [Määritykset](../configuration/)).


### Isännöidyn LLM:n käyttäminen OpenAI API:n kautta

Kun käytät OpenAI API:a, `LLM_BASE_URL` voidaan jättää määrittämättä, mutta `LLM_MODEL` on asetettava johonkin OpenAI-malleista, esimerkiksi `gpt-4o-mini`. LLM käyttää työkalukutsuja kysymyksiin vastaamiseen: se tekee kyselyitä tietokantaan suoraan erikoistuneiden työkalujen avulla ja vastaa löytämiensä tietueiden perusteella. Se ei tarvitse syvällistä sukututkimuksen tai historian tuntemusta. Siksi voit kokeilla, riittääkö pieni ja edullinen malli.

Sinun on myös luotava tili, hankittava API-avain ja tallennettava se ympäristömuuttujaan `OPENAI_API_KEY`.

:::note
`LLM_MODEL` on määritysparametri; jos haluat määrittää sen ympäristömuuttujan avulla, käytä muuttujaa `GRAMPSWEB_LLM_MODEL` (katso [Määritykset](../configuration/)). `OPENAI_API_KEY` ei ole määritysparametri vaan Pydantic AI -kirjaston suoraan käyttämä ympäristömuuttuja, joten siihen ei pidä lisätä etuliitettä.
:::

### Mistral AI:n käyttäminen

Käyttääksesi Mistral AI:n isännöityjä malleja lisää mallin nimen eteen `mistral:` määrittäessäsi `LLM_MODEL`-arvon.

Sinun on luotava Mistral AI -tili, hankittava API-avain ja tallennettava se ympäristömuuttujaan `MISTRAL_API_KEY`. `LLM_BASE_URL`-arvoa ei tarvitse määrittää, koska Pydantic AI käyttää automaattisesti oikeaa Mistral API -päätepistettä.

Esimerkki määrityksistä, kun käytät Docker Composea ympäristömuuttujien kanssa:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Paikallisen LLM:n käyttäminen Ollaman avulla

[Ollama](https://ollama.com/) on kätevä tapa käyttää LLM:iä paikallisesti. Katso lisätietoja Ollaman dokumentaatiosta. Huomaa, että LLM:t vaativat huomattavasti laskentaresursseja ja kaikki paitsi pienimmät mallit ovat todennäköisesti liian hitaita ilman grafiikkasuorittimen tukea. Koska avustaja käyttää työkalukutsuja, valitse työkaluja tukeva malli, kuten [`qwen2.5`](https://ollama.com/library/qwen2.5). Aloita pienellä versiolla, kuten `qwen2.5:7b`, ja kokeile suurempaa mallia, jos vastaukset eivät ole riittävän hyviä. Jaa kokemuksesi yhteisön kanssa!

Kun otat Gramps Webin käyttöön Docker Composen avulla, voit lisätä Ollama-palvelun ja ohjata Gramps Webin käyttämään sitä:

```yaml
services:
  grampsweb: &grampsweb
    # ... existing config ...
    environment:
      GRAMPSWEB_LLM_MODEL: ollama:qwen2.5:7b
      GRAMPSWEB_LLM_BASE_URL: http://ollama:11434/v1/

  grampsweb_celery: &grampsweb_celery
    # ... existing config ...
    environment:
      GRAMPSWEB_LLM_MODEL: ollama:qwen2.5:7b
      GRAMPSWEB_LLM_BASE_URL: http://ollama:11434/v1/

  ollama:
    image: ollama/ollama
    container_name: ollama
    ports:
      - "11434:11434"
    volumes:
      - ollama_data:/root/.ollama

volumes:
  ollama_data:
```

Kun olet käynnistänyt palvelut, lataa malli Ollamaan:

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

Huomioi seuraavat seikat:

- Aseta `LLM_MODEL` Ollama-mallin nimeksi ja sisällytä siihen tunniste (kaksoispisteen jälkeinen osa, esimerkiksi `7b); lisää alkuun `ollama:`. Etuliitteen ansiosta Pydantic AI käyttää mallin Ollama-kohtaisia asetuksia, mikä on suositeltu määritys.
- `LLM_BASE_URL`-arvon on päätyttävä merkkijonoon `/v1/`, esimerkiksi `http://ollama:11434/v1/`.
- Kun käytät `ollama:`-etuliitettä, et tarvitse ympäristömuuttujia `OPENAI_API_KEY` tai `OLLAMA_BASE_URL`. Jos `LLM_BASE_URL`-arvoa ei ole määritetty, Gramps Web käyttää `OLLAMA_BASE_URL`-arvoa varavaihtoehtona.
- Vaihtoehtoisesti voit jättää etuliitteen pois (esimerkiksi `LLM_MODEL: qwen2.5:7b`) ja käyttää Ollamaa sen yleisen OpenAI-yhteensopivan ohjelmointirajapinnan kautta. Tässä tapauksessa sinun on myös asetettava ympäristömuuttujan `OPENAI_API_KEY` arvoksi `ollama` (mikä tahansa muu kuin tyhjä arvo toimii).

Ollaman ongelmien vianmääritystä varten voit ottaa virheenkorjauslokituksen käyttöön asettamalla ympäristömuuttujan `OLLAMA_DEBUG=1` Ollama-palvelun ympäristöön.

:::note
Jos käytät Ollamaa Gramps Webin tekoälychatissa, tue yhteisöä täydentämällä tätä dokumentaatiota puuttuvilla tiedoilla.
:::

### Muiden palveluntarjoajien käyttäminen

Voit vapaasti lähettää muiden palveluntarjoajien dokumentaatiota ja jakaa kokemuksesi yhteisön kanssa!

## Valinnaiset ominaisuudet

### Kuvat kysymyksissä

Jos mallisi hyväksyy kuvia, aseta `LLM_VISION` arvoksi `True`, jotta käyttäjät voivat liittää kysymyksiinsä kuvia, esimerkiksi tietueiden skannauksia (Gramps Web API 3.26+). Kuvat pienennetään enintään 1568 pikselin kokoisiksi pitkältä sivultaan ennen niiden lähettämistä mallille. Varmista, että malli todella tukee kuvatuloa: monet pienet paikalliset mallit eivät tue sitä, jolloin palveluntarjoaja hylkää kuvia sisältävät kysymykset.

### Avustajan salliminen ehdottaa muutoksia

Kun `LLM_ALLOW_WRITE_PROPOSALS` on asetettu arvoon `True` (Gramps Web API 3.26+), avustaja voi [ehdottaa muutoksia puuhun](../../user-guide/chat/#letting-the-assistant-change-your-tree), jotka käyttäjät ottavat käyttöön tarkistettuaan ne. Avustaja itse ei koskaan kirjoita tietokantaan. Ehdotuksia tarjotaan vain käyttäjille, joilla on oikeus lisätä, muokata ja poistaa kohteita, eli muokkaajille ja sitä korkeamman tason käyttäjille, ja joilla on oikeus käyttää chattia.

Oikeiden ehdotusten kirjoittaminen on mallille vaikeampaa kuin kysymyksiin vastaaminen, joten testaa ominaisuutta mallillasi ennen kuin otat sen käyttöön käyttäjille. Lisätyökalut tekevät myös jokaisesta mallille lähetettävästä pyynnöstä hieman suuremman.
