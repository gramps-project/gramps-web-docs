---
title: 'Gramps Web 26.12.0 : invitations simplifiées, historique des modifications plus clair'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 simplifie l’invitation de membres de la famille, facilite la vérification des modifications d’autres contributeurs et affiche davantage de citations et de notes dans votre arbre.
---

Gramps Web 26.12.0 facilite l’invitation de membres de la famille et le travail collectif sur un arbre.
Vous pouvez envoyer aux nouveaux utilisateurs un lien pour définir leur mot de passe, vérifier les modifications d’un contributeur sans avoir à rechercher parmi celles de tous les autres, et lire des citations et des notes qui étaient auparavant masquées dans Gramps Web.
Cet article présente les changements apportés à Gramps Web 26.12.0 et à Gramps Web API 3.27.

## Inviter des membres de la famille

Lorsqu’un membre de votre famille est prêt à consulter votre arbre, devoir s’inscrire puis attendre une approbation peut suffire à le décourager.
La demande de [courriels d’invitation](../../../../../administration/users/#add-a-user-manually) décrivait les échanges répétés nécessaires simplement pour permettre à quelqu’un de se connecter.

Vous pouvez désormais créer son compte, choisir son rôle et lui envoyer un [courriel de bienvenue](../../../../../administration/users/#add-a-user-manually) depuis la même boîte de dialogue.
La personne suit le lien, choisit un mot de passe et peut se connecter quand elle le souhaite, son accès étant déjà approuvé.
Vous n’avez pas besoin d’envoyer un mot de passe temporaire ni d’expliquer comment utiliser « Mot de passe oublié ».

Les propriétaires d’arbres peuvent également [associer le compte à la fiche de la personne correspondante](../../../../../administration/users/#edit-a-user).
Si cette personne n’a pas choisi de personne d’accueil sur son appareil, Gramps Web utilise cette personne : les libellés des relations et les arbres généalogiques sont donc relatifs à celle-ci dès le départ.
L’assistant IA peut également utiliser cette association : la personne peut demander « Qui étaient mes arrière-grands-parents ? » sans devoir d’abord expliquer qui elle est.
Si la personne associée possède une photo, celle-ci apparaît également sur le bouton du compte dans la barre supérieure.

Pour les membres de la famille qui se retrouvaient avec des comptes distincts pour l’accès par mot de passe et l’authentification unique, un administrateur du site peut désormais [fusionner les comptes](../../../../../administration/users/#merge-two-users), en conservant les deux moyens de connexion et leur historique des modifications.

## Vérifier les modifications d’un autre contributeur

![Page de révision d’une modification effectuée par Anna Miller sur un événement de naissance : une citation a été ajoutée, la date est passée du 1852-01-23 au 1853-01-23, la description a été réécrite et le lieu est passé de Eureka à Great Falls](/blog/gramps-web-26-12-0/revision.png)

Une demande de fonctionnalité est venue d’une personne qui aidait un membre moins expérimenté de sa famille à modifier son arbre.
Lorsqu’une erreur se produisait, déterminer ce qui avait changé signifiait ouvrir les révisions une par une, revenir à la liste après chacune d’elles et déchiffrer du JSON brut.

L’[historique des révisions](../../../../../user-guide/revisions/) existant bénéficie de plusieurs améliorations :

- **Filtrer par utilisateur** pour ne voir que les modifications de cette personne.
- **Commencer à une date donnée** pour atteindre les modifications plus anciennes sans parcourir toutes les modifications récentes page par page.
- **Les boutons Précédent et Suivant** permettent de parcourir les révisions sans revenir à la liste.
- **Un affichage lisible des champs** présente les modifications avec des libellés, des dates formatées et des liens vers les fiches référencées. Le JSON brut reste disponible.

Ces améliorations facilitent la reconstitution d’une session de modification et permettent de décider quelles modifications doivent être corrigées ou annulées.

## Citations et notes sur les noms, adresses et autres détails

Gramps vous permet d’associer une citation ou une note à un nom, une adresse ou un attribut individuel, ainsi qu’à une personne dans son ensemble.
Une grande partie de ces informations était auparavant invisible dans Gramps Web, même lorsqu’elle était déjà présente dans votre arbre.

Vous pouvez désormais [les consulter et les modifier](../../../../../user-guide/data-model/#events) pour les noms, les attributs, les adresses, les liens vers les enfants et les liens vers les médias.
Par exemple, vous pouvez lire la citation associée à une variante orthographique d’un nom ou la note jointe au lien d’une photographie vers une personne donnée.
Un nombre affiché sur la ligne ou la vignette de la galerie ouvre les détails ; en mode modification, vous pouvez les ajouter ou les modifier.

## Relations

Les pages des personnes affichent désormais les relations par alliance, telles que **belle-sœur** ou **beau-père**, ainsi que les relations de parenté.
Lorsqu’une personne est à la fois un parent par alliance et une parente éloignée par le sang, les deux relations sont affichées, la plus proche en premier.

Le calcul des relations de parenté est également beaucoup plus rapide et remonte plus loin dans l’arbre, ce qui permet de trouver des relations éloignées qui étaient auparavant ignorées.
Cela aide particulièrement les arbres dans lesquels des ancêtres apparaissent le long de nombreuses lignées de descendance : ces arbres pouvaient rendre les calculs très lents, même pour des membres proches de la famille.
Le graphique des connexions pour une [correspondance ADN](../../../../../user-guide/dna-matches/) bénéficie d’une amélioration similaire, qui corrige les cas où le graphique pouvait expirer même pour des frères et sœurs ou des cousins germains.

## Aide de l’assistant IA

Si vous ne savez pas comment effectuer une opération dans Gramps Web, vous pouvez désormais poser directement la question à l’[assistant IA](../../../../../user-guide/chat/#questions-about-gramps-web).
Pour des questions telles que « Comment fusionner deux personnes ? » ou « Comment rendre une personne privée ? », celui-ci consulte la documentation et fournit des liens vers les instructions utilisées.
Il tient également compte de la version installée et du rôle de l’utilisateur, notamment lorsqu’une fonctionnalité doit être activée par l’administrateur du serveur.

## Modifier et explorer

- **Téléverser des médias lors de la création d’une fiche.** Si le document ou la photo dont vous avez besoin ne se trouve pas encore dans l’arbre, vous pouvez le [téléverser directement](../../../../../user-guide/media/) depuis la nouvelle page de personne, famille, événement, lieu, source, citation ou tâche. Vous n’avez plus besoin de quitter la page pour effectuer d’abord le téléversement.
- **Modifier une note sans quitter la fiche.** En mode modification, un crayon sur chaque note de l’onglet Notes ouvre son texte pour modification. Si la note est également associée à d’autres fiches, la boîte de dialogue vous indique que les modifications y apparaîtront également.
- **Modifier les articles de blog avec le même formulaire que celui utilisé pour les rédiger.** Auparavant, modifier un article signifiait travailler avec sa source et sa note sous-jacentes. Vous pouvez désormais modifier son texte, ses images et ses détails [directement sur l’article](../../../../../user-guide/blog/). Les articles ont également leur propre date : corriger une ancienne histoire ne la déplace donc pas en tête du blog.
- **Filtrer la carte sur les ancêtres d’une personne.** Plutôt que d’afficher les événements de l’ensemble de l’arbre, la [carte](../../../../../user-guide/map/#following-a-person-across-the-map) peut afficher une personne et ses ancêtres. Combinez cette option avec les filtres de date et de type d’événement pour vous concentrer sur les lieux et la période que vous étudiez.
- **Utiliser des listes imbriquées dans les notes.** La touche Entrée poursuit une liste ; les touches Tabulation et Maj+Tabulation indentent et désindentent ses éléments.
- **Davantage de contenu du tableau de bord tient sur les écrans larges**, avec jusqu’à trois colonnes et une disposition plus équilibrée des cartes.
- **La prise en charge initiale de la disposition de droite à gauche** améliore l’interface pour l’hébreu et l’arabe, notamment le placement de la ponctuation.
- La [recherche externe](../../../../../user-guide/external-search/) inclut désormais Human Lineage et Genealogie Online, les types de lieux sont traduits dans la liste des lieux et les textes longs ne rendent plus les lignes des listes inutilement hautes.

## Aperçu du système de modules pour les développeurs

Cette version inclut un aperçu expérimental d’un système de modules pour Gramps Web.
Les modules peuvent ajouter des pages et des cartes au tableau de bord sans modifier Gramps Web lui-même.
La prise en charge des modules est désactivée par défaut et l’API des modules est encore en cours d’élaboration.

Si vous souhaitez créer un module, commencez par la [documentation du SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) et le [modèle de démarrage](https://github.com/DavidMStraub/gramps-web-plugin-template).
Le [module de saisie de données](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), qui permet de saisir une famille entière dans un seul formulaire, fournit un exemple complet.
Nous invitons les développeurs à essayer de créer leurs propres modules et à partager leurs retours sur l’API pendant son évolution.

## Notes pour les administrateurs

**Avec la configuration Docker standard, aucune étape supplémentaire de mise à niveau n’est nécessaire.**

Les images de publication de Gramps Web 26.12.0 incluent Gramps Web API 3.27, requis pour le calcul plus rapide des relations, les courriels de bienvenue et les associations entre comptes et personnes.
Si vous exécutez séparément l’application et l’API, mettez les deux à niveau.
Le frontend nécessite désormais au minimum Gramps Web API 3.24.
Les installations qui n’utilisent pas la migration automatique de Docker doivent également exécuter `python3 -m gramps_webapi --config <config> user migrate`.

Les courriels de bienvenue nécessitent que [l’envoi de courriels soit configuré](../../../../../install_setup/configuration/).
Le lien de définition du mot de passe est valide pendant sept jours par défaut ; `WELCOME_LINK_EXPIRY_DAYS` permet de modifier cette durée.

Pour répondre aux questions sur Gramps Web, l’assistant IA lit la documentation disponible sur www.grampsweb.org.
Définissez `LLM_DOCS_URL` sur une chaîne vide si votre serveur ne peut pas ou ne doit pas la récupérer.
Si une question atteint la [limite configurée de requêtes ou de jetons](../../../../../install_setup/chat/#limits-per-question), l’assistant tente désormais une dernière fois de répondre à partir des informations qu’il a déjà trouvées, au lieu de s’arrêter simplement.

## Remerciements

Un grand merci à toutes les personnes qui ont contribué du code à cette version, notamment aux **cinq contributeurs et contributrices pour la première fois** :
[@arjanz](https://github.com/arjanz) (première contribution),
[@Dheirav](https://github.com/Dheirav) (première contribution),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (première contribution),
[@nataliapc](https://github.com/nataliapc) (première contribution),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) et
[@x4sq](https://github.com/x4sq) (première contribution),
ainsi qu’à toutes les personnes qui traduisent sur [Weblate](https://hosted.weblate.org/projects/gramps-project/) et permettent à Gramps Web de rester disponible dans autant de langues.

## Toutes les modifications

La liste complète des modifications, avec des liens vers chaque demande de fusion, se trouve dans les notes de version sur GitHub :

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)
