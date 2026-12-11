---
title: Obtener ayuda
description: Dónde hacer preguntas sobre Gramps Web, cómo obtener mejores respuestas de los asistentes de IA, cómo informar de problemas y cómo sugerir nuevas funciones.
---

Si tienes problemas o necesitas ayuda con Gramps Web, elige una de las siguientes opciones.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Foro</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Problemas del backend</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Problemas del frontend</a>

Consulta a continuación algunas indicaciones sobre adónde dirigirte primero.

## Hacer preguntas

El foro oficial de Gramps en Discourse tiene una [categoría separada para Gramps Web](https://gramps.discourse.group/c/gramps-web/). Úsala para hacer cualquier pregunta que tengas sobre Gramps Web, por ejemplo:

- Preguntas sobre el uso de Gramps Web
- Preguntas sobre la configuración de Gramps Web
- Solución de problemas de una implementación de Gramps Web
- Ideas sobre mejoras para Gramps Web
- ...

## Preguntar a un asistente de IA

Si el [asistente de IA](../../user-guide/chat/) está habilitado en tu Gramps Web, puedes preguntarle directamente cómo hacer algo en Gramps Web: lee esta documentación para responder a ese tipo de preguntas (Gramps Web API 3.27+).

Los asistentes de IA generales, como ChatGPT o Claude, a menudo saben poco sobre Gramps Web.
Para obtener mejores respuestas, proporciona al asistente el enlace [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) junto con tu pregunta: contiene una lista de todas las páginas de esta documentación, para que el asistente pueda leer las que necesita.
Las respuestas aún pueden ser incorrectas, así que compáralas con la documentación.

## Informar de problemas

Si encuentras un problema que crees que es un error en Gramps Web, infórmalo a través de GitHub.

Hay dos repositorios de GitHub independientes para el código utilizado en Gramps Web: uno para la interfaz de usuario (&ldquo;frontend&rdquo;) y otro para el código del servidor (&ldquo;backend&rdquo;):

- [Problemas del frontend](https://github.com/gramps-project/gramps-web/issues)
- [Problemas del backend](https://github.com/gramps-project/gramps-web-api/issues)


Si no estás seguro de dónde informar de un problema, no te preocupes y elige cualquiera de los dos &ndash; los mantenedores podrán transferirlo si es necesario.

En cualquier caso, incluye siempre la siguiente información en tu informe:

- Detalles sobre tu configuración (por ejemplo, un archivo docker-compose con los valores confidenciales ocultos, o si utilizas una versión alojada, como Grampshub, o una imagen preconfigurada, como DigitalOcean)
- Información de la versión. Para obtenerla, ve a la pestaña «System information» en la página Settings de Gramps Web y copia y pega los valores del cuadro, que deberían tener un aspecto similar a este:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Sugerir mejoras

Para ideas y debates generales sobre futuras mejoras, no dudes en abrir un debate en el [foro](https://gramps.discourse.group/c/gramps-web/). También puedes consultar las páginas de problemas (consulta los enlaces anteriores) para comprobar si una función determinada ya está planificada o en desarrollo.

Para mejoras específicas y de alcance limitado, no dudes en abrir directamente una incidencia con una solicitud de función en el repositorio de GitHub correspondiente del frontend o del backend.
