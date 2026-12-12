---
title: Medya dosyaları ekleme
description: Gramps Web'e fotoğraflar, belgeler ve diğer medya dosyalarının nasıl ekleneceği ve metin tanıma (OCR) dâhil olmak üzere bunların kişilerle ve diğer nesnelerle nasıl ilişkilendirileceği.
---

Yeni bir medya dosyası (görüntü, ses dosyası, video veya başka herhangi bir dosya) eklemenin iki yolu vardır ve mevcut medya dosyaları, oluşturuldukları sırada yeni nesnelere bağlanabilir:

## Bağımsız yeni bir medya dosyası ekleme

Bağımsız bir medya dosyası eklemek için üst uygulama çubuğundaki + simgesine tıklayın ve "Medya Nesnesi" seçeneğini belirleyin.

Bilgisayarınızdan bir dosya seçmek için "bir dosya seçin" seçeneğine tıklayın. Mobil cihazda bu düğmeye tıklamak, cihazınızın kamerasıyla doğrudan fotoğraf çekme seçeneğini sunar.

İsteğe bağlı olarak,

- "başlık" altına medya dosyasının açıklamasını girin
- bir tarih girin
- medya dosyasını özel olarak ayarlayın (bu, dosyayı yalnızca yeterli yetkiye sahip kullanıcıların görebilmesini sağlar)

Dosyayı yüklemek ve medya nesnesini oluşturmak için "ekle" seçeneğine tıklayın.

## Yeni bir medya dosyası ekleme ve başka bir nesneye bağlama

Gramps'te şu nesne türlerine medya nesneleri eklenebilir: kişiler, aileler, olaylar, yerler, kaynaklar ve alıntılar.

Herhangi bir nesnenin ayrıntı görünümünde, sağ alt köşedeki mavi düzenleme düğmesine tıklayın (bu düğmeyi görmüyorsanız kullanıcı hesabınızın düzenleme izinleri yoktur). "galeri" sekmesine tıklayın ve mavi + düğmesine tıklayın.

Önceki bölümde açıklanan alanların aynısını sunan bir iletişim kutusu açılır. Dosyayı yüklemek, yeni bir medya nesnesi eklemek ve bunu görüntülenen nesneye bağlamak için "kaydet" seçeneğine tıklayın.

Üst uygulama çubuğundaki + menüsünde bulunan yeni nesne formları da yeni bir medya dosyası yükleyebilir. Nesne ekleyebilen ancak nesneleri düzenleyemeyen katkıda bulunanlar burada yalnızca mevcut medyaları seçebilir.

## Profil resimleri

Bir kişinin galerisindeki ilk görüntü, profil resmi olarak kullanılır. Düzenleme modunda bu görüntü "Profil resmi" rozetiyle işaretlenir. Farklı bir görüntü kullanmak için galeri küçük resimlerindeki ok düğmeleriyle görüntüyü ilk konuma taşıyın veya görüntüyü sürükleyerek oraya bırakın: fareyle küçük resme basın ve taşıyın; dokunmatik ekranda, görüntü seçilene kadar basılı tutun.
Bir kişinin henüz medyası yoksa düzenleme modunda bunun yerine **Profil resmi ekle** yer tutucusu görüntülenir. Yeni bir medya dosyası yüklemek veya mevcut bir dosyayı seçmek için buna tıklayın.

## Bir nesne oluştururken mevcut medya dosyalarını bağlama

Yeni bir kişi, aile, olay, yer, kaynak veya alıntı oluşturduğunuzda formda bir "Medya" bölümü bulunur. Burada, kaydettiğinizde yeni nesneye bağlanacak bir veya daha fazla mevcut medya nesnesi seçebilirsiniz.

Bir kişiyi doğum ve ölüm olaylarıyla birlikte oluşturduğunuzda, seçilen medya nesneleri yalnızca kişiye bağlanır; olaylara bağlanmaz.

## Medyalara göz atma

Medya görünümü, medya nesnelerini küçük resimlerden oluşan bir galeri veya liste olarak gösterir; yaptığınız seçim tarayıcınızda hatırlanır. Diğer [liste görünümleri](../lists/) gibi bu görünüm de sıralanabilir (tarihe göre sıralama dâhil), filtrelenebilir ve medyaları toplu olarak seçip silmek için kullanılabilir.

Galerideki bir kutucuğa tıklamak, medyayı ışık kutusunda açar. Filtrelenmiş ve sıralanmış sonuçlar arasında, sayfalar boyunca ilerlemek için ok tuşlarını veya kaydırma hareketini kullanın ya da ok düğmelerine tıklayın. Işık kutusundaki **Ayrıntılar** düğmesi, medya nesnesinin sayfasını açar. Liste düzeninde bir satıra tıklamak, medya nesnesinin sayfasını doğrudan açar.

Videolar, bir küçük resim ve oynatma düğmesiyle gösterilir. Ses ve video dosyaları medya nesnesinin sayfasında, ışık kutusunda, [blog gönderilerinde](../blog/) ve notlara gömüldüklerinde oynatılabilir.

## Metin tanıma (OCR)

Sunucu yöneticisi OCR desteğini etkinleştirdiyse medya nesnesinin ayrıntı görünümünde görüntünün altında bir "Metin Tanıma" düğmesi görünür.

"Metin Tanıma" seçeneğine tıklayın, görüntüde gösterilen metnin dilini seçin ve ardından "Çalıştır" seçeneğine tıklayın. Görüntü [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) ile işlenir ve tanınan metin aşağıda görüntülenir.

Kullanıcı hesabınızın düzenleme izinleri varsa, tanınan metni içeren ve medya nesnesine bağlanan yeni bir not (türü "Deşifre") oluşturmak için "Not olarak kaydet" seçeneğine tıklayın.

:::tip
OCR doğruluğu büyük ölçüde görüntü kalitesine ve seçilen dile bağlıdır. Sonuç hatalı görünüyorsa farklı bir dil deneyin; örneğin tarihî Almanca belgeler için genellikle yalın Almanca yerine Fraktur varyantı gerekir.
:::
