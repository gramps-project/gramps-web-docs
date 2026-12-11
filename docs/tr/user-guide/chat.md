---
title: AI Asistanını Kullanma
description: Gramps Web AI asistanına aile ağacınız veya Gramps Web hakkında nasıl soru soracağınız ve değişiklik önermesini nasıl sağlayacağınız.
---

Gramps Web'deki **Asistan** görünümü (kurulumunuzda etkinleştirilmişse), aile ağacınız ve Gramps Web'in nasıl kullanılacağı hakkında soruları yanıtlayan bir AI asistanına erişim sağlar.

:::caution
Her AI asistanında olduğu gibi yanıtlar yanlış olabilir. Dayandığı kayıtları kontrol etmek için yanıttaki bağlantıları kullanın.
:::

## Nasıl çalışır?

Asistan ağacınızı önceden bilmez. Bir soruyu yanıtlamak için büyük dil modeli, tıpkı sizin yapacağınız gibi ihtiyaç duyduğu kayıtları arar:

- ağacı [tam metin araması](../search/) ile arar,
- kişileri, olayları ve aileleri adlar, tarihler, yerler veya çocuk sayısı gibi ölçütlere göre filtreler,
- bir kişinin atalarını, torunlarını ve diğer akrabalarını, aralarındaki ilişkiyle birlikte bulur,
- kişilerin, ailelerin, olayların, yerlerin ve notların eksiksiz kayıtlarını okur.

Ardından bulduğu kayıtlara bağlantılar vererek yanıtlar. Çalışırken kullandığı araçlar gösterilir; böylece süreci takip edebilirsiniz. Daha uzun süren sorular arka planda çalışır; başka bir yere gidebilir ve geri dönebilirsiniz.

Asistan, aileniz hakkındaki soruları dil modelinin genel bilgisinden değil, yalnızca ağacınızdan yanıtlar; bu, tanınmış kişiler için bile geçerlidir. Ağaçta bir şey kayıtlı değilse, örneğin bir notta bulduğu ilgili bilgilerden bahsederek bunu söyler. Yalnızca görme izniniz olanları görür: özel kayıtları görüntüleyemeyen kullanıcılar için bu kayıtlara ait bağlantılar düz metin olarak gösterilir.

Takip soruları, aynı konuşmadaki önceki soruların bağlamını korur; böylece bir kişi hakkında soru sorduktan sonra "Peki ne zaman öldü?" diye sorabilirsiniz.

## Neler sorabilirsiniz?

- **Kişiler hakkında bilgiler**: "Mary Smith ne zaman doğdu?" veya "John Doe'nun çocuklarının adları nelerdir?"
- **Akrabalar**: "Jane Smith'in büyükanne ve büyükbabaları kimlerdir?" veya "Johann Meyer'in Amerika'ya göç eden torunları hangileridir?"
- **Ölçütlerle aramalar**: "1850'den sonra Londra'da kim doğdu?", "1920 ile 1950 arasındaki evlilikleri listele" veya "Hangi çiftlerin beş ya da daha fazla çocuğu vardı?"
- **Yerler**: "Paris'te hangi olaylar gerçekleşti?" veya "Danimarka'da kim doğdu?" – daha büyük bir yerin içindeki yerler de dahil edilir.
- **Notlar**: "Meyer ailesinin çiftliği hakkında notlarda ne yazıyor?"

"En yaygın ilk ad nedir?" gibi ağacın tamamını aynı anda gerektiren sorular daha az iyi sonuç verir; çünkü asistan her aramada yalnızca sınırlı sayıda kayıt görür.

## Gramps Web hakkında sorular

Gramps Web'de bir işlemin nasıl yapılacağını da sorabilirsiniz; örneğin "İki kişiyi nasıl birleştiririm?" veya "Bir kişiyi nasıl özel yapabilirim?" gibi. Bu tür sorular için asistan ağacınız yerine bu belgeleri okur ve yanıtının dayandığı sayfaya bağlantı verir. Ayrıca bir özelliğin sahip olmadığınız bir rolü gerektirmesi veya sunucu yöneticisi tarafından etkinleştirilmesi gerekmesi durumunda sizi bilgilendirir. Sunucu yöneticisi bu özelliği kapatmadığı sürece çalışır.

## Görüntüler hakkında soru sorma

Sunucu yöneticisi etkinleştirmişse istemde görüntü eklemek için bir düğme bulunur. Ayrıca bir görüntüyü isteme yapıştırabilir veya görüntü dosyalarını istemin üzerine bırakabilirsiniz. Bir soruya en fazla dört görüntü eklenebilir; örneğin "Bu kayıtta kimden bahsediliyor ve ağacımda yer alıyor mu?" diye sormak için bir kilise kaydının taranmış görüntüsünü ekleyebilirsiniz.

Görüntüler yalnızca eklendikleri soruyla birlikte gönderilir. Takip soruları asistanın görüntüler hakkında söylediklerine başvurabilir, ancak görüntülerin kendisine başvuramaz; bu nedenle gerekirse görüntüleri yeniden ekleyin. Ağacınızda AI kullanımıyla ilgili bir sınır varsa her görüntü ek bir soru sayılır.

## Asistanın ağacınızı değiştirmesine izin verme

Sunucu yöneticisi etkinleştirmişse düzenleyiciler, sahipler ve yöneticiler asistandan ağacı değiştirmesini isteyebilir; örneğin "Johann Meyer için 3 Mayıs 1802'de St. Mary's'de bir vaftiz ekle" veya "Anna Smith'in doğum yılını düzelt, 1871 olmalı" gibi.

Asistan hiçbir şeyi kendi başına değiştirmez. Ekleyeceği, düzenleyeceği veya sileceği her kaydı; eski değerlerin üstü çizilmiş ve yeni değerlerin vurgulanmış olduğu bir **Önerilen değişiklikler** kartında listeler. **Uygula** düğmesine tıklayana kadar hiçbir işlem gerçekleşmez. Değişiklikler tek adımda yapılır ve görünen mesajdan veya [revizyon geçmişinden](../revisions/) diğer tüm düzenlemeler gibi geri alınabilir.

Uygulamadan önce öneriyi dikkatlice kontrol edin; özellikle asistanın doğru kişiyi seçtiğinden ve ağacınızda biraz farklı bir adla zaten var olan yeni bir kaydı (örneğin bir yer veya kaynak) eklemediğinden emin olun. Bir öneri tam olarak doğru değilse neyin değiştirilmesi gerektiğini belirtin; asistan yeniden öneride bulunur.

Bir öneri uygulandıktan sonra, aynı konuşmadaki daha eski öneriler artık uygulanamaz; çünkü bunlar ağacın önceki durumuna göre hazırlanmıştır. Etkilenen kayıtlardan biri bu arada değiştirilirse de aynı durum gerçekleşir.

## Soru sorma ipuçları

- **Kişilerin adlarını belirtin.** Asistan sizin kim olduğunuzu veya ana kişinizin kim olduğunu bilmez; bu nedenle "büyükannem" yerine "Anna Smith'in büyükannesi (1950 doğumlu)" hakkında soru sorun. Gramps kimliklerini de kullanabilirsiniz; örneğin "I0042'nin çocukları".
- Adlar yaygın olduğunda **belirli olun**: "1850'de Boston'da doğan John Smith ne zaman evlendi?" sorusu, "John Smith ne zaman evlendi?" sorusundan daha iyidir.
- **Kendi dilinizi kullanın.** Kendi dilinizde soru sorabilir ve aynı dilde yanıt alabilirsiniz.
- Bir yanıt eksik görünüyorsa **soruyu farklı şekilde yeniden sorun**; örneğin ilgilendiğiniz yeri veya zaman aralığını belirterek.

:::tip
İşe yarayan ve yaramayan şeylerle ilgili deneyiminizi toplulukla paylaşın.
:::
