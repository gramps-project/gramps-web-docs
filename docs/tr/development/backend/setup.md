---
title: Backend geliştirme kurulumu
description: Docker, VS Code ve geliştirme kapsayıcıları ile Gramps Web API için geliştirme ortamının nasıl kurulacağı ve görevlerin nasıl çalıştırılıp hata ayıklanacağı.
---

Bu sayfada, Gramps Web'in backend'ini (sunucu bileşenini) oluşturan [Gramps Web API](https://github.com/gramps-project/gramps-web-api/) üzerinde geliştirmeye başlamak için gereken adımlar listelenmektedir.


## Ön koşullar

Önerilen geliştirme kurulumu, devcontainer'larla Visual Studio Code kullanır. Bu yaklaşım, ihtiyacınız olan tüm araçlarla önceden yapılandırılmış bir geliştirme ortamı oluşturur. Başlamak için aşağıdaki bileşenlere ihtiyacınız olacaktır:

- [Docker](https://docs.docker.com/get-docker/)
- [Dev Containers uzantısı](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) yüklü [Visual Studio Code](https://code.visualstudio.com/)
- [Git](https://git-scm.com)

İşletim sistemi olarak Linux, macOS veya Windows kullanabilirsiniz.


## Başlarken

1. [Gramps Web API deposunu](https://github.com/gramps-project/gramps-web-api) açın ve "fork" seçeneğine tıklayın
2. Fork'ladığınız depoyu Git kullanarak yerel makinenize klonlayın
3. Klonladığınız depoyu Visual Studio Code'da açın. İstendiğinde "Reopen in Container" seçeneğini belirleyin veya komut paletini (Ctrl+Shift+P veya Cmd+Shift+P) manuel olarak açıp "Dev Containers: Rebuild and Reopen in Container" seçeneğini belirleyin.
4. Geliştirme kapsayıcısının oluşturulmasını ve başlatılmasını bekleyin. Özellikle ilk seferde bu işlem birkaç dakika sürebilir.

    **Dev Container oluşturma işlemi başarıyla tamamlandıktan sonra komut şu çıktıyı verir:**

    `Successfully installed gramps-webapi-x.x.x.`

    :::note
    Visual Studio Code'da kapsayıcıyı yeniden oluşturmak için:

    - Kapsayıcının içindeyseniz "Rebuild in container" palet komutunu kullanın.

    - Klasör görünümündeyseniz (yani kapsayıcının içinde değilseniz) "Rebuild and Reopen in Container" palet komutunu kullanın.
    :::

## Görevler

Yalnızca backend kodunu değiştiriyorsanız bir web sunucusu başlatmanız şart değildir; birim testleri, çalışan bir sunucuya ihtiyaç duymadan API'ye yapılan istekleri simüle etmeye olanak tanıyan bir Flask test istemcisi kullanır.

Bununla birlikte, aşağıdaki durumlarda sunucu çalıştırmak yararlıdır:

- değişikliklerinizi gerçek HTTP istekleriyle denemek istiyorsanız ([manuel sorgular](../queries/) bölümüne bakın), 
- değişikliklerin tüm Gramps Web uygulaması üzerindeki etkisini önizlemek istiyorsanız veya
- frontend'de de eş zamanlı değişiklikler yapmak istiyorsanız ([frontend geliştirme kurulumu](../../frontend/setup/) bölümüne bakın).

Önceden tanımlanmış görevler sayesinde sunucuyu dev container içinde çalıştırmak kolaylaştırılmıştır. Bu görevleri komut paletinden (Ctrl+Shift+P veya Cmd+Shift+P) "Tasks: Run Task" seçeneğini belirleyip ardından aşağıdakilerden birini seçerek çalıştırabilirsiniz:
- "Serve Web API" - hata ayıklama günlük kaydı etkinleştirilmiş şekilde 5555 numaralı bağlantı noktasında Flask geliştirme sunucusunu başlatır
- "Start Celery worker" - arka plan görevlerini işlemek üzere bir Celery çalışanı başlatır.


## Hata ayıklama

Özellikle karmaşık davranışları izlemeye veya ince sorunları belirlemeye çalışırken hata ayıklama bazen zor olabilir. Bunu kolaylaştırmak için hem çalışan bir API örneğinde hem de tek tek test senaryolarında doğrudan Visual Studio Code içinde hata ayıklayabilirsiniz.

### Gramps Web API'de hata ayıklama

Çalışan API'de hata ayıklamak için:

1. Visual Studio Code'u açın ve **Run and Debug** görünümüne gidin.  
2. Açılır menüden **"Web API"** yapılandırmasını seçin.  
3. Hata ayıklamayı başlatın.  
4. Backend'e (manuel olarak veya Gramps Web GUI üzerinden) istek gönderdiğinizde yürütme, kodda ayarladığınız tüm kesme noktalarında duraklar.  
   Bu, değişkenleri, kontrol akışını ve diğer çalışma zamanı ayrıntılarını incelemenize olanak tanır.

### Test Senaryolarında Hata Ayıklama

Belirli bir test senaryosunda hata ayıklamak için:

1. Hata ayıklamak istediğiniz test dosyasını açın (örneğin, `test_people.py`).  
2. Visual Studio Code'da **Run and Debug** görünümünü açın.  
3. **"Current Test File"** yapılandırmasını seçin.  
4. Hata ayıklamayı başlatın — yürütme, söz konusu test dosyasında ayarlanmış kesme noktalarında durur.  

Bu kurulum, test mantığını adım adım incelemenize, değişken değerlerini gözden geçirmenize ve test hatalarını veya beklenmeyen sonuçları daha iyi anlamanıza olanak tanır.
