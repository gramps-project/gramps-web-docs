---
title: Tekoälychatin määrittäminen
description: Gramps Webin tekoälychat-avustajan määrittäminen isännöidyn tai paikallisen suuren kielimallin avulla (OpenAI, Mistral, Ollama ja muut).
---

:::note
Tekoälychat vaatii Gramps Web API:n version 2.5.0 tai uudemman. Versio 3.6.0 toi käyttöön työkalujen kutsumisominaisuudet älykkäämpiä vuorovaikutuksia varten.
:::

Gramps Web API tukee sukututkimustietokantaa koskevien kysymysten esittämistä suurten kielimallien (LLM) avulla käyttäen työkalujen kutsumista.

## Miten se toimii

Tekoälyavustaja käyttää erityisiä työkaluja sukututkimustietojesi kyselyyn suoraan. Näiden työkalujen avulla avustaja voi hakea tietokannasta kokotekstihaulla, suodattaa henkilöitä/tapahtumia/perheitä/paikkoja tiettyjen ehtojen perusteella, laskea henkilöiden välisiä suhteita ja hakea kokonaisia tietueita, mukaan lukien muistiinpanot. Tämän jälkeen avustaja vastaa löytämiensä tietueiden perusteella ja lisää vastaukseensa linkit niihin. Se vastaa puuta koskeviin kysymyksiin vain puun perusteella, ei yleisen tietämyksen pohjalta: jos puuhun ei ole kirjattu jotain, avustaja kertoo sen. Gramps Webiä koskeviin kysymyksiin vastataan [dokumentaation](#questions-about-gramps-web) perusteella. Linkit objekteihin, joita ei ole olemassa tai jotka ovat käyttäjälle yksityisiä, korvataan niiden tekstillä.

Tekoälychat ei tarvitse vektoriupotusmallia. Gramps Web API:n versiot ennen versiota 3.24 käyttivät myös *semanttista hakua* (hakua täydentävä generointi, RAG), joka vertasi kysymyksen merkitystä tietokannan kaikkien objektien perusteella laskettujen numeeristen vektorien hakemistoon. Semanttinen haku poistettiin Gramps Web API:n versiosta 3.25; asetukset `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ja `VECTOR_EMBEDDING_API_KEY` ohitetaan, ja ne voidaan poistaa määrityksistäsi.

Gramps Web API:n chat-päätepisteen ottaminen käyttöön edellyttää kahta vaihetta:

1. Tarvittavien riippuvuuksien asentaminen,
2. LLM-palveluntarjoajan määrittäminen.

Nämä kaksi vaihetta kuvataan alla vuorotellen. Lopuksi omistajan tai ylläpitäjän on [määritettävä, ketkä käyttäjät voivat käyttää chat-ominaisuutta](../users/#configuring-who-can-use-ai-chat) käyttäjien hallinta-asetuksissa.

## Tarvittavien riippuvuuksien asentaminen

Gramps Webin vakiomuotoiset Docker-näköistiedostot sisältävät jo kaikki tekoälychatiin tarvittavat riippuvuudet.

Kun asennat Gramps Web API:n `pip`-komennolla (tämä ei ole tarpeen Docker-näköistiedostoja käytettäessä), tarvittavat riippuvuudet asennetaan komennolla

```bash
pip install gramps_webapi[ai]
```


## LLM-palveluntarjoajan määrittäminen

Yhteydenpito LLM:ään käyttää Pydantic AI -kehystä, joka tukee OpenAI-yhteensopivia rajapintoja. Tämän ansiosta voit käyttää paikallisesti Ollaman avulla käyttöönotettua LLM:ää (katso [Ollaman OpenAI-yhteensopivuus](https://ollama.com/blog/openai-compatibility)) tai isännöityjä rajapintoja, kuten OpenAI, Anthropic tai Hugging Face TGI (Text Generation Inference). LLM määritetään asetuksilla `LLM_MODEL` ja `LLM_BASE_URL`.

OpenAI-yhteensopivien rajapintojen lisäksi Pydantic AI:n palveluntarjoajakohtaisia mallietuliitteitä voidaan käyttää OpenAI:lle, Anthropicille, Googlelle, Mistralille, Groqille, AWS Bedrockille ja Ollamalle. Muita palveluntarjoajia, kuten Coherea, Hugging Facea ja xAI:ta, ei ole asennettu; Hugging Face Inference Providers -palvelua voidaan silti käyttää sen OpenAI-yhteensopivan päätepisteen kautta (`LLM_BASE_URL` asetettuna arvoon `https://router.huggingface.co/v1`).

Jos mallipalvelimesi ei rajoita vastauksen pituutta, aseta `LLM_MAX_OUTPUT_TOKENS` arvoon, joka vastaa mallin vastauksessa tuottamien tunnusten enimmäismäärää (katso [Määritykset](../configuration/)).


### Isännöidyn LLM:n käyttäminen OpenAI API:n kautta

Kun käytät OpenAI API:a, `LLM_BASE_URL` voidaan jättää määrittämättä, mutta `LLM_MODEL` on asetettava johonkin OpenAI-malliin, esimerkiksi `gpt-4o-mini`. LLM käyttää työkalujen kutsumista kysymyksiin vastaamiseen: se kysyy tietokannasta suoraan erityisten työkalujen avulla ja vastaa löytämiensä tietueiden perusteella. Se ei tarvitse syvällistä sukututkimukseen tai historiaan liittyvää tietämystä. Siksi voit kokeilla, riittääkö pieni tai edullinen malli.

Sinun on myös luotava tili, hankittava API-avain ja tallennettava se ympäristömuuttujaan `OPENAI_API_KEY`.

:::note
`LLM_MODEL` on määritysparametri. Jos haluat asettaa sen ympäristömuuttujan kautta, käytä muuttujaa `GRAMPSWEB_LLM_MODEL` (katso [Määritykset](../configuration/)). `OPENAI_API_KEY` ei ole määritysparametri vaan Pydantic AI -kirjaston suoraan käyttämä ympäristömuuttuja, joten siihen ei pidä lisätä etuliitettä.
:::

### Mistral AI:n käyttäminen

Jos haluat käyttää Mistral AI:n isännöityjä malleja, lisää mallin nimen eteen `mistral:` määrittäessäsi `LLM_MODEL`-asetusta.

Sinun on luotava Mistral AI -tili, hankittava API-avain ja tallennettava se ympäristömuuttujaan `MISTRAL_API_KEY`. `LLM_BASE_URL`-asetusta ei tarvitse määrittää, sillä Pydantic AI käyttää automaattisesti oikeaa Mistral API -päätepistettä.

Esimerkki määrityksestä, kun käytät Docker Composea ympäristömuuttujien kanssa:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Paikallisen LLM:n käyttäminen Ollaman kautta

[Ollama](https://ollama.com/) on kätevä tapa käyttää LLM:iä paikallisesti. Katso lisätietoja Ollaman dokumentaatiosta. Huomaa, että LLM:t vaativat merkittäviä laskentaresursseja, ja kaikki paitsi pienimmät mallit ovat todennäköisesti liian hitaita ilman GPU-tukea. Koska avustaja käyttää työkalujen kutsumista, valitse työkaluja tukeva malli, kuten [`qwen2.5`](https://ollama.com/library/qwen2.5). Aloita pienellä versiolla, kuten `qwen2.5:7b`, ja kokeile suurempaa mallia, jos vastaukset eivät ole riittävän hyviä. Jaa kokemuksesi yhteisön kanssa!

Kun otat Gramps Webin käyttöön Docker Composen avulla, voit lisätä Ollama-palvelun ja osoittaa Gramps Webin käyttämään sitä:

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

Huomioi seuraavat asiat:

- Aseta `LLM_MODEL` Ollama-mallin nimeksi ja sisällytä siihen tunniste (kaksoispisteen jälkeinen osa, esimerkiksi `7b`), jonka edessä on `ollama:`. Etuliite saa Pydantic AI:n käyttämään mallille tarkoitettuja Ollama-kohtaisia asetuksia, mikä on suositeltu määritys.
- `LLM_BASE_URL`-asetuksen on päätyttävä merkkijonoon `/v1/`, esimerkiksi `http://ollama:11434/v1/`.
- Kun käytät `ollama:`-etuliitettä, ympäristömuuttujaa `OPENAI_API_KEY` tai `OLLAMA_BASE_URL` ei tarvita. Jos `LLM_BASE_URL`-asetusta ei ole määritetty, Gramps Web käyttää `OLLAMA_BASE_URL`-asetusta.
- Vaihtoehtoisesti voit jättää etuliitteen pois (esimerkiksi `LLM_MODEL: qwen2.5:7b`) ja käyttää Ollamaa yleisen OpenAI-yhteensopivan rajapinnan kautta. Tässä tapauksessa sinun on myös asetettava ympäristömuuttujan `OPENAI_API_KEY` arvoksi `ollama` (mikä tahansa ei-tyhjä arvo kelpaa).

Voit selvittää Ollaman ongelmia ottamalla virheenkorjauslokituksen käyttöön asettamalla Ollama-palvelun ympäristössä ympäristömuuttujan `OLLAMA_DEBUG=1`.

:::note
Jos käytät Ollamaa Gramps Webin tekoälychatissa, tue yhteisöä täydentämällä tätä dokumentaatiota puuttuvilla tiedoilla.
:::

### Muiden palveluntarjoajien käyttäminen

Voit vapaasti lähettää dokumentaatiota muista palveluntarjoajista ja jakaa kokemuksesi yhteisön kanssa!

## Kysymyskohtaiset rajoitukset

Vastatakseen kysymykseen avustaja lähettää yleensä mallille useita pyyntöjä, yhden jokaisen haun jälkeen. `LLM_MAX_REQUESTS` (oletusarvo 15) rajoittaa näiden pyyntöjen määrää kysymystä kohden, ja `LLM_MAX_TOKENS` (oletusarvo 200 000) rajoittaa niiden yhdessä käyttämien tunnusten määrää.
Kun kysymys saavuttaa jommankumman rajan, avustaja lopettaa hakujen tekemisen ja vastaa tähän mennessä löytämiensä tietojen perusteella (Gramps Web API 3.27+; aiemmat versiot vastasivat virheellä).
Palvelimen loki sisältää tällöin varoituksen, jossa mainitaan molemmat asetukset. Jos näin tapahtuu usein käyttäjien tavanomaisiksi katsomien kysymysten yhteydessä, suurenna rajoja – jokainen pyyntö kuluttaa aikaa ja isännöityjä malleja käytettäessä myös rahaa.

## Gramps Webiä koskevat kysymykset

Gramps Web API:n versiosta 3.27 lähtien avustaja voi vastata myös itse Gramps Webiä koskeviin kysymyksiin, kuten ”Miten yhdistän kaksi henkilöä?”, lukemalla tätä dokumentaatiota. Se lukee vain hakemistossa `LLM_DOCS_URL` luetellut sivut, oletusarvoisesti [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt), ja tallentaa kunkin sivun välimuistiin 24 tunniksi.
Tämä tarkoittaa, että palvelin lähettää pyyntöjä osoitteeseen www.grampsweb.org. Vain dokumentaatiosivujen osoitteita pyydetään; puusi tietoja tai kysymyksen tietoja ei lähetetä.
Jos palvelimesi ei pääse Internetiin tai et halua sen pääsevän sinne, aseta `LLM_DOCS_URL` tyhjäksi merkkijonoksi poistaaksesi tämän käytöstä.

## Valinnaiset ominaisuudet

### Kuvat kysymyksissä

Jos mallisi hyväksyy kuvia, aseta `LLM_VISION` arvoksi `True`, jotta käyttäjät voivat liittää kysymyksiinsä kuvia, esimerkiksi tietueiden skannauksia (Gramps Web API 3.26+). Kuvat skaalataan ennen niiden lähettämistä mallille enintään 1568 pikselin kokoisiksi pitkän sivun suunnassa. Varmista, että malli todella tukee kuvasyötettä: monet pienet paikalliset mallit eivät tue sitä, jolloin palveluntarjoaja hylkää kuvia sisältävät kysymykset.

### Avustajan ehdottamien muutosten salliminen

Kun `LLM_ALLOW_WRITE_PROPOSALS`-asetuksen arvo on `True` (Gramps Web API 3.26+), avustaja voi [ehdottaa muutoksia puuhun](../../user-guide/chat/#letting-the-assistant-change-your-tree), jotka käyttäjät ottavat käyttöön tarkistamisen jälkeen. Avustaja itse ei koskaan kirjoita tietokantaan. Ehdotuksia tarjotaan vain käyttäjille, joilla on oikeus lisätä, muokata ja poistaa objekteja, eli muokkaajille ja tätä ylemmän tason käyttäjille, ja joilla on oikeus käyttää chattia.

Oikeiden ehdotusten tekeminen on mallille vaikeampaa kuin kysymyksiin vastaaminen, joten testaa ominaisuutta mallillasi ennen kuin otat sen käyttöön käyttäjille. Lisätyökalut tekevät myös jokaisesta mallille lähetettävästä pyynnöstä jonkin verran suuremman.

Translated document in Finnish:
