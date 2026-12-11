---
title: Yapay zekâ sohbetini ayarlama
description: Gramps Web'in barındırılan veya yerel bir büyük dil modeliyle (OpenAI, Mistral, Ollama ve diğerleri) yapay zekâ sohbet asistanının nasıl ayarlanacağı.
---

:::note
Yapay zekâ sohbeti, Gramps Web API sürüm 2.5.0 veya daha yeni bir sürümü gerektirir. Sürüm 3.6.0, daha akıllı etkileşimler için araç çağırma özelliklerini kullanıma sundu.
:::

Gramps Web API, araç çağırma özelliğine sahip büyük dil modellerini (LLM) kullanarak soy kütüğü veritabanı hakkında sorular sormanızı destekler.

## Nasıl çalışır?

Yapay zekâ asistanı, soy kütüğü verilerinizi doğrudan sorgulamak için özel araçlar kullanır. Bu araçlar, asistanın veritabanında tam metin araması yapmasına, kişileri/olayları/aileleri/yerleri belirli ölçütlere göre filtrelemesine, kişiler arasındaki ilişkileri hesaplamasına ve notlar dâhil eksiksiz kayıtları almasına olanak tanır. Ardından asistan, bulduğu kayıtlara dayanarak yanıt verir ve yanıtında bu kayıtlara bağlantılar ekler. Soy ağacı hakkındaki soruları yalnızca soy ağacındaki bilgilere dayanarak yanıtlar; genel bilgileri kullanmaz: soy ağacında bir bilgi kayıtlı değilse asistan bunu belirtir. Gramps Web'in kendisi hakkındaki sorular [belgelere](#questions-about-gramps-web) dayanarak yanıtlanır. Var olmayan veya kullanıcı için özel olan nesnelere giden bağlantılar, metinleriyle değiştirilir.

Yapay zekâ sohbeti, vektör gömme modeli gerektirmez. Gramps Web API'nin 3.24'ten önceki sürümleri ayrıca, bir sorunun anlamını veritabanındaki tüm nesneler için hesaplanan sayısal vektörlerden oluşan bir dizinle karşılaştıran *anlamsal arama* (retrieval-augmented generation, RAG) özelliğini kullanıyordu. Anlamsal arama, Gramps Web API 3.25'te kaldırıldı; `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ve `VECTOR_EMBEDDING_API_KEY` ayarları yok sayılır ve yapılandırmanızdan kaldırılabilir.

Gramps Web API'de sohbet uç noktasını etkinleştirmek için iki adım gereklidir:

1. Gerekli bağımlılıkların yüklenmesi,
2. Bir LLM sağlayıcısının ayarlanması.

Bu iki adım aşağıda sırasıyla açıklanmıştır. Son olarak, bir sahip veya yöneticinin Kullanıcıları Yönet ayarlarında [hangi kullanıcıların sohbet özelliğine erişebileceğini yapılandırması](../users/#configuring-who-can-use-ai-chat) gerekir.

## Gerekli bağımlılıkların yüklenmesi

Gramps Web için kullanılan standart Docker görüntülerinde, yapay zekâ sohbeti için gereken tüm bağımlılıklar önceden yüklenmiştir.

Gramps Web API'yi `pip` aracılığıyla yüklerken (Docker görüntülerini kullanıyorsanız bu gerekli değildir), gerekli bağımlılıklar şu komutla yüklenir:

```bash
pip install gramps_webapi[ai]
```


## Bir LLM sağlayıcısının ayarlanması

LLM ile iletişim, OpenAI uyumlu API'leri destekleyen Pydantic AI çerçevesini kullanır. Bu sayede Ollama aracılığıyla yerel olarak dağıtılan bir LLM ([Ollama OpenAI uyumluluğu](https://ollama.com/blog/openai-compatibility) bölümüne bakın) veya OpenAI, Anthropic ya da Hugging Face TGI (Text Generation Inference) gibi barındırılan API'ler kullanılabilir. LLM, `LLM_MODEL` ve `LLM_BASE_URL` yapılandırma parametreleri aracılığıyla yapılandırılır.

OpenAI uyumlu API'lerin yanı sıra Pydantic AI'nin OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock ve Ollama için sağlayıcıya özgü model ön ekleri kullanılabilir. Cohere, Hugging Face ve xAI gibi diğer sağlayıcılar yüklü değildir; Hugging Face Inference Providers, OpenAI uyumlu uç noktaları (`LLM_BASE_URL`, `https://router.huggingface.co/v1` olarak ayarlanarak) üzerinden yine de kullanılabilir.

Model sunucunuz bir yanıtın uzunluğunu sınırlamıyorsa, modelin yanıt başına oluşturabileceği maksimum belirteç sayısı olarak `LLM_MAX_OUTPUT_TOKENS` değerini ayarlayın ([Yapılandırma](../configuration/) bölümüne bakın).


### OpenAI API aracılığıyla barındırılan bir LLM kullanma

OpenAI API'yi kullanırken `LLM_BASE_URL` ayarı boş bırakılabilir; `LLM_MODEL` ise `gpt-4o-mini` gibi OpenAI modellerinden birine ayarlanmalıdır. LLM, soruları yanıtlamak için araç çağırma özelliğini kullanır: özel araçları kullanarak veritabanını doğrudan sorgular ve bulduğu kayıtlara dayanarak yanıt verir. Derin soybilimsel veya tarihsel bilgi gerektirmez. Bu nedenle küçük/ucuz bir modelin yeterli olup olmadığını deneyebilirsiniz.

Ayrıca bir hesap oluşturmanız, bir API anahtarı almanız ve bunu `OPENAI_API_KEY` ortam değişkeninde saklamanız gerekir.

:::note
`LLM_MODEL` bir yapılandırma parametresidir; bunu bir ortam değişkeni aracılığıyla ayarlamak istiyorsanız `GRAMPSWEB_LLM_MODEL` kullanın ([Yapılandırma](../configuration/) bölümüne bakın). `OPENAI_API_KEY` bir yapılandırma parametresi değil, Pydantic AI kütüphanesi tarafından doğrudan kullanılan bir ortam değişkenidir; bu nedenle önüne ek getirilmemelidir.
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

[Ollama](https://ollama.com/), LLM'leri yerel olarak çalıştırmak için kullanışlı bir araçtır. Ayrıntılar için lütfen Ollama belgelerine bakın. LLM'lerin önemli miktarda işlem kaynağı gerektirdiğini ve en küçük modeller dışındaki tüm modellerin GPU desteği olmadan muhtemelen çok yavaş çalışacağını unutmayın. Asistan araç çağırma özelliğine dayandığından, [`qwen2.5`](https://ollama.com/library/qwen2.5) gibi araçları destekleyen bir model seçin. `qwen2.5:7b` gibi küçük bir varyantla başlayın ve yanıtlar yeterince iyi değilse daha büyük bir model deneyin. Lütfen deneyimlerinizi toplulukla paylaşın!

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

- `LLM_MODEL` değerini, `ollama:` ön ekiyle birlikte, etiketini (iki noktadan sonraki kısım, örneğin `7b`) içeren Ollama model adına ayarlayın. Bu ön ek, Pydantic AI'nin model için Ollama'ya özgü ayarları kullanmasını sağlar ve önerilen kurulum budur.
- `LLM_BASE_URL` değeri `/v1/` ile bitmelidir; örneğin `http://ollama:11434/v1/`.
- `ollama:` ön eki kullanıldığında ne `OPENAI_API_KEY` ne de `OLLAMA_BASE_URL` ortam değişkeni gerekir. `LLM_BASE_URL` ayarlanmamışsa Gramps Web, `OLLAMA_BASE_URL` değerine geri döner.
- Alternatif olarak ön eki kaldırabilir (`LLM_MODEL: qwen2.5:7b` gibi) ve Ollama'yı genel OpenAI uyumlu API'si üzerinden kullanabilirsiniz. Bu durumda `OPENAI_API_KEY` ortam değişkenini `ollama` olarak ayarlamanız da gerekir (boş olmayan herhangi bir değer çalışır).

Ollama ile ilgili sorunları gidermek için Ollama hizmetinin ortamında `OLLAMA_DEBUG=1` ortam değişkenini ayarlayarak hata ayıklama günlük kaydını etkinleştirebilirsiniz.

:::note
Gramps Web yapay zekâ sohbeti için Ollama kullanıyorsanız, eksik ayrıntıları ekleyerek bu belgeleri tamamlamanız topluluğa destek olacaktır.
:::

### Diğer sağlayıcıları kullanma

Diğer sağlayıcılar için belge göndermekten ve deneyimlerinizi toplulukla paylaşmaktan lütfen çekinmeyin!

## Soru başına sınırlar

Bir soruyu yanıtlamak için asistan genellikle modele, her aramadan sonra bir tane olmak üzere, birden fazla istek gönderir. `LLM_MAX_REQUESTS` (varsayılan 15), soru başına bu isteklerin sayısını; `LLM_MAX_TOKENS` (varsayılan 200.000) ise bu isteklerin birlikte kullandığı belirteç sayısını sınırlar.
Bir soru sınırlardan birine ulaştığında asistan arama yapmayı durdurur ve o ana kadar bulduklarına dayanarak yanıt verir (Gramps Web API 3.27+; önceki sürümler bir hatayla yanıt veriyordu).
Sunucu günlüğünde daha sonra her iki ayardan da bahseden bir uyarı yer alır. Bu durum, kullanıcılarınızın sıradan kabul ettiği sorularda sık sık meydana geliyorsa sınırları yükseltin – her istek zaman alır ve barındırılan modeller kullanıldığında maliyet oluşturur.

## Gramps Web hakkında sorular

Gramps Web API 3.27'den itibaren asistan, "İki kişiyi nasıl birleştiririm?" gibi Gramps Web'in kendisi hakkındaki soruları da bu belgeleri okuyarak yanıtlayabilir. Yalnızca varsayılan olarak [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) adresinde bulunan `LLM_DOCS_URL` dizininde listelenen sayfaları okur ve her sayfayı 24 saat boyunca önbelleğe alır.
Bu, sunucunun www.grampsweb.org adresine istek göndermesi anlamına gelir. Yalnızca belge sayfalarının adresleri istenir; soy ağacınızdaki hiçbir veri veya sorudan herhangi bir bilgi gönderilmez.
Sunucunuz internete erişemiyorsa veya erişmesini istemiyorsanız, bunu devre dışı bırakmak için `LLM_DOCS_URL` değerini boş bir dize olarak ayarlayın.

## İsteğe bağlı özellikler

### Sorularda görseller

Modeliniz görselleri kabul ediyorsa, kullanıcıların sorularına örneğin kayıt taramaları gibi görseller eklemesine izin vermek için `LLM_VISION` değerini `True` olarak ayarlayın (Gramps Web API 3.26+). Görseller, modele gönderilmeden önce uzun kenarı en fazla 1568 piksel olacak şekilde küçültülür. Modelin görsel girdisini gerçekten desteklediğini kontrol edin: birçok küçük yerel model bunu desteklemez ve sağlayıcı, görsel içeren soruları bu nedenle reddeder.

### Asistanın değişiklik önermesine izin verme

`LLM_ALLOW_WRITE_PROPOSALS` değeri `True` olarak ayarlandığında (Gramps Web API 3.26+), asistan [soy ağacında değişiklikler önerebilir](../../user-guide/chat/#letting-the-assistant-change-your-tree); kullanıcılar bu değişiklikleri inceledikten sonra uygular. Asistanın kendisi veritabanına hiçbir zaman yazmaz. Öneriler yalnızca nesne ekleme, düzenleme ve silme yetkisine sahip, yani editör veya daha üst düzeyde olan ve sohbeti kullanma izni bulunan kullanıcılara sunulur.

Bir model için doğru öneriler oluşturmak, soruları yanıtlamaktan daha zordur; bu nedenle kullanıcılarınız için etkinleştirmeden önce modelinizle test edin. Ek araçlar, modele gönderilen her isteği de bir miktar büyütür.
