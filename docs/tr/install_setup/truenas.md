---
title: TrueNAS Kurulumu
description: Gramps Web'in TrueNAS Community Edition 25.04 veya sonraki sürümlerinde Docker Compose uygulaması olarak nasıl kurulacağını açıklar.
---

Bu kılavuzda Gramps Web'in TrueNAS Community Edition 25.04 üzerinde nasıl kurulacağı açıklanmaktadır.

:::caution
Bu kılavuz, yeni Docker Compose tabanlı uygulama sistemini kullanıma sunan TrueNAS Community Edition 25.04 veya sonraki sürümleri için hazırlanmıştır. TrueNAS'in önceki sürümleri için geçerli değildir.
:::

## Ön koşullar

- TrueNAS Community Edition 25.04 veya sonraki bir sürüm
- TrueNAS web arayüzü hakkında temel bilgi
- Gramps Web verilerini depolamak için bir veri kümesi

## Genel bakış

TrueNAS Community Edition 25.04, önceki Helm chart tabanlı yaklaşımın yerine geçen yeni bir Docker Compose tabanlı uygulama sistemi sunmuştur. Bu kılavuzda Docker Compose kullanarak Gramps Web için özel bir uygulama oluşturma adımları açıklanmaktadır.

## 1. Adım: Depolamayı hazırlama

1. TrueNAS web arayüzünde **Datasets** bölümüne gidin
2. Gramps Web için yeni bir veri kümesi oluşturun (ör. `grampsweb`). Bu veri kümesinin tam yolunu, örneğin `/mnt/storage/grampsweb`, not edin; bu yola daha sonra ihtiyacınız olacaktır.

Çeşitli bileşenler için alt dizinler oluşturun:
- `users` - Kullanıcı veritabanı
- `database` - Gramps veritabanı dosyası/dosyaları
- `media` - Medya dosyaları



## 2. Adım: Docker Compose uygulamasını oluşturma

1. TrueNAS web arayüzünde **Apps** bölümüne gidin
2. **Discover Apps** seçeneğine tıklayın
3. "Gramps Web" için arama yapın ve üzerine tıklayın
4. "Install" seçeneğine tıklayın

Bu işlem sizi uygulama yapılandırma sayfasına götürür.

## 3. Adım: Uygulamayı yapılandırma

### Gramps Web yapılandırması

- **Timezone:** Yerel saat diliminizi ayarlayın (ör. `Europe/Berlin`)
- **Redis password:** Redis için bir parola belirleyin. Bu parola yalnızca uygulama tarafından dahili olarak kullanılacaktır.
- **Disable telemetry:** Lütfen bu kutuyu işaretlemeyin – ayrıntılar için [buraya bakın](../telemetry/).
- **Secret key:** Bunu güçlü ve benzersiz bir değer olarak ayarlamanız kritik önem taşır. Rastgele bir anahtar oluşturma talimatları için [sunucu yapılandırmasına](../configuration/#existing-configuration-settings) bakın.
- **Additional Environment Variables:** Tüm ek [yapılandırma seçeneklerini](../configuration/) `GRAMPSWEB_` ön ekiyle başlayan ortam değişkenleri olarak ayarlamanız gerekir. [Yapılandırma belgelerini](../configuration/) ayrıntılı şekilde inceleyin – örneğin, ortam değişkenleri söz konusu olduğunda boolean değerlerin `true` veya `false` (tamamı küçük harf) olarak ayarlanması gerektiği sıkça karşılaşılan bir hatadır.

Lütfen **en azından** `GRAMPSWEB_BASE_URL` değişkenini Gramps Web örneğinize erişilecek URL olarak ayarlayın – bu, uygulamanın düzgün çalışması için gereklidir.

Bu aşamada, örneğin parola sıfırlama işlemleri için gerekli olan e-posta yapılandırmasını da ayarlamak isteyebilirsiniz. İlgili ortam değişkenleri şunlardır:

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

Tüm yapılandırma ayarları daha sonra TrueNAS Apps arayüzünde "Edit" seçeneğine tıklanarak değiştirilebilir.


### Depolama Yapılandırması

- **Users Storage**: Daha önce oluşturduğunuz `users` dizininin yolunu seçin.
- **Index Storage**: Varsayılan ayarı "ixVolume (Dataset created automatically by the system)" olarak bırakabilirsiniz.
- **Thumbnail Cache Storage**: Varsayılan ayarı "ixVolume (Dataset created automatically by the system)" olarak bırakabilirsiniz.
- **Cache Storage**: Varsayılan ayarı "ixVolume (Dataset created automatically by the system)" olarak bırakabilirsiniz.
- **Media Storage**: Daha önce oluşturduğunuz `media` dizininin yolunu seçin.
- **Gramps Database Storage**: Daha önce oluşturduğunuz `database` dizininin yolunu seçin.

### Kaynak Yapılandırması

Sorunsuz bir çalışma sağlamak için en az 2 CPU ve 4096 MB RAM ayırmanızı öneririz.


## 4. Adım: Gramps Web'e erişme

Uygulama dağıtıldıktan sonra TrueNAS Apps arayüzündeki "Web UI" düğmesine tıklayarak Gramps Web'e erişebilirsiniz. "Welcome to Gramps Web" başlangıç sihirbazını görmeniz gerekir.

Kullanıcıların Gramps Web arayüzünüze erişmesine izin vermek istiyorsanız, uygulamayı doğrudan internete **açığa çıkarmayın**; bunun yerine sonraki adıma geçin.


## 5. Adım: Ters proxy kurulumu

Gramps Web örneğinizi kullanıcılara güvenli bir şekilde sunmak için bir ters proxy ayarlamanız önerilir. Bu, SSL/TLS sertifikalarını yönetmenize ve erişimi denetlemenize olanak tanır.

En kolay seçenek, resmi TrueNAS Nginx Proxy Manager uygulamasını kullanmaktır. TrueNAS Apps arayüzünde uygulamayı arayın ve yükleyin. Tüm ayarları varsayılan değerlerinde bırakabilirsiniz; ancak olası IPv6 ile ilgili sorunları önlemek için `DISABLE_IPV6` ortam değişkenini `true` değeriyle ayarlamanızı öneririz.

Dağıtım tamamlandıktan sonra Nginx Proxy Manager web arayüzünü açın ve aşağıdaki ayarlarla yeni bir proxy ana bilgisayarı oluşturun:

- Scheme: `http`
- Forward Hostname / IP: TrueNAS sunucunuzun ana bilgisayar adı (ör. `truenas`)
- Forward Port: Gramps Web uygulamanıza atanan bağlantı noktası (tam bağlantı noktası için TrueNAS Apps arayüzünü kontrol edin)
- "SSL" sekmesinde "Force SSL" seçeneğini işaretleyin
- "SSL Certificates" bölümünde, alan adınız için yeni bir Let's Encrypt sertifikası oluşturmak üzere "Add SSL Certificate" > "Let's Encrypt" seçeneklerini belirleyin.

Yönlendiricinizi yapılandırma ve SSL sertifikaları edinme hakkında daha fazla bilgi için lütfen [Nginx Proxy Manager belgelerine](https://nginxproxymanager.com/guide/) bakın.
