---
title: Kullanıcı Ayarları
description: Gramps Web'de kendi hesabınızı, parolanızı, oturum açma yöntemlerinizi, dilinizi, temanızı ve soy ağacı tercihlerinizi nasıl değiştireceğiniz ve bir API belirtecini nasıl alacağınız.
---

Kullanıcı Ayarlarına üst uygulama çubuğundaki kullanıcı simgesinden, ardından **Kullanıcı Ayarları** seçilerek erişilebilir. Sayfa, daraltılabilir bölümler halinde düzenlenmiştir. Aksi belirtilmedikçe değişiklikler hemen uygulanır.

:::note
Kullanıcı Ayarlarındaki değişiklikler yalnızca kendi hesabınızı etkiler. Ağacın tüm kullanıcılarını etkileyen ayarlar [Yönetim Ayarları](../../administration/settings/) bölümünden yönetilir.
:::

## Hesap

Profil bilgilerinizi, kimlik bilgilerinizi ve hesap güvenliğinizi kapsar.

### Kullanıcı bilgileri

**Kullanıcı adınızı** ve mevcut **kullanıcı rolünüzü** (ör. Misafir, Üye, Düzenleyici) gösterir. Bunlar salt okunurdur.

### E-posta adresini değiştirme

Yeni bir e-posta adresi girin ve hesabınızla ilişkilendirilen adresi güncellemek için **Gönder** seçeneğine tıklayın. E-posta adresi, parola sıfırlamaları ve (yapılandırılmışsa) bildirimler için kullanılır.

### Parolayı değiştirme

Mevcut parolanızı ve yeni parolanızı girin, ardından **Gönder** seçeneğine tıklayın. Mevcut cihazda oturumunuz açık kalır; diğer cihazlardaki ve tarayıcılardaki oturumlarınız 15 dakika içinde sona erer. Mevcut parolanızı unuttuysanız bunun yerine giriş sayfasındaki **Parolamı unuttum** bağlantısını kullanın.

Sunucu yalnızca harici bir sağlayıcı üzerinden oturum açmaya izin veriyorsa bu bölüm gizlenir ([OIDC kimlik doğrulaması](../../install_setup/oidc/) bölümüne bakın).

### Bağlantılı oturum açma yöntemleri

Sunucunuz tek oturum açma özelliği sunuyorsa ([OIDC kimlik doğrulaması](../../install_setup/oidc/) bölümüne bakın), Google veya kuruluşunuzun giriş sistemi gibi bir sağlayıcıdaki hesabı Gramps Web hesabınıza bağlayabilirsiniz. Daha sonra bu sağlayıcıyla oturum açabilir ve mevcut hesabınıza, rolünüz ve yaptığınız düzenlemeler korunarak erişebilirsiniz. Bu bölüm yalnızca tek oturum açma etkin olduğunda ve sunucu bağlantıyı desteklediğinde görünür (Gramps Web API 3.24 ve sonrası).

Bir hesabı bağlamak için **Şununla bağlan:** seçeneğine ve sağlayıcının adına tıklayın, sağlayıcıda oturum açın; ardından ayarlarınıza geri yönlendirilirsiniz. Yakın zamanda oturum açmadıysanız önce yeniden oturum açmanız istenir.

Bir sağlayıcı hesabı yalnızca bir Gramps Web hesabına bağlanabilir. “Bu oturum açma zaten başka bir hesaba bağlı” ifadesini görüyorsanız bağlantı başka bir yerde, örneğin o sağlayıcıyla ilk kez oturum açtığınızda oluşturulan bir hesaptadır. Bir yönetici bu diğer hesabı silebilir; ardından hesabı kendi hesabınıza bağlayabilirsiniz.

Bir hesabın bağlantısını kaldırmak için **Bağlantıyı kaldır** seçeneğine tıklayın. Bu son bağlantılı oturum açma yönteminizse, daha sonra yeniden oturum açabilmeniz için parolanızı da girmeniz gerekir. Hesabınız tek oturum açma yoluyla oluşturulduysa ve hiç parola belirlemediyseniz, önce parola belirlemek için giriş sayfasındaki **Parolamı unuttum** seçeneğini kullanın (bunun için sunucunun e-posta gönderebilmesi gerekir). Sunucu yalnızca bir sağlayıcı üzerinden oturum açmaya izin veriyorsa son bağlantılı hesabın bağlantısı kaldırılamaz.

## Görünüm

Cihazınızda kaydedilen görüntüleme tercihlerini denetler.

### Dil

Gramps Web arayüzü için dili seçin. Dil ayarı tarayıcının yerel depolama alanında saklanır ve yalnızca mevcut cihaz için geçerlidir.

### Tema

Şunlar arasından seçim yapın:

- **Sistem** – işletim sisteminin açık/koyu tercihini izler (varsayılan)
- **Açık** – her zaman açık temayı kullanır
- **Koyu** – her zaman koyu temayı kullanır

Tema ayarı tarayıcının yerel depolama alanında saklanır.

### Soy ağacı tercihleri

#### Varsayılan soy ağacı görünümü

[Soy Ağacı](../tree/) sayfasına gittiğinizde varsayılan olarak hangi grafik türünün açılacağını belirler. Seçenekler Atalar Ağacı, Torunlar Ağacı, Kum Saati Grafiği, İlişki Grafiği, Yelpaze Grafiği ve Yaşam Süreleridir.

Bu tercih tarayıcının yerel depolama alanında saklanır.

## Eklentiler

Ağacınızın sahibi [eklentiler](../../administration/plugins/) yüklediyse bunlar **Ayarlar > Eklentiler** altında listelenir. Bir eklenti, her tarayıcıda ayrı ayrı **Yükle** seçeneğini etkinleştirmenizin ardından yalnızca sizin için çalışır. Daha sonra sizin görebildiğiniz ve değiştirebildiğiniz her şeyi görebilir ve değiştirebilir.

## Geliştirici araçları

### API belirteci

Mevcut oturum belirtecinizi panoya kopyalar. Belirteç, REST API'de doğrudan kimlik doğrulaması yapmak için, örneğin Gramps Web örneğinizde `/api/swagger-ui` adresinde sunulan etkileşimli Swagger kullanıcı arayüzünde kullanılabilir.

Swagger kullanıcı arayüzünü yeni bir sekmede açmak ve oturumunuzu kullanılabilir durumda bulundurmak için **Swagger'ı başlat** seçeneğine tıklayın.

:::note
Oturum belirtecinin ömrü kısadır. Swagger'da kullanmadan hemen önce kopyalayın; süresi dolabilir.
:::
