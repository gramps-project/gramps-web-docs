---
title: Pruébalo localmente
description: Cómo probar Gramps Web en tu propio equipo con un solo comando de Docker.
---

Para probar Gramps Web en tu equipo local (Linux, Mac o Windows) sin interferir con tu instalación de Gramps Desktop, puedes usar Docker con el siguiente comando:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Esto hará que una instancia nueva y vacía de Gramps Web esté disponible en [http://localhost:5055](http://localhost:5055), donde podrás crear un usuario administrador e importar un archivo XML de Gramps.

:::note
Dado que esta configuración sencilla no permite ejecutar tareas largas en un proceso separado, la importación de un archivo XML de Gramps grande podría fallar debido a un tiempo de espera agotado en el asistente de la primera ejecución.
:::

Para usar archivos multimedia de tu equipo, puedes montar la carpeta multimedia de Gramps en el contenedor con

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Ten en cuenta que esto no conservará los cambios que hagas en la base de datos cuando reinicies el contenedor. Para configurar Gramps Web correctamente, continúa leyendo sobre el [despliegue](../deployment/).
