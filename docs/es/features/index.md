---
title: Funcionalidades
description: 'Descripción general de las funcionalidades de Gramps Web: gráficos interactivos del árbol familiar, mapas, cronología, asistente de IA, herramientas de ADN, colaboración, informes y exportación de datos.'
---

Gramps Web es una aplicación web para la genealogía colaborativa. Está basada en [Gramps](https://gramps-project.org/), el programa de genealogía de código abierto, y funciona con los mismos datos. Puedes ejecutarla en tu propio servidor o usar un proveedor de alojamiento.

<a class="gw-button gw-button--primary" href="#demo">Prueba la demostración</a> <a class="gw-button" href="../install_setup/setup/">Comenzar</a>

## Explora tu árbol familiar
<img src="/features/screenshots/fan.png" alt="Gráfico de abanico que muestra siete generaciones de antepasados" width="400" class="align-right" />

### Gráficos interactivos del árbol familiar

Navega por tu árbol familiar como un árbol de antepasados, un árbol de descendientes, un gráfico de reloj de arena, un gráfico de relaciones, un gráfico de abanico o un gráfico de períodos de vida sobre un eje temporal común, con gráficos interactivos de alta calidad y un número configurable de generaciones.

Pasa el cursor sobre cualquier persona para ver una tarjeta de vista previa con sus datos principales y salta directamente del gráfico a la página de detalles completa.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Cronología de eventos familiares entre las décadas de 1940 y 1970" width="400" class="align-left" />

### Cronología

Consulta todos los eventos de tu árbol familiar distribuidos en una cronología horizontal con zoom. Desplázate y amplía la vista a través de los siglos, y después filtra hasta una sola persona —o hasta todos sus antepasados o descendientes— o hasta todo lo que ocurrió en un lugar determinado.

Consulta la [Cronología](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Mapa de Londres con un lugar seleccionado, mostrando su foto y eventos" width="400" class="align-right" />

### Mapa interactivo

Muestra todos los lugares de tu árbol en un mapa interactivo y con búsqueda. Busca nuevos lugares directamente en OpenStreetMap al crear un lugar, representa geográficamente a las personas de tu base de datos, sigue la vida de una persona conectando sus eventos con líneas en el mapa o consulta dónde se concentran los eventos de tu familia en un mapa de calor.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="Londres en la capa de OpenHistoricalMap, con el control deslizante temporal configurado en 1707" width="400" class="align-left" />

### Mapas históricos

Convierte un mapa histórico almacenado como objeto multimedia en Gramps en una superposición de mapa personalizada.

También puedes cambiar a los mapas vectoriales históricos del proyecto [OpenHistoricalMap](https://www.openhistoricalmap.org/). Usa el control deslizante temporal para recorrer la evolución de los lugares de tu historia familiar y mostrar los lugares donde vivieron tus antepasados o donde ocurrieron eventos.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Resultados de búsqueda de "Albert" entre personas, eventos y archivos multimedia" width="400" class="align-right" />

### Encuentra cualquier cosa

El motor de búsqueda de texto completo abarca todos los tipos de objetos de Gramps, incluido el contenido de las notas de texto, y admite comodines y operadores lógicos.

Para realizar consultas precisas, las vistas de listas de objetos ofrecen un modo de filtrado avanzado basado en el [Lenguaje de Consultas de Objetos de Gramps](../user-guide/goql/), además de filtros rápidos por texto, etiqueta y privacidad.

Desde la página de cualquier persona, la [Búsqueda externa](../user-guide/external-search/) abre una búsqueda rellenada previamente en FamilySearch, Ancestry, CompGen y otros sitios; además, puedes añadir los tuyos propios.

<div style="clear:both;"></div>

## Construye e investiga
<img src="/features/screenshots/tree-edit.png" alt="Árbol de antepasados en modo de edición con el diálogo para añadir un familiar" width="400" class="align-left" />

### Construye tu árbol directamente en el gráfico

Cambia la vista del árbol al modo de edición y amplía tu árbol familiar sin salir del gráfico. Cada tarjeta de persona obtiene un botón **+** para añadir un padre, una madre, un hijo o un cónyuge, ya sea vinculando a alguien que ya esté en tu base de datos o creando una persona completamente nueva en ese momento. Cada cambio se guarda inmediatamente.

Consulta [Editar el árbol familiar](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="El asistente de IA leyendo un certificado de nacimiento y proponiendo nuevos registros" width="400" class="align-right" />

### Asistente de IA integrado

Haz preguntas sobre tu árbol familiar en tu propio idioma y obtén respuestas basadas en tus datos.

El asistente no se limita a buscar: consulta directamente tu base de datos mediante un conjunto de herramientas, filtrando personas, eventos, familias y lugares, y calculando las relaciones entre individuos. Puedes observar qué herramientas utiliza mientras prepara una respuesta, y las preguntas más largas se ejecutan como tareas en segundo plano para que puedas alejarte y volver después.

El asistente es opcional y debe ser [configurado por el administrador del servidor](../install_setup/chat/) con un proveedor de modelos de IA.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Navegador de cromosomas que muestra los segmentos de ADN compartidos de once coincidencias" width="400" class="align-left" />

### Coincidencias de ADN, navegador de cromosomas y ADN-Y

Carga los datos de coincidencias de ADN de tu proveedor de pruebas de ADN, guárdalos junto a tu árbol familiar y consulta tus coincidencias en un navegador de cromosomas interactivo.

Los datos SNP sin procesar del cromosoma Y se pueden utilizar para determinar el [haplogrupo de ADN-Y](../user-guide/y-dna/) más probable de una persona y mostrar sus antepasados por línea paterna en el árbol del cromosoma Y humano, con estimaciones temporales. El análisis se ejecuta completamente en tu propio servidor; no se envían datos a terceros.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Pintura con dos personas etiquetadas y los rostros detectados de las demás delineados" width="400" class="align-right" />

### Etiqueta a personas en fotos con detección automática de rostros

Identifica a tus antepasados en fotos familiares antiguas junto con tus parientes. Los rostros se detectan automáticamente, por lo que etiquetar a una persona requiere dos clics.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Lista de tareas de investigación con estado, prioridad y etiquetas" width="400" class="align-left" />

### Aplicación integrada de gestión de tareas

Gramps Web incluye una aplicación integrada de gestión de tareas para organizar y planificar tu investigación genealógica. Consulta tus tareas como una lista o como un tablero, asigna a cada una un estado, una prioridad y etiquetas, documenta tu progreso en una descripción con texto enriquecido y adjunta los archivos multimedia que hayas recopilado.

Las tareas se almacenan como fuentes en la base de datos de Gramps, por lo que forman parte de tus datos genealógicos y también se pueden consultar y editar en Gramps Desktop.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Entrada de blog sobre la identificación de las personas en una fotografía familiar" width="400" class="align-right" />

### Blog genealógico incluido

Resume tu investigación en forma de historias de blog con imágenes y compártelas con tus parientes. Un editor específico facilita la redacción de nuevas entradas. Todos los datos se almacenan en la base de datos de Gramps.

<div style="clear:both;"></div>

## Trabaja en equipo
<img src="/features/screenshots/list.png" alt="Lista de personas del árbol familiar" width="400" class="align-left" />

### Niveles de privacidad y acceso de usuarios

Puedes [marcar registros como privados](../user-guide/privacy/), incluso un solo nombre, vínculo de evento o coincidencia de ADN, y controlar qué usuarios pueden ver los registros privados. Los registros privados se filtran en la capa de base de datos para ofrecer la máxima seguridad. Además, puedes controlar qué pueden añadir y editar los usuarios.

Los usuarios pueden iniciar sesión con una contraseña o mediante un proveedor de identidad externo usando [OpenID Connect](../install_setup/oidc/): Google y Microsoft de forma predeterminada, además de proveedores personalizados como Keycloak, Authentik y Authelia.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Una revisión que muestra los campos modificados en un registro de persona" width="400" class="align-right" />

### Historial completo de revisiones, con deshacer

Cada edición de tu árbol familiar queda registrada. Consulta el historial completo agrupado por transacción, profundiza en cualquier cambio individual para ver exactamente qué campos se añadieron, eliminaron o modificaron, y deshaz una transacción si resulta ser un error. La página de cada objeto también tiene su propia pestaña de revisiones, donde se muestra quién lo modificó y cuándo.

Consulta el [Historial de revisiones](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Menú Herramientas de Gramps Desktop con la entrada Gramps Web Sync" width="300" class="align-left" />

### Integración completa con Gramps Desktop

Gramps Web utiliza el mismo modelo de datos y la misma base de datos que [Gramps Desktop](https://gramps-project.org/). Puedes consultar y editar todos los mismos [tipos de registros](https://gramps-project.org/wiki/index.php/Gramps_Data_Model): personas, familias, eventos, lugares, repositorios, fuentes, citas, objetos multimedia y notas.

Con el complemento [Gramps Web Sync](../administration/sync/) para Gramps Desktop, puedes sincronizar tus datos en ambas direcciones, de modo que puedas seguir trabajando en Gramps Desktop y Gramps Web al mismo tiempo.

<div style="clear:both;"></div>

## Informes y exportación de datos
<img src="/features/screenshots/report.png" alt="Informe de antepasados generado como PDF" width="400" class="align-right" />

### Genera informes imprimibles

Gramps Web está basado en el mismo núcleo que Gramps Desktop, por lo que puedes generar directamente desde el navegador casi todos los [informes](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports) compatibles con la aplicación de escritorio, incluidos gráficos de relaciones o informes de libros en formato PDF.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Página de exportación con la lista de formatos de archivo disponibles" width="300" class="align-left" />

### Sin dependencia: importación y exportación de datos

Importa datos en varios formatos, incluidos Gramps XML y GEDCOM, y descarga todos tus datos en cualquier momento —datos del árbol familiar, archivos multimedia y cuentas de usuario— para realizar copias de seguridad o trasladarlos a otro servidor.

Puedes previsualizar las importaciones como una ejecución de prueba antes de escribir nada, y restaurar una copia de seguridad completa en el árbol.

<div style="clear:both;"></div>

## Úsalo en cualquier lugar
<img src="/features/screenshots/mobile.png" alt="La misma página de persona en un ordenador de escritorio y en un teléfono" width="400" class="align-right" />

### Funciona en cualquier dispositivo

Usa Gramps Web en cualquier dispositivo con un navegador web: carga fotos, crea o edita registros o muestra tu árbol familiar a tus parientes en la próxima reunión familiar.

Gramps Web es una aplicación web progresiva: instálala en la pantalla de inicio o en el escritorio y funcionará como una aplicación nativa. En el escritorio, los [atajos de teclado](../user-guide/shortcuts/) te permiten acceder a cualquier lugar con un par de pulsaciones; pulsa `?` para verlos todos.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Menú de selección de idioma" width="300" class="align-left" />

### Totalmente internacionalizado

Usa la interfaz en cualquiera de los más de 50 idiomas traducidos por la comunidad de Gramps.

<div style="clear:both;"></div>

## Y mucho más

- **Notificaciones y tareas en segundo plano**: las importaciones, exportaciones, informes y reconstrucciones de índices se ejecutan en segundo plano, con el progreso y los errores recopilados en un solo lugar
- **Etiquetas, marcadores e historial**: organiza los objetos con etiquetas codificadas por colores y vuelve a lo que estabas haciendo
- **Edición masiva**: selecciona varios objetos en las vistas de lista para eliminarlos a la vez o combinar objetos duplicados
- **Vistas de lista personalizables**: elige qué columnas mostrar y filtra por texto, etiqueta o privacidad
- **Reconocimiento de texto (OCR)**: extrae texto de documentos escaneados en tu galería multimedia
- **Verificación de datos**: comprueba si tu árbol contiene fechas inverosímiles y otros problemas de datos
- **Calendarios**: introduce fechas en los calendarios gregoriano, juliano, hebreo, republicano francés, persa, islámico o sueco
- **Hazlo tuyo**: asigna a tu sitio su propio nombre, colores del tema y texto e imagen de la página de inicio

## Demostración

Para iniciar sesión en la demostración, utiliza una de las siguientes parejas de nombre de usuario y contraseña. Cada una representa uno de los roles de usuario de Gramps Web.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

La demostración se restablece cada dos horas, por lo que cualquier cambio que hagas es temporal.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Ir al inicio de sesión de la demostración</a>

### Gracias

La demostración cuenta amablemente con el apoyo de DigitalOcean.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="Insignia de recomendación de DigitalOcean" /></a>
