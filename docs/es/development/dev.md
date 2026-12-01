---
title: 'Desarrollo de Gramps Web: descripción general'
description: Descripción general de los dos componentes de Gramps Web – el backend Python Gramps Web API y el frontend JavaScript – y de cómo se versionan.
---

Gramps Web es una aplicación web que consta de dos componentes que se desarrollan por separado:

- **Gramps Web API** es una API RESTful escrita en Python y basada en Flask. El código fuente está alojado en [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/). Gestiona el acceso a la base de datos y las funciones genealógicas aprovechando directamente la biblioteca de Python de Gramps. Actúa como backend de Gramps Web. Para consultar la documentación de desarrollo, visita [Backend](../backend/).
- **Gramps Web Frontend** es una aplicación web JavaScript que actúa como frontend de Gramps Web. El código fuente está alojado en [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/). Para consultar la documentación de desarrollo, visita [Frontend](../frontend/).

Una nota sobre el versionado: Gramps Web API y el frontend de Gramps Web se versionan de forma independiente. Actualmente, "Gramps Web" &ndash; la aplicación combinada &ndash; no tiene un número de versión independiente. Ambos proyectos siguen [SemVer](https://semver.org/).

Si no eres desarrollador de Python o JavaScript, pero aun así te gustaría contribuir a Gramps Web, consulta [Contribuir](../../contribute/contribute/).
