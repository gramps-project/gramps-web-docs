---
title: PostgreSQL veritabanı kullanma
description: Gramps Web aile ağaçlarını, kullanıcı veritabanını ve arama dizinini SQLite yerine PostgreSQL'de nasıl depolayacağınız.
---

Varsayılan olarak Gramps Web, her aile ağacını kendi SQLite veritabanı dosyasında depolar. Bunun için ek bir hizmet gerekmez, yedeklemeler dosyaların kopyalanması kadar basittir ve [birden fazla ağacı barındıran](../multi-tree/) kurulumlar da dahil olmak üzere çoğu kurulumda iyi çalışır.

Alternatif olarak aile ağaçları, tüm ağaçları tek bir veritabanında tutan SharedPostgreSQL eklentisi kullanılarak bir PostgreSQL sunucusunda barındırılabilir. Zaten bir PostgreSQL sunucusu çalıştırıyorsanız ve yedeklemeleri ve izlemeyi burada yönetmek istiyorsanız ya da aynı anda düzenleme yapan çok sayıda kullanıcı bekliyorsanız bu anlamlı olabilir. PostgreSQL, aile ağaçlarının nerede depolandığından bağımsız olarak [kullanıcı veritabanını](#using-a-postgresql-database-for-the-user-database) ve [arama dizinini](#using-a-postgresql-database-for-the-search-index) de barındırabilir.

:::caution[PostgreSQL eklentisi kullanımdan kaldırıldı]
Ağaç başına tek bir aile ağacını veritabanında depolayan eski PostgreSQL eklentisi, birden fazla ağacı barındırmayla uyumlu olmadığı ve bu sürümde varsayılan hale geleceği için Gramps Web API 3.24'ten beri kullanımdan kaldırılmıştır ve Gramps Web API 4.0'da artık desteklenmeyecektir. Bu eklentiyi kullanıyorsanız [Bir ağacı PostgreSQL eklentisinden SharedPostgreSQL'e taşıma](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql) bölümüne bakın.
:::

## PostgreSQL sunucusunu kurma

En kolay seçenek, PostgreSQL sunucusunu Gramps Web ile aynı Docker ana bilgisayarında, Docker Compose kullanarak bir kapsayıcı içinde çalıştırmaktır.

Gramps'ın nesneleri farklı dillerde doğru şekilde sıralayabilmesi için PostgreSQL sunucusunda yerel ayarların yüklü olması gerekir ve varsayılan PostgreSQL görüntülerinde bunların hiçbiri bulunmaz. [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) görüntüsü bunları ekler. Kullanmak için aşağıdaki bölümü `docker-compose.yml` dosyasına ekleyin:
```yaml
  postgres_gramps:
    image: ghcr.io/davidmstraub/gramps-postgres:latest
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: postgres_password_admin
      POSTGRES_PASSWORD_GRAMPS: postgres_password_gramps
      POSTGRES_PASSWORD_GRAMPS_USER: postgres_password_gramps_user
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
ve ayrıca bu YAML dosyasının `volumes:` bölümünün altında anahtar olarak `postgres_data:` ekleyin. Görüntü, her birinin kendi kullanıcı adı ve parolası olan iki veritabanı içerir: soy bilgileri için `gramps` ve Gramps Web kullanıcı veritabanı için `grampswebuser`.

Bunun yerine kendi PostgreSQL sunucunuzu kullanıyorsanız, yapılandırılmış kullanıcının içinde tablolar oluşturabileceği `gramps` adlı bir veritabanı oluşturun ve kullanıcılarınızın ihtiyaç duyduğu yerel ayarların yüklü olduğundan emin olun.

## Gramps Web'i yapılandırma

Gramps Web [birden fazla ağaç modunda](../multi-tree/) çalışırken ve `NEW_DB_BACKEND` yapılandırma seçeneği `sharedpostgresql` olarak ayarlandığında yeni aile ağaçları SharedPostgreSQL veritabanında oluşturulur. Yukarıdaki Docker Compose kurulumu ile `docker-compose.yml` dosyasındaki `grampsweb` hizmetinin `environment:` anahtarının altına aşağıdakileri ekleyin:

```yaml
      # enable multi-tree mode
      GRAMPSWEB_TREE: "*"
      GRAMPSWEB_MEDIA_PREFIX_TREE: true
      # create new trees in the SharedPostgreSQL database
      GRAMPSWEB_NEW_DB_BACKEND: sharedpostgresql
      # The host and port of the PostgreSQL server. The
      # host is the name of the PostgreSQL service above
      GRAMPSWEB_POSTGRES_HOST: postgres_gramps
      GRAMPSWEB_POSTGRES_PORT: 5432
      # The credentials must agree with the ones used for
      # the PostgreSQL container
      GRAMPSWEB_POSTGRES_USER: gramps
      GRAMPSWEB_POSTGRES_PASSWORD: postgres_password_gramps
```

Tüm bu seçeneklerin açıklaması için [Yapılandırma](../configuration/) bölümüne bakın. Ana bilgisayarın ve bağlantı noktasının her ağaç oluşturulduğunda ağaçla birlikte kaydedildiğini unutmayın; dolayısıyla bunların daha sonra değiştirilmesi yalnızca yeni ağaçları etkiler.

## Ağaç oluşturma ve verileri içe aktarma

Yeni bir ağaç oluşturmak için [Birden fazla ağacı barındırma kurulumu](../multi-tree/#create-a-new-tree) bölümünde açıklandığı gibi `/trees/` uç noktasına POST isteği gönderin. Yanıt, [ağaç sahibi hesabını oluşturmak](../../administration/owner/#multi-tree-setup-create-tree-owner-account) için ihtiyaç duyduğunuz yeni ağacın kimliğini içerir.

Ağaç sahibi oturum açtıktan sonra, web arayüzü üzerinden mevcut bir aile ağacını, örneğin Gramps Desktop'tan dışa aktarılmış bir Gramps XML dosyasını [içe aktarabilir](../../administration/import/).

## Kullanıcı veritabanı için PostgreSQL veritabanı kullanma

Aile ağaçlarının nerede barındırıldığına bakılmaksızın kullanıcı veritabanı genellikle bir SQLite dosyasıdır. Bunun yerine PostgreSQL kullanmak için `USER_DB_URI` yapılandırma seçeneğini bir PostgreSQL veritabanı URL'sine ayarlayın. Yukarıdaki `gramps-postgres` görüntüsüyle birlikte bu görüntünün `grampswebuser` veritabanını kullanın:
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## Arama dizini için PostgreSQL veritabanı kullanma

Arama dizini de varsayılan olarak SQLite'ta depolanır. Bunun yerine PostgreSQL kullanmak için `SEARCH_INDEX_DB_URI` yapılandırma seçeneğini bir PostgreSQL veritabanı URL'sine ayarlayın. Yukarıdaki `gramps-postgres` görüntüsüyle, aile ağaçlarınız burada barındırılsa da barındırılmasa da `gramps` veritabanını kullanabilirsiniz:
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

Arama dizini için PostgreSQL 12 veya daha yeni bir sürüm gerekir.

## Bir ağacı PostgreSQL eklentisinden SharedPostgreSQL'e taşıma

Eski kurulumlar, veritabanı başına tek bir ağaç depolayan ve kullanımdan kaldırılmış olan PostgreSQL eklentisiyle aile ağaçlarını barındırıyor olabilir. Bir ağacın hangi eklentiyi kullandığını öğrenmek için Gramps veritabanı dizininin ağacın alt dizinindeki `database.txt` dosyasına bakın: kullanımdan kaldırılan PostgreSQL eklentisi için `postgresql`, SharedPostgreSQL için ise `sharedpostgresql` içerir.

Bir ağacı aynı kurulum içinde PostgreSQL eklentisinden SharedPostgreSQL'e taşımak ve kullanıcı hesaplarınızı ve medya dosyalarınızı korumak için:

1. Özel kayıtları görüntüleyebilen bir hesap kullanarak [aile ağacınızı](../../administration/export/#export-the-family-tree-as-gramps-xml) Gramps XML (`.gramps`) dosyası olarak [dışa aktarın](../../administration/export/#export-the-family-tree-as-gramps-xml).
2. [Gramps Web'i yapılandırma](#configuring-gramps-web) bölümünde açıklandığı şekilde yapılandırmanızı değiştirin. Mevcut `gramps-postgres` kapsayıcınızı kullanmaya devam edebilirsiniz.
3. [Yeni bir ağaç oluşturun](../multi-tree/#create-a-new-tree) ve ağaç kimliğini not edin.
4. Mevcut kullanıcı hesaplarınızı, [Mevcut kullanıcı veritabanını taşıma](../multi-tree/#migrate-existing-user-database) bölümünde açıklandığı şekilde yeni ağaca atayın.
5. Medya dosyalarınızı, [Mevcut medya dosyalarını taşıma](../multi-tree/#migrate-existing-media-files) bölümünde açıklandığı şekilde yeni ağaç için beklenen konuma taşıyın.
6. Oturum açın ve Gramps XML dosyasını yeni ağaca [içe aktarın](../../administration/import/).

Yeni ağacın eksiksiz olduğunu doğrulayıncaya kadar Gramps XML dosyasını saklayın.

Bunun yerine ayrı bir Gramps Web kurulumuna geçiyorsanız [Farklı bir Gramps Web örneğine taşıma](../../administration/export/#move-to-a-different-gramps-web-instance) bölümündeki adımları izleyin.

## Sorunlar

Sorun yaşamanız durumunda Gramps Web'in ve PostgreSQL sunucusunun günlük çıktısını izleyin. Docker kullanıyorsanız bu işlem şu komutlarla gerçekleştirilir:

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Gramps Web'de (veya belgelerde) bir sorun olduğundan şüpheleniyorsanız lütfen [Github'da](https://github.com/gramps-project/gramps-web-api/issues) bir sorun bildirin.
