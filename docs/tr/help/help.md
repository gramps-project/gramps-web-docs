---
title: Yardım Alın
description: Gramps Web hakkında soruların nerede sorulacağı, yapay zekâ asistanlarından nasıl daha iyi yanıtlar alınacağı, sorunların nasıl bildirileceği ve yeni özelliklerin nasıl önerileceği.
---

Gramps Web ile ilgili sorunlarla karşılaşırsanız veya yardıma ihtiyaç duyarsanız lütfen aşağıdaki seçeneklerden birini tercih edin.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Forum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Backend sorunları</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Frontend sorunları</a>

Öncelikle nereye başvurmanız gerektiğine ilişkin bazı yönergeleri aşağıda bulabilirsiniz.

## Soru sorma

Resmî Gramps Discourse forumunda [Gramps Web için ayrı bir kategori](https://gramps.discourse.group/c/gramps-web/) bulunmaktadır. Gramps Web hakkında sahip olduğunuz soruları sormak için bu kategoriyi kullanın; örneğin:

- Gramps Web kullanımıyla ilgili sorular
- Gramps Web yapılandırmasıyla ilgili sorular
- Gramps Web dağıtımıyla ilgili sorun giderme
- Gramps Web ile ilgili iyileştirme fikirleri
- ...

## Yapay zekâ asistanına sorma

ChatGPT veya Claude gibi genel yapay zekâ asistanları genellikle Gramps Web hakkında çok az bilgiye sahiptir.
Daha iyi yanıtlar almak için sorunuzla birlikte asistana [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) bağlantısını verin: Bu bağlantı, bu belgelerdeki tüm sayfaları listeler; böylece asistan ihtiyaç duyduğu sayfaları okuyabilir.
Yanıtlar yine de hatalı olabilir; bu nedenle yanıtları belgelerle karşılaştırarak kontrol edin.

## Sorun bildirme

Gramps Web'de bir hata olduğuna inandığınız bir sorunla karşılaşırsanız lütfen bunu GitHub üzerinden bildirin.

Gramps Web'de kullanılan kod için iki ayrı GitHub deposu bulunmaktadır: biri kullanıcı arayüzü (&ldquo;frontend&rdquo;), diğeri sunucu kodu (&ldquo;backend&rdquo;) içindir:

- [Frontend sorunları](https://github.com/gramps-project/gramps-web/issues)
- [Backend sorunları](https://github.com/gramps-project/gramps-web-api/issues)


Bir sorunun nereye gönderileceğinden emin değilseniz endişelenmeyin; iki seçenekten birini seçmeniz yeterlidir &ndash; gerektiğinde bakımcılar sorunu doğru yere aktarabilir.

Her iki durumda da lütfen bildiriminize her zaman aşağıdaki bilgileri ekleyin:

- Kurulumunuzla ilgili ayrıntılar (ör. hassas değerleri çıkarılmış bir docker-compose dosyası veya Grampshub gibi barındırılan bir sürümü ya da DigitalOcean gibi önceden yapılandırılmış bir imajı kullanıp kullanmadığınız)
- Sürüm bilgileri. Bu bilgileri almak için Gramps Web'de Ayarlar sayfasındaki "Sistem bilgileri" sekmesine gidin ve kutudaki değerleri kopyalayıp yapıştırın. Değerler aşağıdakine benzer görünmelidir:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## İyileştirme önerme

Gelecekteki iyileştirmelerle ilgili genel fikir ve tartışmalar için [forumda](https://gramps.discourse.group/c/gramps-web/) bir tartışma başlatabilirsiniz. Ayrıca belirli bir özelliğin zaten planlanıp planlanmadığını veya üzerinde çalışılıp çalışılmadığını görmek için sorun sayfalarını (yukarıdaki bağlantılara bakın) incelemek isteyebilirsiniz.

Kapsamı sınırlı, belirli iyileştirmeler için uygun frontend veya backend Github deposunda doğrudan bir özellik isteği sorunu açabilirsiniz.
