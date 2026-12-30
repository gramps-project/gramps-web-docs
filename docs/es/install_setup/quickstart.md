---
title: Pruébalo localmente
description: Cómo probar Gramps Web en tu propio ordenador con un solo comando de Docker.
---

Para probar Gramps Web en tu ordenador local (Linux, Mac o Windows) sin interferir con tu instalación de Gramps Desktop, puedes usar Docker con el siguiente comando:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Esto hará que una instancia nueva y vacía de Gramps Web esté disponible en [http://localhost:5055](http://localhost:5055), donde puedes crear un usuario administrador e importar un archivo XML de Gramps.

:::note
Esta configuración sencilla solo está pensada para probar Gramps Web y no es compatible con el uso en producción.
Como no permite ejecutar tareas largas en un proceso separado, la importación de un archivo XML de Gramps grande podría fallar debido a un tiempo de espera agotado en el asistente de la primera ejecución.
:::

Para usar archivos multimedia de tu ordenador, puedes montar la carpeta multimedia de Gramps en el contenedor con

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Ten en cuenta que esto no conservará los cambios que hagas en la base de datos cuando reinicies el contenedor. Para configurar correctamente Gramps Web, continúa leyendo sobre el [Despliegue](../deployment/).
