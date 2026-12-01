---
title: 'Sviluppo di Gramps Web: panoramica'
description: Panoramica dei due componenti di Gramps Web – il backend Python Gramps Web API e il frontend JavaScript – e del relativo sistema di versionamento.
---

Gramps Web è un'applicazione web costituita da due componenti sviluppati separatamente:

- **Gramps Web API** è un'API RESTful scritta in Python e basata su Flask. Il codice sorgente è ospitato su [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/). Gestisce l'accesso al database e le funzioni genealogiche utilizzando direttamente la libreria Python di Gramps. Funge da backend di Gramps Web. Per la documentazione sullo sviluppo, consulta [Backend](../backend/).
- **Gramps Web Frontend** è un'applicazione web JavaScript che funge da frontend di Gramps Web. Il codice sorgente è ospitato su [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/). Per la documentazione sullo sviluppo, consulta [Frontend](../frontend/).

Una nota sul versionamento: Gramps Web API e il frontend di Gramps Web sono sottoposti a versionamento indipendente. Al momento, "Gramps Web" &ndash; l'applicazione combinata &ndash; non ha un numero di versione separato. Entrambi i progetti aderiscono a [SemVer](https://semver.org/).

Se non sei uno sviluppatore Python o JavaScript, ma vuoi comunque contribuire a Gramps Web, consulta [Contribuisci](../../contribute/contribute/).
