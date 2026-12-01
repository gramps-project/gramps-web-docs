---
title: 'Разработка Gramps Web: обзор'
description: Обзор двух компонентов Gramps Web — серверной части Gramps Web API на Python и интерфейса на JavaScript — и принципов их версионирования.
---

Gramps Web — это веб-приложение, состоящее из двух компонентов, которые разрабатываются отдельно:

- **Gramps Web API** — это RESTful API, написанный на Python и основанный на Flask. Исходный код размещён на сайте [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/). Он управляет доступом к базе данных и генеалогическими функциями, напрямую используя библиотеку Gramps для Python. Он выполняет роль серверной части Gramps Web. Документацию по разработке см. в разделе [Серверная часть](../backend/).
- **Gramps Web Frontend** — это веб-приложение на Javascript, выполняющее роль интерфейса Gramps Web. Исходный код размещён на сайте [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/). Документацию по разработке см. в разделе [Интерфейс](../frontend/).

Примечание о версионировании: Gramps Web API и интерфейс Gramps Web версионируются независимо друг от друга. В настоящее время «Gramps Web» &ndash; объединённое приложение &ndash; не имеет отдельного номера версии. Оба проекта следуют [SemVer](https://semver.org/).

Если вы не разработчик на Python или Javascript, но всё же хотите внести вклад в Gramps Web, ознакомьтесь с разделом [Внести вклад](../../contribute/contribute/).
