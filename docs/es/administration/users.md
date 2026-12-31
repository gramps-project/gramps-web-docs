---
title: Administrar usuarios
description: Cómo los propietarios de árboles invitan, consultan, editan, eliminan y exportan cuentas de usuario, y establecen sus roles y permisos de chat con IA en Gramps Web.
---

La interfaz de administración de usuarios está disponible en **Configuración > Administrar usuarios** (el icono de usuario en la barra superior de la aplicación). Solo está disponible para usuarios con el rol de Propietario o Administrador.

## Roles de usuario

Consulta [Sistema de usuarios](../../install_setup/users/) para obtener una descripción completa de los roles de usuario disponibles y sus permisos. La principal diferencia entre los invitados y los miembros es que los invitados no pueden ver [registros privados](../../user-guide/privacy/), así que elige el rol teniendo en cuenta qué marcas como privado.

## Consultar y filtrar usuarios

Las cuentas que todavía no pueden iniciar sesión aparecen por separado en **Cuentas pendientes**: los usuarios *no confirmados* aún no han confirmado su dirección de correo electrónico, y los usuarios *deshabilitados* están esperando a que les [asignes un rol](#edit-a-user). La sección solo se muestra mientras existan dichas cuentas, y los filtros que aparecen debajo no se aplican a ella.

**Métodos de inicio de sesión vinculados** muestra los proveedores externos (consulta [Autenticación OIDC](../../install_setup/oidc/)) que un usuario ha vinculado. No indica si el usuario también puede iniciar sesión con una contraseña.

## Invitar a usuarios

Para invitar a alguien, haz clic en **Añadir un usuario nuevo**, elige su rol y deja marcada la opción **Enviar correo electrónico de bienvenida**. Recibirá un correo electrónico con un enlace para elegir su contraseña y podrá iniciar sesión de inmediato. El correo electrónico estará en el idioma que uses en Gramps Web.

Si la persona está en tu árbol, selecciónala en el mismo diálogo (Gramps Web API 3.27 o posterior). Se convertirá automáticamente en la [Persona de inicio](../../user-guide/first-login/) del usuario, por lo que las relaciones y los gráficos serán relativos a ella desde el primer inicio de sesión. El usuario puede seguir eligiendo una Persona de inicio diferente en cada dispositivo.

El enlace del correo electrónico funciona una sola vez y caduca después de siete días, a menos que el servidor esté [configurado](../../install_setup/configuration/#optional-settings) de otra manera. Para enviar uno nuevo, elige **Enviar correo electrónico de bienvenida** en el menú ⋮ de la fila del usuario.

Si no ves **Enviar correo electrónico de bienvenida** al añadir un usuario, puede deberse a dos motivos:

- El servidor no está configurado para [enviar correos electrónicos](../../install_setup/configuration/) o ejecuta una versión de Gramps Web API anterior a la 3.27. En ambos casos, introduce tú mismo una contraseña para el nuevo usuario y comunícasela.
- El servidor solo permite el [inicio de sesión único](../../install_setup/oidc/), por lo que no hay ninguna contraseña que elegir.

### Permitir que las personas se registren por sí mismas

Las personas también pueden [registrarse](../../user-guide/registration/) por su cuenta, pero solo podrán iniciar sesión una vez que les hayas [asignado un rol](#edit-a-user). No recibirán ninguna notificación cuando lo hagas.

En una configuración con varios árboles, necesitan el enlace de la sección **Registro** situada en la parte superior de la página, que permanece oculta mientras el registro está deshabilitado para el árbol. En una configuración con un solo árbol, la página de inicio de sesión tiene un enlace de registro, a menos que el administrador del servidor haya deshabilitado el registro.

## Editar un usuario

Haz clic en el icono de edición (lápiz) de cualquier fila para abrir el diálogo de edición. Puedes cambiar los siguientes datos del usuario:

- Nombre completo
- Dirección de correo electrónico
- Rol

Esta es la forma principal de **activar un usuario que se haya registrado por sí mismo**: cambia su rol de *deshabilitado* a cualquier rol activo (por ejemplo, Miembro o Editor).

También puedes elegir qué persona del árbol es el usuario o cambiarla (Gramps Web API 3.27 o posterior). Esa persona será su [Persona de inicio](../../user-guide/first-login/) hasta que elija otra diferente. Los usuarios pueden ver esta persona en su configuración, pero no cambiarla. En una configuración con varios árboles, solo puedes hacer esto para usuarios de tu propio árbol.

Las direcciones de correo electrónico no tienen que ser únicas (desde Gramps Web API 3.22), por lo que varias cuentas pueden compartir la misma dirección.

Deshabilitar a un usuario o cambiar su contraseña finaliza todas sus sesiones en un plazo de 15 minutos.

:::note
Los propietarios no pueden editar, cambiar la contraseña ni eliminar usuarios con un rol superior, como el administrador del sitio. Los usuarios con el mismo rol, como dos propietarios de un árbol, pueden administrarse mutuamente.
:::

## Combinar dos usuarios

Si alguien tiene dos cuentas —por ejemplo, una procedente del registro por cuenta propia y otra del inicio de sesión único—, un administrador del sitio puede combinarlas mediante **Combinar en…** en el menú ⋮ de la cuenta que se va a eliminar (Gramps Web API 3.26 o posterior). Esa cuenta se elimina, y sus métodos de inicio de sesión y su historial de edición se transfieren a la cuenta que conserves.

## Eliminar un usuario

Elige **Eliminar usuario** en el menú ⋮ de la fila del usuario y confirma el diálogo. Esta acción no se puede deshacer.

:::note
Para evitar que un árbol se quede sin nadie que pueda administrarlo, no puedes reducir tu propio rol por debajo de Propietario ni eliminar tu propia cuenta si eres el único Propietario o Administrador del árbol. Promueve primero a otro usuario a Propietario. Un administrador aún puede cambiar o eliminar al último propietario del árbol de otro usuario, ya que puede nombrar a uno nuevo.
:::

## Exportar e importar cuentas de usuario

Estos botones resultan útiles al [migrar a otra instancia de Gramps Web](../export/).

- **Exportar** – descarga un archivo JSON que contiene todas las cuentas de usuario (sin contraseñas, ya que las contraseñas se almacenan de forma cifrada).
- **Importar** – carga un archivo JSON exportado previamente para crear cuentas de usuario en bloque. Todos los usuarios importados tendrán que establecer una contraseña nueva mediante el enlace «He olvidado mi contraseña», ya que las contraseñas no se pueden transferir.

## Permisos de chat con IA

Si el chat con IA está habilitado en el servidor, la sección **Asistente** situada en la parte superior de la página te permite controlar qué roles de usuario pueden usar la función de chat:

- Todos (incluidos los invitados)
- Miembro y superiores
- Colaborador y superiores
- Editor y superiores
- Solo propietarios y administradores
- Nadie (deshabilitar el chat para todos los usuarios)
