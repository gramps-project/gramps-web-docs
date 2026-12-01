---
title: Actualizar Gramps Web
description: Cómo actualizar a la última versión una instalación de Gramps Web basada en Docker Compose.
---

Si utilizas uno de los métodos de instalación basados en Docker Compose, actualizar Gramps Web a la última versión es sencillo. En la carpeta donde se encuentra tu `docker-compose.yml`, ejecuta los siguientes comandos

```bash
docker compose pull
docker compose up -d
```

Para saltos de versión menores de [Gramps Web API](https://github.com/gramps-project/gramps-web-api), esto es todo lo necesario. No obstante, asegúrate de consultar las [notas de la versión de Gramps Web API](https://github.com/gramps-project/gramps-web-api/releases), ya que podría haber cambios incompatibles que requieran atención adicional o cambios de configuración.

Ten en cuenta que la imagen de Docker predeterminada `grampsweb:latest` siempre combina la última versión de la API con la última versión del frontend. Si quieres actualizar los dos componentes por separado —lo cual es posible—, necesitarás una configuración más compleja que la descrita aquí.
