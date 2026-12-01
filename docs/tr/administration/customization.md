---
title: Ağacı özelleştirme
description: Ağaç sahiplerinin, bir Gramps Web ağacının adını, renklerini, uygulama başlığını ve ana sayfasını tüm kullanıcılar için nasıl değiştirebileceği.
---

Ağaç sahipleri ve yöneticiler, ağacın adını ve görünümünü, ayrıca ana sayfasını tüm kullanıcılar için uyarlayabilir. Bu ayarlar, [Yönetim ayarları](../settings/) içindeki **Ağaç ayarları** ve **Özelleştirme** bölümlerinde bulunur.

## Soy ağacı adı

:::note
Ağacı yeniden adlandırma yalnızca [çok ağaçlı kurulumda](../../install_setup/multi-tree/) veya [sunucu yapılandırmasında](../../install_setup/configuration/) `TREE_ID` açıkça ayarlandığında çalışır. `TREE_ID` ayarlanmamış varsayılan tek ağaçlı kurulumda bu işlem hata verir.
:::

Bu seçenek, temel Gramps soy ağacı veritabanının adını değiştirmenizi sağlar. Yeni bir ad girin ve uygulamak için **Yeniden adlandır** düğmesine tıklayın.

:::tip
Veritabanını yeniden adlandırmadan yalnızca uygulama çubuğunda gösterilen adı değiştirmek istiyorsanız bunun yerine [Uygulama başlığı](#app-title) ayarını kullanın.
:::

## Araştırmacı bilgileri

Birincil araştırmacının adını, adresini ve iletişim bilgilerini ayarlayın. Bu bilgiler dışa aktarımlara (ör. GEDCOM dosyaları) eklenir.

## Tema renkleri

Gramps Web arayüzü için özel bir **birincil renk** ve **vurgu rengi** ayarlayın. Bu renkler bu ağacın tüm kullanıcılarına uygulanır ve kaydettikten hemen sonra geçerli olur.

Renkleri seçmek için renk seçicileri kullanın, ardından **Kaydet** düğmesine tıklayın. Varsayılanlara dönmek için **Sıfırla** düğmesine tıklayın.

## Uygulama başlığı

Uygulama için özel bir başlık ayarlayın. Ayarlanırsa bu başlık, tarayıcının başlık çubuğunda ve üst uygulama çubuğunda soy ağacı adının yerini alır.

Bir başlık girin ve **Kaydet** düğmesine tıklayın. Varsayılanı (soy ağacı adını) kullanmak için alanı boş bırakın.

## Ana sayfa notu

Pano ana sayfasında görüntülenecek bir Gramps **Not** nesnesi seçin. Not içeriği, ana pano sütunlarının altında görüntülenir ve ağaca erişimi olan tüm kullanıcılar tarafından görülebilir.

Bir notu aramak ve seçmek için nesne seçiciyi kullanın, ardından kaydedin. Geçerli ana sayfa notunu temizlemek için **Kaldır** düğmesine tıklayın.

## Ana sayfa görseli

Pano ana sayfasında görsel olarak görüntülenecek bir Gramps **Medya** nesnesi seçin. Bir ana sayfa notuyla birlikte kullanıldığında görsel, not metninin yanında görünür. Not olmadığında yalnızca görsel gösterilir.

Bir medya nesnesini aramak ve seçmek için nesne seçiciyi kullanın, ardından kaydedin. Geçerli ana sayfa görselini temizlemek için **Kaldır** düğmesine tıklayın.

## Dışa aktarma/İçe aktarma ayarları

Ağaç düzeyindeki ayarlar (uygulama başlığı, tema renkleri, ana sayfa notu/görseli vb.), yedekleme amacıyla veya başka bir Gramps Web örneğine kopyalamak için JSON dosyası olarak dışa aktarılabilir.

- Geçerli ayarları JSON dosyası olarak indirmek için **Ayarları dışa aktar** düğmesine tıklayın.
- Daha önce dışa aktarılmış bir JSON dosyasını yüklemek ve ayarları uygulamak için **Ağaç ayarlarını içe aktar** düğmesine tıklayın.
