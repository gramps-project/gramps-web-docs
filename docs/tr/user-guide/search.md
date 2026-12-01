---
title: Arama
description: Gramps Web'in tam metin araması ve arama söz dizimiyle kişileri, yerleri, kaynakları ve diğer kayıtları bulma.
---

Arama sayfasına, üst uygulama çubuğundaki büyüteç simgesine tıklayarak veya `s` [klavye kısayoluna](../shortcuts/) basarak erişebilirsiniz.

## Tam metin araması

Arama alanına bir sorgu yazın. Sonuçlar, ikinci karakterden itibaren siz yazdıkça görünür; tek karakterle arama yapmak için Enter tuşuna basın. Gramps Web tüm nesne türlerinde (kişiler, aileler, olaylar, yerler, kaynaklar, alıntılar, depolar, notlar ve medya) arama yapar ve eşleşen sonuçları alaka düzeyine göre sıralayarak döndürür. Aramayı temizlemek için alandaki temizleme düğmesine tıklayın veya Escape tuşuna basın.

Her sonuçta nesne türü, adı ve bazı ayrıntılar gösterilir; örneğin bir kişinin doğumu ve ölümü, bir ailenin evliliği, bir kaynağın yazarı veya bir notun ilk satırı. İlgili ayrıntı sayfasını açmak için herhangi bir sonuca tıklayın.

## Arama söz dizimi

- **Tüm kelimeler eşleşmelidir.** `Müller Berlin`, her iki kelimeyi de içeren nesneleri bulur.
- **`or`**, iki kelimeden herhangi birini içeren nesneleri bulur; örneğin `Meyer or Maier`. Kelimelerin arasına `and` de yazılabilir, ancak bunun bir farkı yoktur.
- `or`, doğrudan yanında bulunan kelimeler için geçerlidir: `Meyer or Maier Berlin`, "(Meyer or Maier) and Berlin" anlamına gelir. Parantezler desteklenmez.
- **Tırnak işaretleri**, bir ifadeyle, yani kelimelerin bu sıradaki hâliyle eşleşir: `"Johann Georg"`.
- **Joker karakter:** Sondaki `*`, herhangi bir son ekle eşleşir; örneğin `Mey*`, "Meyer", "Meyers", "Meyerhofer" vb. ile eşleşir. Bu, ifadeler için de çalışır: `"Johann Georg"*`.
- **Son kelime tamamlanır.** Sorgu bir harf veya rakamla bitiyorsa, sonu `*` ile bitiyormuş gibi aranır; bu nedenle `Anna Smi`, zaten "Anna Smith" ifadesini bulur. Son kelimeyi tam olarak aramak için sorguyu bir boşlukla bitirin veya kelimeyi tırnak içine alın. Aynı durum nesne seçicilerinin arama kutuları ve [harita](../map/#search) için de geçerlidir.
- `or` ve `and` herhangi bir büyük-küçük harf kullanımında tanınır. Bu kelimelerden birinin kendisini aramak için kelimeyi tırnak içine alın.
- Kelimeler hariç tutulamaz; "not" seçeneği yoktur.

## Arama neleri bulur?

- Aksanların eşleşmesi gerekmez: "Müller" ayrıca "Muller" ifadesini, "muller" ise "Müller" ifadesini bulur.
- Aileler ve olaylar, ilgili kişilerin adlarıyla da bulunur; örneğin "Müller", Müller adındaki herkesin ailelerini ve olaylarını bulur. Bu sonuçlar, doğrudan eşleşmelerin altında sıralanır.
- Standart türler, arayüz dilinizdeki adlarıyla bulunur; örneğin Almanca arayüzde "Taufe", vaftizleri bulur.
- Alt çizgiler kelimeleri ayırır; bu nedenle "microfilm", `scanned_microfilm.png` adlı bir medya dosyasını bulur.
- Özel kayıtları görüntüleyemeyen kullanıcılar, özel bilgiler aracılığıyla nesneleri bulamaz; örneğin özel bir üyenin adı üzerinden bir aileyi bulamazlar.

## Nesne türüne göre filtreleme

Arama alanının altında, her nesne türü için bulunan geçiş düğmeleri (Kişiler, Aileler, Olaylar, Yerler, …), sonuçları bir veya daha fazla belirli türle sınırlandırmanızı sağlar. Varsayılan olarak tüm türlerde arama yapılır. Bir veya daha fazla geçiş düğmesini etkinleştirdiğinizde sonuçlar yalnızca bu türlerle sınırlandırılır.
