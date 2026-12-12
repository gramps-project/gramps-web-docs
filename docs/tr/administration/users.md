---
title: Kullanıcıları Yönetme
description: Gramps Web'de ağaç sahiplerinin kullanıcı hesaplarını görüntüleme, ekleme, düzenleme, silme ve dışa aktarma işlemlerini gerçekleştirmesi ve rollerini ve yapay zekâ sohbeti izinlerini ayarlaması.
---

Kullanıcı yönetimi arayüzüne **Ayarlar > Kullanıcıları Yönet** (üst uygulama çubuğundaki kullanıcı simgesi) yoluyla erişilebilir. Bu arayüz yalnızca Sahip veya Yönetici rolüne sahip kullanıcılar tarafından kullanılabilir.

## Kullanıcı rolleri

Kullanılabilir kullanıcı rolleri ve izinlerinin tam açıklaması için [Kullanıcı sistemi](../../install_setup/users/) sayfasına bakın. Konuklar ile üyeler arasındaki temel fark, konukların [özel kayıtları](../../user-guide/privacy/) görememesidir; bu nedenle rolü, hangi kayıtları özel olarak işaretlediğinizle birlikte seçin.

## Kullanıcıları görüntüleme ve filtreleme

Kullanıcıları yönetme sayfasında, kayıtlı tüm kullanıcı hesaplarının aşağıdaki sütunları içeren bir tablosu gösterilir:

- **Kullanıcı adı** – oturum açma adı
- **Tam Ad** – görünen ad
- **E-posta** – kullanıcının e-posta adresi
- **Rol** – atanmış rol (Konuk, Üye, Katkıda Bulunan, Editör, Sahip veya Yönetici)
- **Hesap Kaynağı** – "Password" (yerel hesap) veya harici bir kimlik sağlayıcının adı (örneğin OIDC kullanılırken)

Listeyi filtrelemek için tablonun üst kısmındaki arama alanını ve rol açılır menüsünü kullanın. Tüm filtreleri sıfırlamak için filtre temizleme düğmesine tıklayın.

## Kullanıcıyı düzenleme

Düzenleme iletişim kutusunu açmak için herhangi bir satırdaki düzenleme (kalem) simgesine tıklayın. Kullanıcının aşağıdaki bilgilerini değiştirebilirsiniz:

- Tam ad
- E-posta adresi
- Rol

Bu, **yeni kendi kendine kaydolmuş bir kullanıcıyı etkinleştirmenin** birincil yoludur: rolünü *devre dışı* durumundan etkin rollerden herhangi birine (ör. Üye veya Editör) değiştirin.

Düzenleme iletişim kutusu, hesabı ağaçta hesabı kullanan kişiyle de ilişkilendirebilir (Gramps Web API 3.27 veya üzeri). Kullanıcı bir cihazda [Ana Kişi](../../user-guide/first-login/) seçmediyse, bağlantılı kişi kullanılır. Kullanıcılar bu bağlantıyı ayarlarında görebilir, ancak değiştiremez. Birden çok ağaç kurulumunda yalnızca kendi ağacınızın kullanıcıları bağlanabilir.

Hoş geldiniz e-postasındaki bağlantının (aşağıya bakın: [aşağıda](#add-a-user-manually)) süresi dolduysa, düzenleme iletişim kutusundaki **Hoş geldiniz e-postası gönder** seçeneği yeni bir bağlantı gönderir.

E-posta adreslerinin benzersiz olması gerekmez (Gramps Web API 3.22 sürümünden beri); bu nedenle birden fazla hesap aynı adresi paylaşabilir.

Bir kullanıcının devre dışı bırakılması veya parolasının değiştirilmesi, 15 dakika içinde kullanıcının tüm oturumlarını sonlandırır.

:::note
Sahipler, site yöneticisi gibi daha yüksek role sahip kullanıcıları düzenleyemez, parolalarını değiştiremez veya silemez. Ağaçtaki iki sahip gibi aynı role sahip kullanıcılar birbirlerini yönetebilir.
:::

## Manuel olarak kullanıcı ekleme

Kendi kendine kayıt gerektirmeden doğrudan yeni bir kullanıcı hesabı oluşturmak için tablonun üstündeki **kullanıcı ekle** (kişi ekle) simgesine tıklayın. İletişim kutusuna kullanıcı adını, tam adı, e-posta adresini, parolayı ve rolü girin ve **Kaydet** düğmesine tıklayın.

Sunucu [e-posta gönderebiliyorsa](../../install_setup/configuration/) ve Gramps Web API 3.27 veya üzeri sürümünü çalıştırıyorsa, bunun yerine parolayı kullanıcıya bırakabilirsiniz: **Hoş geldiniz e-postası gönder** seçeneği işaretlendiğinde kullanıcı, parola seçebilmesi için bir bağlantı içeren e-posta alır.

## İki kullanıcıyı birleştirme

Bir kişinin iki hesabı varsa (örneğin biri kendi kendine kayıt, diğeri tek oturum açma yoluyla oluşturulmuşsa), site yöneticisi silinecek hesabın düzenleme iletişim kutusundaki **Şununla birleştir…** seçeneğiyle bu hesapları birleştirebilir (Gramps Web API 3.26 veya üzeri). Bu hesap silinir ve oturum açma yöntemleri ile düzenleme geçmişi korunacak hesaba aktarılır.

## Kullanıcı silme

Herhangi bir satırdaki silme (çöp kutusu) simgesine tıklayın ve iletişim kutusunda işlemi onaylayın. Bu işlem geri alınamaz.

:::note
Bir ağacın onu yönetebilecek hiç kimse olmadan kalmasını önlemek için kendi rolünüzü Sahip seviyesinin altına düşüremezsiniz. Ayrıca ağacın tek Sahibi veya Yöneticisi sizseniz kendi hesabınızı silemezsiniz. Önce başka bir kullanıcıyı Sahip rolüne yükseltin. Bir yönetici, yeni bir sahip atayabildiği için başka bir kullanıcının ağacındaki son sahibin rolünü yine de değiştirebilir veya onu kaldırabilir.
:::

## Kullanıcı hesaplarını dışa ve içe aktarma

Bu düğmeler, [farklı bir Gramps Web örneğine geçiş yaparken](../export/) kullanışlıdır.

- **Kullanıcı ayrıntılarını dışa aktar** (indirme simgesi) – tüm kullanıcı hesaplarını içeren bir JSON dosyası indirir (parolalar şifrelenmiş biçimde saklandığından parolaları içermez).
- **Kullanıcı hesaplarını içe aktar** (grup ekle simgesi) – toplu olarak kullanıcı hesapları oluşturmak için önceden dışa aktarılmış bir JSON dosyasını yükler. Parolalar aktarılamadığından içe aktarılan tüm kullanıcıların "Parolamı unuttum" bağlantısı aracılığıyla yeni bir parola belirlemesi gerekir.

## Kayıt bağlantısı (yalnızca birden çok ağaç kurulumu)

Birden çok ağaç kurulumunda, yeni kullanıcılar için kayıt bağlantısı kullanıcıları yönetme sayfasının üst kısmında gösterilir. Bu bağlantıyı kopyalayabilir ve ağacınızda bir hesap oluşturmak üzere kayıt olmaya davet etmek istediğiniz kişilerle paylaşabilirsiniz.

:::note
Tek ağaç kurulumunda oturum açma sayfasında genel bir "Kayıt ol" bağlantısı bulunur; ağaç başına kayıt bağlantısı yalnızca birden çok ağaç kurulumlarında gereklidir.
:::

## Yapay zekâ sohbeti izinleri

Sunucuda yapay zekâ sohbeti etkinleştirildiyse sayfanın üst kısmındaki açılır menü, hangi kullanıcı rollerinin sohbet özelliğini kullanmasına izin verileceğini denetlemenizi sağlar:

- Herkes (konuklar dâhil)
- Üye ve üzeri
- Katkıda Bulunan ve üzeri
- Editör ve üzeri
- Yalnızca sahipler ve yöneticiler
- Hiç kimse (sohbeti tüm kullanıcılar için devre dışı bırak)
