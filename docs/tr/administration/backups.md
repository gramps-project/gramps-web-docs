---
title: Yedekleme ve geri yükleme
description: Gramps Web'de ağaç sahiplerinin aile ağacının ayarları ve kullanıcıları da dahil olmak üzere yedeklerini nasıl oluşturacağını, indireceğini ve geri yükleyeceğini açıklar.
---

Ağaç sahipleri, [Yönetim ayarları](../settings/) bölümündeki **Yedekler** kısmından ağacın yedeklerini oluşturabilir, indirebilir ve geri yükleyebilir.

Bir yedek, özel kayıtlar da dahil olmak üzere aile ağacı verilerini, ağaç ayarlarını ve ağacın kullanıcılarını içerir. Ortam dosyaları dahil değildir; [Ortam dosyalarınızı yedekleme](../export/#back-up-your-media-files) bölümüne bakın.

## Saklanan yedekler

Sunucu yöneticisi bir yedekleme dizini (`BACKUP_DIR`, bkz. [Sunucu yapılandırması](../../install_setup/configuration/)) ayarladıysa yedekler sunucuda saklanabilir. Aksi takdirde bölümde yedeklerin saklanmasının yapılandırılmadığını belirten bir bildirim gösterilir ve yalnızca yüklenen bir dosyadan geri yükleme kullanılabilir.

Yedek oluşturmak için **Yedek Oluştur...** seçeneğine tıklayın. Yedek bir arka plan görevi olarak oluşturulur ve ardından tarihi, kişi sayısı ve boyutuyla birlikte saklanan yedekler listesinde görünür. Sunucu yalnızca en yeni yedekleri (varsayılan olarak beş tane) saklar ve daha eski olanları otomatik olarak siler. Ayrıca günlük oluşturulabilecek yedek sayısı da sınırlıdır.

Saklanan her yedek için şunları yapabilirsiniz:

- Başka bir yerde kopyasını tutmak amacıyla örneğin bir `.tar` dosyası olarak **İndirin**.
- Aşağıda açıklandığı şekilde **Geri yükleyin**.
- Onayladıktan sonra **Silin**.

Gramps Web'in sunucuda çalışan sürümünden daha yeni bir sürümle oluşturulmuş yedekler bir uyarı simgesiyle işaretlenir ve geri yüklenemez.

## Yedekten geri yükleme

Ağacı, saklanan bir yedekten veya yüklenen bir dosyadan geri yükler. Saklanan bir yedeği geri yüklemek için yanındaki geri yükleme düğmesine tıklayın. Bir dosyadan geri yüklemek için bir Gramps Web yedeği (`.tar`) veya Gramps XML dosyası (`.gramps`) seçin ve **Geri Yükle** seçeneğine tıklayın.

:::danger
Verilerin geri yüklenmesi birleştirme değil, yıkıcı bir değiştirme işlemidir. Yedekte bulunmayan mevcut tüm nesneler silinir.
:::

Gramps Web yedeği için bir iletişim kutusunda yedeğin ne zaman oluşturulduğu, hangi ağaç için oluşturulduğu ve hangi sürümle oluşturulduğu gösterilir; ayrıca geri yüklenecek bölümleri seçebilirsiniz:

- **Veriler** – aile ağacının nesneleri
- **Ağaç ayarları** – tema renkleri, uygulama başlığı ve ana sayfa notu gibi Yönetim sayfasının ayarları
- **Kullanıcılar** – ağacın kullanıcıları

Geri yüklemenin neleri değiştireceğini görmek için **Önizleme** seçeneğine tıklayın. Bir Gramps XML dosyası yalnızca veri içerdiğinden, böyle bir dosya için önizleme hemen başlar. Oturumunuz yeterince yeni değilse kimlik doğrulamayı yeniden yapmanız istenir. Önizleme bir arka plan görevi olarak çalışır ve tamamlandığında nesne türlerine göre (kişiler, aileler, olaylar, yerler, alıntılar, kaynaklar, depolar, ortam nesneleri, notlar, etiketler) ve seçilmişse ağaç ayarları ile kullanıcılar için değişiklikleri özetleyen bir iletişim kutusu açar:

- **Ekle** – yedekte bulunan ancak mevcut ağaçta bulunmayan nesneler
- **Güncelle** – her ikisinde de bulunan ancak farklı olan nesneler
- **Sil** – mevcut ağaçta bulunan ancak yedekte bulunmayan nesneler
- **Değişmedi** – her ikisinde de aynı olan nesneler

Herhangi bir nesne silinecekse iletişim kutusu kaç nesnenin silineceği konusunda uyarır. Özeti inceleyin, ardından değişiklikleri uygulamak için **Geri Yükle** seçeneğine tıklayın veya işlemi iptal etmek için **İptal** seçeneğine tıklayın.

Geri yükleme işleminden sonra yedekten eklenen kullanıcılar listelenir. Bu kullanıcılara rastgele bir parola verilir; bu nedenle oturum açabilmeleri için parolalarını sıfırlamaları gerekir. Sunucuda zaten mevcut olan kullanıcılar hiçbir zaman değiştirilmez. Dosyaları sunucuda eksik olan ortam nesneleri de listelenir; bunları [Ortam dosyalarını içe aktar](../import-media/) aracılığıyla yükleyin.

:::note
Verilerin geri yüklenmesi yalnızca nesne verilerini ve ortam başvurularını geri yükler. İkili ortam dosyalarının kendisi ve ağaç meta verileri (varsayılan kişi, yer imleri, ad grupları) etkilenmez.
:::

:::tip
Örneğin hatalı bir içe aktarma veya istenmeyen toplu düzenleme sonrasında bir ağacı bilinen iyi durumdaki bir yedeğe geri döndürmek için bunu kullanın.
:::

## Yedek olarak Gramps XML

Yedeklerin saklanması kullanılamıyorsa veya yalnızca aile ağacı verilerinin bir kopyasını tutmak istiyorsanız ağacı Gramps XML olarak [dışa aktarın](../export/). Böyle bir dosya [Yedekten geri yükleme](#restore-from-backup) aracılığıyla da geri yüklenebilir.

Gramps Web kullanıcınızın özel kayıtları görüntüleme izni yoksa dışa aktarma tam bir yedek olmayacaktır; çünkü herhangi bir özel kayıt içermeyecektir.
