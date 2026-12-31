---
title: 'Gramps Web 26.12.2: herkes için eklentiler ve 2026’ya bir bakış'
date: 2026-12-31
author: David Straub
description: Gramps Web 26.12.2, eklentileri varsayılan olarak etkinleştiriyor ve tarih biçimleri arasında seçim yapma olanağı ekliyor. Ayrıca 2026’ya ve Gramps 6.1’e göz atıyoruz.
---

Yılın son sürümü (söz veriyorum!) **eklentileri** herkes için etkinleştiriyor ve **tarihlerin nasıl görüntüleneceğini** seçmenize olanak tanıyor.
Ayrıca 2026’ya bakmak için de iyi bir zaman.

## 2026’ya bakış

Gramps Web topluluğu 2026’da çok büyüdü.
**58 kişi kod katkısında bulundu**; bu, önceki yılın üç katı. **Yaklaşık 70 kişi de çeviriler üzerinde çalıştı**; 35’ten fazla dil ve bölgesel varyantta katkı sağlandı.
2025’te 200’ün biraz altında olan bir sayıya kıyasla, uygulamaya ve sunucusuna **900’den fazla pull request** birleştirildi.

Bu büyümenin iki temel nedeni var.
Bunlardan biri, giderek daha fazla kişinin Gramps Web kullanması ve bu kişilerden bazılarının onu geliştirmeye başlamasıdır.
Diğeri ise **yapay zekâdır**.
Kodlama asistanları, çoğumuzun Gramps Web üzerinde çalışma biçimini değiştirdi ve daha önce kodla hiç çalışmamış kişiler için bile başlamayı çok daha kolay hâle getirdi.

Bu yıl birlikte geliştirdiklerimizi uygulamanın her yerinde görebilirsiniz.
Artık ağacınızdaki [değişiklikleri geri alabilirsiniz](../../../../../user-guide/revisions/#undoing-a-revision); [soy ağacı grafikleri](../../../../../user-guide/tree/) ve [harita](../../../../../user-guide/map/) birçok açıdan geliştirildi; [Gramps Web Sync](../../../../../administration/sync/) yeni bir arayüze kavuştu ve boşta olan bir sunucu artık eskisinin yaklaşık üçte biri kadar bellek kullanıyor.
Uygulamadaki [yapay zekâ asistanı](../../../../../user-guide/chat/) da çok şey öğrendi: artık ağacınızda değişiklikler önerebilir, taramaları ve ekran görüntülerini okuyabilir ve Gramps Web’i nasıl kullanacağınızı açıklayabilir.

Bugün, yılbaşı arifesinde Gramps Web, **GitHub’da 2.000 yıldıza** ulaştı.
Bu, kod yazan, çeviri yapan, hataları bildiren, forumda soruları yanıtlayan veya Gramps Web’i başkalarına anlatan hepimiz için bir dönüm noktasıdır.
Birlikte başardıklarımızla gurur duyabiliriz!

## Eklentiler

Eklentiler, Gramps Web’in kendisini değiştirmeden **Gramps Web’e özellikler ekler**.
26.12.0 sürümünde geliştiriciler için bir önizleme olarak sunulmuşlardı.
Bu sürümden itibaren **ağaç sahipleri bunları yükleyebilir**; sunucu yöneticisinin önce etkinleştirmesi gerekmez.
Hiç eklenti yüklemezseniz hiçbir şey değişmez.

### Neden eklentiler?

Büyüyen bir toplulukla birlikte tek bir uygulamanın barındırabileceğinden daha fazla fikir ortaya çıkar.
Bunların çoğu bazı kullanıcılar için harikadır; ancak Gramps Web’in kendi içindeki her özelliğin herkes tarafından bakımı yapılmalı, çevrilmeli ve anlaşılmalıdır.

Eklentiler bu fikirlere yer açar.
Geliştiricileri bir eklentinin ne yapacağına ve yeni bir sürümün ne zaman yayınlanacağına karar verir ve eklentinin bakımını kendileri üstlenir.
Siz de seçim yapabilirsiniz: farklı bir grafik türü veya veri girmek için farklı bir yöntem sunan bir eklenti, yalnızca bunu isteyenlerin kullanımına sunulur.

### Eklentileri kullanma

Eklentiler yeni **sayfalar**, **pano kartları**, **soy ağacı grafikleri** veya kişi, yer ve diğer nesnelerin sayfalarına **bölümler** ekleyebilir.
[Eklenti listesi](../../../../../plugins/), hâlihazırda nelerin kullanılabilir olduğunu gösterir ve önümüzdeki aylarda listenin büyümesini bekliyoruz.

Ağaç sahipleri eklentileri **Ayarlar > Eklentiler** bölümünden yükleyebilir; ardından her kullanıcı bunların yüklenip yüklenmeyeceğine karar verir.
Bir eklenti sizin okuyabildiğiniz ve değiştirebildiğiniz her şeyi okuyabilir ve değiştirebilir; bu nedenle lütfen [bir eklenti yüklemeden önce bunu okuyun](../../../../../administration/plugins/#before-you-install-a-plugin).

### Geliştiriciler için

Grafikler ve nesne sayfalarındaki bölümler bu sürümde yenidir.
Eklentiler artık ayarları depolayabilir, ağaçtan görüntüler gösterebilir ve kullanıcıların uygulamanın geri kalanıyla aynı iletişim kutusunda bir kişi veya başka bir nesne seçmesine olanak tanıyabilir.
Kendi eklentinizi yazmak için [geliştirici kılavuzuyla](../../../../../development/plugins/) başlayın.
Eklenti arayüzü hâlâ değişebilir; bu nedenle eklentinizi Gramps Web’in yeni bir sürümüne uyarlamanız gerekebilir.

### Sırada ne var?

Geliştiricilerinin ihtiyaçlarına göre eklentilerin yapabileceklerini genişleteceğiz.
Ayrıca bir eklentinin Gramps Web’in kendisinin bir parçası hâline gelip gelmemesi gerektiğini düzenli olarak gözden geçireceğiz.
En önemlisi, fikirlerinizi duymayı sabırsızlıkla bekliyoruz!
Bir fikriniz varsa veya bir eklenti üzerinde çalışıyorsanız, bunu [forumda](https://gramps.discourse.group/c/gramps-web/28) paylaşın.

## Yeni özellikler ve iyileştirmeler

### Daha fazla etkinliğin bulunduğu yerler için daha büyük işaretçiler

![Küçük ve büyük işaretçilerin bulunduğu, en büyüğü Chicago’nun güneybatısında yer alan doğu ve merkezi Amerika Birleşik Devletleri haritası](/blog/gramps-web-26-12-2/map-markers.png)

Haritada bir [işaretçinin](../../../../../user-guide/map/#place-markers) boyutu artık orada gerçekleşen etkinliklerin sayısını gösteriyor; böylece aileniz için en önemli yerler öne çıkıyor.
Isı haritasında olduğu gibi yalnızca filtrelerle ve zaman kaydırıcısıyla eşleşen etkinlikler sayılır.
Bu katkı [@ehochwald](https://github.com/ehochwald) tarafından yapıldı.

### Diğer değişiklikler

- **Tarih biçimi.** Artık [tarihlerin nasıl görüntüleneceğini](../../../../../user-guide/settings/#date-format), örneğin ay adıyla veya ülkenizde yaygın olan sırayla gösterilecek şekilde seçebilirsiniz. [@Nazivon](https://github.com/Nazivon) tarafından katkı sağlandı.
- **Oturum açmadığınızda bir sayfanın bağlantıları çalışır.** Bir yakınınız size bir kişinin veya fotoğrafın bağlantısını gönderirse, artık oturum açtıktan sonra ana sayfaya değil, ilgili sayfaya yönlendirilirsiniz. [@kjiwa](https://github.com/kjiwa) tarafından katkı sağlandı.
- **İlişkilendirmeler için kaynaklar ve notlar.** Kişiler arasındaki ilişkilendirmelerin artık kendi kaynakları ve notları olabilir; bir kaynak ile depo arasındaki bağlantının da kendi notları olabilir. **Kaynaklar** ve **Notlar** sekmeleri artık adlara, özniteliklere ve bir kaydın diğer bölümlerine eklenmiş olanları da listeliyor. Böyle bir bölümü kaldırırsanız, onunla birlikte nelerin silineceği gösterilir. [@petermgrund](https://github.com/petermgrund) tarafından katkı sağlandı.
- **Yakınları davet etme.** Birisi için [hesap oluşturduğunuzda](../../../../../administration/users/#invite-users), bu kişinin ağaçta kim olduğunu doğrudan seçebilirsiniz. Bu kişi, ilk oturum açma işleminden itibaren o kullanıcının ana kişisi olur.
- **Listelerde tam yer adları.** Kişi, aile ve etkinlik listeleri tam yer adını gösterir; böylece aynı ada sahip yerleri birbirinden ayırt edebilirsiniz. [@Goldloli](https://github.com/Goldloli) tarafından katkı sağlandı.
- **Daha hızlı arama sonuçları**; özellikle çok sayıda etkinliği ve yakını olan kişiler için.
- Bir kişinin sayfasında **bir ebeveyni veya çocuğu kaldırmak** artık aileyi de günceller. Önceden aile, bağlantının kendi tarafını koruyordu. [@akysil](https://github.com/akysil) tarafından katkı sağlandı.

## Geleceğe bakış: Gramps 6.1

[Gramps 6.1’in](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1) ilk sürüm adayı çıktı ve Gramps Web’in sonraki sürümlerinden biri buna dayanacak.
Bu sürüme yükseltme **veritabanı geçişi gerektirecek**. Ayrıntıları önceden paylaşacağız.

## Yöneticiler için notlar

**Yükseltme yapmanızı öneriyoruz**; sunucu bileşeni olan Gramps Web API, 3.27.3 sürümünden bu yana bir güvenlik düzeltmesi içeriyor.
Standart Docker kurulumu kullanıldığında ek yükseltme adımı gerekmez.
Uygulamayı ve API’yi ayrı çalıştırıyorsanız ikisini de yükseltin.

**Eklentiler artık varsayılan olarak etkin**, ancak bir ağaç sahibi yükleyene kadar hiçbir eklenti yüklü değildir.
Bunları tüm sunucu için devre dışı bırakmak üzere [`pluginsEnabled`](../../../../../install_setup/frontend-config/#plugins) değerini `false` olarak ayarlayın.
Web sunucunuz Content Security Policy gönderiyorsa, burada açıklandığı gibi eklentilere izin vermelidir.

## Teşekkürler

Bu sürüme kod katkısında bulunan herkese çok teşekkürler:
[@akysil](https://github.com/akysil) (ilk katkı),
[@andrew-blake](https://github.com/andrew-blake) (ilk katkı),
[@ehochwald](https://github.com/ehochwald) (ilk katkı),
[@Goldloli](https://github.com/Goldloli) (ilk katkı),
[@graydeon](https://github.com/graydeon),
[@Kelpy2004](https://github.com/Kelpy2004) (ilk katkı),
[@kjiwa](https://github.com/kjiwa),
[@MichaelErmer](https://github.com/MichaelErmer) (ilk katkı),
[@Nazivon](https://github.com/Nazivon) ve
[@petermgrund](https://github.com/petermgrund),
ayrıca [Weblate](https://hosted.weblate.org/projects/gramps-project/) üzerindeki tüm çevirmenlere.

Mutlu yıllar!

## Tüm değişiklikler

Her pull request’e bağlantılar içeren değişikliklerin tam listesi [GitHub’daki sürüm notlarında](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2) yer alıyor.
