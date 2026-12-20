---
title: Aile Ağacı
description: 'Gramps Web''in etkileşimli aile ağacı grafiklerini görüntüleme ve bunlar arasında gezinme: ata ağacı, soy ağacı, kum saati grafiği, akrabalık grafiği, yelpaze grafiği ve yaşam süreleri.'
---

Aile Ağacı sayfasına kenar çubuğundan erişilebilir ve seçilen kişi merkez alınarak etkileşimli grafikler görüntülenir. Sayfanın üst kısmındaki sekmeler aracılığıyla altı grafik türü kullanılabilir.

## Başlangıç kişisini seçme

Tüm grafikler, ağaçta o anda seçili olan kişiden başlar (araç çubuğunda gösterilir). O anda merkezde bulunan kişi, gölgeyle vurgulanır. Ana kişinize geri dönmek için **Ana Kişi** düğmesini, daha önce görüntülediğiniz kişiye dönmek için **Geri** düğmesini kullanın. Herhangi bir grafikte bir kişinin kartına tıklamak, grafiği o kişiyi merkez alacak şekilde yeniden düzenler.

Henüz bir ana kişi belirlenmediyse sayfada doğrudan arama yapıp bir kişi seçmenizi sağlayan **Ana Kişiyi Ayarla** düğmesi sunulur. Ağaçta henüz hiç kişi yoksa, Editör rolüne veya daha üst bir role sahip kullanıcılar bunun yerine **Yeni Kişi** düğmesini görür – boş bir ağaçta oluşturulan ilk kişi otomatik olarak ana kişiniz olur; böylece grafik hemen gösterilir.

## Grafik türleri

### Ata Ağacı

Seçilen kişinin atalarını gösteren bir soy kütüğü grafiğidir. Ebeveynler sola (veya düzene bağlı olarak sağa), büyükanne ve büyükbabalar daha dışa doğru ve bu şekilde devam eder.

### Soy Ağacı

Seçilen kişinin çocuklarını, torunlarını ve bu şekilde devam eden alt soyunu gösterir.

### Kum Saati Grafiği

Seçilen kişinin üst kısmında ataları, alt kısmında alt soyunu tek bir görünümde birleştirir.

### Akrabalık Grafiği

Seçilen kişiyi, [tercihlerde](#chart-preferences) ayarlanan **Maksimum Ayrılık Derecesi** değerine kadar tüm yönlerdeki akrabalarıyla gösterir.

İki kişinin nasıl akraba olduğunu görmek için araç çubuğundaki **Başka bir kişiyle bağlantı** düğmesini kullanarak ikinci kişiyi seçin. Grafik daha sonra, evlilik yoluyla olan bağlantılar da dahil olmak üzere, iki kişi arasındaki en kısa aile bağlantısı zincirlerinde yer alan kişileri gösterir. **Yalnızca kan bağı olan akrabalar**, bağlantıları doğum yoluyla olanlarla sınırlandırır; bu nedenle evlat edinme, üvey ve koruyucu aile ilişkileri de gösterilmez. Bir kişinin sayfasında, Ana Kişinizle olan akrabalık ilişkisi bu grafiğe bir bağlantıdır. Her ikisi de Gramps Web API 3.27 veya sonraki bir sürümünü gerektirir.

Her çift, iki partnerin arasındaki küçük bir aile düğümüyle birleştirilir. Ailenin evlilik tarihi ve yeri ile çocukları gibi ayrıntılarını grafikten ayrılmadan görmek için bu düğmenin üzerine gelin veya düğmeye tıklayın ya da dokunun. Önizlemedeki **Aç** düğmesi sizi ailenin sayfasına götürür. Evli olmayan bir çiftin düğümünün kenarlığı kesik çizgilidir.

:::note
Aynı kişi grafikte birden fazla kez görünebilir – örneğin birden çok kez evlenmiş ve birden fazla aile biriminde yer alıyorsa. Bu kasıtlı bir davranıştır, hata değildir.
:::

### Yelpaze Grafiği

Dairesel bir soy kütüğü grafiğidir. Atalar, merkezdeki seçilen kişiden dışa doğru yayılır.

Kişinin partnerini ve çocuklarını da görmek için [tercihlerde](#chart-preferences) **Yelpane grafiği türü** seçeneğini **2 Yönlü Yelpaze Grafiği** olarak ayarlayın. Kişinin birden fazla ailesi varsa veya sığabilecekten daha fazla çocuğu varsa partnerin ya da çocukların yanındaki bir sekme, seçim yapabileceğiniz bir menü açar.

Araç çubuğundaki **Renk** düğmesi, bölümleri her kişinin bir özelliğine göre renklendirir: olayların veya notların sayısı, doğum yılı, ölüm yılı, yaş, soyadı, din ya da ata sıklığı (bir kişinin grafikte görünme sıklığı). Soyada göre renklendirme, kişinin doğum adı varsa onu, doğum adı yoksa birincil adını kullanır. Renklendirmeyi kaldırmak için seçilen rengi gösteren etiketi temizleyin.

### Yaşam Süreleri

Seçilen kişinin, atalarının ve çocuklarının yaşamlarını ortak bir zaman ekseninde çubuklar olarak gösterir; böylece aynı zamanda kimlerin hayatta olduğunu görebilirsiniz.

- Bir tarih kesin değilse veya eksikse çubuk soluklaşır ve `~`, böyle bir tarihten hesaplanan yaşı belirtir.
- 100 yıldan daha uzun süre önce doğmuş biri, ölüm kaydı olmasa bile ölü kabul edilir.
- Kaydırma tekerleği kişiler arasında gezinmenizi sağlar. Zaman eksenini yakınlaştırmak için kaydırma sırasında Ctrl (veya Cmd) tuşunu basılı tutun ya da yakınlaştırma düğmelerini kullanın.

## Akrabalara geçme ve dalları genişletme

Ata Ağacı ve Yelpaze Grafiğinde, seçilen kişinin çocuklarının menüsünü açan bir şevron düğmesi bulunur. Soy Ağacında ise bunun yerine kişinin ebeveynlerinin menüsünü açar. Menüden bir kişi seçildiğinde grafik o kişiyi merkez alır.

Ata Ağacında, Soy Ağacında ve Kum Saati Grafiğinde, ebeveynleri veya çocukları gösterilmeyen grafik kenarındaki kişilerin, dallarının devam ettiği tarafta bir şevronu bulunur. Buna tıklamak ilgili dala bir nesil daha eklerken seçilen kişi aynı kalır. Bu şekilde, örneğin tüm büyükanne ve büyükbabalarınıza bakıp ardından yalnızca bir soyu daha geriye doğru takip edebilirsiniz. Başka bir kişi seçtiğinizde veya farklı bir grafiğe geçtiğinizde genişletilmiş dallar sıfırlanır.

## Gezinme denetimleri

Tüm grafik türleri aşağıdaki düğmelerin bulunduğu ortak bir araç çubuğunu paylaşır:

- **Ana Kişi** – ana kişinize geri dönün
- **Geri** – daha önce merkezde bulunan kişiye geri dönün
- **Kişi Ayrıntıları** – o anda merkezde bulunan kişinin tam profil sayfasını açın
- **Tercihler** – grafiğe özgü görüntüleme seçeneklerini ayarlamak için bir iletişim kutusu açın (aşağıya bakın)

Tüm grafikler **kaydırmayı** (tıklayıp sürükleme) ve [Yaşam Süreleri](#lifespans) dışındaki grafiklerde kaydırma tekerleğiyle veya parmakları birbirine yaklaştırarak **yakınlaştırmayı** destekler.

## Grafik tercihleri

**Tercihler** iletişim kutusu (araç çubuğundaki dişli simgesi), grafik türüne bağlı olarak aşağıdaki seçenekleri ayarlamanızı sağlar:

- **Maksimum Ata Nesli** – görüntülenecek ata nesillerinin sayısı
- **Maksimum Alt Soy Nesli** – görüntülenecek alt soy nesillerinin sayısı
- **Maksimum Ayrılık Derecesi** – Akrabalık Grafiği için, seçilen kişiden kaç aile bağlantısı uzakta olan kişilerin gösterileceği. Yüksek değerler, büyük ağaçlarda grafiğin yavaş yüklenmesine neden olabilir.
- **Görüntülenecek Maksimum Görsel Sayısı** – performans amacıyla grafikte gösterilen profil fotoğraflarını sınırlar
- **Ad Görüntüleme Biçimi** – kişi kartlarında adların nasıl gösterileceğini belirler

Varsayılanları geri yüklemek için **Sıfırla** düğmesine, değişikliklerinizi uygulamak için **Kapat** düğmesine tıklayın.

Grafik tercihi ayarları tarayıcının yerel depolama alanında saklanır; bu nedenle aynı cihazdaki oturumlar arasında korunur.

## Varsayılan grafik türü

Aile Ağacı sayfasını ilk açtığınızda gösterilen grafik türü [Kullanıcı Ayarları](../settings/) bölümünden yapılandırılabilir. Seçtiğiniz varsayılan ayar tüm cihazlarınızda geçerlidir.

## Ağacı düzenleme

Editör rolüne veya daha üst bir role sahip kullanıcılar, doğrudan Ata Ağacından kişi ekleyebilir ve kişileri birbirine bağlayabilir. Ayrıntılar için [Aile ağacını düzenleme](../tree-edit/) bölümüne bakın.
