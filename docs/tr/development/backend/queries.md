---
title: Manuel sorgular
description: Gramps Web API’ye HTTPie ve jq ile komut satırından kimlik doğrulamalı manuel sorgular gönderme.
---

Arka uç ve ön uç geliştirme işlemlerinde, Gramps Web API’ye manuel sorgular göndermek yararlı olabilir. HTTPie ve jq kullanarak bu işlem JWT kimlik doğrulaması da dâhil olmak üzere kolayca gerçekleştirilebilir.

## Kurulum

HTTPie, `pip` ile yüklenir:

```bash
python3 -m pip install httpie
```

HTTPie’nin 3.0.0 veya daha yeni bir sürümüne ihtiyacınız olacaktır.

jq, Ubuntu’ya şu komutla yüklenebilir:

```bash
sudo apt install jq
```

## Erişim belirteci alma

Bir erişim belirteci almak için belirteç uç noktasını sorgulayın. Geliştirme örneğinizin `localhost:5555` üzerinde çalıştığını varsayarsak şu komutu kullanabilirsiniz:

```bash
http POST http://localhost:5555/api/token/ username=owner password=owner
```

JSON belirteçlerini çıktı olarak göreceksiniz.

jq kullanarak erişim belirtecini bir ortam değişkeninde de depolayabilirsiniz:

```bash
export ACCESS_TOKEN=$(http POST http://localhost:5555/api/token/ \
  username=owner password=owner | jq -r '.access_token')
```

Artık bu belirteci kimlik doğrulaması gerektiren tüm API çağrılarında kullanabilirsiniz; örneğin:

```bash
http -A bearer -a $ACCESS_TOKEN GET http://localhost:5555/api/metadata/
```

Erişim belirteçlerinin varsayılan olarak 15 dakika sonra süresinin dolacağını unutmayın.
