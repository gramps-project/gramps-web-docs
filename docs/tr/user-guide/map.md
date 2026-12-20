---
title: Harita
description: Aile ağacınızdaki yerleri, tarihî haritalar, özel kaplamalar ve zaman kaydırıcısıyla Gramps Web haritasında nasıl keşfedebileceğiniz.
---

Harita sayfası, aile ağacınızdaki tüm yerleri coğrafi harita üzerinde etkileşimli işaretçiler olarak görüntüler. Bu sayfaya kenar çubuğundan erişebilirsiniz.

## Yer işaretçileri

Yalnızca Gramps veritabanında GPS koordinatları kayıtlı olan yerler haritada gösterilir. Koordinatı olmayan yerler sessizce hariç tutulur. GPS koordinatları, yer ayrıntıları sayfasında ayarlanabilir (yeri düzenleyip enlem ve boylam alanlarını doldurun).

:::tip
Yerlerinizin çoğu haritada eksik görünüyorsa bir yer ayrıntıları sayfası açın ve enlem ile boylamın ayarlanıp ayarlanmadığını kontrol edin. Koordinatları doğrudan yerin düzenleme görünümünden ekleyebilir veya düzeltebilirsiniz.
:::

Koordinatları olan her yer bir işaretçi olarak gösterilir. Bir işaretçiye tıkladığınızda yer adını ve bağlantılı etkinlikleri ile kişileri gösteren bir özet kartı açılır. Tam yer ayrıntıları sayfasını açmak için karttaki yer adına tıklayın.

## Arama

Haritanın sol üst köşesindeki arama kutusu, siz yazdıkça arama yapar ve sonuçları üç başlık altında gruplandırır:

- **Yerler** – aile ağacınızdaki yerler. Birini seçtiğinizde harita o yere kaydırılır ve işaretçisi vurgulanır.
- **Kişiler** – aile ağacınızdaki kişiler. Birini seçtiğinizde harita, [aşağıda](#haritada-bir-kişiyi-takip-etme) açıklanan kişi görünümüne geçer.
- **Harici** – dünyanın herhangi bir yerindeki [OpenStreetMap](https://www.openstreetmap.org/) konumları. Birini seçtiğinizde harita yalnızca o konuma kaydırılır ve yakınlaştırılır; aile ağacınızdaki yerleri filtrelemez veya değiştirmez.

Harici sonuçlar, bir yere koordinat eklerken de kullanışlıdır: enlem ve boylamını girmeden önce konumu burada arayarak nerede olduğunu görebilirsiniz.

## Haritada bir kişiyi takip etme

Bir kişiyi seçtiğinizde – haritanın arama kutusundan veya kişinin ayrıntıları sayfasındaki **Haritada aç** düğmesiyle – o kişinin etkinlikleriyle bağlantılı yerler (evlilikler gibi ailelerinin etkinlikleri de dâhil) kronolojik sırayla çizgilerle birleştirilerek gösterilir. Her çizgi boyunca bulunan küçük oklar hareket yönünü belirtir; böylece kişinin hayatını doğumdan ölüme kadar harita üzerinde takip edebilirsiniz.

Kişinin kartındaki **Atalar** seçeneği, tüm atalarının etkinliklerini ekler.

Yer ayrıntıları sayfalarındaki yerlerde de bir **Haritada aç** düğmesi bulunur; bu düğme, haritayı o yer merkezde olacak şekilde açar.

## Zaman kaydırıcısı

Sayfanın altındaki zaman kaydırıcısı, ilişkili etkinliklerinin yılına göre hangi yer işaretçilerinin gösterileceğini filtreler:

- Bir yıl seçmek için tutamacı sürükleyin.
- Yalnızca seçilen zaman aralığına denk gelen etkinliklere bağlı yerler gösterilir.
- Atalarınızın tarihin belirli bir anında nerede yaşadığını izlemek için bunu kullanın.

## Harita katmanları

Katman değiştirici düğmesi (üst üste katmanlar simgesi, sol alt), iki temel harita arasında seçim yapmanızı sağlar. Bunun altında, "Haritalarınız" altında kendi harita katmanlarınız ([Özel harita kaplamaları](#özel-harita-kaplamaları) ve [Yerlerin harita dosyaları](#yerlerin-harita-dosyaları) bölümüne bakın) ve "Harici" altında [Wikidata binaları](#wikidata-binaları) katmanı listelenir; bunların her biri açılıp kapatılabilir.

Her iki temel haritanın etiketleri, harita verilerinin bu dilde bir adı varsa Gramps Web'de seçtiğiniz dilde, aksi takdirde yerel adla gösterilir.

### Temel Harita

[AçıkHarita](https://openfreemap.org) tarafından sağlanan varsayılan katman (açık mod için Liberty stili, koyu mod için dark stili). Yerleri bulmak için uygun, modern ve genel amaçlı bir haritadır.

### Tarihî Harita

Temel haritayı, dünyayı farklı zaman noktalarındaki hâliyle haritalayan topluluk destekli bir proje olan [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM) ile değiştirir. Bunu OpenStreetMap'in tarihî karşılığı gibi düşünebilirsiniz.

Tarihî Harita katmanı etkin olduğunda zaman kaydırıcısı harita döşemelerini de filtreler: OHM, haritayı seçilen yılda göründüğü hâliyle oluşturur; böylece modern harita yerine tarihî sınırlar, yer adları ve özellikler gösterilir. Bu sayede hem atanızın konumunu hem de o döneme ait coğrafi ve siyasi bağlamı tek bir görünümde görebilirsiniz.

:::note
OpenHistoricalMap kapsamı bölgeye ve döneme göre değişir. Katkıların sınırlı olduğu bölgelerde veya dönemlerde tarihî ayrıntılar az olabilir. Eksik ya da hatalı tarihî veriler fark ederseniz [OpenHistoricalMap'e katkıda bulunmayı](https://www.openhistoricalmap.org) düşünün – bu, herkesin düzenleyebildiği açık bir topluluk projesidir.
:::

### Isı haritası

**Yerler** altında katman değiştirici, işaretçiler yerine bir ısı haritası gösterebilir. Her yer, kişi sayısına göre değil, filtreler ve zaman kaydırıcısıyla eşleşen etkinliklerinin sayısına göre hesaplanır. Tek tek kasabalar düzeyine yakınlaştırdığınızda ısı haritasının yerini işaretçiler alır.

## Özel harita kaplamaları

Yerleşik temel katmanlara ek olarak, taranmış herhangi bir tarihî harita görüntüsünü – Gramps'te **Medya** nesnesi olarak depolanan – canlı harita üzerinde konumlandırılmış özel bir kaplamaya dönüştürebilirsiniz. Bu özellik, modern veya tarihî coğrafyayla doğrudan karşılaştırmak istediğiniz eski şehir planlarının, mahalle haritalarının veya mülk haritalarının taramaları için kullanışlıdır.

### Bir görüntüyü coğrafi olarak referanslandırma

1. Taranmış harita görüntüsünün medya nesnesini açın ve düzenleme moduna geçin.
2. "Harita" sekmesini açın ve **Koordinatları düzenle** seçeneğine tıklayın. Bu işlem, görüntüyü bir haritanın yanında gösteren bir coğrafi referanslandırma iletişim kutusu açar.
3. **Haritada bir nokta seç** seçeneğine tıklayın, ardından görüntüdeki bir noktanın karşılık gelmesi gereken harita konumuna tıklayın. Bir nokta seçilir seçilmez görüntü ilk kez harita üzerine yerleştirilir.
4. Görüntüyü yeniden boyutlandırmak için **Ölçek** kaydırıcısını, konumlandırma sırasında temel haritayı görüntünün içinden görmek için **Saydamlık** kaydırıcısını kullanın.
5. **Görüntüyü hizala** seçeneğine tıklayın ve sabitlenmiş nokta tam olarak hizalanacak şekilde görüntüyü kaydırmak için haritaya tekrar tıklayın.
6. Görüntü alttaki coğrafyayla eşleşene kadar ölçek, saydamlık ve hizalama adımlarını tekrarlayın, ardından kaydedin.

Arka planda bu işlem, görüntünün köşe koordinatlarını medya nesnesindeki bir `map:bounds` özniteliğinde depolar.

### Harita sayfasında kaplamaları görüntüleme

Bir medya nesnesi bu şekilde coğrafi olarak referanslandırıldığında, Harita sayfasında otomatik olarak açılıp kapatılabilen bir katman hâline gelir. Her kaplamayı temel haritadan bağımsız olarak göstermek veya gizlemek için katman değiştiriciyi (üst üste katmanlar simgesi, sol alt) açın. Kaplamalar, medya nesnesinin başlığına göre listelenir.

Her kaplamanın adının altında bir saydamlık kaydırıcısı bulunur; böylece temel haritayı kaplamanın içinden görebilirsiniz.

## Yerlerin harita dosyaları

Yerlere medya nesnesi olarak harita dosyaları eklenebilir – örneğin bir mahallenin, bölgenin veya mülkün sınırları ya da bir rota. Desteklenen dosyalar KML (`.kml`), GeoJSON (`.geojson`) ve GPX (`.gpx`) dosyalarıdır.

Haritada bir yer seçtiğinizde, harita dosyaları dosyada renk bilgisi varsa bu renkler kullanılarak haritanın üzerine çizilir. Bu özellik koordinatı olmayan yerlerde de çalışır: bu durumda harita, dosyaların kapsadığı alana yakınlaştırılır. Yer seçili olduğu sürece dosyaları katman değiştiricide "Haritalarınız" altında listelenir; bunların her birini kapatabilirsiniz.

Bir yere harita dosyası eklemek için dosyayı diğer [medya dosyaları](../media/) gibi yerin galerisine ekleyin.

## Wikidata binaları

"Wikidata binaları" katmanı, [Wikidata](https://www.wikidata.org/) üzerinde kayıtlı kiliseler, çiftlikler veya şehir evleri gibi binaları gösterir. Varsayılan olarak kapalıdır ve katman değiştiricide "Harici" altında açılabilir. Binalar yalnızca harita yeterince yakınlaştırıldığında gösterilir. Zaman kaydırıcısı etkin olduğunda yalnızca seçilen zamanda var olan binalar gösterilir.

Bir binaya tıklayarak Wikidata'daki ayrıntılarını (örneğin ne zaman inşa edildiği veya yıkıldığı, adresleri, sakinleri ve sahipleri) görebilirsiniz.

### Bir binayı yer olarak kaydetme

Nesne ekleyebilen kullanıcılar, binanın ayrıntılarında **Yer olarak kaydet** düğmesini görür. Bu düğme, binanın dilinizdeki adı, bir yer türü (çiftlikler için `Farm`, diğerleri için `Building`), koordinatları ve Wikidata öğesine bağlantısı önceden doldurulmuş yeni bir yer formu açar. Örneğin kapsayan yeri seçerek formu tamamlayın ve kaydedin.

Ağacınızdaki bir yer binayla aynı konumdaysa düğmede bunun yerine **Kaydedilen yeri aç** yazar ve söz konusu yeri gösterir.

:::note
Sunucu yöneticisi, [ön yüz yapılandırmasının](../../install_setup/frontend-config/) `mapWikidata` seçeneğiyle Wikidata binaları katmanını kaldırabilir.
:::
