---
title: Docker ile Gramps Web'i Dağıtma
description: Gramps Web'i Docker Compose ile kendi sunucunuzda barındırmaya yönelik adım adım kılavuz.
---

Gramps Web'i kendi sunucunuzda (veya sanal sunucunuzda) barındırmanın en kolay yolu Docker Compose kullanmaktır.

Docker ve Docker Compose'un sisteminize zaten yüklenmiş olduğunu varsayacağız. Ana sistem olarak Windows, Mac OS veya Linux kullanabilirsiniz. Desteklenen mimariler yalnızca x86-64'ü (masaüstü sistemleri) değil, düşük maliyetli ancak yeterince güçlü bir web sunucusu olarak kullanılabilen Raspberry Pi gibi ARM sistemlerini de içerir.

:::note
Sunucuya Gramps yüklemeniz gerekmez; Gramps, Docker imajının içinde bulunur.
:::

## 1. Adım: Docker yapılandırması

Sunucuda `docker-compose.yml` adlı yeni bir dosya oluşturun ve aşağıdaki içeriği ekleyin: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Bu işlem, kapsayıcı yeniden başlatıldığında tüm ilgili verilerin kalıcı olmasını sağlamak için adlandırılmış altı birim oluşturur.

:::note
Bu dosyayı uyarlarsanız veya farklı bir kapsayıcı platformu kullanırsanız üç hizmetin tümünü koruyun: web sunucusu, Celery çalışanı ve Redis (veya Valkey).
Çalışan; içe aktarma, arama dizine ekleme ve raporlar gibi uzun süren görevleri yürütür ve web sunucusuyla aynı yapılandırmaya ve birimlere ihtiyaç duyar.
Yalnızca web sunucusu kapsayıcısının çalıştırılması üretimde desteklenmez ve çalışan bir çalışan olmadan `CELERY_CONFIG` ayarının yapılması görevlerin kuyrukta takılı kalmasına neden olur.
:::

`GRAMPSWEB_BASE_URL` değerini Gramps Web'e erişilecek adres olarak ayarlayın; örneğin `https://gramps.mydomain.com`. Bu değer, parola sıfırlama gibi e-postalardaki bağlantıları oluşturmak için kullanılır. E-posta göndermek için [yapılandırma](../configuration/) bölümünde açıklanan e-posta ayarlarını da ekleyin.

:::caution
Yukarıdaki yapılandırma, API'yi ana makinenin 80 numaralı portunda **SSL/TLS koruması olmadan** kullanılabilir hâle getirir. Bunu yerel testler için kullanabilirsiniz, ancak doğrudan internete açmayın; tamamen güvensizdir!
:::

## 2. Adım: SSL/TLS ile güvenli erişim

Web API'si genel internete mutlaka HTTPS üzerinden sunulmalıdır. Bunun için çeşitli seçenekler vardır; örneğin:

- SSL/TLS'yi otomatik olarak içeren Docker barındırma hizmetini kullanmak
- Let's Encrypt sertifikasıyla Nginx Ters Proxy kullanmak

İkinci seçeneğin nasıl kurulacağını öğrenmek için [Let's Encrypt ile Docker](../lets_encrypt/) bölümüne bakın.

Gramps Web'i yalnızca yerel ağınızda kullanmayı planlıyorsanız bu adımı atlayabilirsiniz.

## 3. Adım: Sunucuyu başlatma

Şu komutu çalıştırın:

```
docker compose up -d
```

İlk çalıştırmada uygulama, aşağıdakileri yapmanızı sağlayan ilk çalıştırma sihirbazını görüntüler:

- Sahip (yönetici) kullanıcı için bir hesap oluşturma
- Gramps XML (`.gramps`) biçiminde bir aile ağacını içe aktarma

## 4. Adım: Medya dosyalarını yükleme

Medya dosyalarını yüklemek için çeşitli seçenekler vardır.

- Gramps Web ile aynı sunucuda depolanan dosyaları kullanırken adlandırılmış birim yerine Docker kapsayıcısına bir dizin bağlayabilirsiniz; yani `gramps_media:/app/media` yerine `/home/server_user/gramps_media/:/app/media` kullanabilir ve medya dosyalarınızı buraya yükleyebilirsiniz.
- [S3 üzerinde barındırılan](../s3/) medya dosyalarını kullanırken S3 Media Uploader Addon eklentisini kullanabilirsiniz
- Muhtemelen en kullanışlı seçenek [Gramps Web Sync](../../administration/sync/) kullanmaktır.
