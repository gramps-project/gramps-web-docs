---
title: Yapay zekâ sohbetini ayarlama
description: Gramps Web yapay zekâ sohbet asistanını barındırılan veya yerel bir büyük dil modeliyle (OpenAI, Mistral, Ollama ve diğerleri) nasıl ayarlayacağınız.
---

:::note
Yapay zekâ sohbeti, Gramps Web API sürüm 2.5.0 veya daha yeni bir sürümü gerektirir. Sürüm 3.6.0, daha akıllı etkileşimler için araç çağırma özelliklerini kullanıma sundu.
:::

Gramps Web API, araç çağırma özelliğine sahip büyük dil modellerini (LLM) kullanarak soybilimsel veritabanı hakkında soru sormanızı destekler.

## Nasıl çalışır?

Yapay zekâ asistanı, soybilim verilerinizi doğrudan sorgulamak için özel araçlar kullanır. Bu araçlar, asistanın tam metin aramasıyla veritabanını aramasına, kişileri/olayları/aileleri/yerleri belirli ölçütlere göre filtrelemesine, kişiler arasındaki akrabalık ilişkilerini hesaplamasına ve notlar da dâhil olmak üzere eksiksiz kayıtları almasına olanak tanır. Asistan daha sonra bulduğu kayıtlara dayanarak yanıt verir ve yanıtında bu kayıtlara bağlantılar ekler. Yalnızca ağaçtan yanıt verir, genel bilgiden yararlanmaz: ağaçta bir şey kayıtlı değilse asistan bunu belirtir. Var olmayan veya kullanıcı için özel olan nesnelere ait bağlantılar, bunların metinleriyle değiştirilir.

Yapay zekâ sohbeti, vektör yerleştirme modeli gerektirmez. Gramps Web API'nin 3.24 öncesindeki sürümleri ayrıca, bir sorunun anlamını veritabanındaki tüm nesneler için hesaplanan sayısal vektörlerden oluşan bir dizinin anlamıyla karşılaştıran *anlamsal arama* (getirmeyle zenginleştirilmiş üretim, RAG) özelliğini kullanıyordu. Anlamsal arama, Gramps Web API 3.25 sürümünde kaldırıldı; `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ve `VECTOR_EMBEDDING_API_KEY` ayarları yok sayılır ve yapılandırmanızdan kaldırılabilir.

Gramps Web API'de sohbet uç noktasını etkinleştirmek için iki adım gereklidir:

1. Gerekli bağımlılıkların yüklenmesi,
2. Bir LLM sağlayıcısının ayarlanması.

Bu iki adım aşağıda sırasıyla açıklanmıştır. Son olarak, bir sahip veya yöneticinin Kullanıcıları Yönet ayarlarında [hangi kullanıcıların sohbet özelliğine erişebileceğini yapılandırması](../users/#configuring-who-can-use-ai-chat) gerekir.

## Gerekli bağımlılıkların yüklenmesi

Gramps Web için standart Docker imajları, yapay zekâ sohbeti için gereken tüm bağımlılıkları önceden yüklenmiş olarak içerir.

Gramps Web API'yi `pip` aracılığıyla yüklerken (Docker imajlarını kullanıyorsanız bu gerekli değildir), gerekli bağımlılıklar şu komutla yüklenir:

```bash
pip install gramps_webapi[ai]
```


## Bir LLM sağlayıcısının ayarlanması

LLM ile iletişim, OpenAI uyumlu API'leri destekleyen Pydantic AI çatısı kullanılarak gerçekleştirilir. Bu, Ollama aracılığıyla yerel olarak dağıtılmış bir LLM'nin ([Ollama OpenAI uyumluluğu](https://ollama.com/blog/openai-compatibility) bölümüne bakın) veya OpenAI, Anthropic ya da Hugging Face TGI (Text Generation Inference) gibi barındırılan API'lerin kullanılmasına olanak tanır. LLM, `LLM_MODEL` ve `LLM_BASE_URL` yapılandırma parametreleri aracılığıyla yapılandırılır.

OpenAI uyumlu API'lerin yanı sıra Pydantic AI'nin OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock ve Ollama için sağlayıcıya özgü model ön eklerini kullanabilirsiniz. Cohere, Hugging Face ve xAI gibi diğer sağlayıcılar yüklenmez; Hugging Face Inference Providers, OpenAI uyumlu uç noktaları (`LLM_BASE_URL` değerinin `https://router.huggingface.co/v1` olarak ayarlanması) aracılığıyla kullanılmaya devam edebilir.

Model sunucunuz bir yanıtın uzunluğunu sınırlamıyorsa, modelin yanıt başına üretebileceği maksimum belirteç sayısı olarak `LLM_MAX_OUTPUT_TOKENS` değerini ayarlayın ([Yapılandırma](../configuration/) bölümüne bakın).


### OpenAI API aracılığıyla barındırılan bir LLM kullanma

OpenAI API'yi kullanırken `LLM_BASE_URL` ayarlanmadan bırakılabilir; `LLM_MODEL` ise `gpt-4o-mini` gibi OpenAI modellerinden birine ayarlanmalıdır. LLM, soruları yanıtlamak için araç çağırma özelliğini kullanır: özel araçlarla doğrudan veritabanını sorgular ve bulduğu kayıtlara dayanarak yanıt verir. Derin soybilimsel veya tarihsel bilgi gerektirmez. Bu nedenle küçük/ucuz bir modelin yeterli olup olmadığını deneyebilirsiniz.

Ayrıca bir hesap oluşturmanız, bir API anahtarı almanız ve bunu `OPENAI_API_KEY` ortam değişkeninde saklamanız gerekir.

:::note
`LLM_MODEL` bir yapılandırma parametresidir; bunu bir ortam değişkeni aracılığıyla ayarlamak istiyorsanız `GRAMPSWEB_LLM_MODEL` kullanın ([Yapılandırma](../configuration/) bölümüne bakın). `OPENAI_API_KEY` bir yapılandırma parametresi değil, Pydantic AI kitaplığı tarafından doğrudan kullanılan bir ortam değişkenidir; bu nedenle önüne bir ön ek eklenmemelidir.
:::

### Mistral AI kullanma

Mistral AI'nin barındırılan modellerini kullanmak için `LLM_MODEL` ayarlanırken model adının önüne `mistral:` ekleyin.

Bir Mistral AI hesabı oluşturmanız, bir API anahtarı almanız ve bunu `MISTRAL_API_KEY` ortam değişkeninde saklamanız gerekir. Pydantic AI doğru Mistral API uç noktasını otomatik olarak kullanacağından `LLM_BASE_URL` ayarlamanız gerekmez.

Ortam değişkenleriyle Docker Compose kullanırken örnek yapılandırma:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Ollama aracılığıyla yerel bir LLM kullanma

[Ollama](https://ollama.com/), LLM'leri yerel olarak çalıştırmak için kullanışlı bir araçtır. Ayrıntılar için lütfen Ollama belgelerine bakın. LLM'lerin önemli miktarda işlem kaynağı gerektirdiğini ve en küçük modeller dışındaki tüm modellerin GPU desteği olmadan muhtemelen çok yavaş çalışacağını unutmayın. Asistan araç çağırmaya dayandığından [`qwen2.5`](https://ollama.com/library/qwen2.5) gibi araçları destekleyen bir model seçin. `qwen2.5:7b` gibi küçük bir varyantla başlayın ve yanıtlar yeterince iyi değilse daha büyük bir model deneyin. Lütfen deneyimlerinizi toplulukla paylaşın!

Gramps Web'i Docker Compose ile dağıtırken bir Ollama hizmeti ekleyebilir ve Gramps Web'i bu hizmete yönlendirebilirsiniz:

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

Hizmetleri başlattıktan sonra modeli Ollama'ya çekin:

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

Dikkat edilmesi gereken birkaç nokta:

- `LLM_MODEL` değerini, `ollama:` ön ekiyle birlikte Ollama model adına, etiketini de içerecek şekilde ayarlayın (iki noktadan sonraki bölüm, ör. `7b`). Bu ön ek, Pydantic AI'nin model için Ollama'ya özgü ayarları kullanmasını sağlar ve önerilen kurulum budur.
- `LLM_BASE_URL` `/v1/` ile bitmelidir; ör. `http://ollama:11434/v1/`.
- `ollama:` ön ekiyle ne `OPENAI_API_KEY` ne de `OLLAMA_BASE_URL` ortam değişkeni gerekir. `LLM_BASE_URL` ayarlanmazsa Gramps Web, `OLLAMA_BASE_URL` değerine geri döner.
- Alternatif olarak ön eki kullanmayabilir (ör. `LLM_MODEL: qwen2.5:7b`) ve Ollama'yı genel OpenAI uyumlu API'si üzerinden kullanabilirsiniz. Bu durumda `OPENAI_API_KEY` ortam değişkenini `ollama` olarak da ayarlamanız gerekir (boş olmayan herhangi bir değer işe yarar).

Ollama ile ilgili sorunları gidermek için Ollama hizmeti ortamında `OLLAMA_DEBUG=1` ortam değişkenini ayarlayarak hata ayıklama günlüklerini etkinleştirebilirsiniz.

:::note
Gramps Web yapay zekâ sohbeti için Ollama kullanıyorsanız eksik ayrıntıları ekleyerek bu belgeleri tamamlamanız ve topluluğa destek olmanız rica olunur.
:::

### Diğer sağlayıcıları kullanma

Lütfen diğer sağlayıcılar için belgeler göndermekten ve deneyimlerinizi toplulukla paylaşmaktan çekinmeyin!

## İsteğe bağlı özellikler

### Sorularda görseller

Modeliniz görselleri kabul ediyorsa, kullanıcıların sorularına görseller (örneğin kayıt taramaları) ekleyebilmesi için `LLM_VISION` değerini `True` olarak ayarlayın (Gramps Web API 3.26+). Görseller modele gönderilmeden önce uzun kenarları en fazla 1568 piksele indirgenir. Modelin gerçekten görsel girdisini desteklediğini kontrol edin: birçok küçük yerel model bunu desteklemez ve sağlayıcı, görsel içeren soruları reddeder.

### Asistanın değişiklik önermesine izin verme

`LLM_ALLOW_WRITE_PROPOSALS` değeri `True` olarak ayarlandığında (Gramps Web API 3.26+), asistan [ağaçta değişiklikler önerebilir](../../user-guide/chat/#letting-the-assistant-change-your-tree); kullanıcılar bu değişiklikleri inceledikten sonra uygular. Asistanın kendisi hiçbir zaman veritabanına yazmaz. Öneriler yalnızca nesne ekleme, düzenleme ve silme iznine sahip olan, yani editör veya daha üst düzey kullanıcılar ile sohbeti kullanma iznine sahip kullanıcılara sunulur.

Doğru öneriler oluşturmak bir model için soruları yanıtlamaktan daha zordur; bu nedenle kullanıcılarınız için etkinleştirmeden önce modelinizle test edin. Ek araçlar, modele gönderilen her isteği de bir miktar büyütür.
