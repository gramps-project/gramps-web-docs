---
title: Verileri içe aktarma
description: GEDCOM, Gramps XML veya diğer soybilim programlarından Gramps Web'e aile ağacının nasıl aktarılacağı ve yaygın içe aktarma sorunlarının nasıl çözüleceği.
---

Başka bir soybilim programından, çevrim içi bir hizmetten veya Gramps Desktop'tan dışa aktarılan bir dosyayı yükleyerek mevcut bir aile ağacını Gramps Web'e aktarabilirsiniz.

İçe aktarma işleminin, ağaç sahipleri ve yöneticiler tarafından kullanılabilen kendi sayfası vardır. Bu sayfayı, [Yönetim ayarları](../settings/) içindeki **Veri** bölümünde bulunan **Aile Ağacını İçe Aktar** seçeneğiyle açın (üst uygulama çubuğundaki kullanıcı simgesi ▸ Yönetim). Ağaç hâlâ boşken ana sayfadaki, aile ağacındaki ve listelerdeki "Başlarken" kartının **Aile Ağacını İçe Aktar** düğmesi de aynı sayfaya yönlendirir.

## Hangi dosya kullanılmalı?

| Kaynak | Ağacınızı şu biçimde dışa aktarın | Dosya uzantısı |
|---|---|---|
| Başka bir soybilim programı veya çevrim içi hizmet | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| Hesap tablosu | Gramps CSV | `.csv` |
| Adres defteri | vCard | `.vcf` |

GEDCOM, neredeyse tüm soybilim programlarının ve çevrim içi hizmetlerin dışa aktarabildiği ortak değişim biçimidir. Programınızda veya web sitesinde "Dışa Aktar" ya da "İndir" seçeneğini arayın ve birden fazla biçim sunuluyorsa GEDCOM'u seçin. [Başka bir soybilim programından içe aktarma](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) Gramps Wiki sayfasında belirli programlarla ilgili notlar bulunur.

Gramps Desktop kullanıyorsanız GEDCOM yerine Gramps XML'i (`.gramps`) seçin. Bu biçim, tüm Gramps verilerini kayıpsız olarak taşır ve çevrim içi ve çevrim dışı ağaçlarınız aynı tanımlayıcıları korur; böylece ağaçlar [eşitlenebilir](../sync/). Aşağıdaki [Gramps Desktop'tan aktarma](#coming-from-gramps-desktop) bölümüne bakın.

## Aile ağacı dosyasını içe aktarma

1. Yukarıda açıklandığı şekilde İçe Aktarma sayfasını açın.
2. "Aile Ağacını İçe Aktar" bölümünde dosyanızı seçin ve **İçe Aktar** düğmesine tıklayın. Yükleme ilerlemesi gösterilir.
3. Dosya önce okunur ve "İçe Aktarmayı Onayla" iletişim kutusunda içerdiği nesne sayısı (kişiler, aileler, olaylar, yerler ve benzerleri) ile varsa içe aktarıcının [raporu](#the-import-report) gösterilir. Henüz ağacınıza hiçbir şey eklenmemiştir. Sayıların makul göründüğünü kontrol edin; ardından devam etmek için **İçe Aktar** düğmesine, hiçbir şeyi değiştirmeden iptal etmek için **İptal** düğmesine tıklayın. Ağacınızda zaten kişiler varsa iletişim kutusu, aynı verilerin yeniden içe aktarılmasının yinelenen kayıtlar oluşturacağı konusunda sizi uyarır.
4. İçe aktarma arka planda çalışır ve bir ilerleme göstergesi görüntülenir. Veriler içe aktarıldıktan sonra arama dizini güncellenir; büyük bir ağaç için bu işlem biraz zaman alabilir. İçe aktarma başarısız olursa nedeni gösterilir.
5. Ağaçta henüz bir ana kişi yoksa bir kişi seçmeniz istenir.

İçe aktarma tamamlandığında sonucu kontrol edin: ana sayfadaki **İstatistikler** panelinde yer alan kişi sayısını eski programınızdaki sayıyla karşılaştırın ve ebeveynlerin, çocukların, tarihlerin ve yerlerin beklendiği gibi aktarıldığını görmek için iyi bildiğiniz bir aileyi açın. Dosya fotoğraflara veya diğer medya dosyalarına başvuruyorsa bunları aynı sayfadaki [Medya Dosyalarını İçe Aktar](../import-media/) bölümünden ekleyin.

:::caution
Normal içe aktarma yalnızca ekleme yapar: Ağacınızda aynı Gramps kimliği veya tanıtıcısı altında zaten bulunan nesneler için bile her zaman yeni nesneler oluşturur ve mevcut nesneleri hiçbir zaman güncellemez veya silmez. Aynı dosyanın iki kez içe aktarılması ya da ağaçtaki mevcut verilerle örtüşen bir dosyanın içe aktarılması, eşleşen her nesneyi birleştirmek veya atlamak yerine yineler.

Daha önce içe aktarılmış bir ağaçta başka bir yerde yapılan değişiklikleri getirmeniz gerekiyorsa, bunun yerine [Yedekten Geri Yükle](../backups/#restore-from-backup) seçeneğini kullanın. Bu seçenek, ağaca ekleme yapmak yerine ağacı yüklenen dosyayla eşleşecek şekilde değiştirir. Bunun için bir Gramps XML dosyası veya Gramps Web yedeği gerekir.
:::

## İçe aktarma raporu

İçe aktarıcılar, örneğin anlayamadıkları GEDCOM satırlarını, dosyada bulunmayan kayıtlara yapılan başvuruları veya güncel olmayan bir dosya biçimini tamamen içe aktaramadıkları öğeleri bildirir. Rapor, hem onay iletişim kutusunda hem de içe aktarma sonrasında **Rapor** bölümünde gösterilir. Onaylamadan önce okuyun: Rapor, aksi takdirde ağaçta ancak daha sonra fark edeceğiniz sorunları çoğu zaman açıklar.

Her mesaj bir sorun değildir; birçok GEDCOM dosyası, raporlanan ancak korunan programa özgü veriler içerir; bkz. [Programa özgü veriler](#program-specific-data). Raporun yanındaki düğmeleri kullanarak raporu kopyalayabilir veya metin dosyası olarak indirebilirsiniz; örneğin [forumda](../../help/help/) yardım istemek için.

## Kullanım kotaları

Sunucu yöneticisi ağacınız için sınırlar belirleyebilir (bkz. [Sunucu yapılandırması](../../install_setup/configuration/)). **Veri** bölümünün üst kısmında, bu sınırlara göre mevcut kullanım gösterilir:

- **Kişiler** – yapılandırılmış maksimum sayıya kıyasla ağaçtaki kişi nesnelerinin sayısı (sınırsızsa ∞)
- **Medya depolama alanı** – yapılandırılmış depolama kotasına kıyasla yüklenen medya dosyalarının toplam boyutu (sınırsızsa ∞)

Kişi sayısı sınırını aşacak bir içe aktarma işlemi bütünüyle reddedilir.

## GEDCOM dosyaları

Hem GEDCOM 5.5.1 hem de GEDCOM 7 dosyaları içe aktarılabilir. Dikkat edilmesi gereken birkaç nokta vardır.

### Karakter kodlaması

Bir GEDCOM 5.5.1 dosyası, karakter kodlamasını üst bilgisinde belirtir. UTF-8, UTF-16, ANSEL ve Windows (ANSI) kodlamaları desteklenir. Aksanlı adlar veya diğer özel karakterler içe aktarmadan sonra bozuk görünüyorsa (örneğin `Müller` yerine `MÃ¼ller`), dosya muhtemelen belirttiğinden farklı bir kodlamayla dışa aktarılmıştır. Dosyayı eski programınızdan yeniden dışa aktarın; bir seçenek sunuyorsa UTF-8'i seçin ve [baştan başlayın](#starting-over).

GEDCOM 7 dosyaları her zaman UTF-8 olarak kodlanmalıdır; diğer dosyalar "Geçersiz GEDCOM dosyası" hatasıyla reddedilir.

### Programa özgü veriler

Birçok program, diğer programların anlamadığı kendi uzantılarını GEDCOM'a ekler. Gramps bu tür verileri sessizce yok saymaz: yorumlayamadığı satırlar, ait oldukları kişi, aile veya diğer nesneye eklenen "GEDCOM içe aktarma" türünde bir notta toplanır. Önemli bir şeyin aktarılmamış olup olmadığını görmek için bu notları inceleyin.

### Medya dosyaları

Bir GEDCOM dosyası medya dosyalarına (fotoğraflar veya taranmış belgeler gibi) yapılan başvuruları içerir, ancak dosyaların kendisini içermez. İçe aktarmadan sonra medya nesneleri ağacınızda bulunur, ancak dosyaları eksiktir; bu durum [Medya dosyası durumu](../import-media/#media-file-status) bölümünde gösterilir. Dosyaları eklemek için [Medya dosyalarını içe aktarma](../import-media/) bölümüne bakın.

## Gramps Desktop'tan aktarma

Gramps Desktop kullanıyorsanız, sonraki işlemlerin sorunsuz ilerlemesini sağlamak üzere veritabanınızı hazırlamak için iki adım vardır.

1. Veritabanını kontrol edin ve onarın
    - İsteğe bağlı: Gramps XML'e dışa aktararak bir veritabanı yedeği oluşturun
    - [Veritabanını kontrol etme ve onarma aracını](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database) çalıştırın. Bu işlem, Gramps Web'de sorunlara yol açabilecek bazı dahili tutarsızlıkları düzeltir.
2. Medya yollarını göreli hâle dönüştürün
    - Gramps Medya Yöneticisi'ni kullanarak [tüm medya yollarını mutlaktan göreliye dönüştürün](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Göreli yollar kullanılsa bile Gramps medya dizininizin dışındaki medya dosyalarının Gramps Web ile eşitlendiğinde düzgün çalışmayacağını unutmayın.

Ardından ağacınızı Gramps XML'e (`.gramps`) dışa aktarın, yukarıda açıklandığı şekilde içe aktarın ve [medya dosyalarınızı yükleyin](../import-media/). Aynı ağaç üzerinde hem bilgisayarınızda hem de web'de çalışmaya devam etmek için [Gramps Web Sync eklentisini](../sync/) kullanın.

### Gramps XML paketi neden desteklenmiyor?

Gramps XML (`.gramps`) veri içe aktarmak için tercih edilen biçim olsa da Gramps XML *paketi* (`.gpkg`) Gramps Web tarafından desteklenmez. Bunun nedeni, medya dosyaları için içe aktarma ve dışa aktarma yordamlarının bir web sunucusunda kullanıma uygun olmamasıdır.

## Yaygın sorunlar

**"Desteklenmeyen biçim".** Yalnızca [yukarıda](#which-file-to-use) listelenen dosya uzantıları içe aktarılabilir. Programınız veya çevrim içi hizmetiniz size bir ZIP arşivi verdiyse arşivi açın ve içindeki `.ged` dosyasını yükleyin.

**Her şey iki kez görünüyor.** Aynı dosya iki kez içe aktarılmıştır. İçe aktarmalar hiçbir zaman birleştirme yapmadığından [baştan başlayın](#starting-over).

**Özel karakterler bozuk görünüyor.** [Karakter kodlaması](#character-encoding) bölümüne bakın.

**Fotoğraflar eksik.** [Medya dosyalarını içe aktarma](../import-media/) bölümüne bakın.

### Baştan başlama

Bir içe aktarma işlemi yanlış gittiyse veya eski programınızda bir şeyi düzeltip yeniden içe aktarmak istiyorsanız önce [Tüm nesneleri sil](#delete-all-objects) seçeneğini kullanarak ağacı boşaltın, ardından düzeltilmiş dosyayı içe aktarın. Bunun, içe aktarmadan sonra Gramps Web'de yaptığınız tüm değişiklikleri de sileceğini unutmayın.

### Tüm nesneleri silme

:::danger
Nesnelerin silinmesi **geri alınamaz**. Devam etmeden önce bir [yedek](../backups/) oluşturun.
:::

[Tüm nesneleri sil](../settings/) seçeneği, [Yönetim ayarları](../settings/) içindeki **Tehlikeli Bölge** bölümünde bulunur. **Sil** düğmesine tıkladığınızda, silmek üzere aşağıdakilerden birini seçebileceğiniz bir iletişim kutusu açılır:

- **Tüm nesneler** – ağacı tamamen temizler
- **Belirli nesne türleri** – örneğin yalnızca olaylar veya yalnızca medya nesneleri

İşlemi onaylamak için kimlik doğrulamanız (yeniden oturum açmanız) istenir. Silme işlemi arka plan görevi olarak çalışır ve bir ilerleme göstergesi görüntülenir.

:::caution
Tüm nesneleri tek seferde silmek yerine yalnızca bir nesne türleri alt kümesini silmek, büyük ağaçlarda çok uzun sürebilir; çünkü sunucunun nesneler arasındaki tüm ilişkileri kontrol etmesi ve güncellemesi gerekir.
:::
