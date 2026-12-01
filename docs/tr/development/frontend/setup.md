---
title: Frontend geliştirme kurulumu
description: Gramps Web frontend'i için bir geliştirme ortamının nasıl kurulacağını ve geliştirme sunucusunun nasıl çalıştırılacağını açıklar.
---

Bu sayfada frontend geliştirmeye başlamak için gereken adımlar açıklanmaktadır. 

## Ön koşullar

Önerilen geliştirme kurulumu, devcontainer'larla birlikte Visual Studio Code kullanır. Bu yaklaşım, ihtiyacınız olan tüm araçları içeren önceden yapılandırılmış bir geliştirme ortamı oluşturur.

Gerekli ön koşullar için [Backend geliştirme kurulumu](../../backend/setup/#prerequisites) sayfasına bakın.

## Başlarken

1. [Gramps Web frontend deposunu](https://github.com/gramps-project/gramps-web) açın ve "fork" seçeneğine tıklayın
2. Fork'ladığınız depoyu Git kullanarak yerel makinenize klonlayın
3. Klonlanan depoyu Visual Studio Code'da açın. İstendiğinde "Reopen in Container" seçeneğini belirleyin veya komut paletini manuel olarak açın (Ctrl+Shift+P veya Cmd+Shift+P) ve "Dev Containers: Rebuild and Reopen in Container" seçeneğini belirleyin.
4. Dev container'ın oluşturulup başlatılmasını bekleyin. Bu işlem, özellikle ilk seferde birkaç dakika sürebilir.


## Frontend geliştirme sunucusunu çalıştırma

Frontend geliştirme sunucusunu çalıştırmak ve yaptığınız değişikliklerin tarayıcıdaki etkisini önizlemek için dev container'da önceden tanımlanmış görevleri kullanabilirsiniz.

Bunun çalışması için öncelikle [Gramps Web API backend'inin](../../backend/setup/#tasks) bir örneğini başlatmanız gerekir. Bunu yapmanın en kolay yolu, backend dev container'ını kullanmak ve ayrı bir VS Code penceresinde [“Serve Web API” görevini çalıştırmaktır](../../backend/setup/#tasks).

Backend çalışmaya başladıktan sonra, komut paletinden (Ctrl+Shift+P veya Cmd+Shift+P) "Tasks: Run Task" seçeneğini belirleyip ardından "Serve Gramps Web frontend" seçeneğini seçerek frontend geliştirme sunucusunu çalıştırabilirsiniz.

Bu işlem, frontend geliştirme sunucusunu 8001 numaralı bağlantı noktasında başlatır. Sunucuya tarayıcınızdan `http://localhost:8001` adresiyle erişebilirsiniz. Frontend kodunda değişiklik yaptığınızda tarayıcı otomatik olarak yeniden yüklenir ve böylece değişikliklerinizin etkisini hemen görebilirsiniz.
