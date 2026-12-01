---
title: Gramps Web Kurulumu / Ayarlanması
description: 'Gramps Web edinme yöntemini seçme: kendi donanımınızda veya bulutta kendi sunucunuzu barındırma ya da barındırılan bir örneğe kaydolma.'
---

Bu bölümde Gramps Web kurulumu ve ayarlanmasının yanı sıra, kullanmaya başlamaya yönelik diğer seçenekler ele alınmaktadır.

## Gramps Web ile çalışmaya başlama

Gramps Web, bir sunucuda çalışan ve web tarayıcısı üzerinden erişilen bir web uygulamasıdır. Kimliği doğrulanmış kullanıcıların internet üzerinden erişebilmesi için tasarlanmıştır.

Soy araştırması verileriniz için Gramps Web kullanmak istiyorsanız aşağıdaki seçeneklerden birini seçmeniz gerekir:

1. Kendi donanımınızda kendi sunucunuzu barındırma
2. Bulutta kendi sunucunuzu barındırma
3. Barındırılan bir örneğe kaydolma

İlk seçenek size en yüksek esnekliği ve denetimi sağlasa da teknik açıdan zorlayıcı olabilir.

:::tip
Gramps Web'in temel ilkelerinden biri, kullanıcıların kendi verileri üzerindeki denetimi her zaman ellerinde tutmasını sağlamaktır; bu nedenle verileri bir örnekten diğerine taşımak kolaydır. Seçeneklerden birini seçtikten sonra sağlayıcıya bağımlı kalma konusunda endişelenmeyin!
:::

## Kendi donanımınızda kendi sunucunuzu barındırma

Gramps Web'i kendi sunucunuzda barındırmanın en kolay yolu Docker Compose kullanmaktır. ARM mimarisi için de Docker imajları sağlıyoruz; böylece Gramps Web'i bodrumunuzdaki bir Raspberry Pi üzerinde çalıştırabilirsiniz.

Kurulum talimatları için [Docker ile dağıtım](../deployment/) sayfasına bakın.


## Bulutta kendi sunucunuzu barındırma

Gramps Web'i kurmak, diğer basit web uygulamalarına göre daha zor olabilir ve sıradan "paylaşımlı barındırma" sağlayıcılarıyla uyumlu değildir. Bir sanal sunucuya kaydolup Gramps Web'i [manuel olarak](../deployment/) kurabilirsiniz.

Daha basit bir seçenek, önceden kurulmuş bir bulut imajı kullanmaktır. Buna örnek olarak [DigitalOcean 1 tıklamalı uygulamamız](../digital_ocean/) verilebilir.

## Barındırılan bir örneğe kaydolma

Barındırılan bir Gramps Web, hiçbir kurulum veya yapılandırma gerektirmediği için Gramps Web'i kullanmaya başlamanın en kolay yoludur.

Aşağıda Gramps Web için özel barındırma sağlayıcılarının bir listesi bulunmaktadır (Gramps açık kaynak topluluğu bu hizmetlerden sorumlu değildir):

- Grampshub ([www.grampshub.com](https://www.grampshub.com)), Gramps Web'in ana katkıda bulunanlarından biri tarafından sunulmaktadır

Gramps Web için barındırılan bir seçenek kullanıyorsanız bu bölümün geri kalanını atlayabilir ve doğrudan [Yönetim](../../administration/admin/) bölümüne geçebilirsiniz.
