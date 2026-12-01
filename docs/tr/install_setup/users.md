---
title: Kullanıcı sistemi
description: Gramps Web'de her kullanıcı rolünün sahip olduğu izinler ve sunucu yöneticilerinin kullanıcıları komut satırında nasıl yönettiği.
---

Gramps Web'in internete genel erişim için açılması amaçlanmamıştır; yalnızca kimliği doğrulanmış kullanıcılar tarafından kullanılmalıdır. Kullanıcı hesapları, site sahibi tarafından komut satırı veya web arayüzü üzerinden ya da kendi kendine kayıt ve ardından site sahibi tarafından onaylama yoluyla oluşturulabilir.

## Kullanıcı rolleri

Aşağıdaki kullanıcı rolleri şu anda tanımlıdır.

Rol | Rol kimliği | İzinler
-----|---------|------------
Misafir | 0 | Özel olmayan nesneleri görüntüleme
Üye | 1 | Misafir + özel nesneleri görüntüleme
Katkıda bulunan* | 2 | Üye + nesne ekleme
Düzenleyici | 3 | Katkıda bulunan + nesneleri düzenleme ve silme
Sahip | 4 | Düzenleyici + kullanıcıları yönetme
Yönetici | 5 | Sahip + çoklu ağaç kurulumunda diğer ağaçları düzenleme

Bir kaydın özel olup olmadığı kayıt bazında belirlenir; bkz. [Özel kayıtlar](../../user-guide/privacy/). Varsayılan olarak hiçbir şey, yaşayan kişiler bile, özel değildir.

\* "Katkıda bulunan" rolünün şu anda yalnızca kısmen desteklendiğini unutmayın; örneğin aile nesneleri eklenemez, çünkü bu işlem aile üyelerinin temel Gramps kişi nesnelerinde değişiklik yapılmasını gerektirir. Mümkün olduğunda diğer rollerin kullanılması önerilir.

## AI sohbetini kimlerin kullanabileceğini yapılandırma

[AI sohbetini yapılandırdıysanız](../chat/), hangi kullanıcı gruplarının sohbet özelliğini kullanmasına izin verileceğini seçebileceğiniz bir seçenek burada görünür.

## Kullanıcıları yönetme

Kullanıcıları yönetmenin iki yolu vardır:

- Sahip izinleriyle web arayüzünü kullanmak
- Sunucuda komut satırını kullanmak

Web uygulamasına ilk kez erişmek için gereken sahip hesabı, boş bir kullanıcı veritabanıyla Gramps Web'e erişildiğinde otomatik olarak başlatılan başlangıç sihirbazında eklenebilir.

### Komut satırında kullanıcıları yönetme

[Docker Compose](../deployment/) kullanırken temel komut şudur:

```bash
docker compose run grampsweb python3 -m gramps_webapi user COMMAND [ARGS]
```

`COMMAND`, `add`, `set-password` veya `delete` olabilir. Sözdizimini ve olası yapılandırma seçeneklerini görmek için `[ARGS]` yerine `--help` kullanın.

`set-password NAME`, mevcut bir kullanıcı için eski parolaya ihtiyaç duymadan yeni bir parola belirler. Örneğin, artık hiç kimse oturum açamıyorsa ve parola sıfırlama için e-posta ayarlanmamışsa kullanılabilir (Gramps Web API 3.26+). Parola gösterilmeden iki kez sorulur; böylece parola kabuk geçmişine kaydedilmez. Kullanıcının tüm oturumları sonlandırılır.

### Kendi kendine kayıt olan kullanıcıları onaylama

Bir kullanıcı kendi kendine kayıt olduğunda hemen erişim izni verilmez. Yeni kullanıcı kaydı hakkında ağaç sahibine bir e-posta gönderilir ve kullanıcıya e-posta adresini doğrulaması için bir e-posta isteği gönderilir. E-posta adresinin başarıyla doğrulanması, kullanıcının rolünü `unconfirmed` durumundan `disabled` durumuna değiştirir. Kullanıcı hesabı bu iki rolden herhangi birindeyken kullanıcı oturum açamaz. Kullanıcının oturum açmasına izin verilmeden önce ağaç sahibi, kullanıcının isteğini incelemeli ve kullanıcıya uygun bir rol atamalıdır.
