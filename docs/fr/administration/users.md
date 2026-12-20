---
title: Gérer les utilisateurs
description: Comment les propriétaires d’arbres généalogiques consultent, ajoutent, modifient, suppriment et exportent les comptes utilisateurs, et définissent leurs rôles et autorisations de discussion avec l’IA dans Gramps Web.
---

L’interface de gestion des utilisateurs est accessible via **Paramètres > Gérer les utilisateurs** (l’icône utilisateur dans la barre d’application supérieure). Elle est uniquement disponible pour les utilisateurs ayant le rôle de propriétaire ou d’administrateur.

## Rôles des utilisateurs

Consultez [Système d’utilisateurs](../../install_setup/users/) pour obtenir une description complète des rôles disponibles et de leurs autorisations. La principale différence entre les invités et les membres est que les invités ne peuvent pas voir les [fiches privées](../../user-guide/privacy/). Choisissez donc le rôle en fonction de ce que vous marquez comme privé.

## Consulter et filtrer les utilisateurs

Les comptes qui ne peuvent pas encore se connecter sont répertoriés séparément sous **Comptes en attente** : les utilisateurs *non confirmés* n’ont pas confirmé leur adresse e-mail, et les utilisateurs *désactivés* attendent que vous leur [attribuiez un rôle](#edit-a-user). Cette section n’est affichée que lorsqu’il existe de tels comptes, et les filtres situés en dessous ne s’y appliquent pas.

**Méthodes de connexion associées** répertorie les fournisseurs externes (voir [Authentification OIDC](../../install_setup/oidc/)) qu’un utilisateur a associés à son compte. Cela n’indique pas si l’utilisateur peut également se connecter avec un mot de passe.

## Modifier un utilisateur

Cliquez sur l’icône de modification (crayon) d’une ligne pour ouvrir la boîte de dialogue de modification. Vous pouvez modifier les éléments suivants de l’utilisateur :

- Nom complet
- Adresse e-mail
- Rôle

Il s’agit de la principale méthode pour **activer un utilisateur qui vient de s’inscrire lui-même** : faites passer son rôle de *désactivé* à n’importe quel rôle actif (par exemple, membre ou éditeur).

La boîte de dialogue de modification permet également d’associer le compte à la personne de l’arbre qui l’utilise (Gramps Web API 3.27 ou version ultérieure). Si l’utilisateur n’a pas choisi de [personne d’accueil](../../user-guide/first-login/) sur un appareil, la personne associée est utilisée. Les utilisateurs peuvent voir cette association dans leurs paramètres, mais ne peuvent pas la modifier. Dans une configuration multi-arbres, seuls les utilisateurs de votre propre arbre peuvent être associés.

Si le lien figurant dans un e-mail de bienvenue (voir [ci-dessous](#add-a-user-manually)) a expiré, l’option **Envoyer un e-mail de bienvenue** de la boîte de dialogue de modification permet d’en envoyer un nouveau.

Les adresses e-mail n’ont pas besoin d’être uniques (depuis Gramps Web API 3.22) ; plusieurs comptes peuvent donc partager la même adresse.

La désactivation d’un utilisateur ou la modification de son mot de passe met fin à toutes ses sessions dans un délai de 15 minutes.

:::note
Les propriétaires ne peuvent pas modifier les utilisateurs ayant un rôle supérieur, tel que celui d’administrateur du site, ni modifier leur mot de passe ou les supprimer. Les utilisateurs ayant le même rôle, comme deux propriétaires d’un arbre, peuvent gérer leurs comptes respectifs.
:::

## Ajouter un utilisateur manuellement

Cliquez sur **Ajouter un nouvel utilisateur** pour créer un compte sans exiger d’inscription autonome.

Si le serveur peut [envoyer des e-mails](../../install_setup/configuration/) et utilise Gramps Web API 3.27 ou une version ultérieure, vous pouvez à la place laisser l’utilisateur définir son mot de passe : si l’option **Envoyer un e-mail de bienvenue** est cochée, l’utilisateur reçoit un e-mail contenant un lien lui permettant de le choisir.

## Fusionner deux utilisateurs

Si une personne possède deux comptes — par exemple, l’un issu d’une inscription autonome et l’autre d’une authentification unique — un administrateur du site peut les fusionner avec **Fusionner dans…** dans la boîte de dialogue de modification du compte à supprimer (Gramps Web API 3.26 ou version ultérieure). Ce compte est supprimé, et ses méthodes de connexion ainsi que son historique des modifications sont transférés vers le compte que vous conservez.

## Supprimer un utilisateur

Cliquez sur l’icône de suppression (corbeille) d’une ligne et confirmez dans la boîte de dialogue. Cette action est irréversible.

:::note
Pour éviter qu’un arbre se retrouve sans personne capable de l’administrer, vous ne pouvez pas réduire votre propre rôle à un niveau inférieur à celui de propriétaire ni supprimer votre propre compte si vous êtes l’unique propriétaire ou administrateur de l’arbre. Promouvez d’abord un autre utilisateur au rôle de propriétaire. Un administrateur peut tout de même modifier ou supprimer le dernier propriétaire de l’arbre d’un autre utilisateur, puisqu’il peut en désigner un nouveau.
:::

## Exporter et importer des comptes utilisateurs

Ces boutons sont utiles lorsque vous [migrez vers une autre instance de Gramps Web](../export/).

- **Exporter** – télécharge un fichier JSON contenant tous les comptes utilisateurs (sans les mots de passe, puisque ceux-ci sont stockés sous forme chiffrée).
- **Importer** – téléverse un fichier JSON exporté précédemment afin de créer des comptes utilisateurs en masse. Tous les utilisateurs importés devront définir un nouveau mot de passe via le lien « Mot de passe oublié », car les mots de passe ne peuvent pas être transférés.

## Lien d’inscription (configuration multi-arbres uniquement)

Dans une configuration multi-arbres, le lien d’inscription des nouveaux utilisateurs se trouve dans la section **Inscription**, en haut de la page de gestion des utilisateurs. Vous pouvez copier ce lien et le partager avec les personnes que vous souhaitez inviter à créer un compte sur votre arbre. La section est masquée lorsque l’inscription est désactivée pour l’arbre.

:::note
Dans une configuration à arbre unique, un lien générique « S’inscrire » se trouve sur la page de connexion ; le lien d’inscription propre à l’arbre est uniquement nécessaire dans les installations multi-arbres.
:::

## Autorisations de discussion avec l’IA

Si la discussion avec l’IA a été activée sur le serveur, la section **Assistant**, en haut de la page, vous permet de contrôler quels rôles d’utilisateur sont autorisés à utiliser cette fonctionnalité :

- Tout le monde (y compris les invités)
- Membre et niveaux supérieurs
- Contributeur et niveaux supérieurs
- Éditeur et niveaux supérieurs
- Propriétaires et administrateurs uniquement
- Personne (désactiver la discussion pour tous les utilisateurs)
