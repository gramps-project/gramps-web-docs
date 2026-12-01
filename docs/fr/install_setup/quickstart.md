---
title: Essayer localement
description: Comment essayer Gramps Web sur votre propre ordinateur avec une seule commande Docker.
---

Pour essayer Gramps Web sur votre ordinateur local (Linux, Mac ou Windows) sans interférer avec votre installation de Gramps Desktop, vous pouvez utiliser Docker avec la commande suivante :

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Une nouvelle instance Gramps Web vide sera alors accessible à l’adresse [http://localhost:5055](http://localhost:5055), où vous pourrez créer un utilisateur administrateur et importer un fichier XML de Gramps.

:::note
Comme cette configuration simple ne permet pas d’exécuter les tâches longues dans un processus séparé, l’importation d’un fichier XML de Gramps volumineux peut échouer en raison d’un délai d’expiration dans l’assistant de première exécution.
:::

Pour utiliser des fichiers multimédias depuis votre ordinateur, vous pouvez monter le dossier multimédia de Gramps dans le conteneur avec

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Notez que cette opération ne conservera pas les modifications apportées à la base de données lorsque vous redémarrerez le conteneur. Pour configurer correctement Gramps Web, poursuivez votre lecture avec la section [Déploiement](../deployment/).
