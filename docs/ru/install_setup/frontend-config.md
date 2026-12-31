---
title: Настройка фронтенда
description: Как изменить поведение фронтенда Gramps Web с помощью параметров в файле config.js.
---

Фронтенд Gramps Web — это приложение на Javascript, развёрнутое в виде набора статических файлов HTML, CSS и Javascript. Обычно специальная конфигурация фронтенда не требуется. Однако некоторые параметры поведения можно изменить, задав соответствующие параметры в файле `config.js` в корне дистрибутива.

Файл должен иметь следующую структуру:

```javascript
window.grampsjsConfig = {
    option: value
}
```

При использовании [настройки на основе Docker Compose](../deployment/) создайте файл `config.js` рядом с файлом `docker-compose.yml`. Затем подключите его, добавив последнюю строку ниже в раздел `volumes:` блока `grampsweb:`:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Выполните `docker compose up -d`, чтобы применить изменение. Создайте файл до выполнения этой команды: если файл отсутствует, Docker вместо него создаст каталог с таким именем. Если позже вы отредактируете файл, выполните `docker compose restart grampsweb`.

Доступны следующие ключи параметров.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Если имеет значение true, скрывает ссылку на ДНК на панели навигации.
`hideRegisterLink` | boolean | Если имеет значение true, скрывает ссылку на регистрацию на странице входа. Этот параметр следует использовать для развёртываний с несколькими деревьями. Он только скрывает ссылку; чтобы запретить регистрацию, задайте `REGISTRATION_DISABLED` в [конфигурации сервера](../configuration/), которая начиная с Gramps Web API 3.26 также скрывает ссылку.
`loginRedirect` | string | URL-адрес, на который выполняется перенаправление, если вы не вошли в систему и переходите на любую страницу, кроме страниц «login» или «register»
`mapBaseStyleLight` | string | URL-адрес стиля MapLibre для базовой карты в светлой теме (по умолчанию: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL-адрес стиля MapLibre для базовой карты в тёмной теме (по умолчанию: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL-адрес стиля MapLibre для слоя OpenHistoricalMap (по умолчанию: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Если имеет значение false, удаляет слой [зданий Wikidata](../../user-guide/map/#wikidata-buildings) с карты (по умолчанию: true)
`pluginDevUrl` | string | Адрес плагина, загружаемого во время [разработки плагинов](../../development/plugins/). Принимаются только локальные адреса.
`pluginMirrors` | array | Сайты, из которых можно устанавливать плагины (по умолчанию: `https://plugins.grampsweb.org`); см. [ниже](#plugins)
`pluginsEnabled` | boolean | Если имеет значение false, никакие [плагины](../../administration/plugins/) нельзя устанавливать или загружать (по умолчанию: true)

## Плагины

Владельцы деревьев могут устанавливать [плагины](../../administration/plugins/), а каждый пользователь решает, загружать ли их. Чтобы отключить плагины для всего сервера, задайте `pluginsEnabled` равным `false`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

Плагины устанавливаются из `https://plugins.grampsweb.org`. Чтобы использовать [другое зеркало](../../development/plugins/#host-your-own-plugins), задайте `pluginMirrors`. Оно заменяет зеркало по умолчанию, поэтому перечислите оба, если хотите сохранить его:

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Плагины загружаются только в том случае, если Gramps Web обслуживается по HTTPS или на `localhost`. Если ваш веб-сервер отправляет Content Security Policy, он должен разрешать `blob:` в `script-src` и адреса зеркал в `connect-src`.
