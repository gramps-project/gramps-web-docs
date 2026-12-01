---
title: Налаштування frontend
description: Як змінити поведінку frontend Gramps Web за допомогою параметрів у його файлі config.js.
---

Frontend Gramps Web — це застосунок JavaScript, який розгортається як набір статичних файлів HTML, CSS і JavaScript. Зазвичай для frontend не потрібне спеціальне налаштування. Однак деякі аспекти поведінки можна змінити, задавши відповідні параметри у файлі `config.js` у кореневому каталозі дистрибутива.

Файл має мати таку структуру:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Доступні такі ключі параметрів.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Якщо має значення true, приховує посилання на ДНК на панелі навігації.
`hideRegisterLink` | boolean | Якщо має значення true, приховує посилання на реєстрацію на сторінці входу. Це слід використовувати для розгортань із кількома деревами. Параметр лише приховує посилання; щоб заборонити реєстрацію, задайте `REGISTRATION_DISABLED` у [конфігурації сервера](../configuration/), що починаючи з Gramps Web API 3.26 також приховує посилання.
`loginRedirect` | string | URL-адреса, на яку слід перенаправляти, коли ви не ввійшли в систему та переходите на будь-яку сторінку, крім "login" або "register"
`mapBaseStyleLight` | string | URL-адреса стилю MapLibre для базової карти у світлій темі (типове значення: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL-адреса стилю MapLibre для базової карти в темній темі (типове значення: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL-адреса стилю MapLibre для шару OpenHistoricalMap (типове значення: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Якщо має значення false, вилучає шар [будівель Wikidata](../../user-guide/map/#wikidata-buildings) із карти (типове значення: true)
