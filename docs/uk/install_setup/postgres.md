---
title: Використання бази даних PostgreSQL
description: Як зберігати родоводи Gramps Web, базу даних користувачів та пошуковий індекс у PostgreSQL замість SQLite.
---

За замовчуванням Gramps Web зберігає кожен родовід у власному файлі бази даних SQLite. Для цього не потрібен додатковий сервіс, резервне копіювання таке ж просте, як копіювання файлів, і це добре працює для більшості інсталяцій, зокрема тих, що [розміщують кілька родоводів](../multi-tree/).

Як альтернативу родоводи можна розміщувати на сервері PostgreSQL за допомогою додатка SharedPostgreSQL, який зберігає всі родоводи в одній базі даних. Це може бути доцільно, якщо ви вже використовуєте сервер PostgreSQL і хочете керувати резервними копіями та моніторингом у ньому або очікуєте, що багато користувачів редагуватимуть дані одночасно. PostgreSQL також може розміщувати [базу даних користувачів](#using-a-postgresql-database-for-the-user-database) і [пошуковий індекс](#using-a-postgresql-database-for-the-search-index) незалежно від того, де зберігаються родоводи.

:::caution[Додаток PostgreSQL застарів]
Старіший додаток PostgreSQL, який зберігає один родовід у кожній базі даних, вважається застарілим починаючи з Gramps Web API 3.24 і більше не підтримуватиметься в Gramps Web API 4.0, оскільки він несумісний із розміщенням кількох родоводів, яке стане типовим у цій версії. Якщо ви ним користуєтеся, перегляньте розділ [Переміщення родоводу з додатка PostgreSQL до SharedPostgreSQL](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql).
:::

## Налаштування сервера PostgreSQL

Найпростіший варіант — запустити сервер PostgreSQL у контейнері на тому самому вузлі Docker, що й Gramps Web, використовуючи Docker Compose.

Для правильного сортування об’єктів різними мовами Gramps потребує встановлених локалей на сервері PostgreSQL, а стандартні образи PostgreSQL їх не містять. Образ [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) додає їх. Щоб використовувати його, додайте до `docker-compose.yml` такий розділ:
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
а також додайте `postgres_data:` як ключ у розділі `volumes:` цього YAML-файлу. Образ містить дві бази даних, кожна зі своїм користувачем і паролем: `gramps` для генеалогічних даних і `grampswebuser` для бази даних користувачів Gramps Web.

Якщо замість цього ви використовуєте власний сервер PostgreSQL, створіть базу даних із назвою `gramps`, у якій налаштований користувач зможе створювати таблиці, і переконайтеся, що встановлено локалі, потрібні вашим користувачам.

## Налаштування Gramps Web

Нові родоводи створюються в базі даних SharedPostgreSQL, коли Gramps Web працює в [режимі кількох родоводів](../multi-tree/), а для параметра конфігурації `NEW_DB_BACKEND` встановлено значення `sharedpostgresql`. У наведеній вище конфігурації Docker Compose додайте такий фрагмент під ключем `environment:` сервісу `grampsweb` у `docker-compose.yml`:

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

Перегляньте розділ [Конфігурація](../configuration/), де описано всі ці параметри. Зверніть увагу, що вузол і порт зберігаються з кожним родоводом під час його створення, тому їх подальша зміна вплине лише на нові родоводи.

## Створення родоводу та імпортування даних

Щоб створити новий родовід, надішліть POST-запит до кінцевої точки `/trees/`, як описано в розділі [Налаштування для розміщення кількох родоводів](../multi-tree/#create-a-new-tree). Відповідь містить ідентифікатор нового родоводу, який потрібен вам, щоб [створити обліковий запис власника родоводу](../../administration/owner/#multi-tree-setup-create-tree-owner-account).

Після входу власника родоводу ви можете [імпортувати](../../administration/import/) наявний родовід, наприклад XML-файл Gramps, експортований із Gramps Desktop, через вебінтерфейс.

## Використання бази даних PostgreSQL для бази даних користувачів

Зазвичай база даних користувачів є файлом SQLite, незалежно від того, де розміщуються родоводи. Щоб використовувати PostgreSQL, встановіть для параметра конфігурації `USER_DB_URI` URL-адресу бази даних PostgreSQL. Якщо ви використовуєте наведений вище образ `gramps-postgres`, скористайтеся його базою даних `grampswebuser`:
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## Використання бази даних PostgreSQL для пошукового індексу

За замовчуванням пошуковий індекс також зберігається в SQLite. Щоб використовувати PostgreSQL, встановіть для параметра конфігурації `SEARCH_INDEX_DB_URI` URL-адресу бази даних PostgreSQL. Якщо ви використовуєте наведений вище образ `gramps-postgres`, можна скористатися його базою даних `gramps`, незалежно від того, чи розміщуються там також ваші родоводи:
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

Для пошукового індексу потрібна PostgreSQL версії 12 або новішої.

## Переміщення родоводу з додатка PostgreSQL до SharedPostgreSQL

У старіших інсталяціях родовід може бути розміщений за допомогою додатка PostgreSQL, який зберігає один родовід у кожній базі даних і вважається застарілим. Щоб дізнатися, який додаток використовує родовід, перегляньте файл `database.txt` у підкаталозі родоводу каталогу бази даних Gramps: для застарілого додатка PostgreSQL він містить `postgresql`, а для SharedPostgreSQL — `sharedpostgresql`.

Щоб перемістити родовід із додатка PostgreSQL до SharedPostgreSQL у межах тієї самої інсталяції, зберігши облікові записи користувачів і медіафайли:

1. [Експортуйте родовід](../../administration/export/#export-the-family-tree-as-gramps-xml) як файл Gramps XML (`.gramps`), використовуючи обліковий запис, який може переглядати приватні записи.
2. Змініть конфігурацію, як описано в розділі [Налаштування Gramps Web](#configuring-gramps-web). Ви можете й надалі використовувати наявний контейнер `gramps-postgres`.
3. [Створіть новий родовід](../multi-tree/#create-a-new-tree) і запишіть його ідентифікатор.
4. Призначте наявні облікові записи користувачів новому родоводу, як описано в розділі [Перенесення наявної бази даних користувачів](../multi-tree/#migrate-existing-user-database).
5. Перемістіть медіафайли до розташування, очікуваного для нового родоводу, як описано в розділі [Перенесення наявних медіафайлів](../multi-tree/#migrate-existing-media-files).
6. Увійдіть і [імпортуйте](../../administration/import/) файл Gramps XML у новий родовід.

Зберігайте файл Gramps XML, доки не переконаєтеся, що новий родовід завершений.

Якщо замість цього ви переміщуєте дані до окремої інсталяції Gramps Web, виконайте кроки з розділу [Переміщення до іншого екземпляра Gramps Web](../../administration/export/#move-to-a-different-gramps-web-instance).

## Проблеми

У разі виникнення проблем перегляньте виведення журналу Gramps Web і сервера PostgreSQL. У випадку Docker це можна зробити за допомогою

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Якщо ви підозрюєте, що проблема пов’язана з Gramps Web (або документацією), повідомте про неї [на Github](https://github.com/gramps-project/gramps-web-api/issues).
