---
title: Harita
description: Gramps Web haritasında aile ağacınızdaki yerleri tarihî haritalar, özel kaplamalar ve zaman kaydırıcısıyla nasıl keşfedeceğiniz.
---

Harita sayfası, aile ağacınızdaki tüm yerleri coğrafi harita üzerinde etkileşimli işaretçiler olarak görüntüler. Bu sayfaya kenar çubuğundan erişebilirsiniz.

## Yer işaretçileri

Yalnızca Gramps veritabanında GPS koordinatları kayıtlı olan yerler haritada gösterilir. Koordinatı olmayan yerler sessizce hariç tutulur. GPS koordinatlarını yer ayrıntıları sayfasında ayarlayabilirsiniz (yeri düzenleyin ve enlem ile boylam alanlarını doldurun).

:::tip
Yerlerinizin çoğu haritada görünmüyorsa bir yer ayrıntıları sayfası açın ve enlem ile boylamın ayarlanıp ayarlanmadığını kontrol edin. Koordinatları doğrudan yerin düzenleme görünümünden ekleyebilir veya düzeltebilirsiniz.
:::

Koordinatları olan her yer bir işaretçi olarak gösterilir. Bir işaretçiye tıklamak, yer adını ve bu yerle bağlantılı etkinlikleri ve kişileri gösteren bir özet kartı açar. Tam yer ayrıntıları sayfasını açmak için karttaki yer adına tıklayın.

## Arama

Haritanın sol üst köşesindeki arama kutusu siz yazdıkça arama yapar ve sonuçları üç başlık altında gruplandırır:

- **Yerler** – aile ağacınızdaki yerler. Birini seçtiğinizde harita o yere kaydırılır ve işaretçisi vurgulanır.
- **Kişiler** – aile ağacınızdaki kişiler. Birini seçtiğinizde harita, [aşağıda](#haritada-bir-kişiyi-takip-etme) açıklanan kişi görünümüne geçer.
- **Harici** – dünyanın herhangi bir yerindeki [OpenStreetMap](https://www.openstreetmap.org/) konumları. Birini seçtiğinizde harita yalnızca o konuma kaydırılır ve yakınlaştırılır; aile ağacınızdaki yerleri filtrelemez veya değiştirmez.

Harici sonuçlar, bir yere koordinat eklerken de kullanışlıdır: enlem ve boylamını girmeden önce konumun nerede olduğunu görmek için buradan arayabilirsiniz.

## Haritada bir kişiyi takip etme

Haritanın arama kutusundan veya bir kişinin ayrıntıları sayfasındaki **Haritada aç** düğmesiyle bir kişi seçtiğinizde, o kişinin etkinlikleriyle bağlantılı yerler – evlilikler gibi aile etkinlikleri de dâhil olmak üzere – kronolojik sırayla çizgilerle birleştirilmiş şekilde gösterilir. Her çizgi üzerindeki küçük oklar seyahat yönünü belirtir; böylece bir kişinin yaşamını doğumundan ölümüne kadar harita üzerinde takip edebilirsiniz.

Kişinin kartındaki **Atalar**, tüm atalarının etkinliklerini ekler.

Bir yer ayrıntıları sayfasındaki yerlerde de **Haritada aç** düğmesi bulunur; bu düğme, haritayı o yeri merkeze alarak açar.

## Zaman kaydırıcısı

Sayfanın altındaki zaman kaydırıcısı, ilgili etkinliklerin yılına göre hangi yer işaretçilerinin gösterileceğini filtreler:

- Bir yıl seçmek için tutamacı sürükleyin.
- Yalnızca seçilen zaman aralığına denk gelen etkinliklerle bağlantılı yerler gösterilir.
- Atalarınızın tarihin belirli bir döneminde nerede yaşadığını izlemek için bunu kullanın.

## Harita katmanları

Bir katman değiştirici düğmesi (üst üste katmanlar simgesi, sol alt) iki temel harita arasında seçim yapmanızı sağlar. Bunların altında, "Haritalarınız" bölümünde kendi harita katmanlarınız ([Özel harita kaplamaları](#özel-harita-kaplamaları) ve [Yerlerin harita dosyaları](#yerlerin-harita-dosyaları) konularına bakın) ve "Harici" bölümünde [Wikidata binaları](#wikidata-binaları) katmanı listelenir; bunların her birini açıp kapatabilirsiniz.

Her iki temel haritanın etiketleri, harita verilerinin seçtiğiniz dilde bir adı varsa Gramps Web'de seçtiğiniz dilde, aksi durumda yerel adla gösterilir.

### Temel Harita

[AçıkFreeMap](https://openfreemap.org) tarafından desteklenen varsayılan katmandır (açık mod için Liberty stili, koyu mod için dark stili). Yerleri bulmaya uygun, modern ve genel amaçlı bir haritadır.

### Tarihî Harita

Temel haritayı, dünyayı farklı zaman noktalarında var olduğu şekliyle haritalayan topluluk destekli bir proje olan [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM) ile değiştirir; bunu OpenStreetMap'in tarihî karşılığı olarak düşünebilirsiniz.

Tarihî Harita katmanı etkin olduğunda zaman kaydırıcısı harita döşemelerini de filtreler: OHM, haritayı seçilen yılda göründüğü şekliyle oluşturur; böylece modern olanlar yerine tarihî sınırlar, yer adları ve özellikler gösterilir. Bu sayede hem atanızın konumunu hem de dönemin coğrafi ve siyasi bağlamını tek bir görünümde görebilirsiniz.

:::note
OpenHistoricalMap kapsamı bölgeye ve döneme göre değişir. Katkıların sınırlı olduğu bölgelerde veya dönemlerde tarihî ayrıntılar az olabilir. Eksik veya hatalı tarihî veriler fark ederseniz [OpenHistoricalMap'e katkıda bulunmayı](https://www.openhistoricalmap.org) düşünün – bu, herkesin düzenleyebileceği açık bir topluluk projesidir.
:::

## Özel harita kaplamaları

Yerleşik temel katmanlara ek olarak, Gramps'te **Medya** nesnesi olarak depolanan taranmış herhangi bir tarihî harita görüntüsünü canlı harita üzerinde konumlandırılmış özel bir kaplamaya dönüştürebilirsiniz. Bu özellik, modern veya tarihî coğrafyayla doğrudan karşılaştırmak istediğiniz eski şehir planlarının, kilise cemaati haritalarının veya mülkiyet haritalarının taramaları için kullanışlıdır.

### Bir görüntüyü coğrafi olarak referanslandırma

1. Taranmış harita görüntüsünün medya nesnesini açın ve düzenleme moduna geçin.
2. "Harita" sekmesini açın ve **Koordinatları düzenle** seçeneğine tıklayın. Bu işlem, görüntüyü bir haritanın yanında gösteren bir coğrafi referanslandırma iletişim kutusu açar.
3. **Haritada bir nokta seç** seçeneğine tıklayın, ardından görüntüdeki bir noktanın karşılık gelmesi gereken harita konumuna tıklayın. Bir nokta seçilir seçilmez görüntü ilk kez harita üzerine yerleştirilir.
4. Görüntüyü yeniden boyutlandırmak için **Ölçek** kaydırıcısını, konumlandırma sırasında temel haritayı görüntünün içinden görmek için **Opaklık** kaydırıcısını kullanın.
5. **Görüntüyü hizala** seçeneğine tıklayın ve sabitlenen nokta tam olarak hizalanana kadar görüntüyü kaydırmak için haritaya tekrar tıklayın.
6. Görüntü alttaki coğrafyayla eşleşene kadar ölçek, opaklık ve hizalama adımlarını tekrarlayın, ardından kaydedin.

Arka planda bu işlem, görüntünün köşe koordinatlarını medya nesnesindeki bir `map:bounds` özniteliğinde depolar.

### Harita sayfasında kaplamaları görüntüleme

Bir medya nesnesi bu şekilde coğrafi olarak referanslandırıldıktan sonra Harita sayfasında otomatik olarak açılıp kapatılabilen bir katman olarak kullanılabilir. Temel haritadan bağımsız olarak her kaplamayı göstermek veya gizlemek için katman değiştiriciyi (üst üste katmanlar simgesi, sol alt) açın. Kaplamalar medya nesnesinin başlığına göre listelenir.

Her kaplamanın adının altında bir opaklık kaydırıcısı bulunur; böylece temel haritayı kaplamanın içinden görebilirsiniz.

## Yerlerin harita dosyaları

Yerlere medya nesneleri olarak harita dosyaları eklenebilir – örneğin bir kilise cemaatinin, bölgenin veya arazinin sınırları ya da bir rota. KML (`.kml`), GeoJSON (`.geojson`) ve GPX (`.gpx`) dosyaları desteklenir.

Haritada bir yer seçtiğinizde, o yerin harita dosyaları, dosyada renk bilgisi bulunuyorsa bu renkler kullanılarak haritanın üzerine çizilir. Bu özellik koordinatı olmayan yerler için de çalışır: bu durumda harita dosyaların kapsadığı alana yakınlaştırılır. Yer seçiliyken dosyaları katman değiştiricide "Haritalarınız" altında listelenir; her birini buradan kapatabilirsiniz.

Bir yere harita dosyası eklemek için, dosyayı diğer [medya dosyaları](../media/) gibi yerin galerisine ekleyin.

## Wikidata binaları

"Wikidata binaları" katmanı, [Wikidata](https://www.wikidata.org/) üzerinde kayıtlı kiliseler, çiftlikler veya şehir evleri gibi binaları gösterir. Varsayılan olarak kapalıdır ve katman değiştiricide "Harici" altında açılabilir. Binalar yalnızca harita yeterince yakınlaştırıldığında gösterilir. Zaman kaydırıcısı etkin olduğunda yalnızca seçilen zamanda var olan binalar gösterilir.

Bir binaya tıklayarak Wikidata'daki ayrıntılarını (örneğin ne zaman inşa edildiğini veya yıkıldığını, adreslerini, sakinlerini ve sahiplerini) görebilirsiniz.

### Bir binayı yer olarak kaydetme

Nesne ekleyebilen kullanıcılar, binanın ayrıntılarında **Yer olarak kaydet** düğmesini görür. Bu düğme, binanın kendi dilinizdeki adı, bir yer türü (çiftlikler için `Farm`, diğerleri için `Building`), koordinatları ve Wikidata öğesine bağlantıyla önceden doldurulmuş yeni yer formunu açar. Örneğin kapsayan yeri seçerek formu tamamlayın ve kaydedin.

Ağacınızdaki bir yer binayla aynı konumdaysa düğmede bunun yerine **Kaydedilen yeri aç** yazılır ve söz konusu yer gösterilir.

:::note
Sunucu yöneticisi, [ön yüz yapılandırmasının](../../install_setup/frontend-config/) `mapWikidata` seçeneğiyle Wikidata binaları katmanını kaldırabilir.
:::
