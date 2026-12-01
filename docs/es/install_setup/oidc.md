---
title: Autenticación OIDC
description: Cómo permitir que los usuarios inicien sesión en Gramps Web con proveedores de OpenID Connect como Google, Microsoft, Keycloak, Authentik o Authelia, incluido el mapeo de roles.
---

Gramps Web admite la autenticación OpenID Connect (OIDC), lo que permite a los usuarios iniciar sesión mediante proveedores de identidad externos. Esto incluye los proveedores integrados Google y Microsoft, así como proveedores OIDC personalizados como Keycloak, Authentik y Authelia.

:::caution[GitHub ya no es compatible como proveedor OIDC]
Si tienes configurados `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` de una versión anterior, elimínalos; ahora se ignoran y los usuarios que iniciaron sesión anteriormente mediante GitHub ya no pueden hacerlo de esa forma. GitHub es un proveedor OAuth 2.0, no un proveedor OpenID Connect, y nunca devolvió la declaración que Gramps Web necesita para la identidad, por lo que nunca fue completamente fiable.
:::

## Descripción general

La autenticación OIDC te permite:

- Usar proveedores de identidad externos para autenticar a los usuarios
- Admitir varios proveedores de autenticación simultáneamente
- Mapear grupos/roles OIDC a roles de usuario de Gramps Web
- Implementar el inicio y cierre de sesión únicos (SSO)
- Desactivar opcionalmente la autenticación local mediante nombre de usuario y contraseña

## Configuración

Para activar la autenticación OIDC, debes configurar los ajustes correspondientes en el archivo de configuración de Gramps Web o mediante variables de entorno. Consulta la página [Configuración del servidor](../configuration/#settings-for-oidc-authentication) para ver la lista completa de ajustes OIDC disponibles.

:::note
Al usar variables de entorno, recuerda anteponer `GRAMPSWEB_` a cada nombre de ajuste (por ejemplo, `GRAMPSWEB_OIDC_ENABLED`). Consulta [Archivo de configuración frente a variables de entorno](../configuration/#configuration-file-vs-environment-variables) para obtener más información.
:::

### Proveedores integrados

Gramps Web incluye compatibilidad integrada con proveedores de identidad populares. Para usarlos, solo tienes que proporcionar el ID y el secreto del cliente:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` y `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` y `OIDC_MICROSOFT_CLIENT_SECRET`

Puedes configurar varios proveedores simultáneamente. El sistema detectará automáticamente qué proveedores están disponibles según los valores de configuración.

:::tip[Microsoft: implementaciones de un solo inquilino]
El proveedor integrado de Microsoft usa el endpoint multiinquilino `/common` y acepta por diseño inicios de sesión desde cualquier cuenta de Microsoft. Si solo quieres permitir usuarios de tu propio inquilino, usa el [proveedor OIDC personalizado](#custom-oidc-providers) con la URL del emisor específica de tu inquilino; de este modo se mantiene activa la validación del emisor y se restringen los inicios de sesión a ese inquilino.
:::

### Proveedores OIDC personalizados

Para proveedores OIDC personalizados (como Keycloak, Authentik, Authelia o un inquilino de Microsoft Entra de un solo inquilino), usa estos ajustes:

Clave | Descripción
----|-------------
`OIDC_ENABLED` | Booleano que indica si se activa la autenticación OIDC. Establécelo en `True`.
`OIDC_ISSUER` | URL del emisor de tu proveedor. La detección se obtiene de `<issuer>/.well-known/openid-configuration`.
`OIDC_CLIENT_ID` | ID del cliente de tu proveedor OIDC
`OIDC_CLIENT_SECRET` | Secreto del cliente de tu proveedor OIDC
`OIDC_NAME` | Nombre personalizado para mostrar (opcional; el valor predeterminado es "OIDC")
`OIDC_SCOPES` | Ámbitos OAuth (opcional; el valor predeterminado es "openid email profile")
`OIDC_USERNAME_CLAIM` | Declaración usada para generar el nombre de usuario (opcional; el valor predeterminado es "preferred_username")
`OIDC_PKCE` | Indica si se debe usar PKCE; consulta [PKCE](#pkce) (opcional; se activa automáticamente si el proveedor lo admite)

### PKCE

Desde Gramps Web API 3.23, Gramps Web admite [PKCE](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, método `S256`) para el flujo de código de autorización. Algunos proveedores de identidad, como Pocket ID, pueden configurarse para *requerir* PKCE para un cliente y rechazar los inicios de sesión que no lo usen. Las versiones anteriores de Gramps Web API nunca usan PKCE, por lo que los inicios de sesión con un cliente de este tipo fallan.

El uso de PKCE se decide durante el inicio de sesión de la siguiente manera:

- Si `OIDC_PKCE` está establecido en `True`, se usa PKCE.
- Si `OIDC_PKCE` está establecido en `False`, no se usa PKCE, aunque el proveedor lo admita.
- Si `OIDC_PKCE` no está establecido, o está establecido pero vacío, se usa PKCE si el documento de detección del proveedor (`/.well-known/openid-configuration`) incluye `S256` en `code_challenge_methods_supported`, y no se usa en caso contrario.

En la mayoría de las configuraciones no necesitas establecer nada. Establece `OIDC_PKCE` en `True` si tu proveedor requiere PKCE pero no anuncia `S256` en su documento de detección, y en `False` si tu proveedor anuncia `S256` pero lo gestiona incorrectamente. Como variables de entorno, los booleanos deben escribirse en minúsculas (`GRAMPSWEB_OIDC_PKCE=true`); consulta [Configuración](../configuration/).

Para los proveedores integrados, las opciones correspondientes son `OIDC_GOOGLE_PKCE` y `OIDC_MICROSOFT_PKCE`.

El verificador de código PKCE se conserva en la sesión del usuario entre la redirección al proveedor y la devolución de llamada, por lo que no es necesario cambiar las URI de redirección.

### Configuraciones con varios árboles

En un servidor con varios árboles, un usuario que inicia sesión con una identidad ya vinculada a una cuenta de Gramps Web inicia sesión en el árbol de esa cuenta, por lo que la página de inicio de sesión normal funciona para él.

Para crear una cuenta *nueva* con una identidad OIDC, Gramps Web necesita saber a qué árbol debe pertenecer. Por tanto, los usuarios nuevos deben comenzar desde el enlace de registro del árbol (`/register/<tree_id>`, consulta [Enlace de registro](../../administration/users/#registration-link-multi-tree-setup-only)) o desde la página de inicio de sesión del árbol (`/login/<tree_id>`). Ambas opciones ofrecen los proveedores configurados. El inicio de sesión con una identidad desconocida desde la página de inicio normal se rechaza con un mensaje que apunta al enlace de registro. Esto requiere Gramps Web API 3.25.3 y Gramps Web 26.11.2 o posterior.

Internamente, el inicio de sesión comienza con:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

donde `tree` es opcional, salvo cuando se crea una cuenta nueva. Pasar el ID de un árbol que no existe hace que el inicio de sesión falle. En un servidor con un solo árbol, `tree` es opcional, pero, si se proporciona, debe coincidir con el `TREE` configurado.

Una identidad OIDC se vincula exactamente a una cuenta de Gramps Web, que a su vez pertenece exactamente a un árbol; iniciar sesión frente a un árbol diferente provoca un error en lugar de mover la cuenta. No existe ninguna forma de vincular una única identidad del proveedor a cuentas de varios árboles; los usuarios que necesiten acceder a varios árboles deben tener identidades independientes en el proveedor (por ejemplo, nombres de usuario o cuentas distintas).

:::caution
No se puede crear mediante OIDC una cuenta de administrador del sitio sin un árbol asociado (consulta [crear una cuenta de administrador](../../administration/owner/)), ya que una cuenta creada mediante un inicio de sesión OIDC siempre pertenece a un árbol. Crea este tipo de cuentas con un nombre de usuario y una contraseña locales.
:::

### Aplicaciones nativas

Las aplicaciones nativas, como las aplicaciones móviles para Gramps Web, pueden permitir que el usuario inicie sesión en el navegador del sistema y reciba el resultado en un enlace `https` de la aplicación. Desde Gramps Web API 3.26, esto funciona si el enlace aparece en `OIDC_ALLOWED_REDIRECT_URIS`, por ejemplo:

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

La documentación de la aplicación te indica qué enlace debes añadir. Las URI de redirección registradas en el proveedor de identidad permanecen sin cambios.

## URI de redirección necesarias

Al configurar tu proveedor OIDC, debes registrar la siguiente URI de redirección:

**Para proveedores OIDC compatibles con comodines (por ejemplo, Authentik):**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Donde `*` es un comodín de expresión regular. Según el intérprete de expresiones regulares del proveedor, también podría ser `.*` o algo similar. Asegúrate de activar las expresiones regulares si tu proveedor las requiere (por ejemplo, Authentik).

**Para proveedores OIDC que no admiten comodines (por ejemplo, Authelia):**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

El árbol nunca forma parte de la URI de redirección, ni siquiera en servidores con varios árboles; se transporta por separado en la sesión, ya que los proveedores requieren que la URI de redirección coincida exactamente con la registrada.

## Mapeo de roles

Gramps Web puede mapear automáticamente los grupos o roles OIDC de tu proveedor de identidad a los roles de usuario de Gramps Web. Esto te permite gestionar los permisos de los usuarios de forma centralizada en tu proveedor de identidad. El mapeo de roles funciona de la misma manera para todos los proveedores, tanto integrados como personalizados.

### Configuración

Usa estos ajustes para configurar el mapeo de roles:

Clave | Descripción
----|-------------
`OIDC_ROLE_CLAIM` | Nombre de la declaración del token OIDC que contiene los grupos/roles del usuario. El valor predeterminado es "groups". Se admiten rutas con puntos, por ejemplo, `realm_access.roles`.
`OIDC_GROUP_ADMIN` | Nombre del grupo/rol de tu proveedor OIDC que se asigna al rol "Admin" de Gramps
`OIDC_GROUP_OWNER` | Nombre del grupo/rol de tu proveedor OIDC que se asigna al rol "Owner" de Gramps
`OIDC_GROUP_EDITOR` | Nombre del grupo/rol de tu proveedor OIDC que se asigna al rol "Editor" de Gramps
`OIDC_GROUP_CONTRIBUTOR` | Nombre del grupo/rol de tu proveedor OIDC que se asigna al rol "Contributor" de Gramps
`OIDC_GROUP_MEMBER` | Nombre del grupo/rol de tu proveedor OIDC que se asigna al rol "Member" de Gramps
`OIDC_GROUP_GUEST` | Nombre del grupo/rol de tu proveedor OIDC que se asigna al rol "Guest" de Gramps

### Comportamiento del mapeo de roles

Si no se configura ningún ajuste `OIDC_GROUP_*`, el mapeo de roles está desactivado y los roles se gestionan manualmente en Gramps Web; las cuentas OIDC nuevas se crean desactivadas y deben ser aprobadas por un propietario o administrador existente (consulta [Primer inicio de sesión e inicialización](#first-login-and-bootstrapping) más abajo).

Una vez configurado el mapeo de roles, en cada inicio de sesión:

- Si la declaración de rol está presente y el usuario pertenece a un grupo mapeado, se le asigna el rol correspondiente.
- Si la declaración de rol está presente, pero el usuario no pertenece a ningún grupo mapeado, su rol se establece como desactivado. Este es un comportamiento predeterminado de cierre seguro, no un error: Gramps Web no puede inferir un rol para un grupo que no reconoce.
- Si la declaración de rol está completamente ausente del token, el rol existente no cambia; una cuenta nueva sigue teniendo el estado desactivado de forma predeterminada.

:::caution[Google no envía una declaración de grupos]
Los tokens de Google nunca incluyen una declaración `groups`, por lo que, con el mapeo de roles activado, los inicios de sesión de Google se comportan como el caso de "declaración ausente" descrito arriba: los usuarios existentes conservan su rol, pero los usuarios nuevos de Google se crean desactivados y necesitan aprobación manual. Tenlo en cuenta antes de activar el mapeo de roles solo para otro proveedor: esto no desactiva por sí mismo a los usuarios de Google existentes.
:::

Microsoft Entra devuelve los roles de aplicación y las pertenencias a grupos únicamente en el token de ID, no desde el endpoint de información del usuario. Gramps Web combina las declaraciones del token de ID con la respuesta de información del usuario para que `OIDC_ROLE_CLAIM` funcione igual que con otros proveedores; cuando ambos contienen una declaración, prevalece el valor de la información del usuario.

## Primer inicio de sesión e inicialización

Las cuentas nuevas creadas mediante OIDC comienzan desactivadas, salvo que el mapeo de roles les asigne un rol (consulta lo anterior). En una instancia completamente nueva nadie puede aprobar una cuenta desactivada y, si `OIDC_DISABLE_LOCAL_AUTH` también está activado, tampoco existe un inicio de sesión mediante contraseña al que recurrir.

:::caution[Configura un grupo de propietario/administrador antes del primer inicio de sesión]
Antes de que alguien inicie sesión mediante OIDC por primera vez, establece `OIDC_GROUP_OWNER` (o `OIDC_GROUP_ADMIN`) y asegúrate de que el primer usuario pertenezca a ese grupo en el proveedor. De lo contrario, la instancia no podrá inicializarse mediante OIDC.
:::

## Cuentas y nombres de usuario

Las cuentas creadas mediante OIDC reciben un nombre de usuario generado, asignado una sola vez al crear la cuenta y que nunca cambia en inicios de sesión posteriores:

- Proveedores integrados: `<provider>_<claim value>`, por ejemplo, `microsoft_alice@contoso.com`
- Proveedor personalizado: el valor de la declaración sin modificaciones, por ejemplo, `alice`

Si hay una colisión, se añade un sufijo numérico. Después no es posible cambiar el nombre de usuario de una cuenta creada mediante OIDC; en cambio, el nombre completo y la dirección de correo electrónico se actualizan en cada inicio de sesión.

Un inicio de sesión OIDC nunca se vincula automáticamente a una cuenta local existente que casualmente comparta su dirección de correo electrónico; esto es deliberado, ya que vincular cuentas por correo electrónico puede permitir la apropiación de cuentas. Un usuario que ya tenga una cuenta local obtiene una segunda cuenta independiente la primera vez que inicia sesión mediante OIDC, salvo que primero vincule el proveedor a su cuenta.

Desde Gramps Web API 3.24, los usuarios pueden vincular identidades OIDC a su cuenta existente, así como enumerarlas y desvincularlas, desde [Ajustes de usuario > Métodos de inicio de sesión vinculados](../../user-guide/settings/#linked-sign-in-methods). La vinculación requiere un inicio de sesión reciente y se confirma con el propio token del usuario, por lo que también funciona cuando el frontend está en un origen distinto al de la API. Una identidad solo puede pertenecer a una cuenta; para vincular una que ya tiene su propia cuenta, un administrador debe eliminar primero esa cuenta (sus ediciones se conservan, pero el historial de revisiones deja de mostrar su nombre). La última identidad vinculada solo puede desvincularse con la contraseña actual de la cuenta, y no puede desvincularse en absoluto si `OIDC_DISABLE_LOCAL_AUTH` está establecido.

Las direcciones de correo electrónico del proveedor solo se almacenan si el proveedor las marca como verificadas (o si omite completamente la declaración `email_verified`); de lo contrario, el inicio de sesión continúa sin almacenar una dirección de correo electrónico. Como las direcciones de correo electrónico no tienen que ser únicas (desde Gramps Web API 3.22), una dirección se almacena incluso si otra cuenta ya la utiliza.

## Cierre de sesión OIDC

Gramps Web admite el cierre de sesión único (SSO) para proveedores OIDC. `GET /api/oidc/logout/` busca el `end_session_endpoint` del proveedor y lo devuelve como `logout_url` en la respuesta; es el frontend de Gramps Web el que navega hasta allí con el navegador para finalizar realmente la sesión en el proveedor de identidad. `logout_url` es `null` cuando el proveedor no tiene `end_session_endpoint`.

:::caution[Los tokens no se revocan al cerrar sesión]
Cerrar sesión solo finaliza la sesión del navegador; actualmente no existe ninguna forma de revocar un token de Gramps Web que ya se haya emitido. Los tokens siguen siendo válidos hasta que caducan (`JWT_ACCESS_TOKEN_EXPIRES`, 15 minutos de forma predeterminada para los tokens de acceso), independientemente de que el usuario haya cerrado sesión posteriormente en Gramps Web o en el proveedor de identidad.
:::

## Solución de problemas

Comienza en el punto donde se detiene el inicio de sesión y sigue la rama correspondiente. Gramps Web registra el motivo de una devolución de llamada fallida (busca `OIDC callback error for provider` en el registro del servidor), que normalmente es más específico que el mensaje mostrado en el navegador.

**1. ¿Falta el botón de inicio de sesión?**

- Comprueba `<BASE_URL>/api/oidc/config/`. Si `enabled` es `false` o `providers` está vacío, OIDC no está configurado: `OIDC_ENABLED` debe ser `True` y un proveedor personalizado necesita tanto `OIDC_ISSUER` como `OIDC_CLIENT_ID`.
- Un proveedor integrado (Google, Microsoft) solo se registra si están establecidos tanto su ID de cliente como su secreto de cliente.
- Busca en el registro del servidor, durante el inicio, `Could not load discovery document`. Esto significa que el servidor no pudo acceder a `<issuer>/.well-known/openid-configuration` (o `OIDC_OPENID_CONFIG_URL`). Lo vuelve a intentar durante el primer uso, pero el contenedor de Gramps Web debe poder resolver y acceder por sí mismo a la URL del emisor, no solo tu navegador.

**2. ¿El navegador muestra un error justo después de enviarte al proveedor?**

El error lo muestra el proveedor de identidad antes de que inicies sesión.

- *"redirect URI mismatch"* (o similar): la URI de redirección registrada en el proveedor debe coincidir exactamente, incluido el esquema, host, puerto e ID del proveedor. Consulta [URI de redirección necesarias](#required-redirect-uris). Ten en cuenta que se construye a partir de `BASE_URL`, por lo que un `BASE_URL` incorrecto produce una URI de redirección incorrecta.
- *Un error de PKCE* (por ejemplo, `invalid_request`, "code challenge required" o la ausencia de un parámetro `code_challenge`): el proveedor requiere PKCE, pero Gramps Web no lo envió. Ve a [la rama PKCE](#pkce-branch) más abajo.

**3. ¿El proveedor acepta el inicio de sesión, pero Gramps Web muestra después un error?**

- *`mismatching_state`, o el error menciona la sesión o el estado*: el navegador no devolvió la cookie de sesión que Gramps Web estableció al iniciar el inicio de sesión. Esta cookie también contiene el verificador de código PKCE. Asegúrate de que la dirección del navegador coincida con `BASE_URL` (mismo esquema y host), de que un proxy inverso reenvíe las cookies y el host original, y de que el inicio y la finalización del proceso se realicen en la misma pestaña o ventana del navegador.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: comprueba el registro del servidor para conocer el motivo subyacente. Las causas habituales son un secreto de cliente incorrecto, una URL del emisor que no coincide con la declaración `iss` de los tokens y que el proveedor devuelva un error a la devolución de llamada (por ejemplo, PKCE; consulta más abajo).
- *Demasiados intentos*: los endpoints de inicio de sesión y devolución de llamada tienen un límite de frecuencia (5 solicitudes por minuto). Espera un minuto y vuelve a intentarlo.

**4. ¿El inicio de sesión tiene éxito, pero ves "Account Under Review" o no puedes hacer nada?**

Las cuentas nuevas se crean desactivadas, salvo que el mapeo de roles les asigne un rol. Consulta [Primer inicio de sesión e inicialización](#first-login-and-bootstrapping) y [Comportamiento del mapeo de roles](#role-mapping-behavior). Un administrador también puede activar la cuenta desde Ajustes > Administración > Gestionar usuarios.

### Rama PKCE

Gramps Web decide si usa PKCE cuando comienza un inicio de sesión (consulta [PKCE](#pkce)). Para averiguar qué ocurrió en tu configuración, responde a estas preguntas en orden:

1. **¿Está establecido `OIDC_PKCE`?** (Para proveedores integrados, `OIDC_GOOGLE_PKCE` o `OIDC_MICROSOFT_PKCE`.)
    - `True`: se usa PKCE. Pasa a la pregunta 3.
    - `False`: PKCE está desactivado deliberadamente y se ignora el documento de detección del proveedor. Si tu proveedor requiere PKCE, elimina el ajuste o establécelo en `True`.
    - No está establecido o está vacío: continúa con la pregunta 2.
2. **¿El documento de detección incluye `S256`?** Abre `<issuer>/.well-known/openid-configuration` y busca `S256` en `code_challenge_methods_supported`.
    - Sí: PKCE se usa automáticamente. Continúa con la pregunta 3.
    - No, o falta el campo: PKCE **no** se usa. Establece `OIDC_PKCE` en `True` si tu proveedor lo requiere. Comprueba también el registro del servidor en busca de `Could not check the provider for PKCE support`, lo que significa que no se pudo obtener el documento de detección y, por tanto, PKCE se dejó desactivado.
3. **¿Se envió realmente PKCE?** Inicia un inicio de sesión y observa la dirección de la página de inicio de sesión del proveedor (o la primera redirección en la pestaña de red del navegador). Debe contener `code_challenge=` y `code_challenge_method=S256`.
    - Presente, pero el inicio de sesión sigue fallando en la devolución de llamada: el proveedor rechazó el verificador de código. Es posible que la cookie de sesión se haya perdido entre la redirección y la devolución de llamada (consulta la rama 3 anterior), o que el proveedor no admita `S256`; en ese caso, establece `OIDC_PKCE` en `False` si el proveedor no requiere PKCE.
    - Ausente: los ajustes anteriores no se aplicaron. Comprueba que la variable de entorno tenga el prefijo correcto y un valor en minúsculas (por ejemplo, `GRAMPSWEB_OIDC_PKCE=true` en Docker; `True` no se interpreta como un booleano), reinicia el servidor y vuelve a consultar la configuración.

:::note
Con PKCE activado como *opcional* en el proveedor, o sin activarlo, los inicios de sesión funcionan tanto si Gramps Web envía un desafío como si no. Solo los proveedores (o clientes) configurados para *requerir* PKCE hacen que este ajuste sea importante.
:::

## Configuraciones de ejemplo

### Proveedor OIDC personalizado (Keycloak)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom OIDC Configuration
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Family SSO"
OIDC_SCOPES="openid email profile"
OIDC_AUTO_REDIRECT=True  # Optional: automatically redirect to SSO login
OIDC_DISABLE_LOCAL_AUTH=True  # Optional: disable username/password login

# Optional: Role mapping from OIDC groups to Gramps roles
OIDC_ROLE_CLAIM="groups"  # or "roles" depending on your provider
OIDC_GROUP_ADMIN="gramps-admins"
OIDC_GROUP_EDITOR="gramps-editors"
OIDC_GROUP_MEMBER="gramps-members"

EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Use implicit SSL for port 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # your SMTP password
DEFAULT_FROM_EMAIL="gramps@example.com"
```

### Proveedor integrado (Google)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Varios proveedores

Puedes activar varios proveedores OIDC simultáneamente:

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom provider
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Company SSO"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Microsoft OAuth
OIDC_MICROSOFT_CLIENT_ID="your-microsoft-client-id"
OIDC_MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"
```

### Pocket ID

Crea un cliente OIDC en Pocket ID con la URI de redirección `<BASE_URL>/api/oidc/callback/custom` (consulta [URI de redirección necesarias](#required-redirect-uris)). Si activas "Require PKCE" para el cliente, no necesitas ninguna configuración adicional de Gramps Web, ya que Pocket ID anuncia la compatibilidad con PKCE en su documento de detección. Después, configura:

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Hay una guía de configuración de OIDC para Gramps Web elaborada por la comunidad disponible en el [sitio web oficial de documentación de Authelia](https://www.authelia.com/integration/openid-connect/clients/gramps/).

### Keycloak

La mayor parte de la configuración de Keycloak puede dejarse con sus valores predeterminados (*Client → Create client → Client authentication ON*). Hay algunas excepciones:

1. **Ámbito OpenID**: el ámbito `openid` no se incluye de forma predeterminada en todas las versiones de Keycloak. Para evitar problemas, añádelo manualmente: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Roles**: los roles se pueden asignar en el nivel del cliente o globalmente por reino.

    * Si usas roles de cliente, establece la opción de configuración `OIDC_ROLE_CLAIM` en: `resource_access.[gramps-client-name].roles`
    * Para que los roles sean visibles para Gramps, ve a *Client Scopes* (la sección de nivel superior, no la que está dentro del cliente específico) y, a continuación: *Roles → Mappers → client roles → Add to userinfo → ON.*
