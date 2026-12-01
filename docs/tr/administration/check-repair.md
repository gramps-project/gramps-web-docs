---
title: Verileri denetleme ve doğrulama
description: Aile ağacındaki veritabanı hatalarını ve tutarsız verileri Check and Repair ile Verify the Data araçlarını kullanarak bulma ve düzeltme.
---

[Administration settings](../settings/) içindeki **Family Tree Processing** bölümü, aile ağacını denetleyen iki araç içerir: biri veritabanındaki teknik sorunlar, diğeri ise tutarsız veriler içindir.

## Veritabanını denetleme ve onarma

Bu araç, Gramps veritabanını dahili tutarsızlıklar açısından denetler ve düzeltebildiklerini düzeltir; Gramps Desktop'taki [Check and Repair Database tool](https://www.gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database) ile benzer şekilde çalışır.

**Check and Repair** seçeneğine tıklayın ve ilerleme göstergesinin tamamlanmasını bekleyin. Sonuç, düğmenin altında gösterilir:

- Hiçbir hata bulunmazsa bir onay mesajı görüntülenir.
- Hatalar bulunursa uygulanan düzeltmelerin özeti gösterilir.

Nesneler arasındaki ilişkilerin eksik olması gibi veritabanı tutarsızlıklarından kaynaklanabilecek beklenmeyen hatalar veya davranışlarla karşılaşırsanız bu aracı çalıştırın.

## Verileri doğrulama

[Check and Repair Database](#check-and-repair-database) *teknik* tutarsızlıkları ararken bu araç, Gramps Desktop'taki [Verify the Data tool](https://gramps-project.org/wiki/index.php/Gramps_5.0_Wiki_Manual_-_Tools#Verify_the_Data) ile benzer şekilde *tutarsız* verileri arar. Bir annenin 12 yaşında olması veya 130 yıl yaşamış bir kişinin bulunması gibi imkânsız olmayan, ancak ikinci kez incelenmeye değer ölçüde olasılık dışı durumları bildirir.

**Options** altında testlerin kullandığı eşikleri (en yüksek yaş, evlenmek veya çocuk sahibi olmak için minimum ve maksimum yaş, en yüksek çocuk sayısı vb.) ve eksik veya kesin olmayan tarihlerin tahmin edilip edilmeyeceğini ya da 31 Şubat gibi geçersiz tarihlerin raporlanıp raporlanmayacağını ayarlayabilirsiniz. Değiştirdiğiniz seçenekler bir sonraki çalıştırma için tarayıcınızda saklanır; **Reset** varsayılan ayarları geri yükler.

Başlatmak için **Verify the Data** seçeneğine tıklayın. Denetim bir arka plan görevi olarak çalışır ve bulgular daha sonra **Data Verification Results** altında listelenir. Bu araç hiçbir şeyi değiştirmez; yalnızca bulduğu durumları bildirir.

:::note
Bir bulgu, bir hatanın kanıtı değildir. Uzun yaşamlar ve büyük yaş farkları gerçekten meydana gelebilir; bu nedenle sonuçları düzeltilecek şeylerin listesi olarak değil, denetlenecek şeylerin listesi olarak değerlendirin.
:::
