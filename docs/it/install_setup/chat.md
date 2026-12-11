---
title: Configurazione della chat IA
description: Come configurare l'assistente di chat IA di Gramps Web con un modello linguistico di grandi dimensioni ospitato o locale (OpenAI, Mistral, Ollama e altri).
---

:::note
La chat IA richiede Gramps Web API versione 2.5.0 o superiore. La versione 3.6.0 ha introdotto le funzionalità di chiamata degli strumenti per interazioni più intelligenti.
:::

Gramps Web API supporta le domande sul database genealogico utilizzando modelli linguistici di grandi dimensioni (LLM) con chiamata degli strumenti.

## Come funziona

L'assistente IA utilizza strumenti specializzati per interrogare direttamente i tuoi dati genealogici. Questi strumenti consentono all'assistente di cercare nel database con la ricerca full-text, filtrare persone/eventi/famiglie/luoghi in base a criteri specifici, calcolare le relazioni tra individui e recuperare record completi, comprese le note. L'assistente risponde quindi in base ai record che ha consultato e inserisce i relativi collegamenti nella risposta. Risponde alle domande sull'albero esclusivamente in base ai dati dell'albero, non in base a conoscenze generali: se qualcosa non è registrato nell'albero, l'assistente lo segnala. Le domande su Gramps Web vengono trattate consultando [la documentazione](#questions-about-gramps-web). I collegamenti a oggetti inesistenti o privati per l'utente vengono sostituiti con il relativo testo.

La chat IA non necessita di un modello di embedding vettoriale. Le versioni di Gramps Web API precedenti alla 3.24 utilizzavano anche la *ricerca semantica* (generazione aumentata dal recupero, RAG), che confrontava il significato di una domanda con un indice di vettori numerici calcolati per tutti gli oggetti del database. La ricerca semantica è stata rimossa in Gramps Web API 3.25; le impostazioni `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` e `VECTOR_EMBEDDING_API_KEY` vengono ignorate e possono essere rimosse dalla configurazione.

Per abilitare l'endpoint della chat in Gramps Web API, sono necessari due passaggi:

1. Installare le dipendenze necessarie,
2. Configurare un provider LLM.

I due passaggi sono descritti di seguito, nell'ordine. Infine, un proprietario o un amministratore deve [configurare quali utenti possono accedere alla funzionalità di chat](../users/#configuring-who-can-use-ai-chat) nelle impostazioni Gestisci utenti.

## Installazione delle dipendenze necessarie

Le immagini Docker standard per Gramps Web includono già preinstallate tutte le dipendenze necessarie per la chat IA.

Quando installi Gramps Web API tramite `pip` (non è necessario se utilizzi le immagini Docker), le dipendenze necessarie vengono installate con

```bash
pip install gramps_webapi[ai]
```


## Configurazione di un provider LLM

La comunicazione con l'LLM utilizza il framework Pydantic AI, che supporta API compatibili con OpenAI. Ciò consente di utilizzare un LLM distribuito localmente tramite Ollama (consulta [Compatibilità OpenAI di Ollama](https://ollama.com/blog/openai-compatibility)) o API ospitate come OpenAI, Anthropic o Hugging Face TGI (Text Generation Inference). L'LLM viene configurato tramite i parametri di configurazione `LLM_MODEL` e `LLM_BASE_URL`.

Oltre alle API compatibili con OpenAI, è possibile utilizzare i prefissi specifici dei provider di Pydantic AI per OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock e Ollama. Altri provider, come Cohere, Hugging Face e xAI, non sono installati; gli Inference Provider di Hugging Face possono comunque essere utilizzati tramite il relativo endpoint compatibile con OpenAI (`LLM_BASE_URL` impostato su `https://router.huggingface.co/v1`).

Se il server del modello non limita la lunghezza di una risposta, imposta `LLM_MAX_OUTPUT_TOKENS` sul numero massimo di token che il modello può generare per risposta (consulta [Configurazione](../configuration/)).


### Utilizzo di un LLM ospitato tramite l'API OpenAI

Quando utilizzi l'API OpenAI, `LLM_BASE_URL` può essere lasciato non impostato, mentre `LLM_MODEL` deve essere impostato su uno dei modelli OpenAI, ad esempio `gpt-4o-mini`. L'LLM utilizza la chiamata degli strumenti per rispondere alle domande: interroga direttamente il database utilizzando strumenti specializzati e risponde in base ai record trovati. Non richiede conoscenze genealogiche o storiche approfondite. Pertanto, puoi verificare se è sufficiente un modello piccolo/una soluzione economica.

Dovrai inoltre creare un account, ottenere una chiave API e memorizzarla nella variabile d'ambiente `OPENAI_API_KEY`.

:::note
`LLM_MODEL` è un parametro di configurazione; se vuoi impostarlo tramite una variabile d'ambiente, utilizza `GRAMPSWEB_LLM_MODEL` (consulta [Configurazione](../configuration/)). `OPENAI_API_KEY` non è un parametro di configurazione, ma una variabile d'ambiente utilizzata direttamente dalla libreria Pydantic AI, quindi non deve avere il prefisso.
:::

### Utilizzo di Mistral AI

Per utilizzare i modelli ospitati di Mistral AI, anteponi `mistral:` al nome del modello quando imposti `LLM_MODEL`.

Dovrai creare un account Mistral AI, ottenere una chiave API e memorizzarla nella variabile d'ambiente `MISTRAL_API_KEY`. Non è necessario impostare `LLM_BASE_URL`, poiché Pydantic AI utilizzerà automaticamente l'endpoint API Mistral corretto.

Esempio di configurazione quando utilizzi Docker Compose con variabili d'ambiente:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Utilizzo di un LLM locale tramite Ollama

[Ollama](https://ollama.com/) è un modo pratico per eseguire LLM localmente. Consulta la documentazione di Ollama per maggiori dettagli. Tieni presente che gli LLM richiedono risorse di calcolo significative e tutti i modelli, tranne quelli più piccoli, saranno probabilmente troppo lenti senza il supporto di una GPU. Poiché l'assistente si basa sulla chiamata degli strumenti, scegli un modello che supporti gli strumenti, come [`qwen2.5`](https://ollama.com/library/qwen2.5). Inizia con una variante piccola come `qwen2.5:7b` e prova una più grande se le risposte non sono abbastanza soddisfacenti. Condividi le tue esperienze con la community!

Quando distribuisci Gramps Web con Docker Compose, puoi aggiungere un servizio Ollama e indirizzarvi Gramps Web:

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

Dopo aver avviato i servizi, scarica il modello in Ollama:

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

Ecco alcuni aspetti da tenere presenti:

- Imposta `LLM_MODEL` sul nome del modello Ollama, incluso il relativo tag (la parte dopo i due punti, ad esempio `7b`), preceduto da `ollama:`. Il prefisso fa sì che Pydantic AI utilizzi le impostazioni specifiche di Ollama per il modello, che è la configurazione consigliata.
- `LLM_BASE_URL` deve terminare con `/v1/`, ad esempio `http://ollama:11434/v1/`.
- Con il prefisso `ollama:`, non sono necessarie né `OPENAI_API_KEY` né la variabile d'ambiente `OLLAMA_BASE_URL`. Se `LLM_BASE_URL` non è impostato, Gramps Web utilizza `OLLAMA_BASE_URL` come alternativa.
- In alternativa, puoi omettere il prefisso (ad esempio `LLM_MODEL: qwen2.5:7b`) e utilizzare Ollama tramite la sua API generica compatibile con OpenAI. In questo caso, devi anche impostare la variabile d'ambiente `OPENAI_API_KEY` su `ollama` (è sufficiente qualsiasi valore non vuoto).

Per risolvere i problemi con Ollama, puoi abilitare la registrazione di debug impostando la variabile d'ambiente `OLLAMA_DEBUG=1` nell'ambiente del servizio Ollama.

:::note
Se utilizzi Ollama per la chat IA di Gramps Web, sostieni la community completando questa documentazione con eventuali dettagli mancanti.
:::

### Utilizzo di altri provider

Sentiti libero di inviare la documentazione relativa ad altri provider e di condividere le tue esperienze con la community!

## Limiti per domanda

Per rispondere a una domanda, l'assistente invia solitamente diverse richieste al modello, una dopo ogni consultazione. `LLM_MAX_REQUESTS` (valore predefinito 15) limita il numero di queste richieste per domanda, mentre `LLM_MAX_TOKENS` (valore predefinito 200.000) limita il numero complessivo di token utilizzati.
Quando una domanda raggiunge uno dei limiti, l'assistente smette di cercare informazioni e risponde in base a ciò che ha trovato fino a quel momento (Gramps Web API 3.27+; le versioni precedenti rispondevano con un errore).
Il log del server contiene quindi un avviso che menziona entrambe le impostazioni. Se ciò accade spesso con domande che i tuoi utenti considerano ordinarie, aumenta i limiti: ogni richiesta richiede tempo e, con i modelli ospitati, denaro.

## Domande su Gramps Web

A partire da Gramps Web API 3.27, l'assistente può anche rispondere a domande su Gramps Web, come "Come faccio a unire due persone?", consultando questa documentazione. Legge solo le pagine elencate nell'indice in `LLM_DOCS_URL`, per impostazione predefinita [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt), e memorizza ogni pagina nella cache per 24 ore.
Ciò significa che il server invia richieste a www.grampsweb.org. Vengono richiesti solo gli indirizzi delle pagine della documentazione; non vengono inviati dati dal tuo albero né dalla domanda.
Se il tuo server non riesce a raggiungere Internet, o non vuoi che lo faccia, imposta `LLM_DOCS_URL` su una stringa vuota per disabilitare questa funzionalità.

## Funzionalità opzionali

### Immagini nelle domande

Se il tuo modello accetta immagini, imposta `LLM_VISION` su `True` per consentire agli utenti di allegare immagini alle loro domande, ad esempio scansioni di documenti (Gramps Web API 3.26+). Le immagini vengono ridotte al massimo a 1568 pixel sul lato più lungo prima di essere inviate al modello. Verifica che il modello supporti effettivamente l'input di immagini: molti modelli locali piccoli non lo supportano e il provider rifiuta quindi le domande contenenti immagini.

### Consentire all'assistente di proporre modifiche

Con `LLM_ALLOW_WRITE_PROPOSALS` impostato su `True` (Gramps Web API 3.26+), l'assistente può [proporre modifiche all'albero](../../user-guide/chat/#letting-the-assistant-change-your-tree), che gli utenti applicano dopo averle esaminate. L'assistente non scrive mai direttamente nel database. Le proposte vengono offerte solo agli utenti autorizzati ad aggiungere, modificare ed eliminare oggetti, ovvero agli editor e agli utenti con privilegi superiori, e autorizzati a utilizzare la chat.

La formulazione di proposte corrette è più difficile per un modello rispetto alla risposta alle domande, quindi testala con il tuo modello prima di abilitarla per i tuoi utenti. Gli strumenti aggiuntivi rendono inoltre ogni richiesta al modello leggermente più grande.
