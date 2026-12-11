---
title: Configuración del chat de IA
description: Cómo configurar el asistente de chat de IA de Gramps Web con un modelo de lenguaje grande alojado o local (OpenAI, Mistral, Ollama y otros).
---

:::note
El chat de IA requiere la versión 2.5.0 o posterior de Gramps Web API. La versión 3.6.0 introdujo capacidades de llamada a herramientas para interacciones más inteligentes.
:::

Gramps Web API permite hacer preguntas sobre la base de datos genealógica mediante modelos de lenguaje grande (LLM) con llamadas a herramientas.

## Cómo funciona

El asistente de IA utiliza herramientas especializadas para consultar directamente tus datos genealógicos. Estas herramientas permiten al asistente buscar en la base de datos mediante la búsqueda de texto completo, filtrar personas/eventos/familias/lugares según criterios específicos, calcular relaciones entre individuos y recuperar registros completos, incluidas las notas. A continuación, el asistente responde basándose en los registros que ha consultado y proporciona enlaces a ellos en su respuesta. Responde a las preguntas sobre el árbol únicamente a partir del árbol, no de conocimientos generales: si algo no está registrado en el árbol, el asistente lo indica. Las preguntas sobre Gramps Web se responden a partir de [la documentación](#questions-about-gramps-web). Los enlaces a objetos que no existen o que son privados para el usuario se sustituyen por su texto.

El chat de IA no necesita un modelo de embeddings vectoriales. Las versiones de Gramps Web API anteriores a la 3.24 también utilizaban la *búsqueda semántica* (generación aumentada por recuperación, RAG), que comparaba el significado de una pregunta con un índice de vectores numéricos calculados para todos los objetos de la base de datos. La búsqueda semántica se eliminó en Gramps Web API 3.25; las configuraciones `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` y `VECTOR_EMBEDDING_API_KEY` se ignoran y pueden eliminarse de tu configuración.

Para activar el endpoint de chat en Gramps Web API, son necesarios dos pasos:

1. Instalar las dependencias necesarias,
2. Configurar un proveedor de LLM.

A continuación se describen ambos pasos. Por último, un propietario o administrador debe [configurar qué usuarios pueden acceder a la función de chat](../users/#configuring-who-can-use-ai-chat) en la configuración Administrar usuarios.

## Instalación de las dependencias necesarias

Las imágenes Docker estándar de Gramps Web ya incluyen preinstaladas todas las dependencias necesarias para el chat de IA.

Al instalar Gramps Web API mediante `pip` (esto no es necesario al utilizar las imágenes Docker), las dependencias necesarias se instalan con

```bash
pip install gramps_webapi[ai]
```


## Configuración de un proveedor de LLM

La comunicación con el LLM utiliza el framework Pydantic AI, que admite API compatibles con OpenAI. Esto permite utilizar un LLM implementado localmente mediante Ollama (consulta [Compatibilidad de Ollama con OpenAI](https://ollama.com/blog/openai-compatibility)) o API alojadas como OpenAI, Anthropic o Hugging Face TGI (Text Generation Inference). El LLM se configura mediante los parámetros de configuración `LLM_MODEL` y `LLM_BASE_URL`.

Además de las API compatibles con OpenAI, se pueden utilizar los prefijos de modelo específicos del proveedor de Pydantic AI para OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock y Ollama. Otros proveedores, como Cohere, Hugging Face y xAI, no están instalados; aun así, los proveedores de inferencia de Hugging Face pueden utilizarse mediante su endpoint compatible con OpenAI (`LLM_BASE_URL` establecido en `https://router.huggingface.co/v1`).

Si tu servidor de modelos no limita la longitud de una respuesta, establece `LLM_MAX_OUTPUT_TOKENS` en el número máximo de tokens que el modelo puede generar por respuesta (consulta [Configuración](../configuration/)).


### Uso de un LLM alojado mediante la API de OpenAI

Al utilizar la API de OpenAI, `LLM_BASE_URL` puede dejarse sin establecer, mientras que `LLM_MODEL` debe establecerse en uno de los modelos de OpenAI, por ejemplo, `gpt-4o-mini`. El LLM utiliza llamadas a herramientas para responder preguntas: consulta directamente la base de datos mediante herramientas especializadas y responde basándose en los registros que encuentra. No requiere conocimientos genealógicos o históricos profundos. Por lo tanto, puedes probar si un modelo pequeño/barato es suficiente.

También tendrás que registrarte para obtener una cuenta, conseguir una clave de API y almacenarla en la variable de entorno `OPENAI_API_KEY`.

:::note
`LLM_MODEL` es un parámetro de configuración; si quieres establecerlo mediante una variable de entorno, utiliza `GRAMPSWEB_LLM_MODEL` (consulta [Configuración](../configuration/)). `OPENAI_API_KEY` no es un parámetro de configuración, sino una variable de entorno utilizada directamente por la biblioteca Pydantic AI, por lo que no debe llevar el prefijo.
:::

### Uso de Mistral AI

Para utilizar los modelos alojados de Mistral AI, añade el prefijo `mistral:` al nombre del modelo al establecer `LLM_MODEL`.

Tendrás que registrarte para obtener una cuenta de Mistral AI, conseguir una clave de API y almacenarla en la variable de entorno `MISTRAL_API_KEY`. No es necesario establecer `LLM_BASE_URL`, ya que Pydantic AI utilizará automáticamente el endpoint correcto de la API de Mistral.

Ejemplo de configuración al utilizar docker compose con variables de entorno:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Uso de un LLM local mediante Ollama

[Ollama](https://ollama.com/) es una forma cómoda de ejecutar LLM localmente. Consulta la documentación de Ollama para obtener más información. Ten en cuenta que los LLM requieren recursos computacionales considerables y que todos los modelos, salvo los más pequeños, probablemente serán demasiado lentos sin compatibilidad con GPU. Puesto que el asistente depende de las llamadas a herramientas, elige un modelo compatible con herramientas, como [`qwen2.5`](https://ollama.com/library/qwen2.5). Empieza con una variante pequeña como `qwen2.5:7b` y prueba con una más grande si las respuestas no son suficientemente buenas. ¡Comparte tu experiencia con la comunidad!

Al implementar Gramps Web con Docker Compose, puedes añadir un servicio de Ollama y dirigir Gramps Web hacia él:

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

Después de iniciar los servicios, descarga el modelo en Ollama:

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

Hay algunos aspectos que debes tener en cuenta:

- Establece `LLM_MODEL` en el nombre del modelo de Ollama, incluida su etiqueta (la parte posterior a los dos puntos, por ejemplo, `7b`), con el prefijo `ollama:`. El prefijo hace que Pydantic AI utilice la configuración específica de Ollama para el modelo, que es la configuración recomendada.
- `LLM_BASE_URL` debe terminar en `/v1/`, por ejemplo, `http://ollama:11434/v1/`.
- Con el prefijo `ollama:`, no se necesitan ni `OPENAI_API_KEY` ni la variable de entorno `OLLAMA_BASE_URL`. Si `LLM_BASE_URL` no está establecida, Gramps Web utiliza como alternativa `OLLAMA_BASE_URL`.
- Como alternativa, puedes omitir el prefijo (por ejemplo, `LLM_MODEL: qwen2.5:7b`) y utilizar Ollama mediante su API genérica compatible con OpenAI. En este caso, también tendrás que establecer la variable de entorno `OPENAI_API_KEY` en `ollama` (cualquier valor no vacío funciona).

Para solucionar problemas con Ollama, puedes activar el registro de depuración estableciendo la variable de entorno `OLLAMA_DEBUG=1` en el entorno del servicio de Ollama.

:::note
Si utilizas Ollama para el chat de IA de Gramps Web, apoya a la comunidad completando esta documentación con cualquier detalle que falte.
:::

### Uso de otros proveedores

¡No dudes en enviar documentación para otros proveedores y compartir tu experiencia con la comunidad!

## Límites por pregunta

Para responder a una pregunta, el asistente suele enviar varias solicitudes al modelo, una después de cada consulta. `LLM_MAX_REQUESTS` (15 de forma predeterminada) limita el número de estas solicitudes por pregunta, y `LLM_MAX_TOKENS` (200.000 de forma predeterminada) limita el número total de tokens que utilizan.
Cuando una pregunta alcanza uno de los límites, el asistente deja de realizar consultas y responde con lo que ha encontrado hasta ese momento (Gramps Web API 3.27 o posterior; las versiones anteriores respondían con un error).
A continuación, el registro del servidor contiene una advertencia en la que se mencionan ambas configuraciones. Si esto ocurre con frecuencia con preguntas que tus usuarios consideran normales, aumenta los límites: cada solicitud consume tiempo y, con modelos alojados, dinero.

## Preguntas sobre Gramps Web

Desde Gramps Web API 3.27, el asistente también puede responder preguntas sobre Gramps Web, como «¿Cómo fusiono dos personas?», leyendo esta documentación. Solo lee las páginas incluidas en el índice de `LLM_DOCS_URL`, que de forma predeterminada es [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt), y almacena en caché cada página durante 24 horas.
Esto significa que el servidor realiza solicitudes a www.grampsweb.org. Solo se solicitan las direcciones de las páginas de documentación; no se envían datos de tu árbol ni de la pregunta.
Si tu servidor no puede acceder a Internet, o no quieres que lo haga, establece `LLM_DOCS_URL` en una cadena vacía para desactivar esta función.

## Funciones opcionales

### Imágenes en las preguntas

Si tu modelo acepta imágenes, establece `LLM_VISION` en `True` para permitir que los usuarios adjunten imágenes a sus preguntas, por ejemplo, escaneos de registros (Gramps Web API 3.26 o posterior). Las imágenes se reducen como máximo a 1568 píxeles en su lado más largo antes de enviarse al modelo. Comprueba que el modelo realmente admita entradas de imagen: muchos modelos locales pequeños no lo hacen, y el proveedor rechazará las preguntas que incluyan imágenes.

### Permitir que el asistente proponga cambios

Con `LLM_ALLOW_WRITE_PROPOSALS` establecido en `True` (Gramps Web API 3.26 o posterior), el asistente puede [proponer cambios en el árbol](../../user-guide/chat/#letting-the-assistant-change-your-tree), que los usuarios aplican después de revisarlos. El propio asistente nunca escribe en la base de datos. Las propuestas solo se ofrecen a los usuarios que tienen permiso para añadir, editar y eliminar objetos, es decir, editores y roles superiores, y que tienen permiso para utilizar el chat.

Para un modelo, redactar propuestas correctas es más difícil que responder preguntas, así que prueba esta función con tu modelo antes de activarla para tus usuarios. Las herramientas adicionales también hacen que cada solicitud al modelo sea algo más grande.
