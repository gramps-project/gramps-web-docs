---
title: Complementos
description: Cómo los propietarios de árboles instalan, actualizan y eliminan complementos de Gramps Web, y por qué cada usuario tiene que activarlos.
---

Los complementos amplían Gramps Web con funciones adicionales. La [lista de complementos](../../plugins/) muestra lo que está disponible. Los propietarios de árboles los instalan para su árbol en **Ajustes > Complementos**.

:::note[Los complementos deben estar habilitados en el servidor]
Los complementos están desactivados de forma predeterminada. Si no ves **Complementos** en los ajustes, quien administre tu servidor debe establecer [`pluginsEnabled`](../../install_setup/frontend-config/#plugins) primero. Esto requiere Gramps Web 26.12.0 o posterior.
:::

## Antes de instalar un complemento

Un complemento se ejecuta con los permisos de la persona que lo usa: puede leer, cambiar y eliminar todo lo que esa persona pueda, incluidos los registros privados.

Los complementos son software de terceros, desarrollados independientemente de Gramps Web. Un responsable de mantenimiento de Gramps Web revisa un complemento antes de que aparezca en la lista por primera vez, pero no cada nueva versión. Instala solo complementos en los que confíes; su código fuente está enlazado en la lista.

## Cada usuario activa los complementos

Instalar un complemento hace que esté disponible para todos en el árbol, pero solo se ejecuta para los usuarios que acepten usarlo. Tú aceptas al instalarlo; todos los demás tienen que activar **Cargar** en **Ajustes > Complementos**.

Esta elección se aplica a un navegador, por lo que tendrás que volver a hacerla en otro dispositivo. También se aplica a una versión: después de una actualización que cambie el código del complemento, los usuarios tienen que volver a activar **Cargar**.

Para añadir las páginas de un complemento al menú principal para todos, activa **Mostrar en el menú**. Los usuarios que no carguen el complemento no las verán.

## Actualizaciones

Las nuevas versiones nunca se instalan automáticamente. Cuando hay una, aparecen un botón **Actualizar** y las notas de la versión junto al complemento instalado.

Si una versión resulta ser perjudicial, los responsables de mantenimiento pueden retirarla. Gramps Web deja de cargarla y muestra el motivo.

## Si un complemento no se carga

- **Gramps Web no se sirve mediante HTTPS.** Los navegadores solo proporcionan la función que comprueba el código de un complemento en páginas HTTPS y en `localhost`, por lo que los complementos no se cargan en una dirección como `http://192.168.1.10:5055`. Consulta [Docker con Let's Encrypt](../../install_setup/lets_encrypt/) para conocer una forma de configurar HTTPS.
- **Has iniciado sesión como administrador.** Los complementos nunca se ejecutan con el rol Admin, que tiene acceso a todos los árboles del servidor. Los administradores pueden instalarlos, pero necesitan una cuenta con el rol Owner o inferior para usarlos.
- **El servidor envía una política de seguridad de contenido.** Tiene que [permitir los complementos](../../install_setup/frontend-config/#plugins).
