---
title: Eklentiler
description: Ağaç sahiplerinin Gramps Web eklentilerini nasıl yüklediği, güncellediği ve kaldırdığı ve her kullanıcının bunları neden etkinleştirmesi gerektiği.
---

Eklentiler, Gramps Web'i ek özelliklerle genişletir. [Eklenti listesinde](../../plugins/) mevcut seçenekleri görebilirsiniz. Ağaç sahipleri bunları kendi ağaçları için **Ayarlar > Eklentiler** altında yükler.

:::note[Eklentilerin sunucuda etkinleştirilmesi gerekir]
Eklentiler varsayılan olarak kapalıdır. Ayarlarda **Eklentiler** seçeneğini görmüyorsanız sunucunuzu çalıştıran kişinin önce [`pluginsEnabled`](../../install_setup/frontend-config/#plugins) seçeneğini ayarlaması gerekir. Bunun için Gramps Web 26.12.0 veya sonraki bir sürüm gereklidir.
:::

## Eklenti yüklemeden önce

Bir eklenti, onu kullanan kişinin izinleriyle çalışır: özel kayıtlar da dahil olmak üzere, kullanıcının okuyabildiği, değiştirebildiği ve silebildiği her şeyi okuyabilir, değiştirebilir ve silebilir.

Eklentiler, Gramps Web'den bağımsız olarak geliştirilen üçüncü taraf yazılımlardır. Gramps Web'in bir bakımcısı, bir eklentiyi ilk kez listeye eklenmeden önce inceler, ancak her yeni sürümünü incelemez. Yalnızca güvendiğiniz eklentileri yükleyin; kaynak kodlarına listedeki bağlantıdan ulaşabilirsiniz.

## Her kullanıcı eklentileri etkinleştirir

Bir eklentinin yüklenmesi, onu ağaçtaki herkesin kullanımına sunar, ancak eklenti yalnızca kullanmayı kabul eden kullanıcılar için çalışır. Eklentiyi yükleyerek siz kabul etmiş olursunuz; diğer herkesin **Ayarlar > Eklentiler** altında **Yükle** seçeneğini etkinleştirmesi gerekir.

Bu seçim tek bir tarayıcı için geçerlidir; dolayısıyla başka bir cihazda yeniden yapılması gerekir. Ayrıca tek bir sürüm için geçerlidir: eklentinin kodunu değiştiren bir güncellemeden sonra kullanıcıların **Yükle** seçeneğini yeniden etkinleştirmesi gerekir.

Bir eklentinin sayfalarını herkes için ana menüye eklemek üzere **Menüde göster** seçeneğini etkinleştirin. Eklentiyi yüklemeyen kullanıcılar bu sayfaları görmez.

## Güncellemeler

Yeni sürümler hiçbir zaman otomatik olarak yüklenmez. Yeni bir sürüm mevcut olduğunda, yüklü eklentinin yanında bir **Güncelle** düğmesi ve sürüm notları görünür.

Bir sürümün zararlı olduğu anlaşılırsa bakımcılar onu geri çekebilir. Gramps Web artık bu sürümü yüklemez ve bunun yerine nedeni gösterir.

## Bir eklenti yüklenmiyorsa

- **Gramps Web HTTPS üzerinden sunulmuyordur.** Tarayıcılar, eklentinin kodunu kontrol eden işlevi yalnızca HTTPS sayfalarında ve `localhost` üzerinde sağlar; bu nedenle eklentiler `http://192.168.1.10:5055` gibi bir adreste yüklenmez. HTTPS'yi ayarlamanın bir yolu için [Let's Encrypt ile Docker](../../install_setup/lets_encrypt/) bölümüne bakın.
- **Yönetici olarak oturum açmışsınızdır.** Eklentiler, sunucudaki tüm ağaçlara erişimi olan Admin rolüyle hiçbir zaman çalışmaz. Yöneticiler bunları yükleyebilir, ancak kullanmak için Owner rolüne veya daha düşük bir role sahip bir hesap kullanmaları gerekir.
- **Sunucu bir İçerik Güvenlik İlkesi gönderiyordur.** Bu ilkenin [eklentilere izin vermesi](../../install_setup/frontend-config/#plugins) gerekir.
