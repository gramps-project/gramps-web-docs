---
title: Yardım Alın
description: Gramps Web hakkında soru sorulabilecek yerler, yapay zekâ asistanlarından daha iyi yanıtlar alma, sorunları bildirme ve yeni özellikler önerme hakkında bilgiler.
---

Gramps Web'i kullanırken sorunlarla karşılaşırsanız veya yardıma ihtiyacınız olursa aşağıdaki seçeneklerden birini tercih edebilirsiniz.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Forum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Backend sorunları</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Frontend sorunları</a>

İlk olarak nereye başvurmanız gerektiğine ilişkin bazı önerileri aşağıda bulabilirsiniz.

## Soru sorma

Resmî Gramps Discourse forumunda [Gramps Web için ayrı bir kategori](https://gramps.discourse.group/c/gramps-web/) bulunmaktadır. Gramps Web hakkında sahip olduğunuz soruları, örneğin aşağıdaki konuları sormak için lütfen bu kategoriyi kullanın:

- Gramps Web'in kullanımıyla ilgili sorular
- Gramps Web'in yapılandırılmasıyla ilgili sorular
- Gramps Web dağıtımında sorun giderme
- Gramps Web'de yapılabilecek iyileştirmelerle ilgili fikirler
- ...

## Yapay zekâ asistanına soru sorma

Gramps Web'inizde [yapay zekâ asistanı](../../user-guide/chat/) etkinse, Gramps Web'de bir işlemin nasıl yapılacağını doğrudan ona sorabilirsiniz: Bu tür soruları yanıtlamak için bu belgeleri okur (Gramps Web API 3.27+).

ChatGPT veya Claude gibi genel yapay zekâ asistanları Gramps Web hakkında çoğu zaman çok az bilgiye sahiptir.
Daha iyi yanıtlar almak için sorunuzla birlikte asistana [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) bağlantısını verin: Bu bağlantı, asistanın ihtiyaç duyduğu sayfaları okuyabilmesi için bu belgelerdeki tüm sayfaları listeler.
Yanıtlar yine de yanlış olabilir; bu nedenle yanıtları belgelerle karşılaştırarak kontrol edin.

## Sorun bildirme

Gramps Web'de bir hata olduğunu düşündüğünüz bir sorunla karşılaşırsanız lütfen sorunu GitHub üzerinden bildirin.

Gramps Web'de kullanılan kod için biri kullanıcı arayüzüne (&ldquo;frontend&rdquo;), diğeri sunucu koduna (&ldquo;backend&rdquo;) ait olmak üzere iki ayrı GitHub deposu vardır:

- [Frontend sorunları](https://github.com/gramps-project/gramps-web/issues)
- [Backend sorunları](https://github.com/gramps-project/gramps-web-api/issues)


Sorunu nereye bildirmeniz gerektiğinden emin değilseniz endişelenmeyin; iki depodan herhangi birini seçmeniz yeterlidir &ndash; gerekirse bakımcılar sorunu ilgili depoya aktarabilir.

Her iki durumda da lütfen bildiriminize aşağıdaki bilgileri mutlaka ekleyin:

- Kurulumunuzla ilgili ayrıntılar (ör. hassas değerleri çıkarılmış bir docker-compose dosyası veya Grampshub gibi barındırılan bir sürümü ya da DigitalOcean gibi önceden yapılandırılmış bir imajı kullanıp kullanmadığınız)
- Sürüm bilgileri. Bu bilgileri almak için Gramps Web'de Ayarlar sayfasındaki "Sistem bilgileri" sekmesine gidin ve aşağıdakine benzer olması gereken kutudaki değerleri kopyalayıp yapıştırın:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## İyileştirme önerme

Gelecekte yapılabilecek iyileştirmelerle ilgili genel fikir ve tartışmalar için [forumda](https://gramps.discourse.group/c/gramps-web/) bir tartışma başlatabilirsiniz. Belirli bir özelliğin zaten planlanıp planlanmadığını veya üzerinde çalışılıp çalışılmadığını görmek için sorun sayfalarını da (yukarıdaki bağlantılara bakın) kontrol etmek isteyebilirsiniz.

Kapsamı sınırlı belirli iyileştirmeler için uygun frontend veya backend GitHub deposunda bir özellik isteğiyle doğrudan sorun oluşturabilirsiniz.
