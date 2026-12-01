---
title: Configurando o chat de IA
description: Como configurar o assistente de chat de IA do Gramps Web com um modelo de linguagem grande hospedado ou local (OpenAI, Mistral, Ollama e outros).
---

:::note
O chat de IA requer o Gramps Web API versão 2.5.0 ou superior. A versão 3.6.0 introduziu recursos de chamada de ferramentas para interações mais inteligentes.
:::

O Gramps Web API oferece suporte a perguntas sobre o banco de dados genealógico usando modelos de linguagem grandes (LLM) com chamada de ferramentas.

## Como funciona

O assistente de IA usa ferramentas especializadas para consultar seus dados genealógicos diretamente. Essas ferramentas permitem que o assistente pesquise no banco de dados com a pesquisa de texto completo, filtre pessoas/eventos/famílias/lugares por critérios específicos, calcule relacionamentos entre indivíduos e recupere registros completos, incluindo notas. Em seguida, o assistente responde com base nos registros que consultou e inclui links para eles em sua resposta. Ele responde apenas a partir da árvore, não com base em conhecimento geral: se a árvore não registrar algo, o assistente informa isso. Links para objetos que não existem ou que são privados para você são substituídos pelo texto correspondente.

O chat de IA não precisa de um modelo de incorporação vetorial. As versões do Gramps Web API anteriores à 3.24 também usavam *pesquisa semântica* (geração aumentada por recuperação, RAG), que comparava o significado de uma pergunta com um índice de vetores numéricos calculados para todos os objetos do banco de dados. A pesquisa semântica foi removida no Gramps Web API 3.25; as configurações `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` e `VECTOR_EMBEDDING_API_KEY` são ignoradas e podem ser removidas da sua configuração.

Para ativar o endpoint de chat no Gramps Web API, são necessárias duas etapas:

1. Instalar as dependências necessárias,
2. Configurar um provedor de LLM.

As duas etapas são descritas abaixo, uma de cada vez. Por fim, um proprietário ou administrador deve [configurar quais usuários podem acessar o recurso de chat](../users/#configuring-who-can-use-ai-chat) nas configurações de Gerenciar usuários.

## Instalar as dependências necessárias

As imagens Docker padrão do Gramps Web já têm todas as dependências necessárias para o chat de IA pré-instaladas.

Ao instalar o Gramps Web API via `pip` (isso não é necessário ao usar as imagens Docker), as dependências necessárias são instaladas com

```bash
pip install gramps_webapi[ai]
```


## Configurar um provedor de LLM

A comunicação com o LLM usa o framework Pydantic AI, que oferece suporte a APIs compatíveis com OpenAI. Isso permite usar um LLM implantado localmente via Ollama (consulte [Compatibilidade do Ollama com a OpenAI](https://ollama.com/blog/openai-compatibility)) ou APIs hospedadas, como OpenAI, Anthropic ou Hugging Face TGI (Text Generation Inference). O LLM é configurado por meio dos parâmetros de configuração `LLM_MODEL` e `LLM_BASE_URL`.

Além das APIs compatíveis com OpenAI, podem ser usados os prefixos de modelo específicos de provedores do Pydantic AI para OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock e Ollama. Outros provedores, como Cohere, Hugging Face e xAI, não são instalados; os provedores de inferência do Hugging Face ainda podem ser usados por meio do endpoint compatível com OpenAI (`LLM_BASE_URL` definido como `https://router.huggingface.co/v1`).

Se o servidor do seu modelo não limitar o tamanho de uma resposta, defina `LLM_MAX_OUTPUT_TOKENS` como o número máximo de tokens que o modelo pode gerar por resposta (consulte [Configuração](../configuration/)).


### Usar um LLM hospedado via API da OpenAI

Ao usar a API da OpenAI, `LLM_BASE_URL` pode permanecer não definido, enquanto `LLM_MODEL` deve ser definido como um dos modelos da OpenAI, por exemplo, `gpt-4o-mini`. O LLM usa chamadas de ferramentas para responder às perguntas: ele consulta o banco de dados diretamente usando ferramentas especializadas e responde com base nos registros encontrados. Ele não requer conhecimento genealógico ou histórico profundo. Portanto, você pode testar se um modelo pequeno/barato é suficiente.

Você também precisará criar uma conta, obter uma chave de API e armazená-la na variável de ambiente `OPENAI_API_KEY`.

:::note
`LLM_MODEL` é um parâmetro de configuração; se você quiser defini-lo por meio de uma variável de ambiente, use `GRAMPSWEB_LLM_MODEL` (consulte [Configuração](../configuration/)). `OPENAI_API_KEY` não é um parâmetro de configuração, mas uma variável de ambiente usada diretamente pela biblioteca Pydantic AI, portanto não deve receber o prefixo.
:::

### Usar o Mistral AI

Para usar os modelos hospedados do Mistral AI, prefixe o nome do modelo com `mistral:` ao definir `LLM_MODEL`.

Você precisará criar uma conta no Mistral AI, obter uma chave de API e armazená-la na variável de ambiente `MISTRAL_API_KEY`. Não é necessário definir `LLM_BASE_URL`, pois o Pydantic AI usará automaticamente o endpoint correto da API do Mistral.

Exemplo de configuração ao usar o docker compose com variáveis de ambiente:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Usar um LLM local via Ollama

[Ollama](https://ollama.com/) é uma maneira conveniente de executar LLMs localmente. Consulte a documentação do Ollama para obter detalhes. Observe que os LLMs exigem recursos computacionais significativos e todos, exceto os modelos menores, provavelmente serão lentos demais sem suporte de GPU. Como o assistente depende de chamadas de ferramentas, escolha um modelo que ofereça suporte a ferramentas, como [`qwen2.5`](https://ollama.com/library/qwen2.5). Comece com uma variante pequena, como `qwen2.5:7b`, e experimente uma maior se as respostas não forem boas o suficiente. Compartilhe suas experiências com a comunidade!

Ao implantar o Gramps Web com o Docker Compose, você pode adicionar um serviço Ollama e apontar o Gramps Web para ele:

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

Depois de iniciar os serviços, baixe o modelo para o Ollama:

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

Veja alguns pontos importantes:

- Defina `LLM_MODEL` como o nome do modelo do Ollama, incluindo sua tag (a parte depois dos dois-pontos, por exemplo, `7b`), com o prefixo `ollama:`. O prefixo faz com que o Pydantic AI use as configurações específicas do Ollama para o modelo, que é a configuração recomendada.
- `LLM_BASE_URL` deve terminar em `/v1/`, por exemplo, `http://ollama:11434/v1/`.
- Com o prefixo `ollama:`, não são necessárias nem `OPENAI_API_KEY` nem a variável de ambiente `OLLAMA_BASE_URL`. Se `LLM_BASE_URL` não estiver definida, o Gramps Web usará `OLLAMA_BASE_URL` como alternativa.
- Como alternativa, você pode omitir o prefixo (por exemplo, `LLM_MODEL: qwen2.5:7b`) e usar o Ollama por meio de sua API genérica compatível com OpenAI. Nesse caso, você também deverá definir a variável de ambiente `OPENAI_API_KEY` como `ollama` (qualquer valor não vazio funciona).

Para solucionar problemas com o Ollama, você pode ativar o registro de depuração definindo a variável de ambiente `OLLAMA_DEBUG=1` no ambiente do serviço Ollama.

:::note
Se você estiver usando o Ollama para o chat de IA do Gramps Web, apoie a comunidade complementando esta documentação com quaisquer detalhes que estejam faltando.
:::

### Usar outros provedores

Sinta-se à vontade para enviar documentação sobre outros provedores e compartilhar sua experiência com a comunidade!

## Recursos opcionais

### Imagens nas perguntas

Se o seu modelo aceitar imagens, defina `LLM_VISION` como `True` para permitir que você anexe imagens às suas perguntas, por exemplo, digitalizações de registros (Gramps Web API 3.26+). As imagens são reduzidas para no máximo 1568 pixels no lado maior antes de serem enviadas ao modelo. Verifique se o modelo realmente oferece suporte à entrada de imagens: muitos modelos locais pequenos não oferecem, e o provedor rejeitará perguntas com imagens.

### Permitir que o assistente proponha alterações

Com `LLM_ALLOW_WRITE_PROPOSALS` definido como `True` (Gramps Web API 3.26+), o assistente pode [propor alterações à árvore](../../user-guide/chat/#letting-the-assistant-change-your-tree), que você pode aplicar depois de analisá-las. O próprio assistente nunca grava no banco de dados. As propostas são oferecidas apenas a usuários autorizados a adicionar, editar e excluir objetos, ou seja, editores e níveis superiores, e que têm permissão para usar o chat.

Escrever propostas corretas é mais difícil para um modelo do que responder a perguntas; portanto, teste-o com o seu modelo antes de ativar esse recurso para seus usuários. As ferramentas adicionais também tornam cada solicitação ao modelo um pouco maior.
