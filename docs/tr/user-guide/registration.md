---
title: Kayıt
description: Bir Gramps Web örneğinde yeni bir kullanıcı hesabının nasıl kaydedileceği ve ağaç sahibi tarafından nasıl etkinleştirileceği.
---

Tek ağaçlı bir kurulumda herkes bir Gramps Web örneğinde yeni bir hesap kaydedebilir, ancak hesap oturum açmak için kullanılmadan önce site sahibi tarafından manuel olarak etkinleştirilmesi gerekir.

Çok ağaçlı bir kurulumda kullanıcıların kaydolmak için ayrıca ağaç kimliğine ihtiyacı vardır; pratikte bu, ağaç sahibi tarafından paylaşılan bir kayıt bağlantısını kullanarak kaydolabilecekleri anlamına gelir.

## 1. Kayıt formunu bulun

Gramps Web ana sayfasındaki oturum açma formunda genellikle "Yeni hesap kaydet" bağlantısı bulunur.

Bu bağlantı yoksa ya bu sunucuda kayıt devre dışıdır ya da bu, Gramps Web'in çok ağaçlı bir kurulumudur. Her iki durumda da sizin için bir hesap oluşturabilecek veya size bir kayıt bağlantısı gönderebilecek olan ağaç sahibiyle iletişime geçin.

Sunucu harici bir hesapla (Google, Microsoft veya kuruluşunuzun tek oturum açma sistemi gibi) oturum açmayı destekliyorsa kayıt sayfası bunları da sunar. Bunlardan birini seçtiğinizde hesabınız parola olmadan ve aşağıda açıklanan e-posta doğrulaması yapılmadan oluşturulur. Sunucu rolleri otomatik olarak atamadığı sürece hesabın yine de ağaç sahibi tarafından etkinleştirilmesi gerekir (4. adım).

Ağaç sahibi kayıt bağlantısını [Settings > Manage users](../../administration/users/#let-people-register-themselves) bölümünde bulup kopyalayabilir.

## 2. Kayıt formunu gönderin

Kayıt formunda dört zorunlu alan bulunur: kullanıcı adı, parola, e-posta adresi ve tam ad. Dört alanın tamamı doldurulduğunda kayıt işlemini başlatmak için "submit" seçeneğine tıklayın.


## 3. E-posta adresini doğrulayın

Form gönderildikten sonra, sağlanan e-posta adresine bir e-posta doğrulama bağlantısı içeren otomatik bir e-posta gönderilir. Bu bağlantıya tıkladığınızda bir doğrulama sayfası açılır.

Doğrulama e-postası ulaşmazsa (ve Spam klasörünüzü kontrol ettiyseniz), Gramps Web sunucu yöneticisi e-postayı doğru şekilde yapılandırmamış olabilir.

## 4. Hesabı etkinleştirin

E-posta adresi doğrulandıktan sonra ağaç sahibi bir e-posta bildirimi alır ve yeni kullanıcı hesabını **Settings > Manage users** altında etkinleştirebilir. Hesap burada **Pending accounts** bölümünde listelenir; kullanıcı rolü "disabled" durumundan [diğer rollerden](../../install_setup/users/) herhangi biriyle değiştirilmelidir.

Yeni kullanıcının hesabının etkinleştirildiğine dair otomatik bir bildirim *almayacağını* unutmayın; bu nedenle yöneticinin kullanıcıyı kişisel olarak bilgilendirmesi tavsiye edilir.
