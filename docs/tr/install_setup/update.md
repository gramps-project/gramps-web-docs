---
title: Gramps Web'i güncelleme
description: Docker Compose tabanlı bir Gramps Web kurulumunu en son sürüme güncelleme.
---

Docker Compose tabanlı kurulum yöntemlerinden birini kullanıyorsanız Gramps Web'i en son sürüme güncellemek basittir. `docker-compose.yml` dosyanızın bulunduğu klasörde aşağıdaki komutları çalıştırın

```bash
docker compose pull
docker compose up -d
```

[Gramps Web API](https://github.com/gramps-project/gramps-web-api) için küçük sürüm atlamalarında gereken tek işlem budur. Yine de [Gramps Web API sürüm notlarını](https://github.com/gramps-project/gramps-web-api/releases) takip edin; çünkü ek dikkat veya yapılandırma değişiklikleri gerektiren geriye dönük uyumsuz değişiklikler olabilir.

Varsayılan `grampsweb:latest` Docker imajının API'nin en son sürümünü frontend'in en son sürümüyle her zaman birleştirdiğini unutmayın. İki bileşeni ayrı ayrı yükseltmek isterseniz (bu mümkündür), burada açıklanandan daha kapsamlı bir kurulum gerekir.
