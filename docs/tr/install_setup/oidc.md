---
title: OIDC Kimlik Doğrulaması
description: Kullanıcıların Google, Microsoft, Keycloak, Authentik veya Authelia gibi OpenID Connect sağlayıcılarıyla Gramps Web'e giriş yapmasını ve rol eşlemesini nasıl sağlayacağınızı açıklar.
---

Gramps Web, kullanıcıların harici kimlik sağlayıcılarını kullanarak giriş yapmasına olanak tanıyan OpenID Connect (OIDC) kimlik doğrulamasını destekler. Buna yerleşik Google ve Microsoft sağlayıcılarının yanı sıra Keycloak, Authentik ve Authelia gibi özel OIDC sağlayıcıları da dahildir.

:::caution[GitHub artık OIDC sağlayıcısı olarak desteklenmiyor]
Önceki bir sürümden kalan `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` ayarlarına sahipseniz bunları kaldırın; artık yok sayılırlar ve daha önce GitHub üzerinden giriş yapan kullanıcılar bu şekilde artık giriş yapamaz. GitHub, OpenID Connect sağlayıcısı değil, OAuth 2.0 sağlayıcısıdır ve Gramps Web'in kimlik için dayandığı claim'i hiçbir zaman döndürmemiştir; bu nedenle hiçbir zaman tamamen güvenilir olmamıştır.
:::

## Genel Bakış

OIDC kimlik doğrulaması şunları yapmanıza olanak tanır:

- Kullanıcı kimlik doğrulaması için harici kimlik sağlayıcıları kullanma
- Aynı anda birden fazla kimlik doğrulama sağlayıcısını destekleme
- OIDC gruplarını/rollerini Gramps Web kullanıcı rollerine eşleme
- Tek Oturum Açma (SSO) ve Tek Oturum Kapatma uygulama
- İsteğe bağlı olarak yerel kullanıcı adı/parola kimlik doğrulamasını devre dışı bırakma

## Yapılandırma

OIDC kimlik doğrulamasını etkinleştirmek için Gramps Web yapılandırma dosyanızda veya ortam değişkenlerinde uygun ayarları yapılandırmanız gerekir. Kullanılabilir OIDC ayarlarının tam listesi için [Sunucu Yapılandırması](../configuration/#settings-for-oidc-authentication) sayfasına bakın.

:::note
Ortam değişkenlerini kullanırken her ayar adının önüne `GRAMPSWEB_` eklemeniz gerektiğini unutmayın (örneğin, `GRAMPSWEB_OIDC_ENABLED`). Ayrıntılar için [Yapılandırma dosyası ve ortam değişkenleri karşılaştırması](../configuration/#configuration-file-vs-environment-variables) bölümüne bakın.
:::

### Yerleşik Sağlayıcılar

Gramps Web, popüler kimlik sağlayıcıları için yerleşik destek sunar. Bunları kullanmak için yalnızca istemci kimliği ve istemci gizli anahtarını sağlamanız gerekir:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` ve `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` ve `OIDC_MICROSOFT_CLIENT_SECRET`

Aynı anda birden fazla sağlayıcı yapılandırabilirsiniz. Sistem, yapılandırma değerlerine göre hangi sağlayıcıların kullanılabilir olduğunu otomatik olarak algılar.

:::tip[Microsoft: tek kiracılı dağıtımlar]
Yerleşik Microsoft sağlayıcısı, çok kiracılı `/common` uç noktasını kullanır ve tasarım gereği herhangi bir Microsoft hesabından gelen girişleri kabul eder. Yalnızca kendi kiracınızdaki kullanıcıların giriş yapmasına izin vermek istiyorsanız, bunun yerine kiracınıza özel issuer URL'siyle [özel OIDC sağlayıcısını](#custom-oidc-providers) kullanın. Bu yöntem issuer doğrulamasını etkin tutar ve girişleri ilgili kiracıyla sınırlar.
:::

### Özel OIDC Sağlayıcıları

Keycloak, Authentik, Authelia veya tek kiracılı bir Microsoft Entra kiracısı gibi özel OIDC sağlayıcıları için şu ayarları kullanın:

Key | Description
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

Gramps Web API 3.23'ten beri Gramps Web, yetkilendirme kodu akışı için [PKCE](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, `S256` yöntemi) desteği sunar. Pocket ID gibi bazı kimlik sağlayıcıları bir istemci için PKCE'yi *zorunlu* kılacak şekilde yapılandırılabilir ve PKCE kullanmayan girişleri reddeder. Gramps Web API'nin eski sürümleri PKCE'yi hiçbir zaman kullanmaz; bu nedenle böyle bir istemciyle yapılan girişler başarısız olur.

PKCE'nin kullanılıp kullanılmayacağı giriş sırasında şu şekilde belirlenir:

- `OIDC_PKCE` `True` olarak ayarlanmışsa PKCE kullanılır.
- `OIDC_PKCE` `False` olarak ayarlanmışsa sağlayıcı desteklese bile PKCE kullanılmaz.
- `OIDC_PKCE` ayarlanmamışsa veya ayarlanmış ancak boşsa, sağlayıcının discovery belgesinde (`/.well-known/openid-configuration`) `code_challenge_methods_supported` içinde `S256` listeleniyorsa PKCE kullanılır; aksi durumda kullanılmaz.

Çoğu kurulumda herhangi bir ayar yapmanız gerekmez. Sağlayıcınız PKCE gerektiriyor ancak discovery belgesinde `S256` bildirmiyorsa `OIDC_PKCE` değerini `True` olarak ayarlayın. Sağlayıcınız `S256` bildiriyor ancak bunu hatalı işliyorsa `False` olarak ayarlayın. Ortam değişkenlerinde Boolean değerler küçük harfle yazılmalıdır (`GRAMPSWEB_OIDC_PKCE=true`); ayrıntılar için [Yapılandırma](../configuration/) bölümüne bakın.

Yerleşik sağlayıcılar için karşılık gelen seçenekler `OIDC_GOOGLE_PKCE` ve `OIDC_MICROSOFT_PKCE` değerleridir.

PKCE kod doğrulayıcısı, sağlayıcıya yönlendirme ile geri çağırma arasındaki süreçte kullanıcının oturumunda tutulur; bu nedenle yönlendirme URI'lerinde değişiklik yapılması gerekmez.

### Birden Fazla Ağaç Kurulumları

Birden fazla ağaç bulunan bir sunucuda, Gramps Web hesabına zaten bağlı bir kimlikle giriş yapan kullanıcı, söz konusu hesabın ağacında oturum açar; bu nedenle normal giriş sayfası bu kullanıcı için çalışır.

OIDC kimliğiyle *yeni* bir hesap oluşturmak için Gramps Web'in hesabın hangi ağaca ait olması gerektiğini bilmesi gerekir. Bu nedenle yeni kullanıcıların ağacın kayıt bağlantısından (`/register/<tree_id>`, bkz. [Kayıt bağlantısı](../../administration/users/#registration-link-multi-tree-setup-only)) veya ağacın giriş sayfasından (`/login/<tree_id>`) başlaması gerekir. Her iki seçenek de yapılandırılmış sağlayıcıları sunar. Normal giriş sayfasından bilinmeyen bir kimlikle giriş yapılması reddedilir ve kayıt bağlantısını gösteren bir mesaj görüntülenir. Bu özellik Gramps Web API 3.25.3 ve Gramps Web 26.11.2 veya daha yeni bir sürüm gerektirir.

Arka planda giriş şu istekle başlar:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

Burada `tree`, yeni bir hesap oluşturulmadığı sürece isteğe bağlıdır. Var olmayan bir ağacın kimliğinin gönderilmesi girişin başarısız olmasına neden olur. Tek ağaçlı bir sunucuda `tree` isteğe bağlıdır; ancak gönderilirse yapılandırılmış `TREE` değeriyle eşleşmelidir.

Bir OIDC kimliği tam olarak bir Gramps Web hesabına bağlanır ve bu hesap da tam olarak bir ağaca aittir. Farklı bir ağaca giriş yapılmaya çalışılması, hesabın taşınması yerine başarısız olur. Sağlayıcıdaki tek bir kimliği birden fazla ağaçtaki hesaplara bağlamanın bir yolu yoktur; birden fazla ağaca erişmesi gereken kullanıcıların sağlayıcıda ayrı kimliklere (örneğin farklı kullanıcı adlarına veya hesaplara) sahip olması gerekir.

:::caution
İlişkili bir ağacı olmayan bir site yöneticisi hesabı (bkz. [yönetici hesabı oluşturma](../../administration/owner/)) OIDC üzerinden oluşturulamaz; çünkü OIDC girişiyle oluşturulan bir hesap her zaman bir ağaca ait olur. Bu tür hesapları yerel kullanıcı adı ve parolayla oluşturun.
:::

### Yerel Uygulamalar

Gramps Web için mobil uygulamalar gibi yerel uygulamalar, kullanıcının sistem tarayıcısında oturum açmasını ve sonucu uygulamanın bir `https` bağlantısında almasını sağlayabilir. Gramps Web API 3.26'dan beri bu özellik, bağlantı `OIDC_ALLOWED_REDIRECT_URIS` içinde listelenmişse çalışır; örneğin:

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

Eklenmesi gereken bağlantıyı uygulamanın belgelerinde bulabilirsiniz. Kimlik sağlayıcısında kayıtlı yönlendirme URI'leri aynı kalır.

## Gerekli Yönlendirme URI'leri

OIDC sağlayıcınızı yapılandırırken aşağıdaki yönlendirme URI'sini kaydetmeniz gerekir:

**Joker karakterleri destekleyen OIDC sağlayıcıları için (örneğin Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Burada `*` bir regex joker karakteridir. Sağlayıcınızın regex yorumlayıcısına bağlı olarak bu ifade `.*` veya benzeri bir biçimde de olabilir. Sağlayıcınız gerektiriyorsa regex'in etkin olduğundan emin olun (örneğin Authentik).

**Joker karakterleri desteklemeyen OIDC sağlayıcıları için (örneğin Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

Ağaç, birden fazla ağaç bulunan sunucularda bile yönlendirme URI'sinin bir parçası değildir; sağlayıcılar yönlendirme URI'sinin kayıtlı URI ile tam olarak eşleşmesini gerektirdiğinden ağaç bilgisi oturumda ayrı olarak taşınır.

## Rol Eşleme

Gramps Web, kimlik sağlayıcınızdaki OIDC gruplarını veya rollerini Gramps Web kullanıcı rollerine otomatik olarak eşleyebilir. Bu, kullanıcı izinlerini kimlik sağlayıcınızda merkezi olarak yönetmenizi sağlar. Rol eşleme, yerleşik veya özel tüm sağlayıcılarda aynı şekilde çalışır.

### Yapılandırma

Rol eşlemeyi yapılandırmak için şu ayarları kullanın:

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | Kullanıcının gruplarını/rollerini içeren OIDC token'ındaki claim adı. Varsayılanı `"groups"` değeridir. Noktalı yollar desteklenir; örneğin `realm_access.roles`.
`OIDC_GROUP_ADMIN` | OIDC sağlayıcınızdaki Gramps `"Admin"` rolüne eşlenen grup/rol adı
`OIDC_GROUP_OWNER` | OIDC sağlayıcınızdaki Gramps `"Owner"` rolüne eşlenen grup/rol adı
`OIDC_GROUP_EDITOR` | OIDC sağlayıcınızdaki Gramps `"Editor"` rolüne eşlenen grup/rol adı
`OIDC_GROUP_CONTRIBUTOR` | OIDC sağlayıcınızdaki Gramps `"Contributor"` rolüne eşlenen grup/rol adı
`OIDC_GROUP_MEMBER` | OIDC sağlayıcınızdaki Gramps `"Member"` rolüne eşlenen grup/rol adı
`OIDC_GROUP_GUEST` | OIDC sağlayıcınızdaki Gramps `"Guest"` rolüne eşlenen grup/rol adı

### Rol Eşleme Davranışı

Hiçbir `OIDC_GROUP_*` ayarı yapılandırılmamışsa rol eşleme kapalıdır ve roller Gramps Web'de manuel olarak yönetilir. Bu durumda yeni OIDC hesapları devre dışı oluşturulur ve mevcut bir sahip veya yönetici tarafından onaylanmaları gerekir (aşağıdaki [İlk Giriş ve Başlangıç Yapılandırması](#first-login-and-bootstrapping) bölümüne bakın).

Rol eşleme yapılandırıldıktan sonra her girişte:

- Rol claim'i mevcutsa ve kullanıcı eşlenmiş bir gruba üyeyse kullanıcıya karşılık gelen rol verilir.
- Rol claim'i mevcut ancak kullanıcı eşlenmiş hiçbir gruba üye değilse kullanıcının rolü devre dışı olarak ayarlanır. Bu bir hata değil, güvenli kapanma varsayılanıdır; Gramps Web tanımadığı bir grup için rol çıkaramaz.
- Rol claim'i token'da tamamen yoksa mevcut rol değiştirilmez; yeni bir hesap yine varsayılan olarak devre dışı oluşturulur.

:::caution[Google groups claim'i göndermez]
Google token'ları hiçbir zaman `groups` claim'i içermez. Bu nedenle rol eşleme etkinleştirildiğinde Google girişleri yukarıdaki "claim yok" durumuna girer: mevcut kullanıcılar rollerini korur, ancak yeni Google kullanıcıları devre dışı oluşturulur ve manuel olarak onaylanmaları gerekir. Rol eşlemeyi yalnızca başka bir sağlayıcı için etkinleştirmeden önce bunu göz önünde bulundurun; bu işlem mevcut Google kullanıcılarını kendi başına devre dışı bırakmaz.
:::

Microsoft Entra, uygulama rollerini ve grup üyeliklerini userinfo uç noktasından değil, yalnızca ID token'ında döndürür. Gramps Web, `OIDC_ROLE_CLAIM` değerinin diğer sağlayıcılarda olduğu gibi çalışması için ID token'ındaki claim'leri userinfo yanıtıyla birleştirir; her ikisinde de aynı claim varsa userinfo değeri önceliklidir.

## İlk Giriş ve Başlangıç Yapılandırması

OIDC üzerinden oluşturulan yeni hesaplar, rol eşleme kendilerine bir rol atamadıkça devre dışı başlar (yukarıya bakın). Yepyeni bir örnekte hiç kimse devre dışı bir hesabı onaylayamaz. Ayrıca `OIDC_DISABLE_LOCAL_AUTH` etkinse kullanılabilecek parola girişi de yoktur.

:::caution[İlk girişten önce sahip/yönetici grubu yapılandırın]
Bir kişi OIDC üzerinden ilk kez giriş yapmadan önce `OIDC_GROUP_OWNER` (veya `OIDC_GROUP_ADMIN`) değerini ayarlayın ve ilk kullanıcının sağlayıcıda bu gruba ait olduğundan emin olun. Aksi takdirde örnek OIDC üzerinden başlatılamaz.
:::

## Hesaplar ve Kullanıcı Adları

OIDC üzerinden oluşturulan hesaplara, hesap oluşturulurken bir kez atanan ve sonraki girişlerde hiç değiştirilmeyen bir kullanıcı adı verilir:

- Yerleşik sağlayıcılar: `<provider>_<claim value>`, örneğin `microsoft_alice@contoso.com`
- Özel sağlayıcı: claim değerinin kendisi, örneğin `alice`

Çakışma durumunda sayısal bir sonek eklenir. OIDC ile oluşturulan bir hesabın kullanıcı adını daha sonra yeniden adlandırmanın yolu yoktur; buna karşılık tam ad ve e-posta adresi her girişte yenilenir.

Bir OIDC girişi, e-posta adresi aynı olan mevcut bir yerel hesaba hiçbir zaman kendiliğinden bağlanmaz. Bu kasıtlıdır; hesapları e-posta üzerinden bağlamak hesap ele geçirme saldırılarına yol açabilir. Zaten yerel hesabı olan bir kullanıcı OIDC üzerinden ilk kez giriş yaptığında, sağlayıcıyı hesabına bağlamamışsa ikinci ve ayrı bir hesap oluşturulur.

Gramps Web API 3.24'ten beri kullanıcılar OIDC kimliklerini mevcut hesaplarına bağlayabilir, bunları listeleyebilir ve bağlantılarını kaldırabilir. Bu işlemler [Kullanıcı Ayarları > Bağlı giriş yöntemleri](../../user-guide/settings/#linked-sign-in-methods) altında yapılır. Bağlama işlemi yakın zamanda yapılmış bir giriş gerektirir ve kullanıcının kendi token'ıyla onaylanır; bu nedenle ön yüz API'den farklı bir origin üzerinde olsa da çalışır. Bir kimlik yalnızca bir hesaba ait olabilir. Kendi hesabına zaten sahip olan bir kimliği bağlamak için yöneticinin önce o hesabı silmesi gerekir (düzenlemeleri korunur, ancak revizyon geçmişinde artık adı gösterilmez). Son bağlı kimlik yalnızca hesabın mevcut parolasıyla bağlantısı kaldırılarak silinebilir; `OIDC_DISABLE_LOCAL_AUTH` ayarlanmışsa bağlantı hiçbir şekilde kaldırılamaz.

Sağlayıcıdan gelen e-posta adresleri yalnızca sağlayıcı bunları doğrulanmış olarak işaretlerse (veya `email_verified` claim'ini tamamen göndermezse) saklanır; aksi durumda giriş, e-posta adresi saklanmadan devam eder. E-posta adreslerinin benzersiz olması gerekmediğinden (Gramps Web API 3.22'den beri), başka bir hesap aynı adresi kullanıyor olsa bile adres saklanır.

## OIDC Oturum Kapatma

Gramps Web, OIDC sağlayıcıları için Tek Oturum Kapatma (SSO logout) desteği sunar. `GET /api/oidc/logout/`, sağlayıcının `end_session_endpoint` değerini arar ve bunu yanıtta `logout_url` olarak döndürür; kimlik sağlayıcısındaki oturumu gerçekten sonlandırmak için tarayıcıyı bu adrese yönlendiren Gramps Web ön yüzüdür. Sağlayıcının `end_session_endpoint` değeri yoksa `logout_url` `null` olur.

:::caution[Oturum kapatılırken token'lar iptal edilmez]
Oturum kapatmak yalnızca tarayıcı oturumunu sonlandırır; daha önce verilmiş bir Gramps Web token'ını iptal etmenin şu anda bir yolu yoktur. Token'lar, kullanıcı Gramps Web'de veya kimlik sağlayıcısında oturumu kapatmış olsa bile, süreleri dolana kadar (`JWT_ACCESS_TOKEN_EXPIRES`, erişim token'ları için varsayılan 15 dakika) geçerliliğini korur.
:::

## Sorun Giderme

Girişin durduğu noktadan başlayın ve ilgili dalı izleyin. Gramps Web, başarısız bir geri çağırmanın nedenini sunucu günlüğüne kaydeder (`OIDC callback error for provider` ifadesini arayın). Bu neden genellikle tarayıcıda gösterilen mesajdan daha açıklayıcıdır.

**1. Giriş düğmesi eksik mi?**

- `<BASE_URL>/api/oidc/config/` adresini kontrol edin. `enabled` değeri `false` veya `providers` boşsa OIDC yapılandırılmamıştır: `OIDC_ENABLED` `True` olmalı ve özel bir sağlayıcı için hem `OIDC_ISSUER` hem de `OIDC_CLIENT_ID` ayarlanmalıdır.
- Yerleşik bir sağlayıcı (Google, Microsoft), yalnızca istemci kimliği ve istemci gizli anahtarının ikisi de ayarlanmışsa kaydedilir.
- Başlangıçta sunucu günlüğünde `Could not load discovery document` ifadesini arayın. Bu, sunucunun `<issuer>/.well-known/openid-configuration` (veya `OIDC_OPENID_CONFIG_URL`) adresine erişemediği anlamına gelir. İlk kullanımda yeniden denenir; ancak Gramps Web kapsayıcısı issuer URL'sini yalnızca tarayıcınızın değil, kendisinin de çözümleyebilmesi ve erişebilmesi gerekir.

**2. Tarayıcı sağlayıcıya gönderildikten hemen sonra bir hata mı alıyor?**

Hata, siz giriş yapmadan önce kimlik sağlayıcısı tarafından gösterilir.

- *"redirect URI mismatch"* (veya benzeri): Sağlayıcıda kayıtlı yönlendirme URI'si şema, ana bilgisayar, bağlantı noktası ve sağlayıcı kimliği dahil olmak üzere tam olarak eşleşmelidir. [Gerekli Yönlendirme URI'leri](#required-redirect-uris) bölümüne bakın. URI'nin `BASE_URL` değerinden oluşturulduğunu unutmayın; yanlış bir `BASE_URL` yanlış yönlendirme URI'sine yol açar.
- *PKCE hatası* (örneğin `invalid_request`, "code challenge required" veya eksik bir `code_challenge` parametresi): sağlayıcı PKCE gerektiriyor ancak Gramps Web bunu göndermemiştir. Aşağıdaki [PKCE dalına](#pkce-branch) gidin.

**3. Sağlayıcı girişi kabul ediyor, ancak Gramps Web daha sonra hata mı gösteriyor?**

- *`mismatching_state` veya oturum ya da state'den söz eden hata*: tarayıcı, Gramps Web'in giriş başladığında ayarladığı oturum çerezini geri göndermemiştir. Bu çerez PKCE kod doğrulayıcısını da taşır. Tarayıcıdaki adresin `BASE_URL` ile (aynı şema ve ana bilgisayarla) eşleştiğinden, ters proxy'nin çerezleri ve özgün ana bilgisayar bilgisini ilettiğinden ve girişin aynı tarayıcı sekmesinde veya penceresinde başlatılıp tamamlandığından emin olun.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: temel nedeni görmek için sunucu günlüğünü kontrol edin. Yaygın nedenler arasında yanlış istemci gizli anahtarı, token'ların `iss` claim'iyle eşleşmeyen issuer URL'si ve sağlayıcının geri çağırmaya hata döndürmesi (örneğin aşağıda açıklanan PKCE) bulunur.
- *Çok fazla deneme*: giriş ve geri çağırma uç noktaları hız sınırlamasına tabidir (dakikada 5 istek). Bir dakika bekleyip yeniden deneyin.

**4. Giriş başarılı oluyor ancak "Account Under Review" mesajını mı görüyorsunuz veya hiçbir şey yapamıyor musunuz?**

Yeni hesaplar, rol eşleme bir rol atamadıkça devre dışı oluşturulur. [İlk Giriş ve Başlangıç Yapılandırması](#first-login-and-bootstrapping) ile [Rol Eşleme Davranışı](#role-mapping-behavior) bölümlerine bakın. Yönetici ayrıca hesabı Settings > Administration > Manage users bölümünden etkinleştirebilir.

### PKCE Dalı

Gramps Web, giriş başladığında PKCE kullanıp kullanmayacağına karar verir (bkz. [PKCE](#pkce)). Kurulumunuzda ne olduğunu öğrenmek için şu soruları sırayla yanıtlayın:

1. **`OIDC_PKCE` ayarlanmış mı?** (Yerleşik sağlayıcılar için `OIDC_GOOGLE_PKCE` veya `OIDC_MICROSOFT_PKCE`.)
    - `True`: PKCE kullanılır. 3. soruya geçin.
    - `False`: PKCE kasıtlı olarak kapatılmıştır ve sağlayıcının discovery belgesi yok sayılır. Sağlayıcınız PKCE gerektiriyorsa ayarı kaldırın veya `True` olarak ayarlayın.
    - Ayarlanmamış veya boş: 2. soruya geçin.
2. **Discovery belgesinde `S256` listeleniyor mu?** `<issuer>/.well-known/openid-configuration` adresini açın ve `code_challenge_methods_supported` içinde `S256` ifadesini arayın.
    - Evet: PKCE otomatik olarak kullanılır. 3. soruya geçin.
    - Hayır veya alan eksik: PKCE **kullanılmaz**. Sağlayıcınız gerektiriyorsa `OIDC_PKCE` değerini `True` olarak ayarlayın. Ayrıca sunucu günlüğünde `Could not check the provider for PKCE support` ifadesini arayın; bu ifade discovery belgesinin alınamadığı ve bu nedenle PKCE'nin kapalı bırakıldığı anlamına gelir.
3. **PKCE gerçekten gönderildi mi?** Bir giriş başlatın ve sağlayıcının giriş sayfasının adresine (veya tarayıcınızın ağ sekmesindeki ilk yönlendirmeye) bakın. Adreste `code_challenge=` ve `code_challenge_method=S256` bulunmalıdır.
    - Mevcut ancak giriş geri çağırmada hâlâ başarısız oluyorsa: sağlayıcı kod doğrulayıcısını reddetmiştir. Yönlendirme ile geri çağırma arasında oturum çerezi kaybolmuş olabilir (yukarıdaki 3. dala bakın) veya sağlayıcı `S256` desteklemiyor olabilir. Sağlayıcı PKCE gerektirmiyorsa `OIDC_PKCE` değerini `False` olarak ayarlayın.
    - Yoksa: yukarıdaki ayarlar uygulanmamıştır. Ortam değişkeninin doğru ön eke ve küçük harfli bir değere sahip olduğunu kontrol edin (örneğin Docker'da `GRAMPSWEB_OIDC_PKCE=true`; `True` Boolean olarak okunmaz), sunucuyu yeniden başlatın ve yapılandırmayı tekrar kontrol edin.

:::note
PKCE sağlayıcıda *isteğe bağlı* olarak etkinleştirilmişse veya hiç etkin değilse, Gramps Web'in challenge gönderip göndermemesinden bağımsız olarak girişler çalışır. Bu ayarı yalnızca PKCE kullanması *zorunlu* olacak şekilde yapılandırılmış sağlayıcılar (veya istemciler) önemli kılar.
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

Pocket ID'de `<BASE_URL>/api/oidc/callback/custom` yönlendirme URI'siyle bir OIDC istemcisi oluşturun (bkz. [Gerekli Yönlendirme URI'leri](#required-redirect-uris)). İstemci için "Require PKCE" seçeneğini etkinleştirirseniz Pocket ID discovery belgesinde PKCE desteğini bildirdiğinden ek bir Gramps Web yapılandırması gerekmez. Ardından şunları yapılandırın:

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Gramps Web için topluluk tarafından hazırlanmış bir OIDC kurulum kılavuzu [resmî Authelia belgeleme web sitesinde](https://www.authelia.com/integration/openid-connect/clients/gramps/) bulunmaktadır.

### Keycloak

Keycloak yapılandırmasının büyük bölümü varsayılan değerlerinde bırakılabilir (*Client → Create client → Client authentication ON*).
Birkaç istisna vardır:

1. **OpenID kapsamı** – `openid` kapsamı tüm Keycloak sürümlerinde varsayılan olarak dahil edilmeyebilir. Sorunları önlemek için kapsamı manuel olarak ekleyin: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Roller** – Roller istemci düzeyinde veya genel olarak realm düzeyinde atanabilir.

    * İstemci rollerini kullanıyorsanız `OIDC_ROLE_CLAIM` yapılandırma seçeneğini şu şekilde ayarlayın: `resource_access.[gramps-client-name].roles`
    * Rollerinin Gramps Web'de görünür olması için *Client Scopes* bölümüne (belirli istemcinin altındaki bölüme değil, en üst düzey bölüme) gidin ve şu adımları izleyin: *Roles → Mappers → client roles → Add to userinfo → ON.*
