---
title: Configuración de TrueNAS
description: Cómo instalar Gramps Web como una aplicación de Docker Compose en TrueNAS Community Edition 25.04 o posterior.
---

Esta guía explica cómo configurar Gramps Web en TrueNAS Community Edition 25.04.

:::caution
Esta guía está destinada a TrueNAS Community Edition 25.04 o posterior, que introdujo un nuevo sistema de aplicaciones basado en Docker Compose. No se aplica a versiones anteriores de TrueNAS.
:::

## Requisitos previos

- TrueNAS Community Edition 25.04 o posterior
- Familiaridad básica con la interfaz web de TrueNAS
- Un conjunto de datos para almacenar los datos de Gramps Web

## Descripción general

TrueNAS Community Edition 25.04 introdujo un nuevo sistema de aplicaciones basado en Docker Compose que reemplaza el enfoque anterior basado en gráficos de Helm. Esta guía te mostrará cómo crear una aplicación personalizada para Gramps Web usando Docker Compose.

## Paso 1: Preparar el almacenamiento

1. Ve a **Conjuntos de datos** en la interfaz web de TrueNAS
2. Crea un nuevo conjunto de datos para Gramps Web (por ejemplo, `grampsweb`). Anota la ruta completa a este conjunto de datos, por ejemplo, `/mnt/storage/grampsweb`, ya que la necesitarás más adelante.

Crea subdirectorios para los distintos componentes:
- `users` - Base de datos de usuarios
- `database` - Archivo(s) de base de datos de Gramps
- `media` - Archivos multimedia



## Paso 2: Crear la aplicación de Docker Compose

1. Ve a **Aplicaciones** en la interfaz web de TrueNAS
2. Haz clic en **Descubrir aplicaciones**
3. Busca "Gramps Web" y haz clic en ella
4. Haz clic en "Instalar"

Esto te llevará a la página de configuración de la aplicación.

## Paso 3: Configurar la aplicación

### Configuración de Gramps Web

- **Zona horaria:** Establece tu zona horaria local (por ejemplo, `Europe/Berlin`)
- **Contraseña de Redis:** Establece una contraseña para Redis. Solo se utilizará internamente por la aplicación.
- **Desactivar la telemetría:** deja esta casilla sin marcar; consulta [aquí los detalles](../telemetry/).
- **Clave secreta:** es fundamental que establezcas un valor seguro y único. Consulta [configuración del servidor](../configuration/#existing-configuration-settings) para obtener instrucciones sobre cómo generar una clave aleatoria.
- **Variables de entorno adicionales:** Deberás establecer todas las [opciones de configuración](../configuration/) adicionales como variables de entorno con el prefijo `GRAMPSWEB_`. Consulta detenidamente la [documentación de configuración](../configuration/); por ejemplo, ten en cuenta que los valores booleanos deben establecerse como `true` o `false` (todo en minúsculas) en el caso de las variables de entorno, un error común.

Debes establecer **como mínimo** `GRAMPSWEB_BASE_URL` en la URL desde la que se podrá acceder a tu instancia de Gramps Web; esto es necesario para que funcione correctamente.

También puedes configurar el correo electrónico en esta etapa, algo necesario, por ejemplo, para restablecer contraseñas. Las variables de entorno relevantes son:

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

Todos los ajustes de configuración se pueden cambiar más adelante haciendo clic en "Editar" en la interfaz de Aplicaciones de TrueNAS.


### Configuración del almacenamiento

- **Almacenamiento de usuarios**: Selecciona la ruta al directorio `users` que creaste anteriormente.
- **Almacenamiento del índice**: Puedes dejar la configuración predeterminada "ixVolume (Conjunto de datos creado automáticamente por el sistema)"
- **Almacenamiento de la caché de miniaturas**: Puedes dejar la configuración predeterminada "ixVolume (Conjunto de datos creado automáticamente por el sistema)"
- **Almacenamiento de la caché**: Puedes dejar la configuración predeterminada "ixVolume (Conjunto de datos creado automáticamente por el sistema)"
- **Almacenamiento multimedia**: Selecciona la ruta al directorio `media` que creaste anteriormente.
- **Almacenamiento de la base de datos de Gramps**: Selecciona la ruta al directorio `database` que creaste anteriormente.

### Configuración de recursos

Te recomendamos asignar al menos 2 CPU y 4096 MB de RAM para garantizar un funcionamiento fluido.


## Paso 4: Acceder a Gramps Web

Una vez implementada la aplicación, puedes acceder a Gramps Web haciendo clic en el botón "Interfaz web" en la interfaz de Aplicaciones de TrueNAS. Deberías ver el asistente de incorporación "Te damos la bienvenida a Gramps Web".

Si quieres permitir que los usuarios accedan a tu interfaz de Gramps Web, **no** expongas la aplicación directamente a Internet; continúa con el siguiente paso.


## Paso 5: Configurar un proxy inverso

Para exponer de forma segura tu instancia de Gramps Web a los usuarios, se recomienda configurar un proxy inverso. Esto te permite gestionar los certificados SSL/TLS y controlar el acceso.

La opción más sencilla es utilizar la aplicación oficial Nginx Proxy Manager de TrueNAS. Busca la aplicación en la interfaz de Aplicaciones de TrueNAS e instálala. Puedes dejar todos los ajustes con sus valores predeterminados, pero te recomendamos establecer una variable de entorno adicional: `DISABLE_IPV6` con el valor `true` para evitar posibles problemas relacionados con IPv6.

Una vez implementada, abre la interfaz web de Nginx Proxy Manager y crea un nuevo host proxy con los siguientes ajustes:

- Esquema: `http`
- Nombre de host / IP de reenvío: el nombre de host de tu servidor TrueNAS (por ejemplo, `truenas`)
- Puerto de reenvío: el puerto asignado a tu aplicación de Gramps Web (consulta la interfaz de Aplicaciones de TrueNAS para conocer el puerto exacto)
- En la pestaña "SSL", marca "Forzar SSL"
- En "Certificados SSL", selecciona "Añadir certificado SSL" > "Let's Encrypt" para crear un nuevo certificado de Let's Encrypt para tu dominio.

Consulta la [documentación de Nginx Proxy Manager](https://nginxproxymanager.com/guide/) para obtener más información sobre cómo configurar tu router y obtener certificados SSL.
