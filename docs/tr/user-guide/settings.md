---
title: Kullanıcı Ayarları
description: Gramps Web'de kendi hesabınızı, parolanızı, oturum açma yöntemlerinizi, dilinizi, temanızı ve aile ağacı tercihlerinizi nasıl değiştireceğinizi ve bir API belirteci alacağınızı açıklar.
---

Kullanıcı Ayarlarına, üst uygulama çubuğundaki kullanıcı simgesine ve ardından **Kullanıcı Ayarları** seçeneğine tıklayarak erişebilirsiniz. Sayfa, daraltılabilir bölümler halinde düzenlenmiştir. Aksi belirtilmedikçe değişiklikler hemen uygulanır.

:::note
Kullanıcı Ayarlarındaki değişiklikler yalnızca kendi hesabınızı etkiler. Ağacın tüm kullanıcılarını etkileyen ayarlar [Yönetim Ayarları](../../administration/settings/) bölümünden yönetilir.
:::

## Hesap

Profil bilgilerinizi, kimlik bilgilerinizi ve hesap güvenliğinizi kapsar.

### Kullanıcı bilgileri

**Kullanıcı adınızı** ve geçerli **kullanıcı rolünüzü** (ör. Misafir, Üye, Düzenleyici) gösterir. Bunlar salt okunurdur.

### E-posta adresini değiştirme

Yeni bir e-posta adresi girin ve hesabınızla ilişkilendirilen adresi güncellemek için **Gönder** seçeneğine tıklayın. E-posta adresi, parola sıfırlama ve (yapılandırılmışsa) bildirimler için kullanılır.

### Parolayı değiştirme

Geçerli parolanızı ve yeni bir parola girin, ardından **Gönder** seçeneğine tıklayın. Mevcut cihazda oturumunuz açık kalır; diğer cihazlardaki ve tarayıcılardaki oturumlarınız 15 dakika içinde sona erer. Geçerli parolanızı unuttuysanız bunun yerine oturum açma sayfasındaki **Parolamı unuttum** bağlantısını kullanın.

Sunucu yalnızca harici bir sağlayıcı üzerinden oturum açmaya izin veriyorsa bu bölüm gizlenir (bkz. [OIDC kimlik doğrulaması](../../install_setup/oidc/)).

### Bağlı oturum açma yöntemleri

Sunucunuz tek oturum açma (bkz. [OIDC kimlik doğrulaması](../../install_setup/oidc/)) özelliği sunuyorsa Google veya kuruluşunuzun oturum açma sistemi gibi bir sağlayıcıdaki hesabı Gramps Web hesabınıza bağlayabilirsiniz. Böylece bu sağlayıcıyla oturum açabilir ve rolünüz ile yaptığınız düzenlemeler korunarak mevcut hesabınıza yönlendirilebilirsiniz. Bu bölüm yalnızca tek oturum açma etkin olduğunda ve sunucu bağlamayı desteklediğinde (Gramps Web API 3.24 ve sonrası) görünür.

Bir hesabı bağlamak için **Şununla bağla** seçeneğine ve sağlayıcının adına tıklayın, sağlayıcıda oturum açın; ardından ayarlarınıza geri yönlendirilirsiniz. Yakın zamanda oturum açmadıysanız önce yeniden oturum açmanız istenir.

Bir sağlayıcı hesabı yalnızca bir Gramps Web hesabına bağlanabilir. "Bu oturum açma zaten başka bir hesaba bağlı" mesajını görürseniz hesap başka bir yere bağlıdır; örneğin sağlayıcıyla ilk kez oturum açtığınızda oluşturulan bir hesaba bağlı olabilir. Bir yönetici bu diğer hesabı silebilir; ardından hesabı kendi hesabınıza bağlayabilirsiniz.

Bir hesabın bağlantısını kaldırmak için **Bağlantıyı kaldır** seçeneğine tıklayın. Bu son bağlı oturum açma yönteminizse, sonrasında yine oturum açabilmeniz için parolanızı da girmeniz gerekir. Hesabınız tek oturum açma yoluyla oluşturulduysa ve hiç parola belirlemediyseniz önce oturum açma sayfasındaki **Parolamı unuttum** seçeneğini kullanarak bir parola belirleyin (bunun için sunucunun e-posta gönderebilmesi gerekir). Sunucu yalnızca bir sağlayıcı üzerinden oturum açmaya izin veriyorsa son bağlı hesabın bağlantısı kaldırılamaz.

### Erişim belirteçleri

Örneğin bilgisayarlarınızın her birindeki [Gramps Web Sync eklentisi](../../administration/sync/) gibi diğer uygulamalara hesabınıza sınırlı erişim sağlayan belirteçleri listeler. Bir cihazı kaybederseniz veya bir uygulamayı artık kullanmıyorsanız erişimini sonlandırmak için **İptal et** seçeneğine tıklayın.

## Görünüm

Cihazınıza kaydedilen görüntüleme tercihlerini denetler.

### Dil

Gramps Web arayüzünün dilini seçin. Dil ayarı tarayıcının yerel depolama alanında saklanır ve yalnızca mevcut cihaz için geçerlidir.

### Tarih biçimi

Tarihlerin nasıl görüntüleneceğini seçin (Gramps Web API 3.27 veya sonrası). Kullanılabilir biçimler dile bağlıdır; bu nedenle dilin değiştirilmesi biçimi varsayılan `YYYY-MM-DD` değerine sıfırlar. Adres tarihleri gibi bazı tarihler her zaman varsayılan biçimde gösterilir.

Dil gibi tarih biçimi de yalnızca mevcut cihaz için geçerlidir.

### Tema

Şunlar arasından seçim yapın:

- **Sistem** – işletim sisteminin açık/koyu tercihini izler (varsayılan)
- **Açık** – her zaman açık temayı kullanır
- **Koyu** – her zaman koyu temayı kullanır

Tema ayarı tarayıcının yerel depolama alanında saklanır.

### Aile ağacı tercihleri

#### Varsayılan aile ağacı görünümü

[Aile Ağacı](../tree/) sayfasına gittiğinizde varsayılan olarak hangi grafik türünün açılacağını belirler. Seçenekler Atalar Ağacı, Soy Ağacı, Kum Saati Grafiği, İlişki Grafiği, Yelpaze Grafiği ve Yaşam Süreleridir.

Bu tercih tarayıcının yerel depolama alanında saklanır.

## Eklentiler

Ağacınızın sahibi [eklentiler](../../administration/plugins/) yüklediyse bunlar **Ayarlar > Eklentiler** altında listelenir. Bir eklenti, her tarayıcıda ayrı ayrı **Yükle** seçeneğini etkinleştirmenizden sonra yalnızca sizin için çalışır. Ardından sizin görebildiğiniz ve değiştirebildiğiniz her şeyi görebilir ve değiştirebilir.

## Geliştirici araçları

### API belirteci

Mevcut oturum belirtecinizi panoya kopyalar. Belirteç, REST API'ye doğrudan kimlik doğrulaması yapmak için kullanılabilir; örneğin Gramps Web örneğinizde `/api/swagger-ui` adresinde sunulan etkileşimli Swagger kullanıcı arayüzünde.

Swagger kullanıcı arayüzünü yeni bir sekmede açmak ve oturumunuzu kullanılabilir durumda tutmak için **Swagger'ı başlat** seçeneğine tıklayın.

:::note
Oturum belirteci kısa ömürlüdür. Swagger'da kullanmadan hemen önce kopyalayın; süresi dolabilir.
:::
