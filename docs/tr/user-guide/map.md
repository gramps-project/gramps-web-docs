---
title: Harita
description: Gramps Web haritasında aile ağacınızdaki yerleri tarihî haritalar, özel katmanlar ve zaman kaydırıcısıyla nasıl keşfedeceğiniz.
---

Harita sayfası, aile ağacınızdaki tüm yerleri coğrafi bir harita üzerinde etkileşimli işaretçiler olarak görüntüler. Bu sayfaya kenar çubuğundan erişebilirsiniz.

## Yer işaretçileri

Yalnızca Gramps veritabanında GPS koordinatları kayıtlı olan yerler haritada gösterilir. Koordinatı olmayan yerler sessizce atlanır. GPS koordinatlarını yer ayrıntıları sayfasında ayarlayabilirsiniz (yeri düzenleyin ve enlem ile boylam alanlarını doldurun).

:::tip
Yerlerinizin çoğu haritada görünmüyorsa bir yer ayrıntıları sayfası açın ve enlem ile boylamın ayarlanıp ayarlanmadığını kontrol edin. Koordinatları doğrudan yerin düzenleme görünümünden ekleyebilir veya düzeltebilirsiniz.
:::

Koordinatları olan her yer bir işaretçi olarak gösterilir. Bir yerin etkinlik sayısı arttıkça işaretçisi büyür; yalnızca filtrelerle ve zaman kaydırıcısıyla eşleşen etkinlikler sayılır. Bir işaretçiye tıklamak, yer adını ve bağlantılı etkinlikleri ile kişileri gösteren bir özet kartı açar. Tam yer ayrıntıları sayfasını açmak için karttaki yer adına tıklayın.

## Arama

Haritanın sol üst köşesindeki arama kutusu siz yazdıkça arama yapar ve sonuçları üç başlık altında gruplandırır:

- **Yerler** – aile ağacınızdaki yerler. Birini seçtiğinizde harita o yere kaydırılır ve işaretçisi vurgulanır.
- **Kişiler** – aile ağacınızdaki kişiler. Birini seçtiğinizde harita, [aşağıda](#following-a-person-across-the-map) açıklanan kişi görünümüne geçer.
- **Harici** – dünyanın herhangi bir yerindeki [OpenStreetMap](https://www.openstreetmap.org/) konumları. Birini seçtiğinizde harita yalnızca o konuma kaydırılır ve yakınlaştırılır; ağacınızdaki yerleri filtrelemez veya değiştirmez.

Harici sonuçlar, bir yere koordinat eklerken de kullanışlıdır: enlem ve boylamını girmeden önce konumun nerede olduğunu görmek için buradan arayabilirsiniz.

## Haritada bir kişiyi takip etme

Bir kişiyi (haritanın arama kutusundan veya kişinin ayrıntıları sayfasındaki **Haritada aç** düğmesiyle) seçtiğinizde, o kişinin etkinlikleriyle bağlantılı yerler (evlilikler gibi aile etkinlikleri de dâhil) kronolojik sırayla çizgilerle birleştirilerek gösterilir. Her çizgi üzerindeki küçük oklar hareket yönünü belirtir; böylece bir kişinin yaşamını doğumdan ölüme kadar harita üzerinde takip edebilirsiniz.

Kişi kartındaki **Atalar**, kişinin tüm atalarının etkinliklerini ekler.

Yer ayrıntıları sayfalarındaki yerlerde de bir **Haritada aç** düğmesi bulunur; bu düğme haritayı o yeri merkez alacak şekilde açar.

## Zaman kaydırıcısı

Sayfanın altındaki zaman kaydırıcısı, ilişkili etkinliklerinin yılına göre hangi yer işaretçilerinin gösterileceğini filtreler:

- Bir yıl seçmek için tutamacı sürükleyin.
- Yalnızca seçilen zaman aralığına denk gelen etkinliklerle bağlantılı yerler gösterilir.
- Atalarınızın tarihin belirli bir döneminde nerede yaşadığını izlemek için bu özelliği kullanın.

## Harita katmanları

Bir katman değiştirici düğmesi (sol altta bulunan üst üste katmanlar simgesi), iki temel harita arasından seçim yapmanızı sağlar. Bunların altında, "Haritalarınız" altında kendi harita katmanlarınız ([Özel harita kaplamaları](#custom-map-overlays) ve [Yerlerin harita dosyaları](#map-files-of-places) bölümüne bakın) ve "Harici" altında [Wikidata binaları](#wikidata-buildings) katmanı listelenir; bunların her birini açıp kapatabilirsiniz.

Her iki temel haritanın etiketleri, harita verilerinin seçtiğiniz dilde bir adı varsa Gramps Web'de seçtiğiniz dilde, aksi takdirde yerel adla gösterilir.

### Temel Harita

Açık mod için Liberty stili, koyu mod için koyu stil kullanan [OpenFreeMap](https://openfreemap.org) tarafından desteklenen varsayılan katmandır. Yerleri bulmak için uygun, modern ve genel amaçlı bir haritadır.

### Tarihî Harita

Temel haritayı [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM) haritasına geçirir. OHM, dünyanın farklı zaman noktalarındaki hâlini haritalandıran, topluluk tarafından yürütülen bir projedir; bunu OpenStreetMap'in tarihî karşılığı olarak düşünebilirsiniz.

Tarihî Harita katmanı etkin olduğunda zaman kaydırıcısı harita döşemelerini de filtreler: OHM, haritayı seçilen yılda göründüğü şekliyle oluşturur; böylece modern harita yerine tarihî sınırlar, yer adları ve özellikler gösterilir. Bu sayede hem atanızın konumunu hem de o dönemdeki coğrafi ve siyasi bağlamı tek bir görünümde görebilirsiniz.

:::note
OpenHistoricalMap kapsamı bölgeye ve döneme göre değişir. Katkıların sınırlı olduğu bölgelerde veya dönemlerde tarihî ayrıntılar az olabilir. Eksik ya da hatalı tarihî veriler fark ederseniz [OpenHistoricalMap'e katkıda bulunmayı](https://www.openhistoricalmap.org) düşünün; bu, herkesin düzenleyebileceği açık bir topluluk projesidir.
:::

### Isı haritası

**Yerler** altında katman değiştirici, işaretçiler yerine bir ısı haritası gösterebilir. Her yer, kişi sayısıyla değil, filtrelerle ve zaman kaydırıcısıyla eşleşen etkinliklerinin sayısıyla hesaba katılır. Tek tek kasabalar düzeyine yakınlaştırdığınızda ısı haritasının yerini işaretçiler alır.

## Özel harita kaplamaları

Yerleşik temel katmanlara ek olarak, Gramps'te **Medya** nesnesi olarak depolanan, taranmış herhangi bir tarihî harita görüntüsünü canlı harita üzerinde konumlandırılmış özel bir kaplamaya dönüştürebilirsiniz. Bu özellik; modern veya tarihî coğrafyayla doğrudan karşılaştırmak istediğiniz eski şehir planları, mahalle haritaları veya mülk haritalarının taramaları için kullanışlıdır.

### Bir görüntüyü coğrafi olarak referanslandırma

1. Taranmış harita görüntüsünün medya nesnesini açın ve düzenleme moduna geçin.
2. "Harita" sekmesini açın ve **Koordinatları düzenle** düğmesine tıklayın. Görüntünün bir haritanın yanında gösterildiği coğrafi referanslandırma iletişim kutusu açılır.
3. **Haritada bir nokta seç** düğmesine tıklayın, ardından görüntüdeki bir noktanın karşılık gelmesi gereken harita konumuna tıklayın. Bir nokta seçilir seçilmez görüntü ilk kez harita üzerine yerleştirilir.
4. Görüntüyü yeniden boyutlandırmak için **Ölçek** kaydırıcısını, konumlandırma sırasında temel haritayı görüntünün içinden görmek için **Opaklık** kaydırıcısını kullanın.
5. **Görüntüyü hizala** düğmesine tıklayın ve sabitlenmiş nokta tam olarak hizalanacak şekilde görüntüyü kaydırmak için haritaya tekrar tıklayın.
6. Görüntü alttaki coğrafyayla eşleşene kadar ölçeklendirme, opaklık ve hizalama adımlarını tekrarlayın, ardından kaydedin.

Arka planda bu işlem, görüntünün köşe koordinatlarını medya nesnesindeki bir `map:bounds` özniteliğinde depolar.

### Harita sayfasında kaplamaları görüntüleme

Bir medya nesnesi bu şekilde coğrafi olarak referanslandırıldıktan sonra Harita sayfasında otomatik olarak açılıp kapatılabilen bir katman hâline gelir. Her kaplamayı temel haritadan bağımsız olarak göstermek veya gizlemek için katman değiştiriciyi (sol altta bulunan üst üste katmanlar simgesi) açın. Kaplamalar, medya nesnesinin başlığına göre listelenir.

Her kaplamanın adının altında bir opaklık kaydırıcısı bulunur; böylece temel haritayı kaplamanın içinden görebilirsiniz.

## Yerlerin harita dosyaları

Yerlere medya nesnesi olarak harita dosyaları eklenebilir; örneğin bir mahallenin, ilçenin veya mülkün sınırları ya da bir rota. KML (`.kml`), GeoJSON (`.geojson`) ve GPX (`.gpx`) dosyaları desteklenir.

Haritada bir yer seçtiğinizde, o yerin harita dosyaları haritanın üzerine çizilir ve dosyada renk bilgisi varsa bu renkler kullanılır. Bu özellik, koordinatı olmayan yerler için de çalışır: bu durumda harita, dosyaların kapsadığı alana yakınlaştırılır. Yer seçiliyken dosyaları katman değiştiricide "Haritalarınız" altında listelenir; her birini buradan kapatabilirsiniz.

Bir yere harita dosyası eklemek için dosyayı diğer [medya dosyaları](../media/) gibi yerin galerisine ekleyin.

## Wikidata binaları

"Wikidata binaları" katmanı, [Wikidata](https://www.wikidata.org/) üzerinde kayıtlı olan kilise, çiftlik veya şehir evi gibi binaları gösterir. Varsayılan olarak kapalıdır ve katman değiştiricide "Harici" altında açılabilir. Binalar yalnızca harita yeterince yakınlaştırıldığında gösterilir. Zaman kaydırıcısı etkin olduğunda yalnızca seçilen zamanda mevcut olan binalar gösterilir.

Bir binaya tıklayarak Wikidata'daki ayrıntılarını (örneğin ne zaman inşa edildiği veya yıkıldığı, adresleri, sakinleri ve sahipleri) görebilirsiniz.

### Bir binayı yer olarak kaydetme

Nesne ekleyebilen kullanıcılar, binanın ayrıntılarında **Yer olarak kaydet** düğmesini görür. Bu düğme, binanın dilinizdeki adı, bir yer türü (çiftlikler için `Farm`, diğer durumlarda `Building`), koordinatları ve Wikidata öğesine bağlantısıyla önceden doldurulmuş yeni bir yer formunu açar. Örneğin kapsayan yeri seçerek formu tamamlayın ve kaydedin.

Ağacınızdaki bir yer binayla aynı konumdaysa düğmede bunun yerine **Kaydedilmiş yeri aç** ifadesi gösterilir ve bu yer açılır.

:::note
Sunucu yöneticisi, [ön yüz yapılandırmasının](../../install_setup/frontend-config/) `mapWikidata` seçeneğiyle Wikidata binaları katmanını kaldırabilir.
:::
