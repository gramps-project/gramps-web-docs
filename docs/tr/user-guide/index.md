---
title: Kullanım Kılavuzu
description: 'Gramps Web nasıl kullanılır: arayüzde gezinme, ana sayfa ve Gramps Web''i uygulama olarak yükleme.'
---

Bu bölüm, Gramps Web kullanıcılarının kullanabileceği özellikleri belgeler.

:::note[Tüm özellikleri göremiyor musunuz?]
Gramps Web, role dayalı bir izin sistemi kullanır. Verileri düzenleme, etiketleri yönetme veya gizli kayıtları görüntüleme gibi bazı özellikler yalnızca yeterli izinlere sahip kullanıcılar tarafından kullanılabilir. Mevcut rolünüzü [Kullanıcı Ayarları](settings/) bölümünden kontrol edebilirsiniz. Daha fazla erişime ihtiyacınız varsa aile ağacınızın sahibiyle veya yöneticinizle iletişime geçin. Tüm rollerin açıklaması için [Kullanıcı sistemi](../install_setup/users/) bölümüne bakın.
:::

## Arayüzde gezinme

### Ana gezinme

Kenar çubuğu (veya mobil cihazlarda hamburger menüsü), bölümler arasında geçiş yapmanın temel yoludur:

- **Ana Sayfa** – kontrol paneli (aşağıya bakın)
- **Blog** – blog gönderileri olarak yazılmış aile tarihi hikâyeleri
- **Aile Ağacı** – etkileşimli ağaç grafikleri
- **Zaman Çizelgesi** – ağaç genelindeki olayların kronolojik görünümü (yeterince güncel bir Gramps Web API sürümü gerektirir)
- **Harita** – ağaçtaki yerlerin coğrafi görünümü
- **DNA** – DNA eşleşmesi analiz araçları
- **Listeler** – her türdeki tüm nesnelere göz atma: Kişiler, Aileler, Olaylar, Yerler, Kaynaklar, Atıflar, Depolar, Notlar
- **Medya** – tüm medya dosyalarına göz atma (fotoğraflar, belgeler vb.)
- **Asistan** – yapay zekâ sohbet asistanı (yönetici tarafından etkinleştirilmişse)
- **Geçmiş** – yakın zamanda değiştirilen nesneler
- **Yer İmleri** – kaydettiğiniz yer imleri
- **Görevler** – araştırma görevleri
- **Raporlar** – rapor oluşturma
- **Dışa Aktar** – aile ağacını dışa aktarma
- **Revizyonlar** – tüm işlem geçmişi (üyeler ve üzeri roller tarafından görülebilir)

:::note
Etiketler artık kenar çubuğundan yönetilmez; etiket yönetimi [Yönetim Ayarları](../administration/settings/#tags) bölümüne taşınmıştır (yalnızca Sahip/Yönetici). Etiketlerin nasıl kullanıldığı hakkında bilgi için [Etiketler](tags/) bölümüne bakın.
:::

### Üst uygulama çubuğu

Her sayfanın üst kısmındaki çubuk şunları içerir:

- **Ekle** (artı simgesi, katkıda bulunanlar ve üzeri roller tarafından görülebilir) – yeni bir nesne oluşturmak için bir menü açar: Kişi, Aile, Olay, Yer, Kaynak, Atıf, Depo, Not, Medya Nesnesi veya Görev
- **Arama** (büyüteç) – arama sayfasını açar
- **Zil** – diğer kullanıcıların yaptığı değişiklikler ve tamamlanan arka plan görevleri dahil [bildirimleri](notifications/) açar
- **Kullanıcı simgesi** – ayarlar menüsünü açar: Kullanıcı Ayarları, Yönetim (yalnızca sahipler), Kullanıcıları Yönet (yalnızca sahipler), Sistem Bilgileri

## Ana sayfa (kontrol paneli)

Kontrol paneli, ilk kez giriş yaptığınızda gösterilir. İki sütunu vardır:

**Sol sütun:**

- **Ana kişi kartı** – seçtiğiniz ana kişinin adını, fotoğrafını (varsa) ve önemli bilgilerini gösterir; kişinin tam profiline bir bağlantı ve aile ağacına hızlı gezinme olanağı sunar. Farklı bir kişiyi aramak ve seçmek için karttaki **Ana Kişiyi Ayarla** düğmesine tıklayın.
- **Yıldönümleri** – bugünün tarihine göre ağaçtaki yaklaşan doğum günleri ve yıldönümleri.
- **Yakın zamanda değiştirilenler** – ortak düzenlemeleri izlemek için yararlı olan, en son değiştirilen nesnelerin kısa bir listesi.

**Sağ sütun:**

- **Son blog gönderileri** – varsa [blog](blog/) bölümündeki en son gönderiler.
- **İstatistikler** – ağaçtaki nesne sayılarına ilişkin bir özet (kişi, aile, olay sayısı vb.).

Ağaç henüz boşken kontrol paneli, gösterilecek hiçbir şeyi olmayan panelleri gizler ve bunun yerine düzenleme izinlerine sahip kullanıcılar için bir **Başlayın** kartı görüntüler: Önce bir kişi oluşturmayı veya bir aile ağacı dosyasını içe aktarmayı, kişiler mevcut olduğunda ise bir aile oluşturarak onları birbirine bağlamayı önerir. Ağaç bir aile içerdiği anda kart kaybolur.

Ağaç yöneticisi bir **ana sayfa notu** ve/veya **ana sayfa görseli** yapılandırmışsa bunlar ana sütunların üzerinde belirgin şekilde görüntülenir. Her ikisi de ayarlanmışsa görsel, not metninin yanında görünür. Bunların nasıl yapılandırılacağı hakkında bilgi için [Yönetim Ayarları](../administration/customization/) bölümüne bakın.

:::tip
Ağaç boşsa ve düzenleme izinleriniz varsa kontrol panelinde, ilk kişinizi eklemek veya bir aile ağacı dosyasını içe aktarmak için düğmeler içeren bir "Başlayın" istemi gösterilir.
:::

## Gramps Web'i uygulama olarak yükleme

Gramps Web, ilerici bir web uygulamasıdır (PWA); bu, tarayıcınızın uygulamayı bir tarayıcı sekmesinde açık tutmak yerine diğer uygulamalarınızın yanına yükleyebileceği anlamına gelir. Uygulama daha sonra kendi simgesine sahip olur ve adres çubuğu ile tarayıcı araç çubukları olmadan kendi penceresinde açılır.

Yükleme yöntemi tarayıcınıza bağlıdır:

- **Android (Chrome)** – menüyü açın ve "Uygulamayı yükle" veya "Ana ekrana ekle" seçeneğini belirleyin.
- **iOS/iPadOS (Safari)** – paylaş düğmesine dokunun ve "Ana Ekrana Ekle" seçeneğini belirleyin.
- **Masaüstü (Chrome, Edge)** – adres çubuğunun sağ ucundaki yükleme simgesine tıklayın veya tarayıcı menüsündeki "Yükle" seçeneğini kullanın.
- **Masaüstü (Firefox, Safari)** – yükleme desteklenmez; normal bir tarayıcı sekmesi veya penceresi kullanın.

Gramps Web'in çalışma biçiminde hiçbir değişiklik olmaz ve veriler farklı şekilde depolanmaz; bu, yalnızca bağımsız bir uygulama olarak sunulan aynı uygulamadır.

:::note
Gramps Web'in verilerinizi gösterebilmesi için sunucunuza hâlâ erişmesi gerekir; bu nedenle yüklenmiş bir uygulama, aile ağacınıza çevrimdışı göz atmanıza olanak sağlamaz.
:::
