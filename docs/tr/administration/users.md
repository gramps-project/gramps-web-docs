---
title: Kullanıcıları Yönetme
description: Gramps Web'de ağaç sahiplerinin kullanıcı hesaplarını görüntüleme, ekleme, düzenleme, silme ve dışa aktarma; ayrıca rollerini ve yapay zekâ sohbeti izinlerini ayarlama yöntemleri.
---

Kullanıcı yönetimi arayüzüne **Ayarlar > Kullanıcıları Yönet** (üst uygulama çubuğundaki kullanıcı simgesi) üzerinden erişebilirsiniz. Bu arayüz yalnızca Sahip veya Yönetici rolüne sahip kullanıcılar tarafından kullanılabilir.

## Kullanıcı rolleri

Mevcut kullanıcı rollerinin ve izinlerinin tam açıklaması için [Kullanıcı sistemi](../../install_setup/users/) bölümüne bakın. Konuklar ile üyeler arasındaki temel fark, konukların [gizli kayıtları](../../user-guide/privacy/) görememesidir; bu nedenle rolü, hangi öğeleri gizli olarak işaretlediğinizle birlikte seçin.

## Kullanıcıları görüntüleme ve filtreleme

Kullanıcıları yönetme sayfasında, kayıtlı tüm kullanıcı hesaplarının aşağıdaki sütunları içeren bir tablosu gösterilir:

- **Kullanıcı adı** – oturum açma adı
- **Tam Ad** – görüntülenen ad
- **E-posta** – kullanıcının e-posta adresi
- **Rol** – atanmış rol (Konuk, Üye, Katkıda Bulunan, Editör, Sahip veya Yönetici)
- **Hesap Kaynağı** – "Password" (yerel hesap) veya harici bir kimlik sağlayıcının adı (ör. OIDC kullanılırken)

Listeyi filtrelemek için tablonun üst kısmındaki arama alanını ve rol açılır menüsünü kullanın. Tüm filtreleri sıfırlamak için filtre temizleme düğmesine tıklayın.

## Kullanıcı düzenleme

Düzenleme iletişim kutusunu açmak için herhangi bir satırdaki düzenleme (kalem) simgesine tıklayın. Kullanıcının aşağıdaki bilgilerini değiştirebilirsiniz:

- Tam ad
- E-posta adresi
- Rol

Bu, **yeni kendi kendine kayıt olmuş bir kullanıcıyı etkinleştirmenin** temel yoludur: rolünü *devre dışı* durumundan herhangi bir etkin role (ör. Üye veya Editör) değiştirin.

Gramps Web API 3.22 sürümünden itibaren e-posta adreslerinin benzersiz olması gerekmez; bu nedenle birden fazla hesap aynı adresi paylaşabilir.

Bir kullanıcıyı devre dışı bırakmak veya parolasını değiştirmek, kullanıcının tüm oturumlarını 15 dakika içinde sonlandırır.

:::note
Sahipler, site yöneticisi gibi daha yüksek role sahip kullanıcıları düzenleyemez, parolalarını değiştiremez veya silemez. Aynı role sahip kullanıcılar, örneğin bir ağacın iki sahibi, birbirlerini yönetebilir.
:::

## Manuel olarak kullanıcı ekleme

Yeni bir kullanıcı hesabını kendi kendine kayıt olması gerekmeden doğrudan oluşturmak için tablonun üzerindeki **kullanıcı ekle** (kişi ekle) simgesine tıklayın. İletişim kutusuna kullanıcı adını, tam adı, e-posta adresini, parolayı ve rolü girin ve **Kaydet** düğmesine tıklayın.

## Kullanıcı silme

Herhangi bir satırdaki silme (çöp kutusu) simgesine tıklayın ve iletişim kutusunu onaylayın. Bu işlem geri alınamaz.

:::note
Bir ağacın onu yönetebilecek hiç kimse olmadan kalmasını önlemek için, Sahip veya Yönetici rolüne sahip tek kişi sizseniz kendi rolünüzü Sahip seviyesinin altına düşüremez veya kendi hesabınızı silemezsiniz. Önce başka bir kullanıcıyı Sahip rolüne yükseltin. Bir yönetici, yeni bir sahip atayabildiği için başka bir kullanıcının ağacındaki son sahibin rolünü yine de değiştirebilir veya bu kişiyi kaldırabilir.
:::

## Kullanıcı hesaplarını dışa ve içe aktarma

Bu düğmeler, [farklı bir Gramps Web örneğine geçiş yaparken](../export/) kullanışlıdır.

- **Kullanıcı ayrıntılarını dışa aktar** (indirme simgesi) – tüm kullanıcı hesaplarını içeren bir JSON dosyası indirir (parolalar şifrelenmiş biçimde saklandığından parolalar dahil edilmez).
- **Kullanıcı hesaplarını içe aktar** (grup ekle simgesi) – kullanıcı hesaplarını toplu olarak oluşturmak için daha önce dışa aktarılmış bir JSON dosyasını yükler. Parolalar aktarılamadığından, içe aktarılan tüm kullanıcıların "Parolamı unuttum" bağlantısı aracılığıyla yeni bir parola belirlemesi gerekir.

## Kayıt bağlantısı (yalnızca çok ağaçlı kurulum)

Çok ağaçlı bir kurulumda, yeni kullanıcılar için kayıt bağlantısı kullanıcıları yönetme sayfasının üst kısmında gösterilir. Bu bağlantıyı kopyalayabilir ve ağacınızda bir hesap açmaya davet etmek istediğiniz kişilerle paylaşabilirsiniz.

:::note
Tek ağaçlı bir kurulumda oturum açma sayfasında genel bir "Kayıt ol" bağlantısı bulunur; ağaca özel kayıt bağlantısı yalnızca çok ağaçlı kurulumlarda gereklidir.
:::

## Yapay zekâ sohbeti izinleri

Sunucuda yapay zekâ sohbeti etkinleştirilmişse sayfanın üst kısmındaki açılır menü, sohbet özelliğini kullanmasına izin verilen kullanıcı rollerini denetlemenizi sağlar:

- Herkes (konuklar dahil)
- Üye ve üzeri
- Katkıda Bulunan ve üzeri
- Editör ve üzeri
- Yalnızca sahipler ve yöneticiler
- Hiç kimse (tüm kullanıcılar için sohbeti devre dışı bırak)


Translated document in Turkish:
