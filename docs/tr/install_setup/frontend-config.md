---
title: Ön yüzü özelleştirme
description: config.js dosyasındaki seçeneklerle Gramps Web ön yüzünün davranışını değiştirme.
---

Gramps Web ön yüzü, bir dizi statik HTML, CSS ve Javascript dosyası olarak dağıtılan bir Javascript uygulamasıdır. Normalde ön yüz için özel bir yapılandırma gerekmez. Ancak dağıtımın kök dizinindeki `config.js` dosyasında uygun seçenekleri ayarlayarak bazı davranışları değiştirebilirsiniz.

Dosya aşağıdaki yapıya sahip olmalıdır:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Aşağıdaki seçenek anahtarları mevcuttur.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | true ise gezinme çubuğundaki DNA bağlantısını gizler.
`hideRegisterLink` | boolean | true ise giriş sayfasındaki kayıt bağlantısını gizler. Bu seçenek birden fazla ağaç içeren dağıtımlarda kullanılmalıdır. Yalnızca bağlantıyı gizler; kayda izin vermemek için [sunucu yapılandırmasında](../configuration/) `REGISTRATION_DISABLED` değerini ayarlayın. Gramps Web API 3.26'dan bu yana bu işlem de bağlantıyı gizler.
`loginRedirect` | string | Giriş yapılmadığında "login" veya "register" dışındaki herhangi bir sayfaya gidildiğinde yönlendirilecek URL
`mapBaseStyleLight` | string | Açık temadaki temel harita için MapLibre stil URL'si (varsayılan: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | Koyu temadaki temel harita için MapLibre stil URL'si (varsayılan: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | OpenHistoricalMap katmanı için MapLibre stil URL'si (varsayılan: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | false ise [Wikidata binaları](../../user-guide/map/#wikidata-buildings) katmanını haritadan kaldırır (varsayılan: true)
