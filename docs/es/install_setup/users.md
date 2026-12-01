---
title: Sistema de usuarios
description: Qué permisos tiene cada rol de usuario en Gramps Web y cómo los administradores del servidor gestionan los usuarios desde la línea de comandos.
---

Gramps Web no está pensado para exponerse a Internet para el acceso público, sino únicamente para usuarios autenticados. El propietario del sitio puede crear cuentas de usuario desde la línea de comandos o la interfaz web, o mediante el registro automático y la posterior aprobación por parte del propietario del sitio.

## Roles de usuario

Actualmente están definidos los siguientes roles de usuario.

Rol | ID del rol | Permisos
-----|---------|------------
Invitado | 0 | Ver objetos no privados
Miembro | 1 | Invitado + ver objetos privados
Colaborador* | 2 | Miembro + añadir objetos
Editor | 3 | Colaborador + editar y eliminar objetos
Propietario | 4 | Editor + gestionar usuarios
Administrador | 5 | Propietario + editar otros árboles en una configuración multiarbol

Si un registro es privado se establece por registro; consulta [Registros privados](../../user-guide/privacy/). Nada es privado de forma predeterminada, ni siquiera las personas vivas.

\* Ten en cuenta que el rol «Colaborador» actualmente solo tiene compatibilidad parcial; por ejemplo, no se pueden añadir objetos de familia, ya que implican modificar los objetos de persona subyacentes de los miembros de la familia. Se recomienda utilizar los otros roles siempre que sea posible.

## Configurar quién puede usar el chat de IA

Si has [configurado el chat de IA](../chat/), aquí verás una opción para elegir qué grupos de usuarios pueden utilizar la función de chat.

## Gestionar usuarios

Hay dos formas de gestionar usuarios:

- Con permisos de propietario mediante la interfaz web
- Desde la línea de comandos del servidor

La cuenta de propietario necesaria para acceder por primera vez a la aplicación web puede añadirse en el asistente de incorporación, que se inicia automáticamente al acceder a Gramps Web con una base de datos de usuarios vacía.

### Gestionar usuarios desde la línea de comandos

Al utilizar [Docker Compose](../deployment/), el comando básico es

```bash
docker compose run grampsweb python3 -m gramps_webapi user COMMAND [ARGS]
```

`COMMAND` puede ser `add`, `set-password` o `delete`. Usa `--help` para mostrar la sintaxis y las posibles opciones de configuración de `[ARGS]`.

`set-password NAME` establece una nueva contraseña para un usuario existente sin necesitar la anterior, por ejemplo, cuando nadie puede iniciar sesión y no se ha configurado el correo electrónico para restablecer contraseñas (Gramps Web API 3.26+). Solicita la contraseña dos veces sin mostrarla, de modo que la contraseña no termine en el historial del shell. Todas las sesiones del usuario finalizan.

### Aprobar usuarios registrados automáticamente

Cuando un usuario se registra automáticamente, no obtiene acceso inmediato. Se envía un correo electrónico al propietario del árbol sobre el nuevo registro de usuario y al usuario se le envía una solicitud por correo electrónico para confirmar su dirección. La confirmación correcta de su dirección de correo electrónico cambia su rol de `unconfirmed` a `disabled`. Mientras la cuenta del usuario tenga cualquiera de esos dos roles, el usuario no puede iniciar sesión. El propietario del árbol debe revisar la solicitud del usuario y asignarle un rol adecuado antes de permitirle iniciar sesión.
