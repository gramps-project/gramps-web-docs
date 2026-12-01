---
title: Configuración del desarrollo del frontend
description: Cómo configurar un entorno de desarrollo para el frontend de Gramps Web y ejecutar su servidor de desarrollo.
---

Esta página describe los pasos necesarios para comenzar con el desarrollo del frontend. 

## Requisitos previos

La configuración de desarrollo recomendada utiliza Visual Studio Code con contenedores de desarrollo. Este enfoque creará un entorno de desarrollo preconfigurado con todas las herramientas que necesitas.

Consulta [Configuración del desarrollo del backend](../../backend/setup/#prerequisites) para conocer los requisitos previos necesarios.

## Primeros pasos

1. Abre el [repositorio del frontend de Gramps Web](https://github.com/gramps-project/gramps-web) y haz clic en "fork"
2. Clona tu repositorio bifurcado en tu máquina local usando Git
3. Abre el repositorio clonado en Visual Studio Code. Cuando se te solicite, selecciona "Reopen in Container" o abre manualmente la paleta de comandos (Ctrl+Shift+P o Cmd+Shift+P) y selecciona "Dev Containers: Rebuild and Reopen in Container".
4. Espera a que el contenedor de desarrollo se compile e inicie. Esto puede tardar unos minutos, especialmente la primera vez.


## Ejecución del servidor de desarrollo del frontend

Para ejecutar el servidor de desarrollo del frontend y previsualizar el impacto de tus cambios en el navegador, puedes usar las tareas predefinidas en el contenedor de desarrollo.

Para que esto funcione, primero debes iniciar una instancia del [backend de la API de Gramps Web](../../backend/setup/#tasks). La forma más sencilla de hacerlo es usar el contenedor de desarrollo del backend y [ejecutar la tarea "Serve Web API"](../../backend/setup/#tasks) en una ventana de VS Code independiente.

Una vez que el backend esté en ejecución, puedes ejecutar el servidor de desarrollo del frontend seleccionando "Tasks: Run Task" en la paleta de comandos (Ctrl+Shift+P o Cmd+Shift+P) y, a continuación, eligiendo "Serve Gramps Web frontend".

Esto iniciará el servidor de desarrollo del frontend en el puerto 8001, al que puedes acceder en el navegador mediante `http://localhost:8001`. El navegador se recargará automáticamente cuando realices cambios en el código del frontend, lo que te permitirá ver el impacto de tus cambios de inmediato.
