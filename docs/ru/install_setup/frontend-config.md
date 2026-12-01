---
title: Настройка frontend
description: Как изменить поведение frontend Gramps Web с помощью параметров в его файле config.js.
---

Frontend Gramps Web представляет собой приложение на Javascript, развёртываемое в виде набора статических файлов HTML, CSS и Javascript. Обычно специальная настройка frontend не требуется. Однако некоторые параметры поведения можно изменить, задав соответствующие опции в файле `config.js` в корне дистрибутива.

Файл должен иметь следующую структуру:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Доступны следующие ключи опций.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Если имеет значение true, скрывает ссылку на DNA на панели навигации.
`hideRegisterLink` | boolean | Если имеет значение true, скрывает ссылку на регистрацию на странице входа. Это следует использовать для развёртываний с несколькими деревьями. При этом скрывается только ссылка; чтобы запретить регистрацию, задайте `REGISTRATION_DISABLED` в [конфигурации сервера](../configuration/), которая начиная с Gramps Web API 3.26 также скрывает ссылку.
`loginRedirect` | string | URL-адрес, на который выполняется перенаправление, если вход не выполнен и вы переходите на любую страницу, кроме "login" или "register"
`mapBaseStyleLight` | string | URL-адрес стиля MapLibre для базовой карты в светлой теме (по умолчанию: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL-адрес стиля MapLibre для базовой карты в тёмной теме (по умолчанию: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL-адрес стиля MapLibre для наложения OpenHistoricalMap (по умолчанию: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Если имеет значение false, удаляет слой [зданий Wikidata](../../user-guide/map/#wikidata-buildings) с карты (по умолчанию: true)
