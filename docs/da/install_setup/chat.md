---
title: Opsætning af AI-chat
description: Sådan opsætter du Gramps Webs AI-chatassistent med en hostet eller lokal stor sprogmodel (OpenAI, Mistral, Ollama og andre).
---

:::note
AI-chat kræver Gramps Web API version 2.5.0 eller nyere. Version 3.6.0 introducerede funktioner til værktøjskald for mere intelligente interaktioner.
:::

Gramps Web API understøtter spørgsmål om den genealogiske database ved hjælp af store sprogmodeller (LLM'er) med værktøjskald.

## Sådan fungerer det

AI-assistenten bruger specialiserede værktøjer til at forespørge dine genealogiske data direkte. Disse værktøjer gør det muligt for assistenten at søge i databasen med fuldtekstsøgning, filtrere personer/hændelser/familier/steder efter specifikke kriterier, beregne relationer mellem personer og hente komplette poster, herunder noter. Assistenten svarer derefter på baggrund af de poster, den har fundet, og linker til dem i sit svar. Den besvarer kun spørgsmål om træet ud fra træet, ikke ud fra generel viden: Hvis træet ikke indeholder oplysninger om noget, siger assistenten det. Spørgsmål om selve Gramps Web besvares ud fra [dokumentationen](#questions-about-gramps-web). Links til objekter, der ikke findes, eller som er private for brugeren, erstattes af deres tekst.

AI-chat har ikke brug for en vektorembeddingsmodel. Versioner af Gramps Web API før 3.24 brugte også *semantisk søgning* (retrieval-augmented generation, RAG), som sammenlignede betydningen af et spørgsmål med et indeks over numeriske vektorer beregnet for alle objekter i databasen. Semantisk søgning blev fjernet i Gramps Web API 3.25; indstillingerne `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` og `VECTOR_EMBEDDING_API_KEY` ignoreres og kan fjernes fra din konfiguration.

For at aktivere chat-endpointet i Gramps Web API er to trin nødvendige:

1. Installation af de nødvendige afhængigheder,
2. Opsætning af en LLM-udbyder.

De to trin beskrives nedenfor efter hinanden. Til sidst skal en ejer eller administrator [konfigurere, hvilke brugere der kan få adgang til chatfunktionen](../users/#configuring-who-can-use-ai-chat) i indstillingerne for administration af brugere.

## Installation af nødvendige afhængigheder

De standardiserede Docker-images til Gramps Web har allerede alle nødvendige afhængigheder til AI-chat installeret.

Når du installerer Gramps Web API via `pip` (dette er ikke nødvendigt, når du bruger Docker-images), installeres de nødvendige afhængigheder med

```bash
pip install gramps_webapi[ai]
```


## Opsætning af en LLM-udbyder

Kommunikationen med LLM'en bruger Pydantic AI-frameworket, som understøtter OpenAI-kompatible API'er. Det gør det muligt at bruge en lokalt implementeret LLM via Ollama (se [Ollamas OpenAI-kompatibilitet](https://ollama.com/blog/openai-compatibility)) eller hostede API'er som OpenAI, Anthropic eller Hugging Face TGI (Text Generation Inference). LLM'en konfigureres via konfigurationsparametrene `LLM_MODEL` og `LLM_BASE_URL`.

Ud over OpenAI-kompatible API'er kan de udbyderspecifikke modelpræfikser i Pydantic AI bruges til OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock og Ollama. Andre udbydere, såsom Cohere, Hugging Face og xAI, er ikke installeret; Hugging Face Inference Providers kan stadig bruges via deres OpenAI-kompatible endpoint (`LLM_BASE_URL` angivet til `https://router.huggingface.co/v1`).

Hvis din modelserver ikke begrænser længden af et svar, skal du angive `LLM_MAX_OUTPUT_TOKENS` til det maksimale antal tokens, modellen må generere pr. svar (se [Konfiguration](../configuration/)).


### Brug af en hostet LLM via OpenAI API

Når du bruger OpenAI API, kan `LLM_BASE_URL` forblive udefineret, mens `LLM_MODEL` skal angives til en af OpenAI-modellerne, f.eks. `gpt-4o-mini`. LLM'en bruger værktøjskald til at besvare spørgsmål: Den forespørger databasen direkte ved hjælp af specialiserede værktøjer og svarer på baggrund af de poster, den finder. Den kræver ikke dyb genealogisk eller historisk viden. Derfor kan du undersøge, om en lille/billig model er tilstrækkelig.

Du skal også oprette en konto, hente en API-nøgle og gemme den i miljøvariablen `OPENAI_API_KEY`.

:::note
`LLM_MODEL` er en konfigurationsparameter; hvis du vil angive den via en miljøvariabel, skal du bruge `GRAMPSWEB_LLM_MODEL` (se [Konfiguration](../configuration/)). `OPENAI_API_KEY` er ikke en konfigurationsparameter, men en miljøvariabel, der bruges direkte af Pydantic AI-biblioteket, så den skal ikke have noget præfiks.
:::

### Brug af Mistral AI

For at bruge Mistral AIs hostede modeller skal du sætte modelnavnet foran med `mistral:`, når du angiver `LLM_MODEL`.

Du skal oprette en Mistral AI-konto, hente en API-nøgle og gemme den i miljøvariablen `MISTRAL_API_KEY`. Du behøver ikke angive `LLM_BASE_URL`, da Pydantic AI automatisk bruger det korrekte Mistral API-endpoint.

Eksempel på konfiguration ved brug af Docker Compose med miljøvariabler:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Brug af en lokal LLM via Ollama

[Ollama](https://ollama.com/) er en praktisk måde at køre LLM'er lokalt på. Se Ollama-dokumentationen for flere oplysninger. Bemærk, at LLM'er kræver betydelige beregningsressourcer, og at alle modeller bortset fra de mindste sandsynligvis vil være for langsomme uden GPU-understøttelse. Da assistenten er afhængig af værktøjskald, skal du vælge en model, der understøtter værktøjer, f.eks. [`qwen2.5`](https://ollama.com/library/qwen2.5). Start med en lille variant som `qwen2.5:7b`, og prøv en større, hvis svarene ikke er gode nok. Del gerne dine erfaringer med fællesskabet!

Når du implementerer Gramps Web med Docker Compose, kan du tilføje en Ollama-tjeneste og pege Gramps Web på den:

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

Når tjenesterne er startet, skal du hente modellen ind i Ollama:

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

Her er nogle ting, du skal være opmærksom på:

- Angiv `LLM_MODEL` til Ollama-modelnavnet, inklusive dens tag (delen efter kolonet, f.eks. `7b`), med præfikset `ollama:`. Præfikset får Pydantic AI til at bruge de Ollama-specifikke indstillinger for modellen, hvilket er den anbefalede opsætning.
- `LLM_BASE_URL` skal slutte med `/v1/`, f.eks. `http://ollama:11434/v1/`.
- Med præfikset `ollama:` er hverken `OPENAI_API_KEY` eller miljøvariablen `OLLAMA_BASE_URL` nødvendig. Hvis `LLM_BASE_URL` ikke er angivet, falder Gramps Web tilbage til `OLLAMA_BASE_URL`.
- Alternativt kan du udelade præfikset (f.eks. `LLM_MODEL: qwen2.5:7b`) og bruge Ollama via dens generiske OpenAI-kompatible API. I så fald skal du også angive miljøvariablen `OPENAI_API_KEY` til `ollama` (enhver værdi, der ikke er tom, virker).

For at fejlfinde problemer med Ollama kan du aktivere fejlfindingslogning ved at angive miljøvariablen `OLLAMA_DEBUG=1` i Ollama-tjenestens miljø.

:::note
Hvis du bruger Ollama til Gramps Web AI-chat, må du gerne støtte fællesskabet ved at supplere denne dokumentation med eventuelle manglende oplysninger.
:::

### Brug af andre udbydere

Du er meget velkommen til at indsende dokumentation for andre udbydere og dele dine erfaringer med fællesskabet!

## Begrænsninger pr. spørgsmål

For at besvare et spørgsmål sender assistenten normalt flere forespørgsler til modellen, én efter hver opslagshandling. `LLM_MAX_REQUESTS` (standardværdi 15) begrænser antallet af disse forespørgsler pr. spørgsmål, og `LLM_MAX_TOKENS` (standardværdi 200.000) begrænser det samlede antal tokens, de bruger.
Når et spørgsmål når en af grænserne, stopper assistenten med at slå ting op og svarer ud fra det, den har fundet indtil videre (Gramps Web API 3.27+; tidligere versioner svarede med en fejl).
Serverloggen indeholder derefter en advarsel, der nævner begge indstillinger. Hvis dette ofte sker med spørgsmål, som dine brugere betragter som almindelige, skal du hæve grænserne – hver forespørgsel koster tid og med hostede modeller også penge.

## Spørgsmål om Gramps Web

Siden Gramps Web API 3.27 kan assistenten også besvare spørgsmål om selve Gramps Web, såsom "Hvordan sammenfletter jeg to personer?", ved at læse denne dokumentation. Den læser kun siderne, der er angivet i indekset på `LLM_DOCS_URL`, som standard [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt), og gemmer hver side i cachen i 24 timer.
Det betyder, at serveren sender forespørgsler til www.grampsweb.org. Der anmodes kun om adresserne på dokumentationssiderne; ingen data fra dit træ eller fra spørgsmålet sendes.
Hvis din server ikke kan få adgang til internettet, eller hvis du ikke ønsker det, skal du angive `LLM_DOCS_URL` til en tom streng for at slå dette fra.

## Valgfrie funktioner

### Billeder i spørgsmål

Hvis din model accepterer billeder, skal du angive `LLM_VISION` til `True` for at lade brugere vedhæfte billeder til deres spørgsmål, f.eks. scanninger af poster (Gramps Web API 3.26+). Billeder skaleres ned til højst 1568 pixels på den længste side, før de sendes til modellen. Kontrollér, at modellen faktisk understøtter billedinput: Mange små lokale modeller gør ikke, og udbyderen afviser derfor spørgsmål med billeder.

### Lad assistenten foreslå ændringer

Når `LLM_ALLOW_WRITE_PROPOSALS` er angivet til `True` (Gramps Web API 3.26+), kan assistenten [foreslå ændringer til træet](../../user-guide/chat/#letting-the-assistant-change-your-tree), som brugerne anvender efter at have gennemgået dem. Assistenten skriver aldrig selv til databasen. Forslag tilbydes kun til brugere, der har tilladelse til at tilføje, redigere og slette objekter, dvs. redaktører og højere roller, og som har tilladelse til at bruge chatten.

Det er sværere for en model at skrive korrekte forslag end at besvare spørgsmål, så test den med din model, før du aktiverer funktionen for dine brugere. De ekstra værktøjer gør også hver forespørgsel til modellen noget større.
