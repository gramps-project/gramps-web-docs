---
title: Telemetri
description: Bir Gramps Web sunucusunun hangi anonim telemetri verilerini gönderdiği, bunun nedeni ve nasıl devre dışı bırakılacağı.
---

Gramps Web API 3.2.0 sürümünden itibaren Gramps Web, varsayılan olarak her 24 saatte bir tamamen anonimleştirilmiş telemetri verilerini Gramps Web ekibi tarafından kontrol edilen bir analiz uç noktasına gönderir. Bu sayfa, toplanan telemetri verileri, bunların nasıl kullanıldığı ve istenirse nasıl devre dışı bırakılacağı hakkında bilgi içerir.

## Hangi veriler toplanır?

Telemetri verileri aşağıdaki biçimde küçük bir JSON yüküdür:

```json
{
  "server_uuid": "c04325bfa7ae4578bcf134ec8fc046a7",
  "tree_uuid": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
  "timestamp": 1701234567,
}
```

Kendiniz de [kaynak kodunda](https://github.com/gramps-project/gramps-web-api/blob/master/gramps_webapi/api/telemetry.py#L83-L87) kontrol edebileceğiniz gibi, sunucu ve ağaç tanımlayıcıları sunucu ve ağaç için benzersizdir, ancak kişiyi tanımlayabilecek herhangi bir bilgi içermez. `timestamp`, Unix zaman damgası olarak geçerli zamandır

## Veriler neden toplanır?

Günde bir kez benzersiz bir tanımlayıcı göndermek, Gramps Web ekibinin Gramps Web çalıştıran benzersiz sunucuların ve kullanılan benzersiz ağaçların sayısını takip etmesini sağlar.

Bu, harita döşemeleri gibi Gramps Web tarafından kullanılan harici hizmetler üzerindeki etkiyi anlamak açısından önemlidir.

## Veriler nasıl toplanır?

Gramps Web API sunucunuza bir istek yapıldığında, son 24 saat içinde telemetri gönderilip gönderilmediğini (yerel önbellekteki bir anahtar kontrol edilerek) denetler. Gönderilmemişse, yukarıdaki yük verileri günlüğe kaydeden bir uç noktaya gönderilir.

Günlük kaydı uç noktası Google Cloud Run üzerinde barındırılır ve doğrudan [açık kaynaklı bir depodan](https://github.com/DavidMStraub/cloud-run-telemetry) dağıtılır; böylece verilerin nasıl işlendiğini inceleyebilirsiniz.

## Verilerle ne yapılacak?

Her şeyden önce, varsayımsal olarak toplanabilecek anonimleştirilmiş yükün ötesindeki hiçbir veri (sunucunun IP adresi gibi) Gramps Web ekibi tarafından kullanılmayacaktır.

Toplanan anonimleştirilmiş kimlikler ve zaman damgası, aşağıdaki gibi grafikler oluşturmak üzere birleştirilecektir:

- Zamanın fonksiyonu olarak etkin Gramps Web kurulumlarının sayısı
- Zamanın fonksiyonu olarak etkin Gramps Web ağaçlarının sayısı

Bu grafikler Gramps Web belgeleri sitesinde yayımlanacaktır.

## Telemetri nasıl devre dışı bırakılır?

İstatistik verileri Gramps Web ekibi için yararlı olduğundan ve kişiyi tanımlayabilecek hiçbir verinin gönderilmediğinden emin olduğumuzdan, **telemetriyi devre dışı bırakmazsanız minnettar oluruz!**

Bununla birlikte Gramps Web, kullanıcıları tamamen kontrol sahibi kılar; dolayısıyla isterseniz bu özelliği devre dışı bırakmayı elbette seçebilirsiniz.

Bunu yapmak için `DISABLE_TELEMETRY` yapılandırma seçeneğini `True` olarak ayarlamanız yeterlidir (örneğin `GRAMPSWEB_DISABLE_TELEMETRY` ortam değişkenini `true` olarak ayarlayarak &ndash; ayrıntılar için [yapılandırma belgelerine](../configuration/) bakın).
