---
title: Kayıt
description: Bir Gramps Web örneğinde yeni bir kullanıcı hesabının nasıl kaydedileceği ve soy ağacı sahibi tarafından nasıl etkinleştirileceği.
---

Tek soy ağacı içeren bir kurulumda herkes bir Gramps Web örneğinde yeni bir hesap kaydedebilir, ancak giriş yapmak için kullanılabilmesi öncesinde site sahibi tarafından manuel olarak etkinleştirilmesi gerekir.

Çoklu soy ağacı içeren bir kurulumda kullanıcıların kaydolmak için ayrıca soy ağacı kimliğine ihtiyacı vardır; pratikte bu, soy ağacı sahibi tarafından paylaşılan bir kayıt bağlantısını kullanarak kaydolabilecekleri anlamına gelir.

## 1. Kayıt formunu bulma

Gramps Web ana sayfasındaki giriş formunda genellikle "Yeni hesap kaydet" bağlantısı bulunur.

Bu bağlantı yoksa ya bu sunucuda kayıt devre dışı bırakılmıştır ya da bu, Gramps Web'in çoklu soy ağacı içeren bir kurulumudur. Her iki durumda da sizin için bir hesap oluşturabilecek veya size bir kayıt bağlantısı gönderebilecek olan soy ağacı sahibiyle iletişime geçin.

Sunucu harici bir hesapla (Google, Microsoft veya kuruluşunuzun tek oturum açma sistemi gibi) oturum açmayı destekliyorsa kayıt sayfası bunları da sunar. Bunlardan birini seçtiğinizde hesabınız parola olmadan ve aşağıda açıklanan e-posta doğrulaması yapılmadan oluşturulur. Sunucu rolleri otomatik olarak atamadığı sürece hesabın yine de soy ağacı sahibi tarafından etkinleştirilmesi gerekir (4. adım).

Soy ağacı sahibi kayıt bağlantısını [Settings > Manage users](../../administration/users/#registration-link-multi-tree-setup-only) altında bulup kopyalayabilir.

## 2. Kayıt formunu gönderme

Kayıt formunda dört zorunlu alan bulunur: kullanıcı adı, parola, e-posta adresi ve tam ad. Dört alanın tamamı doldurulduğunda kayıt işlemini başlatmak için "submit" düğmesine tıklayın.


## 3. E-posta adresini doğrulama

Form gönderildikten sonra, sağlanan e-posta adresine bir e-posta doğrulama bağlantısı içeren otomatik bir e-posta gönderilir. Bu bağlantıya tıklamak bir doğrulama sayfası açar.

Doğrulama e-postası ulaşmazsa (ve Spam klasörünüzü kontrol ettiyseniz), Gramps Web sunucu yöneticisi e-postayı doğru şekilde yapılandırmamış olabilir.

## 4. Hesabı etkinleştirme

E-posta adresi doğrulandıktan sonra soy ağacı sahibi bir e-posta bildirimi alır ve **Settings > Manage users** altında, **Pending accounts** bölümünde listelenen yeni kullanıcı hesabını, kullanıcı rolünü "disabled" rolünden [diğer rollerden](../../install_setup/users/) herhangi biriyle değiştirerek etkinleştirebilir.

Yeni kullanıcının hesabının etkinleştirildiğine dair otomatik bir bildirim almayacağını unutmayın; bu nedenle yöneticinin kendisini kişisel olarak bilgilendirmesi tavsiye edilir.
