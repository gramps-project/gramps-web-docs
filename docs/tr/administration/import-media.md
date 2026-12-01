---
title: Medya dosyalarını içe aktarma
description: İçe aktarılan bir aile ağacının medya dosyalarının Gramps Web'e ZIP dosyası olarak nasıl yükleneceği ve dosyaların medya nesneleriyle nasıl eşleştirileceği.
---

[Bir aile ağacını içe aktardıysanız](../import/) ve ilgili medya dosyalarını yüklemeniz gerekiyorsa, aile ağacı içe aktarma bölümünün altında, [İçe aktarma sayfasındaki](../import/) **Medya Dosyalarını İçe Aktar** seçeneğini kullanın. Bu seçenek, eksik medya dosyalarını içeren bir ZIP dosyası bekler. Dosyaların mevcut medya nesneleriyle eşleştirilmesi gerektiğinden, yükleme yalnızca ağaç medya nesnelerini içerdiğinde mümkündür; bir aile ağacı dosyası yalnızca medya dosyalarına başvurur, bu nedenle önce onu içe aktarın.

Dosyalar, ağacınızdaki medya nesneleriyle iki yoldan biriyle eşleştirilir:

- **Sağlama toplamına göre.** Gramps Desktop'tan içe aktarılan ağaçlarda olduğu gibi sağlama toplamına sahip medya nesneleri için, ZIP dosyasındaki adı veya klasör yapısı ne olursa olsun, eşleşen sağlama toplamına sahip dosya kullanılır. Bu yalnızca Gramps veritabanındaki sağlama toplamları doğruysa çalışır; denetleme ve onarma aracını çalıştırmak bunu garanti eder.
- **Yola veya dosya adına göre.** Sağlama toplamı olmayan medya nesneleri (GEDCOM içe aktarmasından sonra tipik olarak görüldüğü üzere), medya nesnesinde depolanan göreli yola göre eşleştirilir. ZIP dosyasındaki hiçbir dosyanın bu yola sahip olmaması durumunda, büyük-küçük harf ayrımı yapılmadan yalnızca dosya adına göre eşleştirilir (Gramps Web API 3.26'dan itibaren). Bu yöntem, `C:\Users\...\Family\grandpa.jpg` gibi diğer programlardan alınan mutlak yollar için de çalışır; bu nedenle tüm dosyaları ZIP dosyasına yerleştirmeniz yeterlidir. Bir dosya adı yalnızca hem ZIP dosyasında hem de hâlâ dosyası bulunmayan medya nesneleri arasında benzersizse kullanılır.

Yüklemeden sonra sonuç, kaç medya nesnesi için bir dosya bulunduğunu belirtir ve ZIP dosyasında dosyası bulunmayan medya nesnelerini Gramps kimlikleri ve depolanan yollarıyla listeler. Eksik dosyaları bulmak için bu listeyi kullanın, ardından yalnızca bunları içeren başka bir ZIP dosyası yükleyin; sunucuda zaten bulunan dosyalar etkilenmez.

Birden fazla medya nesnesi farklı klasörlerde aynı dosya adına sahipse, dosya adına göre eşleştirme bunlar için çalışmaz. ZIP dosyasında depolanan yollardaki klasör yapısını yeniden oluşturun veya mevcut medya dosyalarını içe aktarılan bir ağaçla ilişkilendirmek için daha fazla seçeneğe sahip olan Gramps Desktop'a önce her şeyi içe aktarın; ardından [Gramps Desktop'tan geçiş](../import/#coming-from-gramps-desktop) bölümünde açıklandığı şekilde Gramps Web'e geçin.

## Medya dosyası durumu

[Yönetim ayarlarının](../settings/) **Veriler** bölümünde şunlar gösterilir:

- Ağaçtaki toplam medya nesnesi sayısı ve bunlardan herhangi birinin sağlama toplamının eksik olup olmadığı
- İlişkili dosyası sunucuda eksik olan medya nesnelerinin sayısı

Yeşil bir onay işareti, her şeyin yolunda olduğunu gösterir. Sorunlar tespit edilirse etkilenen nesnelere bağlantılar gösterilir. Eksik sağlama toplamları genellikle veriler, medya başvurularını içeren ancak gerçek dosyaları içermeyen GEDCOM gibi bir biçimden içe aktarıldığında ortaya çıkar. Eksik dosyalar yukarıda açıklandığı şekilde yüklenebilir.
