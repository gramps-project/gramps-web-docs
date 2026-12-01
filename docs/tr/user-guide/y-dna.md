---
title: Y-DNA Analizi için Gramps Web'i Kullanma
description: Gramps Web'in ham SNP verilerinden bir kişinin Y-DNA haplogrubunu nasıl belirlediği ve Y kromozomu ağacında baba soyunu nasıl gösterdiği.
---

:::note[Not]
Bu özellik için Gramps Web API sürüm 3.3.0 veya üzeri ve Gramps Web ön yüz sürüm 25.9.0 veya üzeri gerekir.
:::

Gramps Web'deki Y-DNA görünümü, bir kişinin en olası Y-DNA haplogrubunu belirlemek ve türemiş ataları, zaman tahminleriyle birlikte insan Y kromozomu ağacında görüntülemek için ham Y kromozomu tek nükleotid polimorfizmi (SNP) verilerini kullanabilir.

## Y-DNA SNP verilerini edinme ve saklama

Y-DNA SNP verilerini edinmek için bir genetik test hizmeti aracılığıyla Y-DNA testi yaptırmanız gerekir. Sonuç, her biri bir dizeyle (ör. `R-BY44535`) tanımlanan ve mutasyonun mevcut veya yok olduğunu belirten bir `+` ya da `-` işareti içeren mutasyonlar kümesi olarak gösterilir. Gramps Web, test edilen tüm SNP'lerin `SNP1+, SNP2-, SNP3+,...` biçimindeki dizesinin, özel türü `Y-DNA` olan (büyük/küçük harfe duyarlı) bir kişi özniteliğinde saklanmasını bekler. Bu özniteliği Gramps Web veya Gramps Desktop'ta manuel olarak oluşturabilir ya da Gramps Web'deki Y-DNA görünümüne gidip mavi "Ekle" düğmesine tıklayabilir, verileri eklemek istediğiniz kişiyi seçebilir ve SNP dizesini yapıştırabilirsiniz. Her durumda veriler, Gramps veritabanınızdaki bir kişi özniteliği olarak saklanır.

Çeşitli test hizmetlerinden SNP verilerinin nasıl edinileceğine ilişkin talimatlar için [aşağıya](#instructions-for-obtaining-snp-data-from-testing-services) bakın.

## Nasıl çalışır?

Bir kişi SNP verilerini içeren bir `Y-DNA` özniteliğine sahip olduğunda Gramps Web, kişinin insan Y kromozomu ağacındaki en olası konumunu belirlemek için açık kaynaklı [yclade](https://github.com/DavidMStraub/yclade) Python kitaplığını kullanır. Ağaç, on binlerce Y-DNA testine dayanılarak [YFull](https://www.yfull.com/) projesi tarafından oluşturulmuştur. Gramps Web'in YFull ağacının yerel bir kopyasını kullandığını ve bu nedenle hiçbir verinin üçüncü taraflara gönderilmediğini unutmayın.

Ağaç kökten yapraklara doğru taranır ve her düğümde, bu düğümle ilişkili SNP'ler kişinin pozitif ve negatif test edilmiş SNP'leriyle karşılaştırılır; ardından uygun dal izlenir.

Nihai sonuç, ağacın kökünden ( [Y-kromozomal "Âdem"](https://en.wikipedia.org/wiki/Y-chromosomal_Adam)) kişinin SNP verileriyle tutarlı olan en türemiş klada kadar uzanan bir kladlar dizisidir. Her kladın, o klada ait olan YFull veritabanındaki örneklerin yaşlarına dayalı tahmini bir yaşı vardır.

Y kromozomları babadan oğula aktarıldığından bu dizi, kişinin baba soyu atalarının bir bölümüne karşılık gelir.

## Sonuçlar nasıl yorumlanır?

En önemli bilgi, sayfanın üst kısmında gösterilen kişinin en olası haplogrubudur. Bu ad, test edilen ve söz konusu haplogruba ait örneklerin menşe ülkesi gibi daha fazla bilgi içeren [YFull](https://www.yfull.com/) web sitesindeki ilgili sayfaya bağlanır.

Gramps Web'de gösterilen baba soyu ata ağacında, test edilen kişinin hemen üzerindeki kutu, kişinin haplogrubuna ait test edilmiş tüm örneklerin en yakın ortak atasıdır (MRCA). Bu ata için gösterilen tarih, tahmini yaklaşık doğum tarihidir. Onun üzerindeki ata, bu haplogrubu tanımlayan mutasyonun ilk kez ortaya çıktığı atadır.

Y kromozomlarının yavaş mutasyon oranı nedeniyle MRCA yüzlerce yıl geçmişte olabilir. Nadir haplogruplar için (yani şimdiye kadar çok az kişinin test edildiği haplogruplar) bu süre binlerce yıl bile olabilir.

MRCA ile test edilen kişi arasında grafik, ağacınızda belgelenebildiği ölçüde baba soyunu gösterir: baba, onun babası ve bu şekilde en yaşlı kişi ilk sırada olacak şekilde devam eder. Belgelenen en yaşlı atanın üzerindeki noktalı çizgi, belgelenmemiş nesilleri ve bunların tahmini sayısını temsil eder. Yalnızca biyolojik babalar izlenir; evlat edinilen baba veya üvey baba Y kromozomunu aktarmadığından çizgi burada sona erer. Sayfasını açmak için soydaki bir kişiye tıklayın.

Her klad kutusundaki simge, ilgili kladı YFull web sitesinde açar.

## Özel Y-DNA verileri

Y-DNA verilerini ekleme ve düzenleme iletişim kutularında **Özel** anahtarı bulunur. Özel Y-DNA verileri, özel kayıtları görüntüleyemeyen kullanıcılardan gizlenir. [Özel kayıtlar](../privacy/) bölümüne bakın.


## Test hizmetlerinden SNP verilerini edinme talimatları

### [YSEQ](https://www.yseq.net/)

"My Account" hesabında oturum açtıktan sonra "My Results / View my Alleles" bölümüne gidin ve sayfanın en altına ilerleyin. " Allele list compact" metin alanı özellikle Gramps Web için eklenmiştir ve `Y-DNA` özniteliğine yapıştırmak için tam olarak doğru biçimdedir.
