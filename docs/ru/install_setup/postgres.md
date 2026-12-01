---
title: Использование базы данных PostgreSQL
description: Как хранить генеалогические деревья Gramps Web, базу данных пользователей и поисковый индекс в PostgreSQL вместо SQLite.
---

По умолчанию Gramps Web хранит каждое генеалогическое дерево в собственном файле базы данных SQLite. Для этого не требуется дополнительный сервис, резервное копирование сводится к простому копированию файлов, и такой вариант хорошо подходит для большинства установок, включая установки, [размещающие несколько деревьев](../multi-tree/).

В качестве альтернативы генеалогические деревья можно размещать на сервере PostgreSQL с помощью дополнения SharedPostgreSQL, которое хранит все деревья в одной базе данных. Это может иметь смысл, если вы уже используете сервер PostgreSQL и хотите управлять резервным копированием и мониторингом в нём или ожидаете, что одновременно будет работать много пользователей. PostgreSQL также может размещать [базу данных пользователей](#using-a-postgresql-database-for-the-user-database) и [поисковый индекс](#using-a-postgresql-database-for-the-search-index) независимо от того, где хранятся генеалогические деревья.

:::caution[Дополнение PostgreSQL устарело]
Старое дополнение PostgreSQL, которое хранит одно генеалогическое дерево в каждой базе данных, считается устаревшим начиная с Gramps Web API 3.24 и больше не будет поддерживаться в Gramps Web API 4.0, поскольку оно несовместимо с размещением нескольких деревьев, которое станет режимом по умолчанию в этой версии. Если вы используете его, см. раздел [Перенос дерева с дополнения PostgreSQL на SharedPostgreSQL](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql).
:::

## Настройка сервера PostgreSQL

Самый простой вариант — запустить сервер PostgreSQL в контейнере на том же узле Docker, что и Gramps Web, используя Docker Compose.

Для правильной сортировки объектов на разных языках Gramps требуется, чтобы на сервере PostgreSQL были установлены локали, однако стандартные образы PostgreSQL их не содержат. Образ [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) добавляет их. Чтобы использовать его, добавьте следующий раздел в `docker-compose.yml`:
```yaml
  postgres_gramps:
    image: ghcr.io/davidmstraub/gramps-postgres:latest
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: postgres_password_admin
      POSTGRES_PASSWORD_GRAMPS: postgres_password_gramps
      POSTGRES_PASSWORD_GRAMPS_USER: postgres_password_gramps_user
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
а также добавьте `postgres_data:` в качестве ключа в раздел `volumes:` этого YAML-файла. Образ содержит две базы данных, каждая со своим пользователем и паролем: `gramps` для генеалогических данных и `grampswebuser` для базы данных пользователей Gramps Web.

Если вместо этого вы используете собственный сервер PostgreSQL, создайте базу данных с именем `gramps`, в которой настроенный пользователь сможет создавать таблицы, и убедитесь, что на сервере установлены локали, необходимые вашим пользователям.

## Настройка Gramps Web

Новые генеалогические деревья создаются в базе данных SharedPostgreSQL, когда Gramps Web работает в [режиме нескольких деревьев](../multi-tree/) и для параметра конфигурации `NEW_DB_BACKEND` задано значение `sharedpostgresql`. При использовании приведённой выше настройки Docker Compose добавьте следующее под ключом `environment:` сервиса `grampsweb` в `docker-compose.yml`:

```yaml
      # enable multi-tree mode
      GRAMPSWEB_TREE: "*"
      GRAMPSWEB_MEDIA_PREFIX_TREE: true
      # create new trees in the SharedPostgreSQL database
      GRAMPSWEB_NEW_DB_BACKEND: sharedpostgresql
      # The host and port of the PostgreSQL server. The
      # host is the name of the PostgreSQL service above
      GRAMPSWEB_POSTGRES_HOST: postgres_gramps
      GRAMPSWEB_POSTGRES_PORT: 5432
      # The credentials must agree with the ones used for
      # the PostgreSQL container
      GRAMPSWEB_POSTGRES_USER: gramps
      GRAMPSWEB_POSTGRES_PASSWORD: postgres_password_gramps
```

Описание всех этих параметров см. в разделе [Конфигурация](../configuration/). Обратите внимание, что имя узла и порт сохраняются для каждого дерева при его создании, поэтому последующее изменение этих параметров повлияет только на новые деревья.

## Создание дерева и импорт данных

Чтобы создать новое дерево, отправьте POST-запрос к конечной точке `/trees/`, как описано в разделе [Настройка размещения нескольких деревьев](../multi-tree/#create-a-new-tree). Ответ содержит идентификатор нового дерева, необходимый для [создания учётной записи владельца дерева](../../administration/owner/#multi-tree-setup-create-tree-owner-account).

После входа владельца дерева в систему он может [импортировать](../../administration/import/) существующее генеалогическое дерево, например XML-файл Gramps, экспортированный из Gramps Desktop, через веб-интерфейс.

## Использование базы данных PostgreSQL для базы данных пользователей

База данных пользователей обычно представляет собой файл SQLite, независимо от того, где размещаются генеалогические деревья. Чтобы вместо этого использовать PostgreSQL, задайте для параметра конфигурации `USER_DB_URI` URL базы данных PostgreSQL. При использовании приведённого выше образа `gramps-postgres` применяйте его базу данных `grampswebuser`:
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## Использование базы данных PostgreSQL для поискового индекса

Поисковый индекс по умолчанию также хранится в SQLite. Чтобы вместо этого использовать PostgreSQL, задайте для параметра конфигурации `SEARCH_INDEX_DB_URI` URL базы данных PostgreSQL. При использовании приведённого выше образа `gramps-postgres` можно использовать его базу данных `gramps`, независимо от того, размещаются ли в ней также ваши генеалогические деревья:
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

Для поискового индекса требуется PostgreSQL 12 или более поздней версии.

## Перенос дерева с дополнения PostgreSQL на SharedPostgreSQL

В старых установках генеалогическое дерево может размещаться с помощью дополнения PostgreSQL, которое хранит одно дерево в каждой базе данных и считается устаревшим. Чтобы узнать, какое дополнение использует дерево, проверьте файл `database.txt` в подкаталоге дерева в каталоге базы данных Gramps: для устаревшего дополнения PostgreSQL он содержит `postgresql`, а для SharedPostgreSQL — `sharedpostgresql`.

Чтобы перенести дерево с дополнения PostgreSQL на SharedPostgreSQL в рамках той же установки, сохранив учётные записи пользователей и медиафайлы:

1. [Экспортируйте генеалогическое дерево](../../administration/export/#export-the-family-tree-as-gramps-xml) в виде XML-файла Gramps (`.gramps`), используя учётную запись, которой разрешён просмотр личных записей.
2. Измените конфигурацию, как описано в разделе [Настройка Gramps Web](#configuring-gramps-web). Вы можете продолжать использовать существующий контейнер `gramps-postgres`.
3. [Создайте новое дерево](../multi-tree/#create-a-new-tree) и запишите его идентификатор.
4. Назначьте существующие учётные записи пользователей новому дереву, как описано в разделе [Перенос существующей базы данных пользователей](../multi-tree/#migrate-existing-user-database).
5. Переместите медиафайлы в расположение, ожидаемое для нового дерева, как описано в разделе [Перенос существующих медиафайлов](../multi-tree/#migrate-existing-media-files).
6. Войдите в систему и [импортируйте](../../administration/import/) XML-файл Gramps в новое дерево.

Сохраните XML-файл Gramps, пока не убедитесь, что новое дерево перенесено полностью.

Если вы переходите на отдельную установку Gramps Web, выполните действия, описанные в разделе [Переход к другому экземпляру Gramps Web](../../administration/export/#move-to-a-different-gramps-web-instance).

## Проблемы

В случае возникновения проблем проверьте вывод журналов Gramps Web и сервера PostgreSQL. В случае Docker это можно сделать с помощью команд

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Если вы подозреваете, что проблема связана с Gramps Web (или с документацией), сообщите о ней [на Github](https://github.com/gramps-project/gramps-web-api/issues).
