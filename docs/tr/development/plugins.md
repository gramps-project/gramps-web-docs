---
title: Eklentiler geliştirme
description: Gramps Web'i ek özelliklerle genişleten bir eklentinin nasıl yazılacağını, test edileceğini ve yayımlanacağını öğrenin.
---

Bir eklenti, örneğin sayfalar ve pano kartları ekleyerek Gramps Web'i, Gramps Web'in kendisini değiştirmeden genişletir. Tarayıcıda çalışan ve oturum açmış kullanıcının izinleriyle [Gramps Web API](../backend/api/) aracılığıyla ağaçla çalışan bir JavaScript modülüdür. Arka uca herhangi bir şey ekleyemez.

:::caution
Eklenti API'si deneyseldir ve hâlâ değişebilir.
:::

## Neyi nerede bulabilirsiniz?

- [Eklenti şablonu](https://github.com/DavidMStraub/gramps-web-plugin-template) – derleme, kontroller ve örnek bir sayfa ile kartı içeren, başlangıç için kullanılacak depo
- [Eklenti SDK'sı](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – bir eklentinin kullanabileceği her şeyin referansı
- [Veri girişi eklentisi](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – eksiksiz bir örnek
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – eklentilerin yayımlandığı yer

## Eklenti yazma ve test etme

1. [Eklenti şablonundan](https://github.com/DavidMStraub/gramps-web-plugin-template) bir depo oluşturun ve README'de açıklandığı gibi bir `key` ve ad seçin. İlk sürüm yayımlandıktan sonra anahtar değiştirilemez.
2. `npm install` ve `npm run dev` komutlarını çalıştırın. Bu işlem eklentiyi `http://localhost:8002` adresinde sunar ve her değişiklikte yeniden derler.
3. Bir [yerel Gramps Web](../frontend/setup/) kurulumunun [`config.js`](../../install_setup/frontend-config/) dosyasında eklentinin adresini ayarlayın ve sayfayı yeniden yükleyin:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web daha sonra eklentiyi yüklemeden her sayfa yüklemesinde yükler. Yalnızca kendi bilgisayarınızdaki adresler kabul edilir.

## Eklenti yayımlama

1. Deponun herkese açık olduğundan, GitHub'ın tanıdığı bir açık kaynak lisansına sahip olduğundan ve `package-lock.json` içerdiğinden emin olun.
2. Etiketi `manifest.json` dosyasındaki `version` değeriyle aynı olan bir GitHub sürümü yayımlayın; örneğin `1.0.0` veya `v1.0.0`.
3. Deponuzu [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) içindeki `plugins.yaml` dosyasına ekleyen bir pull request açın.

Bir bakımcı inceleyip birleştirdikten sonra ağaç sahipleri eklentiyi yükleyebilir ve eklenti yaklaşık bir gün içinde [eklenti listesinde](../../plugins/) görünür. Liste, ad ve açıklama bilgilerini `manifest.json` dosyasından alır ve deponuza bağlantı verir; bu nedenle README dosyasında eklentinin ne yaptığını ve nasıl kullanılacağını açıklayın.

### Yeni sürümler

Sonraki her GitHub sürümü yaklaşık bir saat içinde, başka bir pull request gerekmeksizin yayımlanır. Sürüm notları, ağaç sahiplerine güncelleme yaptıklarında gösterilir. Ön sürümler yayımlanmaz.

Derlenemeyen veya kontrollerde başarısız olan bir sürüm atlanır ve yeniden denenmez; bu nedenle yeni bir sürüm yayımlayarak düzeltin. `npm run check` komutu aynı kontrolleri bilgisayarınızda çalıştırır.

## Kendi eklentilerinizi barındırma

Eklentileri yalnızca kendi sunucunuzda sunmak için, örneğin bir ayna çalıştırabilirsiniz: kendi eklenti seçiminizi içeren `plugins.grampsweb.org` benzeri bir site. Eklentilerin depoları yine herkese açık olmalıdır. Nasıl oluşturulacağını öğrenmek için [gramps-web-plugins README'sine](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror), nasıl kullanılacağını öğrenmek için [`pluginMirrors`](../../install_setup/frontend-config/#plugins) bölümüne bakın.
