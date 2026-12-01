---
title: Let's Encrypt ve Docker Compose ile HTTPS kurulumu
description: Docker Compose'ta Nginx ters proxy'si ve otomatik Let's Encrypt sertifikalarıyla Gramps Web'i HTTPS üzerinden nasıl sunacağınız.
---

Genel internete sunulduğunda Gramps Web **mutlaka** HTTPS şifrelemesi kullanmalıdır.

Özellikle kullanışlı bir seçenek, otomatik Let's Encrypt sertifika oluşturma özelliğine sahip, Docker üzerinde çalışan bir Nginx ters proxy'si kullanmaktır. Bu işlem, şu [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml) dosyasıyla gerçekleştirilir.
([nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) dosyası, büyük medya dosyalarının Gramps Web'e yüklenebilmesi için aynı dizinde depolanmalıdır.)

Alan adınızı nasıl kuracağınızla ilgili bilgi için lütfen [acme-companion](https://github.com/nginx-proxy/acme-companion) belgelerine bakınız.
