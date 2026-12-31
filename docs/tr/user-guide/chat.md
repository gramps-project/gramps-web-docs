---
title: Yapay Zekâ Asistanını Kullanma
description: Gramps Web yapay zekâ asistanına aile ağacınız veya Gramps Web hakkında nasıl soru soracağınız ve değişiklik önermesini nasıl sağlayacağınız.
---

Gramps Web'deki **Asistan** görünümü (kurulumunuzda etkinleştirilmişse), aile ağacınız ve Gramps Web'in nasıl kullanılacağı hakkında soruları yanıtlayan bir yapay zekâ asistanına erişim sağlar.

:::caution
Her yapay zekâ asistanında olduğu gibi yanıtlar hatalı olabilir. Dayandığı kayıtları kontrol etmek için yanıttaki bağlantıları kullanın.
:::

## Nasıl çalışır?

Asistan ağacınızı önceden bilmez. Bir soruyu yanıtlamak için büyük bir dil modeli, tıpkı sizin yapacağınız gibi ihtiyaç duyduğu kayıtları arar:

- ağacı [tam metin araması](../search/) ile arar,
- kişi, olay ve aileleri adlar, tarihler, yerler veya çocuk sayısı gibi ölçütlere göre filtreler,
- bir kişinin atalarını, soyundan gelenlerini ve diğer akrabalarını, aralarındaki ilişkiyle birlikte bulur,
- kişi, aile, olay, yer ve notların eksiksiz kayıtlarını okur.

Ardından bulduğu kayıtlara bağlantılar vererek yanıtlar. Çalışırken kullandığı araçlar gösterilir; böylece süreci takip edebilirsiniz. Daha uzun süren sorular arka planda çalışır; başka bir yere gidip geri dönebilirsiniz.

Asistan, aileniz hakkındaki soruları genel dil modeli bilgisinden değil, yalnızca ağacınızdan yanıtlar; bu, tanınmış kişiler için bile geçerlidir. Ağaçta bir şey kayıtlı değilse bunu belirtir ve örneğin bir notta bulduğu ilgili bilgilerden söz eder. Yalnızca görme izniniz olanları görür: özel kayıtları görüntüleyemeyen kullanıcılar için bu kayıtlara bağlantılar düz metin olarak gösterilir.

Takip soruları, aynı görüşmedeki önceki soruların bağlamını korur; böylece bir kişi hakkında soru sorduktan sonra "Peki ne zaman öldü?" diye sorabilirsiniz.

## Neler sorabilirsiniz?

- **Kişiler hakkında bilgiler**: "Mary Smith ne zaman doğdu?" veya "John Doe'nun çocuklarının adları nelerdir?"
- **Akrabalar**: "Jane Smith'in büyükanne ve büyükbabaları kimlerdir?" veya "Johann Meyer'in Amerika'ya göç eden hangi soyundan gelenleri var?"
- **Ölçütlü aramalar**: "1850'den sonra Londra'da kim doğdu?", "1920 ile 1950 arasındaki evlilikleri listele" veya "Hangi çiftlerin beş ya da daha fazla çocuğu oldu?"
- **Yerler**: "Paris'te hangi olaylar gerçekleşti?" veya "Danimarka'da kim doğdu?" – daha büyük bir yerin içindeki yerler de dahil edilir.
- **Notlar**: "Meyer ailesinin çiftliği hakkında notlarda ne yazıyor?"

"En yaygın ilk ad nedir?" gibi aynı anda tüm ağacı gerektiren sorular daha az başarılı olur; çünkü asistan her aramada yalnızca sınırlı sayıda kayıt görür.

## Gramps Web hakkında sorular

Gramps Web'de bir işlemin nasıl yapılacağını da sorabilirsiniz; örneğin "İki kişiyi nasıl birleştiririm?" veya "Bir kişiyi nasıl özel yapabilirim?" Bu tür sorular için asistan ağacınız yerine bu belgeleri okur ve yanıtının dayandığı sayfanın bağlantısını verir. Ayrıca bir özelliğin sahip olmadığınız bir rolü gerektirmesi veya sunucu yöneticisi tarafından etkinleştirilmesi gerektiğini de bildirir. Bu özellik, sunucu yöneticisi tarafından kapatılmadığı sürece çalışır.

## Görseller hakkında soru sorma

Sunucu yöneticisi etkinleştirdiyse istemde görsel eklemek için bir düğme bulunur. Ayrıca bir görseli isteme yapıştırabilir veya görsel dosyalarını istemin üzerine bırakabilirsiniz. Bir soruya en fazla dört görsel eklenebilir; örneğin "Bu kayıtta kimden bahsediliyor ve ağacımda yer alıyor mu?" diye sormak için bir kilise kaydının taranmış görüntüsünü ekleyebilirsiniz.

Görseller yalnızca eklendikleri soruyla birlikte gönderilir. Takip soruları asistanın görseller hakkında söylediklerine atıfta bulunabilir, ancak görsellerin kendisine atıfta bulunamaz; bu nedenle gerekirse görselleri yeniden ekleyin. Ağacınızda yapay zekâ kullanımı için bir sınır varsa her görsel ek bir soru olarak sayılır.

## Asistanın ağacınızı değiştirmesine izin verme

Sunucu yöneticisi etkinleştirdiyse editörler, sahipler ve yöneticiler asistandan ağacı değiştirmesini isteyebilir; örneğin "Johann Meyer'e 3 Mayıs 1802'de St. Mary's'de bir vaftiz ekle" veya "Anna Smith'in doğum yılını düzelt, 1871 olmalı".

Asistan hiçbir şeyi kendi başına değiştirmez. Ekleyeceği, düzenleyeceği veya sileceği her kaydı listeleyen bir **Önerilen değişiklikler** kartıyla yanıt verir; eski değerlerin üzeri çizilir ve yeni değerler vurgulanır. Siz **Uygula**'ya tıklayana kadar hiçbir işlem gerçekleşmez. Ardından değişiklikler tek adımda yapılır; görünen mesajdan veya [revizyon geçmişinden](../revisions/) diğer düzenlemelerde olduğu gibi geri alabilirsiniz.

Bir öneriyi uygulamadan önce dikkatlice kontrol edin; özellikle asistanın doğru kişiyi seçtiğinden ve ağacınızda biraz farklı bir adla zaten var olan yeni bir kayıt (örneğin bir yer veya kaynak) eklemediğinden emin olun. Bir öneri tam olarak doğru değilse neyin değiştirilmesi gerektiğini söyleyin; asistan yeniden öneride bulunur.

Bir öneri uygulandıktan sonra, aynı görüşmedeki daha eski öneriler artık uygulanamaz; çünkü bunlar ağacın önceki durumuna göre oluşturulmuştur. Etkilenen kayıtlardan biri bu sırada değiştirilirse de aynı durum gerçekleşir.

## Soru sormaya ilişkin ipuçları

- **Kişilerin adını belirtin.** Ağaç sahibi [hesabınızı ağaçtaki bir kişiye bağladıysa](../../administration/users/#edit-a-user) (Gramps Web API 3.27 veya üzeri), "büyükannem" hakkında soru sorabilirsiniz. Aksi takdirde, bir Ana Kişi seçmiş olsanız bile asistanın sizin kim olduğunuzu bilmesi mümkün değildir; bu nedenle "Anna Smith'in (1950 doğumlu) büyükannesi" hakkında sorun. Gramps kimliklerini de kullanabilirsiniz; örneğin "I0042'nin çocukları".
- **Adlar yaygın olduğunda** spesifik olun: "1850'de Boston'da doğan John Smith ne zaman evlendi?" sorusu, "John Smith ne zaman evlendi?" sorusundan daha iyidir.
- **Dilinizde soru sorun.** Kendi dilinizde soru sorabilir ve yanıtları aynı dilde alabilirsiniz.
- Bir yanıt eksik görünüyorsa **soruyu farklı şekilde yeniden sorun**; örneğin ilgilendiğiniz yeri veya zaman aralığını belirterek.

:::tip
İşe yarayan ve yaramayan şeylerle ilgili deneyiminizi toplulukla paylaşın.
:::
