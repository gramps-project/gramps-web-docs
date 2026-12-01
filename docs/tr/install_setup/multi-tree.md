---
title: Birden çok ağacı barındırma kurulumu
description: Tek bir Gramps Web sunucusunda birden çok ayrı aile ağacını nasıl barındıracağınız ve bunlara nasıl ağaçlar ve kullanıcılar ekleyeceğiniz.
---

Varsayılan olarak Gramps Web, yapılandırma dosyasında belirtilen tek bir aile ağacı veritabanına (“ağaç”) erişime izin verir.

Ancak Gramps Web API arka ucunun 0.7.0 sürümünden itibaren, tek bir kurulumdan birden çok ağacı sunmak da mümkündür. Bununla birlikte her kullanıcı (şu anda) tek bir ağaca bağlıdır; bu nedenle bu kurulum, ağaçları kullanıcılar arasında paylaşmak için değil, birden çok yalıtılmış Gramps Web örneğini barındırmak için uygundur.

## Birden çok ağaç desteğini etkinleştirme

Birden çok ağaç desteğini etkinleştirmek için `TREE` yapılandırma seçeneği tek bir yıldız işaretine `*` ayarlanmalıdır; örneğin bir yapılandırma dosyasında:

```python
TREE = "*"
```

Bu, sunucunun Gramps veritabanı dizinindeki tüm ağaçları (yeterli kullanıcı izinleri olması koşuluyla) erişilebilir hale getirir. Ağacın kimliği, alt dizinin adıdır. Mevcut ağaçları (adlarını ve kimliklerini) aşağıdaki komutla listeleyebilirsiniz:

```bash
python -m gramps_webapi --config /app/config/config.cfg tree list
```

Ayrıca, medya dosyalarının ayrı alt klasörlerde depolanmasını sağlamak için `MEDIA_PREFIX_TREE` yapılandırma seçeneğini `True` olarak ayarlamanız gerekir. Aksi takdirde kullanıcılar, erişim iznine sahip olmadıkları bir ağaca ait medya dosyalarına erişebilir!

## Belirli bir ağaca kullanıcı hesabı ekleme

Belirli bir ağaca kullanıcı eklemek için, kullanıcı ekleme komutuna yalnızca `--tree TREEID` komut satırı seçeneğini ekleyin. Ayrıca JSON yükünde `tree` özelliğini ayarlayarak `/users/` uç noktasına POST isteği gönderebilirsiniz.

Kullanıcı adlarının *tüm* ağaçlar genelinde benzersiz olması gerekir. E-posta adreslerinin benzersiz olması gerekmez (Gramps Web API 3.22 sürümünden itibaren); bu nedenle örneğin aynı kişi, tek bir e-posta adresini kullanarak birden çok ağaçta hesaplara sahip olabilir.

## Yeni ağaç oluşturma

Yeni bir ağaç oluşturmak için Gramps CLI'yi kullanmak yerine `/trees/` uç noktasına POST isteği göndermeniz önerilir. Bu işlem, ağaç kimliği olarak UUIDv4 kullanır ve ad tahmin edilemeyeceği için ek güvenlik sağlar. Yeni oluşturulan ağaçlar, `NEW_DB_BACKEND` yapılandırma seçeneğinde ayarlanan veritabanı arka ucunu kullanır: SQLite (varsayılan) veya SharedPostgreSQL. Ayrıntılar için bkz. [PostgreSQL veritabanı kullanma](../postgres/).


## Yetkilendirme

Yetkilendirme (bir belirteç alma) için, tek ağaç modunda olduğu gibi yalnızca kullanıcı adı ve parola gereklidir; her kullanıcı için ağaç kimliği bilindiğinden bunu sağlamanız gerekmez.


## Mevcut medya dosyalarını taşıma

Mevcut bir Gramps Web örneğini birden çok ağaç desteğine taşımak istiyor ve yerel medya dosyalarını kullanıyorsanız, bu dosyaları ağaç kimliğini ad olarak kullanan, özgün konumun bir alt klasörüne taşımanız yeterlidir.

S3 üzerinde barındırılan medya dosyalarını kullanıyorsanız, `gramps-web-api` deposunun `scripts` dizininde sağlanan betiği kullanabilirsiniz:

```bash
python scripts/s3_rename.py BUCKET_NAME TREE_ID
```

Bu işlem, ilgili erişim anahtarlarının ortam değişkenleri olarak zaten ayarlanmış olduğunu varsayar.


## Mevcut kullanıcı veritabanını taşıma

Birden çok ağaç desteğini etkinleştirmek ve mevcut kullanıcıları yeniden kullanmak istiyorsanız, kullanıcıları belirli bir ağaca atamanız gerekir. Bu amaçla sağlanan aşağıdaki komutu kullanabilirsiniz:

```bash
python -m gramps_webapi --config /app/config/config.cfg user fill-tree TREE_ID
```


## Ön yüzü özelleştirme

Oturum açma sayfasından erişilebilen kayıt sayfası, kayıt sırasında bir ağacın belirtilmesi gerektiğinden, birden çok ağaç kurulumunda çalışmaz. Bu nedenle [ön yüz yapılandırmasında](../frontend-config/) `hideRegisterLink` seçeneğini `true` olarak ayarlamanız önerilir.
