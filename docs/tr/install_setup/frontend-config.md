---
title: Ön yüzü özelleştirme
description: config.js dosyasındaki seçeneklerle Gramps Web ön yüzünün davranışını değiştirme.
---

Gramps Web ön yüzü, bir dizi statik HTML, CSS ve Javascript dosyası olarak dağıtılan bir uygulamadır. Normalde ön yüz için özel bir yapılandırma gerekmez. Ancak dağıtımın kök dizinindeki `config.js` dosyasında uygun seçenekleri ayarlayarak bazı davranışları değiştirebilirsiniz.

Dosya aşağıdaki yapıya sahip olmalıdır:

```javascript
window.grampsjsConfig = {
    option: value
}
```

[Docker Compose tabanlı kurulumu](../deployment/) kullanıyorsanız `config.js` dosyasını `docker-compose.yml` dosyanızın yanına oluşturun. Ardından `grampsweb:` bloğunun `volumes:` bölümüne aşağıdaki son satırı ekleyerek dosyayı bağlayın:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Değişikliği uygulamak için `docker compose up -d` komutunu çalıştırın. Bunu yapmadan önce dosyayı oluşturun: dosya eksikse Docker bunun yerine aynı ada sahip bir dizin oluşturur. Dosyayı daha sonra düzenlerseniz `docker compose restart grampsweb` komutunu çalıştırın.

Aşağıdaki seçenek anahtarları mevcuttur.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | true ise gezinme çubuğundaki DNA bağlantısını gizler.
`hideRegisterLink` | boolean | true ise oturum açma sayfasındaki kayıt bağlantısını gizler. Bu seçenek birden çok ağaç içeren dağıtımlar için kullanılmalıdır. Yalnızca bağlantıyı gizler; kayda izin vermemek için [sunucu yapılandırmasında](../configuration/) `REGISTRATION_DISABLED` ayarını yapın; bu ayar, Gramps Web API 3.26'dan itibaren bağlantıyı da gizler.
`loginRedirect` | string | Oturum açılmamışken "login" veya "register" dışındaki herhangi bir sayfaya gidildiğinde yönlendirilecek URL
`mapBaseStyleLight` | string | Açık temadaki temel harita için MapLibre stil URL'si (varsayılan: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | Koyu temadaki temel harita için MapLibre stil URL'si (varsayılan: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | OpenHistoricalMap katmanı için MapLibre stil URL'si (varsayılan: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | false ise [Wikidata binaları](../../user-guide/map/#wikidata-buildings) katmanını haritadan kaldırır (varsayılan: true)
`pluginDevUrl` | string | [Eklenti geliştirme](../../development/plugins/) sırasında yüklenecek bir eklentinin adresi. Yalnızca yerel adresler kabul edilir.
`pluginMirrors` | array | Eklentilerin yüklenebileceği siteler (varsayılan: `https://plugins.grampsweb.org`), [aşağıya](#plugins) bakın
`pluginsEnabled` | boolean | false ise hiçbir [eklenti](../../administration/plugins/) yüklenemez veya çalıştırılamaz (varsayılan: true)

## Eklentiler

Ağaç sahipleri [eklentileri](../../administration/plugins/) yükleyebilir ve her kullanıcı bunları yükleyip yüklememeye karar verir. Eklentileri sunucunun tamamı için devre dışı bırakmak üzere `pluginsEnabled` değerini `false` olarak ayarlayın:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

Eklentiler `https://plugins.grampsweb.org` adresinden yüklenir. [Başka bir yansıyı](../../development/plugins/#host-your-own-plugins) kullanmak için `pluginMirrors` ayarını yapın. Bu ayar varsayılanın yerini alır; varsayılanı korumak istiyorsanız her ikisini de listeleyin:

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Eklentiler yalnızca Gramps Web HTTPS üzerinden veya `localhost` üzerinde sunuluyorsa yüklenir. Web sunucunuz bir Content Security Policy gönderiyorsa `script-src` içinde `blob:` adresine ve `connect-src` içinde yansılarının adreslerine izin vermelidir.
