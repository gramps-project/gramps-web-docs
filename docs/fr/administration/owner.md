---
title: Créer un compte pour le propriétaire de l’arbre
description: Comment créer le premier compte administrateur ou propriétaire de l’arbre d’une nouvelle instance de Gramps Web, pour les configurations à arbre unique et à arbres multiples.
---

Avant de pouvoir commencer à utiliser Gramps Web, vous devez créer un compte pour le propriétaire de l’arbre. Si aucun compte utilisateur n’existe pour un arbre donné, un formulaire permettant de créer un compte s’affiche. Le formulaire dépend de la configuration du serveur, à arbre unique ou à arbres multiples.

## Configuration à arbre unique : créer un compte administrateur

Sur un serveur avec une configuration à arbre unique, lorsqu’aucun compte utilisateur n’existe encore, l’ouverture de Gramps Web affiche un formulaire permettant de créer un compte administrateur. L’utilisateur administrateur sera à la fois le propriétaire de l’arbre (unique) et l’administrateur de l’installation. Le formulaire permet également de définir la configuration des e-mails nécessaire aux notifications par e-mail (par exemple, pour réinitialiser le mot de passe d’un utilisateur). Si la configuration des e-mails a déjà été ajoutée via un fichier de configuration ou des variables d’environnement sur le serveur, cette partie du formulaire peut rester vide.

Le mot de passe doit être saisi deux fois ; le formulaire ne peut être envoyé que lorsque les deux saisies correspondent.

Si l’instance a déjà été configurée, l’ouverture de l’adresse du formulaire affiche un message vous demandant de vous connecter avec un compte existant.

## Configuration à arbres multiples : créer un compte administrateur

Dans une configuration à arbres multiples, le même formulaire de création d’un compte administrateur s’affiche si aucun utilisateur n’existe *dans aucun arbre*, c’est-à-dire lorsque le serveur vient d’être créé.

## Configuration à arbres multiples : créer un compte de propriétaire de l’arbre

Dans une configuration à arbres multiples, chaque utilisateur est associé à un seul arbre. Même si des utilisateurs existent déjà dans d’autres arbres, un propriétaire de l’arbre peut être créé dans l’interface Web si aucun propriétaire n’existe encore *pour cet arbre*.

Cependant, le formulaire de création du propriétaire ne s’affiche pas automatiquement sur la page d’accueil de Gramps Web, qui est la même pour tous les arbres. Il est accessible à l’adresse `https://my-gramps-instance/firstrun/my-tree-id`, où `https://my-gramps-instance` est l’adresse de base de votre installation de Gramps Web et `my-tree-id` est l’ID de votre arbre.

Une procédure possible pour un administrateur de site souhaitant créer un nouvel arbre consiste à

- Créer un arbre via l’API REST et obtenir l’ID du nouvel arbre
- Partager le lien vers le formulaire de création du propriétaire, avec l’ID d’arbre approprié, avec le futur propriétaire de l’arbre

Le formulaire de création du propriétaire de l’arbre est analogue au formulaire de création de l’administrateur décrit ci-dessus, à ceci près qu’il ne permet pas de modifier la configuration des e-mails (ce qui est uniquement autorisé aux administrateurs).
