---
title: Yerleşik blogu kullanma
description: Gramps Web'in yerleşik bloguyla aile geçmişiniz hakkında nasıl hikâyeler yazacağınız ve yayımlayacağınız.
---

Blog, aile geçmişi araştırmanız hakkındaki hikâyeleri sunmak için tasarlanmıştır.

Gramps veritabanında blog gönderileri, blog metnini içeren ekli bir nota sahip kaynaklar olarak temsil edilir ve isteğe bağlı olarak blog gönderisinin görselleri için medya dosyaları içerebilir. Gramps Web, `Blog` etiketine sahip her kaynağı bir blog makalesi olarak değerlendirir.

## Blog gönderisi ekleme

Gönderi yazmanın en hızlı yolu, Gramps Web'deki özel **Yeni Blog Gönderisi** formunu kullanmaktır. Bu formu Blog sayfasındaki mavi **+** düğmesinden veya üst uygulama çubuğundaki **Ekle** menüsünden (artı simgesi) **Blog Gönderisi** seçeneğini belirleyerek açabilirsiniz.

Formda şu alanlar bulunur:

- **Başlık** – gönderinin başlığı (zorunlu)
- **Yazar** – gönderiyi yazan kişi
- **Tarih** – gönderinin tarihi; bu tarih, gönderinin blogdaki konumunu belirler. Gönderiyi daha sonra düzenlemeniz bu tarihi değiştirmez.
- **İçerik** – gönderinin kendisi için zengin metin düzenleyicisi
- **Medya** – bir veya daha fazla medya nesnesi. İlki, metnin üzerinde gösterilen önizleme resmi olur; tümü metnin altında galeri olarak görüntülenir.
- **Etiketler** ve diğer tüm nesnelerde olduğu gibi bir **özel** anahtarı

Formun kaydedilmesi, [aşağıda](#relation-between-blog-and-sources) açıklandığı gibi temel kaynak, not ve `Blog` etiketini sizin için oluşturur.

Bir gönderiyi düzenlemek veya silmek için gönderiyi düzenleme modunda açın. Bir gönderinin silinmesi kaynağını siler, ancak metnini içeren notu korur.

### Manuel olarak gönderi ekleme

Temel nesneleri kendiniz oluşturarak da bir gönderi oluşturabilirsiniz. Gramps Desktop'ta bunu yapmanın tek yolu budur (Gramps Web ile [senkronize edilir](../../administration/sync/)) ve adımlar her iki uygulamada da aynıdır:

- Yeni bir kaynak ekleyin. Kaynağın başlığı blog gönderinizin başlığı, kaynağın yazarı ise gönderinin yazarı olur.
- İsteğe bağlı olarak kaynağı Gramps Web blogunuza karşılık gelen bir depoyla ilişkilendirin
- Kaynağa yeni bir not ekleyin. Blog gönderinizi yazın ve metni nota kopyalayın.
- İsteğe bağlı olarak kaynağınıza bir veya daha fazla medya dosyası ekleyin. İlk medya dosyası, metnin üzerinde gösterilen gönderi önizleme resmi olarak kullanılır. Tüm medya dosyaları metnin altında galeri olarak gösterilir.
- Kaynağa `Blog` etiketini ekleyin (mevcut değilse oluşturun)
- İsteğe bağlı olarak kaynağa gönderinin tarihini içeren bir `Date` özniteliği ekleyin; örneğin `2026-12-24`. Bu öznitelik yoksa kaynağın son değiştirilme tarihi kullanılır.

## Blog ve kaynaklar arasındaki ilişki

Blog gönderileri yalnızca kaynaklardan ibaret olduğundan, tüm blog makaleleri kaynak listesinde de görünür ve aramalarda kaynak olarak görüntülenir. Kaynak görünümünde, sizi ilgili blog gönderisinin blog görünümüne götüren bir "blogda göster" düğmesi bulunur. Blog gönderisinin URL'si aynı zamanda ilgili kaynağın Gramps kimliğini içerir; dolayısıyla `yourdomain.com/blog/S0123` adresindeki bir makale, `yourdomain.com/source/S0123` adresindeki kaynağa karşılık gelir.

Her blog gönderisinin altında, sizi kaynak görünümüne götüren bir "ayrıntılar" düğmesi bulunur.
