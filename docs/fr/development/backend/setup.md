---
title: Configuration du développement backend
description: Comment configurer un environnement de développement pour l’API Gramps Web avec Docker, VS Code et les conteneurs de développement, et comment exécuter des tâches et déboguer.
---

Cette page répertorie les étapes nécessaires pour commencer à développer [l’API Gramps Web](https://github.com/gramps-project/gramps-web-api/), le backend (composant serveur) de Gramps Web.


## Prérequis

La configuration de développement recommandée utilise Visual Studio Code avec les conteneurs de développement. Cette approche crée un environnement de développement préconfiguré avec tous les outils dont vous avez besoin. Pour commencer, vous aurez besoin des éléments suivants :

- [Docker](https://docs.docker.com/get-docker/)
- [Visual Studio Code](https://code.visualstudio.com/) avec l’[extension Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) installée
- [Git](https://git-scm.com)

Vous pouvez utiliser Linux, macOS ou Windows comme système d’exploitation.


## Premiers pas

1. Ouvrez le [dépôt de l’API Gramps Web](https://github.com/gramps-project/gramps-web-api) et cliquez sur « fork »
2. Clonez votre dépôt forké sur votre machine locale à l’aide de Git
3. Ouvrez le dépôt cloné dans Visual Studio Code. Lorsque vous y êtes invité, sélectionnez « Reopen in Container » ou ouvrez manuellement la palette de commandes (Ctrl+Shift+P ou Cmd+Shift+P), puis sélectionnez « Dev Containers: Rebuild and Reopen in Container ».
4. Attendez que le conteneur de développement soit créé et démarré. Cela peut prendre quelques minutes, en particulier la première fois.

    **Une fois la création du conteneur de développement terminée, la commande renverra :**

    `Successfully installed gramps-webapi-x.x.x.`

    :::note
    Pour recréer le conteneur dans Visual Studio Code :

    - Si vous êtes dans le conteneur, utilisez la commande de la palette « Rebuild in container ».

    - Si vous êtes dans la vue du dossier (c’est-à-dire en dehors du conteneur), utilisez la commande de la palette « Rebuild and Reopen in Container ».
    :::

## Tâches

Si vous modifiez uniquement le code backend, vous n’avez pas nécessairement besoin de démarrer un serveur web : les tests unitaires utilisent un client de test Flask qui permet de simuler des requêtes vers l’API sans nécessiter de serveur en cours d’exécution.

Cependant, l’exécution d’un serveur est utile si vous

- souhaitez tester vos modifications avec de véritables requêtes HTTP (voir les [requêtes manuelles](../queries/)), 
- souhaitez prévisualiser l’impact des modifications sur l’ensemble de l’application Gramps Web, ou
- souhaitez également effectuer des modifications simultanées sur le frontend (voir la [configuration du développement frontend](../../frontend/setup/)).

L’exécution du serveur est simplifiée dans le conteneur de développement grâce à des tâches prédéfinies. Vous pouvez exécuter ces tâches depuis la palette de commandes (Ctrl+Shift+P ou Cmd+Shift+P) en sélectionnant « Tasks: Run Task », puis en choisissant l’une des options suivantes :
- « Serve Web API » - démarre le serveur de développement Flask sur le port 5555 avec la journalisation de débogage activée
- « Start Celery worker » - démarre un processus Celery pour traiter les tâches en arrière-plan.


## Débogage

Le débogage peut parfois être difficile, en particulier lorsque vous essayez de suivre un comportement complexe ou d’identifier des problèmes subtils. Pour vous faciliter la tâche, vous pouvez déboguer à la fois une instance d’API en cours d’exécution et des cas de test individuels directement dans Visual Studio Code.

### Débogage de l’API Gramps Web

Pour déboguer l’API en cours d’exécution :

1. Ouvrez Visual Studio Code et accédez à la vue **Run and Debug**.  
2. Sélectionnez la configuration **« Web API »** dans le menu déroulant.  
3. Démarrez le débogage.  
4. Lorsque vous envoyez des requêtes au backend (manuellement ou via l’interface graphique Gramps Web), l’exécution s’interrompt aux points d’arrêt que vous avez définis dans le code.  
   Vous pouvez ainsi examiner les variables, le flux d’exécution et d’autres détails lors de l’exécution.

### Débogage des cas de test

Pour déboguer un cas de test spécifique :

1. Ouvrez le fichier de test que vous souhaitez déboguer (par exemple, `test_people.py`).  
2. Dans Visual Studio Code, ouvrez la vue **Run and Debug**.  
3. Choisissez la configuration **« Current Test File »**.  
4. Démarrez le débogage — l’exécution s’arrêtera à tout point d’arrêt défini dans ce fichier de test.  

Cette configuration vous permet d’exécuter pas à pas la logique des tests, d’examiner les valeurs des variables et de mieux comprendre les échecs des tests ou les résultats inattendus.
