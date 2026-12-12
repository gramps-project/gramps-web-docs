---
title: Gestionar usuarios
description: Cómo los propietarios de árboles ven, añaden, editan, eliminan y exportan cuentas de usuario, y configuran sus roles y permisos de chat con IA en Gramps Web.
---

La interfaz de gestión de usuarios está disponible en **Ajustes > Gestionar usuarios** (el icono de usuario en la barra superior de la aplicación). Solo está disponible para usuarios con el rol de Propietario o Administrador.

## Roles de usuario

Consulta [Sistema de usuarios](../../install_setup/users/) para obtener una descripción completa de los roles de usuario disponibles y sus permisos. La principal diferencia entre los invitados y los miembros es que los invitados no pueden ver [registros privados](../../user-guide/privacy/), así que elige el rol junto con lo que marques como privado.

## Ver y filtrar usuarios

La página de gestión de usuarios muestra una tabla con todas las cuentas de usuario registradas y las siguientes columnas:

- **Nombre de usuario** – el nombre de inicio de sesión
- **Nombre completo** – el nombre que se muestra
- **Correo electrónico** – la dirección de correo electrónico del usuario
- **Rol** – el rol asignado (Invitado, Miembro, Colaborador, Editor, Propietario o Administrador)
- **Origen de la cuenta** – «Contraseña» (cuenta local) o el nombre de un proveedor de identidad externo (por ejemplo, al usar OIDC)

Usa el campo de búsqueda y el menú desplegable de roles situado en la parte superior de la tabla para filtrar la lista. Haz clic en el botón para borrar los filtros y restablecer todos los filtros.

## Editar un usuario

Haz clic en el icono de edición (lápiz) de cualquier fila para abrir el diálogo de edición. Puedes cambiar los siguientes datos del usuario:

- Nombre completo
- Dirección de correo electrónico
- Rol

Esta es la forma principal de **activar un usuario que se haya registrado recientemente**: cambia su rol de *deshabilitado* a cualquier rol activo (por ejemplo, Miembro o Editor).

El diálogo de edición también puede vincular la cuenta con la persona del árbol que la utiliza (Gramps Web API 3.27 o posterior). Si el usuario no ha elegido una [Persona principal](../../user-guide/first-login/) en un dispositivo, se utiliza la persona vinculada. Los usuarios pueden ver el vínculo en sus ajustes, pero no cambiarlo. En una configuración con varios árboles, solo se pueden vincular usuarios de tu propio árbol.

Si el vínculo de un correo electrónico de bienvenida (consulta [más abajo](#add-a-user-manually)) ha caducado, **Enviar correo electrónico de bienvenida** en el diálogo de edición envía uno nuevo.

Las direcciones de correo electrónico no tienen que ser únicas (desde Gramps Web API 3.22), por lo que varias cuentas pueden compartir la misma dirección.

Deshabilitar a un usuario o cambiar su contraseña finaliza todas sus sesiones en un plazo de 15 minutos.

:::note
Los propietarios no pueden editar, cambiar la contraseña ni eliminar usuarios con un rol superior, como el administrador del sitio. Los usuarios con el mismo rol, como dos propietarios de un árbol, pueden gestionarse entre sí.
:::

## Añadir un usuario manualmente

Haz clic en el icono de **añadir usuario** (persona con signo más) situado sobre la tabla para crear directamente una nueva cuenta de usuario sin requerir el autorregistro. Completa el nombre de usuario, el nombre completo, la dirección de correo electrónico, la contraseña y el rol en el diálogo, y haz clic en **Guardar**.

Si el servidor puede [enviar correos electrónicos](../../install_setup/configuration/) y ejecuta Gramps Web API 3.27 o posterior, puedes dejar que el usuario elija la contraseña: con **Enviar correo electrónico de bienvenida** activado, el usuario recibe un correo electrónico con un vínculo para elegirla.

## Fusionar dos usuarios

Si alguien tiene dos cuentas —por ejemplo, una procedente del autorregistro y otra del inicio de sesión único—, un administrador del sitio puede fusionarlas mediante **Fusionar con…** en el diálogo de edición de la cuenta que se va a eliminar (Gramps Web API 3.26 o posterior). Esa cuenta se elimina, y sus métodos de inicio de sesión y su historial de ediciones se transfieren a la cuenta que conserves.

## Eliminar un usuario

Haz clic en el icono de eliminación (papelera) de cualquier fila y confirma el diálogo. Esta acción no se puede deshacer.

:::note
Para evitar que un árbol se quede sin nadie que pueda administrarlo, no puedes reducir tu propio rol por debajo de Propietario ni eliminar tu propia cuenta si eres el único Propietario o Administrador del árbol. Promociona primero a otro usuario a Propietario. Un administrador aún puede cambiar o eliminar al último propietario del árbol de otro usuario, ya que puede nombrar a uno nuevo.
:::

## Exportar e importar cuentas de usuario

Estos botones resultan útiles al [migrar a otra instancia de Gramps Web](../export/).

- **Exportar detalles de usuarios** (icono de descarga) – descarga un archivo JSON que contiene todas las cuentas de usuario (sin contraseñas, ya que estas se almacenan cifradas).
- **Importar cuentas de usuario** (icono de grupo con signo más) – carga un archivo JSON exportado previamente para crear cuentas de usuario en bloque. Todos los usuarios importados deberán establecer una nueva contraseña mediante el vínculo «He olvidado mi contraseña», ya que las contraseñas no se pueden transferir.

## Vínculo de registro (solo en configuraciones con varios árboles)

En una configuración con varios árboles, el vínculo de registro para nuevos usuarios se muestra en la parte superior de la página de gestión de usuarios. Puedes copiar este vínculo y compartirlo con las personas a las que quieras invitar a registrar una cuenta en tu árbol.

:::note
En una configuración con un solo árbol, hay un vínculo genérico de «Registrarse» en la página de inicio de sesión; el vínculo de registro por árbol solo es necesario en instalaciones con varios árboles.
:::

## Permisos de chat con IA

Si el chat con IA se ha habilitado en el servidor, un menú desplegable situado en la parte superior de la página te permite controlar qué roles de usuario pueden utilizar la función de chat:

- Todos (incluidos los invitados)
- Miembro y superiores
- Colaborador y superiores
- Editor y superiores
- Solo propietarios y administradores
- Nadie (desactivar el chat para todos los usuarios)
