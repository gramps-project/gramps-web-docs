---
title: Kullanıcıları Yönetme
description: Gramps Web'de soy ağacı sahiplerinin kullanıcı hesaplarını görüntüleme, ekleme, düzenleme, silme ve dışa aktarma işlemlerinin yanı sıra rollerini ve yapay zekâ sohbeti izinlerini nasıl ayarlayacağı.
---

Kullanıcı yönetimi arayüzüne **Ayarlar > Kullanıcıları Yönet** (üst uygulama çubuğundaki kullanıcı simgesi) yoluyla erişebilirsiniz. Bu özellik yalnızca Sahip veya Yönetici rolüne sahip kullanıcılar tarafından kullanılabilir.

## Kullanıcı rolleri

Kullanılabilir kullanıcı rolleri ve izinlerinin tam açıklaması için [Kullanıcı sistemi](../../install_setup/users/) sayfasına bakın. Konuklar ile üyeler arasındaki temel fark, konukların [özel kayıtları](../../user-guide/privacy/) görememesidir; bu nedenle rolü, hangi kayıtları özel olarak işaretlediğinizle birlikte seçin.

## Kullanıcıları görüntüleme ve filtreleme

Henüz oturum açamayan hesaplar **Bekleyen hesaplar** altında ayrı olarak listelenir: *onaylanmamış* kullanıcılar e-posta adreslerini doğrulamamıştır, *devre dışı* kullanıcılar ise sizin [onlara bir rol vermenizi](#edit-a-user) beklemektedir. Bu bölüm yalnızca bu tür hesaplar mevcutken gösterilir ve altındaki filtreler bu bölüme uygulanmaz.

**Bağlı oturum açma yöntemleri**, bir kullanıcının bağladığı harici sağlayıcıları ([OIDC kimlik doğrulaması](../../install_setup/oidc/) sayfasına bakın) listeler. Kullanıcının bir parolayla da oturum açıp açamayacağını göstermez.

## Kullanıcı düzenleme

Düzenleme iletişim kutusunu açmak için herhangi bir satırdaki düzenle (kalem) simgesine tıklayın. Kullanıcının şunlarını değiştirebilirsiniz:

- Tam adı
- E-posta adresi
- Rolü

Bu, **yeni kendi kendine kaydolmuş bir kullanıcıyı etkinleştirmenin** temel yoludur: rolünü *devre dışı* durumundan etkin rollerden herhangi birine (ör. Üye veya Editör) değiştirin.

Düzenleme iletişim kutusundan hesabı, onu kullanan soy ağacındaki kişiyle de bağlayabilirsiniz (Gramps Web API 3.27 veya sonraki sürümleri). Kullanıcı bir cihazda [Ana Kişi](../../user-guide/first-login/) seçmemişse bağlı kişi kullanılır. Kullanıcılar ayarlarında bu bağlantıyı görebilir, ancak değiştiremez. Birden fazla soy ağacının bulunduğu kurulumlarda yalnızca kendi soy ağacınızın kullanıcıları bağlanabilir.

Karşılama e-postasındaki bağlantının (aşağıdaki [bölüme](#add-a-user-manually) bakın) süresi dolmuşsa düzenleme iletişim kutusundaki **Karşılama e-postası gönder** seçeneği yeni bir e-posta gönderir.

E-posta adreslerinin benzersiz olması gerekmez (Gramps Web API 3.22 sürümünden beri); bu nedenle birden fazla hesap aynı adresi paylaşabilir.

Bir kullanıcıyı devre dışı bırakmak veya parolasını değiştirmek, 15 dakika içinde tüm oturumlarını sonlandırır.

:::note
Sahipler, site yöneticisi gibi daha yüksek role sahip kullanıcıları düzenleyemez, parolalarını değiştiremez veya silemez. Aynı role sahip kullanıcılar, örneğin bir soy ağacının iki sahibi, birbirlerini yönetebilir.
:::

## Manuel olarak kullanıcı ekleme

Kendi kendine kayıt olmayı gerektirmeden bir hesap oluşturmak için **Yeni kullanıcı ekle** seçeneğine tıklayın.

Sunucu [e-posta gönderebiliyorsa](../../install_setup/configuration/) ve Gramps Web API 3.27 veya sonraki bir sürümünü çalıştırıyorsa parolayı kullanıcıya bırakabilirsiniz: **Karşılama e-postası gönder** seçeneği işaretlendiğinde kullanıcı, parola belirleyebileceği bir bağlantı içeren e-posta alır.

## İki kullanıcıyı birleştirme

Birinin iki hesabı varsa (örneğin biri kendi kendine kayıttan, diğeri tek oturum açmadan oluşturulmuşsa), site yöneticisi kaldırılacak hesabın düzenleme iletişim kutusundaki **Şununla birleştir…** seçeneğiyle bu hesapları birleştirebilir (Gramps Web API 3.26 veya sonraki sürümleri). Bu hesap silinir; oturum açma yöntemleri ve düzenleme geçmişi, koruduğunuz hesaba aktarılır.

## Kullanıcı silme

Herhangi bir satırdaki sil (çöp kutusu) simgesine tıklayın ve iletişim kutusunu onaylayın. Bu işlem geri alınamaz.

:::note
Bir soy ağacının, onu yönetebilecek hiç kimse olmadan kalmasını önlemek amacıyla, Sahip veya Yönetici rolündeyseniz kendi rolünüzü Sahip seviyesinin altına indiremez veya soy ağacının tek Sahibi ya da Yöneticisi sizseniz kendi hesabınızı silemezsiniz. Önce başka bir kullanıcıyı Sahip rolüne yükseltin. Bir yönetici, yeni bir Sahip atayabildiği için başka bir kullanıcının soy ağacındaki son sahibin rolünü yine de değiştirebilir veya onu kaldırabilir.
:::

## Kullanıcı hesaplarını dışa ve içe aktarma

Bu düğmeler, [farklı bir Gramps Web örneğine geçiş yaparken](../export/) kullanışlıdır.

- **Dışa aktar** – tüm kullanıcı hesaplarını içeren bir JSON dosyası indirir (parolalar şifrelenmiş biçimde saklandığından parolalar içerilmez).
- **İçe aktar** – kullanıcı hesaplarını toplu olarak oluşturmak için daha önce dışa aktarılmış bir JSON dosyasını yükler. Parolalar aktarılamadığından içe aktarılan tüm kullanıcıların "Parolamı unuttum" bağlantısı aracılığıyla yeni bir parola belirlemesi gerekir.

## Kayıt bağlantısı (yalnızca birden fazla soy ağacının bulunduğu kurulumlarda)

Birden fazla soy ağacının bulunduğu kurulumlarda yeni kullanıcılar için kayıt bağlantısı, kullanıcıları yönetme sayfasının üst kısmındaki **Kayıt** bölümünde bulunur. Bu bağlantıyı kopyalayabilir ve soy ağacınızda bir hesap kaydetmeye davet etmek istediğiniz kişilerle paylaşabilirsiniz. Soy ağacı için kayıt devre dışı bırakıldığında bölüm gizlenir.

:::note
Tek soy ağacı kurulumunda oturum açma sayfasında genel bir "Kayıt ol" bağlantısı bulunur; soy ağacına özel kayıt bağlantısı yalnızca birden fazla soy ağacının bulunduğu kurulumlarda gereklidir.
:::

## Yapay zekâ sohbeti izinleri

Sunucuda yapay zekâ sohbeti etkinleştirilmişse sayfanın üst kısmındaki **Asistan** bölümü, hangi kullanıcı rollerinin sohbet özelliğini kullanmasına izin verildiğini denetlemenizi sağlar:

- Herkes (konuklar dahil)
- Üye ve üzeri
- Katkıda bulunan ve üzeri
- Editör ve üzeri
- Yalnızca sahipler ve yöneticiler
- Hiç kimse (tüm kullanıcılar için sohbeti devre dışı bırak)
