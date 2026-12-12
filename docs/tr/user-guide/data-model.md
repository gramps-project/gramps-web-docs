---
title: Gramps verileri nasıl düzenler?
description: Gramps ve Gramps Web'in bir aile ağacını bağlantılı kişiler, aileler, olaylar, yerler ve kaynaklar olarak nasıl düzenlediği ve tarihlerin nasıl girileceği.
---

Gramps Web, bir aile ağacını bir grafik olarak değil, birbirine bağlanan ayrı nesneler (kişiler, aileler, olaylar, yerler, kaynaklar vb.) olarak depolar. Bu nesnelerin birbirleriyle nasıl ilişkilendirildiğini öğrendiğinizde veri girişi öngörülebilir hâle gelir: bağlamak istediğiniz her şeyin önce mevcut olması gerekir.

Gramps Web, Gramps Desktop ile aynı veri modelini kullanır; bu nedenle bu sayfadaki her şey her ikisi için de geçerlidir.

## Yapı taşları

| Nesne | Temsil ettiği şey | Örnekler |
|---|---|---|
| Kişi | Bir birey | Siz, büyükanneniz |
| Aile | Bir çift, çocukları veya her ikisi | Ebeveynleriniz ve çocukları |
| Olay | Tarihi ve yeri olan gerçekleşmiş bir şey | Doğum, evlilik, nüfus sayımı, göç |
| Yer | Coğrafi bir konum | Bir köy, bir cemaat, bir ülke |
| Kaynak | Bir belge veya bilgi derlemesi | Bir cemaat kayıt defteri, nüfus sayımı, kitap |
| Atıf | Bir kaynak içindeki belirli bir referans | Cemaat kayıt defterinin 12. sayfasındaki 3. kayıt |
| Depo | Bir kaynağın saklandığı yer | Bir arşiv, kütüphane, web sitesi |
| Not | Serbest metin | Bir transkripsiyon, araştırma notları |
| Medya nesnesi | Bir dosya | Bir fotoğraf, taranmış bir belge |

Her nesne türünün Gramps Web'de kendi listesi vardır; bkz. [Listeler](../lists/).

## Kişiler ve aileler

Ebeveynler ve çocuklar birbirlerine doğrudan değil, bir **aile** aracılığıyla bağlanır. Bir ailede en fazla iki eş ve istenen sayıda çocuk bulunabilir:

- Ebeveynleriniz ve siz, sizin çocuk olduğunuz aile aracılığıyla birbirine bağlanır.
- Kardeşleriniz, aynı ailenin diğer çocuklarıdır.
- Siz ve eşiniz, çocuklarınızla birlikte sizin eş olduğunuz başka bir aile oluşturursunuz.

Bir kişi bir ailede çocuk, birkaç ailede ise eş olabilir. Her çocuğun ebeveynlerin her biriyle doğum, evlat edinilme veya üvey çocuk olma gibi bir ilişkisi vardır ve her ailenin evli veya medeni birliktelik gibi bir ilişki türü vardır.

Bu nedenle bir kişiye "ebeveyn eklemek", kişiyi bir aileye çocuk olarak eklemek anlamına gelir; [aile ağacı grafiği](../tree-edit/) bunu sizin için tek adımda yapar.

## Olaylar

Doğum, ölüm veya evlilik bir kişinin alanı değil, kendi türü, tarihi, yeri ve açıklaması olan ayrı bir **olaydır**. Kişiler bir olaya bir **rol** ile bağlanır: doğumun gerçekleştiği kişinin rolü "Birincil" olurken başka biri aynı olaya tanık olarak bağlanabilir.

Evlilik gibi bir çiftle ilgili olaylar, eşlerden herhangi birine değil, aileye aittir. Bir olay, kişi başına bir kez girilmek yerine, birkaç kişi tarafından da paylaşılabilir; örneğin bütün bir haneyi listeleyen bir nüfus sayımı kaydı.

Bu durum düzenlemeyi etkiler. Olayın kendisi (türü, tarihi, yeri ve açıklaması), ona bağlı herkes için aynıdır; bu nedenle bir kişinin sayfasından paylaşılan bir olayı düzenlemek, olayı herkes için değiştirir. Bu yüzden düzenleme iletişim kutusu önce diğer katılımcıları listeler ve alanlar yalnızca **Herkes için düzenle** seçeneğinden sonra düzenlenebilir hâle gelir. Bir kişinin olayla olan bağlantısına ait olanlar (rol ile yalnızca o kişi için geçerli olan atıflar, notlar ve öznitelikler), düzenleme modunda olayın sayfasındaki **Katılımcılar** sekmesinden düzenlenir. Buradan katılımcı ekleyebilir ve kaldırabilirsiniz. Örneğin, bir vaftiz ebeveyninin rolü ve "bir işaretle imzalandı" notu, vaftizin kendisine değil, vaftiz ebeveyninin vaftizle olan bağlantısına aittir.

Aynı durum bir kaydın diğer bölümleri için de geçerlidir. Adların, özniteliklerin, adreslerin, bir çocuk ile ailesi arasındaki bağlantının ve bir medya nesnesine olan bağlantının kendi atıfları ve notları olabilir; örneğin yalnızca bir kaynakta bulunan bir ad için bir atıf. Bunları satırın düzenleme iletişim kutusuna ekleyin; bir medya bağlantısı için galerideki kutucuğunda bulunan kalemi kullanın.

## Paylaşılan nesneler: yerler ve kaynaklar

Yerler, kaynaklar, atıflar, depolar, notlar ve medya nesneleri kendi başlarına var olur ve istediğiniz sayıda başka nesne aynı nesneye başvurabilir. Bunun birkaç sonucu vardır:

- **Bir kez oluşturun, birçok kez seçin.** Atalarınızdan on kişinin doğduğu köy tek bir yerdir ve on doğum olayında seçilir. Adını veya koordinatlarını düzeltirseniz düzeltme her yerde geçerli olur.
- **Seçmeden önce oluşturun.** Gramps Web'deki formlarda yalnızca mevcut olan yerler ve kaynaklar seçilebilir. Üst uygulama çubuğundaki **+** (Ekle) düğmesini kullanarak önce yeni bir yer veya kaynak oluşturun.
- **Yerler iç içe olabilir.** Bir yer daha büyük bir yerin içinde bulunabilir: bir köy bir ilçenin, ilçe de bir ülkenin içinde olabilir. Böylece her köy için hiyerarşinin tamamını tekrarlamanız gerekmez.
- **Kaynaklar ve atıflar ayrıdır.** Kaynak, bir bütün olarak cemaat kayıt defteridir; atıf ise bir gerçeği destekleyen, sayfası, tarihi ve ona duyduğunuz güven belirtilen belirli kayıttır. Birçok atıf aynı kaynağa işaret edebilir.

Aynı yeri veya kaynağı yanlışlıkla iki kez oluşturduysanız [yinelenenleri birleştirebilirsiniz](../lists/#merge).

## Bir nesnenin sayfasını düzenleme

Bir kaynak, depo veya medya nesnesinin sayfasında, düzenleme modunda başlığı değiştirmek için başlığa tıklayın (medya nesnesi için açıklamasını değiştirin). Kaydetmek için Enter tuşuna basın, ✓ simgesine tıklayın veya başka bir yere tıklayın; iptal etmek için Escape tuşuna basın veya ✕ simgesine tıklayın.

Bir nesnenin sayfasındaki listelerin çoğu, verdiğiniz sırayı korur; örneğin olaylar, adlar, öznitelikler, adresler, atıflar veya bir ailenin çocukları. Düzenleme modunda bir satır seçin ve yukarı ve aşağı düğmeleriyle taşıyın ya da yeni konumuna sürükleyin: fareyle satıra basıp taşıyın; dokunmatik ekranda satır seçilene kadar basılı tutun. İptal etmek için sürükleme sırasında Escape tuşuna basın. Galerideki medyalar da aynı şekilde yeniden sıralanabilir; bkz. [Profil resimleri](../media/#profile-pictures).

## Ana Kişi

Ana Kişi, aile ağacı grafiklerinin başlangıç noktası olan kişi ve raporların varsayılan başlangıç noktasıdır. Nasıl ayarlanacağını öğrenmek için [İlk giriş](../first-login/) bölümüne bakın.

:::note[Gramps Desktop'tan farkı]
Gramps Desktop'ta Ana Kişi aile ağacı veritabanında depolanır; bu nedenle o veritabanını açan herkes için aynıdır. Gramps Web bunu kullanmaz. Bunun yerine Ana Kişi, her ağaç için ayrı olacak şekilde tarayıcınızda depolanır: diğer kullanıcılarla paylaşılmaz ve sizi farklı bir tarayıcıya veya cihaza takip etmez. Gramps Desktop'tan bir ağaç aktardıktan sonra veya Gramps Web'i başka bir cihazda kullandığınızda yeniden ayarlamanız gerekir.
:::

## Önerilen sıra

Yeni bir aileyi elle girerken aşağıdaki sıra, formlar arasında sürekli gidip gelmenizi önler:

1. **Yerler ve kaynaklar.** İhtiyacınız olan yerleri ve kaynak kaydediyorsanız çalıştığınız kaynağı oluşturun.
2. **Kişiler.** Kişileri doğum ve ölüm tarihleri ve yerleriyle ekleyin. Bunu yapmak için en hızlı yöntem, aileleri sizin için oluşturan Aile Ağacı grafiğinin düzenleme modudur; bkz. [Yeni bir ağaç başlatma](../start-tree/) ve [Aile ağacını düzenleme](../tree-edit/).
3. **Diğer olaylar.** Evliliği eklemek için bir aileyi (örneğin bir kişinin İlişkiler sekmesinden), diğer olayları eklemek için bir kişinin sayfasını açın.
4. **Atıflar.** Bir kaynağın desteklediği kişi, olay veya diğer nesnenin Kaynak Atıfları sekmesinde yeni bir atıf ekleyin, kaynağı seçin ve sayfayı girin.
5. **Notlar ve medyalar.** Transkripsiyonları, fotoğrafları ve taramaları ekleyin; bkz. [Medya dosyaları ekleme](../media/).

## Tarih girme

Bir tarih, ayrı yıl, ay ve gün alanları olarak girilir; bu alanlar bir tarih seçici kullanılarak da doldurulabilir. Bilmediğiniz bölümleri boş bırakın: yalnızca yıl girilmesi geçerli bir tarihtir.
Kesin bir gün tahmin etmek yerine, alanların üzerindeki çiplerden tarihin türünü seçerek gerçekten bildiğiniz şeyi açıklayın. Çiplerin altındaki ipucu, seçilen türü açıklar:

| Bildiğiniz şey | Tür | Örnek |
|---|---|---|
| Tarihin tamamı veya bir bölümü | Normal | 12 Mart 1850 veya yalnızca 1850 |
| Yaklaşık bir tarih | Yaklaşık | yaklaşık 1850 |
| Bir sınır | Önce, Sonra | 1900'dan önce |
| Tarih bir dönem içinde herhangi bir zamanda | Aralık | 1850 ile 1855 arasında ("En erken" ve "En geç" alanları) |
| Bir şey bir dönem boyunca sürdü | Süre | 1850'den 1855'e kadar |

Süre için iki tarihten biri ("Başlangıç" ve "Bitiş") boş bırakılabilir; bu nedenle "1850'den itibaren" veya "1855'e kadar" yalnızca tek tarih içeren bir Süredir.

**Kalite** ve **Takvim** alanları, bir tarihte bunlardan biri kullanıldığında kendiliğinden açılan **Daha fazla seçenek** bölümündedir. Kalite, bir tarihe nasıl ulaştığınızı kaydeder: gerekçeli bir tahmin için "Tahmini", ölüm yaşından hesaplanan doğum yılı gibi başka bilgilerden türetilen bir tarih için "Hesaplanmış".

:::caution[Yaklaşık ve tahmini tarihler her iki yönde 50 yılı kapsar]
Gramps tarihleri karşılaştırırken "yaklaşık" türündeki bir tarihi ve "Tahmini" kalitesine sahip tüm tarihleri, verilen tarihten 50 yıl öncesinden 50 yıl sonrasına kadar uzanan bir aralık olarak değerlendirir. Örneğin, Kişiler listesini 1840 ile 1860 arasında doğan kişiler için filtrelemek, "yaklaşık 1880" doğumlu bir kişiyi de bulur; çünkü bu tarih 1830 ile 1930 arasını kapsayacak şekilde değerlendirilir. Aynı şekilde "önce" ve "sonra" da tarihten 50 yıl öncesine veya sonrasına kadar uzanacak şekilde değerlendirilir.

Bu durum şaşırtıcı sonuçlara yol açabilir; bu nedenle tarihi daraltamadığınız durumlar dışında "yaklaşık" ve "Tahmini" seçeneklerini kullanmayın. Daha kısa bir dönem biliyorsanız "1878 ile 1882 arasında" gibi bir Aralık daha kesin sonuç verir.
:::

Takvim, bir tarihi kendiniz dönüştürmek yerine, özgün kayıtta kullanılan takvimde (örneğin Jülyen takviminde) girmenizi sağlar.
