---
title: Aile Ağacı
description: 'Gramps Web''in etkileşimli aile ağacı grafiklerini görüntüleme ve bunlar arasında gezinme: ata ağacı, soy ağacı, kum saati grafiği, akrabalık grafiği, yelpaze grafiği ve yaşam süreleri.'
---

Aile Ağacı sayfasına kenar çubuğundan erişebilir ve seçili kişi merkez alınarak oluşturulan etkileşimli grafikleri görüntüleyebilirsiniz. Sayfanın üst kısmındaki sekmeler aracılığıyla altı grafik türü kullanılabilir.

## Başlangıç kişisini seçme

Tüm grafikler, ağaçta o anda seçili olan kişiden (araç çubuğunda gösterilir) başlar. O anda merkezde bulunan kişi, gölgeyle vurgulanır. Ana kişinize geri dönmek için **Ana Kişi** düğmesini, daha önce görüntülenen kişiye dönmek için **Geri** düğmesini kullanabilirsiniz. Herhangi bir grafikte kişinin kartına tıklamak, grafiği o kişiyi merkez alacak şekilde yeniden ortalar.

Ana kişi ayarlanmadıysa sayfada doğrudan arama yapıp kişi seçmenizi sağlayan bir **Ana Kişiyi Ayarla** düğmesi sunulur. Ağaçta henüz hiç kişi yoksa Editör rolüne veya daha üst bir role sahip kullanıcılar bunun yerine **Yeni Kişi** düğmesini görür. Boş bir ağaçta oluşturulan ilk kişi otomatik olarak ana kişiniz olur; böylece grafik hemen görüntülenir.

## Grafik türleri

### Ata Ağacı

Seçili kişinin atalarını gösteren bir soy kütüğü grafiğidir. Ebeveynler sola (veya düzene bağlı olarak sağa), büyükanne ve büyükbabalar daha dışa doğru ve bu şekilde devam eder.

### Soy Ağacı

Seçili kişinin çocuklarını, torunlarını ve diğer altsoyunu gösterir.

### Kum Saati Grafiği

Seçili kişinin üst kısmında atalarını, alt kısmında ise altsoyunu tek bir görünümde birleştirir.

### Akrabalık Grafiği

Seçili kişiyi, [tercihlerde](#chart-preferences) ayarlanan **Maksimum Ayrılık Derecesi** değerine kadar her yöndeki akrabalarıyla birlikte gösterir.

İki kişinin akrabalık ilişkisini görmek için ikinci kişiyi araç çubuğundaki **Başka bir kişiyle bağlantı** düğmesiyle seçin. Grafik daha sonra yalnızca evlilik üzerinden olan bağlantılar da dahil olmak üzere, iki kişi arasındaki en kısa aile bağlantısı zincirlerinde yer alan kişileri gösterir. **Yalnızca kan bağı olan akrabalar**, bağlantıları doğum yoluyla olanlarla sınırlar; dolayısıyla evlat edinme, üvey ve koruyucu aile ilişkileri de dışarıda bırakılır. Bir kişinin sayfasında Ana Kişinizle olan akrabalık ilişkisi bu grafiğe bir bağlantıdır. Her ikisinin de Gramps Web API 3.27 veya sonraki bir sürümünü kullanması gerekir.

Her çift, iki eşin arasındaki küçük bir aile düğümüyle birleştirilir. Grafikten ayrılmadan evlilik tarihi ve yeri ile çocuklar gibi ailenin ayrıntılarını görmek için bu düğmenin üzerine gelin veya düğmeye tıklayın ya da dokunun. Önizlemedeki **Aç** düğmesi sizi ailenin sayfasına götürür. Evli olmayan bir çiftin düğümü kesik çizgili bir çerçeveye sahiptir.

:::note
Aynı kişi grafikte birden fazla kez görünebilir; örneğin birden çok kez evlenmiş ve birkaç aile biriminde yer alan biri gibi. Bu kasıtlı bir davranıştır, hata değildir.
:::

### Yelpaze Grafiği

Dairesel bir soy kütüğü grafiğidir. Atalar, merkezdeki seçili kişiden dışa doğru yayılır.

Kişinin eşini ve çocuklarını da görmek için [tercihlerde](#chart-preferences) **Yelpaze grafiği türü** seçeneğini **2 Yönlü Yelpaze Grafiği** olarak ayarlayın. Kişinin birden fazla ailesi varsa veya sığabilecekten daha fazla çocuğu varsa eşin ya da çocukların yanındaki bir sekme, seçim yapabileceğiniz bir menü açar.

Araç çubuğundaki **Renk** düğmesi, bölümleri her kişinin bir özelliğine göre renklendirir: etkinlik veya not sayısı, doğum yılı, ölüm yılı, yaş, soyadı, din ya da ata sıklığı (bir kişinin grafikte görünme sıklığı). Soyada göre renklendirme, kişinin doğum soyadını veya doğum adı yoksa birincil adını kullanır. Renklendirmeyi kaldırmak için seçili rengi gösteren etiketi temizleyin.

### Yaşam Süreleri

Seçili kişinin, atalarının ve çocuklarının yaşamlarını ortak bir zaman ekseninde çubuklar olarak gösterir; böylece kimin aynı zamanda hayatta olduğunu görebilirsiniz.

- Bir tarih kesin değilse veya eksikse çubuk soluklaşır; `~` işareti de böyle bir tarihten hesaplanan yaşı belirtir.
- 100 yıldan daha uzun süre önce doğmuş biri, ölümü kaydedilmemiş olsa bile ölü kabul edilir.
- Kaydırma tekerleği kişiler arasında gezinmenizi sağlar. Zaman eksenini yakınlaştırmak için kaydırma sırasında Ctrl (veya Cmd) tuşunu basılı tutun ya da yakınlaştırma düğmelerini kullanın.

## Akrabalara geçme ve dalları genişletme

Ata Ağacı ve Yelpaze Grafiği'nde seçili kişinin, çocuklarının menüsünü açan bir şevron düğmesi vardır. Soy Ağacı'nda ise bu düğme kişinin ebeveynlerinin menüsünü açar. Menüden bir kişi seçtiğinizde grafik o kişiyi merkez alacak şekilde ortalanır.

Ata Ağacı, Soy Ağacı ve Kum Saati Grafiği'nde, ebeveynleri veya çocukları gösterilmeyen grafik kenarındaki kişilerin, dallarının devam ettiği tarafta bir şevronu bulunur. Bu şevrona tıklamak ilgili dala bir nesil daha ekler; seçili kişi aynı kalır. Böylece örneğin tüm büyükanne ve büyükbabalarınıza bakıp ardından yalnızca bir soy hattını daha geriye doğru takip edebilirsiniz. Başka bir kişi seçtiğinizde veya farklı bir grafiğe geçtiğinizde genişletilen dallar sıfırlanır.

## Gezinme denetimleri

Tüm grafik türleri aşağıdaki düğmelerin bulunduğu ortak bir araç çubuğunu paylaşır:

- **Ana Kişi** – ana kişinize geri dönün
- **Geri** – daha önce merkezde bulunan kişiye dönün
- **Kişi Ayrıntıları** – o anda merkezde bulunan kişinin tam profil sayfasını açın
- **Tercihler** – grafiğe özgü görüntüleme seçeneklerini ayarlamak için bir iletişim kutusu açın (aşağıya bakın)

Tüm grafikler **kaydırmayı** (tıklayıp sürükleme) destekler; [Yaşam Süreleri](#lifespans) dışında tüm grafiklerde kaydırma tekerleğiyle veya parmakları kıstırarak **yakınlaştırma** da desteklenir.

## Grafik tercihleri

**Tercihler** iletişim kutusu (araç çubuğundaki dişli simgesi), grafik türüne bağlı olarak aşağıdaki seçenekleri ayarlamanıza olanak tanır:

- **Maksimum Ata Nesli** – görüntülenecek ata nesli sayısı
- **Maksimum Altsoy Nesli** – görüntülenecek altsoy nesli sayısı
- **Maksimum Ayrılık Derecesi** – Akrabalık Grafiği için, seçili kişiden kaç aile bağlantısı uzaktaki kişilerin gösterileceği. Yüksek değerler, büyük ağaçlarda grafiğin yüklenmesini yavaşlatabilir.
- **Görüntülenecek Maksimum Görsel Sayısı** – performans amacıyla grafikte gösterilen profil fotoğraflarını sınırlar
- **Ad Görüntüleme Biçimi** – adların kişi kartlarında nasıl gösterileceğini belirler

Varsayılanları geri yüklemek için **Sıfırla** düğmesine, değişikliklerinizi uygulamak için **Kapat** düğmesine tıklayın.

Grafik tercih ayarları tarayıcının yerel depolama alanında saklanır; bu nedenle aynı cihazdaki oturumlar arasında korunur.

## Varsayılan grafik türü

Aile Ağacı sayfasını ilk açtığınızda gösterilen grafik türü [Kullanıcı Ayarları](../settings/) bölümünden yapılandırılabilir. Bu ayar tarayıcınızda saklanır; bu nedenle diğer cihazlarda yeniden seçmeniz gerekir.

## Ağacı düzenleme

Editör rolüne veya daha üst bir role sahip kullanıcılar, kişileri doğrudan Ata Ağacı, Soy Ağacı, Kum Saati Grafiği ve Akrabalık Grafiği'ne ekleyebilir ve bağlayabilir. Ayrıntılar için [Aile ağacını düzenleme](../tree-edit/) bölümüne bakın.
