---
title: 'Gramps Web 26.12.0: daha kolay davetler, daha anlaşılır düzenleme geçmişi'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0, akrabaları davet etmeyi kolaylaştırır, diğer katkıda bulunanların düzenlemelerini incelemeyi kolaylaştırır ve soy ağacınızdaki alıntıların ve notların daha fazlasını gösterir.
---

Gramps Web 26.12.0, akrabalarınızı davet etmeyi ve bir soy ağacı üzerinde birlikte çalışmayı kolaylaştırır.
Yeni kullanıcılara parolalarını belirlemeleri için bir bağlantı gönderebilir, herkesin düzenlemeleri arasında arama yapmadan tek bir katkıda bulunanın düzenlemelerini inceleyebilir ve daha önce Gramps Web'de gizli olan alıntıları ve notları okuyabilirsiniz.
Bu yazı, Gramps Web 26.12.0 ve Gramps Web API 3.27 sürümlerindeki değişiklikleri ele almaktadır.

## Akrabaları davet etme

Bir akrabanız soy ağacınıza bakmaya hazır olduğunda, kayıt olması ve ardından onay beklemesi onu vazgeçirebilir.
E-posta davetleri için gereken, bir kişinin yalnızca oturum açabilmesi amacıyla tekrar tekrar gidip gelmeyi gerektiren süreç bunu açıkça gösteriyordu.

Artık aynı iletişim kutusundan hesaplarını oluşturabilir, rollerini seçebilir ve bir [hoş geldiniz e-postası](../../../../../administration/users/#invite-users) gönderebilirsiniz.
Bağlantıyı takip eder, bir parola seçer ve erişimleri zaten onaylanmış olarak kendilerine uygun zamanda oturum açabilirler.
Geçici bir parola göndermeniz veya “Parolamı unuttum” seçeneğinin nasıl kullanılacağını açıklamanız gerekmez.

Soy ağacı sahipleri ayrıca [hesabı akrabanın kişi kaydına bağlayabilir](../../../../../administration/users/#edit-a-user).
Akrabanız cihazında bir ana kişi seçmediyse, Gramps Web bu kişiyi kullanır; böylece ilişki etiketleri ve grafikler en baştan ona göre gösterilir.
Yapay zekâ asistanı da bu bağlantıyı kullanabilir: Akrabanız, önce kim olduğunu açıklamadan “Büyük büyükannem ve büyük büyükbabam kimdi?” diye sorabilir.
Bağlantılı kişinin bir fotoğrafı varsa bu fotoğraf üst çubuktaki hesap düğmesinde de görünür.

Parola ve tek oturum açma erişimi için ayrı hesaplara sahip olan akrabalarınız için site yöneticisi artık [hesapları birleştirebilir](../../../../../administration/users/#merge-two-users); böylece her iki oturum açma yöntemi ve düzenleme geçmişi korunur.

## Başka bir katkıda bulunanın düzenlemelerini inceleme

![Anna Miller'ın bir doğum olayında yaptığı düzenlemenin revizyon sayfası: bir alıntı eklendi, tarih 1852-01-23'ten 1853-01-23'e değiştirildi, açıklama yeniden yazıldı ve yer Eureka'dan Great Falls'a değiştirildi](/blog/gramps-web-26-12-0/revision.png)

Bu özellik isteği, daha az deneyimli bir aile üyesinin soy ağacını düzenlemesine yardımcı olan bir kişiden geldi.
Bir hata meydana geldiğinde, neyin değiştiğini anlamak için revizyonları tek tek açmak, her birinden sonra listeye dönmek ve ham JSON'u çözümlemek gerekiyordu.

Mevcut [revizyon geçmişi](../../../../../user-guide/revisions/) bu konuda çeşitli iyileştirmeler içeriyor:

- **Kullanıcıya göre filtreleyin** ve yalnızca o kişinin düzenlemelerini görün.
- **Bir tarihten başlayın** ve tüm son değişiklikleri sayfalar arasında geçmeden daha eski değişikliklere ulaşın.
- **Önceki ve Sonraki düğmeleri**, listeye dönmeden revizyonlar arasında ilerlemenizi sağlar.
- **Okunabilir alan görünümü**, değişiklikleri etiketlerle, biçimlendirilmiş tarihlerle ve başvurulan kayıtlara bağlantılarla gösterir. Ham JSON hâlâ kullanılabilir.

Bunlar, bir düzenleme oturumunun izini sürmeyi ve hangi değişikliklerin düzeltilmesi veya geri alınması gerektiğine karar vermeyi kolaylaştırır.

## Adlar, adresler ve diğer ayrıntılardaki alıntılar ve notlar

Gramps, bir alıntıyı veya notu tek bir adada, adrese ya da özniteliğe ve ayrıca bir bütün olarak kişiye eklemenize olanak tanır.
Bu bilgilerin büyük bölümü, soy ağacınızda zaten mevcut olsa bile daha önce Gramps Web'de görünmüyordu.

Artık adlar, öznitelikler, adresler, çocuk bağlantıları ve medya bağlantıları üzerinde bunları [görüntüleyebilir ve düzenleyebilirsiniz](../../../../../user-guide/data-model/#events).
Örneğin, bir adın alternatif yazımının arkasındaki alıntıyı veya bir fotoğrafın belirli bir kişiye bağlantısına eklenmiş notu okuyabilirsiniz.
Satırdaki veya galeri kutucuğundaki sayı ayrıntıları açar; düzenleme modunda bunları ekleyebilir veya değiştirebilirsiniz.

## İlişkiler

Kişi sayfaları artık kan bağı ilişkilerinin yanı sıra **baldız** veya **kayınpeder** gibi evlilik yoluyla oluşan ilişkileri de gösterir.
Bir kişi hem evlilik yoluyla akraba hem de uzak bir kan akrabasıysa, her iki ilişki de gösterilir ve daha yakın olan önce yer alır.

Kan bağı ilişkisi hesaplamaları da çok daha hızlıdır ve daha geriye doğru arama yapar; böylece daha önce gözden kaçan uzak ilişkileri bulabilir.
Bu, özellikle ataların birden çok soy hattı boyunca göründüğü soy ağaçlarına yardımcı olur: Bu tür soy ağaçlarında hesaplamalar, yakın akrabalar için bile çok yavaş olabiliyordu.
Bir [DNA eşleşmesi](../../../../../user-guide/dna-matches/) için bağlantı grafiğinde de benzer bir iyileştirme yapıldı; grafik kardeşler veya birinci dereceden kuzenler için bile zaman aşımına uğrayabiliyordu.

## Yapay zekâ asistanından yardım

Gramps Web'de bir şeyi nasıl yapacağınızı bilmiyorsanız artık doğrudan [yapay zekâ asistanına](../../../../../user-guide/chat/#questions-about-gramps-web) sorabilirsiniz.
“İki kişiyi nasıl birleştiririm?” veya “Bir kişiyi nasıl gizli yapabilirim?” gibi sorular için asistan belgelerde arama yapar ve kullandığı talimatlara bağlantı verir.
Ayrıca bir özelliğin sunucu yöneticisi tarafından etkinleştirilmesinin gerekip gerekmediği de dâhil olmak üzere, yüklü sürümünüzü ve kullanıcı rolünüzü dikkate alır.

## Düzenleme ve keşfetme

- **Kayıt oluştururken medya yükleyin.** İhtiyacınız olan belge veya fotoğraf henüz soy ağacında yoksa yeni kişi, aile, olay, yer, kaynak, alıntı veya görev sayfasından [doğrudan yükleyebilirsiniz](../../../../../user-guide/media/). Önce yüklemek için artık sayfadan ayrılmanız gerekmez.
- **Kayıttan ayrılmadan bir notu düzenleyin.** Düzenleme modunda, Notlar sekmesindeki her notun üzerinde bulunan kalem, metnini düzenlemek üzere açar. Not başka kayıtlara da eklenmişse iletişim kutusu, değişikliklerin orada da görüneceğini bildirir.
- **Blog gönderilerini yazmak için kullanılan formun aynısıyla düzenleyin.** Daha önce bir gönderiyi düzenlemek, gönderinin temel kaynağı ve notuyla çalışmak anlamına geliyordu. Artık metnini, görsellerini ve ayrıntılarını [doğrudan gönderinin üzerinde](../../../../../user-guide/blog/) düzenleyebilirsiniz. Gönderilerin artık kendilerine ait bir tarihi de var; böylece eski bir öyküyü düzeltmek onu blogun en üstüne taşımaz.
- **Haritayı bir kişinin atalarına göre filtreleyin.** Tüm soy ağacındaki olayları göstermek yerine [harita](../../../../../user-guide/map/#following-a-person-across-the-map) bir kişiyi ve onun atalarını gösterebilir. Araştırdığınız yerlere ve döneme odaklanmak için bunu tarih ve olay türü filtreleriyle birleştirin.
- **Notlarda iç içe listeler kullanın.** Enter listeyi sürdürür; Tab ve Shift+Tab öğeleri girintiler ve girintilerini kaldırır.
- **Geniş ekranlarda gösterge tablosuna daha fazla içerik sığar**; en fazla üç sütun ve kartların daha dengeli bir yerleşimi kullanılır.
- **Sağdan sola ilk düzen desteği**, noktalama işaretlerinin yerleşimi de dâhil olmak üzere İbranice ve Arapça için arayüzü iyileştirir.
- [Harici arama](../../../../../user-guide/external-search/) artık Human Lineage ve Genealogie Online'ı da içerir, yerler listesindeki yer türleri çevrilmiştir ve uzun metinler artık liste satırlarını gereksiz yere uzatmaz.

## Geliştiriciler için eklenti sistemi önizlemesi

Bu sürüm, Gramps Web için deneysel bir eklenti sistemi önizlemesini içerir.
Eklentiler, Gramps Web'in kendisini değiştirmeden sayfalar ve gösterge tablosu kartları ekleyebilir.
Eklenti desteği varsayılan olarak devre dışıdır ve eklenti API'si hâlâ şekillenmektedir.

Bir eklenti geliştirmek istiyorsanız [SDK belgeleri](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) ve [başlangıç şablonuyla](https://github.com/DavidMStraub/gramps-web-plugin-template) başlayın.
Bütün bir aileyi tek bir formda giren [veri girişi eklentisi](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) eksiksiz bir örnek sunar.
Geliştiricileri kendi eklentilerini oluşturmaya ve API hâlâ gelişirken geri bildirimlerini paylaşmaya davet ediyoruz.

## Yöneticiler için notlar

**Standart Docker kurulumu ile ek yükseltme adımı gerekmez.**

Gramps Web 26.12.0 sürüm imajları, daha hızlı ilişki hesaplamasının, hoş geldiniz e-postalarının ve hesap-kişi bağlantılarının gerektirdiği Gramps Web API 3.27'yi içerir.
Uygulamayı ve API'yi ayrı çalıştırıyorsanız her ikisini de yükseltin.
Ön yüz artık en az Gramps Web API 3.24 gerektirir.
Docker'ın otomatik geçişini kullanmayan kurulumların ayrıca `python3 -m gramps_webapi --config <config> user migrate` komutunu çalıştırması gerekir.

Hoş geldiniz e-postaları için [giden e-postanın yapılandırılması](../../../../../install_setup/configuration/) gerekir.
Parola bağlantısı varsayılan olarak yedi gün geçerlidir; `WELCOME_LINK_EXPIRY_DAYS` bu süreyi değiştirir.

Gramps Web hakkındaki soruları yanıtlamak için yapay zekâ asistanı www.grampsweb.org adresindeki belgeleri okur.
Sunucunuz bu adresi alıp almıyorsa veya almaması gerekiyorsa `LLM_DOCS_URL` değerini boş bir dize olarak ayarlayın.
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
[@x4sq](https://github.com/x4sq) (ilk katkı),
ayrıca Gramps Web'i çok sayıda dilde erişilebilir tutan [Weblate](https://hosted.weblate.org/projects/gramps-project/) üzerindeki tüm çevirmenlere teşekkür ederiz.

## Tüm değişiklikler

Her çekme isteğine bağlantılar içeren değişikliklerin eksiksiz listesi GitHub'daki sürüm notlarında yer alır:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)
