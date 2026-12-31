---
title: Complementos
description: Cómo los propietarios de árboles genealógicos instalan, actualizan y eliminan complementos de Gramps Web, y por qué cada usuario tiene que activarlos.
---

Los complementos amplían Gramps Web con funciones adicionales. La [lista de complementos](../../plugins/) muestra lo que está disponible. Los propietarios de árboles genealógicos los instalan para su árbol en **Ajustes > Complementos**.

:::note[Si no ves Complementos en los ajustes]
Es posible que quien administra tu servidor haya [desactivado los complementos](../../install_setup/frontend-config/#plugins). Hasta Gramps Web 26.12.1, están desactivados a menos que `pluginsEnabled` esté establecido en `true`.
:::

## Antes de instalar un complemento

Un complemento se ejecuta con los permisos de la persona que lo utiliza: puede leer, modificar y eliminar todo aquello que esa persona pueda, incluidos los registros privados.

Los complementos son software de terceros, desarrollado de forma independiente de Gramps Web. Un responsable de mantenimiento de Gramps Web revisa un complemento antes de incluirlo por primera vez en la lista, pero no revisa cada nueva versión. Instala únicamente complementos de confianza; su código fuente está enlazado en la lista.

## Cada usuario activa los complementos

Instalar un complemento lo pone a disposición de todas las personas del árbol, pero solo se ejecuta para los usuarios que lo aceptan. Tú lo aceptas al instalarlo; el resto de usuarios tiene que activar **Cargar** en **Ajustes > Complementos**.

Esta elección se aplica a un solo navegador, por lo que hay que volver a hacerla en otro dispositivo. También se aplica a una sola versión: después de una actualización que cambie el código del complemento, los usuarios tienen que volver a activar **Cargar**.

Para añadir las páginas de un complemento al menú principal para todos, activa **Mostrar en el menú**. Los usuarios que no carguen el complemento no las verán.

## Actualizaciones

Las nuevas versiones nunca se instalan automáticamente. Cuando hay una, aparecen un botón **Actualizar** y las notas de la versión junto al complemento instalado.

Si una versión resulta ser perjudicial, los responsables de mantenimiento pueden retirarla. Gramps Web dejará de cargarla y mostrará el motivo.

## Si un complemento no se carga

- **Gramps Web no se sirve mediante HTTPS.** Los navegadores solo proporcionan la función que comprueba el código de un complemento en páginas HTTPS y en `localhost`, por lo que los complementos no se cargan en una dirección como `http://192.168.1.10:5055`. Consulta [Docker con Let's Encrypt](../../install_setup/lets_encrypt/) para conocer una forma de configurar HTTPS.
- **Has iniciado sesión como administrador.** Los complementos nunca se ejecutan con el rol Admin, que tiene acceso a todos los árboles del servidor. Los administradores pueden instalarlos, pero necesitan una cuenta con el rol Owner o inferior para utilizarlos.
- **El servidor envía una directiva de seguridad de contenido.** Tiene que [permitir los complementos](../../install_setup/frontend-config/#plugins).
