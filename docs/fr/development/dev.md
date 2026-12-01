---
title: 'Développement de Gramps Web : présentation'
description: Présentation des deux composants de Gramps Web – le backend Python Gramps Web API et le frontend JavaScript – et de leur gestion des versions.
---

Gramps Web est une application web qui se compose de deux composants développés séparément :

- **Gramps Web API** est une API RESTful écrite en Python et basée sur Flask. Le code source est hébergé sur [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/). Elle gère l’accès à la base de données et les fonctions généalogiques en s’appuyant directement sur la bibliothèque Python de Gramps. Elle sert de backend à Gramps Web. Pour consulter la documentation de développement, voir [Backend](../backend/).
- **Gramps Web Frontend** est une application web JavaScript qui sert de frontend à Gramps Web. Le code source est hébergé sur [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/). Pour consulter la documentation de développement, voir [Frontend](../frontend/).

Remarque sur la gestion des versions : Gramps Web API et le frontend Gramps Web sont versionnés indépendamment. Actuellement, « Gramps Web » &ndash; l’application combinée &ndash; ne possède pas de numéro de version distinct. Les deux projets respectent [SemVer](https://semver.org/).

Si vous n’êtes pas développeur Python ou JavaScript, mais que vous souhaitez tout de même contribuer à Gramps Web, consultez la page [Contribuer](../../contribute/contribute/).
