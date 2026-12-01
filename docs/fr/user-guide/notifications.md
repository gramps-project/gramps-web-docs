---
title: Notifications
description: Comment suivre les modifications effectuées par d’autres utilisateurs et la progression des tâches en arrière-plan, telles que les importations et les rapports, dans les notifications de Gramps Web.
---

La cloche dans la barre d’application supérieure ouvre les notifications. Un badge sur la cloche indique le nombre de notifications non lues. Le menu répertorie les tâches en cours et les dernières notifications ; **Tout afficher** ouvre le journal complet des notifications. Sur les petits écrans, la cloche ouvre directement le journal.

Les notifications concernent :

- **Les modifications effectuées par d’autres utilisateurs.** Lorsque d’autres utilisateurs modifient l’arbre pendant que vous utilisez Gramps Web, une notification indique qui a modifié quoi, par exemple « Modifier la personne » ou « 12 modifications ». Cliquez dessus pour ouvrir la modification dans l’[historique des révisions](../revisions/). Les modifications qui n’ont pas été effectuées par un utilisateur de Gramps Web, telles que celles effectuées directement dans une base de données partagée avec Gramps Desktop, sont affichées sans nom. Cette fonctionnalité est uniquement disponible pour les utilisateurs qui peuvent consulter l’historique des révisions (membres et niveaux supérieurs).
- **Les tâches en arrière-plan** – telles que les importations et exportations, la génération de rapports, la reconnaissance de texte par OCR, les mises à niveau de la base de données, la suppression ou la modification de nombreux objets et la reconstruction des index de recherche – avec l’affichage de leur état (par exemple, en attente, démarrée, en cours) et une notification lorsqu’elles sont terminées ou échouent.
- **Les erreurs** survenues pendant votre session – échecs des requêtes API, erreurs des tâches en arrière-plan, échecs d’enregistrement ou erreurs au niveau du navigateur.

Les exportations et archives de médias terminées peuvent être téléchargées depuis leur notification, même après avoir quitté la [page Exportation](../../administration/export/).

Certaines notifications incluent des informations détaillées structurées, telles que le message d’erreur d’une tâche ayant échoué. Cliquer sur une telle entrée dans le journal des notifications ouvre une boîte de dialogue présentant une ventilation des données d’erreur ainsi qu’un bouton **Copier le JSON**. Cette fonctionnalité est utile pour signaler un bug, car le JSON contient les informations d’erreur exactes provenant du serveur.

Utilisez **Tout effacer** dans le journal des notifications pour ignorer toutes les notifications.

Les tâches qui modifient l’intégralité de l’arbre, telles qu’une importation, une restauration, la suppression de tous les objets ou la reconstruction de l’index de recherche, ne peuvent pas être exécutées simultanément. Si vous en démarrez une alors qu’une autre est en cours, un message indique qu’une autre tâche est déjà en cours d’exécution sur cet arbre, et la tâche en cours s’affiche avec sa progression.

:::note
Les notifications sont stockées uniquement en mémoire et sont supprimées lorsque vous rechargez la page. Gramps Web vérifie les modifications effectuées par d’autres utilisateurs uniquement lorsqu’il est ouvert ; les modifications effectuées pendant votre absence ne sont donc pas signalées. Consultez l’[historique des révisions](../revisions/) pour les retrouver.
:::
