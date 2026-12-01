---
title: 'Kasım 2026: yenilenen görünüm, ağacınızı düzenleyen bir yapay zekâ asistanı ve daha fazlası'
date: 2026-11-18
author: David Straub
description: Yenilenen görünüm, ağacınızı düzenleyebilen bir yapay zekâ asistanı, daha kolay düzenleme ve belleğin üçte birine ihtiyaç duyan bir sunucu.
---

Kasım ayında Gramps Web tarihindeki en büyük güncellemelerden biri yayımlandı.
Uygulama, yeni bir menü ve arama alanıyla **yenilenen bir görünüme** kavuştu; **yapay zekâ asistanı ağacınızda değişiklikler önerebiliyor** ve günlük görevlerin çoğu – olayları düzenleme, etiketleme, filtreleme, yeniden sıralama – kolaylaştı.
Arka planda, sunucunun Docker imajı **önceki boyutunun yarısından daha küçük** hâle geldi ve boşta duran bir sunucu belleğin yaklaşık üçte birini kullanıyor.

Bu yazı, Gramps Web'in 26.11.0 ile 26.11.3 arasındaki dört özellik sürümünü ve Gramps Web API 3.25 ile 3.26'yı ele alıyor.

## Yenilenen görünüm

![Genişletilmiş ana menüde ağaç adı ve yazarken "Windsor" için sonuçları listeleyen uygulama çubuğu araması gösterilen kişi sayfası](/blog/gramps-web-november-2026/app-bar.png)

Ana menü ve üst uygulama çubuğu yeniden oluşturuldu; bu süreçte tüm uygulamanın stili de yenilendi.

- **Menü**, simgelerden oluşan bir şeride daraltılabilir ve üst kısmında ağacın adını gösterir.
- **Uygulama çubuğu**, geçerli sayfanın başlığını gösterir.
- Uygulama çubuğundaki **arama alanı**, siz yazarken sonuçları gösterir ve belirli nesne türleriyle sınırlandırılabilir. Buraya geçmek için `s` tuşuna basın.
- **Zil**, devam eden görevleri ve en son bildirimleri içeren bir menü açar – buna **diğer kullanıcılar ağacı değiştirdiğinde** gönderilen bildirim de dahildir.
- Kontrol panelinde ağaç adını ve karşılama görselini içeren bir başlık bulunur.

Yeni görünüm hakkındaki geri bildirimlerinizi [bu forum başlığında](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177) paylaşabilirsiniz.

## Yapay zekâ asistanı ağacınızı düzenleyebilir

![Asistanın önerdiği değişiklikler kartında, vurgulanmış alanlarla yeni kayıtlar ve Uygula düğmesi listeleniyor](/blog/gramps-web-november-2026/ai-proposal.png)

Şimdiye kadar [yapay zekâ asistanı](../../../../../user-guide/chat/) yalnızca soruları yanıtlayabiliyordu.
Artık değişiklikler de önerebiliyor.
Bir kaynakta bir kişiyle karşılaştığınızı varsayalım: kişinin **ekran görüntüsünü** sohbete yapıştırın ve asistandan kişiyi ve bir kaynak gösterimini eklemesini isteyin.
Asistan görseli okur, ağacınızda nelerin zaten bulunduğunu kontrol eder ve önerdiği değişiklikleri yanıtının altında bir kart olarak gösterir; ekleyeceği, düzenleyeceği veya sileceği her kaydı listeler.
**Uygula** düğmesine tıklayana kadar hiçbir şey kaydedilmez ve değişiklikler diğer tüm düzenlemeler gibi geri alınabilir.

Asistan, filtreleme gerektiren “beş veya daha fazla çocuğu olan çiftler hangileri?” gibi sorularda da daha iyi hâle geldi.

Hem önerilerin hem de görsellerin sunucu yöneticisi tarafından etkinleştirilmesi gerekir; aşağıdaki [Yöneticiler için notlar](#yöneticiler-için-notlar) bölümüne bakın.

## Daha hızlı, daha küçük ve daha iyi arama

Gramps Web'in sunucu bölümü önemli ölçüde küçültüldü:

- Docker imajının indirme boyutu 1,95 GB yerine yaklaşık **750 MB**.
- Varsayılan ayarlarla boşta duran bir sunucu 1,8 GB yerine yaklaşık **0,6 GB bellek** kullanıyor.
- Büyük ağaçlarda kişi ve olay **listeleri** yaklaşık 4–7 kat daha hızlı; filtreleme dakikalar yerine saniyeler sürüyor.
- **Arama** sıfırdan oluşturuldu. Daha hızlı ve daha kesin; artık “birth” her kişiyle eşleşmiyor. Ayrıca standart türleri dilinizdeki adlarıyla buluyor; örneğin “Taufe” Almancada vaftizleri buluyor.

Bu, yapay zekâ asistanının ilk sürümüne güç veren ancak çok fazla sunucu kaynağı gerektiren anlamsal aramanın kaldırılmasıyla mümkün oldu.
Asistanın artık buna ihtiyacı yok.

## Düzenleme kolaylaştı

- Düzenleme modunda satırları ve galeri medyasını yeniden sıralamak için **sürükleyip bırakma**; dokunmatik ekranlarda uzun basma.
- Yeniden tasarlanan **tarih düzenleyici**, her tarih türünü açıklar ve geçersiz günleri ve ayları algılar.
- Bir görevin, kaynağın, havuzun veya medya nesnesinin **başlığına** tıklayarak doğrudan başlıkta düzenleyin.
- Bir kişi veya aile sayfasından **olay** düzenlemek artık olayın kendisini düzenler; türü, tarihi, açıklaması ve yeri de buna dahildir. Başka kişilerin de olayı paylaşması durumunda sizden onay vermeniz istenir.
- Bir olayın sayfasında **katılımcılar** eklenebilir, kaldırılabilir ve farklı bir rol verilebilir; katılımcıların olayla olan bağlantısının kendi kaynak gösterimleri, notları ve öznitelikleri olabilir.

## Çok sayıda nesneyle çalışma

- Liste görünümlerinde seçilen nesneler tek seferde **etiketlenebilir** ve **özel veya herkese açık** hâle getirilebilir; **tümünü seç** geçerli filtrelerle eşleşen her şeyi seçer.
- [Etiketler](../../../../../user-guide/tags/) tüm tablolarda ve arama sonuçlarında gösterilir.
- Listelerde **daha fazla filtre** bulunur; örneğin kişiler ada göre, kaynaklar yazara göre filtrelenebilir. Gelişmiş filtreler cihazınıza kaydedilebilir.
- [Görev listesi](../../../../../user-guide/tasks/) filtrelenip sıralanabilir ve her satırda bir durum menüsü bulunur.
- Bağlantılar yeni bir sekmede açılabilir.

## Gizlilik

Olaylar, adlar, öznitelikler, adresler ve bir kaydın diğer bölümleri artık [özel](../../../../../user-guide/privacy/) olduklarında bir **kilit** gösterir; düzenleme iletişim kutularında da bir gizlilik anahtarı bulunur.
Dolu kilit nesnenin kendisinin özel olduğunu, çerçevesi görünen kilit ise yalnızca nesneye olan bağlantının özel olduğunu belirtir.
DNA eşleşmeleri ve Y-DNA verileri de özel yapılabilir.

## DNA

- [DNA eşleşmeleri](../../../../../user-guide/dna-matches/), paylaşılan segmentlerine göre **tahmini akrabalık** gösterir ve kaydedilen akrabalıkla uyuşmadığında bir uyarı görüntüler.
- [Kromozom tarayıcısı](../../../../../user-guide/chromosome-browser/), eşleşmeleri ortak atalara göre renklendirebilir, artık örtüşen segmentleri gizlemez ve SVG olarak indirilebilir.
- [Y-DNA](../../../../../user-guide/y-dna/) soyu, ağacınızdaki belgelenmiş baba hattını içerir ve her klad YFull ağacına bağlantı verir.

## İçe aktarma ve dışa aktarma

[İçe aktarmanın](../../../../../administration/import/) artık kendi sayfası bulunur ve boş bir ağaçta bu sayfaya yönlendiren bir **Başlayın** bloğu gösterilir.
İçe aktarma işlemleri ilerlemeyi gösterir, ağaçta zaten kişiler bulunduğunda sizi uyarır ve içe aktarılamayanları bildirir – rapor, forumda paylaşmak üzere kopyalanabilir veya indirilebilir.
GEDCOM 7 içe aktarmaları artık tanıklar, evlat edinme ve koruyucu aile ilişkileri, ikamet yerleri ve meslekler de dâhil olmak üzere daha eksiksizdir.
Diğer programlardaki medya dosyaları dosya adına göre eşleştirilir; bu nedenle `C:\Users\…\grandpa.jpg` gibi bir yol ZIP arşivinde `grandpa.jpg` dosyasını bulur.

[ Dışa aktarma işlemleri](../../../../../administration/export/) dosya hazır olduğunda bir **İndir** düğmesi sunar.

## Uygulama içi yardım

Arayüzün size sağlayamayacağı bilgiye ihtiyaç duyan ekranlarda artık başlıklarının yanında, dokümantasyonun dilinizdeki ilgili sayfasını açan bir **yardım düğmesi** bulunuyor.
Dokümantasyona [arama dizini](../../../../../administration/search-index/), [Denetleme ve Onarma](../../../../../administration/check-repair/) ve [yedeklemeler](../../../../../administration/backups/) için yeni sayfalar eklendi.

## Diğer iyileştirmeler

- Medya görünümü medyayı **ışık kutusunda** açar; videolara küçük resimler eklenir ve ses ile video ışık kutusunda, blog yazılarında ve notlarda oynatılır.
- **Tarihsel harita** yıl kaydırıcısını gerçek zamanlı olarak izler, saydamlığı değiştirilebilir ve daha hassas biçimde hizalanabilir.
- **Zaman çizelgesi** ve **harita**, evlilikler gibi aile olaylarını da içerir.
- **Akrabalık grafiği** bir aile önizlemesi açar ve ayrılık derecesi artık 6 ile sınırlı değildir.
- Olaylar, olay tarihindeki yerin **tarihsel adını** gösterir.
- **Yelpaze grafiği**, doğum adı soyadına göre renklendirilir ve çok sayıda nesilde artık bellek tükenmez.
- Parolanızı değiştirmek **oturumunuzu açık tutar** ve diğer tüm yerlerde oturumunuzu kapatır.
- Yeniden oturum açtığınızda hesabınıza bağlı oturum açma yöntemleri sunulur.

## Yöneticiler için notlar

**Standart Docker kurulumu kullanılıyorsa herhangi bir işlem gerekmez.**
Her ağacın arama dizini, ilk kez açıldığında arka planda yeniden oluşturulur; bu nedenle yükseltme sonrasında arama sonuçları kısa bir süre eksik olabilir.

Yalnızca şu durumlarda işlem yapmanız gerekir:

- **PostgreSQL 12'den eskiyse:** yükseltin; yeni arama dizini PostgreSQL 12 veya daha yeni bir sürüm gerektirir.
- **Yapay zekâ asistanı için Cohere, Hugging Face veya xAI modelleri kullanılıyorsa:** başka bir sağlayıcıya geçin. Hugging Face modelleri, OpenAI uyumlu uç noktası üzerinden kullanılmaya devam edebilir.
- **Özel entrypoint kullanılıyorsa:** `python3 -m gramps_webapi --config <config> user migrate` komutunu çalıştırın.
- **pip ile kurulum yapıldıysa:** `gramps-gedcom7` 0.6.0 veya daha yeni bir sürüm gereklidir.

[Yapay zekâ asistanı](../../../../../install_setup/chat/) için yeni seçenekler:

- `LLM_ALLOW_WRITE_PROPOSALS`, asistanın düzenleme yetkisine sahip kullanıcılar için değişiklik önermesine olanak tanır. Bu kullanıcılar için istek başına yaklaşık 3.300 token ekler.
- Modeliniz görselleri kabul ediyorsa `LLM_VISION` ayarlanmalıdır. Her görsel, bir yapay zekâ kullanım birimi olarak sayılır.

`VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ve `VECTOR_EMBEDDING_API_KEY` seçenekleri yok sayılır ve kaldırılabilir.
SQLite'ta, zaten yeniden oluşturulacağı için disk alanı açmak üzere yükseltmeden önce `search_index.db` dosyasını silebilirsiniz.

Harita artık WebGL2 desteğine sahip bir tarayıcı gerektiriyor.

Gramps Web 26.11.3 sürüm imajları, yeni özelliklerin birçoğunun gerektirdiği Gramps Web API 3.26'yı içerir. Uygulamayı ve API'yi ayrı çalıştırıyorsanız ikisini de yükseltin.

## Teşekkürler

Bu sürümler 100'ün çok üzerinde pull request içeriyor.
Kod katkısında bulunan herkese, özellikle de bunu ilk kez yapanlara çok teşekkür ederiz:
[@dsblank](https://github.com/dsblank),
[@elig-45](https://github.com/elig-45),
[@giang17](https://github.com/giang17),
[@GrameJunior](https://github.com/GrameJunior) (ilk katkı),
[@igordutra](https://github.com/igordutra) (ilk katkı),
[@jayhemnani9910](https://github.com/jayhemnani9910) (ilk katkı),
[@jerive](https://github.com/jerive),
[@jon99nelson-svg](https://github.com/jon99nelson-svg) (ilk katkı),
[@lukasganster](https://github.com/lukasganster),
[@Nazivon](https://github.com/Nazivon) (ilk katkı),
[@pcc0x](https://github.com/pcc0x) (ilk katkı),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) ve
[@thobgg](https://github.com/thobgg) (ilk katkı),
ayrıca Gramps Web'i çok sayıda dilde kullanılabilir durumda tutan [Weblate](https://hosted.weblate.org/projects/gramps-project/) üzerindeki tüm çevirmenlere teşekkür ederiz.

## Tüm değişiklikler

Her pull request'e bağlantılar içeren eksiksiz değişiklik listesi GitHub'daki sürüm notlarında yer alır:

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0), [26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1), [26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2), [26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- Gramps Web API [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0), [3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)
