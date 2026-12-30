---
title: Sunucu Yapılandırması
description: Gramps Web sunucusunun bir yapılandırma dosyası veya ortam değişkenleriyle nasıl yapılandırılacağı; tüm seçeneklerin ve bir örneğin listesi.
---

Varsayılan Docker imajını kullanarak gerekli tüm yapılandırmalar tarayıcıdan yapılabilir. Ancak dağıtıma bağlı olarak sunucu yapılandırmasını özelleştirmek gerekebilir.

Bu sayfada, yapılandırmayı değiştirmeye yönelik tüm yöntemler ve mevcut tüm yapılandırma seçenekleri listelenmektedir.


## Yapılandırma dosyası ve ortam değişkenleri karşılaştırması

Ayarlar için bir yapılandırma dosyası veya ortam değişkenleri kullanabilirsiniz.

[Docker Compose tabanlı kurulumu](../deployment/) kullandığınızda, `grampsweb:` bloğundaki `volumes:` anahtarının altına aşağıdaki liste öğesini ekleyerek bir yapılandırma dosyası ekleyebilirsiniz:

```yaml
      - /path/to/config.cfg:/app/config/config.cfg
```
Burada `/path/to/config.cfg`, sunucunuzun dosya sistemindeki yapılandırma dosyasının yoludur (sağ taraf, konteyner içindeki yolu belirtir ve değiştirilmemelidir).

Ortam değişkenlerini kullanırken,

- ortam değişkeninin adını elde etmek için her ayar adının başına `GRAMPSWEB_` ekleyin
- iç içe sözlük ayarları için çift alt çizgi kullanın; örneğin `GRAMPSWEB_THUMBNAIL_CACHE_CONFIG__CACHE_DEFAULT_TIMEOUT`, `THUMBNAIL_CACHE_CONFIG['CACHE_DEFAULT_TIMEOUT']` yapılandırma seçeneğinin değerini belirler

Ortam üzerinden ayarlanan yapılandırma seçeneklerinin, yapılandırma dosyasındaki seçeneklere göre öncelikli olduğunu unutmayın. Her ikisi de mevcutsa, ortam değişkeni "kazanır".

:::caution[Öneksiz ortam değişkenleri kullanımdan kaldırılmıştır]
Tarihsel nedenlerle, birkaç ayar hâlâ *`GRAMPSWEB_` öneki olmadan* bir ortam değişkeni aracılığıyla ayarlanabilir: `TREE`, `SECRET_KEY`, `USER_DB_URI`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `MEDIA_BASE_DIR`, `SEARCH_INDEX_DIR`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `BASE_URL` ve `STATIC_PATH`. Bu kullanım artık önerilmemektedir, başlangıçta günlüklerde bir uyarı oluşturur ve gelecekteki bir sürümde çalışmayı durduracaktır. Her zaman önekli biçimi kullanın; örneğin `TREE` yerine `GRAMPSWEB_TREE`.

Bunun yalnızca ortam değişkenleriyle ilgili olduğunu unutmayın. Yapılandırma dosyasında ayar adları her zaman öneksiz olarak kullanılır.
:::

:::tip[Kullanımdan kaldırılmış seçenekleri denetleme]
Sunucunuzun hâlâ dayandığı kullanımdan kaldırılmış yapılandırma seçenekleri (öneklenmemiş ortam değişkenleri, `SEARCH_INDEX_DIR` veya `EMAIL_USE_TLS` gibi) başlangıçta uyarı olarak günlüğe kaydedilir. Gramps Web API 3.22 sürümünden bu yana, yönetici olarak giriş yaptığınızda bunlar, karşılıkları ve desteğin kaldırılacağı sürümle birlikte **Sistem Bilgileri** sayfasının (üst uygulama çubuğundaki kullanıcı simgesi üzerinden erişilebilir) üst kısmında da listelenir.

Daha eski sürümlerin ilk çalıştırma sihirbazının veritabanında sakladığı e-posta ayarları ve temel URL de burada listelenir. Bunları, saklanan değerlerle aynı olacak şekilde yapılandırmanıza ayarlayın; eşleştiklerinde uyarı kaybolur.
:::

## Mevcut yapılandırma ayarları
Aşağıdaki yapılandırma seçenekleri mevcuttur.

### Gerekli ayarlar

Anahtar | Açıklama
----|-------------
`TREE` | Kullanılacak aile ağacı veritabanının adı. Kullanılabilir ağaçları `gramps -l` ile gösterin. Bu ada sahip bir ağaç yoksa yeni ve boş bir ağaç oluşturulur.
`SECRET_KEY` | Flask için gizli anahtar. Gizli anahtar herkese açık şekilde paylaşılmamalıdır. Değiştirilmesi tüm erişim belirteçlerini geçersiz kılar.
`USER_DB_URI` | Kullanıcı veritabanının veritabanı URL'si. SQLAlchemy ile uyumlu tüm URL'lere izin verilir.
`CELERY_CONFIG` | Celery arka plan görev kuyruğunun ayarları. Çalışan bir Celery worker'ı ile birlikte üretimde gereklidir; bu ayar olmadan uzun görevler sunucuyu engeller ve tamamlanmadan önce sonlandırılabilir. Yalnızca geliştirme veya Gramps Web'i deneme amacıyla atlanabilir. En azından `GRAMPSWEB_CELERY_CONFIG__broker_url` ve `GRAMPSWEB_CELERY_CONFIG__result_backend` değerlerini ayarlayın; örneğin bunları `redis://grampsweb_redis:6379/0` olarak ayarlayabilirsiniz. Tüm ayarlar için [Celery](https://docs.celeryq.dev/en/stable/userguide/configuration.html) sayfasına bakın.

:::note
Örneğin aşağıdaki komutla güvenli bir gizli anahtar oluşturabilirsiniz:

```
python3 -c "import secrets;print(secrets.token_urlsafe(32))"
```
:::

### İsteğe bağlı ayarlar

Anahtar | Açıklama
----|-------------
`MEDIA_BASE_DIR` | Gramps'te ayarlanan medya temel dizinini geçersiz kılarak medya dosyaları için temel dizin olarak kullanılacak yol. [S3](../s3/) kullanılırken `s3://<bucket_name>` biçiminde olmalıdır
`TREE_ID` | Tek ağaç modunda (`TREE` değeri `*` olarak ayarlanmadığında) kullanılacak aile ağacı veritabanının dizin adı. Ayarlandığında sunucu, ağacı görünen adı yerine dizin adıyla tanımlar; bu, yeniden adlandırmalara karşı daha dayanıklıdır. Ağacı API üzerinden yeniden adlandırmak istiyorsanız gereklidir. Dizin adı `GET /api/trees/-` üzerinden (`id` alanı) bulunabilir.
`SEARCH_INDEX_DB_URI` | Arama dizini için veritabanı URL'si. Arka uç olarak yalnızca `sqlite` veya `postgresql` kullanılabilir. Varsayılan değer `sqlite:///indexdir/search_index.db` olup, betiğin çalıştırıldığı yola göre `indexdir` klasöründe bir SQLite dosyası oluşturur
`SEARCH_INDEX_DIR` | **Kullanımdan kaldırılmıştır** (bunun yerine `SEARCH_INDEX_DB_URI` kullanın). Arama dizinini içeren dizin. `SEARCH_INDEX_DB_URI` ayarlanmamışken bu ayar yapılırsa arama dizini URL'si `sqlite:///<SEARCH_INDEX_DIR>/search_index.db` olarak türetilir.
`STATIC_PATH` | Statik dosyaların sunulacağı yol (ör. statik bir web ön yüzü)
`BASE_URL` | API'ye erişilebilen temel URL (ör. `https://mygramps.mydomain.com/`). Doğru parola sıfırlama bağlantıları oluşturmak için gereklidir. Web Push ayrıca herkese açık şekilde erişilebilen bir HTTPS URL'si gerektirir; varsayılan `http://localhost/`, Web Push'ı devre dışı bırakır. Bu ayarı ortam üzerinden yapılandırırken `GRAMPSWEB_BASE_URL` kullanın.
`CORS_ORIGINS` | CORS isteklerine izin verilen kaynaklar. Varsayılan olarak tümüne izin verilmez. Herhangi bir alandan gelen isteklere izin vermek için `"*"` kullanın.
`EMAIL_HOST` | SMTP sunucusunun ana bilgisayar adı (ör. parola sıfırlama e-postaları göndermek için)
`EMAIL_PORT` | SMTP sunucusunun bağlantı noktası. varsayılan değer 465'tir
`EMAIL_HOST_USER` | SMTP sunucusu kullanıcı adı
`EMAIL_HOST_PASSWORD` | SMTP sunucusu parolası
`EMAIL_USE_TLS` | **Kullanımdan kaldırılmıştır** (bunun yerine `EMAIL_USE_SSL` veya `EMAIL_USE_STARTTLS` kullanın). E-posta gönderirken TLS kullanılıp kullanılmayacağını belirten Boolean değer. Varsayılanı `True` değeridir. STARTTLS kullanırken bunu `False` olarak ayarlayın ve 25'ten farklı bir bağlantı noktası kullanın.
`EMAIL_USE_SSL` | SMTP için örtük SSL/TLS kullanılıp kullanılmayacağını belirten Boolean değer (v3.6.0+). `EMAIL_USE_TLS` açıkça ayarlanmadıysa varsayılanı `True` değeridir. Genellikle 465 numaralı bağlantı noktasıyla kullanılır.
`EMAIL_USE_STARTTLS` | SMTP için açık STARTTLS kullanılıp kullanılmayacağını belirten Boolean değer (v3.6.0+). Varsayılanı `False` değeridir. Genellikle 587 veya 25 numaralı bağlantı noktasıyla kullanılır.
`DEFAULT_FROM_EMAIL` | Otomatik e-postalar için "Kimden" adresi
`THUMBNAIL_CACHE_CONFIG` | Küçük resim önbelleği ayarlarını içeren sözlük. Olası ayarlar için [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) sayfasına bakın.
`REQUEST_CACHE_CONFIG` | İstek önbelleği ayarlarını içeren sözlük. Olası ayarlar için [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) sayfasına bakın.
`PERSISTENT_CACHE_CONFIG` | Örneğin telemetri için kullanılan kalıcı önbelleğin ayarlarını içeren sözlük. Olası ayarlar için [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) sayfasına bakın.
`REPORT_DIR` | Gramps raporlarının çalıştırılmasıyla elde edilen çıktının depolanacağı geçici dizin
`EXPORT_DIR` | Gramps veritabanının dışa aktarılmasıyla elde edilen çıktının depolanacağı geçici dizin
`BACKUP_DIR` | [Yedeklerin](../../administration/backups/) depolandığı, her ağaç için bir alt dizin içeren dizin (v3.24.0+). Ayarlanmamışsa (varsayılan), yedekler sunucuda depolanamaz; ancak yüklenen bir dosyadan geri yüklenebilir. Kalıcı bir konum, örneğin bir Docker birimi kullanın ve tercihen bu konumun kendisinin de yedeklenmesini veya başka bir yerde eşitlenmesini sağlayın.
`BACKUP_KEEP` | Ağaç başına saklanacak yedek sayısı; daha eski yedekler yeni bir yedek oluşturulduğunda silinir (v3.24.0+). Varsayılanı `5` değeridir
`RATE_LIMIT_BACKUP` | Ağaç başına yedek oluşturma hız sınırı (v3.24.0+). Varsayılanı `"10 per day"` değeridir
`RATE_LIMIT_MEDIA_ARCHIVE` | Dışa Aktarma sayfasında medya arşivi oluşturma hız sınırı. Varsayılanı `"1 per hour"` değeridir
`REGISTRATION_DISABLED` | `True` ise yeni kullanıcı kaydına izin verilmez (varsayılan `False`). Gramps Web API 3.26 sürümünden itibaren giriş sayfası kayıt bağlantısını da gizler.
`PROXY_FIX_X_FOR` | Gramps Web'in önündeki güvenilen ters proxy sayısı (v3.26.0+). Tek bir ters proxy arkasındayken bunu `1` olarak ayarlayın; böylece hız sınırları tüm kullanıcılar için birlikte değil, istemci başına uygulanır. Varsayılanı `0` değeridir. Yalnızca sunucuya özel olarak bu proxy'ler üzerinden erişilebiliyorsa ayarlayın.
`DISABLE_TELEMETRY` | `True` ise istatistik telemetrisi devre dışı bırakılır (varsayılan `False`). Ayrıntılar için [telemetri](../telemetry/) sayfasına bakın.
`PILLOW_MAX_IMAGE_PIXELS` | İşlenen görüntünün içerebileceği piksel sayısını belirten `PIL.Image.MAX_IMAGE_PIXELS` parametresini ayarlar. Ayrıntılar için [belgelere](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS) bakın.
`MAX_THUMBNAIL_FILE_BYTES` | Küçük resimler için kesin bir maksimum dosya boyutu belirler. Varsayılanı `50 * 1024 * 1024` (50 MB) değeridir. Bu değeri artırmak bellek kullanımını büyük ölçüde artırabilir ve büyük dosyalar bellekte sıkıştırılmış hâlden çıkarılırsa yetersiz bellek çökmelerine veya veri kaybına yol açabilir.


:::note
Yapılandırma için ortam değişkenlerini kullanırken `EMAIL_USE_SSL` gibi Boolean seçenekler `true` veya `false` dizesi olmalıdır (büyük/küçük harfe duyarlıdır!).
:::

### PostgreSQL veritabanları için ayarlar

Aile ağaçlarınız [PostgreSQL veritabanında](../postgres/) SharedPostgreSQL eklentisi kullanılarak barındırılıyorsa bu ayarlar gereklidir.

Anahtar | Açıklama
----|-------------
`POSTGRES_USER` | Veritabanı bağlantısı için kullanıcı adı
`POSTGRES_PASSWORD` | Veritabanı kullanıcısının parolası


### Birden çok ağacı barındırmayla ilgili ayarlar

Aşağıdaki ayarlar [birden çok ağaç barındırılırken](../multi-tree/) geçerlidir.


Anahtar | Açıklama
----|-------------
`MEDIA_PREFIX_TREE` | Her ağacın medya dosyaları için ayrı bir alt klasör kullanılıp kullanılmayacağını belirten Boolean değer. Varsayılanı `False` değeridir; ancak birden çok ağaç kurulumunda `True` kullanılması önemle tavsiye edilir
`NEW_DB_BACKEND` | Yeni oluşturulan aile ağaçları için kullanılacak veritabanı arka ucu. `sqlite` veya `sharedpostgresql` değerlerinden biri olmalıdır. Varsayılanı `sqlite` değeridir. PostgreSQL arka ucu Gramps Web API 4.0 sürümünde kaldırılacağından, `postgresql` değeri hâlâ kabul edilmekle birlikte kullanımdan kaldırılmıştır.
`POSTGRES_HOST` | SharedPostgreSQL arka ucuyla birden çok ağaç kurulumu kullanılırken yeni ağaçlar oluşturmak için kullanılan PostgreSQL sunucusunun ana bilgisayar adı
`POSTGRES_PORT` | SharedPostgreSQL arka ucuyla birden çok ağaç kurulumu kullanılırken yeni ağaçlar oluşturmak için kullanılan PostgreSQL sunucusunun bağlantı noktası


### OIDC kimlik doğrulaması için ayarlar

Harici sağlayıcılarla OpenID Connect (OIDC) kimlik doğrulamasını kullanmak istiyorsanız bu ayarlar gereklidir. Ayrıntılı kurulum talimatları ve örnekler için [OIDC Kimlik Doğrulaması](../oidc/) sayfasına bakın.

Anahtar | Açıklama
----|-------------
`OIDC_ENABLED` | OIDC kimlik doğrulamasının etkinleştirilip etkinleştirilmeyeceğini belirten Boolean değer. Varsayılanı `False` değeridir.
`OIDC_ISSUER` | OIDC sağlayıcısının veren URL'si (özel OIDC sağlayıcıları için)
`OIDC_CLIENT_ID` | OAuth istemci kimliği (özel OIDC sağlayıcıları için)
`OIDC_CLIENT_SECRET` | OAuth istemci gizli anahtarı (özel OIDC sağlayıcıları için)
`OIDC_NAME` | Sağlayıcı için özel görünen ad. Varsayılanı `"OIDC"` değeridir
`OIDC_SCOPES` | OAuth kapsamları. Varsayılanı `"openid email profile"` değeridir
`OIDC_USERNAME_CLAIM` | Kullanıcı adı için kullanılacak claim. Varsayılanı `"preferred_username"` değeridir
`OIDC_OPENID_CONFIG_URL` | İsteğe bağlı: OpenID Connect yapılandırma uç noktasının URL'si (standart `/.well-known/openid-configuration` kullanılmıyorsa)
`OIDC_PKCE` | PKCE kullanılıp kullanılmayacağını belirten Boolean değer. Ayarlanmazsa sağlayıcının keşif belgesi `S256` değerini listeliyorsa PKCE kullanılır. Bkz. [PKCE](../oidc/#pkce)
`OIDC_DISABLE_LOCAL_AUTH` | Yerel kullanıcı adı/parola kimlik doğrulamasının devre dışı bırakılıp bırakılmayacağını belirten Boolean değer. Varsayılanı `False` değeridir
`OIDC_AUTO_REDIRECT` | Yalnızca bir sağlayıcı yapılandırılmışsa OIDC'ye otomatik olarak yönlendirme yapılıp yapılmayacağını belirten Boolean değer. Varsayılanı `False` değeridir
`OIDC_ALLOWED_REDIRECT_URIS` | Yerel uygulamaların oturum açma sonucunu alabileceği `https` URI'lerinin listesi (v3.26.0+); ortam değişkeninde JSON listesi olarak ayarlanır. Varsayılan olarak boştur. Yalnızca yerel uygulamanın belgelerinde isteniyorsa gereklidir. Bkz. [Yerel uygulamalar](../oidc/#native-apps)

#### Yerleşik OIDC sağlayıcıları

Yerleşik sağlayıcılar (Google, Microsoft) için şu ayarları kullanın:

Anahtar | Açıklama
----|-------------
`OIDC_GOOGLE_CLIENT_ID` | Google OAuth istemci kimliği
`OIDC_GOOGLE_CLIENT_SECRET` | Google OAuth istemci gizli anahtarı
`OIDC_MICROSOFT_CLIENT_ID` | Microsoft OAuth istemci kimliği
`OIDC_MICROSOFT_CLIENT_SECRET` | Microsoft OAuth istemci gizli anahtarı
`OIDC_GOOGLE_PKCE` | Google için PKCE ayarı; bkz. [PKCE](../oidc/#pkce)
`OIDC_MICROSOFT_PKCE` | Microsoft için PKCE ayarı; bkz. [PKCE](../oidc/#pkce)

#### OIDC rol eşleme

Bu ayarlar, kimlik sağlayıcınızdaki OIDC gruplarını/rollerini Gramps Web kullanıcı rollerine eşlemenize olanak tanır:

Anahtar | Açıklama
----|-------------
`OIDC_ROLE_CLAIM` | Kullanıcının gruplarını/rollerini içeren OIDC belirtecindeki claim adı. Varsayılanı `"groups"` değeridir
`OIDC_GROUP_ADMIN` | OIDC sağlayıcınızdaki Gramps "Admin" rolüne eşlenen grup/rol adı
`OIDC_GROUP_OWNER` | OIDC sağlayıcınızdaki Gramps "Owner" rolüne eşlenen grup/rol adı
`OIDC_GROUP_EDITOR` | OIDC sağlayıcınızdaki Gramps "Editor" rolüne eşlenen grup/rol adı
`OIDC_GROUP_CONTRIBUTOR` | OIDC sağlayıcınızdaki Gramps "Contributor" rolüne eşlenen grup/rol adı
`OIDC_GROUP_MEMBER` | OIDC sağlayıcınızdaki Gramps "Member" rolüne eşlenen grup/rol adı
`OIDC_GROUP_GUEST` | OIDC sağlayıcınızdaki Gramps "Guest" rolüne eşlenen grup/rol adı

### Yalnızca AI özellikleri için ayarlar

AI sohbetini kullanmak istiyorsanız bu ayarlar gereklidir. Ayrıntılar için [AI sohbetini ayarlama](../chat/) sayfasına bakın.

:::note
Anlamsal arama için kullanılan `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ve `VECTOR_EMBEDDING_API_KEY` ayarları, anlamsal aramayı kaldıran Gramps Web API 3.25 sürümünden bu yana yok sayılmaktadır. AI sohbeti için yalnızca `LLM_MODEL` gereklidir.
:::

Anahtar | Açıklama
----|-------------
`LLM_BASE_URL` | OpenAI uyumlu sohbet API'sinin temel URL'si. Varsayılanı `None` olup OpenAI API'sini kullanır.
`LLM_MODEL` | OpenAI uyumlu sohbet API'si için kullanılacak model. Ayarlanmazsa (varsayılan), sohbet devre dışıdır. v3.6.0 sürümü itibarıyla AI asistanı, araç çağırma özelliklerine sahip Pydantic AI kullanır.
`LLM_MAX_OUTPUT_TOKENS` | Modelin tek bir yanıtta üretebileceği maksimum belirteç sayısı. Varsayılan olarak ayarlanmaz; sınır model sunucusuna bırakılır. Kendi sınırı olmayan model sunucuları için kullanışlıdır; aksi takdirde yanıt süresiz devam edebilir.
`LLM_MAX_REQUESTS` | Tek bir soru için modele gönderilebilecek maksimum istek sayısı. Varsayılanı 15'tir. Bkz. [Soru başına sınırlar](../chat/#limits-per-question)
`LLM_MAX_TOKENS` | Tek bir soru için tüm isteklerin birlikte kullanabileceği maksimum toplam belirteç sayısı (girdi ve çıktı). Varsayılanı 200000'dir. Bkz. [Soru başına sınırlar](../chat/#limits-per-question)
`LLM_MAX_CONTEXT_LENGTH` | LLM'ye sağlanan aile ağacı bağlamı için karakter sınırı. Varsayılanı 50000'dir.
`LLM_SYSTEM_PROMPT` | LLM sohbet asistanı için özel sistem istemi (v3.6.0+). Ayarlanmazsa varsayılan, soybilim için optimize edilmiş istem kullanılır.
`LLM_VISION` | Kullanıcıların sorularına görüntü ekleyip ekleyemeyeceğini belirten Boolean değer (v3.26.0+). Yalnızca model görüntüleri kabul ediyorsa etkinleştirin. Varsayılanı `False` değeridir. Bkz. [Sorulardaki görüntüler](../chat/#images-in-questions)
`LLM_ALLOW_WRITE_PROPOSALS` | Asistanın kullanıcıların inceleyip uygulayabilmesi için ağaçta değişiklik önerip öneremeyeceğini belirten Boolean değer (v3.26.0+). Varsayılanı `False` değeridir. Bkz. [Asistanın değişiklik önermesine izin verme](../chat/#letting-the-assistant-propose-changes)
`LLM_DOCS_URL` | Asistanın Gramps Web'in kendisi hakkındaki soruları yanıtlamak için okuduğu belge dizininin URL'si (v3.27.0+). Varsayılanı `https://www.grampsweb.org/llms.txt` değeridir. Belge aracını kapatmak için boş bir dize olarak ayarlayın. Bkz. [Gramps Web hakkında sorular](../chat/#questions-about-gramps-web)


## Örnek yapılandırma dosyası

Üretim için minimal bir yapılandırma dosyası şu şekilde görünebilir:
```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # gizli anahtarınız
USER_DB_URI="sqlite:////path/to/users.sqlite"
EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # 465 numaralı bağlantı noktası için örtük SSL kullan
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # SMTP parolanız
DEFAULT_FROM_EMAIL="gramps@example.com"
```
