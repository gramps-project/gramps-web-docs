---
title: Revizyon Geçmişi
description: Gramps Web'de aile ağacınızdaki tüm değişikliklerin geçmişini nasıl görüntüleyeceğinizi ve bunları nasıl geri alacağınızı öğrenin.
---

Revizyon geçmişi görünümü, aile ağacında yapılan tüm düzenlemeleri gösterir.

Liste görünümü, düzenlemeleri "işlemler" halinde gruplandırılmış olarak gösterir. İşlem, Gramps nesnelerine yapılan bir veya daha fazla ekleme, silme ya da değişiklik grubudur. Örneğin, baba ve anne olarak mevcut iki kişiyle yeni bir aile eklemek; bir eklenen aile nesnesi ve iki değiştirilmiş kişi nesnesi içeren bir işlem oluşturur (çünkü bu kişi nesneleri yeni aile nesnesine bağlantıyı içerir).

Bir işleme tıklamak, işlem ayrıntıları görünümünü açar. Bu görünümde, Gramps nesnesine göre yapılan tek tek eklemelerin, silmelerin ve güncellemelerin listesi yer alır.

Tek tek bir değişikliği seçmek, Gramps nesnesinin ham JSON gösteriminin açıldığı bir görünüm sunar; eklemeler ve silmeler sırasıyla yeşil ve kırmızı renkle vurgulanır. Fark görünümünün üzerindeki bir düğme, sizi doğrudan nesnenin kendi sayfasına götürür.

## Tek bir nesnenin revizyonları

Belirli bir kişinin, ailenin, olayın veya başka bir nesnenin geçmişini görmek için nesnenin sayfasını açın ve **Revizyonlar** sekmesine geçin. Bu sekmede, nesnede yapılan her değişiklik; değişiklik türü (eklendi, güncellendi veya silindi), değişikliği yapan kullanıcı ve değişiklik zamanı ile birlikte en yeniden eskiye doğru listelenir. Bir kayda tıklamak, kaydın ait olduğu işlemi açar; burada farkı inceleyebilir veya işlemi geri alabilirsiniz.

Daha eski kayıtları yüklemek için **Daha fazlasını göster** seçeneğine tıklayın; çok uzun bir geçmişe sahip nesnelerde yalnızca en son revizyonlar gösterilir. Revizyon geçmişi kaydedilmeye başlanmadan önce son kez değiştirilmiş nesnelerde sekme yalnızca son değişikliğin zamanını gösterir.

:::note
Revizyonlar sekmesi, üye ve üzeri yetkiye sahip kullanıcılar tarafından görülebilir ve Gramps Web API sürüm 3.22 veya sonraki bir sürümü gerektirir.
:::

## Bir revizyonu geri alma

İşlem ayrıntıları sayfasındaki **Geri al** düğmesi, bu işlemi tersine çevirmenizi sağlar. Bu düğmeye tıkladığınızda, geri alma işleminin sorunsuz bir şekilde gerçekleştirilip gerçekleştirilemeyeceği kontrol edilir.

**Sorunsuz geri alma** – işlemden etkilenen nesnelerin hiçbiri o zamandan beri değiştirilmemişse geri alma işlemi risksiz bir şekilde gerçekleştirilebilir. Bir onay iletişim kutusu gösterilir ve **Geri al** seçeneğine tıklamak işlemi tersine çevirir.

**Zorlama gerekli** – etkilenen bir veya daha fazla nesne daha sonraki bir işlem tarafından değiştirilmişse sorunsuz geri alma mümkün değildir. İletişim kutusu, geri almayı zorlamanın veri tutarsızlıklarına yol açabileceği konusunda uyarır; çünkü söz konusu nesnelere bağlı olan sonraki değişiklikler, temel nesneler geri alınmasına rağmen olduğu gibi korunacaktır. Daha sonra işlemi iptal edebilir veya yine de devam etmek için **Geri almayı zorla** seçeneğine tıklayabilirsiniz.

Her iki durumda da geri alma işlemi arka plan görevi olarak çalıştırılır ve bir ilerleme göstergesi görüntülenir.
