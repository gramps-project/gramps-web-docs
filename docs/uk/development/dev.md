---
title: 'Розробка Gramps Web: огляд'
description: Огляд двох компонентів Gramps Web – бекенду Gramps Web API на Python і фронтенду на JavaScript – та принципів їхнього версіювання.
---

Gramps Web — це вебзастосунок, що складається з двох компонентів, які розробляються окремо:

- **Gramps Web API** — це RESTful API, написаний мовою Python і заснований на Flask. Вихідний код розміщено на [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/). Він забезпечує доступ до бази даних і безпосередньо реалізує генеалогічні функції, використовуючи бібліотеку Gramps для Python. Він виконує роль бекенду Gramps Web. Документацію для розробників див. у розділі [Бекенд](../backend/).
- **Gramps Web Frontend** — це вебзастосунок на JavaScript, який виконує роль фронтенду Gramps Web. Вихідний код розміщено на [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/). Документацію для розробників див. у розділі [Фронтенд](../frontend/).

Примітка щодо версіювання: Gramps Web API і фронтенд Gramps Web мають незалежне версіювання. Наразі «Gramps Web» &ndash; сукупний застосунок &ndash; не має окремого номера версії. Обидва проєкти дотримуються [SemVer](https://semver.org/).

Якщо ви не розробник Python або JavaScript, але все ж хочете зробити внесок у Gramps Web, перегляньте розділ [Взяти участь](../../contribute/contribute/).


Translated document in Ukrainian:
