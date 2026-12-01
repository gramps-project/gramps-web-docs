---
title: Yerel olarak deneyin
description: Tek bir Docker komutuyla Gramps Web'i kendi bilgisayarınızda nasıl deneyebileceğiniz.
---

Gramps Desktop kurulumunuzu etkilemeden Gramps Web'i yerel bilgisayarınızda (Linux, Mac veya Windows) denemek için aşağıdaki komutla Docker'ı kullanabilirsiniz:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Bu komut, [http://localhost:5055](http://localhost:5055) adresinden erişilebilen yeni ve boş bir Gramps Web örneği oluşturur. Burada bir yönetici kullanıcısı oluşturabilir ve bir Gramps XML dosyasını içe aktarabilirsiniz.

:::note
Bu basit kurulum, uzun görevlerin ayrı bir işlemde çalıştırılmasına izin vermediğinden, büyük bir Gramps XML dosyasının içe aktarılması ilk çalıştırma yardımcısında zaman aşımı nedeniyle başarısız olabilir.
:::

Bilgisayarınızdaki medya dosyalarını kullanmak için Gramps medya klasörünü aşağıdaki komutla konteynere bağlayabilirsiniz:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Konteyneri yeniden başlattığınızda veritabanında yaptığınız değişikliklerin korunmayacağını unutmayın. Gramps Web'i düzgün şekilde kurmak için [Dağıtım](../deployment/) hakkında okumaya devam edin.
