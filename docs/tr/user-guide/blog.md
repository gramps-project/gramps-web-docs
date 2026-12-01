---
title: Yerleşik blogu kullanma
description: Gramps Web'in yerleşik bloguyla aile geçmişiniz hakkında hikâyeler yazma ve yayımlama.
---

Blog, aile geçmişi araştırmanızla ilgili hikâyeleri sunmak için tasarlanmıştır.

Gramps veritabanında blog gönderileri, blog metnini içeren ekli bir notla birlikte kaynaklar olarak temsil edilir ve isteğe bağlı olarak blog gönderisinin görselleri için medya dosyaları içerebilir. Gramps Web, `Blog` etiketine sahip her kaynağı blog makalesi olarak değerlendirir.

## Blog gönderisi ekleme

Gönderi yazmanın en hızlı yolu, Gramps Web'deki özel **Yeni Blog Gönderisi** formunu kullanmaktır. Formu Blog sayfasındaki mavi **+** düğmesinden veya üst uygulama çubuğundaki **Ekle** menüsünden (artı simgesi) **Blog Gönderisi** seçeneğini belirleyerek açabilirsiniz.

Formda şu alanlar bulunur:

- **Başlık** – gönderinin başlığı (zorunlu)
- **Yazar** – gönderiyi yazan kişi
- **İçerik** – gönderinin kendisi için zengin metin düzenleyicisi
- **Medya** – bir veya daha fazla medya nesnesi. İlki, metnin üzerinde gösterilen önizleme görseli olur; tümü, metnin altında galeri olarak görünür.
- Diğer nesnelerde olduğu gibi **Etiketler** ve bir **özel** anahtarı

Formun kaydedilmesi, aşağıda açıklandığı gibi [temel kaynak, not ve `Blog` etiketini](#relation-between-blog-and-sources) sizin için oluşturur.

### Gönderiyi manuel olarak ekleme

Temel nesneleri kendiniz oluşturarak da bir gönderi oluşturabilirsiniz. Bu, Gramps Desktop'ta (Gramps Web ile [senkronize](../../administration/sync/)) gönderi oluşturmanın tek yoludur ve adımlar her iki uygulamada da aynıdır:

- Yeni bir kaynak ekleyin. Kaynağın başlığı blog gönderinizin başlığı, kaynağın yazarı ise gönderinin yazarı olur.
- İsteğe bağlı olarak kaynağı Gramps Web blogunuza karşılık gelen bir depoyla ilişkilendirin
- Kaynağa yeni bir not ekleyin. Blog gönderinizi yazın ve metni nota kopyalayın.
- İsteğe bağlı olarak kaynağınıza bir veya daha fazla medya dosyası ekleyin. İlk medya dosyası, metnin üzerinde gösterilen gönderi önizleme görseli olarak kullanılır. Tüm medya dosyaları metnin altında galeri olarak gösterilir.
- Kaynağa `Blog` etiketini ekleyin (mevcut değilse oluşturun)

## Blog ile kaynaklar arasındaki ilişki

Blog gönderileri yalnızca kaynaklardan oluştuğu için tüm blog makaleleri kaynak listesinde de görünür ve aramalarda kaynak olarak gösterilir. Kaynak görünümünde, sizi ilgili blog gönderisinin blog görünümüne götüren "blogda göster" düğmesi bulunur. Blog gönderisinin URL'si ayrıca ilgili kaynağın Gramps kimliğini içerir; bu nedenle `yourdomain.com/blog/S0123` adresindeki bir makale, `yourdomain.com/source/S0123` adresindeki kaynağa karşılık gelir.

Her blog gönderisinin altında, sizi kaynak görünümüne götüren "ayrıntılar" düğmesi bulunur.
