---
title: Gramps verileri nasıl düzenler?
description: Gramps ve Gramps Web'in bir aile ağacını bağlantılı kişiler, aileler, olaylar, yerler ve kaynaklar olarak nasıl düzenlediği ve tarihlerin nasıl girileceği.
---

Gramps Web, bir aile ağacını grafik olarak değil, birbirine bağlı ayrı nesneler (kişiler, aileler, olaylar, yerler, kaynaklar vb.) olarak depolar. Bu nesnelerin birbirleriyle nasıl ilişkili olduğunu öğrendiğinizde veri girişi öngörülebilir hâle gelir: Bağlamak istediğiniz her şeyin önce mevcut olması gerekir.

Gramps Web, Gramps Desktop ile aynı veri modelini kullanır; bu nedenle bu sayfadaki her şey her ikisi için de geçerlidir.

## Yapı taşları

| Nesne | Temsil ettiği şey | Örnekler |
|---|---|---|
| Kişi | Bir birey | Siz, büyükanneniz |
| Aile | Bir çift, çocukları veya her ikisi | Ebeveynleriniz ve çocukları |
| Olay | Bir tarih ve yerde gerçekleşen bir şey | Doğum, evlilik, nüfus sayımı, göç |
| Yer | Coğrafi bir konum | Bir köy, bucak, ülke |
| Kaynak | Bir belge veya bilgi koleksiyonu | Bir bucak kayıt defteri, nüfus sayımı, kitap |
| Atıf | Bir kaynak içindeki belirli bir referans | Bucak kayıt defterinin 12. sayfasındaki 3. kayıt |
| Depo | Bir kaynağın saklandığı yer | Arşiv, kütüphane, web sitesi |
| Not | Serbest metin | Transkripsiyon, araştırma notları |
| Medya nesnesi | Bir dosya | Fotoğraf, taranmış belge |

Her nesne türünün Gramps Web'de kendi listesi vardır; bkz. [Listeler](../lists/).

## Kişiler ve aileler

Ebeveynler ve çocuklar birbirlerine doğrudan değil, bir **aile** aracılığıyla bağlanır. Bir ailede en fazla iki eş ve istenen sayıda çocuk bulunabilir:

- Ebeveynleriniz ve siz, sizin çocuk olduğunuz aile aracılığıyla birbirine bağlıdır.
- Kardeşleriniz, aynı ailenin diğer çocuklarıdır.
- Siz ve eşiniz, sizin eş olduğunuz başka bir aile oluşturursunuz; çocuklarınız da bu aileye dahildir.

Bir kişi bir ailede çocuk, birkaç ailede ise eş olabilir. Her çocuk, doğum, evlat edinme veya üvey çocuk olma gibi ebeveynlerinin her biriyle bir ilişkiye sahiptir ve her ailenin evli veya medeni birliktelik gibi bir ilişki türü vardır.

Bu nedenle bir kişiye "ebeveyn eklemek", kişiyi bir aileye çocuk olarak eklemek anlamına gelir; [ağaç grafiği](../tree-edit/) bunu sizin için tek adımda yapar.

## Olaylar

Doğum, ölüm veya evlilik bir kişinin alanı değil, türü, tarihi, yeri ve açıklaması olan ayrı bir **olaydır**. Kişiler bir olaya bir **rolle** bağlanır: Doğumun gerçekleştiği kişi "Birincil" rolüne sahipken başka biri aynı olaya tanık olarak bağlanabilir.

Evlilik gibi bir çifti ilgilendiren olaylar, eşlerden birine değil aileye aittir. Bir olay, kişi başına bir kez girilmek yerine, birkaç kişi tarafından da paylaşılabilir; örneğin bütün bir haneyi listeleyen nüfus sayımı kaydı gibi.

Bu durum düzenlemeyi etkiler. Olayın kendisi (türü, tarihi, yeri ve açıklaması) ona bağlı herkes için aynıdır; dolayısıyla bir kişinin sayfasından paylaşılan bir olayı düzenlemek, olayı diğer herkes için de değiştirir. Bu nedenle düzenleme iletişim kutusunda önce diğer katılımcılar listelenir ve alanlar yalnızca **Herkes için düzenle** seçeneğinden sonra düzenlenebilir hâle gelir. Bir kişinin olayla olan bağlantısına ait olan rol ile yalnızca o kişiye uygulanan atıflar, notlar ve öznitelikler, düzenleme modunda olayın sayfasındaki **Katılımcılar** sekmesinden düzenlenir. Burada katılımcıları ekleyebilir ve kaldırabilirsiniz. Örneğin bir vaftiz ebeveyninin rolü ve "bir işaretle imzalandı" notu, vaftizin kendisine değil, vaftiz ebeveyninin vaftizle olan bağlantısına aittir.

## Paylaşılan nesneler: yerler ve kaynaklar

Yerler, kaynaklar, atıflar, depolar, notlar ve medya nesneleri kendi başlarına var olur ve başka nesnelerin istedikleri sayısı aynı nesneye başvurabilir. Bunun birkaç sonucu vardır:

- **Bir kez oluşturun, birçok kez seçin.** Atalarınızdan on tanesinin doğduğu köy tek bir yerdir ve on doğum olayında seçilir. Adını veya koordinatlarını düzeltirseniz düzeltme her yerde uygulanır.
- **Seçmeden önce oluşturun.** Gramps Web'deki formlar yalnızca mevcut yerleri ve kaynakları seçer. Önce üst uygulama çubuğundaki **+** (Ekle) düğmesini kullanarak yeni bir yer veya kaynak oluşturun.
- **Yerler iç içedir.** Bir yer, daha büyük bir yerin içinde bulunabilir (örneğin bir köy bir ilçenin, ilçe de bir ülkenin içinde olabilir); böylece her köy için hiyerarşinin tamamını tekrarlamanız gerekmez.
- **Kaynaklar ve atıflar ayrıdır.** Kaynak, bir bütün olarak bucak kayıt defteridir; atıf ise bir olguyu destekleyen, sayfası, tarihi ve ona duyduğunuz güveni içeren belirli kayıttır. Birçok atıf aynı kaynağa işaret edebilir.

Aynı yeri veya kaynağı yanlışlıkla iki kez oluşturduysanız [kopyaları birleştirebilirsiniz](../lists/#merge).

## Bir nesnenin sayfasını düzenleme

Bir kaynak, depo veya medya nesnesinin sayfasında, düzenleme modunda başlığını değiştirmek için başlığa tıklayın (medya nesnesi için açıklamasını değiştirin). Kaydetmek için Enter tuşuna basın, ✓ düğmesine tıklayın veya başka bir yere tıklayın; iptal etmek için Escape tuşuna basın veya ✕ düğmesine tıklayın.

Bir nesnenin sayfasındaki listelerin çoğu, verdiğiniz sırayı korur; örneğin olaylar, adlar, öznitelikler, adresler, atıflar veya bir ailenin çocukları. Düzenleme modunda bir satır seçin ve yukarı ve aşağı düğmeleriyle taşıyın veya yeni konumuna sürükleyin: fareyle satıra basıp taşıyın; dokunmatik ekranda satır seçilene kadar basılı tutun. İptal etmek için sürüklerken Escape tuşuna basın. Galerideki medya da aynı şekilde yeniden sıralanabilir; bkz. [Profil resimleri](../media/#profile-pictures).

## Ana Kişi

Ana Kişi, aile ağacı grafiklerinin başlangıç aldığı kişi ve raporlar için varsayılan başlangıç noktasıdır. Nasıl ayarlanacağını öğrenmek için [İlk giriş](../first-login/) bölümüne bakın.

:::note[Gramps Desktop'tan farklı]
Gramps Desktop'ta Ana Kişi aile ağacı veritabanında depolanır; bu nedenle o veritabanını açan herkes için aynıdır. Gramps Web bunu kullanmaz. Bunun yerine Ana Kişi, her ağaç için ayrı ayrı tarayıcınızda depolanır: diğer kullanıcılarla paylaşılmaz ve farklı bir tarayıcıya veya cihaza geçerken sizinle birlikte aktarılmaz. Gramps Desktop'tan bir ağaç içe aktardıktan sonra veya Gramps Web'i başka bir cihazda kullandığınızda bu kişiyi yeniden ayarlamanız gerekir.
:::

## Önerilen sıra

Yeni bir aileyi elle girerken aşağıdaki sıra, formlar arasında sürekli gidip gelmenizi önler:

1. **Yerler ve kaynaklar.** İhtiyacınız olan yerleri ve kaynak kaydediyorsanız, üzerinde çalıştığınız kaynağı oluşturun.
2. **Kişiler.** Kişileri doğum ve ölüm tarihleri ile yerleriyle birlikte ekleyin. Bunu yapmak için en hızlı yöntem, sizin için aileleri oluşturan Aile Ağacı grafiğinin düzenleme modudur; bkz. [Yeni bir ağaç başlatma](../start-tree/) ve [Aile ağacını düzenleme](../tree-edit/).
3. **Diğer olaylar.** Evliliği eklemek için bir aileyi (örneğin bir kişinin İlişkiler sekmesinden), diğer olayları eklemek için de kişinin sayfasını açın.
4. **Atıflar.** Bir kaynağın desteklediği kişi, olay veya diğer nesnenin Kaynak Atıfları sekmesinde yeni bir atıf ekleyin, kaynağı seçin ve sayfayı girin.
5. **Notlar ve medya.** Transkripsiyonları, fotoğrafları ve taramaları ekleyin; bkz. [Medya dosyaları ekleme](../media/).

## Tarih girme

Bir tarih, tarih seçici kullanılarak da doldurulabilen ayrı yıl, ay ve gün alanları olarak girilir. Bilmediğiniz kısımları boş bırakın: yalnızca yıl geçerli bir tarihtir.
Kesin bir gün tahmin etmek yerine, alanların üzerindeki düğmeleri kullanarak tarihin türünü seçip gerçekten bildiğiniz şeyi açıklayın. Düğmelerin altındaki ipucu, seçilen türü açıklar:

| Bildiğiniz şey | Tür | Örnek |
|---|---|---|
| Kesin tarih veya tarihin bir kısmı | Normal | 12 Mart 1850 veya yalnızca 1850 |
| Yaklaşık bir tarih | Yaklaşık | yaklaşık 1850 |
| Bir sınır | Önce, Sonra | 1900'dan önce |
| Tarih bir dönem içinde herhangi bir zamanda | Aralık | 1850 ile 1855 arasında ("En erken" ve "En geç" alanları) |
| Bir şey bir dönem boyunca sürdü | Süre | 1850'den 1855'e kadar |

Süre için iki tarihten biri ("Başlangıç" ve "Bitiş") boş bırakılabilir; dolayısıyla "1850'den itibaren" veya "1855'e kadar" yalnızca tek tarih içeren bir Süredir.

**Kalite** ve **Takvim** alanları, bir tarihte bunlardan biri kullanıldığında kendiliğinden açılan **Daha fazla seçenek** bölümünün altındadır. Kalite, bir tarihe nasıl ulaştığınızı kaydeder: Bilinçli bir tahmin için "Tahmini", ölüm yaşı gibi başka bilgilerden türetilen bir tarih için "Hesaplanan" kullanılır.

:::caution[Yaklaşık ve tahmini tarihler her iki yönde 50 yılı kapsar]
Gramps tarihleri karşılaştırırken "yaklaşık" türündeki bir tarihi ve "Tahmini" kalitesine sahip herhangi bir tarihi, verilen tarihten 50 yıl öncesinden 50 yıl sonrasına kadar uzanan bir aralık olarak kabul eder. Örneğin, Kişiler listesini 1840 ile 1860 arasında doğan kişiler için filtrelemek, "yaklaşık 1880" doğumlu bir kişiyi de bulur; çünkü bu tarihin 1830 ile 1930 arasını kapsadığı kabul edilir. Aynı şekilde "önce" ve "sonra" da tarihten 50 yıl öncesine veya sonrasına kadar uzanacak şekilde değerlendirilir.

Bu durum şaşırtıcı sonuçlara yol açabilir; bu nedenle "yaklaşık" ve "Tahmini" seçeneklerini yalnızca tarihi daha fazla daraltamadığınızda kullanın. Daha kısa bir dönem biliyorsanız, "1878 ile 1882 arasında" gibi bir Aralık daha kesin sonuç verir.
:::

Takvim, tarihi kendiniz dönüştürmek yerine özgün kayıtta kullanılan takvimle (örneğin Jülyen takvimiyle) girmenizi sağlar.
