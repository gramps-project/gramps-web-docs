---
title: Etiketler
description: Gramps Web'de etiketlerin nasıl oluşturulacağını, kişilere ve diğer nesnelere nasıl uygulanacağını ve etiketlere göre nasıl filtreleme yapılacağını öğrenin.
---

Etiketler, Gramps veritabanındaki herhangi bir nesneye (kişiler, aileler, olaylar, yerler, kaynaklar, alıntılar, depolar, notlar ve medyalar) uygulanabilen adlandırmalardır. Nesneleri gruplandırmak ve filtrelemek için kullanışlıdır. Etiketler, Gramps aile ağacı veritabanında depolanır ve tüm kullanıcılar arasında paylaşılır; ayrıca Gramps Desktop'ta oluşturulan etiketlerle tamamen uyumludur.


## Etiketleri yönetme

Etiketler, yalnızca Owner veya Administrator rolüne sahip kullanıcıların erişebildiği [Yönetim Ayarları](../../administration/settings/#tags) bölümündeki **Etiketler** kısmından yönetilir. Bu bölüm mevcut tüm etiketleri gösterir ve şunları yapmanıza olanak tanır:

- **Yeni Etiket** düğmesini kullanarak yeni bir etiket **oluşturma**
- Düzenleme (kalem) simgesini kullanarak bir etiketi **yeniden adlandırma**
- Renk seçiciyi kullanarak bir etiketin **rengini değiştirme**
- Silme simgesini kullanarak bir etiketi **silme**

:::note
Bir etiketi silmek, uygulandığı tüm nesnelerden kaldırılmasına neden olur.
:::

## Nesnelere etiket uygulama

Etiketler, düzenleme modundayken bir nesnenin ayrıntı sayfasından nesneye uygulanabilir veya nesneden kaldırılabilir. Aynı anda birçok nesneye etiket eklemek için bunları bir listede seçin ve **Etiket Ekle** veya **Etiketi Kaldır** işlemini kullanın; bkz. [Listeler](../lists/#tags-and-privacy).

Etiketler, listelerin **Etiketler** sütununda ve arama sonuçlarında, yer işaretlerinde ve geçmişte gösterilir. Bir listede bu sütun gösterilmiyorsa sütun seçicisinden etkinleştirin.

## Etikete göre filtreleme

Tüm [nesne listesi sayfalarında](../lists/) (Kişiler, Aileler, Olaylar, Yerler, Kaynaklar, Alıntılar, Depolar, Notlar, Medyalar) bir etiket filtresi bulunur. Belirli bir etiketin uygulandığı nesneleri yalnızca göstermek için bu filtreyi kullanın.

## Özel etiketler

Gramps Web'de iki etiketin özel bir anlamı vardır:

- **`Blog`** – `Blog` etiketi taşıyan tüm kaynaklar blog gönderisi olarak değerlendirilir ve [Blog](../blog/) görünümünde gösterilir
- **`ToDo`** – `ToDo` etiketi taşıyan tüm notlar araştırma görevi olarak değerlendirilir ve [Görevler](../tasks/) görünümünde gösterilir

Bu etiketler, Blog veya Görevler özelliklerini ilk kez kullandığınızda otomatik olarak oluşturulur. Bu etiketleri yeniden adlandırmak veya silmek, ilgili özelliğin çalışmamasına neden olur.
