---
title: Configuración para alojar varios árboles
description: Cómo alojar varios árboles genealógicos independientes en un único servidor de Gramps Web y cómo añadir árboles y usuarios a ellos.
---

De forma predeterminada, Gramps Web solo permite acceder a una única base de datos de árbol genealógico (&ldquo;árbol&rdquo;), especificada en el archivo de configuración.

Sin embargo, a partir de la versión 0.7.0 del backend de la API de Gramps Web, también es posible servir varios árboles desde una única instalación. No obstante, cada usuario está vinculado (actualmente) a un único árbol, por lo que esta configuración no está pensada para compartir árboles entre usuarios, sino para alojar varias instancias aisladas de Gramps Web.

## Activar la compatibilidad con varios árboles

Para activar la compatibilidad con varios árboles, la opción de configuración `TREE` debe establecerse en un único asterisco `*`, por ejemplo, en un archivo de configuración:

```python
TREE = "*"
```

Esto hará que todos los árboles del directorio de bases de datos de Gramps del servidor sean accesibles (siempre que los permisos de usuario sean suficientes). El ID del árbol es el nombre del subdirectorio. Puedes enumerar los árboles existentes (nombres e ID) con el comando

```bash
python -m gramps_webapi --config /app/config/config.cfg tree list
```

Además, deberías establecer la opción de configuración `MEDIA_PREFIX_TREE` en `True` para garantizar que los archivos multimedia se almacenen en subcarpetas independientes. De lo contrario, los usuarios podrán acceder a archivos multimedia pertenecientes a un árbol para el que no tienen permiso.

## Añadir una cuenta de usuario a un árbol específico

Para añadir un usuario a un árbol específico, simplemente añade la opción de línea de comandos `--tree TREEID` al comando para añadir usuarios. También puedes hacer POST al endpoint `/users/` con la propiedad `tree` establecida en la carga JSON.

Los nombres de usuario deben ser únicos en *todos* los árboles. Las direcciones de correo electrónico no tienen que ser únicas (desde Gramps Web API 3.22), por lo que la misma persona puede, por ejemplo, tener cuentas en varios árboles utilizando una única dirección de correo electrónico.

## Crear un árbol nuevo

Para crear un árbol nuevo, se recomienda hacer POST al endpoint `/trees/` en lugar de utilizar la CLI de Gramps. Esto utilizará un UUIDv4 como ID del árbol, lo que proporciona seguridad adicional, ya que el nombre no se puede adivinar. Los árboles recién creados utilizan el backend de base de datos establecido en la opción de configuración `NEW_DB_BACKEND`: SQLite (la opción predeterminada) o SharedPostgreSQL. Consulta [Usar una base de datos PostgreSQL](../postgres/) para obtener más información.


## Autorizar

Para autorizarte (obtener un token), solo son necesarios el nombre de usuario y la contraseña, al igual que en el modo de un solo árbol, ya que el ID del árbol se conoce para cada usuario, por lo que no es necesario proporcionarlo.


## Migrar archivos multimedia existentes

Si quieres migrar una instancia existente de Gramps Web a la compatibilidad con varios árboles y utilizas archivos multimedia locales, simplemente puedes moverlos a una subcarpeta de la ubicación original cuyo nombre sea el ID del árbol.

Si utilizas archivos multimedia alojados en S3, puedes usar el script incluido en el directorio `scripts` del repositorio `gramps-web-api`:

```bash
python scripts/s3_rename.py BUCKET_NAME TREE_ID
```

Esto supone que las claves de acceso correspondientes ya están establecidas como variables de entorno.


## Migrar la base de datos de usuarios existente

Si quieres activar la compatibilidad con varios árboles y reutilizar los usuarios existentes, debes asignarlos a un árbol específico. Puedes utilizar el siguiente comando proporcionado para este fin:

```bash
python -m gramps_webapi --config /app/config/config.cfg user fill-tree TREE_ID
```


## Personalizar el frontend

La página de registro accesible desde la página de inicio de sesión no funciona en una configuración con varios árboles, ya que es necesario especificar un árbol para el registro. Por lo tanto, se recomienda establecer `hideRegisterLink` en `true` en la [configuración del frontend](../frontend-config/).
