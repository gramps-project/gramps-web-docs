---
title: 'Gramps Web 26.12.0: daha kolay davetler, daha anlaşılır düzenleme geçmişi'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0, akrabaları davet etmeyi kolaylaştırır, diğer katkıda bulunanların düzenlemelerini incelemeyi kolaylaştırır ve ağacınızdaki alıntıların ve notların daha fazlasını gösterir.
---

Gramps Web 26.12.0, akrabalarınızı davet etmeyi ve bir ağaç üzerinde birlikte çalışmayı kolaylaştırır.
Yeni kullanıcılara parolalarını belirlemeleri için bir bağlantı gönderebilir, herkesin düzenlemeleri arasında arama yapmadan tek bir katkıda bulunanın düzenlemelerini inceleyebilir ve daha önce Gramps Web'de gizli olan alıntıları ve notları okuyabilirsiniz.
Bu gönderide Gramps Web 26.12.0 ve Gramps Web API 3.27 sürümlerindeki değişiklikler ele alınmaktadır.

## Akrabaları davet etme

Bir akrabanız ağacınıza bakmaya hazır olduğunda, kaydolmak ve ardından onay beklemek onu vazgeçirmeye yeterli olabilir.
E-posta davetleri için yapılan istek, yalnızca bir kişinin oturum açmasını sağlamak için gereken tekrarlanan gidip gelmeleri açıklıyordu.

Artık aynı iletişim kutusundan hesaplarını oluşturabilir, rollerini seçebilir ve bir [hoş geldiniz e-postası](../../../../../administration/users/#add-a-user-manually) gönderebilirsiniz.
Bağlantıyı takip eder, bir parola seçer ve erişimleri zaten onaylanmış olarak kendilerine uygun olduğunda oturum açabilirler.
Geçici bir parola göndermeniz veya “Parolamı unuttum” özelliğinin nasıl kullanılacağını açıklamanız gerekmez.

Ağaç sahipleri ayrıca [hesabı akrabanın kişi kaydına bağlayabilir](../../../../../administration/users/#edit-a-user).
Cihazlarında bir ana kişi seçmemişlerse Gramps Web bu kişiyi kullanır; böylece ilişki etiketleri ve çizelgeler en başından itibaren bu kişiye göre gösterilir.
Yapay zekâ asistanı da bu bağlantıyı kullanabilir: Kim olduklarını önce açıklamadan “Büyük büyükbabalarım ve büyük büyükannelerim kimlerdi?” diye sorabilirler.
Bağlantılı kişinin bir fotoğrafı varsa bu fotoğraf üst çubuktaki hesap düğmesinde de görünür.

Parola ve tek oturum açma erişimi için ayrı hesaplara sahip olan akrabalar için site yöneticisi artık [hesapları birleştirebilir](../../../../../administration/users/#merge-two-users); böylece her iki oturum açma yöntemi ve düzenleme geçmişi korunur.

## Başka bir katkıda bulunanın düzenlemelerini inceleme

![Anna Miller tarafından bir doğum olayına yapılan düzenlemenin revizyon sayfası: bir alıntı eklendi, tarih 1852-01-23 tarihinden 1853-01-23 tarihine değiştirildi, açıklama yeniden yazıldı ve yer Eureka'dan Great Falls'a değiştirildi](/blog/gramps-web-26-12-0/revision.png)

Bir özellik isteği, daha az deneyimli bir aile üyesinin ağacını düzenlemesine yardımcı olan bir kişiden geldi.
Bir hata meydana geldiğinde, neyin değiştiğini anlamak için revizyonları tek tek açmak, her birinden sonra listeye dönmek ve ham JSON'u çözümlemek gerekiyordu.

Mevcut [revizyon geçmişi](../../../../../user-guide/revisions/) bu konuda çeşitli iyileştirmeler içeriyor:

- **Kullanıcıya göre filtreleyin** ve yalnızca o kişinin düzenlemelerini görün.
- **Bir tarihten başlayın** ve tüm güncel değişiklikler arasında sayfaları tek tek geçmeden daha eski değişikliklere ulaşın.
- **Önceki ve Sonraki düğmeleri**, listeye dönmeden revizyonlar arasında ilerlemenizi sağlar.
- **Okunabilir alan görünümü**, değişiklikleri etiketler, biçimlendirilmiş tarihler ve başvurulan kayıtlara bağlantılarla gösterir. Ham JSON hâlâ kullanılabilir.

Bunlar, bir düzenleme oturumunu yeniden izlemeyi ve hangi değişikliklerin düzeltilmesi veya geri alınması gerektiğine karar vermeyi kolaylaştırır.

## Adlar, adresler ve diğer ayrıntılardaki alıntılar ve notlar

Gramps, bir alıntıyı veya notu tek bir ada, adrese ya da özniteliğe ve ayrıca bir bütün olarak kişiye eklemenize olanak tanır.
Bu bilgilerin büyük bir kısmı, ağacınızda zaten mevcut olsa bile daha önce Gramps Web'de görünmüyordu.

Artık bunları adlar, öznitelikler, adresler, çocuk bağlantıları ve medya bağlantıları üzerinde [görüntüleyebilir ve düzenleyebilirsiniz](../../../../../user-guide/data-model/#events).
Örneğin, bir adın alternatif yazımının arkasındaki alıntıyı veya bir fotoğrafın belirli bir kişiye bağlantısına eklenmiş notu okuyabilirsiniz.
Satırdaki veya galeri kutucuğundaki bir sayı ayrıntıları açar; düzenleme modunda bunları ekleyebilir veya değiştirebilirsiniz.

## İlişkiler

Kişi sayfaları artık kan bağı ilişkilerinin yanı sıra **baldız**, **kayınbirader** veya **kayınpeder** gibi evlilik yoluyla oluşan ilişkileri de gösterir.
Bir kişi hem evlilik yoluyla akraba hem de uzak bir kan bağı akrabasıysa her iki ilişki de gösterilir; daha yakın olan önce gelir.

Kan bağı hesaplamaları da çok daha hızlıdır ve daha geriye doğru arama yapar; böylece daha önce gözden kaçan uzak ilişkileri bulabilir.
Bu, özellikle ataların birçok soy hattında göründüğü ağaçlara yardımcı olur: Bu ağaçlarda hesaplamalar, yakın akrabalar için bile çok yavaş olabiliyordu.
Bir [DNA eşleşmesi](../../../../../user-guide/dna-matches/) için bağlantı çizelgesinde de benzer bir iyileştirme yapıldı; böylece çizelgenin kardeşler veya birinci dereceden kuzenler için bile zaman aşımına uğrayabildiği durumlar düzeltildi.

## Yapay zekâ asistanından yardım

Gramps Web'de bir şeyi nasıl yapacağınızı bilmiyorsanız artık doğrudan [yapay zekâ asistanına](../../../../../user-guide/chat/#questions-about-gramps-web) sorabilirsiniz.
“İki kişiyi nasıl birleştiririm?” veya “Bir kişiyi nasıl gizli yapabilirim?” gibi sorular için belgelerde arama yapar ve kullandığı talimatlara bağlantılar verir.
Ayrıca yüklü sürümünüzü ve kullanıcı rolünüzü dikkate alır; buna bir özelliğin sunucu yöneticisi tarafından etkinleştirilmesinin gerekip gerekmediği de dahildir.

## Düzenleme ve keşfetme

- **Kayıt oluştururken medya yükleyin.** İhtiyacınız olan belge veya fotoğraf henüz ağaçta değilse yeni kişi, aile, olay, yer, kaynak, alıntı veya görev sayfasından [doğrudan yükleyebilirsiniz](../../../../../user-guide/media/). Önce yüklemek için artık sayfadan ayrılmanız gerekmez.
- **Kayıttan ayrılmadan bir notu düzenleyin.** Düzenleme modunda Notlar sekmesindeki her notun üzerindeki kalem, metnini düzenlemek üzere açar. Not başka kayıtlara da eklenmişse iletişim kutusu, değişikliklerin orada da görüneceğini bildirir.
- **Blog gönderilerini yazmak için kullanılan formla düzenleyin.** Daha önce bir gönderiyi düzenlemek, gönderinin temel kaynağı ve notuyla çalışmayı gerektiriyordu. Artık metnini, görsellerini ve ayrıntılarını [gönderinin kendisinde](../../../../../user-guide/blog/) düzenleyebilirsiniz. Gönderilerin artık kendi tarihleri de vardır; böylece eski bir öyküyü düzeltmek onu blogun en üstüne taşımaz.
- **Haritayı bir kişinin atalarına göre filtreleyin.** [Harita](../../../../../user-guide/map/#following-a-person-across-the-map), tüm ağaçtaki olayları göstermek yerine bir kişiyi ve onun atalarını gösterebilir. Araştırdığınız yerlere ve döneme odaklanmak için bunu tarih ve olay türü filtreleriyle birleştirin.
- **Notlarda iç içe listeler kullanın.** Enter bir listeyi sürdürür; Tab ve Shift+Tab, öğelerini girintiler ve girintiden çıkarır.
- **Geniş ekranlarda daha fazla pano içeriği sığar**; en fazla üç sütun ve kartların daha dengeli bir düzeni görüntülenir.
- **Sağdan sola ilk düzen desteği**, noktalama işaretlerinin yerleşimi de dâhil olmak üzere İbranice ve Arapça için arayüzü iyileştirir.
- [Harici arama](../../../../../user-guide/external-search/) artık Human Lineage ve Genealogie Online'ı da içerir; yer türleri yerler listesinde çevrilir ve uzun metinler artık liste satırlarını gereksiz yere uzatmaz.

## Geliştiriciler için eklenti sistemi önizlemesi

Bu sürüm, Gramps Web için deneysel bir eklenti sistemi önizlemesi içerir.
Eklentiler, Gramps Web'in kendisini değiştirmeden sayfalar ve pano kartları ekleyebilir.
Eklenti desteği varsayılan olarak devre dışıdır ve eklenti API'si hâlâ şekillenmektedir.

Bir eklenti oluşturmak istiyorsanız [SDK belgeleri](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) ve [başlangıç şablonuyla](https://github.com/DavidMStraub/gramps-web-plugin-template) başlayın.
Bir formda bütün bir aileyi giren [veri girişi eklentisi](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), eksiksiz bir örnek sunar.
Geliştiricileri kendi eklentilerini oluşturmaya ve API hâlâ gelişirken geri bildirim paylaşmaya davet ediyoruz.

## Yöneticiler için notlar

**Standart Docker kurulumu ile ek yükseltme adımı gerekmez.**

Gramps Web 26.12.0 sürüm görüntüleri, daha hızlı ilişki hesaplamalarının, hoş geldiniz e-postalarının ve hesap-kişi bağlantılarının gerektirdiği Gramps Web API 3.27'yi içerir.
Uygulamayı ve API'yi ayrı çalıştırıyorsanız ikisini de yükseltin.
Ön yüz artık en az Gramps Web API 3.24 gerektirir.
Docker'ın otomatik geçişini kullanmayan kurulumlarda `python3 -m gramps_webapi --config <config> user migrate` komutunun da çalıştırılması gerekir.

Hoş geldiniz e-postaları için [giden e-postanın yapılandırılması](../../../../../install_setup/configuration/) gerekir.
Parola bağlantısı varsayılan olarak yedi gün geçerlidir; `WELCOME_LINK_EXPIRY_DAYS` bu süreyi değiştirir.

Gramps Web hakkındaki soruları yanıtlamak için yapay zekâ asistanı www.grampsweb.org adresindeki belgeleri okur.
Sunucunuz bu belgeleri alamıyorsa veya almaması gerekiyorsa `LLM_DOCS_URL` değerini boş bir dize olarak ayarlayın.
Bir soru yapılandırılmış [istek veya belirteç sınırına](../../../../../install_setup/chat/#limits-per-question) ulaşırsa asistan artık yalnızca durmak yerine, daha önce bulduğu bilgilerden yanıt vermek için son bir deneme yapar.

## Teşekkürler

Bu sürüme kod katkısında bulunan herkese, aralarında **ilk kez katkıda bulunan beş kişinin** de bulunduğu büyük bir teşekkür:
[@arjanz](https://github.com/arjanz) (ilk katkı),
[@Dheirav](https://github.com/Dheirav) (ilk katkı),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (ilk katkı),
[@nataliapc](https://github.com/nataliapc) (ilk katkı),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) ve
[@x4sq](https://github.com/x4sq) (ilk katkı)
ile Gramps Web'i çok sayıda dilde kullanılabilir durumda tutan [Weblate](https://hosted.weblate.org/projects/gramps-project/) üzerindeki tüm çevirmenlere teşekkür ederiz.

## Tüm değişiklikler

Her çekme isteğine bağlantılar içeren değişikliklerin eksiksiz listesi GitHub'daki sürüm notlarında yer alır:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)


Translated document in Turkish:
