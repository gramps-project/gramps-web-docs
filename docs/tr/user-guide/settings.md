---
title: Kullanıcı Ayarları
description: Gramps Web'de kendi hesabınızı, parolanızı, oturum açma yöntemlerinizi, dilinizi, temanızı ve aile ağacı tercihlerinizi nasıl değiştireceğinizi ve bir API belirteci alacağınızı açıklar.
---

Kullanıcı Ayarlarına, üst uygulama çubuğundaki kullanıcı simgesi ve ardından **Kullanıcı Ayarları** seçilerek erişilebilir. Sayfa, daraltılabilir bölümler halinde düzenlenmiştir. Aksi belirtilmedikçe değişiklikler hemen uygulanır.

:::note
Kullanıcı Ayarlarındaki değişiklikler yalnızca kendi hesabınızı etkiler. Ağacın tüm kullanıcılarını etkileyen ayarlar [Yönetim Ayarları](../../administration/settings/) bölümünden yönetilir.
:::

## Hesap

Profil bilgilerinizi, kimlik bilgilerinizi ve hesap güvenliğinizi kapsar.

### Kullanıcı bilgileri

**Kullanıcı adınızı** ve geçerli **kullanıcı rolünüzü** (ör. Misafir, Üye, Düzenleyici) gösterir. Bunlar salt okunurdur.

### E-posta adresini değiştirme

Hesabınızla ilişkilendirilmiş adresi güncellemek için yeni bir e-posta adresi girin ve **Gönder** seçeneğine tıklayın. E-posta adresi, parola sıfırlama ve (yapılandırılmışsa) bildirimler için kullanılır.

### Parolayı değiştirme

Geçerli parolanızı ve yeni bir parolayı girin, ardından **Gönder** seçeneğine tıklayın. Geçerli cihazda oturumunuz açık kalır; diğer cihazlardaki ve tarayıcılardaki oturumlarınız 15 dakika içinde sonlandırılır. Geçerli parolanızı unuttuysanız bunun yerine giriş sayfasındaki **Parolamı unuttum** bağlantısını kullanın.

Sunucu yalnızca harici bir sağlayıcı üzerinden oturum açmaya izin veriyorsa bu bölüm gizlenir (bkz. [OIDC kimlik doğrulaması](../../install_setup/oidc/)).

### Bağlı oturum açma yöntemleri

Sunucunuz tek oturum açma özelliği sunuyorsa (bkz. [OIDC kimlik doğrulaması](../../install_setup/oidc/)), Google veya kuruluşunuzun oturum açma sistemi gibi bir sağlayıcıdaki hesabı Gramps Web hesabınıza bağlayabilirsiniz. Daha sonra bu sağlayıcıyla oturum açabilir ve rolünüz ile düzenlemeleriniz korunarak mevcut hesabınıza erişebilirsiniz. Bu bölüm yalnızca tek oturum açma etkin olduğunda ve sunucu bağlamayı desteklediğinde (Gramps Web API 3.24 ve sonraki sürümler) görünür.

Bir hesabı bağlamak için **Şununla bağla** seçeneğine ve sağlayıcının adına tıklayın, sağlayıcıda oturum açın; ardından ayarlarınıza geri yönlendirilirsiniz. Yakın zamanda oturum açmadıysanız önce yeniden oturum açmanız istenir.

Bir sağlayıcı hesabı yalnızca bir Gramps Web hesabına bağlanabilir. "Bu oturum açma işlemi zaten başka bir hesaba bağlı" mesajını görüyorsanız hesap başka bir yere bağlıdır; örneğin bu sağlayıcıyla ilk kez oturum açtığınızda oluşturulmuş bir hesaba bağlı olabilir. Bir yönetici bu diğer hesabı silebilir; ardından hesabı kendi hesabınıza bağlayabilirsiniz.

Bir hesabın bağlantısını kaldırmak için **Bağlantıyı kaldır** seçeneğine tıklayın. Bu son bağlı oturum açma yönteminizse, sonrasında oturum açmaya devam edebilmeniz için parolanızı da girmeniz gerekir. Hesabınız tek oturum açma yoluyla oluşturulduysa ve hiç parola belirlemediyseniz önce giriş sayfasındaki **Parolamı unuttum** seçeneğini kullanarak bir parola belirleyin (bunun için sunucunun e-posta gönderebilmesi gerekir). Sunucu yalnızca bir sağlayıcı üzerinden oturum açmaya izin veriyorsa son bağlı hesabın bağlantısı kaldırılamaz.

## Görünüm

Cihazınızda kaydedilen görüntüleme tercihlerini denetler.

### Dil

Gramps Web arayüzü için dili seçin. Dil ayarı tarayıcının yerel depolama alanında saklanır ve yalnızca geçerli cihaza uygulanır.

### Tema

Şunlar arasından seçim yapın:

- **Sistem** – işletim sisteminin açık/koyu tercihini izler (varsayılan)
- **Açık** – her zaman açık temayı kullanır
- **Koyu** – her zaman koyu temayı kullanır

Tema ayarı tarayıcının yerel depolama alanında saklanır.

### Aile ağacı tercihleri

#### Varsayılan aile ağacı görünümü

[Aile Ağacı](../tree/) sayfasına gittiğinizde varsayılan olarak hangi grafik türünün açılacağını belirler. Seçenekler Ata Ağacı, Soy Ağacı, Kum Saati Grafiği, İlişki Grafiği, Yelpaze Grafiği ve Yaşam Süreleridir.

Bu tercih tarayıcının yerel depolama alanında saklanır.

## Geliştirici araçları

### API belirteci

Geçerli oturum belirtecinizi panoya kopyalar. Belirteç, REST API ile doğrudan kimlik doğrulamak için kullanılabilir; örneğin Gramps Web örneğinizde `/api/swagger-ui` adresinde sunulan etkileşimli Swagger kullanıcı arayüzünde.

Swagger kullanıcı arayüzünü yeni bir sekmede açmak ve oturumunuzu kullanılabilir durumda bulundurmak için **Swagger'ı başlat** seçeneğine tıklayın.

:::note
Oturum belirtecinin geçerlilik süresi kısadır. Swagger'da kullanmadan hemen önce kopyalayın; süresi dolabilir.
:::
