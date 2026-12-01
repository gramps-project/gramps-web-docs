---
title: Yerleşik görev yönetimini kullanma
description: Gramps Web'in yerleşik görev yönetimiyle soy araştırmanızı nasıl planlayacağınızı, önceliklendireceğinizi ve belgeleyebileceğinizi öğrenin.
---

Gramps Web, yerleşik bir soybilimsel görev yönetimi aracı içerir. Bu araç, araştırmacıların görevlerini planlamasını ve önceliklendirmesini, ayrıca belgelemelerini sağlar. Bu nedenle görevler, Gramps veritabanında kaynaklar olarak temsil edilir. Bir görevi tamamladıktan sonra, ilgili içerik araştırma sürecini belgeleyen bir kaynak olarak kullanılabilir.

## Görev temelleri

Görevler şu özelliklere sahiptir:

- Durum. Bu, "Açık", "Devam Ediyor", "Engellendi" veya "Tamamlandı" olabilir
- Öncelik. Bu, "Düşük", "Orta" veya "Yüksek" olabilir
- Etiketler. Etiketler, temel kaynağın normal Gramps etiketleridir. (Tüm görevlerde ayrıca onları görev olarak tanımlamak için `ToDo` etiketi bulunur, ancak karmaşayı önlemek amacıyla bu etiket görev listesinde gizlenir.)
- Başlık. Görev listesinde gösterilir
- Açıklama. Sorun bildirimini açıklamak ve ayrıca kaydedilen ilerlemeleri belgelemek için kullanılabilen zengin metin alanı
- Medya. Göreve eklenmiş tüm medya dosyaları

## Görev oluşturma

Görevler normal Gramps nesneleri olduğundan, diğer nesneleri (kişiler veya olaylar gibi) düzenleyebilen ya da oluşturabilen aynı kullanıcı grubu tarafından düzenlenebilir veya oluşturulabilir.

Bir görev oluşturmak için görev listesi sayfasındaki + düğmesine tıklayın. En azından bir başlık girin; isteğe bağlı olarak bir öncelik, açıklama, ekler ve etiketler de girebilirsiniz. Oluşturma sırasında durum her zaman "Açık" olur.

## Görev listesi

Varsayılan olarak görev listesi duruma göre (tamamlanan görevler en sonda) ve her durum içinde önceliğe göre, en yüksek öncelik ilk sırada olacak şekilde sıralanır. Filtre çubuğundaki sıralama menüsü de önceliğe, başlığa veya son değişikliğe (en yeni ilk sırada) göre sıralama yapar.

Görevi açmak için bir göreve tıklayın. Düzenleme izinlerine sahip kullanıcılar, durumu doğrudan listede değiştirmek için bir görevin durum simgesine de tıklayabilir; örneğin görevi tamamlandı olarak işaretleyebilir.

Listenin üzerindeki **filtre** düğmesi, görevleri bir [GOQL](../goql/) ifadesiyle veya [gelişmiş filtre](../lists/#advanced-filter) ile başlığa, duruma, önceliğe ya da etikete göre filtreler. Birden fazla durum veya öncelik seçildiğinde, bunlardan herhangi birine sahip görevler gösterilir; örneğin tüm açık ve engellenmiş görevler.

## Görevi düzenleme

Görev sayfasında, diğer Gramps nesnelerinde olduğu gibi ayrı bir "düzenleme modu" bulunmaz:

- Düzenlemek için başlığa tıklayın. Kaydetmek için Enter tuşuna basın, ✓ simgesine tıklayın veya başka bir yere tıklayın; iptal etmek için Escape tuşuna basın veya ✕ simgesine tıklayın.
- Durum ve öncelikteki değişiklikler hemen uygulanır.
- Açıklamayı veya ekleri düzenlemek için bölüm başlığının yanındaki düzenleme düğmesine tıklayın. Açıklama, altındaki "kaydet" düğmesiyle kaydedilir; ekleri düzenleme işlemi **Tamamlandı** ile sona erer.
- Kilit düğmesi, görevin gizli olup olmadığını belirler. Görevin açıklaması da aynı gizlilik ayarına sahip olur.

Düzenleme izinleri olmayan kullanıcılar, durumu ve önceliği metin olarak görür; içerik bulunmayan bölümler gizlenir.

Başlığın altında, düzenleyiciler iki düğme daha görür: **Kaynağı Düzenle**, görevi temsil eden kaynağı açar; burada kaynağın diğer notları, atıfları ve öznitelikleri düzenlenebilir. **Sil**, bir onaydan sonra görevi siler ve görev listesine döner; görünen mesajda görevi geri yüklemek için bir geri alma düğmesi bulunur.

## Görev özelliklerini toplu olarak değiştirme

Düzenleme izinlerine sahip kullanıcılar, görev listesinin her satırında bir onay kutusu görür. Görevleri seçin ve seçilen tüm görevleri aynı anda değiştirmek için listenin üzerindeki **Önceliği Ayarla** veya **Durumu Ayarla** seçeneklerini kullanın.

## Gramps Desktop'ta görevler

Gramps Web aracılığıyla görev eklerken hem kaynaklara hem de notlara `ToDo` etiketi eklenir; böylece görevler masaüstündeki [Yapılacak Notları Gramplet'i](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) ve [Yapılacak Raporu](https://gramps-project.org/wiki/index.php/Addon:ToDoReport) içinde görünür.

Gramps Desktop'ta görev eklemek veya düzenlemek için aşağıdaki yönergeleri kullanın

- `ToDo` etiketine sahip bir kaynak ekleyin ve başlık olarak görev başlığını kullanın
- İsteğe bağlı olarak kaynağa `ToDo` etiketine ve "Yapılacak" türüne sahip bir not ekleyin ve açıklamayı metin olarak girin
- Bir "Durum" özniteliği ekleyin ve bunu "Açık", "Devam Ediyor", "Engellendi" veya "Tamamlandı" olarak ayarlayın
- Bir "Öncelik" özniteliği ekleyin ve düşük için 9, orta için 5 veya yüksek için 1 olarak ayarlayın (sezgisel olmayan bu değerler iCalendar belirtiminden alınmıştır)
