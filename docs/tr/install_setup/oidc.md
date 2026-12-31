---
title: OIDC Kimlik Doğrulaması
description: Kullanıcıların Google, Microsoft, Keycloak, Authentik veya Authelia gibi OpenID Connect sağlayıcılarıyla Gramps Web'de oturum açmasına ve rollerin eşlenmesine olanak tanıma
---

Gramps Web, kullanıcıların harici kimlik sağlayıcılarını kullanarak oturum açmasına olanak tanıyan OpenID Connect (OIDC) kimlik doğrulamasını destekler. Buna yerleşik Google ve Microsoft sağlayıcılarının yanı sıra Keycloak, Authentik ve Authelia gibi özel OIDC sağlayıcıları da dahildir.

:::caution[OIDC sağlayıcısı olarak GitHub artık desteklenmiyor]
Daha önceki bir sürümden `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` ayarlarınız varsa bunları kaldırın – artık yok sayılırlar ve daha önce GitHub üzerinden oturum açmış kullanıcılar artık bu şekilde oturum açamaz. GitHub, OpenID Connect sağlayıcısı değil, bir OAuth 2.0 sağlayıcısıdır ve Gramps Web'in kimlik için dayandığı claim'i hiçbir zaman döndürmemiştir; bu nedenle hiçbir zaman tamamen güvenilir olmamıştır.
:::

## Genel Bakış

OIDC kimlik doğrulaması şunları yapmanıza olanak tanır:

- Kullanıcı kimlik doğrulaması için harici kimlik sağlayıcıları kullanma
- Aynı anda birden fazla kimlik doğrulama sağlayıcısını destekleme
- OIDC gruplarını/rollerini Gramps Web kullanıcı rollerine eşleme
- Single Sign-On (SSO) ve Single Sign-Out uygulama
- İsteğe bağlı olarak yerel kullanıcı adı/parola kimlik doğrulamasını devre dışı bırakma

## Yapılandırma

OIDC kimlik doğrulamasını etkinleştirmek için Gramps Web yapılandırma dosyanızda veya ortam değişkenlerinde uygun ayarları yapılandırmanız gerekir. Kullanılabilir OIDC ayarlarının tam listesi için [Sunucu Yapılandırması](../configuration/#settings-for-oidc-authentication) sayfasına bakın.

:::note
Ortam değişkenlerini kullanırken her ayar adının başına `GRAMPSWEB_` eklemeyi unutmayın (ör. `GRAMPSWEB_OIDC_ENABLED`). Ayrıntılar için [Yapılandırma dosyası ve ortam değişkenleri karşılaştırması](../configuration/#configuration-file-vs-environment-variables) bölümüne bakın.
:::

### Yerleşik Sağlayıcılar

Gramps Web, popüler kimlik sağlayıcıları için yerleşik destek sunar. Bunları kullanmak için yalnızca istemci kimliği ve istemci gizli anahtarını sağlamanız gerekir:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` ve `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` ve `OIDC_MICROSOFT_CLIENT_SECRET`

Birden fazla sağlayıcıyı aynı anda yapılandırabilirsiniz. Sistem, yapılandırma değerlerine göre hangi sağlayıcıların kullanılabilir olduğunu otomatik olarak algılar.

:::tip[Microsoft: tek kiracılı dağıtımlar]
Yerleşik Microsoft sağlayıcısı çok kiracılı `/common` uç noktasını kullanır ve tasarım gereği herhangi bir Microsoft hesabından gelen oturum açma işlemlerini kabul eder. Yalnızca kendi kiracınızdaki kullanıcıların oturum açmasına izin vermek istiyorsanız bunun yerine [özel OIDC sağlayıcısını](#custom-oidc-providers) kiracınıza özel issuer URL'siyle kullanın. Bu yöntem issuer doğrulamasını etkin tutar ve oturum açma işlemlerini bu kiracıyla sınırlar.
:::

### Özel OIDC Sağlayıcıları

Keycloak, Authentik, Authelia veya tek kiracılı bir Microsoft Entra kiracısı gibi özel OIDC sağlayıcıları için şu ayarları kullanın:

Anahtar | Açıklama
----|-------------
`OIDC_ENABLED` | OIDC kimlik doğrulamasının etkinleştirilip etkinleştirilmeyeceğini belirten Boolean değer. `True` olarak ayarlayın.
`OIDC_ISSUER` | Sağlayıcınızın issuer URL'si. Discovery bilgileri `<issuer>/.well-known/openid-configuration` adresinden alınır.
`OIDC_CLIENT_ID` | OIDC sağlayıcınızın istemci kimliği
`OIDC_CLIENT_SECRET` | OIDC sağlayıcınızın istemci gizli anahtarı
`OIDC_NAME` | Özel görünen ad (isteğe bağlı, varsayılanı `"OIDC"`)
`OIDC_SCOPES` | OAuth kapsamları (isteğe bağlı, varsayılanı `"openid email profile"`)
`OIDC_USERNAME_CLAIM` | Kullanıcı adını oluşturmak için kullanılan claim (isteğe bağlı, varsayılanı `"preferred_username"`)
`OIDC_PKCE` | PKCE kullanılıp kullanılmayacağı; [PKCE](#pkce) bölümüne bakın (isteğe bağlı, sağlayıcı destekliyorsa otomatik olarak etkinleştirilir)

### PKCE

Gramps Web API 3.23'ten itibaren Gramps Web, yetkilendirme kodu akışı için [PKCE](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, `S256` yöntemi) desteği sunar. Pocket ID gibi bazı kimlik sağlayıcıları bir istemci için PKCE'nin *zorunlu olacağı* şekilde yapılandırılabilir ve PKCE kullanmayan oturum açma işlemlerini reddeder. Gramps Web API'nin eski sürümleri PKCE'yi hiçbir zaman kullanmaz; bu nedenle böyle bir istemciyle oturum açma başarısız olur.

PKCE'nin kullanılıp kullanılmayacağı oturum açma sırasında şu şekilde belirlenir:

- `OIDC_PKCE` `True` olarak ayarlanırsa PKCE kullanılır.
- `OIDC_PKCE` `False` olarak ayarlanırsa sağlayıcı desteklese bile PKCE kullanılmaz.
- `OIDC_PKCE` ayarlanmamışsa veya ayarlanmış ancak boşsa PKCE, sağlayıcının discovery belgesinde (`/.well-known/openid-configuration`) `code_challenge_methods_supported` içinde `S256` listeleniyorsa kullanılır; aksi durumda kullanılmaz.

Çoğu kurulum için herhangi bir ayar yapmanız gerekmez. Sağlayıcınız PKCE gerektiriyor ancak discovery belgesinde `S256` bildirmiyorsa `OIDC_PKCE` değerini `True` olarak ayarlayın; sağlayıcınız `S256` bildiriyor ancak bunu hatalı işliyorsa `False` olarak ayarlayın. Ortam değişkenleri olarak Boolean değerler küçük harfle yazılmalıdır (`GRAMPSWEB_OIDC_PKCE=true`); ayrıntılar için [Yapılandırma](../configuration/) bölümüne bakın.

Yerleşik sağlayıcılar için karşılık gelen seçenekler `OIDC_GOOGLE_PKCE` ve `OIDC_MICROSOFT_PKCE` değerleridir.

PKCE kod doğrulayıcısı, sağlayıcıya yönlendirme ile geri çağırma arasındaki süreçte kullanıcının oturumunda tutulur; bu nedenle yönlendirme URI'lerinde herhangi bir değişiklik gerekmez.

### Birden Fazla Ağaç İçeren Kurulumlar

Birden fazla ağacın bulunduğu sunucuda, Gramps Web hesabına zaten bağlanmış bir kimlikle oturum açan kullanıcı, söz konusu hesabın ağacında oturum açar; bu nedenle standart oturum açma sayfası bu kullanıcı için çalışır.

Bir OIDC kimliğiyle *yeni* bir hesap oluşturmak için Gramps Web'in hesabın hangi ağaca ait olması gerektiğini bilmesi gerekir. Bu nedenle yeni kullanıcıların ağacın kayıt bağlantısından (`/register/<tree_id>`, [Kayıt bağlantısı](../../administration/users/#let-people-register-themselves) bölümüne bakın) veya ağacın oturum açma sayfasından (`/login/<tree_id>`) başlaması gerekir. Her iki seçenek de yapılandırılmış sağlayıcıları sunar. Standart oturum açma sayfasından bilinmeyen bir kimlikle oturum açma, kayıt bağlantısını gösteren bir mesajla reddedilir. Bunun için Gramps Web API 3.25.3 ve Gramps Web 26.11.2 veya daha yeni bir sürüm gerekir.

Arka planda oturum açma şu istekle başlar:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

Burada yeni bir hesap oluşturulmadığı sürece `tree` isteğe bağlıdır. Mevcut olmayan bir ağacın kimliğinin gönderilmesi oturum açma işleminin başarısız olmasına neden olur. Tek ağaçlı bir sunucuda `tree` isteğe bağlıdır; ancak verilirse yapılandırılmış `TREE` ile eşleşmelidir.

Bir OIDC kimliği tam olarak bir Gramps Web hesabına bağlanır; bu hesap da tam olarak bir ağaca aittir. Farklı bir ağaca karşı oturum açma, hesabı taşımak yerine başarısız olur. Sağlayıcıdaki tek bir kimliği birden fazla ağaçtaki hesaplara bağlamanın bir yolu yoktur; birden fazla ağaca erişmesi gereken kullanıcıların sağlayıcıda ayrı kimlikler kullanması gerekir (ör. farklı kullanıcı adları veya hesaplar).

:::caution
İlişkili bir ağacı olmayan site yöneticisi hesabı ([yönetici hesabı oluşturma](../../administration/owner/) bölümüne bakın) OIDC üzerinden oluşturulamaz; çünkü OIDC oturum açma işlemiyle oluşturulan hesap her zaman bir ağaca ait olur. Bu tür hesapları yerel kullanıcı adı ve parolayla oluşturun.
:::

### Yerel uygulamalar

Gramps Web için mobil uygulamalar gibi yerel uygulamalar, kullanıcının sistem tarayıcısında oturum açmasını ve sonucu uygulamanın `https` bağlantısında almasını sağlayabilir. Gramps Web API 3.26'dan itibaren bu işlem, bağlantı `OIDC_ALLOWED_REDIRECT_URIS` içinde listeleniyorsa çalışır; örneğin:

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

Eklenecek bağlantıyı uygulamanın belgeleri belirtir. Kimlik sağlayıcısında kayıtlı yönlendirme URI'leri aynı kalır.

## Gerekli Yönlendirme URI'leri

OIDC sağlayıcınızı yapılandırırken aşağıdaki yönlendirme URI'sini kaydetmeniz gerekir:

**Joker karakterleri destekleyen OIDC sağlayıcıları için: (ör. Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Burada `*` bir normal ifade joker karakteridir. Sağlayıcınızın normal ifade yorumlayıcısına bağlı olarak bu ifade `.*` veya benzeri de olabilir.
Sağlayıcınız gerektiriyorsa normal ifade özelliğinin etkin olduğundan emin olun (ör. Authentik).

**Joker karakterleri desteklemeyen OIDC sağlayıcıları için: (ör. Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

Ağaç, birden fazla ağaç içeren sunucularda bile yönlendirme URI'sinin hiçbir zaman parçası değildir; sağlayıcılar yönlendirme URI'sinin kayıtlı URI ile tam olarak eşleşmesini gerektirdiğinden ağaç bilgisi oturumda ayrı olarak taşınır.

## Rol Eşleme

Gramps Web, kimlik sağlayıcınızdaki OIDC gruplarını veya rollerini Gramps Web kullanıcı rollerine otomatik olarak eşleyebilir. Bu, kullanıcı izinlerini merkezi olarak kimlik sağlayıcınızda yönetmenizi sağlar. Rol eşleme, yerleşik veya özel tüm sağlayıcılar için aynı şekilde çalışır.

### Yapılandırma

Rol eşlemeyi yapılandırmak için şu ayarları kullanın:

Anahtar | Açıklama
----|-------------
`OIDC_ROLE_CLAIM` | Kullanıcının gruplarını/rollerini içeren OIDC token'ındaki claim adı. Varsayılanı `"groups"` değeridir. Noktalı yollar desteklenir; ör. `realm_access.roles`.
`OIDC_GROUP_ADMIN` | OIDC sağlayıcınızdaki Gramps "Admin" rolüne eşlenen grup/rol adı
`OIDC_GROUP_OWNER` | OIDC sağlayıcınızdaki Gramps "Owner" rolüne eşlenen grup/rol adı
`OIDC_GROUP_EDITOR` | OIDC sağlayıcınızdaki Gramps "Editor" rolüne eşlenen grup/rol adı
`OIDC_GROUP_CONTRIBUTOR` | OIDC sağlayıcınızdaki Gramps "Contributor" rolüne eşlenen grup/rol adı
`OIDC_GROUP_MEMBER` | OIDC sağlayıcınızdaki Gramps "Member" rolüne eşlenen grup/rol adı
`OIDC_GROUP_GUEST` | OIDC sağlayıcınızdaki Gramps "Guest" rolüne eşlenen grup/rol adı

### Rol Eşleme Davranışı

Hiçbir `OIDC_GROUP_*` ayarı yapılandırılmamışsa rol eşleme kapalıdır ve roller Gramps Web'de manuel olarak yönetilir; bu durumda yeni OIDC hesapları devre dışı olarak oluşturulur ve mevcut bir sahip veya yönetici tarafından onaylanmaları gerekir (aşağıdaki [İlk Oturum Açma ve Başlangıç Yapılandırması](#first-login-and-bootstrapping) bölümüne bakın).

Rol eşleme yapılandırıldıktan sonra her oturum açma işleminde:

- Rol claim'i mevcutsa ve kullanıcı eşlenmiş bir gruba üyeyse karşılık gelen rolü alır.
- Rol claim'i mevcutsa ancak kullanıcı eşlenmiş hiçbir gruba ait değilse rolü devre dışı olarak ayarlanır. Bu bir hata değil, güvenli kapanma varsayılanıdır – Gramps Web tanımadığı bir grup için rol çıkaramaz.
- Rol claim'i token'da tamamen yoksa mevcut rol değiştirilmez; yeni hesap yine varsayılan olarak devre dışı olur.

:::caution[Google groups claim'i göndermez]
Google token'ları hiçbir zaman `groups` claim'i içermez. Bu nedenle rol eşleme etkin olduğunda Google oturum açma işlemleri yukarıdaki "claim yok" durumuna girer: mevcut kullanıcılar rollerini korur, ancak yeni Google kullanıcıları devre dışı oluşturulur ve manuel olarak onaylanmaları gerekir. Rol eşlemeyi yalnızca başka bir sağlayıcı için etkinleştirmeden önce bunu göz önünde bulundurun – bu işlem mevcut Google kullanıcılarını tek başına devre dışı bırakmaz.
:::

Microsoft Entra, uygulama rollerini ve grup üyeliklerini userinfo uç noktasından değil, yalnızca ID token'ından döndürür. Gramps Web, `OIDC_ROLE_CLAIM` değerinin diğer sağlayıcılarda olduğu gibi çalışması için ID token'ının claim'lerini userinfo yanıtıyla birleştirir; her ikisinde de aynı claim varsa userinfo değeri önceliklidir.

## İlk Oturum Açma ve Başlangıç Yapılandırması

OIDC üzerinden oluşturulan yeni hesaplar, rol eşleme kendilerine bir rol atamadığı sürece devre dışı olarak başlar (yukarıya bakın). Yepyeni bir örnekte hiç kimse devre dışı bir hesabı onaylayamaz; `OIDC_DISABLE_LOCAL_AUTH` de etkinse kullanılabilecek parola ile oturum açma seçeneği de yoktur.

:::caution[İlk oturum açmadan önce sahip/yönetici grubu yapılandırın]
Bir kişi OIDC üzerinden ilk kez oturum açmadan önce `OIDC_GROUP_OWNER` (veya `OIDC_GROUP_ADMIN`) değerini ayarlayın ve ilk kullanıcının sağlayıcıda bu gruba ait olduğundan emin olun. Aksi takdirde örnek OIDC üzerinden hiç başlatılamaz.
:::

## Hesaplar ve Kullanıcı Adları

OIDC üzerinden oluşturulan hesaplara, hesap oluşturulurken bir kez atanan ve sonraki oturum açmalarda hiçbir zaman değişmeyen oluşturulmuş bir kullanıcı adı verilir:

- Yerleşik sağlayıcılar: `<provider>_<claim value>`, ör. `microsoft_alice@contoso.com`
- Özel sağlayıcı: claim değerinin kendisi, ör. `alice`

Çakışma durumunda sayısal bir sonek eklenir. OIDC ile oluşturulan bir hesabın kullanıcı adını sonradan yeniden adlandırmanın yolu yoktur; buna karşılık tam ad ve e-posta adresi her oturum açmada yenilenir.

Bir OIDC oturum açma işlemi, e-posta adresi aynı olan mevcut bir yerel hesaba bağlanmaz – bu kasıtlı bir davranıştır, çünkü hesapları e-posta üzerinden bağlamak hesap ele geçirme açığı oluşturur. Zaten yerel hesabı olan bir kullanıcı OIDC üzerinden ilk kez oturum açtığında, sağlayıcıyı hesabına önceden bağlamamışsa ikinci ve ayrı bir hesap elde eder.

Gramps Web API 3.24'ten itibaren kullanıcılar mevcut hesaplarına OIDC kimlikleri bağlayabilir, bunları listeleyebilir ve bağlantılarını kaldırabilir. Bu işlemler [Kullanıcı Ayarları > Bağlı oturum açma yöntemleri](../../user-guide/settings/#linked-sign-in-methods) altında yapılır. Bağlama işlemi yakın zamanda yapılmış bir oturum açmayı gerektirir ve kullanıcının kendi token'ıyla onaylanır; bu nedenle frontend API'den farklı bir origin'de olsa bile çalışır. Bir kimlik yalnızca bir hesaba ait olabilir; zaten kendi hesabı olan bir kimliği bağlamak için yöneticinin önce o hesabı silmesi gerekir (düzenlemeleri korunur, ancak revizyon geçmişinde adı artık görünmez). Son bağlı kimliğin bağlantısı yalnızca hesabın mevcut parolasıyla kaldırılabilir; `OIDC_DISABLE_LOCAL_AUTH` ayarlanmışsa bu işlem hiçbir şekilde yapılamaz.

Sağlayıcıdan gelen e-posta adresleri yalnızca sağlayıcı bunları doğrulanmış olarak işaretlerse (veya `email_verified` claim'ini tamamen çıkarırsa) saklanır; aksi durumda oturum açma işlemi e-posta adresi saklanmadan devam eder. E-posta adreslerinin benzersiz olması gerekmediğinden (Gramps Web API 3.22'den beri), başka bir hesap aynı adresi kullansa bile adres saklanır.

## OIDC Oturum Kapatma

Gramps Web, OIDC sağlayıcıları için Single Sign-Out (SSO oturum kapatma) desteği sunar. `GET /api/oidc/logout/`, sağlayıcının `end_session_endpoint` değerini arar ve bunu yanıtta `logout_url` olarak döndürür; kimlik sağlayıcısındaki oturumu gerçekten sonlandırmak için tarayıcıyı bu adrese yönlendiren Gramps Web frontend'idir. Sağlayıcının `end_session_endpoint` değeri yoksa `logout_url` `null` olur.

:::caution[Oturum kapatıldığında token'lar iptal edilmez]
Oturum kapatma yalnızca tarayıcı oturumunu sonlandırır; daha önce verilmiş bir Gramps Web token'ını iptal etmenin şu anda bir yolu yoktur. Token'lar, kullanıcı Gramps Web'de veya kimlik sağlayıcısında oturumu kapatmış olsa bile süreleri dolana kadar geçerli kalır (`JWT_ACCESS_TOKEN_EXPIRES`; erişim token'ları için varsayılan 15 dakika).
:::

## Sorun Giderme

Oturum açma işleminin durduğu noktadan başlayın ve ilgili dalı izleyin. Gramps Web başarısız bir geri çağırmanın nedenini günlüğe kaydeder (sunucu günlüğünde `OIDC callback error for provider` ifadesini arayın); bu neden genellikle tarayıcıda gösterilen mesajdan daha ayrıntılıdır.

**1. Oturum açma düğmesi eksik mi?**

- `<BASE_URL>/api/oidc/config/` adresini kontrol edin. `enabled` `false` ise veya `providers` boşsa OIDC yapılandırılmamıştır: `OIDC_ENABLED` `True` olmalıdır ve özel bir sağlayıcı için hem `OIDC_ISSUER` hem de `OIDC_CLIENT_ID` gerekir.
- Yerleşik bir sağlayıcı (Google, Microsoft) yalnızca hem istemci kimliği hem de istemci gizli anahtarı ayarlanmışsa kaydedilir.
- Başlangıçta sunucu günlüğünde `Could not load discovery document` ifadesini arayın. Bu, sunucunun `<issuer>/.well-known/openid-configuration` (veya `OIDC_OPENID_CONFIG_URL`) adresine ulaşamadığı anlamına gelir. Sunucu ilk kullanımda yeniden dener; ancak Gramps Web container'ının issuer URL'sini yalnızca tarayıcınızın değil, kendisinin de çözümleyebilmesi ve erişebilmesi gerekir.

**2. Tarayıcı sağlayıcıya gönderildikten hemen sonra hata mı alıyor?**

Hata, siz oturum açmadan önce kimlik sağlayıcısı tarafından gösterilir.

- *"redirect URI mismatch"* (veya benzeri): sağlayıcıda kayıtlı yönlendirme URI'si şema, ana makine, port ve sağlayıcı kimliği dahil olmak üzere tam olarak eşleşmelidir. [Gerekli Yönlendirme URI'leri](#required-redirect-uris) bölümüne bakın. Bunun `BASE_URL` değerinden oluşturulduğunu unutmayın; yanlış bir `BASE_URL` yanlış bir yönlendirme URI'si oluşturur.
- *PKCE hatası* (örneğin `invalid_request`, "code challenge required" veya eksik `code_challenge` parametresi): sağlayıcı PKCE gerektiriyor ancak Gramps Web bunu göndermemiştir. Aşağıdaki [PKCE dalına](#pkce-branch) gidin.

**3. Sağlayıcı oturum açmayı kabul ediyor ancak Gramps Web daha sonra hata mı gösteriyor?**

- *`mismatching_state` veya hata oturumdan ya da state'ten bahsediyorsa*: tarayıcı, oturum açma başladığında Gramps Web'in ayarladığı oturum çerezini geri göndermemiştir. Bu çerez PKCE kod doğrulayıcısını da taşır. Tarayıcıdaki adresin `BASE_URL` ile (aynı şema ve ana makine) eşleştiğinden, reverse proxy'nin çerezleri ve özgün ana makineyi aktardığından ve oturum açma işleminin aynı tarayıcı sekmesinde veya penceresinde başlatılıp tamamlandığından emin olun.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: temel nedeni sunucu günlüğünde kontrol edin. Yaygın nedenler yanlış istemci gizli anahtarı, token'ların `iss` claim'iyle eşleşmeyen issuer URL'si ve sağlayıcının geri çağırmaya bir hata döndürmesidir (ör. aşağıda açıklanan PKCE).
- *Çok fazla deneme*: oturum açma ve geri çağırma uç noktaları hız sınırlamasına tabidir (dakikada 5 istek). Bir dakika bekleyip yeniden deneyin.

**4. Oturum açma başarılı oluyor ancak "Account Under Review" mesajını mı görüyorsunuz veya hiçbir şey yapamıyor musunuz?**

Rol eşleme bir rol atamadığı sürece yeni hesaplar devre dışı oluşturulur. [İlk Oturum Açma ve Başlangıç Yapılandırması](#first-login-and-bootstrapping) ve [Rol Eşleme Davranışı](#role-mapping-behavior) bölümlerine bakın. Yönetici ayrıca hesabı Settings > Administration > Manage users altında etkinleştirebilir.

### PKCE dalı

Gramps Web, oturum açma başladığında PKCE kullanıp kullanmayacağına karar verir ([PKCE](#pkce) bölümüne bakın). Kurulumunuzda ne olduğunu öğrenmek için şu soruları sırayla yanıtlayın:

1. **`OIDC_PKCE` ayarlanmış mı?** (Yerleşik sağlayıcılar için `OIDC_GOOGLE_PKCE` veya `OIDC_MICROSOFT_PKCE`.)
    - `True`: PKCE kullanılır. 3. soruya geçin.
    - `False`: PKCE kasıtlı olarak kapalıdır ve sağlayıcının discovery belgesi yok sayılır. Sağlayıcınız PKCE gerektiriyorsa ayarı kaldırın veya `True` olarak ayarlayın.
    - Ayarlanmamış veya boş: 2. soruya geçin.
2. **Discovery belgesi `S256` değerini listeliyor mu?** `<issuer>/.well-known/openid-configuration` adresini açın ve `code_challenge_methods_supported` içinde `S256` değerini arayın.
    - Evet: PKCE otomatik olarak kullanılır. 3. soruya geçin.
    - Hayır veya alan eksik: PKCE **kullanılmaz**. Sağlayıcınız gerektiriyorsa `OIDC_PKCE` değerini `True` olarak ayarlayın. Ayrıca sunucu günlüğünde `Could not check the provider for PKCE support` ifadesini kontrol edin; bu, discovery belgesinin alınamadığı ve bu nedenle PKCE'nin kapalı bırakıldığı anlamına gelir.
3. **PKCE gerçekten gönderildi mi?** Bir oturum açma işlemi başlatın ve sağlayıcının oturum açma sayfasının adresine (veya tarayıcınızın ağ sekmesindeki ilk yönlendirmeye) bakın. Adreste `code_challenge=` ve `code_challenge_method=S256` bulunmalıdır.
    - Mevcut ancak geri çağırmada oturum açma yine de başarısız oluyorsa: sağlayıcı kod doğrulayıcısını reddetmiştir. Yönlendirme ile geri çağırma arasında oturum çerezi kaybolmuş olabilir (yukarıdaki 3. dala bakın) veya sağlayıcı `S256` desteklemiyor olabilir; sağlayıcı PKCE gerektirmiyorsa `OIDC_PKCE` değerini `False` olarak ayarlayın.
    - Yoksa: yukarıdaki ayarlar uygulanmamıştır. Ortam değişkeninin doğru ön eke ve küçük harfli bir değere sahip olduğunu kontrol edin (örneğin Docker'da `GRAMPSWEB_OIDC_PKCE=true`; `True` bir Boolean olarak okunmaz), sunucuyu yeniden başlatın ve yapılandırmayı tekrar kontrol edin.

:::note
Sağlayıcıda PKCE *isteğe bağlı* olarak etkinse veya hiç etkin değilse Gramps Web'in challenge gönderip göndermemesinden bağımsız olarak oturum açma işlemleri çalışır. Yalnızca PKCE gerektirecek şekilde yapılandırılmış sağlayıcılar (veya istemciler) bu ayarın önemli olmasına neden olur.
:::

## Örnek Yapılandırmalar

### Özel OIDC Sağlayıcısı (Keycloak)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom OIDC Configuration
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Family SSO"
OIDC_SCOPES="openid email profile"
OIDC_AUTO_REDIRECT=True  # Optional: automatically redirect to SSO login
OIDC_DISABLE_LOCAL_AUTH=True  # Optional: disable username/password login

# Optional: Role mapping from OIDC groups to Gramps roles
OIDC_ROLE_CLAIM="groups"  # or "roles" depending on your provider
OIDC_GROUP_ADMIN="gramps-admins"
OIDC_GROUP_EDITOR="gramps-editors"
OIDC_GROUP_MEMBER="gramps-members"

EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Use implicit SSL for port 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # your SMTP password
DEFAULT_FROM_EMAIL="gramps@example.com"
```

### Yerleşik Sağlayıcı (Google)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Birden Fazla Sağlayıcı

Birden fazla OIDC sağlayıcısını aynı anda etkinleştirebilirsiniz:

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom provider
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Company SSO"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Microsoft OAuth
OIDC_MICROSOFT_CLIENT_ID="your-microsoft-client-id"
OIDC_MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"
```

### Pocket ID

Pocket ID'de yönlendirme URI'si `<BASE_URL>/api/oidc/callback/custom` olan bir OIDC istemcisi oluşturun ([Gerekli Yönlendirme URI'leri](#required-redirect-uris) bölümüne bakın). İstemci için "Require PKCE" seçeneğini etkinleştirirseniz Pocket ID discovery belgesinde PKCE desteğini bildirdiğinden ek bir Gramps Web yapılandırması gerekmez. Ardından şu ayarları yapılandırın:

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Gramps Web için topluluk tarafından hazırlanmış bir OIDC kurulum kılavuzu [resmî Authelia belgeleri web sitesinde](https://www.authelia.com/integration/openid-connect/clients/gramps/) mevcuttur.

### Keycloak

Keycloak yapılandırmasının çoğu varsayılan değerlerinde bırakılabilir (*Client → Create client → Client authentication ON*).
Birkaç istisna vardır:

1. **OpenID kapsamı** – `openid` kapsamı tüm Keycloak sürümlerinde varsayılan olarak dahil değildir. Sorunları önlemek için bunu manuel olarak ekleyin: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Roller** – Roller istemci düzeyinde veya genel olarak realm başına atanabilir.

    * İstemci rolleri kullanıyorsanız `OIDC_ROLE_CLAIM` yapılandırma seçeneğini şu şekilde ayarlayın: `resource_access.[gramps-client-name].roles`
    * Rolleri Gramps için görünür hale getirmek üzere *Client Scopes* (belirli istemcinin altındaki bölüm değil, en üst düzey bölüm) kısmına gidin ve ardından şu yolu izleyin: *Roles → Mappers → client roles → Add to userinfo → ON.*
