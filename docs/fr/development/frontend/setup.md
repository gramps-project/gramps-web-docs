---
title: Configuration du développement frontend
description: Comment configurer un environnement de développement pour le frontend de Gramps Web et lancer son serveur de développement.
---

Cette page décrit les étapes nécessaires pour commencer le développement frontend. 

## Prérequis

La configuration de développement recommandée utilise Visual Studio Code avec des devcontainers. Cette approche crée un environnement de développement préconfiguré avec tous les outils dont vous avez besoin.

Consultez la page [Configuration du développement backend](../../backend/setup/#prerequisites) pour connaître les prérequis nécessaires.

## Premiers pas

1. Ouvrez le [dépôt frontend de Gramps Web](https://github.com/gramps-project/gramps-web) et cliquez sur « fork »
2. Clonez votre dépôt forké sur votre machine locale à l’aide de Git
3. Ouvrez le dépôt cloné dans Visual Studio Code. Lorsque vous y êtes invité, sélectionnez « Reopen in Container » ou ouvrez manuellement la palette de commandes (Ctrl+Shift+P ou Cmd+Shift+P), puis sélectionnez « Dev Containers: Rebuild and Reopen in Container ».
4. Attendez que le devcontainer soit généré et démarré. Cela peut prendre quelques minutes, en particulier la première fois.


## Exécution du serveur de développement frontend

Pour exécuter le serveur de développement frontend et prévisualiser l’impact de vos modifications dans le navigateur, vous pouvez utiliser les tâches prédéfinies dans le devcontainer.

Pour cela, vous devez d’abord démarrer une instance du [backend de l’API Gramps Web](../../backend/setup/#tasks). La manière la plus simple de procéder consiste à utiliser le devcontainer backend et à [exécuter la tâche « Serve Web API »](../../backend/setup/#tasks) dans une fenêtre VS Code distincte.

Une fois le backend démarré, vous pouvez exécuter le serveur de développement frontend en sélectionnant « Tasks: Run Task » dans la palette de commandes (Ctrl+Shift+P ou Cmd+Shift+P), puis en choisissant « Serve Gramps Web frontend ».

Le serveur de développement frontend démarre sur le port 8001, auquel vous pouvez accéder dans votre navigateur à l’adresse `http://localhost:8001`. Le navigateur se rechargera automatiquement lorsque vous apporterez des modifications au code frontend, ce qui vous permettra d’en voir immédiatement l’impact.
