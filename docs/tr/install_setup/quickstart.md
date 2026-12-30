---
title: Yerel olarak deneyin
description: Gramps Web'i tek bir Docker komutuyla kendi bilgisayarınızda nasıl deneyeceğiniz.
---

Gramps Desktop kurulumunuzu etkilemeden Gramps Web'i yerel bilgisayarınızda (Linux, Mac veya Windows) denemek için Docker'ı aşağıdaki komutla kullanabilirsiniz:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Bu, [http://localhost:5055](http://localhost:5055) adresinden erişilebilen yeni ve boş bir Gramps Web örneği oluşturur; burada bir yönetici kullanıcısı oluşturabilir ve bir Gramps XML dosyasını içe aktarabilirsiniz.

:::note
Bu basit kurulum yalnızca Gramps Web'i denemek içindir ve üretim kullanımı için desteklenmez.
Ayrı bir işlemde uzun süren görevlerin çalıştırılmasına izin vermediğinden, büyük bir Gramps XML dosyasının içe aktarılması ilk çalıştırma yardımcısında zaman aşımı nedeniyle başarısız olabilir.
:::

Bilgisayarınızdaki medya dosyalarını kullanmak için Gramps medya klasörünü aşağıdaki komutla kapsayıcıya bağlayabilirsiniz:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Kapsayıcıyı yeniden başlattığınızda veritabanında yaptığınız değişikliklerin korunmayacağını unutmayın. Gramps Web'i düzgün şekilde kurmak için [Dağıtım](../deployment/) hakkında okumaya devam edin.
