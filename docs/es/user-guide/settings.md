---
title: Configuración de usuario
description: Cómo cambiar tu propia cuenta, contraseña, métodos de inicio de sesión, idioma, tema y preferencias del árbol genealógico en Gramps Web, y obtener un token de API.
---

Puedes acceder a la Configuración de usuario mediante el icono de usuario en la barra superior de la aplicación y, después, **Configuración de usuario**. La página está organizada en secciones contraíbles. Los cambios tienen efecto inmediato, salvo que se indique lo contrario.

:::note
Los cambios en la Configuración de usuario solo afectan a tu propia cuenta. La configuración que afecta a todos los usuarios del árbol se administra en [Configuración de administración](../../administration/settings/).
:::

## Cuenta

Incluye la información de tu perfil, tus credenciales y la seguridad de tu cuenta.

### Información del usuario

Muestra tu **nombre de usuario** y tu **rol de usuario** actual (por ejemplo, Invitado, Miembro, Editor). Son datos de solo lectura.

### Cambiar correo electrónico

Introduce una nueva dirección de correo electrónico y haz clic en **Enviar** para actualizar la dirección asociada a tu cuenta. La dirección de correo electrónico se utiliza para restablecer la contraseña y para las notificaciones (si están configuradas).

### Cambiar contraseña

Introduce tu contraseña actual y una nueva contraseña y, después, haz clic en **Enviar**. Mantienes la sesión iniciada en el dispositivo actual, mientras que tus sesiones en otros dispositivos y navegadores terminan en un plazo de 15 minutos. Si has olvidado tu contraseña actual, utiliza el enlace **¿Has olvidado tu contraseña?** en la página de inicio de sesión.

Esta sección está oculta si el servidor solo permite iniciar sesión mediante un proveedor externo (consulta [autenticación OIDC](../../install_setup/oidc/)).

### Métodos de inicio de sesión vinculados

Si tu servidor ofrece inicio de sesión único (consulta [autenticación OIDC](../../install_setup/oidc/)), puedes vincular una cuenta de un proveedor, como Google o el sistema de inicio de sesión de tu organización, a tu cuenta de Gramps Web. Después podrás iniciar sesión con ese proveedor y acceder a tu cuenta existente, con tu rol y tus ediciones. Esta sección solo aparece cuando el inicio de sesión único está habilitado y el servidor admite la vinculación (Gramps Web API 3.24 y posteriores).

Para vincular una cuenta, haz clic en **Vincular con** y en el nombre del proveedor, inicia sesión en el proveedor y volverás a la configuración. Si no has iniciado sesión recientemente, primero se te pedirá que vuelvas a iniciar sesión.

Una cuenta de proveedor solo se puede vincular a una cuenta de Gramps Web. Si ves «Este inicio de sesión ya está vinculado a otra cuenta», significa que está vinculado en otro lugar, por ejemplo, a una cuenta que se creó cuando iniciaste sesión por primera vez con ese proveedor. Un administrador puede eliminar esa otra cuenta, después de lo cual podrás vincularla a la tuya.

Para desvincular una cuenta, haz clic en **Desvincular**. Si es tu último método de inicio de sesión vinculado, también tendrás que introducir tu contraseña para poder iniciar sesión después. Si tu cuenta se creó mediante el inicio de sesión único y nunca estableciste una contraseña, utiliza **¿Has olvidado tu contraseña?** en la página de inicio de sesión para establecer una primero (esto requiere que el servidor envíe correos electrónicos). Si el servidor solo permite iniciar sesión mediante un proveedor, no se puede desvincular la última cuenta vinculada.

## Apariencia

Controla las preferencias de visualización guardadas en tu dispositivo.

### Idioma

Selecciona el idioma de la interfaz de Gramps Web. La configuración de idioma se almacena en el almacenamiento local del navegador y solo se aplica al dispositivo actual.

### Tema

Elige entre:

- **Sistema** – sigue la preferencia de tema claro/oscuro del sistema operativo (predeterminado)
- **Claro** – utiliza siempre el tema claro
- **Oscuro** – utiliza siempre el tema oscuro

La configuración del tema se almacena en el almacenamiento local del navegador.

### Preferencias del árbol genealógico

#### Vista predeterminada del árbol genealógico

Establece qué tipo de gráfico se abre de forma predeterminada cuando accedes a la página [Árbol genealógico](../tree/). Las opciones son Árbol de antepasados, Árbol de descendientes, Gráfico de reloj de arena, Gráfico de relaciones, Gráfico de abanico y Duraciones de vida.

Esta preferencia se almacena en el almacenamiento local del navegador.

## Herramientas para desarrolladores

### Token de API

Copia el token de tu sesión actual al portapapeles. El token se puede utilizar para autenticarse directamente en la API REST, por ejemplo, en la interfaz de usuario interactiva de Swagger disponible en `/api/swagger-ui` en tu instancia de Gramps Web.

Haz clic en **Abrir Swagger** para abrir la interfaz de usuario de Swagger en una pestaña nueva con tu sesión ya disponible.

:::note
El token de sesión tiene una duración limitada. Cópialo inmediatamente antes de utilizarlo en Swagger, ya que puede caducar.
:::
