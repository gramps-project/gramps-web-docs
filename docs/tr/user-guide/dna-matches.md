---
title: DNA eşleşmeleriyle çalışma
description: Gramps Web'de otozomal DNA eşleşmesi verilerinin nasıl girileceği, görüntüleneceği ve düzenleneceği ve ilişki tahminlerinin ağacınızla nasıl karşılaştırılacağı.
---

DNA eşleşmeleri, işaretleyicilerin (tek nükleotid polimorfizmlerinin kısaltması olan ve &ldquo;snips&rdquo; şeklinde telaffuz edilen SNP'ler) varlığıyla belirlenen, iki kişi arasındaki uyumlu DNA segmentleridir.

Bu verileri elde etmek için, DNA segmenti eşleşme verilerini görüntülemenize olanak tanıyan bir eşleşme veritabanına yüklenmiş bir DNA testine erişiminiz olması gerekir (ör. MyHeritage, Gedmatch, FamilytreeDNA). Gramps Web eşleştirme işlemini kendisi gerçekleştirmez; yalnızca yüklediğiniz verilere erişebilir.

## DNA eşleşmesi verilerini girme

DNA eşleşmesi verilerini girmek için [düzenleme izinlerine](../../install_setup/users/) sahip olmanız gerekir; çünkü veriler Gramps veritabanında bir not olarak saklanır. Ana menüden erişilebilen DNA görünümü, bu verileri doğru biçimde girmek için kullanışlı bir yol sağlar.

Yeni bir eşleşme girmek için sağ alt köşedeki + düğmesine tıklayın. Açılan iletişim kutusunda iki kişiyi seçin. &ldquo;First person&rdquo; ve &ldquo;Second person&rdquo; alanlarının farklı şekilde ele alındığını unutmayın: eşleşme, birinci kişiden ikinci kişiye yönelik bir ilişkilendirme olarak saklanır. DNA eşleşmesi görünümünde ve kromozom tarayıcısında yalnızca birinci kişi seçilebilir. Genellikle birinci kişi, DNA testine erişiminiz olan kişi; ikinci kişi ise daha uzak bir akrabadır.

İkinci kişi veritabanında yoksa, önce kullanıcı arayüzünün sağ üst köşesindeki &ldquo;Create person&rdquo; düğmesini kullanarak bu kişiyi oluşturmanız gerekir. Kişiyi oluşturduktan sonra DNA eşleşmesi görünümüne dönüp yeni oluşturulan kişiyi seçebilirsiniz.

Ardından ham verileri metin alanına yapıştırın. Veriler, genellikle kromozom numarasını, eşleşmenin başlangıç ve bitiş konumunu, eşleşmedeki SNP sayısını ve eşleşmenin santimorgan (cM) cinsinden uzunluğunu içeren, virgülle veya sekmeyle ayrılmış bir eşleşme tablosu olmalıdır. Eşleşme verilerini içeren bir dosyayı metin alanına sürükleyip bırakabilirsiniz.

Böyle bir tablonun en basit örneği şöyledir:

```csv
Chromosome,Start Location,End Location,Centimorgans,SNPs
6,6358001,18115715,19.6,7424
7,150135758,154205894,10.9,2816
```

Biçim geçerliyse, metin alanının altında tablo biçiminde bir önizleme gösterilir. 

Son olarak, eşleşmeyi veritabanına kaydetmek için &ldquo;Save&rdquo; düğmesine tıklayın.

## DNA eşleşmesi verilerini görüntüleme

DNA eşleşmesi görünümünde, ilişkili bir DNA eşleşmesi bulunan her kişiyi seçmenize olanak tanıyan bir açılır liste vardır. Bir kişi seçildiğinde, o kişinin eşleşmeleri bir tabloda listelenir: eşleşen kişinin adı, seçilen kişiyle ilişkisi, paylaşılan DNA'nın santimorgan (cM) cinsinden toplam uzunluğu, paylaşılan segment sayısı ve bu segmentlerin en büyüğünün uzunluğu.

Ağaçta zaten konumlandırılmış olan eşleşmeler için ilişki sütununda, ağaçta kaydedilen ilişki gösterilir (Gramps veritabanından otomatik olarak belirlenir). Ağaçta seçilen kişiyle akrabalığı bulunmayan eşleşmeler içinse paylaşılan DNA'dan tahmin edilen ilişki, "≈" işaretiyle gösterilir.

Bir eşleşmeye tıklamak, paylaşılan DNA'nın özetini, [ilişki tahminini](#relationship-estimate), ağaçtaki ilişkinin grafiğini ve segment listesini içeren sayfasını açar. Her segment, baba veya anne tarafında olup olmadığını gösterir. Taraf, ham verilerde `Side` adlı bir sütunda baba tarafı için `P` veya anne tarafı için `M` belirtilerek manuel olarak girilebilir ya da en yakın ortak atadan otomatik olarak belirlenebilir. Segmentlerin yanındaki indirme düğmesi, segmentleri eşleşme iletişim kutusunun kabul ettiği biçimde bir CSV dosyası olarak kaydeder.

## İlişki tahmini

Paylaşılan DNA, belirli bir ilişkinin kanıtı değildir: iki akrabanın paylaştığı DNA miktarı büyük ölçüde değişir ve farklı ilişkiler örtüşür. Bu nedenle Gramps Web, paylaşılan segmentlerin sayısı ve uzunluklarından hesaplanan olasılıklarıyla birlikte olası ilişkilerin bir aralığını gösterir (Gramps Web API 3.26 veya daha yeni bir sürüm gerektirir).

İlişkiler *derecelerine* göre gruplandırılır:

- **Ebeveyn veya çocuk** ve **Öz kardeş** kendi başlarına gösterilir.
- **2. derece akraba**, üvey kardeşleri, büyükanne ve büyükbabaları, torunları, teyze, hala, amca, dayı, yeğen ve kız/erkek yeğenleri kapsar.
- **3. derece akraba**, birinci kuzenleri, büyük büyükanne ve büyükbabaları, büyük teyze, büyük hala, büyük amca ve büyük dayıları ve üvey teyze, hala, amca ve dayıları kapsar.
- Sonraki her derece yaklaşık bir nesil daha uzak bir ilişkiyi ifade eder; örneğin, bir kez uzaklaştırılmış birinci kuzenler 4. derece, ikinci kuzenler ise 5. derecedir. 9. derece ve sonrası "9+" olarak gruplandırılır.

Aynı dereceye sahip ilişkiler ortalama olarak yaklaşık aynı miktarda DNA paylaşır; bu nedenle yalnızca DNA, bunları birbirinden ayıramaz. Aralarında karar vermek için kişilerin yaşlarını kullanın – 60 yaşındaki bir kişinin 30 yaşındaki 2. derece akrabasının büyük ebeveyninden ziyade yeğeni olması daha olasıdır.

Tahmin, yakın akrabalar için en güvenilirdir. Uzak ilişkilerde eşleşmeler yalnızca birkaç segment paylaşır ve olasılıklar birkaç dereceye dağılır.

### Ağacı DNA ile karşılaştırma

Eşleşme ağaçta konumlandırılmışsa Gramps Web, paylaşılan DNA'nın orada kaydedilen ilişkiyle uyuşup uyuşmadığını kontrol eder. DNA bu ilişki için çok olası değilse eşleşmeler tablosunda bir uyarı simgesi ve eşleşme sayfasında bir uyarı gösterilir. Köşeli parantez içindeki sayı, örneğin "1 : 500", DNA'nın kaydedilen ilişki için olasılığını en olası ilişki için olasılığıyla karşılaştırır.

Bir uyarı, daha yakından incelemek için bir nedendir; hata olduğunun kanıtı değildir. Yaygın nedenler şunlardır:

- yanlış ebeveyn gibi ağaçtaki bir hata,
- bilinmeyen bir evlat edinme veya farklı bir biyolojik baba gibi yanlış atfedilmiş ebeveynlik,
- eksik eşleşme verileri; örneğin test hizmetinden yalnızca yüksek bir eşik üzerindeki segmentler kopyalanmışsa,
- birden fazla hat üzerinden kurulan ilişkiler; örneğin hem anne hem de baba tarafından akraba olan kişilerin ("soy ağacı çökmesi") beklenenden daha fazla DNA paylaşması.

Evlat edinme yoluyla olanlar gibi doğum yoluyla kurulmamış ilişkiler kontrol edilmez.

## Eşleşmeyi düzenleme

Bir eşleşmeyi düzenlemek için sayfasını açıp düzenleme düğmesine tıklayın veya `e` tuşuna basın. Ham verileri değiştirebileceğinizi, ancak eşleşmeyle ilişkilendirilmiş kişileri değiştiremeyeceğinizi unutmayın – kişileri değiştirmek istiyorsanız eşleşmeyi silip yeni bir eşleşme oluşturmanız gerekir.

## Özel eşleşmeler

Eşleşme ekleme ve düzenleme iletişim kutularında bir **Private** anahtarı bulunur. Segmentleri de dahil olmak üzere özel bir eşleşme, özel kayıtları görüntüleyemeyen kullanıcılardan gizlenir. Özel eşleşmeler, diğer herkes için kilit simgesiyle işaretlenir. Gizlilik hakkında daha fazla bilgi için [Özel kayıtlar](../privacy/) bölümüne bakın.

## Gramps Desktop'ta eşleşme verileriyle çalışma

DNA eşleşmesi verileri, Gramps veritabanında bir not olarak saklanır. Biçim, Gramps Desktop için kullanılabilen 
[DNA Segment Map Addon](https://gramps-project.org/wiki/index.php/Addon:DNASegmentMapGramplet) ile uyumludur. Bu eklentinin wiki sayfasında verilerin nasıl elde edileceği, nasıl yorumlanacağı ve Gramps'a nasıl girileceği hakkında daha fazla ayrıntı bulunur.

:::note
Gramps Web API v2.8.0, daha geniş bir ham DNA eşleşmesi verisi aralığının kabul edilmesini sağlayan bazı değişiklikler getirdi; bu özellik henüz Gramps Desktop Eklentisi'nde kullanılamamaktadır. Gramps Desktop Eklentisi, gelecekte aynı biçimleri destekleyecek şekilde güncellenecektir.
:::
