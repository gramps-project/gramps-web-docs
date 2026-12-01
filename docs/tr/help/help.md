---
title: Yardım Alın
description: Gramps Web hakkında sorularınızı nerede soracağınız, sorunları nasıl bildireceğiniz ve yeni özellikleri nasıl önereceğiniz.
---

Gramps Web'i kullanırken sorunlarla karşılaşırsanız veya yardıma ihtiyacınız olursa lütfen aşağıdaki seçeneklerden birini tercih edin.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Forum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Arka uç sorunları</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Ön yüz sorunları</a>

Öncelikle nereye başvurmanız gerektiğine ilişkin bazı yönlendirmeleri aşağıda bulabilirsiniz.

## Soru sorma

Resmî Gramps Discourse forumunda [Gramps Web için ayrı bir kategori](https://gramps.discourse.group/c/gramps-web/) bulunmaktadır. Gramps Web hakkında sahip olabileceğiniz her türlü soruyu, örneğin aşağıdaki konularda sormak için lütfen bu kategoriyi kullanın:

- Gramps Web'in kullanımıyla ilgili sorular
- Gramps Web'in yapılandırılmasıyla ilgili sorular
- Gramps Web dağıtımıyla ilgili sorun giderme
- Gramps Web'i geliştirmeye yönelik fikirler
- ...

## Sorun bildirme

Gramps Web'de bir hata olduğuna inandığınız bir sorunla karşılaşırsanız lütfen bunu GitHub üzerinden bildirin.

Gramps Web'de kullanılan kod için biri kullanıcı arayüzüne (&ldquo;ön yüz&rdquo;), diğeri sunucu koduna (&ldquo;arka uç&rdquo;) yönelik olmak üzere iki ayrı GitHub deposu bulunmaktadır:

- [Ön yüz sorunları](https://github.com/gramps-project/gramps-web/issues)
- [Arka uç sorunları](https://github.com/gramps-project/gramps-web-api/issues)


Bir sorunu nereye bildirmeniz gerektiğinden emin değilseniz endişelenmeyin; iki seçenekten birini seçmeniz yeterlidir &ndash; gerekirse bakımcılar sorunu aktarabilir.

Her iki durumda da lütfen bildiriminize her zaman aşağıdaki bilgileri ekleyin:

- Kurulumunuzla ilgili ayrıntılar (ör. hassas değerleri çıkarılmış bir docker-compose dosyası veya Grampshub gibi barındırılan bir sürüm ya da DigitalOcean gibi önceden yapılandırılmış bir imaj kullanıp kullanmadığınız)
- Sürüm bilgileri. Bu bilgileri edinmek için Gramps Web'de Ayarlar sayfasındaki "Sistem bilgileri" sekmesine gidin ve kutudaki değerleri kopyalayıp yapıştırın. Değerler aşağıdakine benzer görünmelidir:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Geliştirme önerme

Gelecekteki geliştirmelerle ilgili genel fikir ve tartışmalar için [forumda](https://gramps.discourse.group/c/gramps-web/) bir tartışma başlatabilirsiniz. Belirli bir özelliğin hâlihazırda planlanıp planlanmadığını veya üzerinde çalışılıp çalışılmadığını görmek için sorun sayfalarını da (yukarıdaki bağlantılara bakın) incelemek isteyebilirsiniz.

Kapsamı sınırlı olan belirli geliştirmeler için uygun ön yüz veya arka uç GitHub deposunda bir özellik isteğiyle doğrudan sorun kaydı oluşturabilirsiniz.
