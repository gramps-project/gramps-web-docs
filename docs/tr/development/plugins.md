---
title: Eklentiler geliştirme
description: Gramps Web'i ek özelliklerle genişleten bir eklentinin nasıl yazılacağı, test edileceği ve yayımlanacağı.
---

Bir eklenti, Gramps Web'in kendisini değiştirmeden Gramps Web'i; örneğin sayfalar, pano kartları, aile ağacı grafikleri ve kişi ya da yer sayfalarındaki bölümlerle genişletir. Tarayıcıda çalışan ve [Gramps Web API](../backend/api/) aracılığıyla, oturum açmış kullanıcının izinleriyle ağaçla çalışan bir JavaScript modülüdür. Arka uca herhangi bir şey ekleyemez.

:::caution
Eklenti API'si deneyseldir ve hâlâ değişebilir.
:::

## Nerede ne bulunur?

- [Eklenti şablonu](https://github.com/DavidMStraub/gramps-web-plugin-template) – derleme, denetimler ve örnek bir sayfa ile kart içeren, başlamak için kullanılacak depo
- [Eklenti SDK'si](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – bir eklentinin kullanabileceği her şeyin referansı
- [Veri girişi eklentisi](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – eksiksiz bir örnek
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – eklentilerin yayımlandığı yer

## Eklenti yazma ve test etme

1. [Eklenti şablonundan](https://github.com/DavidMStraub/gramps-web-plugin-template) bir depo oluşturun ve README'de açıklandığı gibi bir `key` ve ad seçin. İlk sürümden sonra anahtar değiştirilemez.
2. `npm install` ve `npm run dev` komutlarını çalıştırın. Bu işlem eklentiyi `http://localhost:8002` adresinde sunar ve her değişiklikte yeniden oluşturur.
3. Bir [yerel Gramps Web'in](../frontend/setup/) [`config.js`](../../install_setup/frontend-config/) dosyasında eklentinin adresini ayarlayın ve sayfayı yeniden yükleyin:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web daha sonra eklentiyi yüklemeden her sayfa yüklemesinde yükler. Yalnızca kendi bilgisayarınızdaki adresler kabul edilir.

## Eklenti yayımlama

1. Deponun herkese açık olduğundan, GitHub'ın tanıdığı bir açık kaynak lisansına sahip olduğundan ve `package-lock.json` içerdiğinden emin olun.
2. Etiketi `manifest.json` içindeki `version` ile aynı olan bir GitHub sürümü yayımlayın; örneğin `1.0.0` veya `v1.0.0`.
3. Deponuzu [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) içindeki `plugins.yaml` dosyasına ekleyen bir çekme isteği açın.

Bir bakımcı inceleyip birleştirdikten sonra, ağaç sahipleri eklentiyi yükleyebilir ve eklenti yaklaşık bir gün içinde [eklenti listesinde](../../plugins/) görünür. Liste, ad ve açıklama ile varsa `translations` değerlerini `manifest.json` dosyasından alır ve deponuza bağlantı verir; bu nedenle README'de eklentinin ne yaptığını ve nasıl kullanılacağını açıklayın.

### Yeni sürümler

Sonraki her GitHub sürümü, başka bir çekme isteği olmadan yaklaşık bir saat içinde yayımlanır. Sürüm notları, ağaç sahipleri güncelleme yaptığında gösterilir. Ön sürümler yayımlanmaz.

Derlenemeyen veya denetimleri geçemeyen bir sürüm atlanır ve tekrar denenmez; bu nedenle yeni bir sürüm yayımlayarak düzeltin. `npm run check`, bilgisayarınızda aynı denetimleri çalıştırır.

## Kendi eklentilerinizi barındırma

Eklentileri yalnızca kendi sunucunuzda sunmak için, örneğin bir yansıtma çalıştırabilirsiniz: kendi eklenti seçiminizi içeren `plugins.grampsweb.org` gibi bir site. Eklentilerin depoları yine de herkese açık olmalıdır. Nasıl oluşturulacağını öğrenmek için [gramps-web-plugins README'sine](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror), nasıl kullanılacağını öğrenmek için [`pluginMirrors`](../../install_setup/frontend-config/#plugins) bölümüne bakın.
