---
title: Налаштування фронтенду
description: Як змінити поведінку фронтенду Gramps Web за допомогою параметрів у його файлі config.js.
---

Фронтенд Gramps Web — це застосунок Javascript, який розгортається як набір статичних файлів HTML, CSS і Javascript. Зазвичай спеціальне налаштування фронтенду не потрібне. Однак деяку поведінку можна змінити, задавши відповідні параметри у файлі `config.js` у корені дистрибутива.

Файл має мати таку структуру:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Якщо ви використовуєте [налаштування на основі Docker Compose](../deployment/), створіть файл `config.js` поруч із файлом `docker-compose.yml`. Потім підключіть його, додавши останній рядок нижче до `volumes:` блоку `grampsweb:`:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Виконайте `docker compose up -d`, щоб застосувати зміни. Створіть файл до виконання цієї команди: якщо файл відсутній, Docker натомість створить каталог із таким іменем. Якщо пізніше ви відредагуєте файл, виконайте `docker compose restart grampsweb`.

Існують такі ключі параметрів.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Якщо має значення true, приховує посилання на ДНК на панелі навігації.
`hideRegisterLink` | boolean | Якщо має значення true, приховує посилання на реєстрацію на сторінці входу. Це слід використовувати для розгортань із кількома деревами. Параметр лише приховує посилання; щоб заборонити реєстрацію, задайте `REGISTRATION_DISABLED` у [конфігурації сервера](../configuration/), яка, починаючи з Gramps Web API 3.26, також приховує посилання.
`loginRedirect` | string | URL-адреса, на яку слід перенаправляти, якщо ви не ввійшли в систему та переходите на будь-яку сторінку, крім «login» або «register»
`mapBaseStyleLight` | string | URL-адреса стилю MapLibre для базової карти у світлій темі (типове значення: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL-адреса стилю MapLibre для базової карти в темній темі (типове значення: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL-адреса стилю MapLibre для накладення OpenHistoricalMap (типове значення: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Якщо має значення false, вилучає шар [будівель Wikidata](../../user-guide/map/#wikidata-buildings) із карти (типове значення: true)
`pluginDevUrl` | string | Адреса плагіна, який слід завантажувати під час [розробки плагінів](../../development/plugins/). Приймаються лише локальні адреси.
`pluginMirrors` | array | Сайти, з яких можна встановлювати плагіни (типове значення: `https://plugins.grampsweb.org`); див. [нижче](#plugins)
`pluginsEnabled` | boolean | Якщо має значення false, жодні [плагіни](../../administration/plugins/) не можна встановити або завантажити (типове значення: true)

## Плагіни

Власники дерев можуть встановлювати [плагіни](../../administration/plugins/), а кожен користувач вирішує, чи завантажувати їх. Щоб вимкнути плагіни для всього сервера, задайте для `pluginsEnabled` значення `false`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

Плагіни встановлюються з `https://plugins.grampsweb.org`. Щоб використовувати [інше дзеркало](../../development/plugins/#host-your-own-plugins), задайте `pluginMirrors`. Воно замінює типове дзеркало, тому перелічіть обидва, якщо хочете його зберегти:

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Плагіни завантажуються лише тоді, коли Gramps Web обслуговується через HTTPS або на `localhost`. Якщо ваш вебсервер надсилає політику безпеки вмісту, вона має дозволяти `blob:` у `script-src` і адреси дзеркал у `connect-src`.
