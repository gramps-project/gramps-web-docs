---
title: Gérer les utilisateurs
description: Comment les propriétaires d’arbres invitent, affichent, modifient, suppriment et exportent les comptes utilisateurs, et définissent leurs rôles et leurs autorisations de chat IA dans Gramps Web.
---

L’interface de gestion des utilisateurs est accessible via **Paramètres > Gérer les utilisateurs** (l’icône utilisateur dans la barre d’application supérieure). Elle est uniquement disponible pour les utilisateurs ayant le rôle de propriétaire ou d’administrateur.

## Rôles des utilisateurs

Consultez [Système des utilisateurs](../../install_setup/users/) pour une description complète des rôles disponibles et de leurs autorisations. La principale différence entre les invités et les membres est que les invités ne peuvent pas voir les [enregistrements privés](../../user-guide/privacy/). Choisissez donc le rôle en fonction de ce que vous marquez comme privé.

## Afficher et filtrer les utilisateurs

Les comptes qui ne peuvent pas encore se connecter sont répertoriés séparément sous **Comptes en attente** : les utilisateurs *non confirmés* n’ont pas confirmé leur adresse e-mail, et les utilisateurs *désactivés* attendent que vous leur [attribuiez un rôle](#edit-a-user). La section n’est affichée que lorsque de tels comptes existent, et les filtres situés en dessous ne s’y appliquent pas.

**Méthodes de connexion associées** répertorie les fournisseurs externes (voir [Authentification OIDC](../../install_setup/oidc/)) qu’un utilisateur a associés. Cela n’indique pas si l’utilisateur peut également se connecter avec un mot de passe.

## Inviter des utilisateurs

Pour inviter une personne, cliquez sur **Ajouter un nouvel utilisateur**, choisissez son rôle et laissez **Envoyer un e-mail de bienvenue** coché. Elle reçoit un e-mail contenant un lien lui permettant de choisir son mot de passe, puis peut se connecter immédiatement. L’e-mail est rédigé dans la langue utilisée pour Gramps Web.

Si la personne figure dans votre arbre, sélectionnez-la dans la même boîte de dialogue (Gramps Web API 3.27 ou version ultérieure). Elle devient automatiquement la [Personne de référence](../../user-guide/first-login/) de l’utilisateur, de sorte que les relations et les graphiques sont relatifs à cette personne dès la première connexion. L’utilisateur peut toujours choisir une autre personne de référence sur chaque appareil.

Le lien contenu dans l’e-mail ne fonctionne qu’une seule fois et expire après sept jours, sauf si le serveur est [configuré](../../install_setup/configuration/#optional-settings) différemment. Pour en envoyer un nouveau, choisissez **Envoyer un e-mail de bienvenue** dans le menu ⋮ de la ligne de l’utilisateur.

Si vous ne voyez pas **Envoyer un e-mail de bienvenue** lors de l’ajout d’un utilisateur, deux raisons sont possibles :

- Le serveur n’est pas configuré pour [envoyer des e-mails](../../install_setup/configuration/), ou exécute une version de Gramps Web API antérieure à la 3.27. Dans les deux cas, saisissez vous-même un mot de passe pour le nouvel utilisateur et transmettez-le-lui.
- Le serveur autorise uniquement [l’authentification unique](../../install_setup/oidc/), et il n’y a donc aucun mot de passe à choisir.

### Permettre aux utilisateurs de s’inscrire eux-mêmes

Les utilisateurs peuvent également [s’inscrire](../../user-guide/registration/) eux-mêmes, mais ne peuvent se connecter qu’une fois que vous leur avez [attribué un rôle](#edit-a-user). Ils n’en sont pas informés lorsque vous le faites.

Dans une configuration comportant plusieurs arbres, ils ont besoin du lien de la section **Inscription** en haut de la page, qui est masquée lorsque l’inscription est désactivée pour l’arbre. Dans une configuration comportant un seul arbre, la page de connexion contient un lien d’inscription, sauf si l’administrateur du serveur a désactivé l’inscription.

## Modifier un utilisateur

Cliquez sur l’icône de modification (crayon) d’une ligne pour ouvrir la boîte de dialogue de modification. Vous pouvez modifier les éléments suivants de l’utilisateur :

- Nom complet
- Adresse e-mail
- Rôle

Il s’agit de la principale méthode pour **activer un nouvel utilisateur inscrit lui-même** : faites passer son rôle de *désactivé* à n’importe quel rôle actif (par exemple, membre ou éditeur).

Vous pouvez également choisir quelle personne de l’arbre correspond à l’utilisateur, ou la modifier (Gramps Web API 3.27 ou version ultérieure). Cette personne est sa [Personne de référence](../../user-guide/first-login/) jusqu’à ce qu’il en choisisse une autre. Les utilisateurs peuvent voir cette personne dans leurs paramètres, mais ne peuvent pas la modifier. Dans une configuration comportant plusieurs arbres, vous ne pouvez le faire que pour les utilisateurs de votre propre arbre.

Les adresses e-mail n’ont pas besoin d’être uniques (depuis Gramps Web API 3.22) : plusieurs comptes peuvent donc partager la même adresse.

La désactivation d’un utilisateur ou la modification de son mot de passe met fin à toutes ses sessions dans un délai de 15 minutes.

:::note
Les propriétaires ne peuvent pas modifier, changer le mot de passe de ni supprimer des utilisateurs ayant un rôle supérieur, tels que l’administrateur du site. Les utilisateurs ayant le même rôle, tels que deux propriétaires d’un arbre, peuvent gérer leurs comptes respectifs.
:::

## Fusionner deux utilisateurs

Si une personne possède deux comptes – par exemple, l’un créé par inscription autonome et l’autre par authentification unique –, un administrateur du site peut les fusionner avec **Fusionner dans…** dans le menu ⋮ du compte à supprimer (Gramps Web API 3.26 ou version ultérieure). Ce compte est supprimé, et ses méthodes de connexion ainsi que son historique des modifications sont transférés vers le compte conservé.

## Supprimer un utilisateur

Choisissez **Supprimer l’utilisateur** dans le menu ⋮ de la ligne de l’utilisateur, puis confirmez dans la boîte de dialogue. Cette action est irréversible.

:::note
Pour éviter qu’un arbre se retrouve sans personne capable de l’administrer, vous ne pouvez pas abaisser votre propre rôle en dessous de celui de propriétaire ni supprimer votre propre compte si vous êtes l’unique propriétaire ou administrateur de l’arbre. Attribuez d’abord le rôle de propriétaire à un autre utilisateur. Un administrateur peut tout de même modifier ou supprimer le dernier propriétaire de l’arbre d’un autre utilisateur, puisqu’il peut en nommer un nouveau.
:::

## Exporter et importer des comptes utilisateurs

Ces boutons sont utiles lorsque vous [migrez vers une autre instance de Gramps Web](../export/).

- **Exporter** – télécharge un fichier JSON contenant tous les comptes utilisateurs (sans les mots de passe, puisque ceux-ci sont stockés sous forme chiffrée).
- **Importer** – téléverse un fichier JSON précédemment exporté afin de créer des comptes utilisateurs en nombre. Tous les utilisateurs importés devront définir un nouveau mot de passe via le lien « Mot de passe oublié », car les mots de passe ne peuvent pas être transférés.

## Autorisations de chat IA

Si le chat IA a été activé sur le serveur, la section **Assistant** en haut de la page vous permet de contrôler quels rôles d’utilisateurs sont autorisés à utiliser la fonctionnalité de chat :

- Tout le monde (y compris les invités)
- Membres et niveaux supérieurs
- Contributeurs et niveaux supérieurs
- Éditeurs et niveaux supérieurs
- Propriétaires et administrateurs uniquement
- Personne (désactiver le chat pour tous les utilisateurs)
