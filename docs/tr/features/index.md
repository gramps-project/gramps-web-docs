---
title: Özellikler
description: 'Gramps Web özelliklerine genel bakış: etkileşimli aile ağacı grafikleri, haritalar, zaman çizelgesi, yapay zekâ asistanı, DNA araçları, iş birliği, raporlar ve veri dışa aktarma.'
---

Gramps Web, ortaklaşa soy araştırması için bir web uygulamasıdır. Açık kaynaklı soy araştırma programı [Gramps](https://gramps-project.org/) üzerine kuruludur ve aynı verilerle çalışır. Uygulamayı kendi sunucunuzda çalıştırabilir veya bir barındırma sağlayıcısı kullanabilirsiniz.

<a class="gw-button gw-button--primary" href="#demo">Demoyu deneyin</a> <a class="gw-button" href="../install_setup/setup/">Başlayın</a>

## Aile ağacınızı keşfedin
<img src="/features/screenshots/fan.png" alt="Yedi nesil atayı gösteren yelpaze grafiği" width="400" class="align-right" />

### Etkileşimli aile ağacı grafikleri

Aile ağacınızda ata ağacı, soy ağacı, kum saati grafiği, akrabalık grafiği veya yelpaze grafiği olarak gezinin; yüksek kaliteli etkileşimli grafiklerin ve yapılandırılabilir nesil sayısının keyfini çıkarın.

Temel bilgilerini içeren bir önizleme kartını görmek için herhangi bir kişinin üzerine gelin ve grafikten doğrudan tam ayrıntı sayfasına geçin.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="1940'lar ile 1970'ler arasındaki aile olaylarının zaman çizelgesi" width="400" class="align-left" />

### Kronolojik zaman çizelgesi

Aile ağacınızdaki her olayı yatay ve yakınlaştırılabilir bir zaman çizelgesinde görün. Yüzyıllar arasında kaydırın ve yakınlaştırın; ardından tek bir kişiye, o kişinin tüm atalarına veya torunlarına ya da tek bir yerde gerçekleşen tüm olaylara göre filtreleyin.

[Bkz. Zaman Çizelgesi](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Bir yer seçilmiş, fotoğrafı ve olayları gösterilen Londra haritası" width="400" class="align-right" />

### Etkileşimli harita

Ağacınızdaki tüm yerleri etkileşimli ve aranabilir bir haritada görüntüleyin. Bir yer oluştururken yeni yerleri doğrudan OpenStreetMap üzerinde arayın, veritabanınızdaki kişileri coğrafi olarak haritada gösterin ve bir kişinin olaylarını harita üzerinde çizgilerle birleştirerek hayatını takip edin.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="OpenHistoricalMap katmanında Londra; zaman kaydırıcısı 1707'ye ayarlanmış" width="400" class="align-left" />

### Tarihî haritalar

Gramps'te medya nesnesi olarak depolanan tarihî bir haritayı özel bir harita katmanına dönüştürün.

Ayrıca [OpenHistoricalMap](https://www.openhistoricalmap.org/) projesinin tarihî vektör haritalarına geçebilirsiniz. Aile geçmişinizdeki yerlerin zaman içindeki değişimini incelemek ve atalarınızın yaşadığı veya olayların gerçekleştiği yerleri görüntülemek için zaman kaydırıcısını kullanın.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Kişiler, olaylar ve medya arasında "Albert" için arama sonuçları" width="400" class="align-right" />

### Her şeyi bulun

Tam metin arama motoru, metin notlarının içeriği de dâhil olmak üzere tüm Gramps nesne türlerini kapsar ve joker karakterleri ile mantıksal işleçleri destekler.

Kesin sorgular için nesne listesi görünümleri, [Gramps Nesne Sorgu Dili](../user-guide/goql/) tabanlı gelişmiş bir filtreleme modunun yanı sıra metin, etiket ve gizlilik için hızlı filtreler sunar.

Herhangi bir kişinin sayfasından [Harici Arama](../user-guide/external-search/), FamilySearch, Ancestry, CompGen ve diğer sitelerde önceden doldurulmuş bir arama açar; ayrıca kendi sitelerinizi ekleyebilirsiniz.

<div style="clear:both;"></div>

## Oluşturun ve araştırın
<img src="/features/screenshots/tree-edit.png" alt="Aile üyesi ekleme iletişim kutusunun bulunduğu, düzenleme modundaki ata ağacı" width="400" class="align-left" />

### Ağacınızı doğrudan grafik üzerinde oluşturun

Ağaç görünümünü düzenleme moduna geçirerek grafikten ayrılmadan aile ağacınızı genişletin. Her kişi kartında baba, anne, çocuk veya eş eklemek için bir **+** düğmesi bulunur; veritabanınızda zaten bulunan bir kişiyi bağlayabilir veya anında tamamen yeni bir kişi oluşturabilirsiniz. Her değişiklik hemen kaydedilir.

[Bkz. Aile Ağacını Düzenleme](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="Doğum belgesini okuyan ve yeni kayıtlar öneren yapay zekâ asistanı" width="400" class="align-right" />

### Entegre yapay zekâ asistanı

Aile ağacınız hakkında kendi dilinizde sorular sorun ve verilerinize dayalı yanıtlar alın.

Asistan yalnızca arama yapmaz: bir dizi araç kullanarak veritabanınızı doğrudan sorgular, kişileri, olayları, aileleri ve yerleri filtreler ve bireyler arasındaki akrabalıkları hesaplar. Yanıt oluştururken hangi araçları kullandığını izleyebilir; daha uzun sorular arka plan görevleri olarak çalıştığından sayfadan ayrılıp daha sonra geri dönebilirsiniz.

Asistan isteğe bağlıdır ve bir yapay zekâ modeli sağlayıcısıyla [sunucu yöneticisi tarafından kurulması](../install_setup/chat/) gerekir.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="On bir eşleşmenin ortak DNA segmentlerini gösteren kromozom tarayıcısı" width="400" class="align-left" />

### DNA eşleşmeleri, kromozom tarayıcısı ve Y-DNA

DNA testi sağlayıcınızdan DNA eşleşmesi verilerini yükleyin, bunları aile ağacınızla birlikte saklayın ve eşleşmelerinizi etkileşimli bir kromozom tarayıcısında görüntüleyin.

Ham Y kromozomu SNP verileri, bir kişinin en olası [Y-DNA haplogrubunu](../user-guide/y-dna/) belirlemek ve zaman tahminleriyle birlikte baba hattındaki atalarını insan Y kromozomu ağacında görüntülemek için kullanılabilir. Analiz tamamen kendi sunucunuzda çalışır; hiçbir veri üçüncü taraflara gönderilmez.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="İki kişinin etiketlendiği ve diğer yüzlerin çevresinin çizildiği bir tablo" width="400" class="align-right" />

### Otomatik yüz algılamayla fotoğraflardaki kişileri etiketleyin

Akrabalarınızla birlikte eski aile fotoğraflarındaki atalarınızı belirleyin. Yüzler otomatik olarak algılandığından bir kişiyi etiketlemek iki tıklama sürer.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Durum, öncelik ve etiketleri bulunan araştırma görevleri listesi" width="400" class="align-left" />

### Entegre görev yönetimi uygulaması

Gramps Web, soy araştırmanızı düzenlemek ve planlamak için entegre bir görev yönetimi uygulamasıyla birlikte gelir. Her göreve bir durum, öncelik ve etiket verin; zengin metin açıklamasıyla ilerlemenizi belgeleyin ve süreç boyunca topladığınız medyayı ekleyin.

Görevler Gramps veritabanında kaynak olarak saklanır; bu nedenle soy verilerinizin bir parçasıdır ve Gramps Desktop'ta da erişilebilir ve düzenlenebilir.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Bir aile fotoğrafındaki kişileri belirlemeyle ilgili blog yazısı" width="400" class="align-right" />

### Dâhilî soy araştırması blogu

Araştırmanızı görseller içeren blog hikâyeleri biçiminde özetleyin ve akrabalarınızla paylaşın. Özel bir düzenleyici, yeni bir gönderi yazmayı kolaylaştırır. Tüm veriler Gramps veritabanında saklanır.

<div style="clear:both;"></div>

## Birlikte çalışın
<img src="/features/screenshots/list.png" alt="Aile ağacındaki kişilerin listesi" width="400" class="align-left" />

### Gizlilik düzeyleri ve kullanıcı erişimi

[Kayıtları özel olarak işaretleyebilirsiniz](../user-guide/privacy/); bunu tek bir ada, olay bağlantısına veya DNA eşleşmesine kadar uygulayabilir ve hangi kullanıcıların özel kayıtları görüntüleyebileceğini denetleyebilirsiniz. Maksimum güvenlik için özel kayıtlar veritabanı katmanında filtrelenir. Ayrıca kullanıcıların neler ekleyip düzenleyebileceğini de denetleyebilirsiniz.

Kullanıcılar bir parolayla veya [OpenID Connect](../install_setup/oidc/) kullanarak harici bir kimlik sağlayıcı üzerinden oturum açabilir; Google ve Microsoft varsayılan olarak desteklenir, ayrıca Keycloak, Authentik ve Authelia gibi özel sağlayıcılar da kullanılabilir.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Bir kişi kaydında değiştirilen alanları gösteren bir revizyon" width="400" class="align-right" />

### Geri alma özellikli tam revizyon geçmişi

Aile ağacınızda yapılan her düzenleme kaydedilir. İşleme göre gruplandırılmış tam geçmişe göz atın, eklenen, kaldırılan veya değiştirilen alanları tam olarak görmek için herhangi bir değişikliğin ayrıntılarına inin ve bir işlemin hata olduğu anlaşılırsa işlemi geri alın. Her nesnenin sayfasında, nesneyi kimin ve ne zaman değiştirdiğini gösteren kendi revizyon sekmesi de bulunur.

[Bkz. Revizyon Geçmişi](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Gramps Desktop'ın Gramps Web Sync girişini içeren Araçlar menüsü" width="300" class="align-left" />

### Gramps Desktop ile tam entegrasyon

Gramps Web, [Gramps Desktop](https://gramps-project.org/) ile aynı veri modelini ve veritabanını kullanır. Aynı [kayıt türlerinin](https://gramps-project.org/wiki/index.php/Gramps_Data_Model) tümüne göz atabilir ve bunları düzenleyebilirsiniz: kişiler, aileler, olaylar, yerler, depolar, kaynaklar, alıntılar, medya nesneleri ve notlar.

Gramps Desktop için [Gramps Web Sync eklentisi](../administration/sync/) ile verilerinizi iki yönlü senkronize edebilir; böylece Gramps Desktop'ta ve Gramps Web'de yan yana çalışmaya devam edebilirsiniz.

<div style="clear:both;"></div>

## Raporlar ve veri dışa aktarma
<img src="/features/screenshots/report.png" alt="PDF olarak oluşturulmuş ata raporu" width="400" class="align-right" />

### Yazdırılabilir raporlar oluşturun

Gramps Web, Gramps Desktop ile aynı çekirdek üzerine kuruludur; bu nedenle masaüstü uygulamasının desteklediği neredeyse tüm [raporları](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports), ilişki grafikleri veya PDF olarak kitap raporları da dâhil olmak üzere doğrudan tarayıcıdan oluşturabilirsiniz.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Kullanılabilir dosya biçimlerinin listesini içeren dışa aktarma sayfası" width="300" class="align-left" />

### Bağımlılık yok – veri içe ve dışa aktarma

Gramps XML ve GEDCOM dâhil olmak üzere çeşitli biçimlerde veri içe aktarın ve tüm verilerinizi (aile ağacı verileri, medya dosyaları ve kullanıcı hesapları) yedeklemek veya farklı bir sunucuya taşımak için istediğiniz zaman indirin.

İçe aktarma işlemleri, herhangi bir veri yazılmadan önce deneme çalıştırması olarak önizlenebilir ve eksiksiz bir yedekleme ağaca geri yüklenebilir.

<div style="clear:both;"></div>

## Her yerde kullanın
<img src="/features/screenshots/mobile.png" alt="Aynı kişi sayfasının masaüstü bilgisayarda ve telefonda görünümü" width="400" class="align-right" />

### Her cihazda çalışır

Gramps Web'i web tarayıcısı bulunan herhangi bir cihazda kullanın: fotoğraflar yükleyin, kayıtlar oluşturun veya düzenleyin ya da bir sonraki aile buluşmasında aile ağacınızı akrabalarınıza gösterin.

Gramps Web, ilerici bir web uygulamasıdır: uygulamayı ana ekranınıza veya masaüstünüze yüklediğinizde yerel bir uygulama gibi davranır. Masaüstünde, [klavye kısayolları](../user-guide/shortcuts/) ile birkaç tuş vuruşunda istediğiniz yere ulaşabilirsiniz; tüm kısayolları görmek için `?` tuşuna basın.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Dil seçimi menüsü" width="300" class="align-left" />

### Tam uluslararasılaştırma

Gramps topluluğu tarafından çevrilmiş 50'den fazla dilden herhangi birinde arayüzü kullanın.

<div style="clear:both;"></div>

## Daha fazlası

- **Bildirimler ve arka plan görevleri** – içe aktarma, dışa aktarma, raporlar ve dizin yeniden oluşturma işlemleri arka planda çalışır; ilerleme durumu ve hatalar tek bir yerde toplanır
- **Etiketler, yer imleri ve geçmiş** – nesneleri renk kodlu etiketlerle düzenleyin ve üzerinde çalıştığınız işe geri dönün
- **Toplu düzenleme** – nesneleri tek seferde silmek veya yinelenen nesneleri birleştirmek için liste görünümlerinde birden fazla nesne seçin
- **Özelleştirilebilir liste görünümleri** – hangi sütunların gösterileceğini seçin ve metne, etikete veya gizliliğe göre filtreleyin
- **Metin tanıma (OCR)** – medya galerinizdeki taranmış belgelerden metin çıkarın
- **Veri doğrulama** – ağacınızı gerçekçi olmayan tarihler ve diğer veri sorunları açısından denetleyin
- **Takvimler** – tarihleri Gregoryen, Jülyen, İbrani, Fransız Devrimci, Fars, İslami veya İsveç takvimine göre girin
- **Kendinize göre özelleştirin** – sitenize kendi adını, tema renklerini ve ana sayfa metni ile görselini verin

## Demo

Demoya giriş yapmak için aşağıdaki kullanıcı adı/parola çiftlerinden birini kullanın. Her biri Gramps Web'deki kullanıcı rollerinden birini temsil eder.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

Demo her iki saatte bir sıfırlanır; bu nedenle yaptığınız değişiklikler geçicidir.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Demo Girişine Git</a>

### Teşekkürler

Demo, DigitalOcean'ın nazik desteğiyle sunulmaktadır.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOcean Referans Rozeti" /></a>
