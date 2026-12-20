---
title: Yerleşik görev yönetimini kullanma
description: Gramps Web'in yerleşik görev yönetimiyle soy araştırmanızı planlama, önceliklendirme ve belgeleme.
---

Gramps Web, yerleşik bir soybilimsel görev yönetimi aracı içerir. Bu araç, araştırmacıların görevlerini planlamasını ve önceliklendirmesini, ayrıca belgelemelerini sağlar. Görevlerin Gramps veritabanında kaynaklar olarak temsil edilmesinin nedeni budur. Bir görevi tamamladıktan sonra, görevle ilişkili içerik araştırma sürecini belgeleyen bir kaynak olarak kullanılabilir.

## Görev temelleri

Görevler aşağıdaki özelliklere sahiptir:

- Durum. Bu değer "Açık", "Devam Ediyor", "Engellendi" veya "Tamamlandı" olabilir
- Öncelik. Bu değer "Düşük", "Orta" veya "Yüksek" olabilir
- Etiketler. Etiketler, temel kaynağın normal Gramps etiketleridir. (Tüm görevlerde, onları görev olarak tanımlamak için ek olarak `ToDo` etiketi bulunur; ancak karmaşayı önlemek için bu etiket görev listesinde gizlenir.)
- Başlık. Görev listesinde gösterilir
- Açıklama. Sorun bildirimini açıklamak ve ayrıca kaydedilen ilerlemeyi belgelemek için kullanılabilen zengin metin alanı
- Medya. Göreve eklenen tüm medya dosyaları

## Görev oluşturma

Görevler normal Gramps nesneleri olduğundan, diğer nesneleri (kişiler veya olaylar gibi) düzenleyebilen ya da oluşturabilen aynı kullanıcı grubu tarafından düzenlenebilir veya oluşturulabilir.

Görev oluşturmak için görev listesi sayfasındaki + düğmesine tıklayın. En az bir başlık, isteğe bağlı olarak da bir öncelik, açıklama, ekler ve etiketler girin. Oluşturma sırasında durum her zaman "Açık" olur.

## Görev listesi

Varsayılan olarak görev listesi duruma göre sıralanır; tamamlanan görevler en sonda yer alır. Her durum içinde ise önceliğe göre, en yüksek öncelik en üstte olacak şekilde sıralanır. Filtre çubuğundaki sıralama menüsü, önceliğe, başlığa veya son değişikliğe (en yeniden en eskiye) göre de sıralama yapar.

Açmak için bir göreve tıklayın. Düzenleme izinlerine sahip kullanıcılar, durumunu doğrudan listede değiştirmek için bir görevin durum simgesine de tıklayabilir; örneğin görevi tamamlandı olarak işaretleyebilir.

Listenin üzerindeki **filtre** düğmesi görevleri başlığa, duruma, önceliğe veya etikete göre, bir [GOQL](../goql/) ifadesiyle ya da [gelişmiş filtre](../lists/#advanced-filter) ile filtreler. Birden fazla durum veya öncelik seçildiğinde, bunlardan herhangi birine sahip görevler gösterilir; örneğin tüm açık ve engellenmiş görevler.

### Pano görünümü

Filtre çubuğunun sonundaki düğmeler, liste ile her durum için bir sütun içeren pano arasında geçiş yapar. Düzenleme izinlerine sahip kullanıcılar, durumunu değiştirmek için bir görevi başka bir sütuna sürükleyebilir. Bir sütun içinde görevler her zaman önce önceliğe, ardından son değişikliğe göre sıralanır. Birden fazla görevi aynı anda değiştirmek için listeyi kullanın.

### Gizli tamamlanmış görevler

Tamamlanmış görevler, son değişikliklerinden 14 gün sonra hem listede hem de panoda gizlenir. **… daha eski tamamlanmış görevleri göster** düğmesi bunları geçici olarak geri getirir. Filtre çubuğundaki **Tamamlanmış görevleri gizle** düğmesi farklı bir gün sayısı belirlemenizi veya bunların tümünü kalıcı olarak göstermenizi sağlar.

Bu ayar ve liste ile pano arasındaki seçim, tarayıcınızda her ağaç için ayrı ayrı saklanır ve diğer kullanıcıları etkilemez.

## Görevi düzenleme

Görev sayfasında, diğer Gramps nesnelerinde olduğu gibi ayrı bir "düzenleme modu" bulunmaz:

- Düzenlemek için başlığa tıklayın. Kaydetmek için Enter tuşuna basın, ✓ işaretine veya başka bir yere tıklayın; iptal etmek için Escape tuşuna basın veya ✕ işaretine tıklayın.
- Durum ve öncelik değişiklikleri hemen uygulanır.
- Açıklamayı veya ekleri düzenlemek için bölüm başlığının yanındaki düzenleme düğmesine tıklayın. Açıklama, altındaki "kaydet" düğmesiyle kaydedilir; eklerin düzenlenmesi **Bitti** düğmesiyle sonlandırılır.
- Kilit düğmesi, görevin özel olup olmadığını belirler. Görevin açıklaması da aynı gizlilik düzeyine sahip olur.

Düzenleme izinleri olmayan kullanıcılar durumu ve önceliği metin olarak görür; içeriği olmayan bölümler ise gizlenir.

Düzenleyiciler, başlığın altında iki düğme daha görür: **Kaynağı düzenle**, görevi temsil eden kaynağı açar; burada kaynağın diğer notları, alıntıları ve öznitelikleri düzenlenebilir. **Sil**, bir onaydan sonra görevi siler ve görev listesine döner; görüntülenen iletide görevi geri yüklemek için bir geri alma düğmesi bulunur.

## Görev özelliklerini toplu olarak değiştirme

Düzenleme izinlerine sahip kullanıcılar, görev listesinin her satırında bir onay kutusu görür. Görevleri seçin ve seçilen tüm görevleri aynı anda değiştirmek için listenin üzerindeki **Önceliği ayarla** veya **Durumu ayarla** seçeneklerini kullanın.

## Gramps Desktop'ta görevler

Gramps Web aracılığıyla görev eklerken hem kaynaklara hem de notlara `ToDo` etiketi eklenir; böylece görevler masaüstündeki [To Do Notes Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) ile [To Do Report](https://gramps-project.org/wiki/index.php/Addon:ToDoReport) içinde de görünür.

Gramps Desktop'ta görev eklemek veya düzenlemek için aşağıdaki yönergeleri kullanın

- `ToDo` etiketine sahip bir kaynak ekleyin ve görev başlığını başlık olarak kullanın
- İsteğe bağlı olarak kaynağa `ToDo` etiketine sahip, türü "To Do" olan ve açıklamayı metin olarak içeren bir not ekleyin
- Bir "Status" özniteliği ekleyin ve bunu "Open", "In Progress", "Blocked" veya "Done" olarak ayarlayın
- Bir "Priority" özniteliği ekleyin ve düşük için 9, orta için 5 veya yüksek için 1 olarak ayarlayın (sezgilere aykırı olan bu değerler iCalendar belirtiminden alınmıştır)
