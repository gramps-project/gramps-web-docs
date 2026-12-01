---
title: Gramps Web ve Gramps Desktop'ı senkronize etme
description: 'Gramps Web Sync eklentisiyle Gramps Desktop ve Gramps Web’i senkronize tutma: kurulum, kullanım ve sorun giderme.'
---

*Gramps Web Sync*, Gramps için masaüstü bilgisayarınızdaki Gramps veritabanını medya dosyaları da dahil olmak üzere Gramps Web ile senkronize eden bir eklentidir. Her iki tarafta yapılan değişiklikler diğer tarafa aktarılır; böylece aynı aile ağacı üzerinde hem yerel olarak hem de web üzerinden çalışabilirsiniz.

Her senkronizasyon aracında olduğu gibi bu bir yedekleme değildir: bir tarafta bir şeyi silerseniz diğer tarafta da silinir. Aile ağacınızın Gramps XML biçiminde düzenli yedeklerini alın.

## Kurulum

Eklenti, Python 3.10 veya daha yeni bir sürüm üzerinde çalışan Gramps 6.0 gerektirir. Gramps Desktop'ta kullanılabilir ve [alışılmış şekilde](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps) kurulabilir. Bu belgeler eklentinin en son sürümünü açıklar; gerekirse güncellemek için Gramps eklenti yöneticisini kullanın.

Masaüstünüz ve sunucunuz Gramps'ın aynı sürümünü çalıştırmalıdır. Sürüm `MAJOR.MINOR.PATCH` biçimindedir ve `MAJOR` ile `MINOR` eşleşmelidir. Sunucunuzun hangi Gramps sürümünü çalıştırdığını nasıl öğrenebileceğiniz hakkında bilgi için [Yardım alın](../../help/help/) bölümüne bakın.

### Sunucu gereksinimleri

Eklenti, bağlanır bağlanmaz ve herhangi bir şey indirilmeden önce sunucunuzla ilgili iki şeyi kontrol eder ve bunlardan biri karşılanmıyorsa bir iletiyle durur:

- **Gramps Web API sürümü 3.x.** Gramps 6.0 için olan bu eklenti, Gramps Web API 3 ile çalışır. Daha eski bir sunucunun güncellenmesi gerekir; *daha yeni* bir API ana sürümünü çalıştıran sunucu için daha yeni bir eklenti değil, Gramps'ın daha yeni bir sürümü gerekir, çünkü her Gramps sürüm serisi bir API sürümüyle eşleşir. Sunucunuzun sürümünü Gramps Web'de *Ayarlar ▸ Sürüm bilgileri* altında bulabilirsiniz.
- **Bir arka plan görev kuyruğu.** Değişiklikler sunucuda arka plan görevi olarak uygulanır. Bir görev kuyruğu olmadan bu işlem eşzamanlı olarak çalışır ve gerçek bir aile ağacında zaman aşımına uğrar.

Uzak veritabanına değişiklik uygulamak için editör, sahip veya yönetici rolüne sahip bir hesaba ihtiyacınız vardır.

### Oturumun açık tutulması (isteğe bağlı)

Eklentinin oturumunuzu açık tutabilmesi için `keyring` yükleyin (ör. `sudo apt install python3-keyring` veya `sudo dnf install python3-keyring`); bkz. [Bağlanma](#connecting). Anahtarlık kullanılamazsa eklenti bunu bildirir ve anahtarlık olmadan devam eder – parolanız her seferinde yeniden sorulur.

Gramps **Snap** paketinde, arayüzü bir kez bağlayana kadar sistem anahtarlığı kısıtlama nedeniyle engellenir. Eklenti bu durumu algıladığında aşağıdaki komutu gösterir:

```bash
snap connect gramps:password-manager-service
```

Birçok Gnome masaüstü yapılandırmasında [python keyring'de bir hata](https://github.com/jaraco/keyring/issues/496) nedeniyle aşağıdaki içeriğe sahip `~/.config/python_keyring/keyringrc.cfg` yapılandırma dosyasını oluşturmanız gerekir:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Kullanım

Eklenti Gramps'ta *Araçlar ▸ Aile Ağacı İşleme ▸ Gramps&nbsp;Web&nbsp;Sync* altında kullanılabilir. Geri alma geçmişinin silineceği konusunda sizi uyaran iletişim kutusunu onayladıktan sonra senkronizasyon penceresi açılır. Siz açıkça onaylayana kadar yerel ağacınıza veya sunucuya hiçbir değişiklik uygulanmaz.

Pencerenin üst kısmındaki şerit, senkronize olduğunuz aile ağacını, ağacın ait olduğu hesabı ve adresi ve en son ne zaman senkronize edildiğini gösterir. Alt kısımda eklentinin ve sunucunun Web API'sinin sürümleri gösterilir; bu bilgiler bir sorun bildirirken yararlıdır.

### Bağlanma

Bu aile ağacını daha önce senkronize ettiyseniz ve oturumunuzu açık tuttuysanız eklenti açılır açılmaz bağlanır ve doğrudan karşılaştırmaya geçer. Aksi takdirde Gramps Web örneğinizin temel URL'sini (örnek: `https://mygrampsweb.com/`), kullanıcı adınızı ve parolanızı ister.

URL ve kullanıcı adı, Gramps kullanıcı dizininizde düz metin olarak saklanır. **Oturumu açık tut** seçeneğini işaretli bırakırsanız eklenti parolanızı saklamaz: bu bilgisayar için "Gramps Web Sync on" ve ardından bilgisayarın adı şeklinde adlandırılan bir senkronizasyon belirteci oluşturur ve bunu sistem parola yöneticinizde saklar. Belirteç yalnızca aile ağacını okuyabilir ve değiştirebilir; hesabınıza erişemez. Gramps Web'de *Ayarlar ▸ Erişim belirteçleri ▸ Masaüstü senkronizasyonu* altında bu belirteci görebilir ve iptal edebilirsiniz; örneğin dizüstü bilgisayarınızı kaybettiyseniz bunu yapabilirsiniz. Ardından eklenti parolanızı yeniden sorar. Yeniden oturum açmak bu bilgisayarın önceki belirtecinin yerini alır. Gramps Web API 3.23'ten eski sunucularda senkronizasyon belirteçleri yoktur; bu nedenle parola saklanır. **Oturumu açık tut** seçeneğinin işaretini kaldırmak, o sunucu için saklanan bilgileri kaldırır. `https://` yerine `http://` ile başlayan bir adres girerseniz eklenti yazarken sizi uyarır; çünkü parolanız şifrelenmemiş olarak gönderilir.

Senkronize olduğunuz her sunucu, en son ne zaman senkronize edildiğine ilişkin kendi kaydıyla birlikte ayrı olarak saklanır; böylece ikisini de etkilemeden iki sunucu arasında geçiş yapabilirsiniz. Her girişte ayrıca en son hangi yerel aile ağacından senkronize edildiği de kaydedilir. Eklenti yalnızca bu kayıt açık olan ağaçla eşleştiğinde kendiliğinden bağlanır; aksi takdirde bağlantı ayrıntılarını gösterir ve *Bağlan* düğmesine basmanızı bekler.

Hiçbir şey yazılmıyorken iki işlem kullanılabilir:

- **Sunucuyu değiştir…**, üst şeritte bulunur ve bu ağacı farklı bir sunucuya yönlendirebilmeniz için bağlantı ayrıntılarına geri döner. Devam eden bir karşılaştırmayı tamamlanmasını bekletmek yerine keser.
- **Bu sunucuyu unut**, bağlantı bölmesinde bulunur ve saklanan adresi, kullanıcı adını ve senkronizasyon belirtecini veya parolayı, ayrıca bu ağacın en son ne zaman senkronize edildiğine ilişkin kaydı kaldırır. Sonraki senkronizasyon iki ağacı baştan karşılaştırır. Senkronizasyon belirteci, Gramps Web'de *Ayarlar ▸ Erişim belirteçleri ▸ Masaüstü senkronizasyonu* altında iptal edene kadar sunucuda geçerli kalır.

### Değişiklikleri inceleme

Eklenti yerel ve uzak veritabanlarını karşılaştırır ve gerçekleştirmeyi önerdiği işlemleri, hangi veritabanını değiştirdiklerine göre gruplandırarak gösterir:

```
▾ Bu bilgisayarda değişecek (7 nesne)
    ▾ 3 nesne ekle
        Kişi   John Smith        I0123
    ▾ 4 nesneyi güncelle
        …
▾ Sunucuda değişecek (5 nesne)
    …
```

Her satır nesneyi adlandırır; böylece yalnızca bir Gramps kimliği görmek yerine kimin veya neyin etkileneceğini anlayabilirsiniz. Silinecek herhangi bir şey varsa listenin üzerindeki bir notta kaç nesnenin ve hangi tarafta silineceği belirtilir.

Listede açıklanan işlemleri gerçekleştirmek için **Uygula** düğmesine basın.

Senkronizasyon penceresi Gramps'ın geri kalanını engellemez; bu nedenle liste açıkken çalışmaya devam edebilirsiniz. Bu sırada etkilenen bir nesneyi düzenlerseniz eklenti **Uygula** düğmesine bastığınızda bunu fark eder, hiçbir şeyi değiştirmeden durur ve yeniden karşılaştırma yapmanızı ister.

#### Senkronizasyon modu

Senkronizasyon modu, değişiklikler listesinin üstünden seçilir. Modu değiştirmek listeyi yeniden oluşturur; çünkü mod, her farkın neye dönüşeceğine karar verir.

- **Çift yönlü senkronizasyon** (varsayılan) – her iki taraftaki değişiklikler birleştirilir. Her iki yerde de düzenlenen nesneler birleştirilir.
- **Sunucuyu bu bilgisayarla eşleşecek şekilde sıfırla** – sunucu bu bilgisayarla eşleşecek şekilde düzenlenir. Yalnızca sunucuda değiştirilen her şey atılır.
- **Bu bilgisayarı sunucuyla eşleşecek şekilde sıfırla** – bu bilgisayar sunucuyla eşleşecek şekilde düzenlenir. Yalnızca burada değiştirilen her şey atılır.

1.5 sürümünden önceki sürümlerde kullanılabilen **birleştirme** modu kaldırılmıştır. Bu mod, silinmeyi yaymak yerine bir tarafta silinen nesneleri geri yüklemesi dışında çift yönlü senkronizasyondan farklıydı. Bu moda güveniyorsanız çift yönlü senkronizasyonu kullanın ve korumak istediğiniz her şeyi bir yedekten geri yükleyin.

### Medya dosyaları

Medya dosyaları ayrı bir adım olarak değil, aynı onayın parçası olarak işlenir. Aktarılması gereken dosyalar varsa listenin altındaki bir onay kutusu bunları taşımayı önerir:

```
[x] Ayrıca 12 medya dosyasını aktar (4 indirilecek, 8 yüklenecek)
```

Dosyalara dokunmadan nesne değişikliklerini senkronize etmek için işaretini kaldırın.

Her iki tarafta da eksik olan dosyalar ayrıca listelenir; çünkü bunlar için yapılabilecek bir şey yoktur:

```
Her iki tarafta da 2 medya dosyası eksik ve aktarılamıyor.
```

Medya dosyası senkronizasyonunun iki sınırlaması vardır:

- Yerel bir dosyanın sağlama toplamı Gramps veritabanında saklanan sağlama toplamından farklıysa (ör. Gramps'a eklendikten sonra düzenlenen Word dosyalarında bu durum oluşabilir), yükleme bir hata iletisiyle başarısız olur.
- Araç tüm yerel dosyaların bütünlüğünü doğrulamaz. Bir dosya medya nesnesi için saklanan yolda mevcutsa ancak sunucudaki dosyadan farklıysa araç bunu algılamaz. Hatalı sağlama toplamlarına sahip dosyaları bulmak için Media Verify Addon'u kullanın.

### Senkronizasyon başarısız olursa

Bir senkronizasyon yarıda başarısız olursa – örneğin bağlantı kesilirse – eklenti o ana kadar uyguladığı işlemleri bildirir ve işlemin baştan başlamak yerine başarısız olan adımdan devam etmesini sağlayan **Yeniden dene** seçeneğini sunar. Uzak ağacın indirilen kopyası saklanır; bu nedenle yeniden denemek ağacı ikinci kez indirip karşılaştırmaz.

Hatanın teknik ayrıntılarına *Ayrıntılar* genişleticisinin arkasından erişilebilir; ayrıca hata raporu için bunları kopyalamaya yarayan bir düğme bulunur.

## Sorun giderme

**Beklenmeyen değişiklikler.** Eklenti endişe verici sayıda silme işlemi öneriyorsa önce üst şeridi kontrol edin: yazmak üzere olduğunuz sunucudaki aile ağacının adını gösterir. Bir ağacı *farklı* bir ağaç içeren bir sunucuyla senkronize etmek tam olarak bu belirtiye neden olur.

Aksi takdirde beklemediğiniz farklılıklar veritabanlarından birindeki tutarsızlıklardan veya bilgisayarınız ile sunucunuz arasındaki saatlerin senkronize olmamasından kaynaklanabilir. Her iki saatin de doğru ayarlandığını kontrol edin (araç Unix zaman damgalarını kullandığından saat diliminin önemi yoktur) ve yerel veritabanınızda kontrol ve onarım aracını çalıştırın. Son çare olarak yerel veritabanınızı Gramps XML'e aktarın ve yeni, boş bir veritabanına yeniden içe aktarın. Bu kayıpsız bir işlemdir; ancak tüm verilerin tutarlı biçimde saklanmasını sağlar.

**Medya dosyası hataları.** Başarısız bir yükleme çoğunlukla diskteki dosyanın sağlama toplamı ile yerel Gramps veritabanındaki sağlama toplamı arasındaki uyuşmazlıktan kaynaklanır. Bu durum Grams dışında düzenlenen ofis belgeleri gibi düzenlenebilir dosyalarda görülür. Sağlama toplamlarını düzeltmek için Gramps Media Verify Addon'u kullanın.

**İzin hataları.** Gramps Web kullanıcı hesabınızın rolünü kontrol edin: uzak veritabanına yalnızca editörler, sahipler ve yöneticiler değişiklik uygulayabilir.

### Yardım isteyin

Yukarıdakilerin hiçbiri yardımcı olmazsa [Gramps forumunun Gramps Web kategorisinde](https://gramps.discourse.group/c/gramps-web/28) paylaşım yaparak topluluktan yardım isteyin. Lütfen şunları sağlayın:

- senkronizasyon penceresinin altında, sunucunun Web API sürümünün yanında gösterilen Gramps Web Sync eklentisinin sürümü (ve lütfen yayımlanan en son sürümü kullanın)
- kullandığınız Gramps masaüstü sürümü
- *Ayarlar ▸ Sürüm bilgileri* altında bulunan Gramps Web sürüm bilgileri
- Gramps Web kurulumunuzla ilgili ayrıntılar (kendi sunucunuzda barındırılan, Grampshub, ...)
- erişiminiz varsa Gramps Web sunucusu günlüklerinizin çıktısı (Docker kullanırken: `docker compose logs --tail 100 grampsweb` ve `docker compose logs --tail 100 grampsweb-celery`)

Bir hata ayıklama günlüğü istenirse Gramps'ı hata ayıklama günlüğü etkin olarak [komut satırından](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) başlatın ve sorunu yeniden oluşturun:

```bash
gramps --debug grampswebsync
```

## Arka plan: eklenti nasıl çalışır?

Eklenti, yerel ve uzak değişikliklere (ortak düzenleme) izin vererek yerel bir Gramps veritabanını uzak bir Gramps Web veritabanıyla senkronize tutmak için tasarlanmıştır.

**Şunlar için uygun değildir:**

- yerel veritabanının doğrudan türevi olmayan (bir veritabanı kopyasından veya Gramps XML dışa aktarma/içe aktarmasından başlatılmayan) bir veritabanıyla senkronizasyon,
- birleştirme sırasında elle müdahale gerektiren, her iki tarafta da çok sayıda değişiklik bulunan iki veritabanını birleştirme. Bu amaçla mükemmel [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) aracını kullanın.

Çalışma ilkeleri basittir:

- Yerel ve uzak veritabanlarını karşılaştırır.
- Farklılıklar varsa, en son aynı olan nesnenin zaman damgasını kontrol eder; buna **t** diyelim.
- **t** değerinden daha yakın zamanda değiştirilmiş bir nesne veritabanlarından birinde var, diğerinde yoksa her ikisine de senkronize edilir (yeni nesne varsayılır).
- Bir nesne en son **t** zamanından önce değiştirilmişse ve veritabanlarından birinde yoksa her ikisinden de silinir (silinmiş nesne varsayılır).
- Bir nesne farklıysa ancak **t** sonrasında yalnızca bir veritabanında değiştirilmişse diğerine senkronize edilir (değiştirilmiş nesne varsayılır).
- Bir nesne farklıysa ancak **t** sonrasında her iki veritabanında da değiştirilmişse birleştirilir (çakışan değişiklik varsayılır).

Son başarılı senkronizasyonun zamanı da her sunucu için ayrı olarak kaydedilir ve en yeni aynı nesneden daha yeniyse **t** olarak kullanılır.

Bu algoritma, senkronizasyon geçmişinin izlenmesini gerektirmediği için basit ve sağlamdır. Ancak *sık sık senkronize ettiğinizde* en iyi şekilde çalışır.
