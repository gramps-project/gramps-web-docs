---
title: Verileri dışa aktarma
description: Gramps Web'den aile ağacını Gramps XML, GEDCOM veya diğer formatlarda nasıl dışa aktaracağınız ve tüm medya dosyalarını nasıl indireceğiniz.
---

Dışa Aktarma sayfası, aile ağacı verilerini çeşitli formatlarda indirmenize ve tüm medya dosyalarının arşivini almanıza olanak tanır.

## Aile ağacını Gramps XML olarak dışa aktarma

Aile ağacı verilerinin bir kopyasını almak için Gramps Web'de Dışa Aktarma sayfasını açın ve Gramps XML formatını seçin. Dosyayı oluşturmak için **Oluştur** düğmesine, hazır olduğunda ise **İndir** düğmesine tıklayın. Büyük bir ağaç için dosyanın oluşturulması biraz zaman alabilir; bu sırada sayfadan ayrılabilir ve dosyayı daha sonra [bildirimlerdeki](../../user-guide/notifications/) girişinden indirebilirsiniz.

Gramps Web kullanıcınızın özel kayıtları görüntüleme izni yoksa dışa aktarmanın herhangi bir özel kayıt içermeyeceğini unutmayın.

## Aile ağacınızı yedekleme

Ağacın ayarları ve kullanıcıları da dahil olmak üzere eksiksiz yedekleri için [Yedekleme ve geri yükleme](../backups/) sayfasına bakın. Gramps XML dışa aktarması yalnızca aile ağacı verilerinin yedeği olarak kullanılabilir ve [Yedekten geri yükle](../backups/#restore-from-backup) aracılığıyla geri yüklenebilir.

## Aile ağacınızı diğer şecere programlarının kullanıcılarıyla paylaşma

Şecere verilerini Gramps XML olarak paylaşmak mümkün olmadığında, GEDCOM dosyasını da dışa aktarabilirsiniz. Bunun Gramps Web ağacınızın yedeği olarak uygun olmadığını unutmayın.

## Medya dosyalarınızı yedekleme

Medya dosyalarınızı yedeklemek için Dışa Aktarma sayfasında tüm medya dosyalarının bir ZIP arşivini oluşturup indirebilirsiniz.

Özellikle büyük ağaçlar için bunun sunucu açısından maliyetli bir işlem olabileceğini ve yalnızca kesinlikle gerekli olduğunda yapılması gerektiğini unutmayın. Bu nedenle oluşturulabilecek medya arşivlerinin sayısı sınırlıdır (varsayılan olarak saatte bir arşiv). Sınıra ulaşırsanız hata mesajında bu durum gösterilir.

Medya dosyalarınızı düzenli olarak yedeklemek için daha iyi bir seçenek [Gramps Web Sync eklentisini](../sync/) kullanmak (bu eklentinin kendisi bir yedekleme çözümü değildir) ve yerel bilgisayarınızda artımlı yedeklemeler oluşturmaktır.

Her iki durumda da Gramps Web kullanıcınızın özel kayıtları görüntüleme izni yoksa dışa aktarma, özel medya nesnelerine ait dosyaları içermeyecektir.

## Farklı bir Gramps Web örneğine geçme

Gramps Web sizi belirli bir sağlayıcıya bağlı bırakmaz; hiçbir veri kaybetmeden ve sunucuların herhangi birine doğrudan erişiminiz olmadan her zaman farklı bir Gramps Web örneğine geçebilirsiniz.

Tam bir geçiş gerçekleştirmek için (ağaç sahibi izinlerine sahip olduğunuz varsayımıyla) şu adımları izleyin:

1. Dışa Aktarma sayfasına gidin ve ağacınızı Gramps XML (`.gramps`) dosyası olarak dışa aktarın. [Sync eklentisini](../sync/) kullanıyorsanız dışa aktarmayı Gramps masaüstü uygulamasında da oluşturabilirsiniz.
2. Dışa Aktarma sayfasında bir medya arşivi oluşturup indirin. [Sync eklentisini](../sync/) kullanıyorsanız yerel Gramps medya klasörünüzü ZIP'leyebilirsiniz.
3. Ayarlar > Yönetim > Kullanıcıları yönet seçeneğine gidin ve "Kullanıcı ayrıntılarını dışa aktar" düğmesine tıklayın. Bir JSON dosyası indirilecektir.
4. Yeni Gramps Web örneğinde [İçe Aktarma sayfasını](../import/) açın. 1. adımda dışa aktardığınız `.gramps` dosyasını içe aktarın.
5. Yeni Gramps Web örneğinin İçe Aktarma sayfasında [Medya Dosyalarını İçe Aktar](../import-media/) bölümünden medya arşivini (ZIP) yükleyin.
6. Yeni Gramps Web örneğinin Ayarlar > Yönetim > Kullanıcıları yönet bölümüne gidin. "Kullanıcı hesaplarını içe aktar" düğmesine tıklayın ve 3. adımda indirilen JSON dosyasını yükleyin.

Kullanıcı hesaplarınız taşınacak olsa da tüm kullanıcılarınızın "şifremi unuttum" bağlantısını kullanarak yeni şifreler belirlemesi gerektiğini unutmayın; şifreler şifrelenmiş biçimde saklandığından dışa aktarılamaz.
