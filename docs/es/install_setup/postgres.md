---
title: Uso de una base de datos PostgreSQL
description: Cómo almacenar los árboles genealógicos de Gramps Web, la base de datos de usuarios y el índice de búsqueda en PostgreSQL en lugar de SQLite.
---

De forma predeterminada, Gramps Web almacena cada árbol genealógico en su propio archivo de base de datos SQLite. Esto no requiere ningún servicio adicional, las copias de seguridad son tan sencillas como copiar archivos y funciona bien para la mayoría de las instalaciones, incluidas aquellas que [alojan varios árboles](../multi-tree/).

Como alternativa, los árboles genealógicos se pueden alojar en un servidor PostgreSQL mediante el complemento SharedPostgreSQL, que mantiene todos los árboles en una única base de datos. Esto puede tener sentido si ya ejecutas un servidor PostgreSQL y quieres gestionar allí las copias de seguridad y la supervisión, o si esperas que muchos usuarios editen al mismo tiempo. PostgreSQL también puede alojar la [base de datos de usuarios](#using-a-postgresql-database-for-the-user-database) y el [índice de búsqueda](#using-a-postgresql-database-for-the-search-index), independientemente de dónde se almacenen los árboles genealógicos.

:::caution[Complemento PostgreSQL obsoleto]
El antiguo complemento PostgreSQL, que almacena un único árbol genealógico por base de datos, está obsoleto desde Gramps Web API 3.24 y dejará de ser compatible con Gramps Web API 4.0, porque no es compatible con el alojamiento de varios árboles, que se convierte en el modo predeterminado en esa versión. Si lo estás utilizando, consulta [Mover un árbol del complemento PostgreSQL a SharedPostgreSQL](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql).
:::

## Configuración del servidor PostgreSQL

La opción más sencilla es ejecutar el servidor PostgreSQL en un contenedor en el mismo host Docker que Gramps Web, utilizando Docker Compose.

Gramps necesita que haya configuraciones regionales instaladas en el servidor PostgreSQL para ordenar correctamente los objetos en distintos idiomas, y las imágenes de PostgreSQL predeterminadas no incluyen ninguna. La imagen [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) las añade. Para utilizarla, añade la siguiente sección a tu `docker-compose.yml`:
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
y añade también `postgres_data:` como clave bajo la sección `volumes:` de este archivo YAML. La imagen contiene dos bases de datos, cada una con su propio usuario y contraseña: `gramps` para los datos genealógicos y `grampswebuser` para la base de datos de usuarios de Gramps Web.

Si utilizas tu propio servidor PostgreSQL, crea una base de datos llamada `gramps` en la que el usuario configurado pueda crear tablas y asegúrate de que las configuraciones regionales que necesitan tus usuarios estén instaladas.

## Configuración de Gramps Web

Los nuevos árboles genealógicos se crean en la base de datos SharedPostgreSQL cuando Gramps Web se ejecuta en [modo de varios árboles](../multi-tree/) y la opción de configuración `NEW_DB_BACKEND` está establecida en `sharedpostgresql`. Con la configuración de Docker Compose anterior, añade lo siguiente bajo la clave `environment:` del servicio `grampsweb` en `docker-compose.yml`:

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

Consulta [Configuración](../configuration/) para obtener una descripción de todas estas opciones. Ten en cuenta que el host y el puerto se guardan con cada árbol cuando se crea, por lo que cambiarlos posteriormente solo afecta a los árboles nuevos.

## Creación de un árbol e importación de datos

Para crear un árbol nuevo, realiza una solicitud POST al endpoint `/trees/`, tal como se describe en [Configuración para alojar varios árboles](../multi-tree/#create-a-new-tree). La respuesta contiene el ID del árbol nuevo, que necesitas para [crear la cuenta del propietario del árbol](../../administration/owner/#multi-tree-setup-create-tree-owner-account).

Una vez que el propietario del árbol haya iniciado sesión, podrá [importar](../../administration/import/) un árbol genealógico existente, por ejemplo, un archivo XML de Gramps exportado desde Gramps Desktop, mediante la interfaz web.

## Uso de una base de datos PostgreSQL para la base de datos de usuarios

La base de datos de usuarios suele ser un archivo SQLite, independientemente de dónde estén alojados los árboles genealógicos. Para utilizar PostgreSQL en su lugar, establece la opción de configuración `USER_DB_URI` en la URL de una base de datos PostgreSQL. Con la imagen `gramps-postgres` anterior, utiliza su base de datos `grampswebuser`:
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## Uso de una base de datos PostgreSQL para el índice de búsqueda

El índice de búsqueda también se almacena en SQLite de forma predeterminada. Para utilizar PostgreSQL en su lugar, establece la opción de configuración `SEARCH_INDEX_DB_URI` en la URL de una base de datos PostgreSQL. Con la imagen `gramps-postgres` anterior, puedes utilizar su base de datos `gramps`, tanto si tus árboles genealógicos están alojados allí como si no:
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

El índice de búsqueda necesita PostgreSQL 12 o una versión posterior.

## Mover un árbol del complemento PostgreSQL a SharedPostgreSQL

Las instalaciones antiguas pueden alojar su árbol genealógico con el complemento PostgreSQL, que almacena un único árbol por base de datos y está obsoleto. Para averiguar qué complemento utiliza un árbol, consulta el archivo `database.txt` en el subdirectorio del árbol dentro del directorio de bases de datos de Gramps: contiene `postgresql` para el complemento PostgreSQL obsoleto y `sharedpostgresql` para SharedPostgreSQL.

Para mover un árbol del complemento PostgreSQL a SharedPostgreSQL dentro de la misma instalación, conservando tus cuentas de usuario y archivos multimedia:

1. [Exporta tu árbol genealógico](../../administration/export/#export-the-family-tree-as-gramps-xml) como un archivo XML de Gramps (`.gramps`), utilizando una cuenta que pueda ver los registros privados.
2. Cambia la configuración tal como se describe en [Configuración de Gramps Web](#configuring-gramps-web). Puedes seguir utilizando tu contenedor `gramps-postgres` existente.
3. [Crea un árbol nuevo](../multi-tree/#create-a-new-tree) y anota su ID de árbol.
4. Asigna tus cuentas de usuario existentes al árbol nuevo, tal como se describe en [Migrar la base de datos de usuarios existente](../multi-tree/#migrate-existing-user-database).
5. Mueve tus archivos multimedia a la ubicación esperada para el árbol nuevo, tal como se describe en [Migrar los archivos multimedia existentes](../multi-tree/#migrate-existing-media-files).
6. Inicia sesión e [importa](../../administration/import/) el archivo XML de Gramps en el árbol nuevo.

Conserva el archivo XML de Gramps hasta que hayas comprobado que el árbol nuevo está completo.

Si vas a trasladarte a una instalación independiente de Gramps Web, sigue los pasos indicados en [Trasladarse a otra instancia de Gramps Web](../../administration/export/#move-to-a-different-gramps-web-instance).

## Problemas

En caso de problemas, supervisa la salida del registro de Gramps Web y del servidor PostgreSQL. En el caso de Docker, esto se consigue con

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Si sospechas que hay un problema con Gramps Web (o con la documentación), informa del problema [en Github](https://github.com/gramps-project/gramps-web-api/issues).
