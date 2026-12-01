---
title: Gestionar usuarios
description: Cómo los propietarios de árboles pueden ver, añadir, editar, eliminar y exportar cuentas de usuario, así como establecer sus roles y permisos de chat de IA en Gramps Web.
---

La interfaz de gestión de usuarios está disponible en **Ajustes > Gestionar usuarios** (el icono de usuario en la barra superior de la aplicación). Solo está disponible para usuarios con el rol de Propietario o Administrador.

## Roles de usuario

Consulta [Sistema de usuarios](../../install_setup/users/) para obtener una descripción completa de los roles de usuario disponibles y sus permisos. La principal diferencia entre los invitados y los miembros es que los invitados no pueden ver [registros privados](../../user-guide/privacy/), así que elige el rol junto con lo que marques como privado.

## Ver y filtrar usuarios

La página de gestión de usuarios muestra una tabla con todas las cuentas de usuario registradas y las siguientes columnas:

- **Nombre de usuario** – el nombre de inicio de sesión
- **Nombre completo** – el nombre mostrado
- **Correo electrónico** – la dirección de correo electrónico del usuario
- **Rol** – el rol asignado (Invitado, Miembro, Colaborador, Editor, Propietario o Administrador)
- **Origen de la cuenta** – "Contraseña" (cuenta local) o el nombre de un proveedor de identidad externo (por ejemplo, al usar OIDC)

Usa el campo de búsqueda y el menú desplegable de roles en la parte superior de la tabla para filtrar la lista. Haz clic en el botón para borrar los filtros para restablecer todos los filtros.

## Editar un usuario

Haz clic en el icono de edición (lápiz) de cualquier fila para abrir el diálogo de edición. Puedes cambiar:

- Nombre completo
- Dirección de correo electrónico
- Rol

Esta es la forma principal de **activar un usuario que se haya registrado por sí mismo recientemente**: cambia su rol de *deshabilitado* a cualquier rol activo (por ejemplo, Miembro o Editor).

Las direcciones de correo electrónico no tienen que ser únicas (desde Gramps Web API 3.22), por lo que varias cuentas pueden compartir la misma dirección.

Deshabilitar un usuario o cambiar su contraseña finaliza todas sus sesiones en un plazo de 15 minutos.

:::note
Los propietarios no pueden editar, cambiar la contraseña ni eliminar usuarios con un rol superior, como el administrador del sitio. Los usuarios con el mismo rol, como dos propietarios de un árbol, pueden gestionarse mutuamente.
:::

## Añadir un usuario manualmente

Haz clic en el icono de **añadir usuario** (añadir persona) situado sobre la tabla para crear directamente una nueva cuenta de usuario sin requerir el registro por cuenta propia. Completa el nombre de usuario, el nombre completo, la dirección de correo electrónico, la contraseña y el rol en el diálogo, y haz clic en **Guardar**.

## Eliminar un usuario

Haz clic en el icono de eliminar (papelera) de cualquier fila y confirma el diálogo. Esta acción no se puede deshacer.

:::note
Para evitar que un árbol se quede sin nadie que pueda administrarlo, no puedes reducir tu propio rol por debajo de Propietario ni eliminar tu propia cuenta si eres el único Propietario o Administrador del árbol. Promociona primero a otro usuario a Propietario. Un administrador aún puede cambiar o eliminar al último propietario del árbol de otro usuario, ya que puede nombrar a uno nuevo.
:::

## Exportar e importar cuentas de usuario

Estos botones son útiles al [migrar a otra instancia de Gramps Web](../export/).

- **Exportar detalles de los usuarios** (icono de descarga) – descarga un archivo JSON que contiene todas las cuentas de usuario (sin contraseñas, ya que estas se almacenan de forma cifrada).
- **Importar cuentas de usuario** (icono de añadir grupo) – carga un archivo JSON exportado anteriormente para crear cuentas de usuario en bloque. Todos los usuarios importados tendrán que establecer una contraseña nueva mediante el enlace "He olvidado mi contraseña", ya que las contraseñas no se pueden transferir.

## Enlace de registro (solo configuración multiarbol)

En una configuración multiarbol, el enlace de registro para nuevos usuarios se muestra en la parte superior de la página de gestión de usuarios. Puedes copiar este enlace y compartirlo con las personas a las que quieras invitar a registrar una cuenta en tu árbol.

:::note
En una configuración de un solo árbol hay un enlace genérico "Registrarse" en la página de inicio de sesión; el enlace de registro específico del árbol solo es necesario en instalaciones multiarbol.
:::

## Permisos de chat de IA

Si el chat de IA está habilitado en el servidor, un menú desplegable en la parte superior de la página te permite controlar qué roles de usuario pueden utilizar la función de chat:

- Todos (incluidos los invitados)
- Miembro y superiores
- Colaborador y superiores
- Editor y superiores
- Solo propietarios y administradores
- Nadie (deshabilitar el chat para todos los usuarios)
