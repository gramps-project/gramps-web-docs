---
title: CPU ve bellek kullanımını sınırlama
description: Gunicorn ve Celery çalışanlarının sayısını sınırlayarak Gramps Web sunucusunun CPU ve bellek kullanımını nasıl azaltacağınızı öğrenin.
---

Önerilen Docker tabanlı kurulumda Gramps Web, backend'i sunmak için [Gunicorn](https://gunicorn.org/), arka plan görevleri için ise [Celery](https://docs.celeryq.dev) kullanır. Her iki durumda da birkaç çalışan işlemi paralel olarak çalıştırılabilir; bu da uygulamayı kullanıcı açısından daha duyarlı hâle getirir. Ancak çalışan sayısının artırılması kullanılan RAM miktarını da artırır (uygulama boşta olsa bile) ve isteklerin paralel olarak işlenmesine izin verilmesi yüksek CPU kullanımına yol açabilir (özellikle birçok kullanıcı uygulamayı aynı anda kullanırken). Hem Gunicorn hem de Celery, paralel çalışanların sayısını sınırlamanıza olanak tanır.

## Sisteminiz hakkında bilgi alma

Linux'ta, sisteminizde kullanılabilir çekirdek sayısını aşağıdaki komutla kontrol edebilirsiniz:

```bash
lscpu | grep CPU
```

Ne kadar bellek ve takas alanına sahip olduğunuzu görmek için şu komutu kullanın:

```bash
free -h
```


## Gunicorn çalışanlarının sayısını sınırlama

Varsayılan Gramps Web Docker imajını kullanırken Gunicorn çalışanlarının sayısını ayarlamanın en kolay yolu, `GUNICORN_NUM_WORKERS` ortam değişkenini ayarlamaktır; örneğin bu değişkeni `docker-compose.yml` dosyasında "environment" altında tanımlayabilirsiniz.

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

İdeal çalışan sayısına karar vermek için [Gunicorn belgelerine](https://gunicorn.org/design/#how-many-workers) bakın.

:::note
Docker imajı Gunicorn'u `--preload` seçeneğiyle başlatır; böylece çalışanlar yüklenen uygulamanın belleğini paylaşır ve her ek çalışan daha az bellek gerektirir. Gunicorn komutunu geçersiz kılarsanız bundan yararlanmak için `--preload` seçeneğini koruyun.
:::

## Celery çalışanlarının sayısını sınırlama

Celery çalışanlarının sayısını ayarlamak için Docker compose dosyasındaki `concurrency` ayarını değiştirin:

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

İdeal çalışan sayısına karar vermek için [Celery belgelerine](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency) bakın.

:::note
`concurrency` bayrağı belirtilmezse (Gramps Web belgelerinde v2.5.0'a kadar durum böyleydi), varsayılan olarak sistemde kullanılabilir CPU çekirdeği sayısı kullanılır ve bu da önemli miktarda bellek tüketebilir.
:::
