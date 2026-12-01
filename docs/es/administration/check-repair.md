---
title: Comprobar y verificar datos
description: Cómo encontrar y corregir errores de la base de datos y datos inverosímiles en un árbol genealógico con las herramientas Comprobar y reparar y Verificar los datos.
---

La sección **Procesamiento del árbol genealógico** de [Configuración de administración](../settings/) contiene dos herramientas que comprueban el árbol genealógico: una busca problemas técnicos en la base de datos y la otra, datos inverosímiles.

## Comprobar y reparar la base de datos

Esta herramienta comprueba la base de datos de Gramps para detectar incoherencias internas y corrige las que puede, de forma análoga a la [herramienta Comprobar y reparar la base de datos](https://www.gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database) de Gramps Desktop.

Haz clic en **Comprobar y reparar** y espera a que finalice el indicador de progreso. El resultado se muestra debajo del botón:

- Si no se encuentran errores, se muestra un mensaje de confirmación.
- Si se encuentran errores, se muestra un resumen de las correcciones aplicadas.

Ejecuta esta herramienta si encuentras errores o comportamientos inesperados que puedan deberse a incoherencias en la base de datos, como relaciones faltantes entre objetos.

## Verificar los datos

Mientras [Comprobar y reparar la base de datos](#check-and-repair-database) busca incoherencias *técnicas*, esta herramienta busca datos *inverosímiles*, de forma análoga a la [herramienta Verificar los datos](https://gramps-project.org/wiki/index.php/Gramps_5.0_Wiki_Manual_-_Tools#Verify_the_Data) de Gramps Desktop. Informa de situaciones que no son imposibles, pero que son lo bastante improbables como para merecer una segunda revisión, como una madre de 12 años o una persona que vivió hasta los 130.

En **Opciones** puedes ajustar los umbrales que utilizan las pruebas: edad máxima, edad mínima y máxima para casarse o tener hijos, número máximo de hijos, etc., así como si se deben estimar las fechas faltantes o inexactas y si se deben notificar fechas no válidas, como el 31 de febrero. Las opciones que cambies se guardan en tu navegador para la próxima ejecución; **Restablecer** restaura los valores predeterminados.

Haz clic en **Verificar los datos** para comenzar. La comprobación se ejecuta como una tarea en segundo plano y, después, los resultados se muestran en **Resultados de la verificación de datos**. Esta herramienta no cambia nada: solo informa de lo que encuentra.

:::note
Un resultado no demuestra que exista un error. Las vidas longevas y las grandes diferencias de edad sí ocurren, así que considera los resultados como una lista de aspectos que debes comprobar, no como una lista de cosas que debes corregir.
:::
