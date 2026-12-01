---
title: Listeler
description: Gramps Web'in liste görünümlerinde nesneleri sıralama, filtreleme, silme, etiketleme ve birleştirmenin yanı sıra gelişmiş ve kayıtlı filtreleri kullanma.
---

Gramps Web'deki her nesne türünün bir liste görünümü vardır: Kişiler, Aileler, Olaylar, Yerler, Kaynaklar, Atıflar, Depolar, Notlar ve Medya. Bunların tümü aynı şekilde çalışır ve toplu sıralama, filtreleme ve düzenleme için aynı araçları paylaşır.

## Sıralama ve sayfalama

O sütuna göre sıralamak için bir sütun başlığına tıklayın; sıralama yönünü tersine çevirmek için tekrar tıklayın. Sıralama sunucu tarafından gerçekleştirilir; bu nedenle yalnızca görüntülediğiniz sayfaya değil, listenin tamamına uygulanır.

Uzun listeler sayfalara bölünür. Sayfalar arasında geçiş yapmak için alttaki sayfalama denetimlerini kullanın.

Dar ekranlarda tablo otomatik olarak kompakt bir düzene geçer; böylece liste görünümleri telefonda da kullanılabilir.

## Sütunları seçme

**Sütunlar** iletişim kutusunu açmak için listenin üzerindeki araç çubuğunun sağ ucunda bulunan dişli simgesine tıklayın. Bir sütunu göstermek veya gizlemek için ilgili kutuyu işaretleyin ya da işaretini kaldırın. **Sıfırla**, o liste için varsayılan seçimi geri yükler.

En az bir sütun görünür kalmalıdır; bu nedenle görünür kalan son sütunun işareti kaldırılamaz.

Varsayılan sütunların yanı sıra her listede bir **Etiketler** sütunu ve özel kayıtları görüntüleyebilen kullanıcılar için her özel nesnenin yanında kilit gösteren bir **Gizlilik** sütunu bulunur. Bir listenin sütun seçimini daha önce değiştirdiyseniz, **Etiketler** gibi yeni sütunlar otomatik olarak eklenmez; bunları iletişim kutusundan işaretleyin.

Sütun seçiminiz nesne türü ve aile ağacı başına hatırlanır. Seçim tarayıcınızda saklanır; bu nedenle diğer kullanıcılar tarafından görülemez – ancak başka bir tarayıcıya veya cihaza da aktarılmaz.

## Filtreleme

Filtre panelini açmak için **filtre** düğmesine tıklayın. Birleştirilebilen üç filtreleme yöntemi sunulur:

- Nesne türüne bağlı olarak daraltılabilir bölümlerde bulunan **Hazır filtreler**. Örneğin kişiler için ada, doğum yılına, ölüm yılına, çeşitli kişi özelliklerine, ilişkilendirme sayısına, etiketlere ve bir nesnenin özel ya da herkese açık olup olmadığına göre filtreleme yapabilirsiniz. Aileler baba, anne veya çocuğun adına göre; kaynaklar yazara göre; yerler ve depolar ise türlerine göre filtrelenebilir.
- **Gelişmiş filtre** – hazır filtrelerle ifade edilemeyen filtreler için, aşağıda açıklanan [koşul oluşturucu](#advanced-filter).
- **GOQL** – sözdizimi vurgulamalı [Gramps Nesne Sorgu Dili](../goql/) ifadesi için bir metin alanı. İfadeyi yazın ve Enter'a basın veya **Uygula**'ya tıklayın. İfade geçersizse alan hata olarak işaretlenir. Bir ifade diğer filtrelerin üzerine uygulanır.

Etkin filtreler, araç çubuğunun altındaki bir satırda çipler olarak gösterilir. Tek bir filtreyi çipin temizleme düğmesine tıklayarak kaldırın veya tüm filtreleri aynı anda kaldırmak için **Tüm filtreleri temizle** seçeneğini kullanın.

### Gelişmiş filtre

Koşul oluşturucuyu açmak için filtre panelinin altındaki **Gelişmiş filtre** seçeneğine tıklayın. Oluşturucudaki koşullar, Gramps Desktop'tan bildiğiniz “&lt;ad&gt; değerine sahip kişiler” veya “&lt;kişinin&gt; ataları” gibi filtre kurallarıdır.

- Bir kural seçmek için **Koşul ekle** seçeneğine tıklayın. Kurallar kategoriler halinde gruplandırılmıştır ve ada veya açıklamaya göre aranabilir.
- Kuralın parametrelerini doldurun. Her parametrenin eşleşen bir girişi vardır; örneğin tarih alanı, etiket seçici veya kişi ya da yer için nesne seçici.
- Bir grubun koşullarının nasıl birleştirileceğini seçin: **Tüm koşullar**, **Herhangi bir koşul** veya bunların yanındaki menü aracılığıyla **Tam olarak bir koşul**.
- Kendi birleştirme yöntemiyle başka bir koşul grubu eklemek için **Grup ekle** seçeneğine tıklayın.
- Tersine çevirmek için bir koşul veya grup üzerinde **Değil** seçeneğini belirleyin.

Listeyi filtrelemek için **Uygula**'ya tıklayın.

Oluşturucuyu açtığınızda etkin olan hazır filtreler ve GOQL ifadesi, burada koşullar olarak görünür. Birden çok ifadeyi **Herhangi bir koşul** ile birleştirmek gibi amaçlarla bir GOQL ifadesi kendi başına bir koşul olarak da eklenebilir. Oluşturduğunuz filtre hazır filtrelerle ifade edilebiliyorsa, uygulama sonrasında bu filtrelerle birlikte gösterilir. Aksi takdirde tek bir **Gelişmiş filtre** çipi olarak gösterilir ve filtre panelinde oluşturucuyu yeniden açmak için bir **Düzenle** düğmesi sunulur.

:::note
Gramps Desktop'ta kaydedilmiş özel filtrelere başvuran kurallar oluşturucuda kullanılamaz. Gramps Web API 3.24 veya daha yeni sürümlerde kurallar dilinizde gösterilir.
:::

#### Kayıtlı filtreler

Oluşturduğunuz bir filtreyi yeniden kullanmak için koşul oluşturucuda **Kaydet** seçeneğine tıklayın ve filtreye bir ad verin. Mevcut bir adla kaydetmek o filtrenin yerine geçer. Oluşturucudaki **Kayıtlı filtreler**, geçerli nesne türü için kayıtlı filtreleri listeler; bir filtre seçtiğinizde filtre oluşturucuya yüklenir ve burada **Uygula**'ya tıklamadan önce filtreyi değiştirebilirsiniz.

Kayıtlı filtreler tarayıcınızda, aile ağacı ve nesne türü başına saklanır; bu nedenle diğer kullanıcıların kullanımına açık değildir ve diğer cihazlarınızda da bulunmaz.

Ağaç değiştiğinde, örneğin artık silinmiş bir kişiye başvuruyorsa, kayıtlı bir filtre çalışmayı durdurabilir (bu durumda nesne seçicide “Bulunamadı” gösterilir). Koşul düzeltilene kadar böyle bir filtre uygulanamaz veya kaydedilemez.

## Nesneleri seçme ve toplu olarak işlem yapma

Düzenleme izinlerine sahip kullanıcılar, filtre düğmesinin yanında bir **Seç** düğmesi görür. Her satıra bir onay kutusu ekleyen seçim moduna girmek için bu düğmeye tıklayın.

İstediğiniz nesneleri işaretleyin; seçilen nesne sayısını gösteren bir araç çubuğu ile birlikte bir **Eylem** açılır menüsü ve bir **Uygula** düğmesi görünür.

Tablo başlığındaki onay kutusu geçerli sayfadaki tüm nesneleri seçer. Geçerli filtrelerle daha fazla nesne eşleşiyorsa araç çubuğunda **Tümünü seç (N)** seçeneği sunulur; bu seçenek tüm sayfalardaki eşleşen N nesnenin tamamını seçer. Bir satırın işaretini kaldırmak, sayfayı veya filtreleri değiştirmek ya da seçim modundan çıkmak bu seçimi sonlandırır.

### Silme

Bir veya daha fazla nesne seçin, **Sil** seçeneğini belirleyin ve **Uygula**'ya tıklayın. Bir onay iletişim kutusu, işlemin geri alınamayacağı konusunda uyararak onayınızı ister.

On nesneden fazlasının silinmesi arka plan görevi olarak çalıştırılır. İlerleme durumu **Uygula** düğmesinin yanında ve [Bildirimler](../notifications/) bölümünde gösterilir; işlem tamamlandığında liste yeniden yüklenir.

:::tip
Silme işlemleri, diğer tüm değişiklikler gibi [revizyon geçmişine](../revisions/) kaydedilir; bu nedenle yanlışlıkla yapılan toplu silme, ilgili işlemi geri alarak tersine çevrilebilir.
:::

### Etiketler ve gizlilik

**Etiket ekle**, **Etiketi kaldır** ve **Gizlilik** eylemleri, seçilen tüm nesneleri aynı anda değiştirir (Gramps Web API 3.26 veya daha yeni sürüm gerektirir):

- **Etiket ekle**, mevcut bir etiketi veya iletişim kutusunda oluşturduğunuz yeni bir etiketi ekler.
- **Etiketi kaldır**, etikete sahip seçili nesnelerden etiketi kaldırır.
- **Gizlilik**, seçili nesneleri özel veya herkese açık olarak işaretler. Bu işlem yalnızca nesnelerin kendisini değiştirir; nesnelerin parçalarını veya bağlantı verdikleri kayıtları değiştirmez – [Özel kayıtlar](../privacy/) bölümüne bakın.

Silme işleminde olduğu gibi, on nesneden fazlasının düzenlenmesi arka plan görevi olarak çalıştırılır. Değişiklikler [revizyon geçmişine](../revisions/) tek bir işlem olarak kaydedilir; böylece tümü birlikte geri alınabilir.

### Birleştirme

**Tam olarak iki** nesne seçin, **Birleştir** seçeneğini belirleyin ve **Uygula**'ya tıklayın. Bir iletişim kutusu, birleştirilen nesnenin birincil verilerini hangi nesnenin sağlayacağını sorar; birincil olarak korumak istediğiniz nesneye tıklayın. Diğer nesnenin verileri bu nesneyle birleştirilir ve başvurular güncellenir.

Birleştirme kişiler, aileler, olaylar, yerler, kaynaklar ve atıflar için kullanılabilir. Depolar, notlar ve medya nesneleri için kullanılamaz.

Medya görünümünde seçim hem galeri hem de liste düzeninde çalışır: seçim modunda bir kutucuğa veya satıra tıklamak seçimini değiştirir. Medya nesneleri birleştirilemez.

Geçerli bir seçim olmadan bir eylem seçerseniz – örneğin yalnızca bir nesne seçiliyken birleştirme yaparsanız – bir iletişim kutusu neyin gerekli olduğunu açıklar.
