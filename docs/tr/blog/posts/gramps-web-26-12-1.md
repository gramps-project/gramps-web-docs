---
title: 'Gramps Web 26.12.1: yeni soy ağacı grafikleri, görev panosu ve ısı haritası'
date: 2026-12-20
author: David Straub
description: Gramps Web 26.12.1, yaşam süreleri grafiği, 2 yönlü yelpaze grafiği, iki kişinin nasıl akraba olduğunu gösteren bir grafik, araştırma görevleri için bir pano ve yerleriniz için bir ısı haritası ekliyor.
---

Tam da tatil zamanında, Gramps Web 26.12.1 soy ağacınıza bakmanız için birkaç yeni yol ekliyor: atalarınızın yaşam sürelerini tek bir zaman ekseninde, eş ve çocukları da içeren bir yelpaze grafiğini ve herhangi iki kişinin nasıl akraba olduğunu gösteren bir grafiği görebilirsiniz.
Araştırma görevleri artık pano olarak gösterilebilir, haritaya ısı haritası eklendi ve kullanıcıları yönetme sayfası yeniden tasarlandı.

## Soy ağacı grafikleri

### Yaşam süreleri

![George V'nin, büyükanne ve büyükbabaları, ebeveynleri ve çocukları için ortak bir zaman ekseninde çubuklar içeren yaşam süreleri grafiği](/blog/gramps-web-26-12-1/lifespans.png)

Yeni [Yaşam süreleri](../../../../../user-guide/tree/#lifespans) grafiği, bir kişiyi, atalarını ve çocuklarını nesillere göre gruplandırılmış şekilde ortak bir zaman ekseninde çubuklar olarak gösterir.
Kimin aynı zamanda hayatta olduğunu bir bakışta görebilirsiniz; örneğin birinin büyük büyük ebeveynlerini tanıyıp tanıyamayacağını anlayabilirsiniz.
Evlilikler ve çocukların doğumları, ebeveynin yaşıyla birlikte çubuklar üzerinde işaretlenir.
Bir tarih yalnızca yaklaşık olduğunda veya eksik olduğunda çubuk soluklaşır.
Bu grafik [@sharst](https://github.com/sharst) tarafından katkıda bulunulmuştur.

### 2 yönlü yelpaze grafiği

![George V'nin, üç nesil atasının üzerinde yelpaze şeklinde açıldığı ve eşi Mary of Teck ile çocuklarının altında gösterildiği 2 yönlü yelpaze grafiği](/blog/gramps-web-26-12-1/two-way-fan-chart.png)

Yelpaze grafiği artık bir kişinin eşini ve çocuklarını ataların altında gösterebilir.
Buna geçmek için [grafik tercihleri](../../../../../user-guide/tree/#fan-chart) bölümünde yelpaze grafiği türünü **2-Way Fan Chart** olarak ayarlayın.
Her iki yelpaze grafiği türündeki adlar da artık daha eşit aralıklarla yerleştiriliyor ve daha kolay okunuyor.
Her iki iyileştirme de [@michaelarnauts](https://github.com/michaelarnauts) tarafından katkıda bulunulmuştur.

### İki kişi nasıl akraba?

![George V ile Nicholas II'yi anneleri, Danimarkalı kız kardeşler Alexandra ve Dagmar ile büyükanneleri ve büyükbabaları Christian IX ve Louise of Hesse-Kassel üzerinden birbirine bağlayan akrabalık grafiği](/blog/gramps-web-26-12-1/relationship.png)

[akrabalık grafiğinde](../../../../../user-guide/tree/#relationship-graph) artık iki kişinin nasıl bağlantılı olduğunu görmek için ikinci bir kişi seçebilirsiniz.
Grafik daha sonra onları kan bağı veya evlilik yoluyla ya da yalnızca kan bağı olan akrabalar üzerinden birbirine bağlayan kişileri gösterir.
Bir kişinin sayfasında, bu kişinin ana kişiyle olan akrabalığı artık bu grafiğe bağlantı verir; böylece “bir kez uzaklaştırılmış ikinci derece kuzen” gibi bir etiketin arkasındaki ilişkiyi görebilirsiniz.

Akrabalık grafiği büyük ailelerde de artık daha kolay takip edilebilir: paralel çizgiler birbirinden daha fazla uzaklaştırılır ve farklı ailelere ait çizgiler kesiştikleri yerde küçük bir boşluğa sahip olur.

## Görev panosu

![Açık, Devam Ediyor, Engellendi ve Tamamlandı sütunlarını ve etiketleri, önceliği ve yaşını gösteren “Mary of Teck'in vaftiz kaydını bulun” gibi araştırma görevlerini içeren görev panosu](/blog/gramps-web-26-12-1/task-board.png)

[Araştırma görevleri](../../../../../user-guide/tasks/#board-view) artık her durum için bir sütun içeren pano olarak gösterilebilir.
Bir görev üzerinde çalışmaya başladığınızda, takıldığınızda veya görevi tamamladığınızda görevi başka bir sütuna sürükleyin.
Liste hâlâ mevcut ve artık görevleri duruma veya önceliğe göre grupluyor.
Pano ve gruplandırılmış liste [@Spenhouet](https://github.com/Spenhouet) tarafından katkıda bulunulmuştur.

Tamamlanan görevler artık son değişikliklerinden 14 gün sonra listede ve panoda gizlenir.
Silinmezler: istediğiniz zaman yeniden gösterebilir veya [gün sayısını değiştirebilir ya da bu özelliği kapatabilirsiniz](../../../../../user-guide/tasks/#hidden-done-tasks).

## Isı haritası

![İngiltere ve İrlanda'daki yerlerin, çoğu olayın Londra ve Windsor çevresinde gerçekleştiğini gösteren ısı haritası ve boyut ile yoğunluk ayarlarını içeren katman değiştirici](/blog/gramps-web-26-12-1/heat-map.png)

Büyük bir soy ağacında, haritadaki yüzlerce işaretçi ailenizin yaşamının çoğunlukla nerede geçtiğini anlamayı zorlaştırır.
[Isı haritası](../../../../../user-guide/map/#heat-map), bunu her yerdeki olayların sayısına göre gösterir.
Filtreler ve zaman kaydırıcısıyla birlikte çalışır; böylece bir ailenin yüzyıllar boyunca nasıl taşındığını takip edebilir veya yalnızca bir kişinin atalarına bakabilirsiniz.
Isı haritası da [@Spenhouet](https://github.com/Spenhouet) tarafından katkıda bulunulmuştur.

## Kullanıcıları yönetme

![Kullanıcıları yönetme sayfası; kullanıcı listesinin üstünde bekleyen bir hesap ve resimleri veya baş harfleri, e-posta adresleri, rolleri ve bağlantılı kişileriyle gösterilen kullanıcılar](/blog/gramps-web-26-12-1/manage-users.png)

[Kullanıcıları yönetme](../../../../../administration/users/) sayfası yeniden tasarlandı.
Onay bekleyen yeni hesaplar artık en üstte ayrı olarak listeleniyor; böylece artık tüm kullanıcılar arasında onları aramanız gerekmiyor.
Liste, her hesabın soy ağacında bağlantılı olduğu kişiyi gösterir, sıralanabilir ve telefonda kullanılabilir.

## Diğer iyileştirmeler

- **Daha anlaşılır rapor seçenekleri.** Her seçenek artık kendi adını gösteriyor. Daha önce istatistik grafiği gibi raporlar, birkaç seçeneğin yanında aynı yardım metnini gösteriyordu.
- **Nesne adları listelerde okunabilir kalıyor**; örneğin bir nesnenin çok sayıda etiketi olduğunda panoda.
- **Akrabalıklar düzeltildi.** Büyük büyük ebeveynlerden başlayarak doğrudan atalar artık üvey akraba olarak da etiketlenmiyor.
- **Zaman çizelgesindeki belirsiz tarihler**, zaman çizelgesini bir dönemle sınırladığınızda artık doğru şekilde işleniyor.
- **Yaklaşık 330.000'den fazla nesne içeren çok büyük soy ağaçları**, arama dizininden kaynaklanan bir hata olmadan yeniden içe aktarılabilir.

## Yöneticiler için notlar

**Gramps Web API 3.27.2 iki güvenlik sorunu için düzeltmeler içerdiğinden tüm sunucuları yükseltmenizi öneririz:**

- Editörler, görüntü dosyalarını [medya klasörünün dışından](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-4vx2-pvp9-2784) okumak için raporları kullanabiliyordu. S3'te veya başka bir nesne depolamada bulunan medya dosyaları açığa çıkmadı. [Raporlardaki](../../../../../user-guide/reports/#running-a-report) görüntüler hiçbir zaman resmî olarak desteklenmedi ve görüntü seçenekleri kaldırıldı.
- Yüklenen HTML dosyaları, onları açan bir kullanıcının tarayıcısında [komut dosyaları çalıştırabiliyordu](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-7v6r-9v3h-2jcc). HTML dosyaları ve SVG görüntüleri artık açılmak yerine indirilir.

Standart Docker kurulumu ile ek yükseltme adımı gerekmez. Uygulamayı ve API'yi ayrı çalıştırıyorsanız ikisini de yükseltin.

## Teşekkürler

Bu sürüme kod katkısında bulunan herkese çok teşekkür ederiz:
[@jat255](https://github.com/jat255) (ilk katkı),
[@michaelarnauts](https://github.com/michaelarnauts) (ilk katkı),
[@sharst](https://github.com/sharst) ve
[@Spenhouet](https://github.com/Spenhouet) (ilk katkı),
ayrıca Gramps Web'in bu kadar çok dilde kullanılabilir kalmasını sağlayan [Weblate](https://hosted.weblate.org/projects/gramps-project/) üzerindeki tüm çevirmenlere teşekkürler.

## Tüm değişiklikler

Her çekme isteğine bağlantılar içeren eksiksiz değişiklik listesi [GitHub'daki sürüm notlarında](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.1) yer alıyor.
