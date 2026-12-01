---
title: Sunucu Yapılandırması
description: Gramps Web sunucusunun bir yapılandırma dosyası veya ortam değişkenleriyle nasıl yapılandırılacağı; tüm seçeneklerin ve bir örneğin listesi.
---

Varsayılan Docker imajını kullanırken gerekli tüm yapılandırmalar tarayıcı üzerinden yapılabilir. Ancak dağıtıma bağlı olarak sunucu yapılandırmasını özelleştirmek gerekebilir.

Bu sayfada yapılandırmayı değiştirmeye yönelik tüm yöntemler ve mevcut tüm yapılandırma seçenekleri listelenmektedir.


## Yapılandırma dosyası ve ortam değişkenleri karşılaştırması

Ayarlar için bir yapılandırma dosyası veya ortam değişkenleri kullanabilirsiniz.

[Docker Compose tabanlı kurulumu](../deployment/) kullandığınızda, `grampsweb:` bloğundaki `volumes:` anahtarının altına aşağıdaki liste öğesini ekleyerek bir yapılandırma dosyası ekleyebilirsiniz:

```yaml
      - /path/to/config.cfg:/app/config/config.cfg
```
Burada `/path/to/config.cfg`, sunucunuzun dosya sistemindeki yapılandırma dosyasının yoludur (sağ taraf kapsayıcı içindeki yolu belirtir ve değiştirilmemelidir).

Ortam değişkenlerini kullanırken,

- ortam değişkeninin adını elde etmek için her ayar adının başına `GRAMPSWEB_` ekleyin
- iç içe sözlük ayarları için çift alt çizgi kullanın; örneğin `GRAMPSWEB_THUMBNAIL_CACHE_CONFIG__CACHE_DEFAULT_TIMEOUT`, `THUMBNAIL_CACHE_CONFIG['CACHE_DEFAULT_TIMEOUT']` yapılandırma seçeneğinin değerini ayarlar

Ortam aracılığıyla ayarlanan yapılandırma seçeneklerinin, yapılandırma dosyasındakilere göre öncelikli olduğunu unutmayın. Her ikisi de mevcutsa ortam değişkeni "kazanır".

:::caution[Öneksiz ortam değişkenlerinin kullanımı artık önerilmiyor]
Tarihsel nedenlerle bazı ayarlar – `TREE`, `SECRET_KEY`, `USER_DB_URI`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `MEDIA_BASE_DIR`, `SEARCH_INDEX_DIR`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `BASE_URL` ve `STATIC_PATH` – hâlâ `GRAMPSWEB_` öneki olmadan bir ortam değişkeni aracılığıyla ayarlanabilir. Bu kullanım artık önerilmemektedir, başlangıçta günlük kaydına bir uyarı yazılır ve gelecekteki bir sürümde çalışmayacaktır. Her zaman önekli biçimi kullanın; örneğin `TREE` yerine `GRAMPSWEB_TREE`.

Bunun yalnızca ortam değişkenleriyle ilgili olduğunu unutmayın. Bir yapılandırma dosyasında ayar adları her zaman öneksiz olarak kullanılır.
:::

:::tip[Kullanımdan kaldırılmış seçenekleri kontrol etme]
Sunucunuzun hâlâ dayandığı kullanımdan kaldırılmış yapılandırma seçenekleri (öneklenmemiş ortam değişkenleri, `SEARCH_INDEX_DIR` veya `EMAIL_USE_TLS` gibi) başlangıçta uyarı olarak günlük kaydına yazılır. Gramps Web API 3.22'den itibaren, yönetici olarak oturum açtığınızda bunlar, yerine geçen seçenek ve desteğin kaldırılacağı sürümle birlikte **Sistem Bilgileri** sayfasının üst kısmında da listelenir (üst uygulama çubuğundaki kullanıcı simgesi aracılığıyla erişilebilir).

Eski sürümlerin ilk çalıştırma sihirbazının veritabanında sakladığı e-posta ayarları ve temel URL de burada listelenir. Bunları, saklanan değerlerle yapılandırmanızda ayarlayın; değerler eşleştiğinde uyarı kaybolur.
:::

## Mevcut yapılandırma ayarları
Aşağıdaki yapılandırma seçenekleri mevcuttur.

### Gerekli ayarlar

Anahtar | Açıklama
----|-------------
`TREE` | Kullanılacak aile ağacı veritabanının adı. Kullanılabilir ağaçları `gramps -l` ile gösterin. Bu ada sahip bir ağaç yoksa yeni ve boş bir ağaç oluşturulur.
`SECRET_KEY` | Flask için gizli anahtar. Bu gizli anahtar herkese açık olarak paylaşılmamalıdır. Değiştirilmesi, tüm erişim belirteçlerini geçersiz kılar.
`USER_DB_URI` | Kullanıcı veritabanının veritabanı URL'si. SQLAlchemy ile uyumlu tüm URL'lere izin verilir.

:::note
Örneğin aşağıdaki komutla güvenli bir gizli anahtar oluşturabilirsiniz:

```
python3 -c "import secrets;print(secrets.token_urlsafe(32))"
```
:::

### İsteğe bağlı ayarlar

Anahtar | Açıklama
----|-------------
`MEDIA_BASE_DIR` | Gramps'ta ayarlanan medya temel dizinini geçersiz kılarak medya dosyaları için temel dizin olarak kullanılacak yol. [S3](../s3/) kullanılırken `s3://<bucket_name>` biçiminde olmalıdır
`TREE_ID` | Tek ağaç modunda kullanılacak aile ağacı veritabanının dizin adı (`TREE`, `*` olarak ayarlanmadığında). Ayarlandığında sunucu, ağacı görünen adı yerine dizin adıyla tanımlar; bu, yeniden adlandırmalara karşı daha dayanıklıdır. Ağacı API aracılığıyla yeniden adlandırmak istiyorsanız gereklidir. Dizin adı `GET /api/trees/-` (`id` alanı) aracılığıyla bulunabilir.
`SEARCH_INDEX_DB_URI` | Arama dizini için veritabanı URL'si. Arka uç olarak yalnızca `sqlite` veya `postgresql` kullanılabilir. Varsayılan değer `sqlite:///indexdir/search_index.db` olup, betiğin çalıştırıldığı yola göre `indexdir` klasöründe bir SQLite dosyası oluşturur
`SEARCH_INDEX_DIR` | **Kullanımdan kaldırılmıştır** (bunun yerine `SEARCH_INDEX_DB_URI` kullanın). Arama dizinini içeren dizin. `SEARCH_INDEX_DB_URI` ayarlanmamışken ayarlanırsa arama dizini URL'si `sqlite:///<SEARCH_INDEX_DIR>/search_index.db` olarak türetilir.
`STATIC_PATH` | Statik dosyaların sunulacağı yol (ör. statik bir web ön yüzü)
`BASE_URL` | API'ye erişilebilecek temel URL (ör. `https://mygramps.mydomain.com/`). Doğru parola sıfırlama bağlantıları oluşturmak için gereklidir. Web Push için de herkese açık HTTPS URL'si gerekir; varsayılan `http://localhost/` değeri Web Push'ı devre dışı bırakır. Bu ayarı ortam aracılığıyla yapılandırırken `GRAMPSWEB_BASE_URL` kullanın.
`CORS_ORIGINS` | CORS isteklerine izin verilen kaynaklar. Varsayılan olarak tümüne izin verilmez. Herhangi bir alan adından gelen isteklere izin vermek için `"*"` kullanın.
`EMAIL_HOST` | SMTP sunucusu ana bilgisayar adı (ör. parola sıfırlama e-postaları göndermek için)
`EMAIL_PORT` | SMTP sunucusu bağlantı noktası. Varsayılan değer 465'tir
`EMAIL_HOST_USER` | SMTP sunucusu kullanıcı adı
`EMAIL_HOST_PASSWORD` | SMTP sunucusu parolası
`EMAIL_USE_TLS` | **Kullanımdan kaldırılmıştır** (bunun yerine `EMAIL_USE_SSL` veya `EMAIL_USE_STARTTLS` kullanın). E-posta göndermek için TLS kullanılıp kullanılmayacağını belirten boole değeri. Varsayılan değer `True`'dur. STARTTLS kullanırken bunu `False` olarak ayarlayın ve 25'ten farklı bir bağlantı noktası kullanın.
`EMAIL_USE_SSL` | SMTP için örtük SSL/TLS kullanılıp kullanılmayacağını belirten boole değeri (v3.6.0+). `EMAIL_USE_TLS` açıkça ayarlanmadıysa varsayılan değer `True`'dur. Genellikle 465 numaralı bağlantı noktasıyla kullanılır.
`EMAIL_USE_STARTTLS` | SMTP için açık STARTTLS kullanılıp kullanılmayacağını belirten boole değeri (v3.6.0+). Varsayılan değer `False`'tur. Genellikle 587 veya 25 numaralı bağlantı noktasıyla kullanılır.
`DEFAULT_FROM_EMAIL` | Otomatik e-postalar için "Gönderen" adresi
`THUMBNAIL_CACHE_CONFIG` | Küçük resim önbelleği ayarlarını içeren sözlük. Olası ayarlar için [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) sayfasına bakın.
`REQUEST_CACHE_CONFIG` | İstek önbelleği ayarlarını içeren sözlük. Olası ayarlar için [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) sayfasına bakın.
`PERSISTENT_CACHE_CONFIG` | Örneğin telemetri için kullanılan kalıcı önbellek ayarlarını içeren sözlük. Olası ayarlar için [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) sayfasına bakın.
`CELERY_CONFIG` | Celery arka plan görev kuyruğu ayarları. Olası ayarlar için [Celery](https://docs.celeryq.dev/en/stable/userguide/configuration.html) sayfasına bakın.
`REPORT_DIR` | Gramps raporlarının çalıştırılmasıyla elde edilen çıktının saklanacağı geçici dizin
`EXPORT_DIR` | Gramps veritabanının dışa aktarılmasıyla elde edilen çıktının saklanacağı geçici dizin
`BACKUP_DIR` | [Yedeklerin](../../administration/backups/) ağaç başına bir alt dizinde saklandığı dizin (v3.24.0+). Ayarlanmamışsa (varsayılan), yedekler sunucuda saklanamaz; ancak yüklenmiş bir dosyadan geri yüklenebilir. Kalıcı bir konum, örneğin bir Docker birimi kullanın ve tercihen bu konumun kendisi de yedeklensin veya başka bir yerde eşitlensin.
`BACKUP_KEEP` | Ağaç başına saklanacak yedek sayısı; yeni bir yedek oluşturulduğunda daha eski yedekler silinir (v3.24.0+). Varsayılan değer `5`'tir
`RATE_LIMIT_BACKUP` | Ağaç başına yedek oluşturma hız sınırı (v3.24.0+). Varsayılan değer `"10 per day"`'dir
`RATE_LIMIT_MEDIA_ARCHIVE` | Dışa Aktarma sayfasında medya arşivi oluşturma hız sınırı. Varsayılan değer `"1 per hour"`'dır
`REGISTRATION_DISABLED` | `True` ise yeni kullanıcı kaydına izin verilmez (varsayılan `False`). Gramps Web API 3.26'dan itibaren oturum açma sayfası kayıt bağlantısını da gizler.
`PROXY_FIX_X_FOR` | Gramps Web'in önündeki güvenilen ters proxy sayısı (v3.26.0+). Hız sınırlarının tüm kullanıcılara birlikte değil, istemci başına uygulanması için tek bir ters proxy arkasında `1` olarak ayarlayın. Varsayılan değer `0`'dır. Yalnızca sunucuya sadece bu proxy'ler üzerinden erişilebiliyorsa ayarlayın.
`DISABLE_TELEMETRY` | `True` ise istatistik telemetrisi devre dışı bırakılır (varsayılan `False`). Ayrıntılar için [telemetri](../telemetry/) sayfasına bakın.
`PILLOW_MAX_IMAGE_PIXELS` | İşlenen görüntünün içerebileceği piksel sayısını belirten `PIL.Image.MAX_IMAGE_PIXELS` parametresini ayarlar. Ayrıntılar için [belgelere](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS) bakın.
`MAX_THUMBNAIL_FILE_BYTES` | Küçük resimler için kesin bir azami dosya boyutu ayarlar. Varsayılan değer `50 * 1024 * 1024` (50 MB)'tır. Bu değeri artırmak bellek kullanımını büyük ölçüde artırabilir ve büyük dosyaların bellekte açılması durumunda bellek yetersizliği kaynaklı çökmelere veya veri kaybına yol açabilir.


:::note
Yapılandırma için ortam değişkenleri kullanılırken `EMAIL_USE_SSL` gibi boole seçenekleri `true` veya `false` dizesi olmalıdır (büyük/küçük harfe duyarlıdır!).
:::

### PostgreSQL veritabanları için ayarlar

Aile ağaçlarınız [PostgreSQL veritabanında](../postgres/) SharedPostgreSQL eklentisi kullanılarak barındırılıyorsa bu ayarlar gereklidir.

Anahtar | Açıklama
----|-------------
`POSTGRES_USER` | Veritabanı bağlantısı için kullanıcı adı
`POSTGRES_PASSWORD` | Veritabanı kullanıcısının parolası


### Birden fazla ağacı barındırmayla ilgili ayarlar

Aşağıdaki ayarlar [birden fazla ağaç barındırılırken](../multi-tree/) geçerlidir.


Anahtar | Açıklama
----|-------------
`MEDIA_PREFIX_TREE` | Her ağacın medya dosyaları için ayrı bir alt klasör kullanılıp kullanılmayacağını belirten boole değeri. Varsayılan değer `False`'tur; ancak birden fazla ağaç kurulumunda `True` kullanılması önemle tavsiye edilir
`NEW_DB_BACKEND` | Yeni oluşturulan aile ağaçları için kullanılacak veritabanı arka ucu. `sqlite` veya `sharedpostgresql` değerlerinden biri olmalıdır. Varsayılan değer `sqlite`'tır. PostgreSQL arka ucu Gramps Web API 4.0'da kaldırılacağından, `postgresql` değeri hâlâ kabul edilmekte ancak artık önerilmemektedir.
`POSTGRES_HOST` | SharedPostgreSQL arka ucuyla birden fazla ağaç kurulumunda yeni ağaçlar oluşturulurken kullanılacak PostgreSQL sunucusunun ana bilgisayar adı
`POSTGRES_PORT` | SharedPostgreSQL arka ucuyla birden fazla ağaç kurulumunda yeni ağaçlar oluşturulurken kullanılacak PostgreSQL sunucusunun bağlantı noktası


### OIDC kimlik doğrulaması için ayarlar

Harici sağlayıcılarla OpenID Connect (OIDC) kimlik doğrulaması kullanmak istiyorsanız bu ayarlar gereklidir. Ayrıntılı kurulum talimatları ve örnekler için [OIDC Kimlik Doğrulaması](../oidc/) sayfasına bakın.

Anahtar | Açıklama
----|-------------
`OIDC_ENABLED` | OIDC kimlik doğrulamasının etkinleştirilip etkinleştirilmeyeceğini belirten boole değeri. Varsayılan değer `False`'tur.
`OIDC_ISSUER` | OIDC sağlayıcısı veren URL'si (özel OIDC sağlayıcıları için)
`OIDC_CLIENT_ID` | OAuth istemci kimliği (özel OIDC sağlayıcıları için)
`OIDC_CLIENT_SECRET` | OAuth istemci gizli anahtarı (özel OIDC sağlayıcıları için)
`OIDC_NAME` | Sağlayıcı için özel görünen ad. Varsayılan değer `"OIDC"`'dir
`OIDC_SCOPES` | OAuth kapsamları. Varsayılan değer `"openid email profile"`'dır
`OIDC_USERNAME_CLAIM` | Kullanıcı adı için kullanılacak claim. Varsayılan değer `"preferred_username"`'dır
`OIDC_OPENID_CONFIG_URL` | İsteğe bağlı: Standart `/.well-known/openid-configuration` kullanılmıyorsa OpenID Connect yapılandırma uç noktasının URL'si
`OIDC_PKCE` | PKCE kullanılıp kullanılmayacağını belirten boole değeri. Ayarlanmamışsa, sağlayıcının keşif belgesinde `S256` listelendiğinde PKCE kullanılır. [PKCE](../oidc/#pkce) sayfasına bakın
`OIDC_DISABLE_LOCAL_AUTH` | Yerel kullanıcı adı/parola kimlik doğrulamasının devre dışı bırakılıp bırakılmayacağını belirten boole değeri. Varsayılan değer `False`'tur
`OIDC_AUTO_REDIRECT` | Yalnızca bir sağlayıcı yapılandırıldığında OIDC'ye otomatik olarak yönlendirme yapılıp yapılmayacağını belirten boole değeri. Varsayılan değer `False`'tur
`OIDC_ALLOWED_REDIRECT_URIS` | Yerel uygulamaların oturum açma sonucunu alabileceği `https` URI'lerinin listesi (v3.26.0+); ortam değişkeninde JSON listesi olarak ayarlanır. Varsayılan olarak boştur. Yalnızca yerel uygulamanın belgelerinde isteniyorsa gereklidir. [Yerel uygulamalar](../oidc/#native-apps) sayfasına bakın

#### Yerleşik OIDC sağlayıcıları

Yerleşik sağlayıcılar (Google, Microsoft) için şu ayarları kullanın:

Anahtar | Açıklama
----|-------------
`OIDC_GOOGLE_CLIENT_ID` | Google OAuth istemci kimliği
`OIDC_GOOGLE_CLIENT_SECRET` | Google OAuth istemci gizli anahtarı
`OIDC_MICROSOFT_CLIENT_ID` | Microsoft OAuth istemci kimliği
`OIDC_MICROSOFT_CLIENT_SECRET` | Microsoft OAuth istemci gizli anahtarı
`OIDC_GOOGLE_PKCE` | Google için PKCE boole ayarı; [PKCE](../oidc/#pkce) sayfasına bakın
`OIDC_MICROSOFT_PKCE` | Microsoft için PKCE boole ayarı; [PKCE](../oidc/#pkce) sayfasına bakın

#### OIDC Rol Eşleme

Bu ayarlar, kimlik sağlayıcınızdaki OIDC gruplarını/rollerini Gramps Web kullanıcı rollerine eşlemenizi sağlar:

Anahtar | Açıklama
----|-------------
`OIDC_ROLE_CLAIM` | Kullanıcının gruplarını/rollerini içeren OIDC belirtecindeki claim adı. Varsayılan değer `"groups"`'tur
`OIDC_GROUP_ADMIN` | OIDC sağlayıcınızdaki Gramps "Yönetici" rolüne eşlenen grup/rol adı
`OIDC_GROUP_OWNER` | OIDC sağlayıcınızdaki Gramps "Sahip" rolüne eşlenen grup/rol adı
`OIDC_GROUP_EDITOR` | OIDC sağlayıcınızdaki Gramps "Editör" rolüne eşlenen grup/rol adı
`OIDC_GROUP_CONTRIBUTOR` | OIDC sağlayıcınızdaki Gramps "Katkıda Bulunan" rolüne eşlenen grup/rol adı
`OIDC_GROUP_MEMBER` | OIDC sağlayıcınızdaki Gramps "Üye" rolüne eşlenen grup/rol adı
`OIDC_GROUP_GUEST` | OIDC sağlayıcınızdaki Gramps "Misafir" rolüne eşlenen grup/rol adı

### Yalnızca yapay zekâ özellikleri için ayarlar

Yapay zekâ sohbetini kullanmak istiyorsanız bu ayarlar gereklidir. Ayrıntılar için [Yapay zekâ sohbetini ayarlama](../chat/) sayfasına bakın.

:::note
Anlamsal arama için kullanılan `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ve `VECTOR_EMBEDDING_API_KEY` ayarları, anlamsal aramayı kaldıran Gramps Web API 3.25'ten beri yok sayılmaktadır. Yapay zekâ sohbeti yalnızca `LLM_MODEL` ayarına ihtiyaç duyar.
:::

Anahtar | Açıklama
----|-------------
`LLM_BASE_URL` | OpenAI uyumlu sohbet API'si için temel URL. Varsayılan değer, OpenAI API'sini kullanan `None`'dır.
`LLM_MODEL` | OpenAI uyumlu sohbet API'si için kullanılacak model. Ayarlanmamışsa (varsayılan), sohbet devre dışıdır. v3.6.0 itibarıyla yapay zekâ asistanı araç çağırma özelliklerine sahip Pydantic AI kullanır.
`LLM_MAX_OUTPUT_TOKENS` | Modelin tek bir yanıtta oluşturabileceği azami belirteç sayısı. Varsayılan olarak ayarlanmamıştır; sınır model sunucusuna bırakılır. Kendi sınırı olmayan model sunucuları için kullanışlıdır; aksi takdirde yanıt süresiz devam edebilir.
`LLM_MAX_CONTEXT_LENGTH` | LLM'e sağlanan aile ağacı bağlamı için karakter sınırı. Varsayılan değer 50000'dir.
`LLM_SYSTEM_PROMPT` | LLM sohbet asistanı için özel sistem istemi (v3.6.0+). Ayarlanmamışsa varsayılan, soybilim için optimize edilmiş istem kullanılır.
`LLM_VISION` | Kullanıcıların sorularına görüntü ekleyip ekleyemeyeceğini belirten boole değeri (v3.26.0+). Yalnızca model görüntüleri kabul ediyorsa etkinleştirin. Varsayılan değer `False`'tur. [Sorulardaki görüntüler](../chat/#images-in-questions) sayfasına bakın
`LLM_ALLOW_WRITE_PROPOSALS` | Asistanın, kullanıcıların inceleyip uygulaması için ağaçta değişiklik önerebilip öneremeyeceğini belirten boole değeri (v3.26.0+). Varsayılan değer `False`'tur. [Asistanın değişiklik önermesine izin verme](../chat/#letting-the-assistant-propose-changes) sayfasına bakın


## Örnek yapılandırma dosyası

Üretim için asgari bir yapılandırma dosyası şu şekilde görünebilir:
```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # gizli anahtarınız
USER_DB_URI="sqlite:////path/to/users.sqlite"
EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # 465 numaralı bağlantı noktası için örtük SSL kullanın
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # SMTP parolanız
DEFAULT_FROM_EMAIL="gramps@example.com"
```
