---
title: Sunucu Yapılandırması
description: Gramps Web sunucusunun bir yapılandırma dosyası veya ortam değişkenleriyle nasıl yapılandırılacağı; tüm seçeneklerin ve bir örneğin listesi.
---

Varsayılan Docker imajını kullanırken gerekli tüm yapılandırmalar tarayıcıdan yapılabilir. Ancak dağıtıma bağlı olarak sunucu yapılandırmasını özelleştirmeniz gerekebilir.

Bu sayfada yapılandırmayı değiştirmeye yönelik tüm yöntemler ve mevcut tüm yapılandırma seçenekleri listelenmektedir.


## Yapılandırma dosyası ve ortam değişkenleri

Ayarlar için bir yapılandırma dosyası veya ortam değişkenleri kullanabilirsiniz.

[Docker Compose tabanlı kurulumu](../deployment/) kullandığınızda, `grampsweb:` bloğundaki `volumes:` anahtarının altına aşağıdaki liste öğesini ekleyerek bir yapılandırma dosyası ekleyebilirsiniz:

```yaml
      - /path/to/config.cfg:/app/config/config.cfg
```
Burada `/path/to/config.cfg`, sunucunuzun dosya sistemindeki yapılandırma dosyasının yoludur (sağ taraf kapsayıcı içindeki yolu ifade eder ve değiştirilmemelidir).

Ortam değişkenlerini kullanırken,

- ortam değişkeninin adını elde etmek için her ayar adının başına `GRAMPSWEB_` ekleyin
- iç içe sözlük ayarları için çift alt çizgi kullanın; örneğin `GRAMPSWEB_THUMBNAIL_CACHE_CONFIG__CACHE_DEFAULT_TIMEOUT`, `THUMBNAIL_CACHE_CONFIG['CACHE_DEFAULT_TIMEOUT']` yapılandırma seçeneğinin değerini ayarlar

Ortam aracılığıyla ayarlanan yapılandırma seçeneklerinin, yapılandırma dosyasındaki seçeneklere göre önceliğe sahip olduğunu unutmayın. Her ikisi de mevcutsa ortam değişkeni “kazanır”.

:::caution[Öneksiz ortam değişkenleri kullanımdan kaldırılmıştır]
Tarihsel nedenlerle, bazı ayarlar – `TREE`, `SECRET_KEY`, `USER_DB_URI`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `MEDIA_BASE_DIR`, `SEARCH_INDEX_DIR`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `BASE_URL` ve `STATIC_PATH` – hâlâ `GRAMPSWEB_` öneki olmadan bir ortam değişkeni aracılığıyla ayarlanabilir. Bu kullanım artık önerilmemektedir; başlangıçta bir günlük uyarısı oluşturur ve gelecekteki bir sürümde çalışmayı bırakacaktır. Her zaman önekli biçimi kullanın; örneğin `TREE` yerine `GRAMPSWEB_TREE`.

Bunun yalnızca ortam değişkenleriyle ilgili olduğunu unutmayın. Bir yapılandırma dosyasında ayar adları her zaman öneksiz olarak kullanılır.
:::

:::tip[Kullanımdan kaldırılmış seçenekleri denetleme]
Sunucunuzun hâlâ dayandığı kullanımdan kaldırılmış yapılandırma seçenekleri (öneklenmemiş ortam değişkenleri, `SEARCH_INDEX_DIR` veya `EMAIL_USE_TLS` gibi) başlangıçta uyarı olarak günlüğe kaydedilir. Gramps Web API 3.22 sürümünden bu yana, bunlar değişimleri ve desteğin kaldırılacağı sürümle birlikte, yönetici olarak giriş yaptığınızda **Sistem Bilgileri** sayfasının (üst uygulama çubuğundaki kullanıcı simgesi aracılığıyla erişilebilir) en üstünde de listelenmektedir.

Eski sürümlerin ilk çalıştırma sihirbazının veritabanında depoladığı e-posta ayarları ve temel URL de burada listelenir. Bunları depolanan değerlerle yapılandırmanızda ayarlayın; değerler eşleştiğinde uyarı kaybolur.
:::

## Mevcut yapılandırma ayarları
Aşağıdaki yapılandırma seçenekleri mevcuttur.

### Gerekli ayarlar

Key | Description
----|-------------
`TREE` | Kullanılacak aile ağacı veritabanının adı. Kullanılabilir ağaçları `gramps -l` ile görüntüleyin. Bu ada sahip bir ağaç yoksa yeni ve boş bir ağaç oluşturulur.
`SECRET_KEY` | Flask için gizli anahtar. Bu gizli anahtar herkese açık şekilde paylaşılmamalıdır. Değiştirilmesi, tüm erişim belirteçlerini geçersiz kılar.
`USER_DB_URI` | Kullanıcı veritabanının veritabanı URL'si. SQLAlchemy ile uyumlu tüm URL'lere izin verilir.

:::note
Örneğin aşağıdaki komutla güvenli bir gizli anahtar oluşturabilirsiniz:

```
python3 -c "import secrets;print(secrets.token_urlsafe(32))"
```
:::

### İsteğe bağlı ayarlar

Key | Description
----|-------------
`MEDIA_BASE_DIR` | Gramps'te ayarlanan medya temel dizinini geçersiz kılarak medya dosyaları için temel dizin olarak kullanılacak yol. [S3](../s3/) kullanılırken `s3://<bucket_name>` biçiminde olmalıdır.
`TREE_ID` | Tek ağaç modunda (`TREE`, `*` olarak ayarlanmadığında) kullanılacak aile ağacı veritabanının dizin adı. Ayarlandığında sunucu, ağacı görünen adı yerine dizin adıyla tanımlar; bu, yeniden adlandırmalara karşı daha dayanıklıdır. Ağacı API aracılığıyla yeniden adlandırmak istiyorsanız gereklidir. Dizin adı `GET /api/trees/-` aracılığıyla (`id` alanında) bulunabilir.
`SEARCH_INDEX_DB_URI` | Arama dizini için veritabanı URL'si. Arka uç olarak yalnızca `sqlite` veya `postgresql` kullanılabilir. Varsayılan değer `sqlite:///indexdir/search_index.db` olup, komut dosyasının çalıştırıldığı yola göre `indexdir` klasöründe bir SQLite dosyası oluşturur.
`SEARCH_INDEX_DIR` | **Kullanımdan kaldırılmıştır** (bunun yerine `SEARCH_INDEX_DB_URI` kullanın). Arama dizinini içeren dizin. `SEARCH_INDEX_DB_URI` ayarlanmamışken ayarlanırsa arama dizini URL'si `sqlite:///<SEARCH_INDEX_DIR>/search_index.db` olarak türetilir.
`STATIC_PATH` | Statik dosyaların sunulacağı yol (ör. statik bir web arayüzü)
`BASE_URL` | API'ye erişilebilecek temel URL (ör. `https://mygramps.mydomain.com/`). Doğru parola sıfırlama bağlantıları oluşturmak için gereklidir. Web Push ayrıca herkese açık şekilde erişilebilir bir HTTPS URL'si gerektirir; varsayılan `http://localhost/`, Web Push'ı devre dışı bırakır. Bu ayarı ortam aracılığıyla yapılandırırken `GRAMPSWEB_BASE_URL` kullanın.
`CORS_ORIGINS` | CORS isteklerine izin verilen kaynaklar. Varsayılan olarak tüm kaynaklara izin verilmez. Herhangi bir alandan gelen isteklere izin vermek için `"*"` kullanın.
`EMAIL_HOST` | SMTP sunucusunun ana bilgisayarı (ör. parola sıfırlama e-postaları göndermek için)
`EMAIL_PORT` | SMTP sunucusunun bağlantı noktası. Varsayılan değer 465'tir.
`EMAIL_HOST_USER` | SMTP sunucusu kullanıcı adı
`EMAIL_HOST_PASSWORD` | SMTP sunucusu parolası
`EMAIL_USE_TLS` | **Kullanımdan kaldırılmıştır** (bunun yerine `EMAIL_USE_SSL` veya `EMAIL_USE_STARTTLS` kullanın). E-posta gönderirken TLS kullanılıp kullanılmayacağını belirten Boolean değer. Varsayılan değer `True`'dur. STARTTLS kullanırken bunu `False` olarak ayarlayın ve 25'ten farklı bir bağlantı noktası kullanın.
`EMAIL_USE_SSL` | SMTP için örtük SSL/TLS kullanılıp kullanılmayacağını belirten Boolean değer (v3.6.0+). `EMAIL_USE_TLS` açıkça ayarlanmadığında varsayılan değer `True`'dur. Genellikle 465 numaralı bağlantı noktasıyla kullanılır.
`EMAIL_USE_STARTTLS` | SMTP için açık STARTTLS kullanılıp kullanılmayacağını belirten Boolean değer (v3.6.0+). Varsayılan değer `False`'tur. Genellikle 587 veya 25 numaralı bağlantı noktasıyla kullanılır.
`DEFAULT_FROM_EMAIL` | Otomatik e-postalar için “Gönderen” adresi
`THUMBNAIL_CACHE_CONFIG` | Küçük resim önbelleği ayarlarını içeren sözlük. Olası ayarlar için [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) belgelerine bakın.
`REQUEST_CACHE_CONFIG` | İstek önbelleği ayarlarını içeren sözlük. Olası ayarlar için [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) belgelerine bakın.
`PERSISTENT_CACHE_CONFIG` | Örneğin telemetri için kullanılan kalıcı önbelleğin ayarlarını içeren sözlük. Olası ayarlar için [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) belgelerine bakın.
`CELERY_CONFIG` | Celery arka plan görev kuyruğu ayarları. Olası ayarlar için [Celery](https://docs.celeryq.dev/en/stable/userguide/configuration.html) belgelerine bakın.
`REPORT_DIR` | Gramps raporlarının çalıştırılmasıyla elde edilen çıktının depolanacağı geçici dizin
`EXPORT_DIR` | Gramps veritabanının dışa aktarılmasıyla elde edilen çıktının depolanacağı geçici dizin
`BACKUP_DIR` | [Yedeklerin](../../administration/backups/) ağaç başına bir alt dizinde depolandığı dizin (v3.24.0+). Ayarlanmazsa (varsayılan), yedekler sunucuda depolanamaz; ancak yüklenen bir dosyadan geri yüklenebilir. Kalıcı bir konum, örneğin bir Docker birimi kullanın ve tercihen bu konumun kendisi de yedeklensin veya başka bir konumla eşitlensin.
`BACKUP_KEEP` | Ağaç başına saklanacak yedek sayısı; yeni bir yedek oluşturulduğunda daha eski yedekler silinir (v3.24.0+). Varsayılan değer `5`'tir.
`RATE_LIMIT_BACKUP` | Ağaç başına yedek oluşturma hız sınırı (v3.24.0+). Varsayılan değer `"10 per day"` şeklindedir.
`RATE_LIMIT_MEDIA_ARCHIVE` | Dışa Aktarma sayfasında medya arşivleri oluşturma hız sınırı. Varsayılan değer `"1 per hour"` şeklindedir.
`REGISTRATION_DISABLED` | `True` ise yeni kullanıcı kayıtlarına izin verilmez (varsayılan `False`). Gramps Web API 3.26 sürümünden itibaren giriş sayfası kayıt bağlantısını da gizler.
`PROXY_FIX_X_FOR` | Gramps Web'in önündeki güvenilen ters proxy sayısı (v3.26.0+). Hız sınırlarının tüm kullanıcılara birlikte değil, istemci başına uygulanması için tek bir ters proxy arkasında `1` olarak ayarlayın. Varsayılan değer `0`'dır. Yalnızca sunucuya özel olarak bu proxy'ler üzerinden erişilebiliyorsa ayarlayın.
`DISABLE_TELEMETRY` | `True` ise istatistik telemetrisi devre dışı bırakılır (varsayılan `False`). Ayrıntılar için [telemetri](../telemetry/) sayfasına bakın.
`PILLOW_MAX_IMAGE_PIXELS` | İşlenen görüntünün içerebileceği piksel sayısını belirten `PIL.Image.MAX_IMAGE_PIXELS` parametresini ayarlar. Ayrıntılar için [belgelere](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS) bakın.
`MAX_THUMBNAIL_FILE_BYTES` | Küçük resimler için kesin bir maksimum dosya boyutu ayarlar. Varsayılan değer `50 * 1024 * 1024` (50 MB)'tır. Bu değerin artırılması bellek kullanımını büyük ölçüde artırabilir ve büyük dosyaların bellekte sıkıştırmasının açılması durumunda bellek yetersizliği çökmelerine veya veri kaybına yol açabilir.


:::note
Yapılandırma için ortam değişkenlerini kullanırken `EMAIL_USE_SSL` gibi Boolean seçenekler `true` veya `false` dizesi olmalıdır (büyük/küçük harfe duyarlıdır!).
:::

### PostgreSQL veritabanları için ayarlar

Aile ağaçlarınız [PostgreSQL veritabanında](../postgres/) SharedPostgreSQL eklentisi kullanılarak barındırılıyorsa bu ayarlar gereklidir.

Key | Description
----|-------------
`POSTGRES_USER` | Veritabanı bağlantısı için kullanıcı adı
`POSTGRES_PASSWORD` | Veritabanı kullanıcısının parolası


### Birden çok ağacı barındırmayla ilgili ayarlar

Aşağıdaki ayarlar [birden çok ağaç barındırılırken](../multi-tree/) kullanılır.


Key | Description
----|-------------
`MEDIA_PREFIX_TREE` | Her ağacın medya dosyaları için ayrı bir alt klasör kullanılıp kullanılmayacağını belirten Boolean değer. Varsayılan değer `False`'tur; ancak birden çok ağaç kurulumunda `True` kullanmanız önemle önerilir.
`NEW_DB_BACKEND` | Yeni oluşturulan aile ağaçları için kullanılacak veritabanı arka ucu. `sqlite` veya `sharedpostgresql` değerlerinden biri olmalıdır. Varsayılan değer `sqlite`'tır. PostgreSQL arka ucu Gramps Web API 4.0 sürümünde kaldırılacağından `postgresql` değeri hâlâ kabul edilmekle birlikte kullanımdan kaldırılmıştır.
`POSTGRES_HOST` | SharedPostgreSQL arka ucuyla birden çok ağaç kurulumu kullanılırken yeni ağaçlar oluşturmak için kullanılan PostgreSQL sunucusunun ana bilgisayar adı
`POSTGRES_PORT` | SharedPostgreSQL arka ucuyla birden çok ağaç kurulumu kullanılırken yeni ağaçlar oluşturmak için kullanılan PostgreSQL sunucusunun bağlantı noktası


### OIDC kimlik doğrulaması ayarları

Harici sağlayıcılarla OpenID Connect (OIDC) kimlik doğrulamasını kullanmak istiyorsanız bu ayarlar gereklidir. Ayrıntılı kurulum talimatları ve örnekler için [OIDC Kimlik Doğrulaması](../oidc/) sayfasına bakın.

Key | Description
----|-------------
`OIDC_ENABLED` | OIDC kimlik doğrulamasının etkinleştirilip etkinleştirilmeyeceğini belirten Boolean değer. Varsayılan değer `False`'tur.
`OIDC_ISSUER` | OIDC sağlayıcısının veren URL'si (özel OIDC sağlayıcıları için)
`OIDC_CLIENT_ID` | OAuth istemci kimliği (özel OIDC sağlayıcıları için)
`OIDC_CLIENT_SECRET` | OAuth istemci gizli anahtarı (özel OIDC sağlayıcıları için)
`OIDC_NAME` | Sağlayıcı için özel görünen ad. Varsayılan değer `"OIDC"`'dir.
`OIDC_SCOPES` | OAuth kapsamları. Varsayılan değer `"openid email profile"` şeklindedir.
`OIDC_USERNAME_CLAIM` | Kullanıcı adı için kullanılacak claim. Varsayılan değer `"preferred_username"`'dır.
`OIDC_OPENID_CONFIG_URL` | İsteğe bağlı: OpenID Connect yapılandırma uç noktasının URL'si (standart `/.well-known/openid-configuration` kullanılmıyorsa)
`OIDC_PKCE` | PKCE kullanılıp kullanılmayacağını belirten Boolean değer. Ayarlanmazsa sağlayıcının keşif belgesinde `S256` listeleniyorsa PKCE kullanılır. Bkz. [PKCE](../oidc/#pkce)
`OIDC_DISABLE_LOCAL_AUTH` | Yerel kullanıcı adı/parola kimlik doğrulamasının devre dışı bırakılıp bırakılmayacağını belirten Boolean değer. Varsayılan değer `False`'tur.
`OIDC_AUTO_REDIRECT` | Yalnızca bir sağlayıcı yapılandırıldığında OIDC'ye otomatik olarak yönlendirme yapılıp yapılmayacağını belirten Boolean değer. Varsayılan değer `False`'tur.
`OIDC_ALLOWED_REDIRECT_URIS` | Yerel uygulamaların giriş sonucunu alabileceği `https` URI'lerinin listesi (v3.26.0+); ortam değişkeninde JSON listesi olarak ayarlanır. Varsayılan olarak boştur. Yalnızca yerel uygulamanın belgelerinde isteniyorsa gereklidir. Bkz. [Yerel uygulamalar](../oidc/#native-apps)

#### Yerleşik OIDC sağlayıcıları

Yerleşik sağlayıcılar (Google, Microsoft) için şu ayarları kullanın:

Key | Description
----|-------------
`OIDC_GOOGLE_CLIENT_ID` | Google OAuth istemci kimliği
`OIDC_GOOGLE_CLIENT_SECRET` | Google OAuth istemci gizli anahtarı
`OIDC_MICROSOFT_CLIENT_ID` | Microsoft OAuth istemci kimliği
`OIDC_MICROSOFT_CLIENT_SECRET` | Microsoft OAuth istemci gizli anahtarı
`OIDC_GOOGLE_PKCE` | Google için PKCE ayarı; bkz. [PKCE](../oidc/#pkce)
`OIDC_MICROSOFT_PKCE` | Microsoft için PKCE ayarı; bkz. [PKCE](../oidc/#pkce)

#### OIDC Rol Eşleme

Bu ayarlar, kimlik sağlayıcınızdan gelen OIDC gruplarını/rollerini Gramps Web kullanıcı rollerine eşlemenize olanak tanır:

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | Kullanıcının gruplarını/rollerini içeren OIDC belirtecindeki claim adı. Varsayılan değer `"groups"`'tur.
`OIDC_GROUP_ADMIN` | OIDC sağlayıcınızdaki Gramps “Admin” rolüne eşlenen grup/rol adı
`OIDC_GROUP_OWNER` | OIDC sağlayıcınızdaki Gramps “Owner” rolüne eşlenen grup/rol adı
`OIDC_GROUP_EDITOR` | OIDC sağlayıcınızdaki Gramps “Editor” rolüne eşlenen grup/rol adı
`OIDC_GROUP_CONTRIBUTOR` | OIDC sağlayıcınızdaki Gramps “Contributor” rolüne eşlenen grup/rol adı
`OIDC_GROUP_MEMBER` | OIDC sağlayıcınızdaki Gramps “Member” rolüne eşlenen grup/rol adı
`OIDC_GROUP_GUEST` | OIDC sağlayıcınızdaki Gramps “Guest” rolüne eşlenen grup/rol adı

### Yalnızca AI özellikleri için ayarlar

AI sohbetini kullanmak istiyorsanız bu ayarlar gereklidir. Ayrıntılar için [AI sohbetini ayarlama](../chat/) sayfasına bakın.

:::note
Anlamsal arama için kullanılan `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ve `VECTOR_EMBEDDING_API_KEY` ayarları, anlamsal aramayı kaldıran Gramps Web API 3.25 sürümünden beri yok sayılmaktadır. AI sohbeti yalnızca `LLM_MODEL` gerektirir.
:::

Key | Description
----|-------------
`LLM_BASE_URL` | OpenAI ile uyumlu sohbet API'si için temel URL. Varsayılan değer `None`'dır; bu durumda OpenAI API'si kullanılır.
`LLM_MODEL` | OpenAI ile uyumlu sohbet API'si için kullanılacak model. Ayarlanmazsa (varsayılan), sohbet devre dışı bırakılır. v3.6.0 itibarıyla AI asistanı, araç çağırma özelliklerine sahip Pydantic AI kullanır.
`LLM_MAX_OUTPUT_TOKENS` | Modelin tek bir yanıtta oluşturabileceği maksimum belirteç sayısı. Varsayılan olarak ayarlanmaz ve sınır model sunucusuna bırakılır. Kendi sınırı olmayan model sunucuları için kullanışlıdır; aksi takdirde yanıt süresiz devam edebilir.
`LLM_MAX_REQUESTS` | Tek bir soru için modele gönderilebilecek maksimum istek sayısı. Varsayılan değer 15'tir. Bkz. [Soru başına sınırlar](../chat/#limits-per-question)
`LLM_MAX_TOKENS` | Tek bir soru için tüm isteklerin birlikte kullanabileceği maksimum belirteç sayısı (girdi ve çıktı). Varsayılan değer 200000'dir. Bkz. [Soru başına sınırlar](../chat/#limits-per-question)
`LLM_MAX_CONTEXT_LENGTH` | LLM'ye sağlanan aile ağacı bağlamı için karakter sınırı. Varsayılan değer 50000'dir.
`LLM_SYSTEM_PROMPT` | LLM sohbet asistanı için özel sistem istemi (v3.6.0+). Ayarlanmazsa varsayılan, soybilim için optimize edilmiş istem kullanılır.
`LLM_VISION` | Kullanıcıların sorularına görüntü ekleyip ekleyemeyeceğini belirten Boolean değer (v3.26.0+). Yalnızca model görüntüleri kabul ediyorsa etkinleştirin. Varsayılan değer `False`'tur. Bkz. [Sorulardaki görüntüler](../chat/#images-in-questions)
`LLM_ALLOW_WRITE_PROPOSALS` | Asistanın kullanıcıların inceleyip uygulaması için ağaçta değişiklik önerip öneremeyeceğini belirten Boolean değer (v3.26.0+). Varsayılan değer `False`'tur. Bkz. [Asistanın değişiklik önermesine izin verme](../chat/#letting-the-assistant-propose-changes)
`LLM_DOCS_URL` | Asistanın Gramps Web hakkındaki soruları yanıtlamak için okuduğu belge dizininin URL'si (v3.27.0+). Varsayılan değer `https://www.grampsweb.org/llms.txt`'dir. Belge aracını kapatmak için boş bir dize olarak ayarlayın. Bkz. [Gramps Web hakkındaki sorular](../chat/#questions-about-gramps-web)


## Örnek yapılandırma dosyası

Üretim için asgari bir yapılandırma dosyası şöyle görünebilir:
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
