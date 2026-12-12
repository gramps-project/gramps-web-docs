---
title: Revizyon Geçmişi
description: Gramps Web'de aile ağacınızdaki tüm değişikliklerin geçmişini nasıl görüntüleyeceğiniz ve bunları nasıl geri alacağınız.
---

Revizyon geçmişi görünümü, aile ağacında yapılan tüm düzenlemeleri gösterir.

Liste görünümü, düzenlemeleri "işlemler" şeklinde gruplandırarak gösterir. İşlem, Gramps nesnelerine yapılan bir veya daha fazla ekleme, silme ya da değişiklikten oluşan bir gruptur. Örneğin, baba ve anne olarak iki mevcut kişiyle yeni bir aile eklemek; bir eklenmiş aile nesnesi ve iki değiştirilmiş kişi nesnesi içeren bir işlem oluşturur (çünkü bu kişi nesneleri yeni aile nesnesine olan bağlantıyı içerir).

Liste tarihe ve kullanıcıya göre filtrelenebilir. Kullanıcı filtresi yalnızca en az iki kullanıcı değişiklik yaptıktan sonra görünür ve Gramps Web API 3.27 veya sonraki bir sürümünü gerektirir.

Bir işleme tıklamak işlem ayrıntıları görünümünü açar. Bu görünüm, Gramps nesnesine göre yapılan tek tek ekleme, silme ve güncellemelerin listesini içerir.

Tek bir değişikliği seçtiğinizde değiştirilen alanlar gösterilir. Altındaki **JSON**, eklemeler yeşil, silmeler kırmızı renkle vurgulanmış şekilde nesnenin ham JSON gösterimini sunar. Değişikliklerin üstündeki bir düğme sizi doğrudan nesnenin kendi sayfasına götürür.

## Tek bir nesnenin revizyonları

Belirli bir kişinin, ailenin, olayın veya başka bir nesnenin geçmişini görmek için nesnenin sayfasını açın ve **Revizyonlar** sekmesine geçin. Bu sekme, nesnede yapılan tüm değişiklikleri en yeniden eskiye doğru listeler; değişiklik türünü (eklendi, güncellendi veya silindi), değişikliği yapan kullanıcıyı ve değişikliğin ne zaman yapıldığını gösterir. Bir girdiye tıklamak, girdinin ait olduğu işlemi açar; burada farkı inceleyebilir veya işlemi geri alabilirsiniz.

Daha eski girdileri yüklemek için **Daha fazlasını göster** seçeneğine tıklayın; geçmişi çok uzun olan nesnelerde yalnızca en güncel revizyonlar gösterilir. Revizyon geçmişi kaydedilmeye başlanmadan önce en son değiştirilen nesnelerde sekme yalnızca son değişikliğin zamanını gösterir.

:::note
Revizyonlar sekmesi üyelere ve üzeri yetkiye sahip kullanıcılara görünür ve Gramps Web API sürüm 3.22 veya sonraki bir sürümünü gerektirir.
:::

## Bir revizyonu geri alma

İşlem ayrıntıları sayfasındaki **Geri al** düğmesi, bu işlemi tersine çevirmenizi sağlar. Bu düğmeye tıkladığınızda, geri alma işleminin sorunsuz biçimde gerçekleştirilip gerçekleştirilemeyeceği kontrol edilir.

**Sorunsuz geri alma** – işlemden etkilenen nesnelerin hiçbiri o zamandan beri değiştirilmemişse geri alma işlemi risksiz şekilde gerçekleştirilebilir. Bir onay iletişim kutusu gösterilir ve **Geri al** düğmesine tıklamak işlemi tersine çevirir.

**Zorla geri alma gerekli** – etkilenen nesnelerden biri veya daha fazlası sonraki bir işlem tarafından değiştirilmişse sorunsuz geri alma mümkün değildir. İletişim kutusu, geri almanın zorlanmasının veri tutarsızlıklarına yol açabileceği konusunda sizi uyarır; çünkü söz konusu nesnelere bağlı sonraki değişiklikler, temel nesneler geri alınmasına rağmen olduğu gibi korunacaktır. Ardından işlemi iptal edebilir veya yine de devam etmek için **Geri almayı zorla** düğmesine tıklayabilirsiniz.

Her iki durumda da geri alma işlemi bir arka plan görevi olarak çalışır ve bir ilerleme göstergesi görüntülenir.
