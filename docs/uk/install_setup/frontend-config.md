---
title: Налаштування зовнішнього інтерфейсу
description: Як змінити поведінку зовнішнього інтерфейсу Gramps Web за допомогою параметрів у його файлі config.js.
---

Зовнішній інтерфейс Gramps Web — це застосунок Javascript, який розгортається як набір статичних файлів HTML, CSS і Javascript. Зазвичай спеціальне налаштування зовнішнього інтерфейсу не потрібне. Однак деякі особливості поведінки можна змінити, задавши відповідні параметри у файлі `config.js` у корені дистрибутива.

Файл має мати таку структуру:

```javascript
window.grampsjsConfig = {
    option: value
}
```

У разі використання [налаштування на основі Docker Compose](../deployment/) створіть файл `config.js` поруч із `docker-compose.yml`. Потім підключіть його, додавши останній рядок нижче до `volumes:` блоку `grampsweb:`:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Виконайте `docker compose up -d`, щоб застосувати зміни. Створіть файл до виконання цієї команди: якщо файл відсутній, Docker натомість створить каталог із таким ім’ям. Якщо згодом ви відредагуєте файл, виконайте `docker compose restart grampsweb`.

Доступні такі ключі параметрів.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Якщо має значення true, приховує посилання на ДНК на панелі навігації.
`hideRegisterLink` | boolean | Якщо має значення true, приховує посилання на реєстрацію на сторінці входу. Це слід використовувати для розгортань із кількома деревами. Воно лише приховує посилання; щоб заборонити реєстрацію, задайте `REGISTRATION_DISABLED` у [конфігурації сервера](../configuration/), що починаючи з Gramps Web API 3.26 також приховує посилання.
`loginRedirect` | string | URL-адреса, на яку слід перенаправляти, якщо ви не ввійшли в систему й переходите на будь-яку сторінку, крім "login" або "register"
`mapBaseStyleLight` | string | URL-адреса стилю MapLibre для базової карти у світлій темі (за замовчуванням: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL-адреса стилю MapLibre для базової карти в темній темі (за замовчуванням: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL-адреса стилю MapLibre для шару OpenHistoricalMap (за замовчуванням: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Якщо має значення false, видаляє з карти шар [будівель Wikidata](../../user-guide/map/#wikidata-buildings) (за замовчуванням: true)
`pluginDevUrl` | string | Адреса плагіна, який слід завантажити під час [розробки плагінів](../../development/plugins/). Приймаються лише локальні адреси.
`pluginMirrors` | array | Сайти, з яких можна встановлювати плагіни (за замовчуванням: `https://plugins.grampsweb.org`), див. [нижче](#plugins)
`pluginsEnabled` | boolean | Якщо має значення true, власники дерев можуть встановлювати [плагіни](../../administration/plugins/) (за замовчуванням: false)

## Плагіни

Щоб дозволити власникам дерев встановлювати [плагіни](../../administration/plugins/), задайте `pluginsEnabled`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true
}
```

Плагіни встановлюються з `https://plugins.grampsweb.org`. Щоб використовувати [інше дзеркало](../../development/plugins/#host-your-own-plugins), задайте `pluginMirrors`. Воно замінює стандартне дзеркало, тому вкажіть обидва, якщо хочете зберегти його:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true,
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Плагіни завантажуються лише тоді, коли Gramps Web обслуговується через HTTPS або на `localhost`. Якщо ваш вебсервер надсилає політику безпеки вмісту, вона має дозволяти `blob:` у `script-src`, а також адреси дзеркал у `connect-src`.
