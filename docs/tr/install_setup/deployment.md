---
title: Gramps Web'i Docker ile dağıtma
description: Docker Compose ile Gramps Web'i kendi sunucunuzda barındırmaya yönelik adım adım kılavuz.
---

Gramps Web'i kendi sunucunuzda (veya sanal sunucunuzda) barındırmanın en kolay yolu Docker Compose kullanmaktır.

Docker ve Docker Compose'un sisteminize zaten yüklenmiş olduğunu varsayacağız. Ana sistem olarak Windows, Mac OS veya Linux kullanabilirsiniz. Desteklenen mimariler yalnızca x86-64'ü (masaüstü sistemler) değil, düşük maliyetli ancak yeterince güçlü bir web sunucusu olarak kullanılabilen Raspberry Pi gibi ARM sistemlerini de içerir.

:::note
Sunucuya Gramps yüklemeniz gerekmez; Gramps, Docker imajında bulunur.
:::

## 1. Adım: Docker yapılandırması

Sunucuda `docker-compose.yml` adlı yeni bir dosya oluşturun ve aşağıdaki içeriği ekleyin: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Bu işlem, kapsayıcı yeniden başlatıldığında tüm ilgili verilerin kalıcı olmasını sağlamak için altı adlandırılmış birim oluşturur.

:::note
Bu dosyayı uyarlarsanız veya farklı bir kapsayıcı platformu kullanırsanız üç hizmetin tümünü koruyun: web sunucusu, Celery çalışanı ve Redis (veya Valkey).
Çalışan; içe aktarma, arama dizine ekleme ve raporlar gibi uzun süren görevleri yürütür ve web sunucusuyla aynı yapılandırmaya ve birimlere ihtiyaç duyar.
Yalnızca web sunucusu kapsayıcısının çalıştırılması üretimde desteklenmez ve çalışan olmadan `CELERY_CONFIG` ayarlanırsa görevler kuyrukta takılı kalır.
:::

`GRAMPSWEB_BASE_URL` değerini Gramps Web'e erişilecek adres olarak ayarlayın; örneğin `https://gramps.mydomain.com`. Bu değer, parola sıfırlama gibi e-postalardaki bağlantıları oluşturmak için kullanılır. E-posta göndermek için [yapılandırma](../configuration/) bölümünde açıklanan e-posta ayarlarını da ekleyin.

:::caution
Yukarıdaki yapılandırma, API'yi ana makinenin 80 numaralı portunda **SSL/TLS koruması olmadan** kullanılabilir hale getirir. Bunu yerel testler için kullanabilirsiniz; ancak doğrudan internete açmayın, tamamen güvensizdir!
:::

## 2. Adım: SSL/TLS ile güvenli erişim

Web API **genel internete HTTPS üzerinden sunulmalıdır**. Örneğin, çeşitli seçenekler vardır:

- SSL/TLS'yi otomatik olarak içeren Docker barındırma hizmetini kullanmak
- Let's Encrypt sertifikasıyla Nginx Ters Proxy kullanmak

İlk seçeneğin nasıl kurulacağını öğrenmek için [Let's Encrypt ile Docker](../lets_encrypt/) bölümüne bakın.

Gramps Web'i yalnızca yerel ağınızda kullanmayı planlıyorsanız bu adımı atlayabilirsiniz.

## 3. Adım: Sunucuyu başlatma

Şunu çalıştırın:

```
docker compose up -d
```

İlk çalıştırmada uygulama, aşağıdakileri yapmanıza olanak tanıyan ilk çalıştırma sihirbazını görüntüler:

- Sahip (yönetici) kullanıcı için bir hesap oluşturma
- Gramps XML (`.gramps`) biçiminde bir aile ağacını içe aktarma

## 4. Adım: Medya dosyalarını yükleme

Medya dosyalarını yüklemek için çeşitli seçenekler vardır.

- Gramps Web ile aynı sunucuda depolanan dosyaları kullanırken, adlandırılmış birim kullanmak yerine bir dizini Docker kapsayıcısına bağlayabilirsiniz; yani `gramps_media:/app/media` yerine `/home/server_user/gramps_media/:/app/media` kullanabilir ve medya dosyalarınızı buraya yükleyebilirsiniz.
- [S3'te barındırılan](../s3/) medya dosyalarını kullanırken S3 Media Uploader Addon'unu kullanabilirsiniz
- Muhtemelen en kolay seçenek [Gramps Web Sync](../../administration/sync/) kullanmaktır.
