---
title: Gramps Web ve Gramps Desktop'ı Senkronize Etme
---

*Gramps Web Sync*, Gramps veritabanınızı masaüstü bilgisayarınızdaki Gramps ile medya dosyaları da dahil olmak üzere senkronize eden bir Gramps eklentisidir. Her iki tarafta yapılan değişiklikler diğer tarafa aktarılır; böylece aynı aile ağacı üzerinde yerel olarak ve web'de çalışabilirsiniz.

Her senkronizasyon aracında olduğu gibi bu bir yedekleme değildir: bir tarafta bir şeyi silerseniz, diğer tarafta da silinir. Aile ağacınızın Gramps XML biçiminde düzenli yedeklerini alın.

## Kurulum

Eklenti, Python 3.10 veya daha yeni bir sürüm üzerinde çalışan Gramps 6.0 gerektirir. Eklenti Gramps Desktop'ta kullanılabilir ve [alışılmış şekilde](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps) kurulabilir. Bu belgeler eklentinin en son sürümünü açıklar; gerekirse güncellemek için Gramps eklenti yöneticisini kullanın.

Masaüstünüz ve sunucunuz Gramps'ın aynı sürümünü çalıştırmalıdır. Sürüm `MAJOR.MINOR.PATCH` biçimindedir ve `MAJOR` ile `MINOR` eşleşmelidir. Sunucunuzun hangi Gramps sürümünü çalıştırdığını öğrenmek için [Yardım Alın](../../help/help/) bölümüne bakın.

### Sunucu gereksinimleri

Eklenti, bağlanır bağlanmaz ve herhangi bir şey indirilmeden önce sunucunuzla ilgili iki şeyi denetler ve bunlardan biri karşılanmıyorsa bir iletiyle durur:

- **Gramps Web API sürüm 3.x.** Gramps 6.0 için olan bu eklenti, Gramps Web API 3 ile çalışır. Daha eski bir sunucunun güncellenmesi gerekir; *daha yeni* bir API ana sürümünü çalıştıran bir sunucu için daha yeni bir eklenti değil, daha yeni bir Gramps sürümü gerekir; çünkü her Gramps sürüm serisi bir API sürümüyle eşleşir. Sunucunuzun sürümünü Gramps Web'de *Settings ▸ Version info* altında bulabilirsiniz.
- **Bir arka plan görev kuyruğu.** Değişiklikler sunucuda bir arka plan görevi olarak uygulanır. Görev kuyruğu olmadan bu işlem eşzamanlı olarak yürütülür ve gerçek bir aile ağacında zaman aşımına uğrar.

Uzak veritabanına değişiklik uygulamak için editor, owner veya administrator rolüne sahip bir hesaba ihtiyacınız vardır.

### Oturumun açık kalması (isteğe bağlı)

Eklentinin oturumunuzu açık tutabilmesi için `keyring` yükleyin (ör. `sudo apt install python3-keyring` veya `sudo dnf install python3-keyring`); bkz. [Bağlanma](#connecting). Anahtarlık kullanılamıyorsa eklenti bunu bildirir ve onsuz devam eder – yalnızca her seferinde parolanızı girmeniz istenir.

Gramps **Snap** paketinde sistem anahtarlığı, arayüzü bir kez bağlayana kadar kısıtlamalar tarafından engellenir. Eklenti bu durumu algıladığında aşağıdaki komutu gösterir:

```bash
snap connect gramps:password-manager-service
```

Birçok Gnome masaüstü yapılandırmasında [python keyring'deki bir hata](https://github.com/jaraco/keyring/issues/496), aşağıdaki içeriğe sahip `~/.config/python_keyring/keyringrc.cfg` yapılandırma dosyasını oluşturmanızı gerektirir:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Kullanım

Eklenti, Gramps'ta *Tools ▸ Family Tree Processing ▸ Gramps&nbsp;Web&nbsp;Sync* altında kullanılabilir. Geri alma geçmişinin silineceği konusunda uyaran iletişim kutusunu onayladıktan sonra senkronizasyon penceresi açılır. Siz açıkça onaylayana kadar yerel ağacınıza veya sunucuya hiçbir değişiklik uygulanmaz.

Pencerenin üst kısmındaki şerit, senkronizasyon yaptığınız aile ağacını, bu ağacın ait olduğu hesabı ve adresi ve son senkronizasyon zamanını gösterir. Alt kısımda eklentinin ve sunucunun Web API'sinin sürümü gösterilir; bu bilgiler bir sorun bildirirken yararlıdır.

### Bağlanma

Bu aile ağacını daha önce senkronize ettiyseniz ve oturumunuzu açık tuttuysanız eklenti açılır açılmaz bağlanır ve doğrudan karşılaştırmaya geçer. Aksi takdirde Gramps Web örneğinizin temel URL'sini (örnek: `https://mygrampsweb.com/`), kullanıcı adınızı ve parolanızı sorar.

URL ve kullanıcı adı, Gramps kullanıcı dizininizde düz metin olarak saklanır. **Stay signed in** seçeneğini işaretli bırakırsanız eklenti parolanızı saklamaz: bu bilgisayar için "Gramps Web Sync on" ve ardından bilgisayarın adıyla adlandırılmış bir senkronizasyon belirteci oluşturur ve bunu sistem parola yöneticinizde saklar. Belirteç yalnızca aile ağacını okuyabilir ve değiştirebilir; hesabınıza erişemez. Bu belirteci Gramps Web'de *Settings ▸ Access tokens ▸ Desktop sync* altında görebilir ve iptal edebilirsiniz; örneğin dizüstü bilgisayarınız kaybolduğunda bunu yapabilirsiniz. Bundan sonra eklenti parolanızı yeniden sorar. Yeniden oturum açmak, bu bilgisayarın önceki belirtecinin yerini alır. Gramps Web API 3.23'ten daha eski sunucularda senkronizasyon belirteçleri bulunmaz; bu nedenle parola saklanır. **Stay signed in** seçeneğinin işaretini kaldırmak, o sunucu için saklanan bilgileri kaldırır. `https://` yerine `http://` ile başlayan bir adres girerseniz eklenti yazarken sizi uyarır; çünkü parolanız şifrelenmemiş olarak gönderilir.

Senkronizasyon yaptığınız her sunucu, son senkronizasyon zamanına ilişkin kendi kaydıyla birlikte ayrı ayrı saklanır; böylece hiçbirini etkilemeden iki sunucu arasında geçiş yapabilirsiniz. Her giriş, en son hangi yerel aile ağacından senkronizasyon yapıldığını da kaydeder. Eklenti yalnızca bu ağaç açık olan ağaçla eşleştiğinde kendiliğinden bağlanır; aksi durumda bağlantı ayrıntılarını gösterir ve *Connect* düğmesine basmanızı bekler.

Hiçbir şey yazılmıyorken iki işlem kullanılabilir:

- Üst şeritteki **Change server…**, bağlantı ayrıntılarına dönerek bu ağacı farklı bir sunucuya yönlendirmenizi sağlar. Devam eden bir karşılaştırmayı bitmesini beklemek yerine keser.
- Bağlantı bölmesindeki **Forget this server**, saklanan adresi, kullanıcı adını ve senkronizasyon belirtecini veya parolayı ve bu ağacın son senkronizasyon zamanına ilişkin kaydı kaldırır. Bir sonraki senkronizasyon iki ağacı baştan karşılaştırır. Senkronizasyon belirteci, Gramps Web'de *Settings ▸ Access tokens ▸ Desktop sync* altında iptal edene kadar sunucuda geçerli kalır.

### Değişiklikleri gözden geçirme

Eklenti yerel ve uzak veritabanlarını karşılaştırır ve gerçekleştirmeyi önerdiği işlemleri, hangi veritabanını değiştirdiklerine göre gruplayarak gösterir:

```
▾ Will change on this computer (7 objects)
    ▾ Add 3 objects
        Person   John Smith        I0123
    ▾ Update 4 objects
        …
▾ Will change on the server (5 objects)
    …
```

Her satır nesneyi adlandırır; böylece yalnızca bir Gramps ID'si görmek yerine kim veya neyin etkileneceğini anlayabilirsiniz. Bir şey silinecekse listenin üzerindeki bir not, kaç nesnenin ve hangi tarafta silineceğini belirtir.

Listenin açıkladığı işlemleri gerçekleştirmek için **Apply** düğmesine basın.

Senkronizasyon penceresi Gramps'ın geri kalanını engellemez; liste açıkken çalışmaya devam edebilirsiniz. Bu sırada etkilenen bir nesneyi düzenlerseniz eklenti, **Apply** düğmesine bastığınızda bunu fark eder, hiçbir şeyi değiştirmeden durur ve yeniden karşılaştırma yapmanızı ister.

#### Senkronizasyon modu

Senkronizasyon modu, değişiklikler listesinin üzerinde seçilir. Modu değiştirmek listeyi yeniden oluşturur; çünkü mod, her farkın neye dönüşeceğine karar verir.

- **Bidirectional synchronization** (varsayılan) – her iki taraftaki değişiklikler birleştirilir. Her iki yerde de düzenlenen nesneler birleştirilir.
- **Reset the server to match this computer** – sunucu bu bilgisayarla eşleşecek şekilde düzenlenir. Yalnızca sunucuda yapılan değişiklikler atılır.
- **Reset this computer to match the server** – bu bilgisayar sunucuyla eşleşecek şekilde düzenlenir. Yalnızca burada yapılan değişiklikler atılır.

1.5'ten önceki sürümlerde bulunan **merge** modu kaldırılmıştır. Bu mod, silme işlemini yaymak yerine bir tarafta silinen nesneleri geri yüklemesi dışında çift yönlü senkronizasyondan farklı değildi. Bu moda güveniyorsanız çift yönlü senkronizasyonu kullanın ve korumak istediğiniz her şeyi bir yedekten geri yükleyin.

### Medya dosyaları

Medya dosyaları ayrı bir adım olarak değil, aynı onayın parçası olarak işlenir. Aktarılması gereken dosyalar varsa listenin altında bunları taşımayı öneren bir onay kutusu bulunur:

```
[x] Also transfer 12 media files (4 to download, 8 to upload)
```

Dosyalara dokunmadan nesne değişikliklerini senkronize etmek için bu seçeneğin işaretini kaldırın.

Her iki tarafta da eksik olan dosyalar ayrıca listelenir; çünkü bunlar hakkında yapılabilecek bir şey yoktur:

```
2 media files are missing on both sides and cannot be transferred.
```

Medya dosyası senkronizasyonunun iki sınırlaması vardır:

- Yerel dosyanın sağlama toplamı Gramps veritabanında saklanan sağlama toplamından farklıysa (bu durum, Gramps'a eklendikten sonra düzenlenen Word dosyalarında meydana gelebilir), yükleme bir hata iletisiyle başarısız olur.
- Araç tüm yerel dosyaların bütünlüğünü doğrulamaz. Bir dosya medya nesnesi için saklanan yolda mevcutsa ancak sunucudaki dosyadan farklıysa araç bunu algılamaz. Yanlış sağlama toplamlarına sahip dosyaları bulmak için Media Verify Addon'u kullanın.

### Bir senkronizasyon başarısız olursa

Bir senkronizasyon yarıda başarısız olursa – örneğin bağlantı kesilirse – eklenti o ana kadar uyguladığı işlemleri bildirir ve işlemi baştan başlatmak yerine başarısız olan adımda sürdüren **Try again** seçeneğini sunar. Uzak ağacın indirilen kopyası korunur; bu nedenle yeniden deneme, ağacı ikinci kez indirip karşılaştırmaz.

Hatanın teknik ayrıntılarına *Details* genişleticisinin arkasından ulaşılabilir. Bu ayrıntıları bir hata raporuna kopyalamak için bir düğme de bulunur.

## Sorun giderme

**Beklenmeyen değişiklikler.** Eklenti endişe verici sayıda silme işlemi öneriyorsa önce üst şeridi denetleyin: yazmak üzere olduğunuz sunucudaki aile ağacını adlandırır. Bir ağacı *farklı* bir ağaç içeren sunucuya karşı senkronize etmek tam olarak bu belirtiye yol açar.

Aksi durumda beklemediğiniz farklar, veritabanlarından birindeki tutarsızlıklardan veya bilgisayarınız ile sunucunuzdaki saatlerin eşzamanlı olmamasından kaynaklanabilir. Her iki saatin de doğru ayarlandığını denetleyin (araç Unix zaman damgalarını kullandığından saat dilimi önemli değildir) ve yerel veritabanınızda denetleme ve onarma aracını çalıştırın. Son çare olarak yerel veritabanınızı Gramps XML'e aktarın ve yeni, boş bir veritabanına yeniden içe aktarın. Bu kayıpsız bir işlemdir, ancak tüm verilerin tutarlı şekilde saklanmasını sağlar.

**Medya dosyası hataları.** Başarısız bir yükleme çoğunlukla diskteki dosyanın sağlama toplamı ile yerel Gramps veritabanındaki sağlama toplamı arasındaki uyuşmazlıktan kaynaklanır; bu durum Gramps dışında düzenlenen ofis belgeleri gibi düzenlenebilir dosyalarda görülür. Sağlama toplamlarını düzeltmek için Gramps Media Verify Addon'u kullanın.

**İzin hataları.** Gramps Web kullanıcı hesabınızın rolünü denetleyin: uzak veritabanına yalnızca editörler, sahipler ve yöneticiler değişiklik uygulayabilir.

### Yardım isteyin

Yukarıdakilerin hiçbiri yardımcı olmazsa [Gramps forumunun Gramps Web kategorisinde](https://gramps.discourse.group/c/gramps-web/28) gönderi paylaşarak topluluktan yardım isteyin. Lütfen şunları sağlayın:

- sunucunun Web API sürümünün yanında senkronizasyon penceresinin altında gösterilen Gramps Web Sync eklentisinin sürümü (ve lütfen yayımlanan en son sürümü kullanın)
- kullandığınız Gramps masaüstü sürümü
- *Settings ▸ Version info* altında bulunan Gramps Web sürüm bilgileri
- Gramps Web kurulumunuzla ilgili ayrıntılar (kendi sunucunuzda barındırılan, Grampshub, ...)
- erişiminiz varsa Gramps Web sunucu günlüklerinin çıktısı (Docker kullanırken: `docker compose logs --tail 100 grampsweb` ve `docker compose logs --tail 100 grampsweb-celery`)

Bir hata ayıklama günlüğü istenirse Gramps'ı [komut satırından](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) hata ayıklama günlük kaydı etkinleştirilmiş olarak başlatın ve sorunu yeniden oluşturun:

```bash
gramps --debug grampswebsync
```

## Arka plan: eklenti nasıl çalışır?

Eklenti, yerel bir Gramps veritabanını uzak bir Gramps Web veritabanıyla senkronize tutmak ve hem yerel hem de uzak değişikliklere (işbirliğine dayalı düzenleme) izin vermek için tasarlanmıştır.

**Şunlar için uygun değildir:**

- yerel veritabanının doğrudan türevi olmayan (bir veritabanı kopyasından veya Gramps XML dışa aktarma/içe aktarma işleminden başlatılmamış) bir veritabanıyla senkronizasyon yapmak,
- birleştirme sırasında elle ilgilenilmesi gereken, her iki tarafta da çok sayıda değişiklik bulunan iki veritabanını birleştirmek. Bu amaçla mükemmel [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) aracını kullanın.

Çalışma ilkeleri basittir:

- Yerel ve uzak veritabanlarını karşılaştırır.
- Herhangi bir fark varsa en son aynı olan nesnenin zaman damgasını denetler; buna **t** diyelim.
- **t** zamanından daha yakın bir zamanda değiştirilmiş bir nesne veritabanlarından birinde varsa ancak diğerinde yoksa her ikisiyle de senkronize edilir (yeni nesne olduğu varsayılır).
- Bir nesne **t** zamanından önce son kez değiştirilmişse ve veritabanlarından birinde yoksa her ikisinden de silinir (silinmiş nesne olduğu varsayılır).
- Bir nesne farklıysa ancak **t** zamanından sonra yalnızca bir veritabanında değiştirilmişse diğer veritabanıyla senkronize edilir (değiştirilmiş nesne olduğu varsayılır).
- Bir nesne farklıysa ve **t** zamanından sonra her iki veritabanında da değiştirilmişse birleştirilir (çakışan değişiklik olduğu varsayılır).

Son başarılı senkronizasyonun zamanı da her sunucu için ayrı ayrı kaydedilir ve en son aynı olan nesneden daha yeniyse **t** olarak kullanılır.

Bu algoritma, senkronizasyon geçmişinin izlenmesini gerektirmediği için basit ve güvenilirdir. Ancak *sık sık senkronizasyon yaptığınızda* en iyi şekilde çalışır.
