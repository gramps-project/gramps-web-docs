---
title: Crear una cuenta para el propietario del árbol
description: Cómo crear la primera cuenta de administrador o propietario del árbol de una nueva instancia de Gramps Web, para configuraciones de un solo árbol y de varios árboles.
---

Antes de poder empezar a usar Gramps Web, debes crear una cuenta para el propietario del árbol. Si no existe ninguna cuenta de usuario para un árbol determinado, se mostrará un formulario para crear una cuenta. El formulario depende de si la configuración del servidor es para un solo árbol o para varios árboles.

## Configuración de un solo árbol: crear una cuenta de administrador

En un servidor con una configuración de un solo árbol, cuando todavía no existe ninguna cuenta de usuario, al abrir Gramps Web se muestra un formulario para crear una cuenta de administrador. El usuario administrador será tanto el propietario del árbol (único) como el administrador de la instalación. El formulario también permite establecer la configuración de correo electrónico necesaria para las notificaciones por correo electrónico (p. ej., para restablecer la contraseña de un usuario). Si la configuración de correo electrónico ya se ha añadido mediante un archivo de configuración o variables de entorno en el servidor, esta parte del formulario puede dejarse vacía.

La contraseña debe introducirse dos veces; el formulario solo se puede enviar cuando ambas entradas coinciden.

Si la instancia ya se ha configurado, al abrir la dirección del formulario se muestra un mensaje que te pide iniciar sesión con una cuenta existente.

## Configuración de varios árboles: crear una cuenta de administrador

En una configuración de varios árboles, se mostrará el mismo formulario para crear una cuenta de administrador si no existen usuarios *en ningún árbol*, es decir, cuando el servidor se acaba de crear.

## Configuración de varios árboles: crear una cuenta de propietario del árbol

En una configuración de varios árboles, cada usuario está vinculado a un solo árbol. Aunque ya existan usuarios en otros árboles, se puede crear un propietario del árbol en la interfaz web si todavía no existe ningún propietario *para este árbol*.

Sin embargo, el formulario de creación del propietario no se mostrará automáticamente en la página de inicio de Gramps Web, que es la misma para todos los árboles. En su lugar, se puede acceder a él en `https://my-gramps-instance/firstrun/my-tree-id`, donde `https://my-gramps-instance` es la dirección base de tu instalación de Gramps Web y `my-tree-id` es el ID de tu árbol.

Un posible flujo de trabajo para que un administrador del sitio cree un árbol nuevo es

- Crear un árbol mediante la API REST y obtener el ID del árbol nuevo
- Compartir el enlace al formulario de creación del propietario con el ID de árbol correspondiente con el futuro propietario del árbol

El formulario de creación del propietario del árbol es análogo al formulario de creación del administrador descrito anteriormente, salvo que no permite cambiar la configuración de correo electrónico (algo que solo está permitido a los administradores).
