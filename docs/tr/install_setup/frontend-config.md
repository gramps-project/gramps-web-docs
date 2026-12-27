---
title: Ön yüzü özelleştirme
description: config.js dosyasındaki seçeneklerle Gramps Web ön yüzünün davranışını değiştirme.
---

Gramps Web ön yüzü, bir dizi statik HTML, CSS ve JavaScript dosyası olarak dağıtılan bir JavaScript uygulamasıdır. Normalde ön yüz için özel bir yapılandırma gerekmez. Ancak bazı davranışlar, dağıtımın kök dizinindeki `config.js` dosyasında uygun seçenekler ayarlanarak değiştirilebilir.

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

Değişikliği uygulamak için `docker compose up -d` komutunu çalıştırın. Bunu yapmadan önce dosyayı oluşturun: dosya yoksa Docker bunun yerine aynı ada sahip bir dizin oluşturur. Dosyayı daha sonra düzenlerseniz `docker compose restart grampsweb` komutunu çalıştırın.

Aşağıdaki seçenek anahtarları mevcuttur.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | true ise gezinme çubuğundaki DNA bağlantısını gizler.
`hideRegisterLink` | boolean | true ise oturum açma sayfasındaki kayıt bağlantısını gizler. Bu seçenek birden çok ağaç içeren dağıtımlarda kullanılmalıdır. Yalnızca bağlantıyı gizler; kayda izin vermemek için [sunucu yapılandırmasında](../configuration/) `REGISTRATION_DISABLED` değerini ayarlayın; bu değer Gramps Web API 3.26'dan itibaren bağlantıyı da gizler.
`loginRedirect` | string | Oturum açılmamışken "login" veya "register" dışındaki herhangi bir sayfaya gidildiğinde yönlendirilecek URL
`mapBaseStyleLight` | string | Açık temadaki temel harita için MapLibre stil URL'si (varsayılan: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | Koyu temadaki temel harita için MapLibre stil URL'si (varsayılan: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | OpenHistoricalMap katmanı için MapLibre stil URL'si (varsayılan: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | false ise [Wikidata binaları](../../user-guide/map/#wikidata-buildings) katmanını haritadan kaldırır (varsayılan: true)
`pluginDevUrl` | string | [Eklenti geliştirme](../../development/plugins/) sırasında yüklenecek eklentinin adresi. Yalnızca yerel adresler kabul edilir.
`pluginMirrors` | array | Eklentilerin yüklenebileceği siteler (varsayılan: `https://plugins.grampsweb.org`), [aşağıya](#plugins) bakın
`pluginsEnabled` | boolean | true ise ağaç sahipleri [eklentileri](../../administration/plugins/) yükleyebilir (varsayılan: false)

## Eklentiler

Ağaç sahiplerinin [eklentileri](../../administration/plugins/) yüklemesine izin vermek için `pluginsEnabled` değerini ayarlayın:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true
}
```

Eklentiler `https://plugins.grampsweb.org` adresinden yüklenir. [Başka bir yansıyı](../../development/plugins/#host-your-own-plugins) kullanmak için `pluginMirrors` değerini ayarlayın. Bu, varsayılanı değiştirir; varsayılanı korumak istiyorsanız her iki adresi de listeleyin:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true,
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Eklentiler yalnızca Gramps Web HTTPS üzerinden veya `localhost` üzerinde sunuluyorsa yüklenir. Web sunucunuz bir İçerik Güvenlik Politikası gönderiyorsa `script-src` içinde `blob:` değerine ve `connect-src` içinde yansılarının adreslerine izin vermelidir.
