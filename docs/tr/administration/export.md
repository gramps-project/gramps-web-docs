---
title: Verileri dışa aktarma
description: Gramps Web'den bir aile ağacını Gramps XML, GEDCOM veya diğer biçimlerde nasıl dışa aktaracağınızı ve tüm medya dosyalarını nasıl indireceğinizi açıklama.
---

Dışa Aktarma sayfası, aile ağacı verilerini çeşitli biçimlerde indirmenize ve tüm medya dosyalarının arşivini oluşturmanıza olanak tanır.

## Aile ağacını Gramps XML olarak dışa aktarma

Aile ağacı verilerinin bir kopyasını almak için Gramps Web'de Dışa Aktarma sayfasını açın ve Gramps XML biçimini seçin. Dosyayı oluşturmak için **Oluştur** düğmesine, dosya hazır olduğunda ise **İndir** düğmesine tıklayın. Büyük bir ağaç için dosyanın oluşturulması biraz zaman alabilir; bu sırada sayfadan ayrılabilir ve dosyayı daha sonra [bildirimlerdeki](../../user-guide/notifications/) ilgili kaydından indirebilirsiniz.

Gramps Web kullanıcınızın özel kayıtları görüntüleme izni yoksa dışa aktarma işlemine özel kayıtların dahil edilmeyeceğini unutmayın.

## Aile ağacınızı yedekleme

Ayarları ve kullanıcıları da dahil olmak üzere ağacın eksiksiz yedekleri için [Yedekleme ve geri yükleme](../backups/) bölümüne bakın. Gramps XML dışa aktarması yalnızca aile ağacı verilerinin yedeği olarak kullanılabilir ve [Yedekten geri yükle](../backups/#restore-from-backup) aracılığıyla geri yüklenebilir.

## Aile ağacınızı diğer soybilim programlarının kullanıcılarıyla paylaşma

Soybilim verilerini Gramps XML olarak paylaşmak mümkün olmadığında, bir GEDCOM dosyasını da dışa aktarabilirsiniz. Bunun Gramps Web ağacınızın yedeği için uygun olmadığını unutmayın.

Diğer program içe aktarabiliyorsa **GEDCOM 7**'yi, aksi durumda ise neredeyse her soybilim programının içe aktarabildiği **GEDCOM 5.5.1**'i seçin. GEDCOM 7 dışa aktarmasından sonra sayfada dosyaya yazılamayan veriler listelenir.

GEDCOM dosyası medya dosyalarınıza başvurular içerir ancak medya dosyalarını içermez. Bunları da aktarmak için ayrıca bir [medya arşivi](#back-up-your-media-files) oluşturun.

## Medya dosyalarınızı yedekleme

Medya dosyalarınızı yedeklemek için Dışa Aktarma sayfasında tüm medya dosyalarının bir ZIP arşivini oluşturup indirebilirsiniz.

Özellikle büyük ağaçlarda bunun sunucu için yoğun kaynak tüketen bir işlem olabileceğini ve yalnızca kesinlikle gerekli olduğunda yapılması gerektiğini unutmayın. Bu nedenle oluşturulabilecek medya arşivlerinin sayısı sınırlıdır (varsayılan olarak saatte bir arşiv). Sınıra ulaşırsanız hata mesajında bu belirtilir.

Medya dosyalarınızı düzenli olarak yedeklemek için daha iyi bir seçenek, [Gramps Web Sync eklentisini](../sync/) (kendi başına bir yedekleme çözümü değildir) kullanmak ve yerel bilgisayarınızda artımlı yedeklemeler oluşturmaktır.

Her iki durumda da, Gramps Web kullanıcınızın özel kayıtları görüntüleme izni yoksa dışa aktarmaya özel medya nesnelerinin dosyaları dahil edilmez.

## Farklı bir Gramps Web örneğine taşıma

Gramps Web sizi belirli bir sağlayıcıya bağımlı kılmaz; herhangi bir veri kaybı yaşamadan ve sunucuların hiçbirine doğrudan erişiminiz olmadan her zaman farklı bir Gramps Web örneğine geçebilirsiniz.

Tam bir geçiş gerçekleştirmek için (ağaç sahibi izinlerine sahip olduğunuz varsayımıyla) şu adımları izleyin:

1. Dışa Aktarma sayfasına gidin ve ağacınızı bir Gramps XML (`.gramps`) dosyası olarak dışa aktarın. [Sync eklentisini](../sync/) kullanıyorsanız dışa aktarmayı Gramps masaüstü uygulamasında da oluşturabilirsiniz.
2. Dışa Aktarma sayfasında bir medya arşivi oluşturun ve indirin. [Sync eklentisini](../sync/) kullanıyorsanız yerel Gramps medya klasörünüzü basitçe ZIP arşivine de dönüştürebilirsiniz.
3. Ayarlar > Yönetim > Kullanıcıları yönet bölümüne gidin ve "Kullanıcı ayrıntılarını dışa aktar" düğmesine tıklayın. Bir JSON dosyası indirilir.
4. Yeni Gramps Web örneğinde [İçe Aktarma sayfasını](../import/) açın. 1. adımda dışa aktardığınız `.gramps` dosyasını içe aktarın.
5. Yeni Gramps Web örneğinin İçe Aktarma sayfasında, [Medya Dosyalarını İçe Aktar](../import-media/) altında medya arşivini (ZIP) yükleyin.
6. Yeni Gramps Web örneğinin Ayarlar > Yönetim > Kullanıcıları yönet bölümüne gidin. "Kullanıcı hesaplarını içe aktar" düğmesine tıklayın ve 3. adımda indirilen JSON dosyasını yükleyin.

Kullanıcı hesaplarınız taşınacak olsa da tüm kullanıcılarınızın "şifremi unuttum" bağlantısını kullanarak yeni parolalar belirlemesi gerektiğini unutmayın; parolalar şifrelenmiş biçimde saklandığından dışa aktarılamaz.
