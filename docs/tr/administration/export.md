---
title: Verileri dışa aktarma
description: Gramps Web'den bir aile ağacını Gramps XML, GEDCOM veya diğer biçimlerde nasıl dışa aktaracağınız ve tüm medya dosyalarını nasıl indireceğiniz.
---

Dışa Aktarma sayfası, aile ağacı verilerini çeşitli biçimlerde indirmenize ve tüm medya dosyalarının bir arşivini oluşturmanıza olanak tanır.

## Aile ağacını Gramps XML olarak dışa aktarma

Aile ağacı verilerinin bir kopyasını almak için Gramps Web'de Dışa Aktarma sayfasını açın ve Gramps XML biçimini seçin. Dosyayı oluşturmak için **Oluştur** düğmesine, dosya hazır olduğunda ise **İndir** düğmesine tıklayın. Büyük bir ağaç için dosyanın oluşturulması biraz zaman alabilir; bu sırada sayfadan ayrılabilir ve dosyayı daha sonra [bildirimler](../../user-guide/notifications/) sayfasındaki girişinden indirebilirsiniz.

Gramps Web kullanıcınızın gizli kayıtları görüntüleme izni yoksa dışa aktarma işleminde hiçbir gizli kaydın yer almayacağını unutmayın.

## Aile ağacınızı yedekleme

Ayarları ve kullanıcıları da dahil olmak üzere ağacın eksiksiz yedekleri için [Yedekleme ve geri yükleme](../backups/) sayfasına bakın. Gramps XML dışa aktarma işlemi yalnızca aile ağacı verilerinin yedeği olarak kullanılabilir ve [Yedekten geri yükle](../backups/#restore-from-backup) aracılığıyla geri yüklenebilir.

## Aile ağacınızı diğer soybilim programlarının kullanıcılarıyla paylaşma

Soybilim verilerini Gramps XML olarak paylaşmak mümkün olmadığında GEDCOM dosyasını da dışa aktarabilirsiniz. Bunun Gramps Web ağacınızın yedeği olarak uygun olmadığını unutmayın.

Diğer program içe aktarabiliyorsa **GEDCOM 7** seçeneğini, aksi durumda – neredeyse tüm soybilim programlarının kullanabildiği – **GEDCOM** (5.5.1 sürümü) seçeneğini belirleyin. GEDCOM 7 dışa aktarma işleminden sonra sayfada dosyaya yazılamayan veriler listelenir.

GEDCOM dosyası medya dosyalarınıza başvurular içerir, ancak medya dosyalarının kendisini içermez. Bunları da aktarmak için ayrıca bir [medya arşivi](#back-up-your-media-files) oluşturun.

## Medya dosyalarınızı yedekleme

Medya dosyalarınızı yedeklemek için Dışa Aktarma sayfasında tüm medya dosyalarının bir ZIP arşivini oluşturup indirebilirsiniz.

Özellikle büyük ağaçlarda bunun sunucu için maliyetli bir işlem olabileceğini ve yalnızca kesinlikle gerekli olduğunda yapılması gerektiğini unutmayın. Bu nedenle oluşturulabilecek medya arşivlerinin sayısı sınırlıdır (varsayılan olarak saatte bir arşiv). Sınıra ulaşırsanız hata mesajında bu belirtilir.

Medya dosyalarınızı düzenli olarak yedeklemek için daha iyi bir seçenek, [Gramps Web Sync eklentisini](../sync/) (kendisi bir yedekleme çözümü değildir) kullanmak ve yerel bilgisayarınızda artımlı yedeklemeler oluşturmaktır.

Her iki durumda da Gramps Web kullanıcınızın gizli kayıtları görüntüleme izni yoksa dışa aktarma işleminde gizli medya nesnelerine ait dosyalar yer almaz.

## Farklı bir Gramps Web örneğine geçme

Gramps Web sizi belirli bir sağlayıcıya bağımlı bırakmaz; herhangi bir veri kaybetmeden ve sunucuların hiçbirine doğrudan erişiminiz olmadan her zaman farklı bir Gramps Web örneğine geçebilirsiniz.

Tam geçişi gerçekleştirmek için (ağaç sahibi izinlerine sahip olduğunuz varsayılarak) şu adımları izleyin:

1. Dışa Aktarma sayfasına gidin ve ağacınızı Gramps XML (`.gramps`) dosyası olarak dışa aktarın. [Sync eklentisini](../sync/) kullanıyorsanız dışa aktarma işlemini Gramps masaüstü uygulamasında da oluşturabilirsiniz.
2. Dışa Aktarma sayfasında bir medya arşivi oluşturup indirin. [Sync eklentisini](../sync/) kullanıyorsanız yerel Gramps medya klasörünüzü doğrudan ZIP arşivine de dönüştürebilirsiniz.
3. Ayarlar > Yönetim > Kullanıcıları yönet seçeneğine gidin ve "Kullanıcı ayrıntılarını dışa aktar" düğmesine tıklayın. Bir JSON dosyası indirilir.
4. Yeni Gramps Web örneğinde [İçe Aktarma sayfasını](../import/) açın. 1. adımda dışa aktardığınız `.gramps` dosyasını içe aktarın.
5. Yeni Gramps Web örneğinin İçe Aktarma sayfasında, [Medya Dosyalarını İçe Aktar](../import-media/) bölümünden medya arşivini (ZIP) yükleyin.
6. Yeni Gramps Web örneğinin Ayarlar > Yönetim > Kullanıcıları yönet seçeneğine gidin. "Kullanıcı hesaplarını içe aktar" düğmesine tıklayın ve 3. adımda indirilen JSON dosyasını yükleyin.

Kullanıcı hesaplarınız geçirilecek olsa da tüm kullanıcılarınızın "şifremi unuttum" bağlantısını kullanarak yeni şifreler belirlemesi gerektiğini unutmayın; şifreler şifrelenmiş biçimde saklandığından dışa aktarılamaz.
