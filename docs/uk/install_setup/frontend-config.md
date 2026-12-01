---
title: Налаштування фронтенду
---

Фронтенд Gramps Web — це застосунок Javascript, який розгортається як набір статичних файлів HTML, CSS і Javascript. Зазвичай для фронтенду не потрібна спеціальна конфігурація. Однак деякі параметри можна змінити, установивши відповідні опції у файлі `config.js` у корені дистрибутива.

Файл має мати таку структуру:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Доступні такі ключі опцій.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Якщо має значення true, приховує посилання на ДНК на панелі навігації.
`hideRegisterLink` | boolean | Якщо має значення true, приховує посилання на реєстрацію на сторінці входу. Це слід використовувати для розгортань із кількома деревами. Це лише приховує посилання; щоб заборонити реєстрацію, установіть `REGISTRATION_DISABLED` у [конфігурації сервера](../configuration/), яка, починаючи з Gramps Web API 3.26, також приховує це посилання.
`loginRedirect` | string | URL-адреса для перенаправлення, якщо ви не ввійшли в систему й переходите на будь-яку сторінку, крім "login" або "register"
`mapBaseStyleLight` | string | URL-адреса стилю MapLibre для базової карти у світлій темі (типове значення: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL-адреса стилю MapLibre для базової карти в темній темі (типове значення: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL-адреса стилю MapLibre для шару OpenHistoricalMap (типове значення: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Якщо має значення false, вилучає з карти шар [будівель Wikidata](../../user-guide/map/#wikidata-buildings) (типове значення: true)
