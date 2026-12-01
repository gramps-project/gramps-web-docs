---
title: Medya dosyaları ekleme
description: Gramps Web'e fotoğraflar, belgeler ve diğer medya dosyalarını nasıl ekleyeceğiniz ve bunları metin tanıma (OCR) dahil olmak üzere kişilere ve diğer nesnelere nasıl bağlayacağınız.
---

Yeni bir medya dosyası (görüntü, ses dosyası, video veya başka herhangi bir dosya) eklemenin iki yolu vardır ve mevcut medya dosyaları, oluşturuldukları sırada yeni nesnelere bağlanabilir:

## Bağımsız yeni bir medya dosyası ekleme

Bağımsız bir medya dosyası eklemek için üst uygulama çubuğundaki + simgesine tıklayın ve "Medya Nesnesi"ni seçin.

Bilgisayarınızdan bir dosya seçmek için "bir dosya seçin" seçeneğine tıklayın. Mobil cihazda bu düğmeye tıkladığınızda, cihazınızın kamerasıyla doğrudan fotoğraf çekme seçeneği sunulur.

İsteğe bağlı olarak,

- medya dosyasının açıklamasını "başlık" alanına girin
- bir tarih girin
- medya dosyasını özel olarak ayarlayın (bu, dosyayı yalnızca yeterli yetkiye sahip kullanıcıların görebilmesini sağlar)

Dosyayı yüklemek ve medya nesnesini oluşturmak için "ekle"ye tıklayın.

## Yeni bir medya dosyası ekleme ve başka bir nesneye bağlama

Gramps'te şu nesne türlerine medya nesneleri eklenebilir: kişiler, aileler, olaylar, yerler, kaynaklar ve alıntılar.

Herhangi bir nesnenin ayrıntı görünümünde sağ alttaki mavi düzenleme düğmesine tıklayın (bu düğmeyi görmüyorsanız kullanıcınızın düzenleme izinleri yoktur). "Galeri" sekmesine ve ardından mavi + düğmesine tıklayın.

Önceki bölümde açıklanan alanların aynısını sunan bir iletişim kutusu açılır. Dosyayı yüklemek, yeni bir medya nesnesi eklemek ve bunu görüntülenen nesneye bağlamak için "kaydet"e tıklayın.

## Profil resimleri

Bir kişinin galerisindeki ilk görüntü, profil resmi olarak kullanılır. Düzenleme modunda bu görüntü "Profil resmi" rozetiyle işaretlenir. Farklı bir görüntü kullanmak için galeri küçük resimlerindeki ok düğmeleriyle görüntüyü ilk konuma taşıyın veya görüntüyü oraya sürükleyin: fareyle küçük resme basıp taşıyın; dokunmatik ekranda, görüntü seçilene kadar basılı tutun.
Bir kişinin henüz medyası yoksa düzenleme modunda bunun yerine **Profil resmi ekle** yer tutucusu gösterilir. Yeni bir medya dosyası yüklemek veya mevcut bir dosyayı seçmek için buna tıklayın.

## Nesne oluştururken mevcut medya dosyalarını bağlama

Yeni bir kişi, aile, olay, yer, kaynak veya alıntı oluşturduğunuzda formda bir "Medya" bölümü bulunur. Burada bir veya daha fazla mevcut medya nesnesi seçebilirsiniz; nesneler, kaydettiğinizde yeni nesneye bağlanır.

Bir kişiyi doğum ve ölüm olaylarıyla birlikte oluşturduğunuzda, seçilen medya nesneleri yalnızca kişiye bağlanır; olaylara bağlanmaz.

## Medyalara göz atma

Medya görünümünde medya nesneleri küçük resimlerden oluşan bir galeri veya liste olarak gösterilir; yaptığınız seçim tarayıcınızda hatırlanır. Diğer [liste görünümleri](../lists/) gibi bu görünüm de sıralanabilir (tarihe göre sıralama dahil), filtrelenebilir ve medyaları toplu olarak seçip silmek için kullanılabilir.

Galerideki bir kutucuğa tıklamak, medyayı ışık kutusunda açar. Filtrelenmiş ve sıralanmış sonuçlar arasında, sayfalar boyunca ilerlemek için ok tuşlarını veya kaydırma hareketini kullanın ya da ok düğmelerine tıklayın. Işık kutusundaki **Ayrıntılar** düğmesi, medya nesnesinin sayfasını açar. Liste düzeninde bir satıra tıklamak, medya nesnesinin sayfasını doğrudan açar.

Videolar, küçük resim ve oynat düğmesiyle gösterilir. Ses ve video dosyaları medya nesnesinin sayfasında, ışık kutusunda, [blog gönderilerinde](../blog/) ve notlara gömüldüğünde oynatılabilir.

## Metin tanıma (OCR)

Sunucu yöneticisi OCR desteğini etkinleştirdiyse, medya nesnesinin ayrıntı görünümünde görüntünün altında "Metin Tanıma" düğmesi görünür.

"Metin Tanıma"ya tıklayın, görüntüde gösterilen metnin dilini seçin ve ardından "Çalıştır"a tıklayın. Görüntü [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) ile işlenir ve tanınan metin aşağıda gösterilir.

Kullanıcınızın düzenleme izinleri varsa, tanınan metni içeren yeni bir not (türü "Transkripsiyon") oluşturmak ve bu notu medya nesnesine bağlamak için "Not olarak kaydet"e tıklayın.

:::tip
OCR doğruluğu büyük ölçüde görüntü kalitesine ve seçilen dile bağlıdır. Sonuç yanlış görünüyorsa farklı bir dil deneyin – örneğin tarihî Almanca belgelerde genellikle yalın Almanca yerine Fraktur varyantının kullanılması gerekir.
:::
