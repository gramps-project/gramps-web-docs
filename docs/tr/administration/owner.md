---
title: Ağaç sahibi için hesap oluşturma
description: Tek ağaçlı ve çok ağaçlı kurulumlarda yeni bir Gramps Web örneğinin ilk yöneticisi veya ağaç sahibi hesabının nasıl oluşturulacağı.
---

Gramps Web'i kullanmaya başlamadan önce ağaç sahibi için bir hesap oluşturmanız gerekir. Belirli bir ağaç için kullanıcı hesabı yoksa hesap oluşturmanız için bir form görüntülenir. Form, sunucu kurulumunun tek ağaçlı veya birden çok ağaçlı olmasına bağlı olarak değişir.

## Tek ağaçlı kurulum: yönetici hesabı oluşturma

Tek ağaçlı kuruluma sahip bir sunucuda, henüz kullanıcı hesabı yoksa Gramps Web'i açtığınızda yönetici hesabı oluşturma formu görüntülenir. Yönetici kullanıcı, hem (tek) ağacın sahibi hem de kurulumun yöneticisi olur. Form ayrıca e-posta bildirimleri (ör. kullanıcı parolasını sıfırlama) için gereken e-posta yapılandırmasını ayarlamanıza olanak tanır. E-posta yapılandırması sunucuda bir yapılandırma dosyası veya ortam değişkenleri aracılığıyla zaten eklenmişse formun bu bölümü boş bırakılabilir.

Parola iki kez girilmelidir; form yalnızca her iki giriş eşleştiğinde gönderilebilir.

Örnek zaten kurulmuşsa formun adresini açtığınızda bunun yerine mevcut bir hesapla giriş yapmanızı isteyen bir mesaj görüntülenir.

## Çok ağaçlı kurulum: yönetici hesabı oluşturma

Çok ağaçlı bir kurulumda, *herhangi bir ağaçta* hiç kullanıcı yoksa, yani sunucu yeni oluşturulduğunda, yönetici hesabı oluşturma formu görüntülenir.

## Çok ağaçlı kurulum: ağaç sahibi hesabı oluşturma

Çok ağaçlı bir kurulumda her kullanıcı tek bir ağaca bağlıdır. Başka ağaçlarda kullanıcılar zaten mevcut olsa bile, *bu ağaç için* henüz sahibi yoksa web arayüzünde bir ağaç sahibi oluşturulabilir.

Ancak sahibi oluşturma formu, tüm ağaçlar için aynı olan Gramps Web ana sayfasında otomatik olarak görüntülenmez. Bunun yerine forma `https://my-gramps-instance/firstrun/my-tree-id` adresinden ulaşılabilir; burada `https://my-gramps-instance`, Gramps Web kurulumunuzun temel adresi, `my-tree-id` ise ağacınızın kimliğidir.

Bir site yöneticisinin yeni bir ağaç oluşturması için olası bir iş akışı şöyledir:

- REST API aracılığıyla bir ağaç oluşturup yeni ağacın ağaç kimliğini alma
- Uygun ağaç kimliğini içeren sahibi oluşturma formunun bağlantısını ilgili ağaç sahibine paylaşma

Ağaç sahibi oluşturma formu, yukarıda açıklanan yönetici oluşturma formuna benzer; ancak yalnızca yöneticilerin değiştirmesine izin verilen e-posta yapılandırmasının değiştirilmesine izin vermez.
