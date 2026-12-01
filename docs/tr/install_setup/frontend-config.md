---
title: Ön yüzü özelleştirme
---

Gramps Web ön yüzü, statik HTML, CSS ve Javascript dosyalarından oluşan bir set olarak dağıtılan bir Javascript uygulamasıdır. Normalde ön yüz için özel bir yapılandırma gerekmez. Ancak bazı davranışlar, dağıtımın kök dizinindeki `config.js` dosyasında uygun seçenekler ayarlanarak değiştirilebilir.

Dosya aşağıdaki yapıya sahip olmalıdır:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Aşağıdaki seçenek anahtarları mevcuttur.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | True ise gezinme çubuğundaki DNA bağlantısını gizler.
`hideRegisterLink` | boolean | True ise oturum açma sayfasındaki kayıt bağlantısını gizler. Bu seçenek çoklu ağaç dağıtımları için kullanılmalıdır. Yalnızca bağlantıyı gizler; kayda izin vermemek için [sunucu yapılandırmasında](../configuration/) `REGISTRATION_DISABLED` değerini ayarlayın. Gramps Web API 3.26'dan itibaren bu değer bağlantıyı da gizler.
`loginRedirect` | string | Oturum açılmamışken "login" veya "register" dışındaki herhangi bir sayfaya gidildiğinde yönlendirilecek URL
`mapBaseStyleLight` | string | Açık temadaki temel harita için MapLibre stil URL'si (varsayılan: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | Koyu temadaki temel harita için MapLibre stil URL'si (varsayılan: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | OpenHistoricalMap katmanı için MapLibre stil URL'si (varsayılan: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | False ise haritadaki [Wikidata binaları](../../user-guide/map/#wikidata-buildings) katmanını kaldırır (varsayılan: true)
