---
title: Özel kayıtlar
description: 'Gramps Web’de özel kayıtların nasıl çalıştığı: kimlerin görebileceği, kayıtların özel olarak nasıl işaretleneceği ve nelere dikkat edilmesi gerektiği.'
---

Ağaçtaki herhangi bir kayıt özel olarak işaretlenebilir. [Kullanıcı rolleri](../../install_setup/users/#user-roles) ile birlikte bu, kimin neyi göreceğini belirler.

## Kim neyi görebilir?

Gramps Web hiçbir zaman herkese açık değildir: yalnızca hesabı olan kullanıcılar herhangi bir şeyi görebilir. Gramps’te “Genel”, basitçe “özel değil” anlamına gelir; yani ağacın oturum açmış her kullanıcısı tarafından görülebilir.

| Rol | Genel kayıtlar | Özel kayıtlar |
|---|---|---|
| Konuk | görüntüleme | – |
| Üye | görüntüleme | görüntüleme |
| Katkıda bulunan | görüntüleme, ekleme | görüntüleme, ekleme |
| Düzenleyici, Sahip, Yönetici | görüntüleme, ekleme, düzenleme, silme | görüntüleme, ekleme, düzenleme, silme |

Konuklar için özel kayıtlar yoktur: bunlar sayfalardan, listelerden, arama sonuçlarından, grafiklerden, raporlardan, dışa aktarımlardan ve yapay zekâ asistanı yanıtlarından çıkarılır. Bu işlem, uygulamada öğeleri gizleyerek değil, sunucu veritabanını okurken uygulanır; dolayısıyla bir konuk özel verilere başka bir yoldan da erişemez.

Henüz onaylanmamış hesaplar ([kendi kendine kayıt](../registration/) sonrasında) hiçbir şekilde oturum açamaz.

Bu nedenle akrabalarınızın veya konuk hesabına sahip diğer kişilerin belirli bilgileri görmesini istemiyorsanız, bu bilgileri özel olarak işaretleyin. Bir ağacın tüm kullanıcıları her şeyi görebilecekse onlara üye rolünü (veya daha yüksek bir rolü) verin; bu durumda herhangi bir şeyi özel olarak işaretlemeniz gerekmez.

## Hayatta olan kişiler otomatik olarak özel değildir

Hiçbir şey otomatik olarak özel yapılmaz; hâlâ hayatta olan kişiler bile. Hayatta olan kişilerin verileri, siz onları özel olarak işaretleyene kadar konuklar tarafından görülebilir. Bu, içe aktarılan ağaçlar için de geçerlidir.

Gramps Web’de muhtemelen hayatta olan kişileri özel yapmak için:

1. Kişiler listesinde [gelişmiş filtreyi](../lists/#advanced-filter) açın ve “Muhtemelen hayatta olan kişiler” koşulunu ekleyin (bugün için tarihi boş bırakın). Filtreyi uygulayın.
2. **Seç** seçeneğine tıklayın, üstbilgideki onay kutusunu işaretleyin ve **Tümünü seç** seçeneğini belirleyin.
3. **Gizlilik** işlemini seçin ve kayıtları özel olarak işaretleyin.

“Muhtemelen hayatta” durumu, kişinin ve akrabalarının tarihlerine göre tahmin edilir. Kullanılabilir tarih bilgisi olmayan kişiler hayatta kabul edilir. Sonucu kontrol edin ve veri ekledikçe tahminin değişebileceğini unutmayın.

Bir kişiyi özel olarak işaretlemek kişiyi gizler, ancak etkinliklerini, notlarını, medyalarını veya ailelerini gizlemez; aşağıya bakın. Gramps Desktop, birçok ilgili kaydın gizlilik durumunu aynı anda ayarlamak için kullanabileceğiniz daha fazla araç sunar; bu araçları [Sync eklentisi](../../administration/sync/) ile kullanabilirsiniz.

Daha sonra ölen kişiler de otomatik olarak genel hale gelmez. Bunun gerçekleşmesini isteyip istemediğiniz size bağlıdır; birçok araştırmacı toplanan bilgileri bir süre özel tutmayı tercih eder.

## Kilit simgelerini okuma

Özel verileri görüntüleyebilen kullanıcılar, özel öğelerin yanında bir kilit görür. İki tür kilit vardır:

- **Dolu kilit** – kaydın kendisi özeldir. Örneğin bir kişinin sayfasında, bir etkinliğin yanındaki dolu kilit etkinliğin özel olduğu, bir çocuğun yanındaki dolu kilit ise çocuğun özel olduğu anlamına gelir.
- **Çerçeveli kilit** – yalnızca *bağlantı* özeldir; bağlantının yönlendirdiği kayıt özel değildir. Örneğin, bir kişinin bir etkinliğe olan bağlantısı özel olabilirken etkinliğin kendisi genel olabilir. Bu durumda etkinlik, o kişinin sayfasında gizlenir; ancak diğer katılımcıların sayfalarında veya etkinlik listesinde olduğu gibi başka yerlerde görünmeye devam eder.

Hem kayıt hem de bağlantısı özelse dolu kilit gösterilir.

Aynı ayrım çocuklar (çocuğun kendisi veya çocuğun aileye bağlantısı), ilişkilendirmeler, bir kaynağın depo bağlantıları ve galerideki medyalar için de geçerlidir. Adlar, öznitelikler, adresler ve URL’ler kendi kayıtlarına aittir ve yalnızca dolu kilide sahiptir.

## Bir şeyi özel yapma

Gizlilik durumunu değiştirmek için düzenleme izinlerine sahip olmanız gerekir.

- **Bir kaydın tamamı**: Sayfasını açın, düzenleme moduna geçin ve araç çubuğundaki kilit düğmesine tıklayın.
- **Bir kaydın bir bölümü** – alternatif ad, öznitelik, adres, URL, ilişkilendirme, çocuk bağlantısı veya depo bağlantısı: Bu öğenin düzenleme iletişim kutusunu açın ve **Özel** anahtarını etkinleştirin. Birincil adın anahtarı yoktur; aksi takdirde kişi “Özel” olarak görünürdü.
- **Bir kişinin veya ailenin sayfasındaki bir etkinlik**: Etkinliğin düzenleme iletişim kutusunda etkinliğin kendisi için bir gizlilik anahtarı bulunur. Etkinlik başka kişilerle paylaşılıyorsa, tümü için özel olduğundan, ancak **Herkes için düzenle** seçeneğinden sonra düzenlenebilir hale gelir.
- **Bir kişinin bir etkinliğe olan bağlantısı**: Etkinlik sayfasında katılımcının satırını düzenleme modunda açın. Buradaki gizlilik anahtarı yalnızca bu katılımcının bağlantısına uygulanır; bu nedenle etkinlik diğer katılımcılar için görünür kalır.
- **Galerideki bir medya nesnesi**: Düzenleme modunda kutucuğun köşesindeki kilide tıklayın.
- **Aynı anda birçok kayıt**: Bunları bir listede seçin ve **Gizlilik** işlemini kullanın; [Listeler](../lists/#tags-and-privacy) bölümüne bakın.

Bir listedeki hangi kayıtların özel olduğunu kontrol etmek için listenin sütun seçicisinde **Gizlilik** sütununu etkinleştirin.

## Dikkat edilmesi gerekenler

- Bir kaydı özel yapmak, bağlantı verdiği kayıtları özel yapmaz. Bir kişi özelse etkinlikleri, ait olduğu aileler ve ona eklenmiş notlar, kendileri özel olmadıkça görünür olmaya devam eder. İlgili kayıtları kontrol etmek için gelişmiş filtreyi veya **Gizlilik** sütununu kullanın.
- Bir aileyi veya etkinliği özel yapmak onu gizler, ancak içindeki kişileri gizlemez.
- [DNA eşleşmeleri ve Y-DNA verileri](../dna-matches/#private-matches), iletişim kutularında kendilerine ait **Özel** anahtarlarına sahiptir.
- Özel verileri görüntüleyemeyen bir kullanıcı tarafından oluşturulan dışa aktarımlar ve medya arşivleri, özel kayıt veya dosya içermez.
- Gizlilik bir Gramps özelliğidir; bu nedenle Gramps Desktop’ta özel olarak işaretlenen kayıtlar Gramps Web’de de özeldir ve bunun tersi de geçerlidir.
