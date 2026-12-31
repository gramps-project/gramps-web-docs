---
title: Gramps verileri nasıl düzenler?
description: Gramps ve Gramps Web'in aile ağacını birbirine bağlı kişiler, aileler, olaylar, yerler ve kaynaklar olarak nasıl düzenlediği ve tarihlerin nasıl girileceği.
---

Gramps Web, bir aile ağacını grafik olarak değil, birbirine bağlanan ayrı nesneler (kişiler, aileler, olaylar, yerler, kaynaklar ve benzerleri) olarak depolar. Bu nesnelerin birbirleriyle nasıl ilişkilendirildiğini öğrendiğinizde veri girişi öngörülebilir hâle gelir: Bağlantı kurmak istediğiniz her şeyin önce mevcut olması gerekir.

Gramps Web, Gramps Desktop ile aynı veri modelini kullanır; bu nedenle bu sayfadaki her şey her ikisi için de geçerlidir.

## Temel yapı taşları

| Nesne | Temsil ettiği şey | Örnekler |
|---|---|---|
| Kişi | Bir birey | Siz, büyükanneniz |
| Aile | Bir çift, çocukları veya her ikisi | Ebeveynleriniz ve çocukları |
| Olay | Tarihi ve yeri olan bir şeyin gerçekleşmesi | Doğum, evlilik, nüfus sayımı, göç |
| Yer | Coğrafi bir konum | Bir köy, bir mahalle, bir ülke |
| Kaynak | Bir belge veya bilgi koleksiyonu | Bir mahalle kayıt defteri, bir nüfus sayımı, bir kitap |
| Atıf | Bir kaynak içindeki belirli bir referans | Mahalle kayıt defterinin 12. sayfası, 3. kaydı |
| Arşiv | Bir kaynağın saklandığı yer | Bir arşiv, bir kütüphane, bir web sitesi |
| Not | Serbest metin | Bir transkripsiyon, araştırma notları |
| Medya nesnesi | Bir dosya | Bir fotoğraf, taranmış bir sertifika |

Her nesne türünün Gramps Web'de kendi listesi vardır; bkz. [Listeler](../lists/).

## Kişiler ve aileler

Ebeveynler ve çocuklar birbirlerine doğrudan değil, bir **aile** aracılığıyla bağlanır. Bir aile en fazla iki eşe ve istenilen sayıda çocuğa sahip olabilir:

- Ebeveynleriniz ve siz, sizin çocuk olduğunuz aile aracılığıyla birbirinize bağlısınız.
- Kardeşleriniz, aynı ailenin diğer çocuklarıdır.
- Siz ve eşiniz, sizin eş olduğunuz ve çocuklarınızla birlikte yer aldığınız başka bir aile oluşturursunuz.

Bir kişi bir ailede çocuk, birkaç ailede ise eş olabilir. Her çocuğun ebeveynlerinin her biriyle doğum, evlat edinme veya üvey çocuk gibi bir ilişkisi vardır ve her ailenin evli veya medeni birliktelik gibi bir ilişki türü vardır.

Bu nedenle bir kişiye "ebeveyn eklemek", kişiyi bir aileye çocuk olarak eklemek anlamına gelir; [ağaç grafiği](../tree-edit/) bunu sizin için tek adımda yapar.

## Olaylar

Doğum, ölüm veya evlilik bir kişinin alanı değil, türü, tarihi, yeri ve açıklaması olan bağımsız bir **olaydır**. Kişiler bir olaya bir **rolle** bağlanır: Doğumun gerçekleştiği kişinin rolü "Birincil" olurken başka biri aynı olaya tanık olarak bağlanabilir.

Evlilik gibi bir çifti ilgilendiren olaylar, eşlerden birine değil aileye aittir. Bir olay, örneğin bütün bir haneyi listeleyen bir nüfus kaydı gibi, kişi başına bir kez girilmek yerine birkaç kişi tarafından da paylaşılabilir.

Bu durum düzenlemeyi etkiler. Olayın kendisi (türü, tarihi, yeri ve açıklaması) ona bağlı herkes için aynıdır; bu nedenle bir kişinin sayfasından paylaşılan bir olayı düzenlemek, olayı bağlı olduğu herkes için değiştirir. Bu nedenle düzenleme iletişim kutusu önce diğer katılımcıları listeler ve alanlar yalnızca **Herkes için düzenle** seçeneğinden sonra düzenlenebilir hâle gelir. Bir kişinin olayla olan bağlantısına ait bilgiler (rol ile yalnızca o kişiye uygulanan atıflar, notlar ve öznitelikler), olayın sayfasında, düzenleme modundaki **Katılımcılar** sekmesinden düzenlenir. Buradan katılımcıları ekleyebilir ve kaldırabilirsiniz. Örneğin bir vaftiz ebeveyninin rolü ve "işaretle imzaladı" notu, vaftizin kendisine değil, vaftiz ebeveyninin vaftizle olan bağlantısına aittir.

Aynı durum bir kaydın diğer bölümleri için de geçerlidir. Adların, özniteliklerin, adreslerin, ilişkilerin, bir çocuk ile ailesi arasındaki bağlantının ve bir medya nesnesine olan bağlantının kendilerine ait atıfları ve notları olabilir; örneğin yalnızca bir kaynakta bulunan bir ad için bir atıf. Bunları satırın düzenleme iletişim kutusuna ekleyin; bir medya bağlantısı için galerideki kutucuğunda bulunan kalem simgesini kullanın.

## Paylaşılan nesneler: yerler ve kaynaklar

Yerler, kaynaklar, atıflar, arşivler, notlar ve medya nesneleri kendi başlarına var olur ve başka nesnelerin istedikleri kadarı aynı nesneye başvurabilir. Bunun birkaç sonucu vardır:

- **Bir kez oluşturun, birçok kez seçin.** On atanızın doğduğu köy tek bir yerdir ve on doğum olayında seçilir. Adını veya koordinatlarını düzeltirseniz düzeltme her yerde uygulanır.
- **Seçmeden önce oluşturun.** Gramps Web'deki formlar, önceden mevcut olan yerleri ve kaynakları seçer. Üst uygulama çubuğundaki **+** (Ekle) düğmesini kullanarak önce yeni bir yer veya kaynak oluşturun.
- **Yerler iç içe olabilir.** Bir yer daha büyük bir yerin içinde bulunabilir (bir köy bir ilçenin, ilçe de bir ülkenin içinde); böylece her köy için hiyerarşinin tamamını tekrarlamanız gerekmez.
- **Kaynaklar ve atıflar ayrıdır.** Kaynak, bir bütün olarak mahalle kayıt defteridir; atıf ise bir olguyu destekleyen, sayfası, tarihi ve ona duyduğunuz güven belirtilen belirli kayıttır. Aynı kaynağa birçok atıf işaret edebilir.

Aynı yeri veya kaynağı yanlışlıkla iki kez oluşturduysanız [yinelenenleri birleştirebilirsiniz](../lists/#merge).

## Bir nesnenin sayfasını düzenleme

Bir kaynak, arşiv veya medya nesnesinin sayfasında, başlığını değiştirmek için düzenleme modunda başlığa tıklayın (bir medya nesnesi için açıklamasını değiştirin). Kaydetmek için Enter tuşuna basın, ✓ simgesine tıklayın veya başka bir yere tıklayın; iptal etmek için Escape tuşuna basın veya ✕ simgesine tıklayın.

Bir nesnenin sayfasındaki listelerin çoğu, verdiğiniz sırayı korur; örneğin olaylar, adlar, öznitelikler, adresler, atıflar veya bir ailenin çocukları. Düzenleme modunda bir satır seçin ve yukarı ve aşağı düğmeleriyle taşıyın veya yeni konumuna sürükleyin: fareyle satıra basın ve taşıyın; dokunmatik ekranda satır seçilene kadar basılı tutun. İptal etmek için sürüklerken Escape tuşuna basın. Galerideki medya da aynı şekilde yeniden sıralanabilir; bkz. [Profil resimleri](../media/#profile-pictures).

## Ana Kişi

Ana Kişi, aile ağacı grafiklerinin başlangıç noktası olan ve raporlar için varsayılan başlangıç noktası olarak kullanılan kişidir. Nasıl ayarlanacağını öğrenmek için [İlk giriş](../first-login/) bölümüne bakın.

:::note[Gramps Desktop'tan farklı]
Gramps Desktop'ta Ana Kişi, aile ağacı veritabanında saklanır; bu nedenle o veritabanını açan herkes için aynıdır. Gramps Web bunu kullanmaz. Bunun yerine Ana Kişi, tarayıcınızda her ağaç için ayrı olarak saklanır: diğer kullanıcılarla paylaşılmaz ve sizi farklı bir tarayıcıya veya cihaza takip etmez. Gramps Desktop'tan bir ağaç içe aktardıktan sonra veya Gramps Web'i başka bir cihazda kullandığınızda, bu kişiyi yeniden ayarlamanız gerekir.
:::

## Önerilen sıra

Yeni bir aileyi elle girerken bu sıra, formlar arasında ileri geri geçiş yapmanızı önler:

1. **Yerler ve kaynaklar.** İhtiyacınız olan yerleri ve kaynak kaydediyorsanız üzerinde çalıştığınız kaynağı oluşturun.
2. **Kişiler.** Kişileri doğum ve ölüm tarihleri ve yerleriyle ekleyin. Bu işlem, aileleri sizin için oluşturan Aile Ağacı grafiğinin düzenleme modunda en hızlı şekilde yapılır; bkz. [Yeni bir ağaç başlatma](../start-tree/) ve [Aile ağacını düzenleme](../tree-edit/).
3. **Ek olaylar.** Evliliği eklemek için bir aileyi (örneğin bir kişinin İlişkiler sekmesinden) açın; diğer olayları eklemek için bir kişinin sayfasını açın.
4. **Atıflar.** Kaynağın desteklediği kişi, olay veya diğer nesnenin Kaynak Atıfları sekmesinde yeni bir atıf ekleyin, kaynağı seçin ve sayfayı girin.
5. **Notlar ve medya.** Transkripsiyonları, fotoğrafları ve taramaları ekleyin; bkz. [Medya dosyaları ekleme](../media/).

## Tarihleri girme

Bir tarih, tarih seçici kullanılarak da doldurulabilen ayrı yıl, ay ve gün alanları olarak girilir. Bilmediğiniz bölümleri boş bırakın: yalnızca bir yıl geçerli bir tarihtir.
Kesin bir gün tahmin etmek yerine, alanların üzerindeki düğmelerle tarihin türünü seçerek gerçekten bildiğiniz bilgiyi açıklayın. Düğmelerin altındaki ipucu, seçilen türü açıklar:

| Bildiğiniz şey | Tür | Örnek |
|---|---|---|
| Kesin tarih veya tarihin bir bölümü | Normal | 12 Mart 1850 veya yalnızca 1850 |
| Yaklaşık bir tarih | Yaklaşık | yaklaşık 1850 |
| Bir sınır | Önce, Sonra | 1900'dan önce |
| Tarih bir dönem içinde bir yerde | Aralık | 1850 ile 1855 arasında ("En erken" ve "En geç" alanları) |
| Bir şey bir dönem boyunca sürdü | Süre | 1850'den 1855'e kadar |

Süre türünde iki tarihten biri ("Başlangıç" ve "Bitiş") boş bırakılabilir; bu nedenle "1850'den itibaren" veya "1855'e kadar" yalnızca tek tarih içeren bir Süredir.

**Kalite** ve **Takvim** alanları, **Daha fazla seçenek** bölümünün altındadır; bu bölüm, bir tarih bunlardan herhangi birini kullandığında kendiliğinden açılır. Kalite, bir tarihe nasıl ulaştığınızı kaydeder: Bilgiye dayalı bir tahmin için "Tahmini", ölüm yaşından hesaplanan doğum yılı gibi diğer bilgilerden türetilen bir tarih için "Hesaplanmış" kullanılır.

:::caution[Yaklaşık ve tahmini tarihler her iki yönde 50 yılı kapsar]
Gramps tarihleri karşılaştırırken "yaklaşık" türündeki ve kalite değeri "Tahmini" olan tüm tarihleri, verilen tarihten 50 yıl öncesine ve 50 yıl sonrasına uzanan bir aralık olarak değerlendirir. Örneğin, Kişiler listesini 1840 ile 1860 arasında doğan kişilere göre filtrelemek, "yaklaşık 1880" doğumlu bir kişiyi de bulur; çünkü bu tarih 1830 ile 1930 arasını kapsıyor kabul edilir. Aynı şekilde "önce" ve "sonra" da tarihten önceki veya sonraki 50 yıla kadar uzanıyor kabul edilir.

Bu durum şaşırtıcı sonuçlara yol açabilir; bu nedenle tarihi daraltamadığınız durumlar dışında "yaklaşık" ve "Tahmini" kullanmayın. Daha kısa bir dönem biliyorsanız "1878 ile 1882 arasında" gibi bir Aralık daha kesin sonuç verir.
:::

Takvim, tarihi kendiniz dönüştürmek yerine özgün kayıtta kullanılan takvimle (örneğin Jülyen takvimi) girmenizi sağlar.
