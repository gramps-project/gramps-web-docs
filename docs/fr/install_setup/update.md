---
title: Mettre à jour Gramps Web
description: Comment mettre à jour vers la dernière version une installation de Gramps Web basée sur Docker Compose.
---

Si vous utilisez l’une des méthodes d’installation basées sur Docker Compose, la mise à jour de Gramps Web vers la dernière version est simple. Dans le dossier où se trouve votre fichier `docker-compose.yml`, exécutez les commandes suivantes

```bash
docker compose pull
docker compose up -d
```

Pour les mises à jour entre versions mineures de [Gramps Web API](https://github.com/gramps-project/gramps-web-api), c’est tout ce qui est nécessaire. Consultez toutefois les [notes de version de Gramps Web API](https://github.com/gramps-project/gramps-web-api/releases), car elles peuvent signaler des changements incompatibles nécessitant une attention particulière ou des modifications de configuration.

Notez que l’image Docker `grampsweb:latest` par défaut combine toujours la dernière version de l’API avec la dernière version du frontend. Si vous souhaitez mettre à niveau les deux composants séparément — ce qui est possible — une configuration plus complexe que celle décrite ici est nécessaire.
