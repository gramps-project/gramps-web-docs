---
title: 设置 AI 聊天
description: 如何使用托管或本地大型语言模型（OpenAI、Mistral、Ollama 等）设置 Gramps Web 的 AI 聊天助手。
---

:::note
AI 聊天要求 Gramps Web API 版本为 2.5.0 或更高版本。3.6.0 版本引入了工具调用功能，可实现更智能的交互。
:::

Gramps Web API 支持使用带工具调用功能的大型语言模型（LLM）询问家谱数据库相关问题。

## 工作原理

AI 助手使用专用工具直接查询您的家谱数据。这些工具允许助手使用全文搜索来搜索数据库，按特定条件筛选人物/事件/家庭/地点，计算个人之间的关系，并获取完整记录（包括备注）。然后，助手根据查找到的记录作答，并在回答中提供指向这些记录的链接。它只根据家谱树中的内容回答，而不是依据一般知识：如果家谱树中没有记录某项内容，助手会明确说明。指向不存在对象或对您而言为私有对象的链接会替换为其文本。

AI 聊天不需要向量嵌入模型。3.24 之前的 Gramps Web API 版本还使用了*语义搜索*（检索增强生成，RAG），将问题的含义与数据库中所有对象计算出的数值向量索引进行比较。Gramps Web API 3.25 中移除了语义搜索；`VECTOR_EMBEDDING_MODEL`、`VECTOR_EMBEDDING_BASE_URL` 和 `VECTOR_EMBEDDING_API_KEY` 设置会被忽略，您可以将其从配置中删除。

要在 Gramps Web API 中启用聊天端点，需要完成以下两个步骤：

1. 安装所需依赖项，
2. 设置 LLM 提供商。

下面将依次介绍这两个步骤。最后，所有者或管理员必须在“管理用户”设置中[配置哪些用户可以访问聊天功能](../users/#configuring-who-can-use-ai-chat)。

## 安装所需依赖项

Gramps Web 的标准 Docker 镜像已经预安装了 AI 聊天所需的所有依赖项。

通过 `pip` 安装 Gramps Web API 时（使用 Docker 镜像则无需执行此操作），可使用以下命令安装必要的依赖项：

```bash
pip install gramps_webapi[ai]
```


## 设置 LLM 提供商

与 LLM 的通信使用 Pydantic AI 框架，该框架支持兼容 OpenAI 的 API。因此，您可以通过 Ollama 使用本地部署的 LLM（请参阅 [Ollama OpenAI compatibility](https://ollama.com/blog/openai-compatibility)），也可以使用 OpenAI、Anthropic 或 Hugging Face TGI（文本生成推理）等托管 API。LLM 通过配置参数 `LLM_MODEL` 和 `LLM_BASE_URL` 进行配置。

除了兼容 OpenAI 的 API 之外，还可以使用 Pydantic AI 针对 OpenAI、Anthropic、Google、Mistral、Groq、AWS Bedrock 和 Ollama 的提供商专用模型前缀。其他提供商（例如 Cohere、Hugging Face 和 xAI）未安装；不过，仍然可以通过其兼容 OpenAI 的端点使用 Hugging Face Inference Providers（将 `LLM_BASE_URL` 设置为 `https://router.huggingface.co/v1`）。

如果您的模型服务器不限制响应长度，请将 `LLM_MAX_OUTPUT_TOKENS` 设置为模型每次响应最多可生成的令牌数（请参阅[配置](../configuration/)）。


### 通过 OpenAI API 使用托管 LLM

使用 OpenAI API 时，可以不设置 `LLM_BASE_URL`，但必须将 `LLM_MODEL` 设置为某个 OpenAI 模型，例如 `gpt-4o-mini`。LLM 使用工具调用来回答问题：它通过专用工具直接查询数据库，并根据找到的记录作答。它不需要深厚的家谱学或历史知识。因此，您可以尝试使用较小或较便宜的模型，看看是否足够。

您还需要注册账户、获取 API 密钥，并将其存储在 `OPENAI_API_KEY` 环境变量中。

:::note
`LLM_MODEL` 是配置参数；如果您希望通过环境变量设置它，请使用 `GRAMPSWEB_LLM_MODEL`（请参阅[配置](../configuration/)）。`OPENAI_API_KEY` 不是配置参数，而是 Pydantic AI 库直接使用的环境变量，因此不应为其添加前缀。
:::

### 使用 Mistral AI

要使用 Mistral AI 的托管模型，请在设置 `LLM_MODEL` 时为模型名称添加 `mistral:` 前缀。

您需要注册 Mistral AI 账户、获取 API 密钥，并将其存储在 `MISTRAL_API_KEY` 环境变量中。无需设置 `LLM_BASE_URL`，因为 Pydantic AI 会自动使用正确的 Mistral API 端点。

使用 Docker Compose 和环境变量时的配置示例：
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### 通过 Ollama 使用本地 LLM

[Ollama](https://ollama.com/) 是在本地运行 LLM 的便捷工具。有关详细信息，请参阅 Ollama 文档。请注意，LLM 需要大量计算资源，除了最小型的模型之外，其他模型在没有 GPU 支持的情况下可能都会运行得过慢。由于助手依赖工具调用，请选择支持工具的模型，例如 [`qwen2.5`](https://ollama.com/library/qwen2.5)。请从 `qwen2.5:7b` 这样的小型变体开始，如果回答质量不够好，再尝试更大的变体。也欢迎您与社区分享使用经验！

使用 Docker Compose 部署 Gramps Web 时，您可以添加 Ollama 服务，并让 Gramps Web 指向该服务：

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

请注意以下几点：

- 将 `LLM_MODEL` 设置为 Ollama 模型名称（包括其标签，即冒号后的部分，例如 `7b`），并添加 `ollama:` 前缀。该前缀会让 Pydantic AI 使用针对 Ollama 模型的专用设置，这是推荐的配置方式。
- `LLM_BASE_URL` 必须以 `/v1/` 结尾，例如 `http://ollama:11434/v1/`。
- 使用 `ollama:` 前缀时，不需要 `OPENAI_API_KEY` 或 `OLLAMA_BASE_URL` 环境变量。如果未设置 `LLM_BASE_URL`，Gramps Web 会回退到使用 `OLLAMA_BASE_URL`。
- 或者，您可以省略前缀（例如 `LLM_MODEL: qwen2.5:7b`），通过其通用的兼容 OpenAI API 使用 Ollama。在这种情况下，您还必须将 `OPENAI_API_KEY` 环境变量设置为 `ollama`（任意非空值均可）。

要排查 Ollama 问题，您可以在 Ollama 服务环境中设置环境变量 `OLLAMA_DEBUG=1` 来启用调试日志。

:::note
如果您使用 Ollama 为 Gramps Web 提供 AI 聊天功能，请通过补充本文档中缺失的详细信息来支持社区。
:::

### 使用其他提供商

欢迎您提交其他提供商的文档，并与社区分享使用经验！

## 可选功能

### 在问题中添加图像

如果您的模型接受图像，请将 `LLM_VISION` 设置为 `True`，以允许用户在问题中附加图像，例如记录扫描件（Gramps Web API 3.26+）。图像发送到模型之前，其长边会缩小到最多 1568 像素。请确认模型确实支持图像输入：许多小型本地模型不支持图像输入，提供商随后会拒绝包含图像的问题。

### 让助手提出更改建议

将 `LLM_ALLOW_WRITE_PROPOSALS` 设置为 `True`（Gramps Web API 3.26+）后，助手可以[提出对家谱树的更改](../../user-guide/chat/#letting-the-assistant-change-your-tree)，用户审核后即可应用这些更改。助手本身从不写入数据库。只有获准添加、编辑和删除对象的用户（即编辑者及更高权限的用户），并且获准使用聊天功能的用户，才会获得更改建议。

对模型而言，编写正确的更改建议比回答问题更困难，因此在为用户启用此功能之前，请使用您的模型进行测试。额外的工具还会使每次向模型发送的请求略微增大。
