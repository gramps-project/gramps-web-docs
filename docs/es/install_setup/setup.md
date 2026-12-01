---
title: Instalación / configuración de Gramps Web
description: 'Cómo elegir una forma de obtener Gramps Web: autoalojarlo en tu propio hardware o en la nube, o registrarte en una instancia alojada.'
---

Esta sección trata sobre la instalación y configuración de Gramps Web, así como sobre otras opciones para comenzar.

## Cómo empezar con Gramps Web

Gramps Web es una aplicación web que se ejecuta en un servidor y a la que se accede mediante el navegador web. Está destinada a ser accesible para usuarios autenticados a través de internet.

Si quieres utilizar Gramps Web para tus datos de investigación genealógica, tienes que elegir una de las siguientes opciones:

1. Autoalojarlo en tu propio hardware
2. Autoalojarlo en la nube
3. Registrarte en una instancia alojada

Aunque la primera opción te ofrece la máxima flexibilidad y control, también puede ser técnicamente exigente.

:::tip
Uno de los principios fundamentales de Gramps Web es que los usuarios mantengan el control de sus propios datos en todo momento, por lo que migrar los datos de una instancia a otra es sencillo. ¡No te preocupes por quedar vinculado a una opción después de haberla elegido!
:::

## Autoalojarlo en tu propio hardware

La forma más cómoda de autoalojar Gramps Web es mediante Docker Compose. También proporcionamos imágenes de Docker para la arquitectura ARM, por lo que puedes ejecutar Gramps Web en una Raspberry Pi en tu sótano.

Consulta [Implementar con Docker](../deployment/) para obtener instrucciones de configuración.


## Autoalojarlo en la nube

Instalar Gramps Web puede ser más complicado que instalar otras aplicaciones web sencillas y no es compatible con los proveedores de "alojamiento compartido" habituales. Puedes contratar un servidor virtual e instalar Gramps Web [manualmente](../deployment/).

Una opción más sencilla es utilizar una imagen de nube preinstalada. Un ejemplo es nuestra [aplicación de DigitalOcean con instalación en un clic](../digital_ocean/).

## Registrarte en una instancia alojada

Una instancia alojada de Gramps Web es la forma más sencilla de empezar a utilizar Gramps Web, ya que no requiere ninguna instalación ni configuración.

Esta es una lista de proveedores de alojamiento dedicados para Gramps Web (la comunidad de código abierto de Gramps no se responsabiliza de sus servicios):

- Grampshub ([www.grampshub.com](https://www.grampshub.com)), ofrecido por uno de los principales colaboradores de Gramps Web

Si utilizas una opción alojada para Gramps Web, puedes omitir el resto de esta sección y pasar directamente a la sección de [Administración](../../administration/admin/).


Translated document in Spanish:
