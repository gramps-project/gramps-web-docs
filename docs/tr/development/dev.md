---
title: 'Gramps Web geliştirme: genel bakış'
description: Gramps Web’in iki bileşenine (Python arka ucu Gramps Web API ve JavaScript ön yüzü) ve bunların sürümlendirilme biçimine genel bakış.
---

Gramps Web, ayrı olarak geliştirilen iki bileşenden oluşan bir web uygulamasıdır:

- **Gramps Web API**, Flask tabanlı ve Python ile yazılmış RESTful bir API'dir. Kaynak kodu [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/) adresinde barındırılır. Veritabanı erişimini ve soybilim işlevlerini doğrudan Gramps Python kitaplığından yararlanarak yönetir. Gramps Web'in arka ucu olarak hizmet verir. Geliştirme belgeleri için [Arka uç](../backend/) bölümüne bakın.
- **Gramps Web Frontend**, Gramps Web'in ön yüzü olarak hizmet veren bir JavaScript web uygulamasıdır. Kaynak kodu [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/) adresinde barındırılır. Geliştirme belgeleri için [Ön yüz](../frontend/) bölümüne bakın.

Sürümlendirme hakkında bir not: Gramps Web API ve Gramps Web ön yüzü bağımsız olarak sürümlendirilir. Şu anda birleşik uygulama olan "Gramps Web" &ndash; ayrı bir sürüm numarasına sahip değildir. Her iki proje de [SemVer](https://semver.org/) standardına uyar.

Python veya JavaScript geliştiricisi değilseniz ancak yine de Gramps Web'e katkıda bulunmak istiyorsanız [Katkıda bulunun](../../contribute/contribute/) bölümüne göz atın.
