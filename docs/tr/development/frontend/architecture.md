---
title: Mimari
description: 'Gramps Web ön yüzünün mimarisi: web bileşenleri, veri akışı ve kimlik doğrulama.'
---

## Bileşenler

Ön yüz, web bileşenlerinden oluşturulmuştur. Bunlar `src` dizinindeki Javascript dosyalarında tanımlanır.

Genellikle her dosya, şu ifadeyle başlayan
```javascript
class GrampsjsSomeElement extends LitElement
```
ve şu ifadeyle sona eren
```javascript
customElements.define('grampsjs-some-element', GrampsjsSomeElement)`
```
tek bir bileşen tanımlar. Bu ifade, başka yerlerde kullanılabilen yeni `grampsjs-some-element` HTML öğesini tanımlar.

`index.html` içine dahil edilen ana giriş noktası, `GrampsJs.js` içinde tanımlanan `gramps-js` öğesidir. Bu öğe, tüm ayrı sayfaların (yola/URL'ye göre gösterilen veya gizlenen öğelere karşılık gelir), menünün ve yönlendirmenin tanımını içerir.

`src/views` dizinindeki bileşenler genellikle arka uçtan veri alan tam sayfa bileşenlerine (ör. kişiler listesi görünümü) karşılık gelirken, `src/components` dizinindeki bileşenler genellikle verilerini üst öğeleri tarafından sağlanan özniteliklerden alan ve görünümlerin içinde kullanılan daha küçük yapı taşlarıdır. Ancak bu ayrım kesin değildir.

## Veri akışı

Veriler, kimlik doğrulamayı otomatik olarak yöneten `src/api.js` dosyasındaki `apiGet`, `apiPut` ve `apiPost` yöntemleri aracılığıyla Arka Uç/API ile değiş tokuş edilir.

Veriler, özellikler aracılığıyla üst bileşenlerden alt bileşenlere aktarılır (ör. [Lit belgelerine](https://lit.dev/docs/components/properties/) bakın).

Verilerin bir alt bileşenden üst bileşene geri aktarılması gerektiğinde, `src/api.js` dosyasındaki `fireEvent` işleviyle tetiklenebilen ve Lit'in `@` söz dizimi kullanılarak dinlenebilen özel olaylar kullanılır [(belgeler)](https://lit.dev/docs/components/events/).

## Kimlik doğrulama

Yenileme belirteci ve kimlik doğrulama belirteci, tarayıcının yerel depolama alanında saklanır. Bir API çağrısı yapıldığında belirtecin süresi dolmuşsa, yeni bir erişim belirteci almak için saklanan yenileme belirteci kullanılır ve API çağrısı tekrarlanır.

Erişim belirtecinin taleplerinde saklanan kullanıcının yetkilendirme kapsamı, `getPermissions` işleviyle alınır ve üst düzey `GrampsJs` öğesinde `canAdd`, `canEdit`, `canManageUsers` boolean özelliklerini ayarlamak için kullanılır. Bu özellikler, yetkilendirmeye özgü işlevleri uygulamak üzere alt öğelere aktarılır.
