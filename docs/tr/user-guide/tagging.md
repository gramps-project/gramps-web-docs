---
title: Fotoğraflarda kişileri etiketleme
description: Gramps Web'de otomatik yüz algılama ile kişileri ve diğer nesneleri fotoğraf bölgelerine bağlama.
---

Gramps Web, Gramps Desktop'a benzer şekilde fotoğraflardaki kişileri etiketlemenize ve kişiyi medya nesnesine bağlamanıza olanak tanır. Bu işlem, otomatik yüz algılama sayesinde kolaylaştırılmıştır.

Bir görüntünün bölgesi yalnızca bir kişiye değil, aynı zamanda bir aileye, olaya, yere, kaynağa veya atfa da bağlanabilir; örneğin bir fotoğraftaki binaya ya da taranmış bir sayfadaki bir atfa. Bir nesne, aynı görüntüde birden fazla bölgeye sahip olabilir; örneğin aynı kişinin birden fazla fotoğrafının bulunduğu bir albüm sayfasında.

## Bölge bağlama

Bir görüntü bölgesini bir nesneye bağlamak için şu adımları izleyin:

- Medya nesnesinin ayrıntı görünümünü açın; örneğin tam ekran önizlemede "ayrıntıları göster" seçeneğine tıklayın.
- Sağ alt köşedeki mavi düzenleme düğmesine tıklayın. Bu düğmeyi görmüyorsanız kullanıcı hesabınızın düzenleme izinleri yoktur.
- Görüntünün üzerine yerleştirilmiş olarak, algılanan yüzlere karşılık gelen kesik kenarlıklı kutular göreceksiniz. Seçmek için bir kutuya tıklayın.
- Bunun yerine kendiniz bir bölge çizmek için
<svg style="width:24px;height:24px;top:6px;position:relative;opacity:0.6;" viewBox="0 0 24 24">
    <path fill="currentColor" d="M13,17H17V13H19V17H23V19H19V23H17V19H13V17M11,17V19H9V17H11M7,17V19H5V17H7M19,9V11H17V9H19M19,5V7H17V5H19M15,5V7H13V5H15M11,5V7H9V5H11M7,5V7H5V5H7M7,13V15H5V13H7M7,9V11H5V9H7Z" />
</svg>
düğmesine tıklayın ve görüntünün üzerine bir dikdörtgen sürükleyin. Çizim, dokunmatik ekranlarda da çalışır.
- "Bağla" düğmesine tıklayın ve mevcut bir kişi, aile, olay, yer, kaynak veya atıf seçin.

Bağlı bölgeler, düz bir kenarlıkla ve bağlı nesnenin adını ve türünün simgesini içeren bir etiketle gösterilir. Görüntünün tam ekran görünümünde, bağlı bir bölgeye tıklamak bağlı nesneyi açar.

## Bölge düzenleme

Düzenleme modunda, seçmek için bağlı bir bölgeye tıklayın. Ardından şunları yapabilirsiniz:

- sürükleyerek **taşıyabilir** veya dört köşe tutamacını kullanarak **yeniden boyutlandırabilirsiniz**. Değişiklik, fare düğmesini bıraktığınızda veya parmağınızı kaldırdığınızda kaydedilir.
- "Bağla" düğmesiyle bölgeyi **farklı bir nesneye** bağlayabilirsiniz.
- Onayladıktan sonra
<svg style="width:24px;height:24px;top:6px;position:relative;opacity:0.6;" viewBox="0 0 24 24">
    <path fill="currentColor" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" />
</svg>
düğmesiyle bölgeyi **silebilirsiniz**. Bu işlem, nesne ile görüntü arasındaki bağlantıyı kaldırır, ancak nesnenin kendisini silmez.

Seçimi temizlemek ve çizim modundan çıkmak için Escape tuşuna basın veya "Seçimi temizle" düğmesine tıklayın.

Bölgeler klavyeyle de kullanılabilir: aralarında geçiş yapmak için Tab tuşuna, düzenleme modunda bir bölgeyi seçmek veya tam ekran görünümünde bağlı nesneyi açmak için Enter ya da Boşluk tuşuna basın.
