---
title: Configuración del desarrollo del backend
description: Cómo configurar un entorno de desarrollo para Gramps Web API con Docker, VS Code y contenedores de desarrollo, y cómo ejecutar tareas y depurar.
---

Esta página enumera los pasos necesarios para empezar a desarrollar [Gramps Web API](https://github.com/gramps-project/gramps-web-api/), el backend (componente del servidor) de Gramps Web.


## Requisitos previos

La configuración de desarrollo recomendada utiliza Visual Studio Code con contenedores de desarrollo. Este enfoque creará un entorno de desarrollo preconfigurado con todas las herramientas que necesitas. Para empezar, necesitarás los siguientes componentes:

- [Docker](https://docs.docker.com/get-docker/)
- [Visual Studio Code](https://code.visualstudio.com/) con la [extensión Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) instalada
- [Git](https://git-scm.com)

Puedes usar Linux, macOS o Windows como sistema operativo.


## Primeros pasos

1. Abre el [repositorio de Gramps Web API](https://github.com/gramps-project/gramps-web-api) y haz clic en "fork"
2. Clona tu repositorio bifurcado en tu máquina local mediante Git
3. Abre el repositorio clonado en Visual Studio Code. Cuando se te solicite, selecciona "Reopen in Container" o abre manualmente la paleta de comandos (Ctrl+Shift+P o Cmd+Shift+P) y selecciona "Dev Containers: Rebuild and Reopen in Container".
4. Espera a que el contenedor de desarrollo se compile y se inicie. Esto puede tardar unos minutos, especialmente la primera vez.

    **Una vez que la compilación del contenedor de desarrollo se haya realizado correctamente, el comando devolverá:**

    `Successfully installed gramps-webapi-x.x.x.`

    :::note
    Para reconstruir el contenedor en Visual Studio Code:

    - Si estás en el contenedor, utiliza el comando de la paleta "Rebuild in container".

    - Si estás en la vista de carpetas (es decir, no estás en el contenedor), utiliza el comando de la paleta "Rebuild and Reopen in Container".
    :::

## Tareas

Si solo estás modificando el código del backend, no es estrictamente necesario iniciar un servidor web: las pruebas unitarias utilizan un cliente de pruebas de Flask que permite simular solicitudes a la API sin necesidad de ejecutar un servidor.

Sin embargo, ejecutar un servidor resulta útil si

- quieres probar tus cambios con solicitudes HTTP reales (consulta [consultas manuales](../queries/)), 
- quieres previsualizar el impacto de los cambios en toda la aplicación Gramps Web, o
- también quieres realizar cambios simultáneos en el frontend (consulta [configuración del desarrollo del frontend](../../frontend/setup/)).

La ejecución del servidor se simplifica en el contenedor de desarrollo mediante tareas predefinidas. Puedes ejecutar estas tareas desde la paleta de comandos (Ctrl+Shift+P o Cmd+Shift+P), seleccionando "Tasks: Run Task" y eligiendo después una de las siguientes:
- "Serve Web API": inicia el servidor de desarrollo de Flask en el puerto 5555 con el registro de depuración activado
- "Start Celery worker": inicia un trabajador de Celery para procesar tareas en segundo plano.


## Depuración

La depuración puede ser complicada en ocasiones, especialmente al intentar rastrear comportamientos complejos o identificar problemas sutiles. Para facilitar esta tarea, puedes depurar tanto una instancia de la API en ejecución como casos de prueba individuales directamente desde Visual Studio Code.

### Depuración de Gramps Web API

Para depurar la API en ejecución:

1. Abre Visual Studio Code y ve a la vista **Run and Debug**.  
2. Selecciona la configuración **"Web API"** en el menú desplegable.  
3. Inicia la depuración.  
4. Cuando envíes solicitudes al backend (manualmente o mediante la interfaz gráfica de Gramps Web), la ejecución se detendrá en cualquier punto de interrupción que hayas establecido en el código.  
   Esto te permite inspeccionar variables, el flujo de control y otros detalles del tiempo de ejecución.

### Depuración de casos de prueba

Para depurar un caso de prueba específico:

1. Abre el archivo de prueba que quieras depurar (por ejemplo, `test_people.py`).  
2. En Visual Studio Code, abre la vista **Run and Debug**.  
3. Elige la configuración **"Current Test File"**.  
4. Inicia la depuración: la ejecución se detendrá en cualquier punto de interrupción establecido en ese archivo de prueba.  

Esta configuración te permite avanzar paso a paso por la lógica de las pruebas, examinar los valores de las variables y comprender mejor los fallos de las pruebas o los resultados inesperados.
