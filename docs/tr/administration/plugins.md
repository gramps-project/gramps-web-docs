---
title: Eklentiler
description: Ağaç sahiplerinin Gramps Web eklentilerini nasıl yüklediği, güncellediği ve kaldırdığı ve her kullanıcının bunları neden etkinleştirmesi gerektiği.
---

Eklentiler, Gramps Web'i ek özelliklerle genişletir. [Eklenti listesinde](../../plugins/) hangi eklentilerin kullanılabilir olduğunu görebilirsiniz. Ağaç sahipleri bunları ağaçları için **Ayarlar > Eklentiler** bölümünden yükler.

:::note[Ayarlarda Eklentiler'i görmüyorsanız]
Sunucunuzu çalıştıran kişi [eklentileri kapatmış](../../install_setup/frontend-config/#plugins) olabilir. Gramps Web 26.12.1'e kadar, `pluginsEnabled` değeri `true` olarak ayarlanmadıkça eklentiler kapalıdır.
:::

## Eklenti yüklemeden önce

Bir eklenti, onu kullanan kişinin izinleriyle çalışır: özel kayıtlar da dâhil olmak üzere, söz konusu kişinin okuyabildiği, değiştirebildiği ve silebildiği her şeyi okuyabilir, değiştirebilir ve silebilir.

Eklentiler, Gramps Web'den bağımsız olarak geliştirilen üçüncü taraf yazılımlardır. Gramps Web bakımcılarından biri, bir eklentiyi ilk kez listelenmeden önce inceler; ancak her yeni sürümünü incelemez. Yalnızca güvendiğiniz eklentileri yükleyin; kaynak kodları listede bağlantılıdır.

## Her kullanıcı eklentileri etkinleştirir

Bir eklentinin yüklenmesi, onu ağaçtaki herkesin kullanımına sunar; ancak eklenti yalnızca onu kullanmayı kabul eden kullanıcılar için çalışır. Eklentiyi yükleyerek siz kabul etmiş olursunuz; diğer herkesin **Ayarlar > Eklentiler** bölümünde **Yükle** seçeneğini etkinleştirmesi gerekir.

Bu seçim tek bir tarayıcı için geçerlidir; bu nedenle başka bir cihazda yeniden yapılması gerekir. Ayrıca tek bir sürüm için geçerlidir: eklentinin kodunu değiştiren bir güncellemeden sonra kullanıcıların **Yükle** seçeneğini yeniden etkinleştirmesi gerekir.

Bir eklentinin sayfalarını herkes için ana menüye eklemek üzere **Menüde göster** seçeneğini etkinleştirin. Eklentiyi yüklemeyen kullanıcılar bu sayfaları görmez.

## Güncellemeler

Yeni sürümler hiçbir zaman otomatik olarak yüklenmez. Yeni bir sürüm çıktığında, yüklü eklentinin yanında bir **Güncelle** düğmesi ve sürüm notları görünür.

Bir sürümün zararlı olduğu anlaşılırsa bakımcılar bu sürümü geri çekebilir. Bunun ardından Gramps Web söz konusu sürümü yüklemez ve bunun yerine nedeni gösterir.

## Bir eklenti yüklenmiyorsa

- **Gramps Web HTTPS üzerinden sunulmuyor.** Tarayıcılar, bir eklentinin kodunu denetleyen işlevi yalnızca HTTPS sayfalarında ve `localhost` üzerinde sağlar; bu nedenle eklentiler `http://192.168.1.10:5055` gibi bir adreste yüklenmez. HTTPS'yi kurmanın bir yolu için [Let's Encrypt ile Docker](../../install_setup/lets_encrypt/) bölümüne bakın.
- **Yönetici olarak oturum açmış durumdasınız.** Eklentiler, sunucudaki tüm ağaçlara erişimi olan Admin rolüyle hiçbir zaman çalışmaz. Yöneticiler bunları yükleyebilir; ancak kullanmak için Owner rolüne veya daha alt bir role sahip bir hesap kullanmaları gerekir.
- **Sunucu bir Content Security Policy gönderiyor.** Sunucunun [eklentilere izin vermesi](../../install_setup/frontend-config/#plugins) gerekir.
