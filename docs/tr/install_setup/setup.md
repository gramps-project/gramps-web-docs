---
title: Gramps Web Kurulumu / Ayarlanması
description: 'Gramps Web edinme yöntemi nasıl seçilir: barındırılan bir örneğe kaydolma veya kendi donanımınızda ya da bulutta kendi sunucunuzda barındırma.'
---

Bu bölümde Gramps Web'in kurulumu ve ayarlanmasının yanı sıra başlamak için diğer seçenekler ele alınmaktadır.

## Gramps Web ile çalışmaya başlama

Gramps Web, bir sunucuda çalışan ve web tarayıcısı üzerinden erişilen bir web uygulamasıdır. Kimliği doğrulanmış kullanıcıların internet üzerinden erişebilmesi amaçlanmıştır.

Soy araştırması verileriniz için Gramps Web'i kullanmak istiyorsanız aşağıdaki seçeneklerden birini seçmeniz gerekir:

| Seçenek | Teknik kurulum | Kimler için uygun |
|--------|-----------------|--------------|
| [Barındırılan bir örneğe kaydolun](#sign-up-for-a-hosted-instance) | Yok | Sunucu çalıştırmadan hemen başlamak isteyen herkes |
| [Bulutta kendi sunucunuzda barındırın](#self-host-in-the-cloud) | Bir miktar | Kendi sunucusunu isteyen, ancak kendi donanımını istemeyen kullanıcılar |
| [Kendi donanımınızda barındırın](#self-host-on-your-own-hardware) | En fazla | Maksimum esneklik ve denetim isteyen, Docker'a aşina kullanıcılar |

Tüm seçenekler aynı açık kaynaklı yazılımı çalıştırır – ücretli bir sürüm yoktur.

:::tip
Gramps Web'in temel ilkelerinden biri, kullanıcıların kendi verileri üzerinde her zaman denetim sahibi olmasını sağlamaktır; bu nedenle verileri bir örnekten diğerine taşımak kolaydır. Seçeneklerden birini seçtikten sonra sağlayıcıya bağımlı kalma konusunda endişelenmeyin!
:::

## Barındırılan bir örneğe kaydolun

Barındırılan Gramps Web, herhangi bir kurulum veya yapılandırma gerektirmediğinden Gramps Web'i kullanmaya başlamanın en kolay yoludur.
Sağlayıcı sunucuyu çalıştırır, güncellemeleri yükler ve yedeklemeleri yapar; sizin yalnızca bir web tarayıcısına ihtiyacınız vardır.

Barındırılan Gramps Web örnekleri, Gramps Web'in baş geliştiricisi David Straub tarafından işletilen ücretli bir barındırma hizmeti olan [Grampshub](https://www.grampshub.com) tarafından sunulmaktadır.
Grampshub, projenin altyapısının bazı bölümlerini finanse eder ve geliştirilmesine katkıda bulunur; bkz. [Grampshub Gramps Web'i nasıl destekliyor](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html).
Gramps açık kaynak topluluğu, bu hizmetlerin sorumluluğunu üstlenmez.

Gramps Web için barındırılan bir seçeneği kullanıyorsanız bu bölümün geri kalanını atlayabilir ve doğrudan [Yönetim](../../administration/admin/) bölümüne geçebilirsiniz.

## Bulutta kendi sunucunuzda barındırın

Gramps Web'i kendi bulut sunucunuzda çalıştırmanın en kolay yolu, [DigitalOcean 1 tıklamalı uygulamamız](../digital_ocean/) gibi önceden yüklenmiş bir bulut imajıdır.
Bu seçenek sunucuyu sizin için kurar, ancak güncellemelerden ve yedeklemelerden siz sorumlusunuz.

Alternatif olarak herhangi bir sanal sunucuyu kiralayabilir ve [Docker ile dağıtım](../deployment/) bölümünde açıklandığı gibi Gramps Web'i Docker Compose ile yükleyebilirsiniz.

:::note
Gramps Web kendi sunucusunda çalışır ve web siteleri için sunulan sıradan "paylaşımlı barındırma" teklifleriyle uyumlu değildir.
:::

## Kendi donanımınızda barındırın

Gramps Web, bodrumunuzdaki bir Raspberry Pi de dahil olmak üzere Docker çalıştırabilen tüm bilgisayarlarda çalışır; çünkü ARM mimarisi için de Docker imajları sunuyoruz.
Gramps Web'i Docker Compose ile kurar ve güncellemelerle, yedeklemelerle ve internette erişilebilir olmasını sağlamakla kendiniz ilgilenirsiniz.

Kurulum talimatları için [Docker ile dağıtım](../deployment/) bölümüne bakın.
