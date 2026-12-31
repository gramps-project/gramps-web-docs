---
title: Configuración del usuario
description: Cómo cambiar tu propia cuenta, contraseña, métodos de inicio de sesión, idioma, tema y preferencias del árbol genealógico en Gramps Web, y obtener un token de API.
---

Puedes acceder a la configuración del usuario mediante el icono de usuario en la barra superior de la aplicación y, después, **Configuración del usuario**. La página está organizada en secciones contraíbles. Los cambios tienen efecto inmediato, salvo que se indique lo contrario.

:::note
Los cambios en la configuración del usuario solo afectan a tu propia cuenta. La configuración que afecta a todos los usuarios del árbol se administra en [Configuración de administración](../../administration/settings/).
:::

## Cuenta

Incluye la información de tu perfil, tus credenciales y la seguridad de tu cuenta.

### Información del usuario

Muestra tu **nombre de usuario** y tu **rol de usuario** actual (por ejemplo, Invitado, Miembro, Editor). Estos datos son de solo lectura.

### Cambiar correo electrónico

Introduce una nueva dirección de correo electrónico y haz clic en **Enviar** para actualizar la dirección asociada a tu cuenta. La dirección de correo electrónico se utiliza para restablecer la contraseña y, si está configurado, para las notificaciones.

### Cambiar contraseña

Introduce tu contraseña actual y una nueva contraseña y, después, haz clic en **Enviar**. Mantendrás la sesión iniciada en el dispositivo actual, mientras que tus sesiones en otros dispositivos y navegadores finalizarán en un plazo de 15 minutos. Si has olvidado tu contraseña actual, utiliza el enlace **¿Has olvidado tu contraseña?** de la página de inicio de sesión.

Esta sección está oculta si el servidor solo permite iniciar sesión mediante un proveedor externo (consulta [Autenticación OIDC](../../install_setup/oidc/)).

### Métodos de inicio de sesión vinculados

Si tu servidor ofrece inicio de sesión único (consulta [Autenticación OIDC](../../install_setup/oidc/)), puedes vincular una cuenta de un proveedor, como Google o el inicio de sesión de tu organización, a tu cuenta de Gramps Web. Después podrás iniciar sesión con ese proveedor y acceder a tu cuenta existente, con tu rol y tus modificaciones. Esta sección solo aparece cuando el inicio de sesión único está habilitado y el servidor admite la vinculación (Gramps Web API 3.24 y posteriores).

Para vincular una cuenta, haz clic en **Vincular con** y en el nombre del proveedor, inicia sesión en el proveedor y volverás a tu configuración. Si no has iniciado sesión recientemente, primero se te pedirá que vuelvas a iniciar sesión.

Una cuenta de proveedor solo puede vincularse a una cuenta de Gramps Web. Si ves «Este inicio de sesión ya está vinculado a otra cuenta», significa que está vinculado en otro lugar, por ejemplo, a una cuenta que se creó cuando iniciaste sesión por primera vez con ese proveedor. Un administrador puede eliminar esa otra cuenta, después de lo cual podrás vincularla a la tuya.

Para desvincular una cuenta, haz clic en **Desvincular**. Si es tu último método de inicio de sesión vinculado, también tendrás que introducir tu contraseña para poder seguir iniciando sesión después. Si tu cuenta se creó mediante el inicio de sesión único y nunca estableciste una contraseña, utiliza **¿Has olvidado tu contraseña?** en la página de inicio de sesión para establecer una primero (el servidor debe poder enviar correos electrónicos). Si el servidor solo permite iniciar sesión mediante un proveedor, la última cuenta vinculada no se puede desvincular.

### Tokens de acceso

Muestra los tokens que proporcionan a otras aplicaciones un acceso limitado a tu cuenta, por ejemplo, el [complemento Gramps Web Sync](../../administration/sync/) en cada uno de tus ordenadores. Si pierdes un dispositivo o ya no utilizas una aplicación, haz clic en **Revocar** para finalizar su acceso.

## Apariencia

Controla las preferencias de visualización guardadas en tu dispositivo.

### Idioma

Selecciona el idioma de la interfaz de Gramps Web. La configuración de idioma se almacena en el almacenamiento local del navegador y solo se aplica al dispositivo actual.

### Formato de fecha

Elige cómo se muestran las fechas (Gramps Web API 3.27 y posteriores). Los formatos disponibles dependen del idioma, por lo que cambiar el idioma restablece el formato al valor predeterminado, `YYYY-MM-DD`. Algunas fechas, como las de las direcciones, siempre se muestran en el formato predeterminado.

Al igual que el idioma, el formato de fecha solo se aplica al dispositivo actual.

### Tema

Elige entre:

- **Sistema** – sigue la preferencia de tema claro/oscuro del sistema operativo (predeterminado)
- **Claro** – utiliza siempre el tema claro
- **Oscuro** – utiliza siempre el tema oscuro

La configuración del tema se almacena en el almacenamiento local del navegador.

### Preferencias del árbol genealógico

#### Vista predeterminada del árbol genealógico

Establece el tipo de gráfico que se abre de forma predeterminada cuando navegas a la página [Árbol genealógico](../tree/). Las opciones son Árbol de antepasados, Árbol de descendientes, Gráfico de reloj de arena, Gráfico de relaciones, Gráfico de abanico y Duraciones de vida.

Esta preferencia se almacena en el almacenamiento local del navegador.

## Complementos

Si el propietario de tu árbol ha instalado [complementos](../../administration/plugins/), aparecen en **Configuración > Complementos**. Un complemento solo se ejecuta para ti cuando activas **Cargar**, por separado en cada navegador. Después podrá ver y cambiar todo aquello que tú puedas.

## Herramientas para desarrolladores

### Token de API

Copia el token de tu sesión actual al portapapeles. El token se puede utilizar para autenticarse directamente con la API REST, por ejemplo, en la interfaz de usuario interactiva de Swagger disponible en `/api/swagger-ui` en tu instancia de Gramps Web.

Haz clic en **Abrir Swagger** para abrir la interfaz de usuario de Swagger en una pestaña nueva con tu sesión ya disponible.

:::note
El token de sesión es de corta duración. Cópialo inmediatamente antes de utilizarlo en Swagger, ya que puede caducar.
:::
