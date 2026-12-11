---
title: KI-Chat einrichten
description: So richtest du den KI-Chat-Assistenten von Gramps Web mit einem gehosteten oder lokalen Large Language Model (OpenAI, Mistral, Ollama und andere) ein.
---

:::note
Der KI-Chat erfordert Gramps Web API Version 2.5.0 oder höher. Version 3.6.0 führte Tool-Aufruffunktionen für intelligentere Interaktionen ein.
:::

Die Gramps Web API unterstützt Fragen zur genealogischen Datenbank mithilfe von Large Language Models (LLM) mit Tool-Aufrufen.

## Funktionsweise

Der KI-Assistent verwendet spezialisierte Tools, um deine Genealogiedaten direkt abzufragen. Diese Tools ermöglichen es dem Assistenten, die Datenbank mit der Volltextsuche zu durchsuchen, Personen/Ereignisse/Familien/Orte nach bestimmten Kriterien zu filtern, Beziehungen zwischen Personen zu berechnen und vollständige Datensätze einschließlich Notizen abzurufen. Anschließend antwortet der Assistent auf Grundlage der Datensätze, die er abgerufen hat, und verlinkt sie in seiner Antwort. Fragen zum Stammbaum beantwortet er ausschließlich anhand des Stammbaums und nicht auf Grundlage allgemeinen Wissens: Wenn etwas nicht im Stammbaum verzeichnet ist, sagt der Assistent dies. Fragen zu Gramps Web selbst werden anhand [der Dokumentation](#questions-about-gramps-web) beantwortet. Links zu Objekten, die nicht existieren oder für den Benutzer privat sind, werden durch ihren Text ersetzt.

Der KI-Chat benötigt kein Vektoreinbettungsmodell. Versionen der Gramps Web API vor 3.24 verwendeten zusätzlich die *semantische Suche* (Retrieval-Augmented Generation, RAG), die die Bedeutung einer Frage mit einem Index numerischer Vektoren verglich, die für alle Objekte in der Datenbank berechnet wurden. Die semantische Suche wurde in Gramps Web API 3.25 entfernt; die Einstellungen `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` und `VECTOR_EMBEDDING_API_KEY` werden ignoriert und können aus deiner Konfiguration entfernt werden.

Um den Chat-Endpunkt in der Gramps Web API zu aktivieren, sind zwei Schritte erforderlich:

1. Erforderliche Abhängigkeiten installieren,
2. Einen LLM-Anbieter einrichten.

Die beiden Schritte werden im Folgenden nacheinander beschrieben. Schließlich muss ein Eigentümer oder Administrator in den Einstellungen zur Benutzerverwaltung [konfigurieren, welche Benutzer auf die Chat-Funktion zugreifen können](../users/#configuring-who-can-use-ai-chat).

## Erforderliche Abhängigkeiten installieren

Die standardmäßigen Docker-Images für Gramps Web enthalten bereits alle für den KI-Chat erforderlichen Abhängigkeiten.

Bei der Installation der Gramps Web API über `pip` (dies ist bei Verwendung der Docker-Images nicht erforderlich) werden die notwendigen Abhängigkeiten mit folgendem Befehl installiert:

```bash
pip install gramps_webapi[ai]
```


## Einen LLM-Anbieter einrichten

Die Kommunikation mit dem LLM verwendet das Pydantic-AI-Framework, das OpenAI-kompatible APIs unterstützt. Dadurch kann ein lokal bereitgestelltes LLM über Ollama (siehe [Ollama OpenAI compatibility](https://ollama.com/blog/openai-compatibility)) oder gehostete APIs wie OpenAI, Anthropic oder Hugging Face TGI (Text Generation Inference) verwendet werden. Das LLM wird über die Konfigurationsparameter `LLM_MODEL` und `LLM_BASE_URL` konfiguriert.

Neben OpenAI-kompatiblen APIs können die anbieterspezifischen Modellpräfixe von Pydantic AI für OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock und Ollama verwendet werden. Andere Anbieter wie Cohere, Hugging Face und xAI werden nicht installiert; Hugging Face Inference Providers können weiterhin über ihren OpenAI-kompatiblen Endpunkt verwendet werden (`LLM_BASE_URL` auf `https://router.huggingface.co/v1` setzen).

Wenn dein Modellserver die Länge einer Antwort nicht begrenzt, setze `LLM_MAX_OUTPUT_TOKENS` auf die maximale Anzahl von Token, die das Modell pro Antwort erzeugen darf (siehe [Konfiguration](../configuration/)).


### Ein gehostetes LLM über die OpenAI-API verwenden

Bei Verwendung der OpenAI-API kann `LLM_BASE_URL` nicht gesetzt werden, während `LLM_MODEL` auf eines der OpenAI-Modelle gesetzt werden muss, z. B. `gpt-4o-mini`. Das LLM verwendet Tool-Aufrufe, um Fragen zu beantworten: Es fragt die Datenbank direkt mithilfe spezialisierter Tools ab und antwortet auf Grundlage der gefundenen Datensätze. Es benötigt kein tiefgehendes genealogisches oder historisches Wissen. Daher kannst du ausprobieren, ob ein kleines/günstiges Modell ausreicht.

Du musst außerdem ein Konto erstellen, einen API-Schlüssel erhalten und ihn in der Umgebungsvariable `OPENAI_API_KEY` speichern.

:::note
`LLM_MODEL` ist ein Konfigurationsparameter. Wenn du ihn über eine Umgebungsvariable setzen möchtest, verwende `GRAMPSWEB_LLM_MODEL` (siehe [Konfiguration](../configuration/)). `OPENAI_API_KEY` ist kein Konfigurationsparameter, sondern eine Umgebungsvariable, die direkt von der Pydantic-AI-Bibliothek verwendet wird, und sollte daher nicht mit einem Präfix versehen werden.
:::

### Mistral AI verwenden

Um die gehosteten Modelle von Mistral AI zu verwenden, stelle dem Modellnamen beim Setzen von `LLM_MODEL` das Präfix `mistral:` voran.

Du musst ein Mistral-AI-Konto erstellen, einen API-Schlüssel erhalten und ihn in der Umgebungsvariable `MISTRAL_API_KEY` speichern. `LLM_BASE_URL` muss nicht gesetzt werden, da Pydantic AI automatisch den korrekten Mistral-API-Endpunkt verwendet.

Beispielkonfiguration bei Verwendung von Docker Compose mit Umgebungsvariablen:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Ein lokales LLM über Ollama verwenden

[Ollama](https://ollama.com/) ist eine praktische Möglichkeit, LLMs lokal auszuführen. Einzelheiten findest du in der Ollama-Dokumentation. Beachte, dass LLMs erhebliche Rechenressourcen benötigen und alle außer den kleinsten Modellen ohne GPU-Unterstützung wahrscheinlich zu langsam sind. Da der Assistent auf Tool-Aufrufen beruht, solltest du ein Modell auswählen, das Tools unterstützt, beispielsweise [`qwen2.5`](https://ollama.com/library/qwen2.5). Beginne mit einer kleinen Variante wie `qwen2.5:7b` und probiere ein größeres Modell aus, wenn die Antworten nicht gut genug sind. Teile deine Erfahrungen gerne mit der Community!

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

Nachdem du die Dienste gestartet hast, lade das Modell in Ollama:

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

Einige wichtige Hinweise:

- Setze `LLM_MODEL` auf den Ollama-Modellnamen einschließlich seines Etiketts (der Teil nach dem Doppelpunkt, z. B. `7b`) und stelle ihm `ollama:` voran. Durch das Präfix verwendet Pydantic AI die Ollama-spezifischen Einstellungen für das Modell, was die empfohlene Konfiguration ist.
- `LLM_BASE_URL` muss mit `/v1/` enden, z. B. `http://ollama:11434/v1/`.
- Mit dem Präfix `ollama:` werden weder `OPENAI_API_KEY` noch die Umgebungsvariable `OLLAMA_BASE_URL` benötigt. Wenn `LLM_BASE_URL` nicht gesetzt ist, verwendet Gramps Web ersatzweise `OLLAMA_BASE_URL`.
- Alternativ kannst du das Präfix weglassen (z. B. `LLM_MODEL: qwen2.5:7b`) und Ollama über seine generische OpenAI-kompatible API verwenden. In diesem Fall musst du außerdem die Umgebungsvariable `OPENAI_API_KEY` auf `ollama` setzen (jeder nichtleere Wert funktioniert).

Um Probleme mit Ollama zu untersuchen, kannst du die Debug-Protokollierung aktivieren, indem du die Umgebungsvariable `OLLAMA_DEBUG=1` in der Umgebung des Ollama-Dienstes setzt.

:::note
Wenn du Ollama für den Gramps-Web-KI-Chat verwendest, unterstütze bitte die Community, indem du diese Dokumentation um fehlende Details ergänzt.
:::

### Andere Anbieter verwenden

Du kannst gerne Dokumentation für andere Anbieter einreichen und deine Erfahrungen mit der Community teilen!

## Grenzen pro Frage

Um eine Frage zu beantworten, sendet der Assistent normalerweise mehrere Anfragen an das Modell, jeweils eine nach jeder Abfrage. `LLM_MAX_REQUESTS` (Standardwert 15) begrenzt die Anzahl dieser Anfragen pro Frage, und `LLM_MAX_TOKENS` (Standardwert 200.000) die Gesamtzahl der dabei verwendeten Token.
Wenn eine Frage eines der Limits erreicht, beendet der Assistent die weiteren Abfragen und antwortet auf Grundlage dessen, was er bis dahin gefunden hat (Gramps Web API 3.27+; frühere Versionen antworteten mit einem Fehler).
Das Serverprotokoll enthält dann eine Warnung, in der beide Einstellungen erwähnt werden. Wenn dies bei Fragen, die deine Benutzer als gewöhnlich ansehen, häufig vorkommt, erhöhe die Limits – jede Anfrage kostet Zeit und bei gehosteten Modellen auch Geld.

## Fragen zu Gramps Web

Seit Gramps Web API 3.27 kann der Assistent auch Fragen zu Gramps Web selbst beantworten, z. B. „Wie führe ich zwei Personen zusammen?“, indem er diese Dokumentation liest. Er liest nur die im Index unter `LLM_DOCS_URL` aufgeführten Seiten, standardmäßig [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt), und speichert jede Seite 24 Stunden im Cache.
Das bedeutet, dass der Server Anfragen an www.grampsweb.org stellt. Es werden nur die Adressen der Dokumentationsseiten angefordert; es werden keine Daten aus deinem Stammbaum oder aus der Frage gesendet.
Wenn dein Server das Internet nicht erreichen kann oder du dies nicht möchtest, setze `LLM_DOCS_URL` auf eine leere Zeichenfolge, um diese Funktion zu deaktivieren.

## Optionale Funktionen

### Bilder in Fragen

Wenn dein Modell Bilder akzeptiert, setze `LLM_VISION` auf `True`, damit Benutzer Bilder an ihre Fragen anhängen können, beispielsweise Scans von Datensätzen (Gramps Web API 3.26+). Bilder werden auf höchstens 1568 Pixel an der längeren Seite verkleinert, bevor sie an das Modell gesendet werden. Überprüfe, ob das Modell die Bildeingabe tatsächlich unterstützt: Viele kleine lokale Modelle tun dies nicht, woraufhin der Anbieter Fragen mit Bildern ablehnt.

### Den Assistenten Änderungen vorschlagen lassen

Wenn `LLM_ALLOW_WRITE_PROPOSALS` auf `True` gesetzt ist (Gramps Web API 3.26+), kann der Assistent [Änderungen am Stammbaum vorschlagen](../../user-guide/chat/#letting-the-assistant-change-your-tree), die Benutzer nach ihrer Prüfung anwenden. Der Assistent selbst schreibt niemals in die Datenbank. Vorschläge werden nur Benutzern angeboten, die Objekte hinzufügen, bearbeiten und löschen dürfen, also Editoren und Benutzern mit höheren Berechtigungen, und die den Chat verwenden dürfen.

Das Erstellen korrekter Vorschläge ist für ein Modell schwieriger als das Beantworten von Fragen. Teste es daher mit deinem Modell, bevor du die Funktion für deine Benutzer aktivierst. Die zusätzlichen Tools machen außerdem jede Anfrage an das Modell etwas umfangreicher.
