---
title: Sincronizar Gramps Web y Gramps Desktop
---

*Gramps Web Sync* es un complemento para Gramps que sincroniza la base de datos de Gramps en tu ordenador de escritorio con Gramps Web, incluidos los archivos multimedia. Los cambios realizados en cualquiera de los dos lados se trasladan al otro, para que puedas trabajar localmente y en la web con el mismo árbol genealógico.

Como cualquier herramienta de sincronización, no es una copia de seguridad: si eliminas algo en un lado, también se eliminará en el otro. Mantén copias de seguridad periódicas de tu árbol genealógico en formato XML de Gramps.

## Instalación

El complemento requiere Gramps 6.0 ejecutándose en Python 3.10 o posterior. Está disponible en Gramps Desktop y se puede instalar [de la forma habitual](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Esta documentación describe la última versión del complemento; utiliza el administrador de complementos de Gramps para actualizarlo si es necesario.

Tu ordenador de escritorio y tu servidor deben ejecutar la misma versión de Gramps. La versión tiene el formato `MAJOR.MINOR.PATCH`, y `MAJOR` y `MINOR` deben coincidir. Consulta [Obtener ayuda](../../help/help/) para saber qué versión de Gramps ejecuta tu servidor.

### Requisitos del servidor

El complemento comprueba dos aspectos de tu servidor en cuanto se conecta, antes de descargar nada, y se detiene mostrando un mensaje si no se cumple alguno de ellos:

- **Versión 3.x de la API de Gramps Web.** Esta versión del complemento, para Gramps 6.0, funciona con la API 3 de Gramps Web. Es necesario actualizar un servidor antiguo; un servidor que ejecute una versión *mayor* más reciente de la API necesita una versión más nueva de Gramps, no un complemento más nuevo, porque cada línea de versiones de Gramps corresponde a una versión de la API. Puedes encontrar la versión de tu servidor en *Ajustes ▸ Información de la versión* en Gramps Web.
- **Una cola de tareas en segundo plano.** Los cambios se aplican en el servidor como una tarea en segundo plano. Sin una cola de tareas, esto se ejecutaría de forma síncrona y agotaría el tiempo de espera en cualquier árbol genealógico real.

Para aplicar cambios a la base de datos remota, necesitas una cuenta con el rol de editor, propietario o administrador.

### Mantener la sesión iniciada (opcional)

Instala `keyring` (por ejemplo, `sudo apt install python3-keyring` o `sudo dnf install python3-keyring`) para que el complemento pueda mantener tu sesión iniciada; consulta [Conexión](#connecting). Si no se puede utilizar el almacén de claves, el complemento te lo indica y continúa sin él: simplemente se te pedirá la contraseña cada vez.

En el paquete **Snap** de Gramps, el almacén de claves del sistema está bloqueado por el confinamiento hasta que conectes la interfaz una vez. El complemento muestra este comando cuando detecta la situación:

```bash
snap connect gramps:password-manager-service
```

En muchas configuraciones de escritorio Gnome, un [error en python keyring](https://github.com/jaraco/keyring/issues/496) significa que tienes que crear el archivo de configuración `~/.config/python_keyring/keyringrc.cfg` con el siguiente contenido:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Uso

El complemento está disponible en Gramps en *Herramientas ▸ Procesamiento del árbol genealógico ▸ Gramps&nbsp;Web&nbsp;Sync*. Después de confirmar el diálogo de advertencia que indica que se descartará el historial de deshacer, se abre la ventana de sincronización. No se aplican cambios a tu árbol local ni al servidor hasta que los confirmes explícitamente.

Una franja en la parte superior de la ventana muestra el nombre del árbol genealógico con el que estás sincronizando, la cuenta y la dirección a las que pertenece, y cuándo se sincronizó por última vez. En la parte inferior se muestran la versión del complemento y la de la API web del servidor, lo que resulta útil al informar de un problema.

### Conexión

Si ya has sincronizado este árbol genealógico y has mantenido la sesión iniciada, el complemento se conecta en cuanto se abre y pasa directamente a la comparación. De lo contrario, te solicita la URL base de tu instancia de Gramps Web (ejemplo: `https://mygrampsweb.com/`), tu nombre de usuario y tu contraseña.

La URL y el nombre de usuario se almacenan en texto plano en tu directorio de usuario de Gramps. Si dejas marcada la opción **Mantener la sesión iniciada**, el complemento no almacena tu contraseña: crea un token de sincronización para este ordenador, llamado «Gramps Web Sync on» seguido del nombre del ordenador, y lo almacena en el administrador de contraseñas de tu sistema. El token solo puede leer y modificar el árbol genealógico, no tu cuenta. Puedes verlo y revocarlo en Gramps Web, en *Ajustes ▸ Tokens de acceso ▸ Sincronización de escritorio*, por ejemplo, en caso de pérdida de un portátil; el complemento volverá a pedirte la contraseña. Volver a iniciar sesión reemplaza el token anterior de este ordenador. Los servidores anteriores a Gramps Web API 3.23 no tienen tokens de sincronización, por lo que allí se almacena la contraseña. Desmarcar **Mantener la sesión iniciada** elimina lo almacenado para ese servidor. Si introduces una dirección que comienza por `http://` en lugar de `https://`, el complemento te avisa mientras escribes, porque tu contraseña se enviaría en texto claro.

Cada servidor con el que sincronizas se almacena por separado, junto con su propio registro de cuándo se sincronizó por última vez, para que puedas alternar entre dos servidores sin afectar a ninguno. Cada entrada también registra desde qué árbol genealógico local se sincronizó por última vez. El complemento solo se conecta automáticamente cuando coincide con el árbol que tienes abierto; de lo contrario, muestra los datos de conexión y espera a que pulses *Conectar*.

Hay dos acciones disponibles mientras no se esté escribiendo nada:

- **Cambiar servidor…**, en la franja superior, vuelve a los datos de conexión para que puedas dirigir este árbol a otro servidor. Interrumpe una comparación en curso en lugar de hacerte esperar a que termine.
- **Olvidar este servidor**, en el panel de conexión, elimina la dirección, el nombre de usuario y el token de sincronización o la contraseña almacenados, junto con el registro de cuándo se sincronizó este árbol por última vez. La siguiente sincronización compara los dos árboles desde cero. El token de sincronización sigue siendo válido en el servidor hasta que lo revoques en Gramps Web, en *Ajustes ▸ Tokens de acceso ▸ Sincronización de escritorio*.

### Revisar los cambios

El complemento compara las bases de datos local y remota, y muestra las acciones que propone realizar, agrupadas según la base de datos que modifican:

```
▾ Cambiará en este ordenador (7 objetos)
    ▾ Añadir 3 objetos
        Persona   John Smith        I0123
    ▾ Actualizar 4 objetos
        …
▾ Cambiará en el servidor (5 objetos)
    …
```

Cada fila indica el objeto, para que puedas saber quién o qué se verá afectado, en lugar de mostrar únicamente un ID de Gramps. Si se va a eliminar algo, una nota encima de la lista indica cuántos objetos y en qué lado.

Pulsa **Aplicar** para realizar lo que describe la lista.

La ventana de sincronización no bloquea el resto de Gramps, por lo que puedes seguir trabajando mientras la lista está abierta. Si editas entretanto un objeto afectado, el complemento lo detecta cuando pulsas Aplicar, se detiene sin cambiar nada y te pide que vuelvas a comparar.

#### Modo de sincronización

El modo de sincronización se selecciona encima de la lista de cambios. Al cambiarlo, se vuelve a crear la lista, porque el modo determina en qué se convierte cada diferencia.

- **Sincronización bidireccional** (opción predeterminada): se combinan los cambios de ambos lados. Los objetos editados en ambos lugares se fusionan.
- **Restablecer el servidor para que coincida con este ordenador**: el servidor se hace coincidir con este ordenador. Se descarta todo lo que haya cambiado únicamente en el servidor.
- **Restablecer este ordenador para que coincida con el servidor**: este ordenador se hace coincidir con el servidor. Se descarta todo lo que haya cambiado únicamente aquí.

El modo **fusionar**, disponible en versiones anteriores a la 1.5, se ha eliminado. Solo se diferenciaba de la sincronización bidireccional en que restauraba los objetos eliminados en un lado en lugar de propagar la eliminación. Si dependías de él, utiliza la sincronización bidireccional y restaura desde una copia de seguridad todo lo que quieras conservar.

### Archivos multimedia

Los archivos multimedia se gestionan como parte de la misma confirmación, no como un paso independiente. Si es necesario transferir algún archivo, una casilla debajo de la lista ofrece moverlos:

```
[x] Transferir también 12 archivos multimedia (4 para descargar, 8 para subir)
```

Desmárcala para sincronizar los cambios de los objetos sin tocar los archivos.

Los archivos que faltan en *ambos* lados se muestran por separado, porque no se puede hacer nada con ellos:

```
Faltan 2 archivos multimedia en ambos lados y no se pueden transferir.
```

La sincronización de archivos multimedia tiene dos limitaciones:

- Si un archivo local tiene una suma de comprobación diferente de la almacenada en la base de datos de Gramps (esto puede ocurrir, por ejemplo, con archivos de Word editados después de añadirlos a Gramps), la carga fallará con un mensaje de error.
- La herramienta no verifica la integridad de todos los archivos locales. Si existe un archivo en la ruta almacenada para el objeto multimedia, pero difiere del archivo del servidor, la herramienta no lo detectará. Utiliza el complemento Media Verify para encontrar archivos con sumas de comprobación incorrectas.

### Si falla una sincronización

Si una sincronización falla a mitad del proceso, por ejemplo, debido a una conexión interrumpida, el complemento informa de lo que ya había aplicado y ofrece **Intentar de nuevo**, que reanuda el proceso en el paso que falló en lugar de empezar desde cero. Se conserva la copia descargada del árbol remoto, por lo que al reintentar no se vuelve a descargar ni a comparar.

Los detalles técnicos del fallo están disponibles detrás de un desplegable de *Detalles*, con un botón para copiarlos en un informe de error.

## Resolución de problemas

**Cambios inesperados.** Si el complemento propone un número alarmante de eliminaciones, comprueba primero la franja superior: indica el árbol genealógico del servidor en el que estás a punto de escribir. Sincronizar un árbol con un servidor que contiene un árbol *diferente* produce exactamente este síntoma.

De lo contrario, las diferencias inesperadas pueden deberse a incoherencias en una de las bases de datos o a que los relojes no estén sincronizados entre tu ordenador y tu servidor. Comprueba que ambos relojes estén configurados correctamente (la zona horaria no importa, ya que la herramienta utiliza marcas de tiempo Unix) y ejecuta la herramienta de comprobación y reparación en tu base de datos local. Como último recurso, exporta tu base de datos local a XML de Gramps y vuelve a importarla en una base de datos nueva y vacía. Esta operación no provoca pérdida de datos, pero garantiza que todos los datos se almacenen de forma coherente.

**Errores de archivos multimedia.** Una carga fallida suele deberse a una discrepancia entre la suma de comprobación del archivo en el disco y la suma de comprobación de la base de datos local de Gramps, lo que ocurre con archivos editables, como documentos de oficina editados fuera de Gramps. Utiliza el complemento Gramps Media Verify para corregir las sumas de comprobación.

**Errores de permisos.** Comprueba el rol de tu cuenta de usuario de Gramps Web: solo los editores, propietarios y administradores pueden aplicar cambios a la base de datos remota.

### Pedir ayuda

Si nada de lo anterior ayuda, pide ayuda a la comunidad publicando en la [categoría de Gramps Web del foro de Gramps](https://gramps.discourse.group/c/gramps-web/28). Proporciona:

- la versión del complemento Gramps Web Sync, que se muestra en la parte inferior de la ventana de sincronización junto a la versión de la API web del servidor (y utiliza la última versión publicada)
- la versión de Gramps Desktop que estás utilizando
- la información de versión de Gramps Web, que se encuentra en *Ajustes ▸ Información de la versión*
- cualquier detalle sobre tu instalación de Gramps Web (autoalojada, Grampshub, ...)
- el resultado de los registros del servidor de Gramps Web, si tienes acceso a ellos (al utilizar Docker: `docker compose logs --tail 100 grampsweb` y `docker compose logs --tail 100 grampsweb-celery`)

Si te piden un registro de depuración, inicia Gramps [desde la línea de comandos](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) con el registro de depuración activado y reproduce el problema:

```bash
gramps --debug grampswebsync
```

## Antecedentes: cómo funciona el complemento

El complemento está diseñado para mantener sincronizada una base de datos local de Gramps con una base de datos remota de Gramps Web, permitiendo cambios tanto locales como remotos (edición colaborativa).

**No es adecuado**

- para sincronizar con una base de datos que no sea un derivado directo (a partir de una copia de la base de datos o de una exportación/importación XML de Gramps) de la base de datos local,
- para fusionar dos bases de datos con un gran número de cambios en ambos lados que requieran atención manual para fusionarse. Utiliza para ello la excelente [Herramienta de fusión de importaciones](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool).

Los principios de funcionamiento son sencillos:

- Compara las bases de datos local y remota.
- Si hay diferencias, comprueba la marca de tiempo del último objeto idéntico; llamémosla **t**.
- Si existe en una base de datos, pero no en la otra, un objeto que haya cambiado más recientemente que **t**, se sincroniza en ambas (se presupone que es un objeto nuevo).
- Si un objeto que cambió por última vez antes de **t** está ausente en una de las bases de datos, se elimina en ambas (se presupone que es un objeto eliminado).
- Si un objeto es diferente, pero solo ha cambiado después de **t** en una de las bases de datos, se sincroniza con la otra (se presupone que es un objeto modificado).
- Si un objeto es diferente, pero ha cambiado después de **t** en ambas bases de datos, se fusiona (se presupone que es una modificación conflictiva).

La hora de la última sincronización correcta también se registra por separado para cada servidor y se utiliza como **t** cuando es más reciente que el objeto idéntico más reciente.

Este algoritmo es sencillo y robusto, ya que no requiere realizar un seguimiento del historial de sincronización. Sin embargo, funciona mejor cuando *sincronizas con frecuencia*.
