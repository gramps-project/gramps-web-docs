---
title: Gramps Web ve Gramps Desktop'ı Senkronize Etme
description: '''Gramps Web Sync eklentisiyle Gramps Desktop ve Gramps Web''i senkronize tutma: kurulum, kullanım ve sorun giderme.'''
---

*Gramps Web Sync*, Gramps için masaüstü bilgisayarınızdaki Gramps veritabanını medya dosyaları da dahil olmak üzere Gramps Web ile senkronize eden bir eklentidir. Her iki tarafta yapılan değişiklikler diğer tarafa aktarılır; böylece aynı aile ağacı üzerinde hem yerel olarak hem de web üzerinden çalışabilirsiniz.

Her senkronizasyon aracında olduğu gibi bu bir yedekleme değildir: bir tarafta bir şeyi silerseniz diğer tarafta da silinir. Aile ağacınızın Gramps XML biçiminde düzenli yedeklerini alın.

## Kurulum

Eklenti, Python 3.10 veya daha yeni bir sürüm üzerinde çalışan Gramps 6.0'ı gerektirir. Gramps Desktop'ta kullanılabilir ve [alışılmış şekilde](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps) kurulabilir. Bu belgelerde eklentinin en son sürümü açıklanmaktadır; gerekirse güncellemek için Gramps eklenti yöneticisini kullanın.

Masaüstünüz ve sunucunuz aynı Gramps sürümünü çalıştırmalıdır. Sürüm `MAJOR.MINOR.PATCH` biçimindedir ve `MAJOR` ile `MINOR` eşleşmelidir. Sunucunuzun hangi Gramps sürümünü çalıştırdığını öğrenmek için [Yardım Alın](../../help/help/) bölümüne bakın.

### Sunucu gereksinimleri

Eklenti, bağlanır bağlanmaz ve herhangi bir şey indirilmeden önce sunucunuzla ilgili iki şeyi kontrol eder; bunlardan biri karşılanmıyorsa bir ileti göstererek durur:

- **Gramps Web API sürüm 3.x.** Gramps 6.0 için olan bu eklenti, Gramps Web API 3 ile çalışır. Daha eski bir sunucunun güncellenmesi gerekir; *daha yeni* bir API ana sürümünü çalıştıran sunucu için daha yeni bir eklenti değil, daha yeni bir Gramps sürümü gerekir; çünkü her Gramps sürüm serisi bir API sürümüyle eşleşir. Sunucunuzun sürümünü Gramps Web'de *Ayarlar ▸ Sistem Bilgileri* altında bulabilirsiniz.
- **Bir arka plan görev kuyruğu.** Değişiklikler sunucuda arka plan görevi olarak uygulanır. Görev kuyruğu olmadan bu işlem eşzamanlı olarak çalışır ve gerçek bir aile ağacında zaman aşımına uğrar.

Uzak veritabanına değişiklik uygulamak için editör, sahip veya yönetici rolüne sahip bir hesaba ihtiyacınız vardır.

### Oturumun açık kalması (isteğe bağlı)

Eklentinin oturumunuzu açık tutabilmesi için `keyring` kurun (örneğin `sudo apt install python3-keyring` veya `sudo dnf install python3-keyring`); bkz. [Bağlanma](#connecting). macOS'ta bu gerekli değildir; eklenti macOS anahtar zincirini kullanır. Anahtar zinciri kullanılamazsa eklenti bunu bildirir ve onsuz devam eder – yalnızca her seferinde parolanızı girmeniz istenir.

Gramps **Snap** paketinde sistem anahtar zinciri, arayüzü bir kez bağlayana kadar kısıtlama nedeniyle engellenir. Eklenti bu durumu algıladığında aşağıdaki komutu gösterir:

```bash
snap connect gramps:password-manager-service
```

Birçok Gnome masaüstü yapılandırmasında [python keyring'deki bir hata](https://github.com/jaraco/keyring/issues/496), aşağıdaki içeriğe sahip `~/.config/python_keyring/keyringrc.cfg` yapılandırma dosyasını oluşturmanızı gerektirir:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Kullanım

Eklenti Gramps'ta *Araçlar ▸ Aile Ağacı İşleme ▸ Gramps&nbsp;Web&nbsp;Sync* altında kullanılabilir. Geri alma geçmişinin silineceğini bildiren iletişim kutusunu onayladıktan sonra senkronizasyon penceresi açılır. Siz açıkça onaylayana kadar yerel ağacınıza veya sunucuya hiçbir değişiklik uygulanmaz.

Pencerenin üst kısmındaki şerit, senkronize ettiğiniz aile ağacının adını, ait olduğu hesabı ve adresi ve en son ne zaman senkronize edildiğini gösterir. Alt kısımda eklentinin ve sunucunun Web API'sinin sürümleri gösterilir; bu bilgiler bir sorun bildirirken yararlıdır.

### Bağlanma

Bu aile ağacını daha önce senkronize ettiyseniz ve oturumunuzu açık tuttuysanız eklenti açılır açılmaz bağlanır ve doğrudan karşılaştırmaya geçer. Aksi takdirde Gramps Web örneğinizin temel URL'si (örnek: `https://mygrampsweb.com/`), kullanıcı adınız ve parolanız sorulur.

URL ve kullanıcı adı, Gramps kullanıcı dizininizde düz metin olarak saklanır. **Oturumu açık tut** seçeneğini işaretli bırakırsanız eklenti parolanızı saklamaz: bu bilgisayar için, "Gramps Web Sync on" ifadesinin ardından bilgisayarınızın adı gelen bir senkronizasyon belirteci oluşturur ve bunu sisteminizin parola yöneticisinde saklar. Belirteç yalnızca aile ağacını okuyabilir ve değiştirebilir; hesabınıza erişemez. Gramps Web'de [*Kullanıcı Ayarları ▸ Erişim belirteçleri*](../../user-guide/settings/) altında belirteci görebilir ve iptal edebilirsiniz; örneğin dizüstü bilgisayarınız kaybolduğunda bunu yapabilirsiniz; ardından eklenti parolanızı yeniden sorar. Yeniden oturum açmak, bu bilgisayarın önceki belirtecinin yerini alır. Gramps Web API 3.23'ten eski sunucularda senkronizasyon belirteçleri yoktur; bu nedenle parola saklanır. **Oturumu açık tut** seçeneğinin işaretini kaldırmak, o sunucu için saklananları siler. `https://` yerine `http://` ile başlayan bir adres girerseniz eklenti yazarken sizi uyarır; çünkü parolanız açık metin olarak gönderilir.

Senkronize ettiğiniz her sunucu, kendi son senkronizasyon zamanına ilişkin kaydıyla birlikte ayrı olarak saklanır; böylece hiçbirini etkilemeden iki sunucu arasında geçiş yapabilirsiniz. Her kayıt ayrıca en son hangi yerel aile ağacından senkronize edildiğini de içerir. Bu eşleşme açık olan ağaçla aynı olduğunda eklenti otomatik olarak bağlanır; aksi takdirde bağlantı ayrıntılarını gösterir ve *Bağlan* düğmesine basmanızı bekler.

Hiçbir şey yazılmıyorken iki işlem kullanılabilir:

- **Sunucuyu değiştir…**, üst şeritte bulunur ve bu ağacı farklı bir sunucuya yönlendirebilmeniz için bağlantı ayrıntılarına döner. Devam eden bir karşılaştırmayı keser; karşılaştırmanın bitmesini beklemeniz gerekmez.
- **Bu sunucuyu unut**, bağlantı bölmesinde bulunur ve saklanan adresi, kullanıcı adını ve senkronizasyon belirtecini veya parolayı, bu ağacın son senkronizasyon zamanına ilişkin kayıtla birlikte kaldırır. Bir sonraki senkronizasyon iki ağacı baştan karşılaştırır. Senkronizasyon belirteci, Gramps Web'de *Kullanıcı Ayarları ▸ Erişim belirteçleri* altında iptal edene kadar sunucuda geçerli kalır.

### Değişiklikleri inceleme

Eklenti yerel ve uzak veritabanlarını karşılaştırır ve gerçekleştirmeyi önerdiği işlemleri, değiştirdikleri veritabanına göre gruplandırarak gösterir:

```
▾ Bu bilgisayarda değiştirilecek (7 nesne)
    ▾ 3 nesne ekle
        Kişi   John Smith        I0123
    ▾ 4 nesneyi güncelle
        …
▾ Sunucuda değiştirilecek (5 nesne)
    …
```

Her satır, etkilenen kişinin veya şeyin yalnızca Gramps kimliğini değil nesneyi de belirtir. Herhangi bir şey silinecekse listenin üzerindeki bir notta kaç nesnenin ve hangi tarafta silineceği belirtilir.

Bir nesnenin neden güncelleme veya birleştirme olarak listelendiğini görmek için nesneyi seçin. Listenin altındaki tabloda, bu bilgisayardaki sürüm ile sunucudaki sürümün farklı olduğu alanlar gösterilir. Uzun değerler burada kısaltılır; **Farkları kopyala**, örneğin forumda bunlar hakkında soru sormak üzere değerlerin tamamını kopyalar.

Listede açıklanan işlemleri gerçekleştirmek için **Uygula** düğmesine basın.

Senkronizasyon penceresi Gramps'ın geri kalanını engellemez; liste açıkken çalışmaya devam edebilirsiniz. Bu sırada etkilenen bir nesneyi düzenlerseniz eklenti, **Uygula** düğmesine bastığınızda bunu fark eder, hiçbir şeyi değiştirmeden durur ve yeniden karşılaştırma yapmanızı ister.

#### Senkronizasyon modu

Senkronizasyon modu, değişiklikler listesinin üstünden seçilir. Mod, her farkın neye dönüşeceğine karar verdiği için değiştirilmesi listeyi yeniden oluşturur.

- **Çift yönlü senkronizasyon** (varsayılan) – her iki taraftaki değişiklikler birleştirilir. Her iki yerde de düzenlenen nesneler birleştirilir. Aynı Gramps kimliğine sahip farklı nesneler her iki tarafta da eklenmişse bu bilgisayarda eklenen nesne yeni bir kimlik alır.
- **Sunucuyu bu bilgisayarla eşleşecek şekilde sıfırla** – sunucu bu bilgisayarla eşleşecek şekilde ayarlanır. Yalnızca sunucuda değiştirilen her şey atılır.
- **Bu bilgisayarı sunucuyla eşleşecek şekilde sıfırla** – bu bilgisayar sunucuyla eşleşecek şekilde ayarlanır. Yalnızca burada değiştirilen her şey atılır.

1.5'ten önceki sürümlerde bulunan **birleştirme** modu kaldırılmıştır. Bu mod, silinmeyi yaymak yerine bir tarafta silinen nesneleri geri yüklemesi dışında çift yönlü senkronizasyondan farklıydı. Bu moda güveniyorsanız çift yönlü senkronizasyonu kullanın ve korumak istediğiniz her şeyi bir yedekten geri yükleyin.

### Medya dosyaları

Medya dosyaları ayrı bir adım olarak değil, aynı onayın parçası olarak işlenir. Aktarılması gereken dosyalar varsa listenin altındaki bir onay kutusu bunları taşımayı önerir:

```
[x] Ayrıca 12 medya dosyasını aktar (4 indirilecek, 8 yüklenecek)
```

Dosyalara dokunmadan nesne değişikliklerini senkronize etmek için bu seçeneğin işaretini kaldırın.

Her iki tarafta da eksik olan dosyalar ayrı olarak listelenir; çünkü bunlar hakkında yapılabilecek bir şey yoktur:

```
2 medya dosyası her iki tarafta da eksik ve aktarılamıyor.
```

Medya dosyası senkronizasyonunun iki sınırlaması vardır:

- Yerel bir dosyanın sağlama toplamı, Gramps veritabanında saklanan sağlama toplamından farklıysa (bu durum örneğin Gramps'a eklendikten sonra düzenlenen Word dosyalarında görülebilir) yükleme bir hata mesajıyla başarısız olur.
- Araç tüm yerel dosyaların bütünlüğünü doğrulamaz. Bir dosya medya nesnesi için saklanan yolda mevcutsa ancak sunucudaki dosyadan farklıysa araç bunu algılamaz. Yanlış sağlama toplamlarına sahip dosyaları bulmak için Media Verify Addon'u kullanın.

### Senkronizasyon başarısız olursa

Bir senkronizasyon yarıda başarısız olursa – örneğin bağlantı kesilirse – eklenti şimdiye kadar uyguladığı işlemleri bildirir ve baştan başlamak yerine başarısız olan adımdan devam eden **Yeniden dene** seçeneğini sunar. Uzak ağacın indirilen kopyası korunur; bu nedenle yeniden denemek, kopyayı ikinci kez indirip karşılaştırmaz.

Başarısızlığa ilişkin teknik ayrıntılar *Ayrıntılar* genişleticisinin arkasında bulunur ve bir hata raporu için bunları kopyalama düğmesi vardır.

## Sorun giderme

**Beklenmeyen değişiklikler.** Eklenti endişe verici sayıda silme işlemi öneriyorsa önce üst şeridi kontrol edin: şerit, yazmak üzere olduğunuz sunucudaki aile ağacını belirtir. Bir ağacın *farklı* bir ağacı barındıran sunucuyla senkronize edilmesi tam olarak bu belirtiye yol açar.

Düzenlemediğiniz birçok nesne her iki tarafta da değiştirilmiş olarak listeleniyorsa, neyin farklı olduğunu görmek için [birini seçin](#reviewing-the-changes). Farkı başka yerlerde fark etmek zor olabilir; örneğin Gramps kimlikleri farklı bir biçimde olabilir (bir tarafta `N0850`, diğer tarafta `N00850`) veya satır sonları gibi görünmeyen karakterler bulunabilir. Değişiklikleri uygularsanız birleştirilmiş nesneler sunucudaki Gramps kimliğini korur.

Aksi takdirde beklemediğiniz farklar, veritabanlarından birindeki tutarsızlıklardan veya bilgisayarınız ile sunucunuzun saatlerinin senkronize olmamasından kaynaklanabilir. Her iki saatin de doğru ayarlandığını kontrol edin (araç Unix zaman damgalarını kullandığı için saat dilimi önemli değildir) ve yerel veritabanınızda kontrol ve onarım aracını çalıştırın. Son çare olarak yerel veritabanınızı Gramps XML'e aktarın ve yeni, boş bir veritabanına yeniden içe aktarın. Bu kayıpsız bir işlemdir ancak tüm verilerin tutarlı biçimde saklanmasını sağlar.

**Medya dosyası hataları.** Başarısız bir yükleme genellikle diskteki dosyanın sağlama toplamı ile yerel Gramps veritabanındaki sağlama toplamı arasındaki uyuşmazlıktan kaynaklanır; bu durum Gramps dışında düzenlenen ofis belgeleri gibi düzenlenebilir dosyalarda görülür. Sağlama toplamlarını düzeltmek için Gramps Media Verify Addon'u kullanın.

**İzin hataları.** Gramps Web kullanıcı hesabınızın rolünü kontrol edin: uzak veritabanına yalnızca editörler, sahipler ve yöneticiler değişiklik uygulayabilir.

### Yardım isteyin

Yukarıdakilerin hiçbiri yardımcı olmazsa [Gramps forumunun Gramps Web kategorisinde](https://gramps.discourse.group/c/gramps-web/28) gönderi yayımlayarak topluluktan yardım isteyin. Lütfen şunları sağlayın:

- senkronizasyon penceresinin altında, sunucunun Web API sürümünün yanında gösterilen Gramps Web Sync eklentisinin sürümü (lütfen yayımlanmış en son sürümü kullanın)
- kullandığınız Gramps masaüstü sürümü
- *Ayarlar ▸ Sistem Bilgileri* altında bulunan Gramps Web sürüm bilgileri
- Gramps Web kurulumunuzla ilgili ayrıntılar (kendi sunucunuzda barındırılan, Grampshub, ...)
- erişiminiz varsa Gramps Web sunucusu günlüklerinizin çıktısı (Docker kullanırken: `docker compose logs --tail 100 grampsweb` ve `docker compose logs --tail 100 grampsweb-celery`)

Bir hata ayıklama günlüğü istenirse Gramps'ı [komut satırından](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) hata ayıklama günlüğü etkinleştirilmiş şekilde başlatın ve sorunu yeniden oluşturun:

```bash
gramps --debug grampswebsync
```

## Arka plan: eklenti nasıl çalışır?

Eklenti, hem yerel hem de uzak değişikliklere izin vererek (iş birliğine dayalı düzenleme) yerel bir Gramps veritabanını uzak bir Gramps Web veritabanıyla senkronize tutmak için tasarlanmıştır.

**Şunlar için uygun değildir:**

- yerel veritabanının doğrudan türevi olmayan bir veritabanıyla (bir veritabanı kopyasından veya Gramps XML dışa aktarma/içe aktarmasından başlatılan) senkronizasyon yapmaya,
- birleştirme sırasında manuel müdahale gerektiren ve her iki tarafta da çok sayıda değişiklik bulunan iki veritabanını birleştirmeye. Bu amaçla mükemmel [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) aracını kullanın.

Çalışma ilkeleri basittir:

- Yerel ve uzak veritabanlarını karşılaştırır.
- Herhangi bir fark varsa, en son aynı olan nesnenin zaman damgasını kontrol eder; buna **t** diyelim.
- **t** değerinden daha yakın bir zamanda değiştirilmiş bir nesne bir veritabanında mevcut ancak diğerinde yoksa her ikisiyle de senkronize edilir (yeni nesne varsayılır).
- Bir nesne en son **t** değerinden önce değiştirilmişse ve veritabanlarından birinde yoksa her ikisinde de silinir (silinmiş nesne varsayılır).
- Bir nesne farklıysa ancak **t** değerinden sonra yalnızca bir veritabanında değiştirilmişse diğer veritabanıyla senkronize edilir (değiştirilmiş nesne varsayılır).
- Bir nesne farklıysa ancak **t** değerinden sonra her iki veritabanında da değiştirilmişse birleştirilir (çakışan değişiklik varsayılır).

Son başarılı senkronizasyonun zamanı da her sunucu için ayrı olarak kaydedilir ve en yeni aynı nesneden daha yeniyse **t** olarak kullanılır.

Bu algoritma, senkronizasyon geçmişinin izlenmesini gerektirmediği için basit ve güvenilirdir. Ancak *sık sık senkronizasyon yaptığınızda* en iyi şekilde çalışır.
