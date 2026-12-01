---
title: Bildirimler
description: Gramps Web bildirimlerinde diğer kullanıcıların yaptığı değişiklikleri ve içe aktarma ile raporlar gibi arka plan görevlerinin ilerlemesini takip etme.
---

Üst uygulama çubuğundaki zil, bildirimleri açar. Zil üzerindeki rozet, okunmamış bildirimlerin sayısını gösterir. Menüde çalışan görevler ve en son bildirimler listelenir; **Tümünü göster**, bildirim günlüğünün tamamını açar. Küçük ekranlarda zil, günlüğü doğrudan açar.

Bildirimler şunlarla ilgilidir:

- **Diğer kullanıcıların yaptığı değişiklikler.** Gramps Web'i kullanırken diğer kullanıcılar ağacı değiştirdiğinde bir bildirim, kimin neyi değiştirdiğini belirtir; örneğin "Kişiyi düzenle" veya "12 değişiklik". Değişikliği [revizyon geçmişinde](../revisions/) açmak için bildirime tıklayın. Gramps Web kullanıcısı olmayan değişiklikler, örneğin Gramps Desktop ile paylaşılan bir veritabanında doğrudan yapılan değişiklikler, ad belirtilmeden gösterilir. Bu özellik yalnızca revizyon geçmişini görebilen kullanıcılar (üyeler ve üzeri) tarafından kullanılabilir.
- **Arka plan görevleri** – içe aktarma ve dışa aktarma, rapor oluşturma, OCR metin tanıma, veritabanı yükseltmeleri, çok sayıda nesneyi silme veya düzenleme ve arama dizinini yeniden oluşturma gibi görevler – durumlarını gösterir (ör. beklemede, başlatıldı, devam ediyor) ve tamamlandıklarında veya başarısız olduklarında sizi bilgilendirir.
- **Oturumunuz sırasında oluşan hatalar** – başarısız API istekleri, arka plan görevi hataları, kaydetme hataları veya tarayıcı düzeyindeki hatalar.

Tamamlanan dışa aktarma işlemleri ve medya arşivleri, [Dışa aktarma sayfasından](../../administration/export/) ayrıldıktan sonra bile bildirimlerinden indirilebilir.

Bazı bildirimler, başarısız bir görevin hata mesajı gibi yapılandırılmış ayrıntılar içerir. Bildirim günlüğünde böyle bir girdiye tıklamak, hata verilerinin dökümünü ve **JSON'u kopyala** düğmesini içeren bir iletişim kutusu açar. JSON sunucudan gelen tam hata bilgilerini içerdiği için hata bildirirken bu özellik kullanışlıdır.

Tüm bildirimleri kapatmak için bildirim günlüğünde **Tümünü temizle** seçeneğini kullanın.

İçe aktarma, geri yükleme, tüm nesneleri silme veya arama dizinini yeniden oluşturma gibi tüm ağacı değiştiren görevler aynı anda çalıştırılamaz. Başka bir görev çalışırken bir görev başlatırsanız, bu ağaçta başka bir görevin zaten çalıştığını belirten bir mesaj gösterilir ve çalışan görev ilerleme durumu ile birlikte görüntülenir.

:::note
Bildirimler yalnızca bellekte saklanır ve sayfayı yeniden yüklediğinizde temizlenir. Gramps Web, diğer kullanıcıların yaptığı değişiklikleri yalnızca açık olduğu sırada denetler; bu nedenle siz yokken yapılan değişiklikler bildirilmez. Bunlar için [Revizyon geçmişine](../revisions/) bakın.
:::
