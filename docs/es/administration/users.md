---
title: Administrar usuarios
description: Cómo los propietarios del árbol visualizan, añaden, editan, eliminan y exportan cuentas de usuario, y establecen sus roles y permisos de chat con IA en Gramps Web.
---

La interfaz de gestión de usuarios está disponible en **Configuración > Administrar usuarios** (el icono de usuario en la barra superior de la aplicación). Solo está disponible para usuarios con el rol de Propietario o Administrador.

## Roles de usuario

Consulta [Sistema de usuarios](../../install_setup/users/) para obtener una descripción completa de los roles de usuario disponibles y sus permisos. La principal diferencia entre invitados y miembros es que los invitados no pueden ver [registros privados](../../user-guide/privacy/), así que elige el rol junto con lo que marques como privado.

## Ver y filtrar usuarios

Las cuentas que aún no pueden iniciar sesión aparecen por separado en **Cuentas pendientes**: los usuarios *no confirmados* aún no han confirmado su dirección de correo electrónico, y los usuarios *deshabilitados* están esperando que les [asignes un rol](#edit-a-user). La sección solo se muestra cuando existen ese tipo de cuentas, y los filtros que aparecen debajo no se aplican a ella.

**Métodos de inicio de sesión vinculados** muestra los proveedores externos (consulta [Autenticación OIDC](../../install_setup/oidc/)) que un usuario ha vinculado. No indica si el usuario también puede iniciar sesión con una contraseña.

## Editar un usuario

Haz clic en el icono de edición (lápiz) de cualquier fila para abrir el diálogo de edición. Puedes cambiar los siguientes datos del usuario:

- Nombre completo
- Dirección de correo electrónico
- Rol

Esta es la forma principal de **habilitar a un usuario que se ha registrado por sí mismo**: cambia su rol de *deshabilitado* a cualquier rol activo (por ejemplo, Miembro o Editor).

El diálogo de edición también puede vincular la cuenta con la persona del árbol que la utiliza (Gramps Web API 3.27 o posterior). Si el usuario no ha elegido una [Persona de inicio](../../user-guide/first-login/) en un dispositivo, se utiliza la persona vinculada. Los usuarios pueden ver el vínculo en su configuración, pero no cambiarlo. En una configuración con varios árboles, solo se puede vincular a usuarios de tu propio árbol.

Si el vínculo de un correo electrónico de bienvenida (consulta [más abajo](#add-a-user-manually)) ha caducado, **Enviar correo electrónico de bienvenida** en el diálogo de edición envía uno nuevo.

Las direcciones de correo electrónico no tienen que ser únicas (desde Gramps Web API 3.22), por lo que varias cuentas pueden compartir la misma dirección.

Deshabilitar a un usuario o cambiar su contraseña finaliza todas sus sesiones en un plazo de 15 minutos.

:::note
Los propietarios no pueden editar, cambiar la contraseña ni eliminar usuarios con un rol superior, como el administrador del sitio. Los usuarios con el mismo rol, como dos propietarios de un árbol, pueden gestionarse mutuamente.
:::

## Añadir un usuario manualmente

Haz clic en **Añadir un usuario nuevo** para crear una cuenta sin requerir el registro por cuenta propia.

Si el servidor puede [enviar correos electrónicos](../../install_setup/configuration/) y ejecuta Gramps Web API 3.27 o posterior, puedes dejar que el usuario establezca la contraseña: con **Enviar correo electrónico de bienvenida** marcado, el usuario recibe un correo electrónico con un vínculo para elegirla.

## Combinar dos usuarios

Si alguien tiene dos cuentas —por ejemplo, una procedente del registro por cuenta propia y otra del inicio de sesión único—, un administrador del sitio puede combinarlas mediante **Combinar con…** en el diálogo de edición de la cuenta que se eliminará (Gramps Web API 3.26 o posterior). Esa cuenta se elimina, y sus métodos de inicio de sesión y su historial de ediciones se trasladan a la cuenta que conserves.

## Eliminar un usuario

Haz clic en el icono de eliminación (papelera) de cualquier fila y confirma el diálogo. Esta acción no se puede deshacer.

:::note
Para evitar que un árbol se quede sin nadie que pueda administrarlo, no puedes reducir tu propio rol por debajo de Propietario ni eliminar tu propia cuenta si eres el único Propietario o Administrador del árbol. Primero asigna a otro usuario el rol de Propietario. Un administrador aún puede cambiar o eliminar al último propietario del árbol de otro usuario, ya que puede designar a uno nuevo.
:::

## Exportar e importar cuentas de usuario

Estos botones son útiles cuando [migras a otra instancia de Gramps Web](../export/).

- **Exportar** – descarga un archivo JSON que contiene todas las cuentas de usuario (sin contraseñas, ya que estas se almacenan cifradas).
- **Importar** – carga un archivo JSON exportado anteriormente para crear cuentas de usuario en bloque. Todos los usuarios importados tendrán que establecer una contraseña nueva mediante el vínculo «He olvidado mi contraseña», ya que las contraseñas no se pueden transferir.

## Vínculo de registro (solo en configuraciones con varios árboles)

En una configuración con varios árboles, el vínculo de registro para nuevos usuarios se encuentra en la sección **Registro**, en la parte superior de la página de gestión de usuarios. Puedes copiar este vínculo y compartirlo con las personas a las que quieras invitar a registrar una cuenta en tu árbol. La sección se oculta mientras el registro esté deshabilitado para el árbol.

:::note
En una configuración con un solo árbol, hay un vínculo genérico «Registrarse» en la página de inicio de sesión; el vínculo de registro por árbol solo es necesario en instalaciones con varios árboles.
:::

## Permisos de chat con IA

Si el chat con IA está habilitado en el servidor, la sección **Asistente**, situada en la parte superior de la página, te permite controlar qué roles de usuario pueden utilizar la función de chat:

- Todos (incluidos los invitados)
- Miembros y superiores
- Colaboradores y superiores
- Editores y superiores
- Solo propietarios y administradores
- Nadie (deshabilitar el chat para todos los usuarios)
