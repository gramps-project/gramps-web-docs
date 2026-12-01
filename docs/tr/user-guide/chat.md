---
title: Yapay Zekâ Asistanını Kullanma
description: Gramps Web yapay zekâ asistanına aile ağacınız hakkında nasıl soru soracağınızı ve değişiklikler önermesini nasıl sağlayacağınızı öğrenin.
---

Gramps Web'deki **Asistan** görünümü (kurulumunuzda etkinleştirilmişse), aile ağacınız hakkındaki soruları yanıtlayan bir yapay zekâ asistanına erişim sağlar.

:::caution
Her yapay zekâ asistanında olduğu gibi yanıtlar yanlış olabilir. Dayandığı kayıtları kontrol etmek için yanıttaki bağlantıları kullanın.
:::

## Nasıl çalışır?

Asistan ağacınızı önceden bilmez. Bir soruyu yanıtlamak için büyük bir dil modeli, tıpkı sizin yapacağınız gibi ihtiyaç duyduğu kayıtları arar:

- ağacı [tam metin araması](../search/) ile arar,
- kişileri, olayları ve aileleri adlar, tarihler, yerler veya çocuk sayısı gibi ölçütlere göre filtreler,
- bir kişinin atalarını, soyundan gelenleri ve diğer akrabalarını, aralarındaki ilişkiyle birlikte bulur,
- kişilerin, ailelerin, olayların, yerlerin ve notların kayıtlarını eksiksiz olarak okur.

Daha sonra bulduğu kayıtlara dayanarak, bunlara bağlantılar vererek yanıtlar. Çalışırken kullandığı araçlar gösterilir; böylece süreci takip edebilirsiniz. Daha uzun süren sorular arka planda çalışır – başka bir yere gidebilir ve daha sonra geri dönebilirsiniz.

Asistan, genel dil modeli bilgisinden değil, yalnızca ağacınızdan yanıt verir – tanınmış kişiler hakkında bile. Ağaçta bir şey kayıtlı değilse bunu belirtir ve örneğin bir notta bulduğu ilgili bilgilerden bahseder. Yalnızca görme izniniz olanları görür: özel kayıtların bağlantıları, bunları görüntüleyemeyen kullanıcılar için düz metin olarak gösterilir.

Takip soruları, aynı konuşmada önceki soruların bağlamını korur; böylece bir kişi hakkında soru sorduktan sonra "Peki ne zaman öldü?" diye sorabilirsiniz.

## Neler sorabilirsiniz?

- **Kişiler hakkında bilgiler**: "Mary Smith ne zaman doğdu?" veya "John Doe'nun çocuklarının adları nelerdir?"
- **Akrabalar**: "Jane Smith'in büyükanne ve büyükbabaları kimlerdir?" veya "Johann Meyer'in Amerika'ya göç eden soyundan gelenleri kimlerdir?"
- **Ölçütlerle aramalar**: "1850'den sonra Londra'da kim doğdu?", "1920 ile 1950 arasındaki evlilikleri listele" veya "Hangi çiftlerin beş ya da daha fazla çocuğu vardı?"
- **Yerler**: "Paris'te hangi olaylar gerçekleşti?" veya "Danimarka'da kim doğdu?" – daha büyük bir yerin içindeki yerler de dahil edilir.
- **Notlar**: "Meyer ailesinin çiftliği hakkında notlarda ne yazıyor?"

"En yaygın ilk ad nedir?" gibi tüm ağacı aynı anda gerektiren sorular daha az başarılı sonuç verir; çünkü asistan her aramada yalnızca sınırlı sayıda kayıt görür.

## Görseller hakkında soru sorma

Sunucu yöneticisi bu özelliği etkinleştirdiyse istemde görsel eklemek için bir düğme bulunur. Ayrıca bir görseli isteme yapıştırabilir veya görsel dosyalarını istemin üzerine bırakabilirsiniz. Bir soruya en fazla dört görsel eklenebilir; örneğin "Bu kayıtta kimden bahsediliyor ve bu kişi ağacımda var mı?" diye sormak için bir kilise kaydının taranmış görüntüsünü ekleyebilirsiniz.

Görseller yalnızca eklendikleri soruyla birlikte gönderilir. Takip soruları, asistanın görseller hakkında söylediklerine atıfta bulunabilir; ancak görsellerin kendisine atıfta bulunamaz. Bu nedenle gerekirse görselleri yeniden ekleyin. Ağacınızda yapay zekâ kullanımı için bir sınır varsa her görsel ek bir soru olarak sayılır.

## Asistanın ağacınızı değiştirmesine izin verme

Sunucu yöneticisi bu özelliği etkinleştirdiyse düzenleyiciler, sahipler ve yöneticiler asistandan ağacı değiştirmesini isteyebilir; örneğin "Johann Meyer için 3 Mayıs 1802'de St. Mary's'de bir vaftiz ekle" veya "Anna Smith'in doğum yılını düzelt, 1871 olmalı" diyebilirsiniz.

Asistan hiçbir şeyi kendi başına değiştirmez. Ekleyeceği, düzenleyeceği veya sileceği her kaydı; eski değerleri üstü çizili ve yeni değerleri vurgulanmış şekilde listeleyen **Önerilen değişiklikler** kartıyla yanıt verir. Siz **Uygula** düğmesine tıklayana kadar hiçbir işlem gerçekleşmez. Değişiklikler daha sonra tek adımda yapılır; görünen mesajdan veya [revizyon geçmişinden](../revisions/) diğer düzenlemelerde olduğu gibi bu işlemi geri alabilirsiniz.

Bir öneriyi uygulamadan önce dikkatlice kontrol edin – özellikle asistanın doğru kişiyi seçtiğinden ve ağacınızda biraz farklı bir adla zaten var olan yeni bir kaydı (örneğin bir yer veya kaynak) eklemediğinden emin olun. Bir öneri tam olarak doğru değilse neyin değiştirilmesi gerektiğini söyleyin; asistan yeniden öneride bulunur.

Bir öneri uygulandıktan sonra aynı konuşmadaki daha eski öneriler artık uygulanamaz; çünkü bunlar ağacın önceki durumuna göre oluşturulmuştur. Etkilenen kayıtlardan biri bu sırada değiştirilmişse de aynı durum geçerlidir.

## Soru sorma ipuçları

- **Kişilerin adlarını belirtin.** Asistan sizin kim olduğunuzu veya ana kişinizin kim olduğunu bilmez. Bu nedenle "büyükannem" yerine "1950 doğumlu Anna Smith'in büyükannesi" hakkında soru sorun. Gramps kimliklerini de kullanabilirsiniz; örneğin "I0042'nin çocukları".
- **Adlar yaygın olduğunda** spesifik olun: "1850'de Boston'da doğan John Smith ne zaman evlendi?" sorusu, "John Smith ne zaman evlendi?" sorusundan daha iyidir.
- **Kendi dilinizi kullanın.** Kendi dilinizde soru sorabilir ve yanıtları aynı dilde alabilirsiniz.
- **Yanıt eksik görünüyorsa farklı şekilde yeniden sorun** – örneğin ilgilendiğiniz yeri veya zaman aralığını belirterek.

:::tip
İşe yarayan ve yaramayan şeylerle ilgili deneyiminizi toplulukla paylaşın.
:::
