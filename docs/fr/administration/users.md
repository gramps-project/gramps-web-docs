---
title: Gérer les utilisateurs
description: Comment les propriétaires d’arbres généalogiques affichent, ajoutent, modifient, suppriment et exportent des comptes utilisateur, et définissent leurs rôles et autorisations de discussion avec l’IA dans Gramps Web.
---

L’interface de gestion des utilisateurs est accessible via **Paramètres > Gérer les utilisateurs** (l’icône utilisateur dans la barre d’application supérieure). Elle est uniquement disponible pour les utilisateurs ayant le rôle de propriétaire ou d’administrateur.

## Rôles des utilisateurs

Consultez la page [Système utilisateur](../../install_setup/users/) pour obtenir une description complète des rôles disponibles et de leurs autorisations. La principale différence entre les invités et les membres est que les invités ne peuvent pas voir les [enregistrements privés](../../user-guide/privacy/). Choisissez donc le rôle en fonction de ce que vous marquez comme privé.

## Afficher et filtrer les utilisateurs

La page de gestion des utilisateurs affiche un tableau de tous les comptes utilisateur enregistrés, avec les colonnes suivantes :

- **Nom d’utilisateur** – le nom utilisé pour se connecter
- **Nom complet** – le nom affiché
- **E-mail** – l’adresse e-mail de l’utilisateur
- **Rôle** – le rôle attribué (Invité, Membre, Contributeur, Éditeur, Propriétaire ou Administrateur)
- **Source du compte** – soit « Mot de passe » (compte local), soit le nom d’un fournisseur d’identité externe (par exemple lors de l’utilisation d’OIDC)

Utilisez le champ de recherche et la liste déroulante des rôles en haut du tableau pour filtrer la liste. Cliquez sur le bouton d’effacement des filtres pour réinitialiser tous les filtres.

## Modifier un utilisateur

Cliquez sur l’icône de modification (crayon) d’une ligne pour ouvrir la boîte de dialogue de modification. Vous pouvez modifier les informations suivantes de l’utilisateur :

- Nom complet
- Adresse e-mail
- Rôle

Il s’agit de la principale façon d’**activer un utilisateur nouvellement inscrit** : faites passer son rôle de *désactivé* à n’importe quel rôle actif (par exemple Membre ou Éditeur).

Les adresses e-mail n’ont pas besoin d’être uniques (depuis Gramps Web API 3.22) ; plusieurs comptes peuvent donc partager la même adresse.

La désactivation d’un utilisateur ou la modification de son mot de passe met fin à toutes ses sessions dans un délai de 15 minutes.

:::note
Les propriétaires ne peuvent pas modifier les utilisateurs ayant un rôle supérieur, modifier leur mot de passe ou les supprimer, notamment l’administrateur du site. Les utilisateurs ayant le même rôle, comme deux propriétaires d’un arbre, peuvent se gérer mutuellement.
:::

## Ajouter un utilisateur manuellement

Cliquez sur l’icône **ajouter un utilisateur** (ajout d’une personne) au-dessus du tableau pour créer directement un nouveau compte utilisateur sans nécessiter d’inscription autonome. Saisissez le nom d’utilisateur, le nom complet, l’adresse e-mail, le mot de passe et le rôle dans la boîte de dialogue, puis cliquez sur **Enregistrer**.

## Supprimer un utilisateur

Cliquez sur l’icône de suppression (corbeille) d’une ligne et confirmez dans la boîte de dialogue. Cette action est irréversible.

:::note
Pour éviter qu’un arbre ne se retrouve sans personne capable de l’administrer, vous ne pouvez pas réduire votre propre rôle à un niveau inférieur à Propriétaire ni supprimer votre propre compte si vous êtes le seul Propriétaire ou Administrateur de l’arbre. Promouvez d’abord un autre utilisateur au rôle de Propriétaire. Un administrateur peut tout de même modifier ou supprimer le dernier propriétaire de l’arbre d’un autre utilisateur, puisqu’il peut en désigner un nouveau.
:::

## Exporter et importer des comptes utilisateur

Ces boutons sont utiles lorsque vous [migrez vers une autre instance de Gramps Web](../export/).

- **Exporter les informations des utilisateurs** (icône de téléchargement) – télécharge un fichier JSON contenant tous les comptes utilisateur (sans les mots de passe, car ceux-ci sont stockés sous forme chiffrée).
- **Importer des comptes utilisateur** (icône d’ajout de groupe) – téléverse un fichier JSON précédemment exporté afin de créer des comptes utilisateur en masse. Tous les utilisateurs importés devront définir un nouveau mot de passe via le lien « Mot de passe oublié », car les mots de passe ne peuvent pas être transférés.

## Lien d’inscription (configuration multi-arbres uniquement)

Dans une configuration multi-arbres, le lien d’inscription pour les nouveaux utilisateurs est affiché en haut de la page de gestion des utilisateurs. Vous pouvez copier ce lien et le partager avec les personnes que vous souhaitez inviter à créer un compte sur votre arbre.

:::note
Dans une configuration à arbre unique, un lien générique « S’inscrire » est disponible sur la page de connexion ; le lien d’inscription propre à un arbre n’est nécessaire que dans les installations multi-arbres.
:::

## Autorisations de discussion avec l’IA

Si la discussion avec l’IA a été activée sur le serveur, une liste déroulante en haut de la page vous permet de contrôler quels rôles utilisateur sont autorisés à utiliser cette fonctionnalité :

- Tout le monde (y compris les invités)
- Membre et niveaux supérieurs
- Contributeur et niveaux supérieurs
- Éditeur et niveaux supérieurs
- Propriétaires et administrateurs uniquement
- Personne (désactiver la discussion pour tous les utilisateurs)
