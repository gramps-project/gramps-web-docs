---
title: KI-Chat einrichten
description: So richtest du den KI-Chat-Assistenten von Gramps Web mit einem gehosteten oder lokalen Large Language Model (OpenAI, Mistral, Ollama und andere) ein.
---

:::note
Der KI-Chat erfordert die Gramps-Web-API-Version 2.5.0 oder höher. Version 3.6.0 führte Tool-Calling-Funktionen für intelligentere Interaktionen ein.
:::

Die Gramps-Web-API unterstützt das Stellen von Fragen zur genealogischen Datenbank mithilfe von Large Language Models (LLM) mit Tool-Calling.

## Funktionsweise

Der KI-Assistent verwendet spezielle Werkzeuge, um deine genealogischen Daten direkt abzufragen. Diese Werkzeuge ermöglichen es dem Assistenten, die Datenbank mit der Volltextsuche zu durchsuchen, Personen/Ereignisse/Familien/Orte nach bestimmten Kriterien zu filtern, Beziehungen zwischen Personen zu berechnen und vollständige Datensätze einschließlich Notizen abzurufen. Der Assistent antwortet anschließend auf Grundlage der Datensätze, die er nachgeschlagen hat, und verlinkt sie in seiner Antwort. Er antwortet ausschließlich aus dem Stammbaum und nicht aus allgemeinem Wissen: Wenn der Stammbaum etwas nicht enthält, sagt der Assistent dies. Links zu Objekten, die nicht existieren oder für den Benutzer privat sind, werden durch ihren Text ersetzt.

Der KI-Chat benötigt kein Vektor-Embedding-Modell. Versionen der Gramps-Web-API vor 3.24 verwendeten außerdem die *semantische Suche* (Retrieval-Augmented Generation, RAG), bei der die Bedeutung einer Frage mit einem Index numerischer Vektoren verglichen wurde, die für alle Objekte in der Datenbank berechnet wurden. Die semantische Suche wurde in Gramps-Web-API 3.25 entfernt; die Einstellungen `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` und `VECTOR_EMBEDDING_API_KEY` werden ignoriert und können aus deiner Konfiguration entfernt werden.

Um den Chat-Endpunkt in der Gramps-Web-API zu aktivieren, sind zwei Schritte erforderlich:

1. Erforderliche Abhängigkeiten installieren,
2. Einen LLM-Anbieter einrichten.

Die beiden Schritte werden im Folgenden nacheinander beschrieben. Schließlich muss ein Eigentümer oder Administrator in den Einstellungen zur Benutzerverwaltung [konfigurieren, welche Benutzer auf die Chat-Funktion zugreifen können](../users/#configuring-who-can-use-ai-chat).

## Erforderliche Abhängigkeiten installieren

Die standardmäßigen Docker-Images für Gramps Web enthalten bereits alle für den KI-Chat erforderlichen Abhängigkeiten.

Bei der Installation der Gramps-Web-API über `pip` (dies ist bei Verwendung der Docker-Images nicht erforderlich) werden die notwendigen Abhängigkeiten installiert mit

```bash
pip install gramps_webapi[ai]
```


## Einen LLM-Anbieter einrichten

Die Kommunikation mit dem LLM verwendet das Pydantic-AI-Framework, das OpenAI-kompatible APIs unterstützt. Dadurch kann ein lokal bereitgestelltes LLM über Ollama (siehe [Ollama OpenAI compatibility](https://ollama.com/blog/openai-compatibility)) oder gehostete APIs wie OpenAI, Anthropic oder Hugging Face TGI (Text Generation Inference) verwendet werden. Das LLM wird über die Konfigurationsparameter `LLM_MODEL` und `LLM_BASE_URL` konfiguriert.

Neben OpenAI-kompatiblen APIs können die anbieterspezifischen Modellpräfixe von Pydantic AI für OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock und Ollama verwendet werden. Andere Anbieter wie Cohere, Hugging Face und xAI sind nicht installiert; Hugging Face Inference Providers können weiterhin über ihren OpenAI-kompatiblen Endpunkt verwendet werden (`LLM_BASE_URL` auf `https://router.huggingface.co/v1` setzen).

Wenn dein Modellserver die Länge einer Antwort nicht begrenzt, setze `LLM_MAX_OUTPUT_TOKENS` auf die maximale Anzahl von Tokens, die das Modell pro Antwort generieren darf (siehe [Konfiguration](../configuration/)).


### Ein gehostetes LLM über die OpenAI-API verwenden

Bei Verwendung der OpenAI-API kann `LLM_BASE_URL` nicht gesetzt werden, während `LLM_MODEL` auf eines der OpenAI-Modelle gesetzt werden muss, z. B. `gpt-4o-mini`. Das LLM verwendet Tool-Calling, um Fragen zu beantworten: Es fragt die Datenbank direkt mithilfe spezieller Werkzeuge ab und antwortet auf Grundlage der gefundenen Datensätze. Es benötigt keine tiefgreifenden genealogischen oder historischen Kenntnisse. Du kannst daher ausprobieren, ob ein kleines/günstiges Modell ausreicht.

Du musst außerdem ein Konto erstellen, einen API-Schlüssel abrufen und ihn in der Umgebungsvariablen `OPENAI_API_KEY` speichern.

:::note
`LLM_MODEL` ist ein Konfigurationsparameter. Wenn du ihn über eine Umgebungsvariable setzen möchtest, verwende `GRAMPSWEB_LLM_MODEL` (siehe [Konfiguration](../configuration/)). `OPENAI_API_KEY` ist kein Konfigurationsparameter, sondern eine Umgebungsvariable, die direkt von der Pydantic-AI-Bibliothek verwendet wird, und sollte daher nicht mit einem Präfix versehen werden.
:::

### Mistral AI verwenden

Um die gehosteten Modelle von Mistral AI zu verwenden, stelle dem Modellnamen beim Setzen von `LLM_MODEL` das Präfix `mistral:` voran.

Du musst ein Mistral-AI-Konto erstellen, einen API-Schlüssel abrufen und ihn in der Umgebungsvariablen `MISTRAL_API_KEY` speichern. `LLM_BASE_URL` muss nicht gesetzt werden, da Pydantic AI automatisch den richtigen Mistral-API-Endpunkt verwendet.

Beispielkonfiguration bei Verwendung von Docker Compose mit Umgebungsvariablen:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Ein lokales LLM über Ollama verwenden

[Ollama](https://ollama.com/) ist eine praktische Möglichkeit, LLMs lokal auszuführen. Einzelheiten findest du in der Ollama-Dokumentation. Beachte, dass LLMs erhebliche Rechenressourcen benötigen und alle außer den kleinsten Modellen ohne GPU-Unterstützung wahrscheinlich zu langsam sind. Da der Assistent auf Tool-Calling angewiesen ist, solltest du ein Modell auswählen, das Werkzeuge unterstützt, z. B. [`qwen2.5`](https://ollama.com/library/qwen2.5). Beginne mit einer kleinen Variante wie `qwen2.5:7b` und probiere ein größeres Modell aus, wenn die Antworten nicht gut genug sind. Teile deine Erfahrungen gerne mit der Community!

Wenn du Gramps Web mit Docker Compose bereitstellst, kannst du einen Ollama-Dienst hinzufügen und Gramps Web darauf verweisen:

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

Nachdem du die Dienste gestartet hast, rufe das Modell in Ollama ab:

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

Einige wichtige Hinweise:

- Setze `LLM_MODEL` auf den Ollama-Modellnamen einschließlich seines Etiketts (des Teils nach dem Doppelpunkt, z. B. `7b`) und stelle ihm `ollama:` voran. Das Präfix sorgt dafür, dass Pydantic AI die Ollama-spezifischen Einstellungen für das Modell verwendet, was die empfohlene Konfiguration ist.
- `LLM_BASE_URL` muss mit `/v1/` enden, z. B. `http://ollama:11434/v1/`.
- Mit dem Präfix `ollama:` werden weder `OPENAI_API_KEY` noch die Umgebungsvariable `OLLAMA_BASE_URL` benötigt. Wenn `LLM_BASE_URL` nicht gesetzt ist, greift Gramps Web auf `OLLAMA_BASE_URL` zurück.
- Alternativ kannst du das Präfix weglassen (z. B. `LLM_MODEL: qwen2.5:7b`) und Ollama über seine generische OpenAI-kompatible API verwenden. In diesem Fall musst du außerdem die Umgebungsvariable `OPENAI_API_KEY` auf `ollama` setzen (jeder nichtleere Wert funktioniert).

Zur Fehlersuche bei Problemen mit Ollama kannst du die Debug-Protokollierung aktivieren, indem du die Umgebungsvariable `OLLAMA_DEBUG=1` in der Umgebung des Ollama-Dienstes setzt.

:::note
Wenn du Ollama für den KI-Chat von Gramps Web verwendest, unterstütze bitte die Community, indem du diese Dokumentation um fehlende Details ergänzt.
:::

### Andere Anbieter verwenden

Du kannst gerne Dokumentation für andere Anbieter einreichen und deine Erfahrungen mit der Community teilen!

## Optionale Funktionen

### Bilder in Fragen

Wenn dein Modell Bilder akzeptiert, setze `LLM_VISION` auf `True`, damit Benutzer Bilder an ihre Fragen anhängen können, beispielsweise Scans von Aufzeichnungen (Gramps-Web-API 3.26+). Bilder werden auf höchstens 1568 Pixel an der längeren Seite verkleinert, bevor sie an das Modell gesendet werden. Prüfe, ob das Modell die Bildeingabe tatsächlich unterstützt: Viele kleine lokale Modelle tun dies nicht, und der Anbieter lehnt Fragen mit Bildern dann ab.

### Den Assistenten Änderungen vorschlagen lassen

Wenn `LLM_ALLOW_WRITE_PROPOSALS` auf `True` gesetzt ist (Gramps-Web-API 3.26+), kann der Assistent [Änderungen am Stammbaum vorschlagen](../../user-guide/chat/#letting-the-assistant-change-your-tree), die Benutzer nach ihrer Prüfung anwenden. Der Assistent selbst schreibt niemals in die Datenbank. Vorschläge werden nur Benutzern angeboten, die Objekte hinzufügen, bearbeiten und löschen dürfen, also Editoren und Benutzern mit höheren Berechtigungen, und die den Chat verwenden dürfen.

Das Erstellen korrekter Vorschläge ist für ein Modell schwieriger als das Beantworten von Fragen. Teste die Funktion daher mit deinem Modell, bevor du sie für deine Benutzer aktivierst. Die zusätzlichen Werkzeuge machen außerdem jede Anfrage an das Modell etwas größer.
