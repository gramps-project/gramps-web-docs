---
title: Kullanıcı Ayarları
description: Gramps Web'de kendi hesabınızı, parolanızı, oturum açma yöntemlerinizi, dilinizi, temanızı ve aile ağacı tercihlerinizi nasıl değiştireceğiniz ve bir API belirteci alacağınız.
---

Kullanıcı Ayarlarına üst uygulama çubuğundaki kullanıcı simgesinden, ardından **Kullanıcı Ayarları** seçilerek erişebilirsiniz. Sayfa, daraltılabilir bölümler halinde düzenlenmiştir. Aksi belirtilmedikçe değişiklikler hemen geçerli olur.

:::note
Kullanıcı Ayarlarındaki değişiklikler yalnızca kendi hesabınızı etkiler. Ağacın tüm kullanıcılarını etkileyen ayarlar [Yönetim Ayarları](../../administration/settings/) bölümünden yönetilir.
:::

## Hesap

Profil bilgilerinizi, kimlik bilgilerinizi ve hesap güvenliğinizi kapsar.

### Kullanıcı bilgileri

**Kullanıcı adınızı** ve mevcut **kullanıcı rolünüzü** (ör. Misafir, Üye, Düzenleyici) gösterir. Bunlar salt okunurdur.

### E-posta adresini değiştirme

Yeni bir e-posta adresi girin ve hesabınızla ilişkilendirilen adresi güncellemek için **Gönder** seçeneğine tıklayın. E-posta adresi, parola sıfırlama ve (yapılandırılmışsa) bildirimler için kullanılır.

### Parolayı değiştirme

Mevcut parolanızı ve yeni bir parolayı girin, ardından **Gönder** seçeneğine tıklayın. Mevcut cihazınızda oturumunuz açık kalır; diğer cihazlar ve tarayıcılardaki oturumlarınız 15 dakika içinde sona erer. Mevcut parolanızı unuttuysanız bunun yerine giriş sayfasındaki **Parolamı unuttum** bağlantısını kullanın.

Sunucu yalnızca harici bir sağlayıcı üzerinden oturum açmaya izin veriyorsa bu bölüm gizlenir (bkz. [OIDC kimlik doğrulaması](../../install_setup/oidc/)).

### Bağlı oturum açma yöntemleri

Sunucunuz çoklu oturum açma özelliği sunuyorsa (bkz. [OIDC kimlik doğrulaması](../../install_setup/oidc/)), Google veya kuruluşunuzun oturum açma sistemi gibi bir sağlayıcıdaki hesabı Gramps Web hesabınıza bağlayabilirsiniz. Böylece bu sağlayıcıyla oturum açabilir ve rolünüz ile düzenlemeleriniz korunarak mevcut hesabınıza erişebilirsiniz. Bu bölüm yalnızca çoklu oturum açma etkin olduğunda ve sunucu bağlamayı desteklediğinde (Gramps Web API 3.24 ve sonrası) görünür.

Bir hesabı bağlamak için **Şununla bağla** seçeneğine ve sağlayıcının adına tıklayın, sağlayıcıda oturum açın; ardından ayarlarınıza geri yönlendirilirsiniz. Yakın zamanda oturum açmadıysanız önce yeniden oturum açmanız istenir.

Bir sağlayıcı hesabı yalnızca bir Gramps Web hesabına bağlanabilir. “Bu oturum açma yöntemi zaten başka bir hesaba bağlı” mesajını görürseniz hesap başka bir yere, örneğin bu sağlayıcıyla ilk kez oturum açtığınızda oluşturulan bir hesaba bağlıdır. Bir yönetici bu diğer hesabı silebilir; ardından hesabı kendi hesabınıza bağlayabilirsiniz.

Bir hesabın bağlantısını kaldırmak için **Bağlantıyı kaldır** seçeneğine tıklayın. Bu son bağlı oturum açma yönteminizse, sonrasında yine oturum açabilmeniz için parolanızı da girmeniz gerekir. Hesabınız çoklu oturum açma yoluyla oluşturulduysa ve hiç parola belirlemediyseniz, önce bir parola belirlemek için giriş sayfasındaki **Parolamı unuttum** seçeneğini kullanın (bunun için sunucunun e-posta gönderebilmesi gerekir). Sunucu yalnızca bir sağlayıcı üzerinden oturum açmaya izin veriyorsa son bağlı hesabın bağlantısı kaldırılamaz.

## Görünüm

Cihazınızda kaydedilen görüntüleme tercihlerini denetler.

### Dil

Gramps Web arayüzü için dili seçin. Dil ayarı tarayıcının yerel depolama alanında saklanır ve yalnızca mevcut cihaz için geçerlidir.

### Tema

Şunlar arasında seçim yapın:

- **Sistem** – işletim sisteminin açık/koyu tercihini izler (varsayılan)
- **Açık** – her zaman açık temayı kullanır
- **Koyu** – her zaman koyu temayı kullanır

Tema ayarı tarayıcının yerel depolama alanında saklanır.

### Aile ağacı tercihleri

#### Varsayılan aile ağacı görünümü

[Aile Ağacı](../tree/) sayfasına gittiğinizde varsayılan olarak hangi grafik türünün açılacağını belirler. Seçenekler Atalar Ağacı, Torunlar Ağacı, Kum Saati Grafiği, İlişki Grafiği ve Yelpaze Grafiğidir.

Bu tercih tarayıcının yerel depolama alanında saklanır.

## Geliştirici araçları

### API belirteci

Mevcut oturum belirtecinizi panoya kopyalar. Belirteç, REST API'de doğrudan kimlik doğrulaması yapmak için, örneğin Gramps Web örneğiniz tarafından `/api/swagger-ui` adresinde sunulan etkileşimli Swagger kullanıcı arayüzünde kullanılabilir.

Swagger kullanıcı arayüzünü yeni bir sekmede açmak ve oturumunuzu zaten kullanılabilir durumda bulundurmak için **Swagger'ı başlat** seçeneğine tıklayın.

:::note
Oturum belirtecinin ömrü kısadır. Swagger'da kullanmadan hemen önce kopyalayın; süresi dolabilir.
:::
