---
title: Guía del usuario
description: 'Cómo usar Gramps Web: navegar por la interfaz, la página de inicio e instalar Gramps Web como aplicación.'
---

Esta sección documenta las funciones disponibles para los usuarios de Gramps Web.

:::note[¿No ves todas las funciones?]
Gramps Web utiliza un sistema de permisos basado en roles. Algunas funciones – como editar datos, gestionar etiquetas o ver registros privados – solo están disponibles para usuarios con permisos suficientes. Puedes consultar tu rol actual en [Ajustes de usuario](settings/). Si necesitas más acceso, ponte en contacto con el propietario de tu árbol o con el administrador. Consulta [Sistema de usuarios](../install_setup/users/) para ver una descripción de todos los roles.
:::

## Navegar por la interfaz

### Navegación principal

La barra lateral (o el menú de hamburguesa en dispositivos móviles) es la forma principal de desplazarte entre las secciones:

- **Inicio** – el panel (consulta más abajo)
- **Blog** – historias de genealogía familiar escritas como entradas de blog
- **Árbol genealógico** – diagramas de árbol interactivos
- **Línea de tiempo** – vista cronológica de los acontecimientos del árbol (requiere una versión suficientemente reciente de la API de Gramps Web)
- **Mapa** – vista geográfica de los lugares del árbol
- **ADN** – herramientas de análisis de coincidencias de ADN
- **Listas** – explora todos los objetos de cada tipo: Personas, Familias, Acontecimientos, Lugares, Fuentes, Citas, Repositorios, Notas
- **Multimedia** – explora todos los archivos multimedia (fotos, documentos, etc.)
- **Asistente** – asistente de chat con IA (si el administrador lo ha habilitado)
- **Historial** – objetos modificados recientemente
- **Marcadores** – tus marcadores guardados
- **Tareas** – tareas de investigación
- **Informes** – genera informes
- **Exportar** – exporta el árbol genealógico
- **Revisiones** – historial completo de transacciones (visible para miembros y roles superiores)

:::note
Las etiquetas ya no se gestionan desde la barra lateral; la gestión de etiquetas se ha trasladado a [Ajustes de administración](../administration/settings/#tags) (solo para propietarios/administradores). Consulta [Etiquetas](tags/) para saber cómo se utilizan.
:::

### Barra superior de la aplicación

La barra situada en la parte superior de cada página contiene:

- **Añadir** (icono de signo más, visible para colaboradores y roles superiores) – abre un menú para crear un objeto nuevo: Persona, Familia, Acontecimiento, Lugar, Fuente, Cita, Repositorio, Nota, Objeto multimedia o Tarea
- **Buscar** (lupa) – abre la página de búsqueda
- **Campana** – abre las [notificaciones](notifications/), incluidos los cambios realizados por otros usuarios y las tareas en segundo plano finalizadas
- **Icono de usuario** – abre el menú de ajustes: Ajustes de usuario, Administración (solo propietarios), Gestionar usuarios (solo propietarios), Información del sistema

## La página de inicio (panel)

El panel se muestra cuando inicias sesión por primera vez. Tiene dos columnas:

**Columna izquierda:**

- **Tarjeta de la persona de inicio** – muestra el nombre, la foto (si está disponible) y los datos principales de la persona de inicio que hayas elegido, con un enlace a su perfil completo y navegación rápida al árbol genealógico. Haz clic en el botón **Establecer persona de inicio** de la tarjeta para buscar y seleccionar a otra persona.
- **Aniversarios** – próximos cumpleaños y aniversarios del árbol, según la fecha de hoy.
- **Modificados recientemente** – una lista breve de los objetos modificados más recientemente, útil para hacer un seguimiento de las ediciones colaborativas.

**Columna derecha:**

- **Entradas de blog recientes** – las últimas entradas del [blog](blog/), si existe alguna.
- **Estadísticas** – un resumen del número de objetos del árbol (cantidad de personas, familias, acontecimientos, etc.).

Mientras el árbol siga vacío, el panel oculta los paneles que no tendrían nada que mostrar y, en su lugar, muestra una tarjeta de **Primeros pasos** para los usuarios con permisos de edición: primero ofrece crear una persona o importar un archivo de árbol genealógico y, una vez que existen personas, conectarlas creando una familia. La tarjeta desaparece en cuanto el árbol contiene una familia.

Si el administrador del árbol ha configurado una **nota de la página de inicio** y/o una **imagen de la página de inicio**, estas se muestran de forma destacada encima de las columnas principales. La imagen aparece junto al texto de la nota cuando ambas están configuradas. Consulta [Ajustes de administración](../administration/customization/) para saber cómo configurarlas.

:::tip
Si el árbol está vacío y tienes permisos de edición, el panel muestra una indicación de «Primeros pasos» con botones para añadir tu primera persona o importar un archivo de árbol genealógico.
:::

## Instalar Gramps Web como aplicación

Gramps Web es una aplicación web progresiva (PWA), lo que significa que tu navegador puede instalarla junto con tus otras aplicaciones en lugar de mantenerla en una pestaña del navegador. De este modo, obtiene su propio icono y se abre en su propia ventana, sin la barra de direcciones ni las barras de herramientas del navegador.

La forma de instalarla depende de tu navegador:

- **Android (Chrome)** – abre el menú y elige «Instalar aplicación» o «Añadir a la pantalla de inicio».
- **iOS/iPadOS (Safari)** – toca el botón de compartir y elige «Añadir a la pantalla de inicio».
- **Ordenador (Chrome, Edge)** – haz clic en el icono de instalación situado en el extremo derecho de la barra de direcciones o utiliza la opción «Instalar» del menú del navegador.
- **Ordenador (Firefox, Safari)** – la instalación no es compatible; utiliza una pestaña o ventana normal del navegador.

El funcionamiento de Gramps Web no cambia y los datos no se almacenan de forma diferente: es la misma aplicación, solo que presentada como una aplicación independiente.

:::note
Gramps Web sigue necesitando conectarse a tu servidor para mostrar tus datos, por lo que una aplicación instalada no te permite explorar tu árbol genealógico sin conexión.
:::
