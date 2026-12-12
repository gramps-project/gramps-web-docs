---
title: Gérer les utilisateurs
description: Comment les propriétaires d’arbres généalogiques affichent, ajoutent, modifient, suppriment et exportent les comptes utilisateurs, et définissent leurs rôles et autorisations de conversation avec l’IA dans Gramps Web.
---

L’interface de gestion des utilisateurs est accessible via **Paramètres > Gérer les utilisateurs** (l’icône utilisateur dans la barre d’application supérieure). Elle est uniquement disponible pour les utilisateurs ayant le rôle de propriétaire ou d’administrateur.

## Rôles des utilisateurs

Consultez la page [Système d’utilisateurs](../../install_setup/users/) pour obtenir une description complète des rôles disponibles et de leurs autorisations. La principale différence entre les invités et les membres est que les invités ne peuvent pas voir les [données privées](../../user-guide/privacy/). Choisissez donc le rôle en fonction de ce que vous marquez comme privé.

## Afficher et filtrer les utilisateurs

La page de gestion des utilisateurs affiche un tableau de tous les comptes utilisateurs enregistrés, avec les colonnes suivantes :

- **Nom d’utilisateur** – le nom utilisé pour se connecter
- **Nom complet** – le nom affiché
- **E-mail** – l’adresse e-mail de l’utilisateur
- **Rôle** – le rôle attribué (Invité, Membre, Contributeur, Éditeur, Propriétaire ou Administrateur)
- **Source du compte** – soit « Mot de passe » (compte local), soit le nom d’un fournisseur d’identité externe (par exemple lors de l’utilisation d’OIDC)

Utilisez le champ de recherche et la liste déroulante des rôles en haut du tableau pour filtrer la liste. Cliquez sur le bouton d’effacement des filtres pour réinitialiser tous les filtres.

## Modifier un utilisateur

Cliquez sur l’icône de modification (crayon) d’une ligne pour ouvrir la boîte de dialogue de modification. Vous pouvez modifier les éléments suivants de l’utilisateur :

- Nom complet
- Adresse e-mail
- Rôle

Il s’agit de la principale méthode pour **activer un utilisateur qui vient de s’inscrire lui-même** : changez son rôle de *désactivé* à n’importe quel rôle actif (par exemple Membre ou Éditeur).

La boîte de dialogue de modification permet également de lier le compte à la personne de l’arbre qui l’utilise (Gramps Web API 3.27 ou version ultérieure). Si l’utilisateur n’a pas choisi de [personne d’accueil](../../user-guide/first-login/) sur un appareil, la personne liée est utilisée. Les utilisateurs peuvent voir le lien dans leurs paramètres, mais ne peuvent pas le modifier. Dans une configuration multi-arbres, seuls les utilisateurs de votre propre arbre peuvent être liés.

Si le lien contenu dans un e-mail de bienvenue (voir [ci-dessous](#add-a-user-manually)) a expiré, l’option **Envoyer un e-mail de bienvenue** de la boîte de dialogue de modification en envoie un nouveau.

Les adresses e-mail n’ont pas besoin d’être uniques (depuis Gramps Web API 3.22), plusieurs comptes peuvent donc partager la même adresse.

La désactivation d’un utilisateur ou la modification de son mot de passe met fin à toutes ses sessions dans un délai de 15 minutes.

:::note
Les propriétaires ne peuvent pas modifier, changer le mot de passe ou supprimer des utilisateurs ayant un rôle supérieur, comme l’administrateur du site. Les utilisateurs ayant le même rôle, comme deux propriétaires d’un arbre, peuvent gérer leurs comptes respectifs.
:::

## Ajouter un utilisateur manuellement

Cliquez sur l’icône **ajouter un utilisateur** (ajout d’une personne) au-dessus du tableau pour créer directement un nouveau compte utilisateur sans nécessiter d’inscription autonome. Renseignez le nom d’utilisateur, le nom complet, l’adresse e-mail, le mot de passe et le rôle dans la boîte de dialogue, puis cliquez sur **Enregistrer**.

Si le serveur peut [envoyer des e-mails](../../install_setup/configuration/) et exécute Gramps Web API 3.27 ou une version ultérieure, vous pouvez à la place laisser l’utilisateur définir son mot de passe : si l’option **Envoyer un e-mail de bienvenue** est cochée, l’utilisateur reçoit un e-mail contenant un lien lui permettant de le choisir.

## Fusionner deux utilisateurs

Si une personne possède deux comptes — par exemple, un issu d’une inscription autonome et un autre d’une authentification unique — l’administrateur du site peut les fusionner avec l’option **Fusionner avec…** dans la boîte de dialogue de modification du compte à supprimer (Gramps Web API 3.26 ou version ultérieure). Ce compte est supprimé, et ses méthodes de connexion ainsi que son historique des modifications sont transférés vers le compte que vous conservez.

## Supprimer un utilisateur

Cliquez sur l’icône de suppression (corbeille) d’une ligne et confirmez dans la boîte de dialogue. Cette action est irréversible.

:::note
Pour éviter qu’un arbre ne se retrouve sans personne capable de l’administrer, vous ne pouvez pas abaisser votre propre rôle en dessous de celui de propriétaire ni supprimer votre propre compte si vous êtes l’unique propriétaire ou administrateur de l’arbre. Attribuez d’abord le rôle de propriétaire à un autre utilisateur. Un administrateur peut néanmoins modifier ou supprimer le dernier propriétaire de l’arbre d’un autre utilisateur, puisqu’il peut en désigner un nouveau.
:::

## Exporter et importer des comptes utilisateurs

Ces boutons sont utiles lors de la [migration vers une autre instance de Gramps Web](../export/).

- **Exporter les détails des utilisateurs** (icône de téléchargement) – télécharge un fichier JSON contenant tous les comptes utilisateurs (sans les mots de passe, ceux-ci étant stockés sous forme chiffrée).
- **Importer des comptes utilisateurs** (icône d’ajout de groupe) – téléverse un fichier JSON précédemment exporté pour créer des comptes utilisateurs en masse. Tous les utilisateurs importés devront définir un nouveau mot de passe via le lien « Mot de passe oublié », car les mots de passe ne peuvent pas être transférés.

## Lien d’inscription (configuration multi-arbres uniquement)

Dans une configuration multi-arbres, le lien d’inscription pour les nouveaux utilisateurs est affiché en haut de la page de gestion des utilisateurs. Vous pouvez copier ce lien et le partager avec les personnes que vous souhaitez inviter à créer un compte sur votre arbre.

:::note
Dans une configuration à arbre unique, un lien générique « S’inscrire » figure sur la page de connexion ; le lien d’inscription propre à l’arbre n’est nécessaire que dans les installations multi-arbres.
:::

## Autorisations de conversation avec l’IA

Si la conversation avec l’IA a été activée sur le serveur, une liste déroulante en haut de la page vous permet de contrôler quels rôles utilisateurs sont autorisés à utiliser cette fonctionnalité :

- Tout le monde (y compris les invités)
- Membre et niveaux supérieurs
- Contributeur et niveaux supérieurs
- Éditeur et niveaux supérieurs
- Propriétaires et administrateurs uniquement
- Personne (désactiver la conversation pour tous les utilisateurs)
