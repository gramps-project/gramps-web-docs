---
title: CPU ve bellek kullanımını sınırlama
description: Gunicorn ve Celery çalışanlarının sayısını sınırlayarak Gramps Web sunucusunun CPU ve bellek kullanımını nasıl azaltacağınız.
---

Önerilen Docker tabanlı kurulumda Gramps Web, arka ucu sunmak için [Gunicorn](https://gunicorn.org/), arka plan görevleri için ise
[Celery](https://docs.celeryq.dev) kullanır. Her iki durumda da birden fazla çalışan işlemi paralel olarak çalıştırılabilir; bu da
uygulamayı kullanıcı açısından daha duyarlı hâle getirir. Ancak çalışan sayısını artırmak, uygulama boşta olsa bile kullanılan RAM
miktarını da artırır ve isteklerin paralel olarak işlenmesine izin vermek, yüksek CPU kullanımına yol açabilir (özellikle çok sayıda
kullanıcı uygulamayı aynı anda kullanıyorsa). Hem Gunicorn hem de Celery, paralel çalışanların sayısını sınırlamanıza olanak tanır.

## Sisteminiz hakkında bilgi alma

Linux'ta, aşağıdaki komutla sisteminizde kullanılabilir çekirdek sayısını kontrol edebilirsiniz:

```bash
lscpu | grep CPU
```

Kullanılabilir bellek ve takas alanı miktarını görmek için şunu kullanın:

```bash
free -h
```


## Gunicorn çalışanlarının sayısını sınırlama

Varsayılan Gramps Web Docker imajını kullanırken Gunicorn çalışanlarının sayısını ayarlamanın en kolay yolu, ortam değişkeni
`GUNICORN_NUM_WORKERS` değerini ayarlamaktır; örneğin bu değeri `docker-compose.yml` dosyasında
"environment" altında tanımlayabilirsiniz.

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

İdeal çalışan sayısına karar vermek için [Gunicorn belgelerine](https://docs.gunicorn.org/en/stable/design.html#how-many-workers) bakın.

:::note
Docker imajı Gunicorn'u `--preload` seçeneğiyle başlatır; bu nedenle çalışanlar yüklenen uygulamanın belleğini paylaşır ve her ek çalışan daha az bellek gerektirir. Gunicorn komutunu geçersiz kılarsanız bundan yararlanmak için `--preload` seçeneğini koruyun.
:::

## Celery çalışanlarının sayısını sınırlama

Celery çalışanlarının sayısını ayarlamak için Docker compose dosyasındaki `concurrency` ayarını değiştirin:

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

İdeal çalışan sayısına karar vermek için [Celery belgelerine](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency) bakın.

:::note
`concurrency` işareti belirtilmezse (Gramps Web belgelerinde v2.5.0'a kadar durum buydu), varsayılan olarak sistemde kullanılabilir CPU çekirdeği sayısına ayarlanır; bu da önemli miktarda bellek tüketebilir.
:::
