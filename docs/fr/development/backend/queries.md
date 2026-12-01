---
title: Requêtes manuelles
description: Comment envoyer des requêtes manuelles et authentifiées à l’API Web Gramps depuis la ligne de commande avec HTTPie et jq.
---

Pour le développement du backend et du frontend, il peut être utile d’envoyer des requêtes manuelles à l’API Web Gramps. Avec HTTPie et jq, cela peut être fait facilement, notamment avec l’authentification JWT.

## Installation

HTTPie s’installe avec `pip` :

```bash
python3 -m pip install httpie
```

Vous aurez besoin de la version 3.0.0 ou ultérieure de HTTPie.

jq peut être installé dans Ubuntu avec

```bash
sudo apt install jq
```

## Récupération d’un jeton d’accès

Pour récupérer un jeton d’accès, interrogez le point de terminaison des jetons. En supposant que votre instance de développement s’exécute sur `localhost:5555`, vous pouvez utiliser la commande

```bash
http POST http://localhost:5555/api/token/ username=owner password=owner
```

Les jetons JSON s’afficheront en sortie.

Avec jq, vous pouvez également enregistrer le jeton d’accès dans une variable d’environnement :

```bash
export ACCESS_TOKEN=$(http POST http://localhost:5555/api/token/ \
  username=owner password=owner | jq -r '.access_token')
```

Vous pouvez maintenant utiliser ce jeton dans tous les appels d’API qui nécessitent une authentification, par exemple :

```bash
http -A bearer -a $ACCESS_TOKEN GET http://localhost:5555/api/metadata/
```

Notez que, par défaut, les jetons d’accès expirent après 15 minutes.
