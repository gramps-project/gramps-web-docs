---
title: 'Gramps Web 26.12.0: daha kolay davetler, daha anlaşılır düzenleme geçmişi'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0, akrabaları davet etmeyi kolaylaştırır, diğer katkıda bulunanların düzenlemelerini incelemeyi kolaylaştırır ve ağacınızdaki alıntıların ve notların daha fazlasını gösterir.
---

Gramps Web 26.12.0, akrabalarınızı davet etmenizi ve bir ağaç üzerinde birlikte çalışmanızı kolaylaştırır.
Yeni kullanıcılara parolalarını belirlemeleri için bir bağlantı gönderebilir, herkesin düzenlemeleri arasında arama yapmak zorunda kalmadan tek bir katkıda bulunanın düzenlemelerini inceleyebilir ve Gramps Web'de daha önce gizlenmiş olan alıntıları ve notları okuyabilirsiniz.
Bu yazı, Gramps Web 26.12.0 ve Gramps Web API 3.27 sürümlerindeki değişiklikleri kapsar.

## Akrabaları davet etme

Bir akrabanız ağacınıza bakmaya hazır olduğunda, kayıt olmak ve ardından onay beklemek onu vazgeçirebilir.
[E-posta davetleri talebi](https://github.com/gramps-project/gramps-web/issues/842), bir kişinin oturum açmasını sağlamak için gereken tekrarlanan yazışmaları açıklıyordu.

Artık aynı iletişim kutusundan hesaplarını oluşturabilir, rollerini seçebilir ve [hoş geldiniz e-postası](../../../../../administration/users/#add-a-user-manually) gönderebilirsiniz.
Bağlantıyı takip eder, bir parola seçer ve erişimleri zaten onaylanmış olarak istedikleri zaman oturum açabilirler.
Geçici bir parola göndermeniz veya “Parolamı unuttum” seçeneğinin nasıl kullanılacağını açıklamanız gerekmez.

Ağaç sahipleri ayrıca [hesabı akrabanın kişi kaydına bağlayabilir](../../../../../administration/users/#edit-a-user).
Akrabanız cihazında bir ana kişi seçmemişse Gramps Web bu kişiyi kullanır; böylece ilişki etiketleri ve çizelgeler en baştan bu kişiye göre gösterilir.
Yapay zekâ asistanı da bu bağlantıyı kullanabilir: Akrabanız, önce kim olduğunu açıklamadan “Büyük büyük ebeveynlerim kimlerdi?” diye sorabilir.
Bağlantılı kişinin bir fotoğrafı varsa bu fotoğraf üst çubuktaki hesap düğmesinde de görünür.

Parola ve tek oturum açma erişimi için ayrı hesaplara sahip olan akrabalar için site yöneticisi artık [hesapları birleştirebilir](../../../../../administration/users/#merge-two-users); böylece her iki oturum açma yöntemi ve düzenleme geçmişi korunur.

## Başka bir katkıda bulunanın düzenlemelerini inceleme

![Anna Miller'ın bir doğum olayında yaptığı düzenlemenin revizyon sayfası: bir alıntı eklendi, tarih 1852-01-23 tarihinden 1853-01-23 tarihine değiştirildi, açıklama yeniden yazıldı ve yer Eureka'dan Great Falls'a değiştirildi](/blog/gramps-web-26-12-0/revision.png)

Bir [özellik talebi](https://github.com/gramps-project/gramps-web/issues/1717), daha az deneyimli bir aile üyesinin ağacını düzenlemesine yardımcı olan bir kişiden geldi.
Bir hata meydana geldiğinde, nelerin değiştiğini anlamak; revizyonları teker teker açmayı, her birinden sonra listeye dönmeyi ve ham JSON'u çözümlemeyi gerektiriyordu.

Mevcut [revizyon geçmişinde](../../../../../user-guide/revisions/) bunun için çeşitli iyileştirmeler yapıldı:

- **Kullanıcıya göre filtreleme**, yalnızca o kişinin düzenlemelerini görmenizi sağlar.
- **Bir tarihten başlatma**, tüm yeni değişiklikler arasında sayfa sayfa ilerlemeden daha eski değişikliklere ulaşmanızı sağlar.
- **Önceki ve Sonraki düğmeleri**, listeye dönmeden revizyonlar arasında ilerlemenizi sağlar.
- **Okunabilir alan görünümü**, değişiklikleri etiketler, biçimlendirilmiş tarihler ve başvurulan kayıtlara bağlantılarla gösterir. Ham JSON kullanılabilir olmaya devam eder.

Bunlar, bir düzenleme oturumunu yeniden izlemeyi ve hangi değişikliklerin düzeltilmesi veya geri alınması gerektiğine karar vermeyi kolaylaştırır.

## Adlar, adresler ve diğer ayrıntılardaki alıntılar ve notlar

Gramps, bir kişiye ait ad, adres veya niteliğin yanı sıra kişinin tamamına da bir alıntı veya not eklemenizi sağlar.
Bu bilgilerin büyük bir bölümü, ağacınızda zaten mevcut olsa bile daha önce Gramps Web'de görünmüyordu.

Artık bunları adlar, nitelikler, adresler, çocuk bağlantıları ve medya bağlantıları üzerinde [görüntüleyebilir ve düzenleyebilirsiniz](../../../../../user-guide/data-model/#events).
Örneğin, bir adın alternatif yazımının arkasındaki alıntıyı veya bir fotoğrafın belirli bir kişiye bağlantısına eklenmiş notu okuyabilirsiniz.
Satırdaki veya galeri kutucuğundaki sayı ayrıntıları açar; düzenleme modunda bunları ekleyebilir veya değiştirebilirsiniz.

## İlişkiler

Kişi sayfaları artık kan bağı ilişkilerinin yanı sıra evlilik yoluyla oluşan **görümce/elti/bacanak** veya **kayınpeder/kayınvalide** gibi ilişkileri de gösterir.
Bir kişi hem evlilik yoluyla akraba hem de uzak bir kan akrabasıysa her iki ilişki de gösterilir ve daha yakın olan önce listelenir.

Kan bağı ilişkisi hesaplamaları da çok daha hızlıdır ve daha geriye doğru arama yapar; böylece daha önce gözden kaçan uzak ilişkileri bulabilir.
Bu, özellikle ataların birçok soy hattı boyunca göründüğü ağaçlara yardımcı olur: Bu tür ağaçlarda yakın akrabalar için bile hesaplamalar çok yavaş olabiliyordu.
Bir [DNA eşleşmesi](../../../../../user-guide/dna-matches/) için bağlantı çizelgesinde de benzer bir iyileştirme yapıldı; böylece çizelgenin kardeşler veya birinci dereceden kuzenler için bile zaman aşımına uğrayabildiği durumlar düzeltildi.

## Yapay zekâ asistanından yardım

Gramps Web'de bir şeyi nasıl yapacağınızı bilmiyorsanız artık doğrudan [yapay zekâ asistanına](../../../../../user-guide/chat/#questions-about-gramps-web) sorabilirsiniz.
“İki kişiyi nasıl birleştiririm?” veya “Bir kişiyi nasıl gizli yapabilirim?” gibi sorular için asistan belgelerde arama yapar ve kullandığı talimatlara bağlantılar verir.
Ayrıca yüklü sürümünüzü ve kullanıcı rolünüzü dikkate alır; buna bir özelliğin sunucu yöneticisi tarafından etkinleştirilmesinin gerekip gerekmediği de dahildir.

## Düzenleme ve keşfetme

- **Kayıt oluştururken medya yükleyin.** İhtiyacınız olan belge veya fotoğraf henüz ağaçta değilse, yeni kişi, aile, olay, yer, kaynak, alıntı veya görev sayfasından [doğrudan yükleyebilirsiniz](../../../../../user-guide/media/). Önce yüklemek için artık sayfadan ayrılmanız gerekmez.
- **Kayıttan ayrılmadan bir notu düzenleyin.** Düzenleme modunda, Notlar sekmesindeki her notun üzerindeki kalem, metnini düzenlemek üzere açar. Not başka kayıtlara da eklenmişse iletişim kutusu değişikliklerin orada da görüneceğini bildirir.
- **Blog gönderilerini yazmak için kullanılan formun aynısıyla düzenleyin.** Daha önce bir gönderiyi düzenlemek, gönderinin temel kaynağı ve notuyla çalışmayı gerektiriyordu. Artık metnini, görsellerini ve ayrıntılarını [gönderinin kendisi üzerinde](../../../../../user-guide/blog/) düzenleyebilirsiniz. Gönderilerin artık kendilerine ait bir tarihi de vardır; böylece eski bir hikâyeyi düzeltmek onu blogun en üstüne taşımaz.
- **Haritayı bir kişinin atalarına göre filtreleyin.** [Harita](../../../../../user-guide/map/#following-a-person-across-the-map), tüm ağaçtaki olayları göstermek yerine bir kişiyi ve atalarını gösterebilir. Araştırdığınız yerlere ve döneme odaklanmak için bunu tarih ve olay türü filtreleriyle birleştirebilirsiniz.
- **Notlarda iç içe listeler kullanın.** Enter bir listeyi sürdürür; Tab ve Shift+Tab, öğelerini girintiler ve girintilerini kaldırır.
- **Geniş ekranlara daha fazla pano içeriği sığar**; kartlar en fazla üç sütunda ve daha dengeli bir düzende gösterilir.
- **Sağdan sola ilk düzen desteği**, noktalama işaretlerinin yerleşimi de dâhil olmak üzere İbranice ve Arapça için arayüzü iyileştirir.
- [Harici arama](../../../../../user-guide/external-search/) artık Human Lineage ve Genealogie Online'ı da içerir, yer türleri yerler listesinde çevrilir ve uzun metinler artık liste satırlarını gereksiz yere uzatmaz.

## Geliştiriciler için eklenti sistemi önizlemesi

Bu sürüm, Gramps Web için deneysel bir eklenti sistemi önizlemesi içerir.
Eklentiler, Gramps Web'in kendisini değiştirmeden sayfalar ve pano kartları ekleyebilir.
Eklenti desteği varsayılan olarak devre dışıdır ve eklenti API'si hâlâ şekillenmektedir.

Bir eklenti oluşturmak istiyorsanız [SDK belgeleriyle](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) ve [başlangıç şablonuyla](https://github.com/DavidMStraub/gramps-web-plugin-template) başlayın.
Tek bir formda bütün bir aileyi giren [veri girişi eklentisi](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) eksiksiz bir örnek sunar.
Geliştiricileri kendi eklentilerini oluşturmaya ve API hâlâ geliştirilirken geri bildirimlerini paylaşmaya davet ediyoruz.

## Yöneticiler için notlar

**Standart Docker kurulumu ile ek yükseltme adımı gerekmez.**

Gramps Web 26.12.0 sürüm imajları, daha hızlı ilişki hesaplamalarının, hoş geldiniz e-postalarının ve hesap-kişi bağlantılarının gerektirdiği Gramps Web API 3.27'yi içerir.
Uygulamayı ve API'yi ayrı çalıştırıyorsanız ikisini de yükseltin.
Ön yüz artık en az Gramps Web API 3.24 gerektirir.
Docker'ın otomatik geçişini kullanmayan kurulumların da `python3 -m gramps_webapi --config <config> user migrate` komutunu çalıştırması gerekir.

Hoş geldiniz e-postaları için [giden e-postanın yapılandırılması](../../../../../install_setup/configuration/) gerekir.
Parola bağlantısı varsayılan olarak yedi gün geçerlidir; `WELCOME_LINK_EXPIRY_DAYS` bu süreyi değiştirir.

Gramps Web hakkındaki soruları yanıtlamak için yapay zekâ asistanı www.grampsweb.org adresindeki belgeleri okur.
Sunucunuz bu belgeleri alamıyorsa veya almaması gerekiyorsa `LLM_DOCS_URL` değerini boş bir dize olarak ayarlayın.
Bir soru yapılandırılmış [istek veya belirteç sınırına](../../../../../install_setup/chat/#limits-per-question) ulaşırsa asistan artık yalnızca durmak yerine, bulduğu bilgilerden yanıt vermek için son bir girişimde bulunur.

## Teşekkürler

Aralarında **ilk kez katkıda bulunan beş kişinin** de bulunduğu, bu sürüme kod katkısında bulunan herkese çok teşekkür ederiz:
[@arjanz](https://github.com/arjanz) (ilk katkı),
[@Dheirav](https://github.com/Dheirav) (ilk katkı),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (ilk katkı),
[@nataliapc](https://github.com/nataliapc) (ilk katkı),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) ve
[@x4sq](https://github.com/x4sq) (ilk katkı);
ayrıca Gramps Web'i çok sayıda dilde erişilebilir tutan [Weblate](https://hosted.weblate.org/projects/gramps-project/) üzerindeki tüm çevirmenlere teşekkür ederiz.

## Tüm değişiklikler

Her çekme isteğine bağlantılar içeren değişikliklerin eksiksiz listesi GitHub'daki sürüm notlarında yer alır:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)
