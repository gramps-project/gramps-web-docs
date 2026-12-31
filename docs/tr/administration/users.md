---
title: Kullanıcıları Yönetme
description: Gramps Web'de ağaç sahiplerinin kullanıcı hesaplarını davet etme, görüntüleme, düzenleme, silme ve dışa aktarmanın yanı sıra rollerini ve yapay zekâ sohbeti izinlerini ayarlama.
---

Kullanıcı yönetimi arayüzüne **Ayarlar > Kullanıcıları Yönet** (üst uygulama çubuğundaki kullanıcı simgesi) üzerinden erişebilirsiniz. Bu arayüz yalnızca Sahip veya Yönetici rolüne sahip kullanıcılar tarafından kullanılabilir.

## Kullanıcı rolleri

Kullanılabilir kullanıcı rolleri ve izinlerinin tam açıklaması için [Kullanıcı sistemi](../../install_setup/users/) sayfasına bakın. Konuklar ile üyeler arasındaki temel fark, konukların [özel kayıtları](../../user-guide/privacy/) görememesidir; bu nedenle rolü, hangi kayıtları özel olarak işaretlediğinizle birlikte seçin.

## Kullanıcıları görüntüleme ve filtreleme

Henüz oturum açamayan hesaplar **Bekleyen hesaplar** altında ayrı olarak listelenir: *onaylanmamış* kullanıcılar e-posta adreslerini onaylamamış, *devre dışı* kullanıcılar ise sizin [onlara bir rol vermenizi](#edit-a-user) beklemektedir. Bu bölüm yalnızca bu tür hesaplar varken gösterilir ve altındaki filtreler bu bölüme uygulanmaz.

**Bağlı oturum açma yöntemleri**, bir kullanıcının bağladığı harici sağlayıcıları ([OIDC kimlik doğrulama](../../install_setup/oidc/) sayfasına bakın) listeler. Kullanıcının parolayla da oturum açıp açamayacağını göstermez.

## Kullanıcıları davet etme

Birini davet etmek için **Yeni kullanıcı ekle** seçeneğine tıklayın, rolünü seçin ve **Hoş geldiniz e-postası gönder** seçeneğini işaretli bırakın. Kullanıcı, parolasını seçebileceği bir bağlantı içeren e-posta alır ve hemen oturum açabilir. E-posta, Gramps Web'i kullandığınız dilde gönderilir.

Kişi ağacınızda yer alıyorsa, aynı iletişim kutusunda kişiyi seçin (Gramps Web API 3.27 veya üzeri). Bu kişi otomatik olarak kullanıcının [Ana Kişisi](../../user-guide/first-login/) olur; böylece ilişkiler ve grafikler ilk oturum açmadan itibaren bu kişiye göre görüntülenir. Kullanıcı her cihazda farklı bir Ana Kişi seçebilir.

E-postadaki bağlantı bir kez çalışır ve sunucu farklı şekilde [yapılandırılmadıysa](../../install_setup/configuration/#optional-settings) yedi gün sonra geçerliliğini yitirir. Yeni bir bağlantı göndermek için kullanıcının satırındaki ⋮ menüsünden **Hoş geldiniz e-postası gönder** seçeneğini belirleyin.

Kullanıcı eklerken **Hoş geldiniz e-postası gönder** seçeneğini görmüyorsanız bunun iki olası nedeni vardır:

- Sunucu [e-posta gönderecek](../../install_setup/configuration/) şekilde ayarlanmamıştır veya Gramps Web API'nin 3.27'den eski bir sürümünü çalıştırıyordur. Her iki durumda da yeni kullanıcı için kendiniz bir parola girin ve bu parolayı kullanıcıya iletin.
- Sunucu yalnızca [tek oturum açmaya](../../install_setup/oidc/) izin veriyordur; bu nedenle seçilecek bir parola yoktur.

### Kişilerin kendi kendilerine kaydolmasına izin verme

Kişiler kendi başlarına [kaydolabilir](../../user-guide/registration/), ancak yalnızca siz [onlara bir rol verdikten](#edit-a-user) sonra oturum açabilirler. Bunu yaptığınızda kendilerine bildirim gönderilmez.

Birden çok ağaç bulunan kurulumda, kayıt devre dışı bırakıldığında gizlenen sayfanın üst kısmındaki **Kayıt** bölümünde yer alan bağlantıya ihtiyaç duyarlar. Tek ağaç bulunan kurulumda, sunucu yöneticisi kaydı devre dışı bırakmadıysa oturum açma sayfasında bir kayıt bağlantısı bulunur.

## Kullanıcı düzenleme

Düzenleme iletişim kutusunu açmak için herhangi bir satırdaki düzenleme (kalem) simgesine tıklayın. Kullanıcının aşağıdaki bilgilerini değiştirebilirsiniz:

- Tam ad
- E-posta adresi
- Rol

Bu, **kendi kendine yeni kaydolan bir kullanıcıyı etkinleştirmenin** temel yoludur: rolünü *devre dışı* durumundan etkin olan herhangi bir role (ör. Üye veya Düzenleyici) değiştirin.

Ayrıca kullanıcının ağaçtaki hangi kişi olduğunu seçebilir veya bu kişiyi değiştirebilirsiniz (Gramps Web API 3.27 veya üzeri). Bu kişi, kullanıcı farklı bir kişi seçene kadar kullanıcının [Ana Kişisi](../../user-guide/first-login/) olur. Kullanıcılar bu kişiyi ayarlarında görebilir, ancak değiştiremez. Birden çok ağaç bulunan kurulumda bunu yalnızca kendi ağacınızın kullanıcıları için yapabilirsiniz.

Gramps Web API 3.22'den itibaren e-posta adreslerinin benzersiz olması gerekmez; bu nedenle birden fazla hesap aynı adresi paylaşabilir.

Bir kullanıcıyı devre dışı bırakmak veya parolasını değiştirmek, 15 dakika içinde kullanıcının tüm oturumlarını sonlandırır.

:::note
Sahipler, site yöneticisi gibi daha yüksek role sahip kullanıcıları düzenleyemez, parolalarını değiştiremez veya silemez. Aynı role sahip kullanıcılar (örneğin bir ağacın iki sahibi) birbirlerini yönetebilir.
:::

## İki kullanıcıyı birleştirme

Bir kişinin iki hesabı varsa (örneğin biri kendi kendine kaydolma, diğeri tek oturum açma yoluyla oluşturulmuşsa), site yöneticisi kaldırılacak hesabın ⋮ menüsündeki **Şununla birleştir…** seçeneğini kullanarak bu hesapları birleştirebilir (Gramps Web API 3.26 veya üzeri). Bu hesap silinir; oturum açma yöntemleri ve düzenleme geçmişi korunacak hesaba aktarılır.

## Kullanıcı silme

Kullanıcının satırındaki ⋮ menüsünden **Kullanıcıyı sil** seçeneğini belirleyin ve iletişim kutusunda onaylayın. Bu işlem geri alınamaz.

:::note
Bir ağacın onu yönetebilecek hiç kimse olmadan kalmasını önlemek için, ağacın tek Sahibi veya Yöneticisi sizseniz kendi rolünüzü Sahip rolünün altına indiremez veya kendi hesabınızı silemezsiniz. Önce başka bir kullanıcıyı Sahip rolüne yükseltin. Bir yönetici, yeni bir Sahip atayabildiği için başka bir kullanıcının ağacındaki son sahibin rolünü yine de değiştirebilir veya bu kişiyi kaldırabilir.
:::

## Kullanıcı hesaplarını dışa aktarma ve içe aktarma

Bu düğmeler [farklı bir Gramps Web örneğine geçiş](../export/) yaparken kullanışlıdır.

- **Dışa aktar** – tüm kullanıcı hesaplarını içeren bir JSON dosyası indirir (parolalar şifrelenmiş biçimde saklandığından parolaları içermez).
- **İçe aktar** – kullanıcı hesaplarını toplu olarak oluşturmak için daha önce dışa aktarılmış bir JSON dosyasını yükler. Parolalar aktarılamadığından, içe aktarılan tüm kullanıcıların "Parolamı unuttum" bağlantısı üzerinden yeni bir parola belirlemesi gerekir.

## Yapay zekâ sohbeti izinleri

Sunucuda yapay zekâ sohbeti etkinleştirilmişse sayfanın üst kısmındaki **Asistan** bölümü, hangi kullanıcı rollerinin sohbet özelliğini kullanmasına izin verileceğini kontrol etmenizi sağlar:

- Herkes (konuklar dahil)
- Üye ve üzeri
- Katkıda bulunan ve üzeri
- Düzenleyici ve üzeri
- Yalnızca sahipler ve yöneticiler
- Hiç kimse (tüm kullanıcılar için sohbeti devre dışı bırak)
