---
title: 设置 AI 聊天
description: 如何使用托管或本地大型语言模型（OpenAI、Mistral、Ollama 等）设置 Gramps Web 的 AI 聊天助手。
---

:::note
AI 聊天需要 Gramps Web API 2.5.0 或更高版本。3.6.0 版本引入了工具调用功能，可实现更智能的交互。
:::

Gramps Web API 支持使用带工具调用功能的大型语言模型（LLM）询问有关家谱数据库的问题。

## 工作原理

AI 助手使用专用工具直接查询您的家谱数据。这些工具允许助手使用全文搜索查询数据库，按特定条件筛选人物/事件/家庭/地点，计算个人之间的关系，并检索包括注释在内的完整记录。然后，助手根据查找到的记录回答问题，并在回答中添加指向这些记录的链接。它只根据家谱回答有关家谱的问题，而不是根据一般知识回答：如果家谱中没有记录某项信息，助手会明确说明。有关 Gramps Web 本身的问题则根据[文档](#questions-about-gramps-web)回答。指向不存在对象或对用户不可见对象的链接会替换为其文本。

AI 聊天不需要向量嵌入模型。3.24 之前的 Gramps Web API 版本还使用了*语义搜索*（检索增强生成，RAG），该功能会将问题的含义与数据库中所有对象计算出的数值向量索引进行比较。语义搜索已在 Gramps Web API 3.25 中移除；`VECTOR_EMBEDDING_MODEL`、`VECTOR_EMBEDDING_BASE_URL` 和 `VECTOR_EMBEDDING_API_KEY` 设置会被忽略，您可以将其从配置中删除。

要在 Gramps Web API 中启用聊天端点，需要执行两个步骤：

1. 安装所需的依赖项，
2. 设置 LLM 提供商。

下面将依次介绍这两个步骤。最后，所有者或管理员必须在“管理用户”设置中[配置哪些用户可以访问聊天功能](../users/#configuring-who-can-use-ai-chat)。

## 安装所需的依赖项

Gramps Web 的标准 Docker 镜像已经预装了 AI 聊天所需的所有依赖项。

通过 `pip` 安装 Gramps Web API 时（使用 Docker 镜像则不需要执行此操作），可以使用以下命令安装必要的依赖项：

```bash
pip install gramps_webapi[ai]
```


## 设置 LLM 提供商

与 LLM 的通信使用 Pydantic AI 框架，该框架支持兼容 OpenAI 的 API。这使您可以通过 Ollama 使用本地部署的 LLM（参见 [Ollama OpenAI 兼容性](https://ollama.com/blog/openai-compatibility)），也可以使用 OpenAI、Anthropic 或 Hugging Face TGI（文本生成推理）等托管 API。LLM 通过配置参数 `LLM_MODEL` 和 `LLM_BASE_URL` 进行配置。

除兼容 OpenAI 的 API 外，还可以使用 Pydantic AI 针对 OpenAI、Anthropic、Google、Mistral、Groq、AWS Bedrock 和 Ollama 的提供商专用模型前缀。其他提供商（例如 Cohere、Hugging Face 和 xAI）不会随附安装；不过，仍然可以通过其兼容 OpenAI 的端点使用 Hugging Face 推理提供商（将 `LLM_BASE_URL` 设置为 `https://router.huggingface.co/v1`）。

如果您的模型服务器不限制响应长度，请将 `LLM_MAX_OUTPUT_TOKENS` 设置为模型每次响应最多可生成的令牌数（参见[配置](../configuration/)）。


### 通过 OpenAI API 使用托管 LLM

使用 OpenAI API 时，可以不设置 `LLM_BASE_URL`，但必须将 `LLM_MODEL` 设置为某个 OpenAI 模型，例如 `gpt-4o-mini`。LLM 使用工具调用来回答问题：它通过专用工具直接查询数据库，并根据找到的记录进行回答。它不需要深厚的家谱或历史知识。因此，您可以尝试使用小型/低成本模型，看看是否足够。

您还需要注册账户、获取 API 密钥，并将其存储在 `OPENAI_API_KEY` 环境变量中。

:::note
`LLM_MODEL` 是配置参数；如果您希望通过环境变量设置它，请使用 `GRAMPSWEB_LLM_MODEL`（参见[配置](../configuration/)）。`OPENAI_API_KEY` 不是配置参数，而是由 Pydantic AI 库直接使用的环境变量，因此不应为其添加前缀。
:::

### 使用 Mistral AI

要使用 Mistral AI 的托管模型，请在设置 `LLM_MODEL` 时为模型名称添加 `mistral:` 前缀。

您需要注册 Mistral AI 账户、获取 API 密钥，并将其存储在 `MISTRAL_API_KEY` 环境变量中。无需设置 `LLM_BASE_URL`，因为 Pydantic AI 会自动使用正确的 Mistral API 端点。

使用带环境变量的 Docker Compose 时的示例配置：
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### 通过 Ollama 使用本地 LLM

[Ollama](https://ollama.com/) 是在本地运行 LLM 的便捷工具。有关详细信息，请参阅 Ollama 文档。请注意，LLM 需要大量计算资源，除非有 GPU 支持，否则除最小型模型外，其他模型可能都会运行得过慢。由于助手依赖工具调用，请选择支持工具的模型，例如 [`qwen2.5`](https://ollama.com/library/qwen2.5)。建议从 `qwen2.5:7b` 这样的较小变体开始，如果回答质量不够，再尝试更大的变体。欢迎您与社区分享使用体验！

使用 Docker Compose 部署 Gramps Web 时，可以添加 Ollama 服务并让 Gramps Web 指向它：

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

启动服务后，将模型拉取到 Ollama 中：

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

请注意以下事项：

- 将 `LLM_MODEL` 设置为 Ollama 模型名称，包括其标签（冒号后的部分，例如 `7b`），并添加 `ollama:` 前缀。此前缀会让 Pydantic AI 针对该模型使用 Ollama 专用设置，这是推荐的配置方式。
- `LLM_BASE_URL` 必须以 `/v1/` 结尾，例如 `http://ollama:11434/v1/`。
- 使用 `ollama:` 前缀时，不需要 `OPENAI_API_KEY` 或 `OLLAMA_BASE_URL` 环境变量。如果未设置 `LLM_BASE_URL`，Gramps Web 会回退使用 `OLLAMA_BASE_URL`。
- 或者，您可以省略此前缀（例如 `LLM_MODEL: qwen2.5:7b`），通过通用的兼容 OpenAI API 使用 Ollama。在这种情况下，您还必须将 `OPENAI_API_KEY` 环境变量设置为 `ollama`（任何非空值均可）。

要排查 Ollama 问题，您可以在 Ollama 服务环境中设置环境变量 `OLLAMA_DEBUG=1` 来启用调试日志。

:::note
如果您将 Ollama 用于 Gramps Web AI 聊天，请通过补充本文档中缺失的详细信息来支持社区。
:::

### 使用其他提供商

欢迎您提交其他提供商的文档，并与社区分享使用体验！

## 每个问题的限制

为了回答一个问题，助手通常会向模型发送多次请求，每次查找后发送一次。`LLM_MAX_REQUESTS`（默认值为 15）限制每个问题的请求次数，`LLM_MAX_TOKENS`（默认值为 200,000）限制这些请求合计使用的令牌数。
当问题达到其中一个限制时，助手会停止查找，并根据目前找到的信息进行回答（Gramps Web API 3.27 及更高版本；早期版本会返回错误）。
服务器日志随后会包含一条同时提及这两个设置的警告。如果您用户提出的普通问题经常出现这种情况，请提高限制——每次请求都会耗费时间，并且使用托管模型时还会产生费用。

## 关于 Gramps Web 的问题

从 Gramps Web API 3.27 开始，助手还可以通过阅读文档回答有关 Gramps Web 本身的问题，例如“如何合并两个人？”。它只会读取 `LLM_DOCS_URL` 索引中列出的页面，默认索引为 [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt)，并将每个页面缓存 24 小时。
这意味着服务器会向 www.grampsweb.org 发出请求。只会请求文档页面的地址；不会发送您家谱中的数据，也不会发送问题内容。
如果您的服务器无法访问互联网，或者您不希望其访问互联网，请将 `LLM_DOCS_URL` 设置为空字符串以关闭此功能。

## 可选功能

### 在问题中使用图像

如果您的模型接受图像，请将 `LLM_VISION` 设置为 `True`，以允许用户在问题中附加图像，例如记录扫描件（Gramps Web API 3.26 及更高版本）。图像发送到模型前，会将其缩小，使最长边不超过 1568 像素。请确认模型确实支持图像输入：许多小型本地模型不支持此功能，提供商随后会拒绝包含图像的问题。

### 允许助手提出更改建议

将 `LLM_ALLOW_WRITE_PROPOSALS` 设置为 `True`（Gramps Web API 3.26 及更高版本）后，助手可以[提出对家谱的更改](../../user-guide/chat/#letting-the-assistant-change-your-tree)，用户审核后即可应用这些更改。助手本身永远不会写入数据库。只有获准添加、编辑和删除对象的用户（即编辑者及更高权限的用户），并且获准使用聊天的用户，才会看到这些建议。

对于模型来说，编写正确的更改建议比回答问题更困难，因此在为用户启用此功能前，请使用您的模型进行测试。额外的工具也会使每次发送给模型的请求变得更大。
