---
title: Instalación / configuración de Gramps Web
description: 'Cómo elegir una forma de obtener Gramps Web: registrarte en una instancia alojada o alojarlo tú mismo en tu propio hardware o en la nube.'
---

Esta sección trata sobre la instalación y configuración de Gramps Web, así como sobre otras opciones para empezar.

## Cómo empezar con Gramps Web

Gramps Web es una aplicación web que se ejecuta en un servidor y a la que se accede mediante el navegador web. Está diseñada para que los usuarios autenticados puedan acceder a ella a través de internet.

Si quieres utilizar Gramps Web para tus datos de investigación genealógica, tienes que elegir una de las siguientes opciones:

| Opción | Configuración técnica | A quién va dirigida |
|--------|-----------------------|---------------------|
| [Registrarte en una instancia alojada](#sign-up-for-a-hosted-instance) | Ninguna | Cualquiera que quiera empezar de inmediato, sin ejecutar un servidor |
| [Alojarlo tú mismo en la nube](#self-host-in-the-cloud) | Alguna | Usuarios que quieren tener su propio servidor, pero no su propio hardware |
| [Alojarlo tú mismo en tu propio hardware](#self-host-on-your-own-hardware) | Mucha | Usuarios familiarizados con Docker que quieren la máxima flexibilidad y control |

Todas las opciones ejecutan el mismo software de código abierto; no existe una edición de pago.

:::tip
Uno de los principios fundamentales de Gramps Web es dar a los usuarios el control de sus propios datos en todo momento, por lo que migrar los datos de una instancia a otra es sencillo. ¡No te preocupes por quedar atrapado después de haber elegido una de las opciones!
:::

## Registrarte en una instancia alojada

Una instancia alojada de Gramps Web es la forma más sencilla de empezar a utilizar Gramps Web, ya que no requiere ninguna instalación ni configuración.
El proveedor ejecuta el servidor, instala las actualizaciones y realiza copias de seguridad; tú solo necesitas un navegador web.

Las instancias alojadas de Gramps Web las ofrece [Grampshub](https://www.grampshub.com), un servicio de alojamiento de pago gestionado por David Straub, el desarrollador principal de Gramps Web.
Grampshub financia parte de la infraestructura del proyecto y contribuye a su desarrollo; consulta [Cómo Grampshub apoya a Gramps Web](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html).
La comunidad de código abierto de Gramps no se hace responsable de sus servicios.

Si utilizas una opción alojada para Gramps Web, puedes omitir el resto de esta sección y pasar directamente a la sección de [Administración](../../administration/admin/).

## Alojarlo tú mismo en la nube

La forma más sencilla de ejecutar Gramps Web en tu propio servidor en la nube es utilizar una imagen de nube preinstalada, como nuestra [aplicación de DigitalOcean con instalación en un clic](../digital_ocean/).
Esta configura el servidor por ti, pero tú eres responsable de las actualizaciones y las copias de seguridad.

Como alternativa, puedes alquilar cualquier servidor virtual e instalar Gramps Web con Docker Compose, tal como se describe en [Implementar con Docker](../deployment/).

:::note
Gramps Web se ejecuta en su propio servidor y no es compatible con las ofertas habituales de «alojamiento compartido» para sitios web.
:::

## Alojarlo tú mismo en tu propio hardware

Gramps Web se ejecuta en cualquier ordenador que pueda ejecutar Docker, incluida una Raspberry Pi en tu sótano, ya que también proporcionamos imágenes de Docker para la arquitectura ARM.
Tú lo instalas con Docker Compose y te encargas de las actualizaciones, las copias de seguridad y de hacerlo accesible desde internet.

Consulta [Implementar con Docker](../deployment/) para obtener instrucciones de configuración.
