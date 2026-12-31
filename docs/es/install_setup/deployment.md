---
title: Implementación de Gramps Web con Docker
description: Guía paso a paso para alojar Gramps Web en tu propio servidor con Docker Compose.
---

La opción más conveniente para alojar Gramps Web en tu propio servidor (o servidor virtual) es usar Docker Compose.

Supondremos que Docker y Docker Compose ya están instalados en tu sistema. Puedes usar Windows, Mac OS o Linux como sistema anfitrión. Las arquitecturas compatibles incluyen no solo x86-64 (sistemas de escritorio), sino también sistemas ARM, como una Raspberry Pi, que puede servir como un servidor web económico, pero lo suficientemente potente.

:::note
No necesitas instalar Gramps en el servidor, ya que está incluido en la imagen de Docker.
:::

## Paso 1: Configuración de Docker

Crea un archivo nuevo en el servidor llamado `docker-compose.yml` e inserta el siguiente contenido: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Esto generará seis volúmenes con nombre para garantizar que todos los datos relevantes persistan al reiniciar el contenedor.

:::note
Si adaptas este archivo o usas una plataforma de contenedores diferente, conserva los tres servicios: el servidor web, el trabajador de Celery y Redis (o Valkey).
El trabajador ejecuta tareas largas, como importaciones, indexación de búsquedas e informes, y necesita la misma configuración y los mismos volúmenes que el servidor web.
En producción no se admite ejecutar únicamente el contenedor del servidor web, y establecer `CELERY_CONFIG` sin un trabajador en ejecución deja las tareas atascadas en la cola.
:::

Establece `GRAMPSWEB_BASE_URL` en la dirección en la que se accederá a Gramps Web, por ejemplo, `https://gramps.mydomain.com`. Se utiliza para crear enlaces en los correos electrónicos, como los de restablecimiento de contraseñas. Para enviar correos electrónicos, añade también la configuración de correo electrónico descrita en la [configuración](../configuration/).

:::caution
Lo anterior hará que la API esté disponible en el puerto 80 de la máquina anfitriona **sin protección SSL/TLS**. Puedes usarlo para realizar pruebas locales, pero no lo expongas directamente a Internet: ¡es completamente inseguro!
:::

## Paso 2: Protege el acceso con SSL/TLS

La API web **debe** ofrecerse en Internet pública mediante HTTPS. Hay varias opciones, por ejemplo:

- Usar un servicio de alojamiento de Docker que incluya SSL/TLS automáticamente
- Usar un proxy inverso de Nginx con un certificado de Let's Encrypt

Consulta [Docker con Let's Encrypt](../lets_encrypt/) para saber cómo configurar esta última opción.

Si planeas usar Gramps Web únicamente en tu red local, puedes omitir este paso.

## Paso 3: Inicia el servidor

Ejecuta

```
docker compose up -d
```

En el primer inicio, la aplicación mostrará un asistente de primera ejecución que te permitirá

- Crear una cuenta para el usuario propietario (administrador)
- Importar un árbol familiar en formato XML de Gramps (`.gramps`)

## Paso 4: Sube archivos multimedia

Hay varias opciones para subir archivos multimedia.

- Si usas archivos almacenados en el mismo servidor que Gramps Web, puedes montar un directorio en el contenedor de Docker en lugar de usar un volumen con nombre, es decir, `/home/server_user/gramps_media/:/app/media`en lugar de `gramps_media:/app/media`, y subir allí tus archivos multimedia.
- Si usas archivos multimedia [alojados en S3](../s3/), puedes usar el complemento S3 Media Uploader
- La opción posiblemente más conveniente es usar [Gramps Web Sync](../../administration/sync/).
