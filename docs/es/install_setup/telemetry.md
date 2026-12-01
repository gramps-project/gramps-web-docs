---
title: Telemetría
description: Qué datos de telemetría anónimos envía un servidor de Gramps Web, por qué y cómo desactivarlos.
---

A partir de la versión 3.2.0 de la API de Gramps Web, Gramps Web envía de forma predeterminada datos de telemetría completamente anonimizados cada 24 horas a un endpoint de análisis controlado por el equipo de Gramps Web. Esta página contiene información sobre los datos de telemetría recopilados, cómo se utilizan y cómo desactivarlos si lo deseas.

## ¿Qué datos se recopilan?

Los datos de telemetría son una pequeña carga JSON con la siguiente forma:

```json
{
  "server_uuid": "c04325bfa7ae4578bcf134ec8fc046a7",
  "tree_uuid": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
  "timestamp": 1701234567,
}
```

Como puedes comprobar tú mismo [en el código fuente](https://github.com/gramps-project/gramps-web-api/blob/master/gramps_webapi/api/telemetry.py#L83-L87), los identificadores del servidor y del árbol son únicos para el servidor y el árbol, pero no contienen ninguna información personal identificable. `timestamp` es la hora actual como marca de tiempo de Unix

## ¿Por qué se recopilan los datos?

Enviar un identificador único una vez al día permite al equipo de Gramps Web hacer un seguimiento de cuántos servidores únicos ejecutan Gramps Web y de cuántos árboles únicos se están utilizando.

Esto es importante para comprender el impacto en los servicios externos que utiliza Gramps Web, como los mosaicos de mapas.

## ¿Cómo se recopilan los datos?

Cuando se realiza una solicitud a tu servidor de la API de Gramps Web, este comprueba si se ha enviado telemetría en las últimas 24 horas (comprobando una clave en la caché local). Si no es así, la carga anterior se envía a un endpoint que registra los datos.

El endpoint de registro está alojado en Google Cloud Run y se implementa directamente desde un [repositorio de código abierto](https://github.com/DavidMStraub/cloud-run-telemetry), por lo que puedes inspeccionar cómo se procesan los datos.

## ¿Qué se hará con los datos?

Ante todo, el equipo de Gramps Web no utilizará ningún dato más allá de la carga anonimizada que pudiera recopilarse hipotéticamente (como la dirección IP del servidor).

Los identificadores anonimizados y la marca de tiempo recopilados se agregarán para producir gráficos como los siguientes:

- Número de instalaciones activas de Gramps Web en función del tiempo
- Número de árboles activos de Gramps Web en función del tiempo

Estos gráficos se publicarán en el sitio de documentación de Gramps Web.

## ¿Cómo desactivar la telemetría?

Dado que los datos estadísticos son útiles para el equipo de Gramps Web y hemos garantizado que no se envían datos personales identificables, **¡te agradeceríamos que no desactivaras la telemetría!**

No obstante, Gramps Web te ofrece un control total, así que, por supuesto, puedes elegir desactivar la función si lo deseas.

Para hacerlo, simplemente establece la opción de configuración `DISABLE_TELEMETRY` en `True` (por ejemplo, estableciendo la variable de entorno `GRAMPSWEB_DISABLE_TELEMETRY` en `true` &ndash; consulta la [documentación de configuración](../configuration/) para obtener más información).
