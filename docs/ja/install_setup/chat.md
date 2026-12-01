---
title: AI チャットの設定
description: ホスト型またはローカルの大規模言語モデル（OpenAI、Mistral、Ollama など）を使用して Gramps Web の AI チャットアシスタントを設定する方法です。
---

:::note
AI チャットには Gramps Web API バージョン 2.5.0 以降が必要です。バージョン 3.6.0 では、よりインテリジェントな対話のためのツール呼び出し機能が導入されました。
:::

Gramps Web API は、大規模言語モデル（LLM）のツール呼び出しを使用して、系譜データベースに関する質問に対応できます。

## 仕組み

AI アシスタントは、専用のツールを使用して系譜データを直接検索します。これらのツールにより、アシスタントは全文検索でデータベースを検索したり、特定の条件で人物・イベント・家族・場所を絞り込んだり、個人間の関係を計算したり、メモを含む完全な記録を取得したりできます。アシスタントは、検索した記録に基づいて回答し、回答内でそれらへのリンクを提示します。回答は一般的な知識ではなく、ツリー内の情報のみに基づきます。ツリーに記録されていない場合、アシスタントはその旨を回答します。存在しないオブジェクト、またはユーザーに対して非公開のオブジェクトへのリンクは、そのテキストに置き換えられます。

AI チャットにはベクトル埋め込みモデルは必要ありません。3.24 より前の Gramps Web API のバージョンでは、*セマンティック検索*（検索拡張生成、RAG）も使用されていました。これは、質問の意味を、データベース内のすべてのオブジェクトについて計算された数値ベクトルのインデックスと比較する機能です。セマンティック検索は Gramps Web API 3.25 で削除されました。`VECTOR_EMBEDDING_MODEL`、`VECTOR_EMBEDDING_BASE_URL`、`VECTOR_EMBEDDING_API_KEY` 設定は無視されるため、設定から削除できます。

Gramps Web API でチャットエンドポイントを有効にするには、次の 2 つの手順が必要です。

1. 必要な依存関係をインストールする
2. LLM プロバイダーを設定する

この 2 つの手順について、以下で順に説明します。最後に、所有者または管理者が、ユーザー設定の [チャット機能にアクセスできるユーザーを設定する](../users/#configuring-who-can-use-ai-chat) 必要があります。

## 必要な依存関係のインストール

Gramps Web の標準 Docker イメージには、AI チャットに必要なすべての依存関係があらかじめインストールされています。

`pip` を使用して Gramps Web API をインストールする場合（Docker イメージを使用する場合は不要）、次のコマンドで必要な依存関係をインストールします。

```bash
pip install gramps_webapi[ai]
```


## LLM プロバイダーの設定

LLM との通信には Pydantic AI フレームワークを使用します。このフレームワークは OpenAI 互換 API をサポートしています。これにより、Ollama を介してローカルにデプロイした LLM（[Ollama の OpenAI 互換性](https://ollama.com/blog/openai-compatibility)を参照）や、OpenAI、Anthropic、Hugging Face TGI（Text Generation Inference）などのホスト型 API を使用できます。LLM は設定パラメーター `LLM_MODEL` と `LLM_BASE_URL` を介して設定します。

OpenAI 互換 API に加えて、Pydantic AI のプロバイダー固有のモデルプレフィックスを、OpenAI、Anthropic、Google、Mistral、Groq、AWS Bedrock、Ollama に使用できます。Cohere、Hugging Face、xAI などのその他のプロバイダーはインストールされません。ただし、Hugging Face Inference Providers は、OpenAI 互換エンドポイント（`LLM_BASE_URL` を `https://router.huggingface.co/v1` に設定）を介して使用できます。

モデルサーバーが応答の長さを制限しない場合は、`LLM_MAX_OUTPUT_TOKENS` に、モデルが 1 回の応答で生成できるトークンの最大数を設定してください（[設定](../configuration/)を参照）。

### OpenAI API を介してホスト型 LLM を使用する

OpenAI API を使用する場合、`LLM_BASE_URL` は未設定のままにできます。一方、`LLM_MODEL` には、`gpt-4o-mini` などの OpenAI モデルを設定する必要があります。LLM はツール呼び出しを使用して質問に回答します。専用のツールを使用してデータベースを直接検索し、見つかった記録に基づいて回答します。深い系譜学または歴史学の知識は必要ありません。そのため、小型または低価格のモデルで十分かどうかを試すことができます。

また、アカウントを登録し、API キーを取得して、`OPENAI_API_KEY` 環境変数に保存する必要があります。

:::note
`LLM_MODEL` は設定パラメーターです。環境変数を介して設定する場合は、`GRAMPSWEB_LLM_MODEL` を使用してください（[設定](../configuration/)を参照）。`OPENAI_API_KEY` は設定パラメーターではなく、Pydantic AI ライブラリが直接使用する環境変数なので、プレフィックスを付けないでください。
:::

### Mistral AI の使用

Mistral AI のホスト型モデルを使用するには、`LLM_MODEL` を設定する際に、モデル名の前に `mistral:` を付けます。

Mistral AI アカウントを登録し、API キーを取得して、`MISTRAL_API_KEY` 環境変数に保存する必要があります。Pydantic AI が正しい Mistral API エンドポイントを自動的に使用するため、`LLM_BASE_URL` を設定する必要はありません。

環境変数を使用して docker compose で設定する場合の例です。
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Ollama を介してローカル LLM を使用する

[Ollama](https://ollama.com/) は、LLM をローカルで実行するための便利なツールです。詳細については、Ollama のドキュメントを参照してください。LLM の実行には大きな計算リソースが必要であり、最小サイズのモデル以外は、GPU のサポートがないとおそらく遅すぎることに注意してください。アシスタントはツール呼び出しに依存するため、[`qwen2.5`](https://ollama.com/library/qwen2.5) など、ツールをサポートするモデルを選択してください。まずは `qwen2.5:7b` のような小さいバリアントから始め、回答が十分でない場合は、より大きなモデルを試してください。ぜひ経験をコミュニティと共有してください。

Docker Compose で Gramps Web をデプロイする場合は、Ollama サービスを追加し、Gramps Web がそのサービスを指すように設定できます。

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

サービスを起動したら、モデルを Ollama に取り込みます。

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

次の点に注意してください。

- `LLM_MODEL` には、`ollama:` を前に付けた Ollama モデル名を、タグ（コロンの後の部分、例：`7b`）を含めて設定します。このプレフィックスにより、Pydantic AI はモデルに Ollama 固有の設定を使用します。これが推奨される設定です。
- `LLM_BASE_URL` は `/v1/` で終わる必要があります。例：`http://ollama:11434/v1/`。
- `ollama:` プレフィックスを使用する場合、`OPENAI_API_KEY` も `OLLAMA_BASE_URL` 環境変数も必要ありません。`LLM_BASE_URL` が設定されていない場合、Gramps Web は `OLLAMA_BASE_URL` にフォールバックします。
- 別の方法として、プレフィックスを省略（例：`LLM_MODEL: qwen2.5:7b`）し、汎用の OpenAI 互換 API を介して Ollama を使用することもできます。この場合は、`OPENAI_API_KEY` 環境変数を `ollama` に設定する必要があります（空でない値であれば何でも使用できます）。

Ollama の問題をトラブルシューティングするには、Ollama サービスの環境で環境変数 `OLLAMA_DEBUG=1` を設定して、デバッグログを有効にできます。

:::note
Gramps Web AI チャットで Ollama を使用している場合は、このドキュメントに不足している詳細を追加して、コミュニティを支援してください。
:::

### その他のプロバイダーの使用

その他のプロバイダーについてのドキュメントをぜひ投稿し、経験をコミュニティと共有してください。

## オプション機能

### 質問内の画像

モデルが画像を受け付ける場合は、`LLM_VISION` を `True` に設定すると、ユーザーが質問に画像（記録のスキャン画像など）を添付できるようになります（Gramps Web API 3.26 以降）。画像はモデルに送信される前に、長辺が最大 1568 ピクセルになるよう縮小されます。モデルが本当に画像入力をサポートしていることを確認してください。多くの小型ローカルモデルは画像入力をサポートしていないため、プロバイダーによって画像付きの質問が拒否される場合があります。

### アシスタントによる変更の提案を許可する

`LLM_ALLOW_WRITE_PROPOSALS` を `True` に設定すると（Gramps Web API 3.26 以降）、アシスタントは[ツリーへの変更を提案](../../user-guide/chat/#letting-the-assistant-change-your-tree)できるようになり、ユーザーは内容を確認した後に適用できます。アシスタント自体がデータベースに書き込むことはありません。提案は、オブジェクトの追加、編集、削除を許可されているユーザー、つまり編集者以上の権限を持ち、かつチャットの使用を許可されているユーザーにのみ提示されます。

モデルにとって、正しい提案を作成することは質問に回答することより難しいため、ユーザーに対して有効にする前に、お使いのモデルでテストしてください。また、追加のツールによって、モデルへの各リクエストが多少大きくなります。
