---
title: Harita
description: Gramps Web haritasında aile ağacınızdaki yerleri tarihsel haritalar, özel katmanlar ve zaman kaydırıcısıyla nasıl keşfedeceğiniz.
---

Harita sayfası, aile ağacınızdaki tüm yerleri coğrafi bir harita üzerinde etkileşimli işaretçiler olarak görüntüler. Bu sayfaya kenar çubuğundan erişebilirsiniz.

## Yer işaretçileri

Yalnızca Gramps veritabanında GPS koordinatları kayıtlı olan yerler haritada gösterilir. Koordinatı olmayan yerler sessizce atlanır. GPS koordinatları, yer ayrıntıları sayfasında ayarlanabilir (yeri düzenleyin ve enlem ile boylam alanlarını doldurun).

:::tip
Yerlerinizin çoğu haritada görünmüyorsa bir yer ayrıntıları sayfası açın ve enlem ile boylamın ayarlanıp ayarlanmadığını kontrol edin. Koordinatları doğrudan yerin düzenleme görünümünden ekleyebilir veya düzeltebilirsiniz.
:::

Koordinatları olan her yer bir işaretçi olarak gösterilir. Bir işaretçiye tıklamak, yer adını ve bu yerle bağlantılı etkinlikleri ve kişileri gösteren bir özet kartı açar. Tam yer ayrıntıları sayfasını açmak için karttaki yer adına tıklayın.

## Arama

Haritanın sol üst köşesindeki arama kutusu siz yazdıkça arama yapar ve sonuçları üç başlık altında gruplandırır:

- **Yerler** – aile ağacınızdaki yerler. Birini seçtiğinizde harita o yere kaydırılır ve ilgili işaretçi vurgulanır.
- **Kişiler** – aile ağacınızdaki kişiler. Birini seçtiğinizde harita, [aşağıda](#haritada-bir-kişiyi-takip-etme) açıklanan kişi görünümüne geçer.
- **Harici** – dünyanın herhangi bir yerindeki [OpenStreetMap](https://www.openstreetmap.org/) konumları. Birini seçtiğinizde harita yalnızca o konuma kaydırılır ve yakınlaştırılır; aile ağacınızdaki yerleri filtrelemez veya değiştirmez.

Harici sonuçlar, bir yere koordinat eklerken de kullanışlıdır: enlem ve boylamını girmeden önce konumun nerede olduğunu görmek için burada arayabilirsiniz.

## Haritada bir kişiyi takip etme

Haritanın arama kutusundan veya bir kişinin ayrıntıları sayfasındaki **Haritada aç** düğmesiyle bir kişi seçtiğinizde, o kişinin etkinlikleriyle bağlantılı yerler (evlilik gibi aile etkinlikleri de dahil) kronolojik sırayla çizgilerle birleştirilir. Her çizgi üzerindeki küçük oklar hareket yönünü gösterir; böylece kişinin yaşamını doğumdan ölüme kadar harita üzerinde takip edebilirsiniz.

Yer ayrıntıları sayfalarındaki yerlerde de **Haritada aç** düğmesi bulunur; bu düğme, haritayı o yerin merkezine alarak açar.

## Zaman kaydırıcısı

Sayfanın altındaki zaman kaydırıcısı, ilişkili etkinliklerinin yılına göre hangi yer işaretçilerinin gösterileceğini filtreler:

- Bir yıl seçmek için tutamacı sürükleyin.
- Yalnızca seçilen zaman aralığına denk gelen etkinliklerle bağlantılı yerler gösterilir.
- Atalarınızın belirli bir tarihî dönemde nerede yaşadığını izlemek için bunu kullanın.

## Harita katmanları

Bir katman değiştirici düğmesi (üst üste katmanlar simgesi, sol alt) iki temel harita arasında seçim yapmanızı sağlar. Bunların altında, "Haritalarınız" altında kendi harita katmanlarınız ([Özel harita katmanları](#özel-harita-katmanları) ve [Yerlerin harita dosyaları](#yerlerin-harita-dosyaları) bölümlerine bakın) ve "Harici" altında [Wikidata binaları](#wikidata-binaları) katmanı listelenir; bu katmanların her birini açıp kapatabilirsiniz.

Her iki temel haritanın etiketleri, harita verilerinin seçtiğiniz dilde bir adı varsa Gramps Web'de seçtiğiniz dilde, aksi durumda yerel adıyla gösterilir.

### Temel Harita

Açık mod için Liberty stili, koyu mod için koyu stil kullanan [OpenFreeMap](https://openfreemap.org) tarafından sağlanan varsayılan katmandır. Yerleri bulmaya uygun, modern ve genel amaçlı bir haritadır.

### Tarihsel Harita

Temel haritayı [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM) üzerine geçirir. OHM, dünyayı farklı zaman noktalarında var olduğu hâliyle haritalayan, topluluk tarafından yürütülen bir projedir; bunu OpenStreetMap'in tarihsel karşılığı olarak düşünebilirsiniz.

Tarihsel Harita katmanı etkin olduğunda zaman kaydırıcısı harita döşemelerini de filtreler: OHM, haritayı seçilen yılda göründüğü şekliyle oluşturur; böylece modern olanlar yerine tarihsel sınırlar, yer adları ve özellikler gösterilir. Bu, hem atanızın konumunu hem de o döneme ait coğrafi ve siyasi bağlamı tek bir görünümde görmenizi sağlar.

:::note
OpenHistoricalMap kapsamı bölgeye ve döneme göre değişir. Katkıların az olduğu alanlar veya dönemler sınırlı tarihsel ayrıntı gösterebilir. Eksik ya da hatalı tarihsel veriler fark ederseniz [OpenHistoricalMap'e katkıda bulunmayı](https://www.openhistoricalmap.org) düşünebilirsiniz; bu, herkesin düzenleyebildiği açık bir topluluk projesidir.
:::

## Özel harita katmanları

Yerleşik temel katmanlara ek olarak, Gramps'te **Medya** nesnesi olarak saklanan taranmış herhangi bir tarihsel harita görüntüsünü canlı harita üzerinde konumlandırılmış özel bir katmana dönüştürebilirsiniz. Bu özellik, modern veya tarihsel coğrafyayla doğrudan karşılaştırmak istediğiniz eski şehir planlarının, cemaat haritalarının veya mülkiyet haritalarının taranmış görüntüleri için kullanışlıdır.

### Bir görüntüyü coğrafi olarak referanslandırma

1. Taranmış harita görüntüsünün medya nesnesini açın ve düzenleme moduna geçin.
2. "Harita" sekmesini açın ve **Koordinatları düzenle** seçeneğine tıklayın. Bu işlem, görüntüyü bir haritanın yanında gösteren bir coğrafi referanslandırma iletişim kutusu açar.
3. **Haritada bir nokta seç** seçeneğine tıklayın, ardından görüntüdeki bir noktanın karşılık gelmesi gereken harita konumuna tıklayın. Bir nokta seçilir seçilmez görüntü ilk kez harita üzerinde konumlandırılır.
4. Görüntüyü yeniden boyutlandırmak için **Ölçek** kaydırıcısını, konumlandırma sırasında temel haritayı görüntünün içinden görmek için **Opaklık** kaydırıcısını kullanın.
5. **Görüntüyü hizala** seçeneğine tıklayın ve sabitlenen nokta tam olarak hizalanacak şekilde görüntüyü kaydırmak için haritaya tekrar tıklayın.
6. Görüntü altta bulunan coğrafyayla eşleşene kadar ölçek, opaklık ve hizalama adımlarını tekrarlayın, ardından kaydedin.

Arka planda bu işlem, görüntünün köşe koordinatlarını medya nesnesindeki bir `map:bounds` özniteliğinde saklar.

### Harita sayfasında katmanları görüntüleme

Bir medya nesnesi bu şekilde coğrafi olarak referanslandırıldıktan sonra Harita sayfasında otomatik olarak açılıp kapatılabilir bir katman hâline gelir. Her bir katmanı temel haritadan bağımsız olarak göstermek veya gizlemek için katman değiştiriciyi (üst üste katmanlar simgesi, sol alt) açın. Katmanlar medya nesnesinin başlığıyla listelenir.

Her katmanın adının altında bir opaklık kaydırıcısı bulunur; böylece temel haritayı katmanın içinden görebilirsiniz.

## Yerlerin harita dosyaları

Yerlere medya nesneleri olarak harita dosyaları eklenebilir; örneğin bir cemaatin, bölgenin veya mülkün sınırları ya da bir rota. Desteklenen dosyalar KML (`.kml`), GeoJSON (`.geojson`) ve GPX (`.gpx`) dosyalarıdır.

Haritada bir yer seçtiğinizde, o yerin harita dosyaları, dosyada renk bilgisi varsa bu renkler kullanılarak haritanın üzerine çizilir. Bu özellik koordinatı olmayan yerler için de çalışır: bu durumda harita, dosyaların kapsadığı alana yakınlaştırılır. Yer seçili olduğu sürece dosyaları, her birini kapatabileceğiniz katman değiştiricide "Haritalarınız" altında listelenir.

Bir yere harita dosyası eklemek için dosyayı diğer [medya dosyaları](../media/) gibi yerin galerisine ekleyin.

## Wikidata binaları

"Wikidata binaları" katmanı, [Wikidata](https://www.wikidata.org/) içinde kayıtlı kiliseler, çiftlikler veya şehir evleri gibi binaları gösterir. Varsayılan olarak kapalıdır ve katman değiştiricide "Harici" altında açılabilir. Binalar yalnızca harita yeterince yakınlaştırıldığında gösterilir. Zaman kaydırıcısı etkin olduğunda yalnızca seçilen zamanda var olan binalar gösterilir.

Bir binaya tıklayarak Wikidata'daki ayrıntılarını (örneğin ne zaman inşa edildiği veya yıkıldığı, adresleri, sakinleri ve sahipleri) görebilirsiniz.

### Bir binayı yer olarak kaydetme

Nesne ekleyebilen kullanıcılar, binanın ayrıntılarında **Yer olarak kaydet** düğmesini görür. Bu düğme, yeni bir yer formunu açar ve formu binanın dilinizdeki adı, bir yer türü (çiftlikler için `Farm`, diğerleri için `Building`), koordinatları ve Wikidata öğesine bağlantıyla önceden doldurur. Örneğin kapsayan yeri seçerek formu tamamlayın ve kaydedin.

Ağacınızdaki bir yer binayla aynı konumdaysa düğmenin metni **Kaydedilmiş yeri aç** olur ve bu yeri gösterir.

:::note
Sunucu yöneticisi, [frontend yapılandırmasının](../../install_setup/frontend-config/) `mapWikidata` seçeneğini kullanarak Wikidata binaları katmanını kaldırabilir.
:::
