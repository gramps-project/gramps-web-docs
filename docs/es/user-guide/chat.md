---
title: Uso del asistente de IA
description: Cómo hacer preguntas al asistente de IA de Gramps Web sobre tu árbol genealógico o sobre Gramps Web, y permitirle proponer cambios.
---

La vista **Asistente** de Gramps Web (si está habilitada en tu instalación) te da acceso a un asistente de IA que responde preguntas sobre tu árbol genealógico y sobre cómo usar Gramps Web.

:::caution
Como ocurre con cualquier asistente de IA, las respuestas pueden ser incorrectas. Usa los enlaces de la respuesta para comprobar los registros en los que se basa.
:::

## Cómo funciona

El asistente no conoce tu árbol de antemano. Para responder a una pregunta, un modelo de lenguaje de gran tamaño busca los registros que necesita, de forma muy parecida a como lo harías tú:

- busca en el árbol mediante la [búsqueda de texto completo](../search/),
- filtra personas, eventos y familias según criterios como nombres, fechas, lugares o el número de hijos,
- encuentra antepasados, descendientes y otros familiares de una persona, junto con su parentesco,
- lee los registros completos de personas, familias, eventos, lugares y notas.

A continuación, responde basándose en los registros que ha encontrado, con enlaces a ellos. Mientras trabaja, se muestran las herramientas que está utilizando, para que puedas seguir el proceso. Las preguntas que tardan más se ejecutan en segundo plano: puedes salir de la vista y volver después.

El asistente responde a preguntas sobre tu familia únicamente a partir de tu árbol, no a partir del conocimiento general del modelo de lenguaje, incluso cuando se trata de personas conocidas. Si el árbol no registra algo, lo indica y menciona la información relacionada que ha encontrado, por ejemplo en una nota. Solo ve aquello que tienes permitido ver: los enlaces a registros privados se muestran como texto sin formato a los usuarios que no pueden verlos.

Las preguntas de seguimiento mantienen el contexto de las preguntas anteriores en la misma conversación, por lo que puedes preguntar «¿Y cuándo murió?» después de preguntar por una persona.

## Qué puedes preguntar

- **Datos sobre personas**: «¿Cuándo nació Mary Smith?» o «¿Cómo se llaman los hijos de John Doe?»
- **Familiares**: «¿Quiénes son los abuelos de Jane Smith?» o «¿Qué descendientes de Johann Meyer emigraron a América?»
- **Búsquedas con criterios**: «¿Quién nació en Londres después de 1850?», «Enumera los matrimonios entre 1920 y 1950» o «¿Qué parejas tuvieron cinco hijos o más?»
- **Lugares**: «¿Qué eventos ocurrieron en París?» o «¿Quién nació en Dinamarca?»; se incluyen los lugares que están dentro de un lugar más grande.
- **Notas**: «¿Qué dicen las notas sobre la granja de la familia Meyer?»

Las preguntas que necesitan consultar todo el árbol a la vez, como «¿Cuál es el nombre de pila más común?», funcionan peor, ya que el asistente solo ve un número limitado de registros en cada búsqueda.

## Preguntas sobre Gramps Web

También puedes preguntar cómo hacer algo en Gramps Web, por ejemplo «¿Cómo fusiono dos personas?» o «¿Cómo puedo hacer que una persona sea privada?». Para este tipo de preguntas, el asistente lee esta documentación en lugar de tu árbol y enlaza la página en la que se basa su respuesta. También te indica si una función requiere un rol que no tienes o debe ser habilitada por el administrador del servidor. Esto funciona a menos que el administrador del servidor lo haya desactivado.

## Preguntar sobre imágenes

Si el administrador del servidor lo ha habilitado, el campo de consulta tiene un botón para adjuntar imágenes. También puedes pegar una imagen o arrastrar archivos de imagen al campo de consulta. Puedes adjuntar hasta cuatro imágenes a una pregunta, por ejemplo, un escaneo de un registro parroquial para preguntar «¿Quién aparece mencionado en esta entrada y están en mi árbol?».

Las imágenes solo se envían con la pregunta a la que están adjuntas. Las preguntas de seguimiento pueden referirse a lo que el asistente dijo sobre ellas, pero no a las imágenes en sí, así que vuelve a adjuntarlas si es necesario. Si tu árbol tiene un límite de uso de la IA, cada imagen cuenta como una pregunta adicional.

## Permitir que el asistente cambie tu árbol

Si el administrador del servidor lo ha habilitado, los editores, propietarios y administradores pueden pedir al asistente que cambie el árbol, por ejemplo «Añade un bautismo el 3 de mayo de 1802 en St. Mary's a Johann Meyer» o «Corrige el año de nacimiento de Anna Smith; debería ser 1871».

El asistente nunca cambia nada por su cuenta. Responde con una tarjeta de **Cambios propuestos** que enumera cada registro que añadiría, editaría o eliminaría, con los valores antiguos tachados y los nuevos valores resaltados. No ocurre nada hasta que hagas clic en **Aplicar**. Los cambios se realizan entonces en un solo paso y puedes deshacerlos como cualquier otra edición, desde el mensaje que aparece o en el [historial de revisiones](../revisions/).

Comprueba detenidamente una propuesta antes de aplicarla; en particular, asegúrate de que el asistente haya elegido a la persona correcta y de que no haya añadido un registro nuevo (como un lugar o una fuente) que ya exista en tu árbol con un nombre ligeramente diferente. Si una propuesta no es del todo correcta, indica qué debe cambiarse y el asistente volverá a proponerla.

Una vez aplicada una propuesta, las propuestas anteriores de la misma conversación ya no se pueden aplicar, porque se crearon para el estado que tenía el árbol anteriormente. Lo mismo ocurre si uno de los registros afectados ha cambiado entretanto.

## Consejos para hacer preguntas

- **Indica los nombres de las personas.** El asistente no sabe quién eres ni quién es tu persona de inicio, así que, en lugar de «mi abuela», pregunta por «la abuela de Anna Smith (nacida en 1950)». También puedes usar identificadores de Gramps, por ejemplo, «los hijos de I0042».
- **Sé específico** cuando los nombres sean comunes: «¿Cuándo se casó el John Smith nacido en 1850 en Boston?» es mejor que «¿Cuándo se casó John Smith?».
- **Usa tu idioma.** Puedes preguntar en tu propio idioma y recibir las respuestas en el mismo idioma.
- **Vuelve a preguntar de otra forma** si una respuesta parece incompleta; por ejemplo, indicando el lugar o el periodo que te interesa.

:::tip
Comparte con la comunidad tu experiencia sobre lo que funciona y lo que no.
:::
