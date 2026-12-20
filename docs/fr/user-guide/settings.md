---
title: Paramètres utilisateur
description: Comment modifier votre propre compte, votre mot de passe, vos méthodes de connexion, votre langue, votre thème et vos préférences d’arbre généalogique dans Gramps Web, et obtenir un jeton API.
---

Les paramètres utilisateur sont accessibles via l’icône utilisateur dans la barre d’application supérieure, puis **Paramètres utilisateur**. La page est organisée en sections réductibles. Les modifications prennent effet immédiatement, sauf indication contraire.

:::note
Les modifications apportées aux paramètres utilisateur n’affectent que votre propre compte. Les paramètres qui affectent tous les utilisateurs de l’arbre sont gérés dans les [Paramètres d’administration](../../administration/settings/).
:::

## Compte

Contient les informations de votre profil, vos identifiants et les paramètres de sécurité de votre compte.

### Informations utilisateur

Affiche votre **nom d’utilisateur** et votre **rôle utilisateur** actuel (par exemple, Invité, Membre, Éditeur). Ces informations sont en lecture seule.

### Modifier l’adresse e-mail

Saisissez une nouvelle adresse e-mail et cliquez sur **Envoyer** pour mettre à jour l’adresse associée à votre compte. L’adresse e-mail est utilisée pour la réinitialisation du mot de passe et, si cette fonction est configurée, pour les notifications.

### Modifier le mot de passe

Saisissez votre mot de passe actuel et un nouveau mot de passe, puis cliquez sur **Envoyer**. Vous restez connecté sur l’appareil actuel, tandis que vos sessions sur les autres appareils et navigateurs prennent fin dans les 15 minutes. Si vous avez oublié votre mot de passe actuel, utilisez plutôt le lien **Mot de passe oublié** sur la page de connexion.

Cette section est masquée si le serveur n’autorise la connexion que par l’intermédiaire d’un fournisseur externe (voir [Authentification OIDC](../../install_setup/oidc/)).

### Méthodes de connexion associées

Si votre serveur propose l’authentification unique (voir [Authentification OIDC](../../install_setup/oidc/)), vous pouvez associer à votre compte Gramps Web un compte provenant d’un fournisseur, tel que Google ou le compte de connexion de votre organisation. Vous pourrez ensuite vous connecter avec ce fournisseur et accéder à votre compte existant, avec votre rôle et vos modifications. Cette section n’apparaît que lorsque l’authentification unique est activée et que le serveur prend en charge l’association (API Gramps Web 3.24 et versions ultérieures).

Pour associer un compte, cliquez sur **Associer avec** et sur le nom du fournisseur, connectez-vous auprès de celui-ci, puis vous serez redirigé vers vos paramètres. Si vous ne vous êtes pas connecté récemment, vous devrez d’abord vous reconnecter.

Un compte fournisseur ne peut être associé qu’à un seul compte Gramps Web. Si le message « Cette connexion est déjà associée à un autre compte » s’affiche, elle est associée ailleurs, par exemple à un compte créé lors de votre première connexion avec ce fournisseur. Un administrateur peut supprimer cet autre compte, après quoi vous pourrez associer le compte au vôtre.

Pour dissocier un compte, cliquez sur **Dissocier**. S’il s’agit de votre dernière méthode de connexion associée, vous devez également saisir votre mot de passe afin de pouvoir encore vous connecter par la suite. Si votre compte a été créé par authentification unique et que vous n’avez jamais défini de mot de passe, utilisez **Mot de passe oublié** sur la page de connexion pour en définir un d’abord (le serveur doit pour cela pouvoir envoyer des e-mails). Si le serveur n’autorise la connexion que par l’intermédiaire d’un fournisseur, le dernier compte associé ne peut pas être dissocié.

## Apparence

Contrôle les préférences d’affichage enregistrées sur votre appareil.

### Langue

Sélectionnez la langue de l’interface Gramps Web. Le paramètre de langue est enregistré dans le stockage local du navigateur et s’applique uniquement à l’appareil actuel.

### Thème

Choisissez entre :

- **Système** – suit la préférence clair/sombre du système d’exploitation (par défaut)
- **Clair** – utilise toujours le thème clair
- **Sombre** – utilise toujours le thème sombre

Le paramètre de thème est enregistré dans le stockage local du navigateur.

### Préférences de l’arbre généalogique

#### Vue par défaut de l’arbre généalogique

Définit le type de graphique qui s’ouvre par défaut lorsque vous accédez à la page [Arbre généalogique](../tree/). Les options sont Arbre des ancêtres, Arbre des descendants, Graphe en sablier, Graphe des relations, Graphique en éventail et Durées de vie.

Cette préférence est enregistrée dans le stockage local du navigateur.

## Outils de développement

### Jeton API

Copie votre jeton de session actuel dans le presse-papiers. Le jeton peut être utilisé pour s’authentifier directement auprès de l’API REST, par exemple dans l’interface utilisateur interactive Swagger fournie par votre instance Gramps Web à l’adresse `/api/swagger-ui`.

Cliquez sur **Lancer Swagger** pour ouvrir l’interface utilisateur Swagger dans un nouvel onglet, avec votre session déjà disponible.

:::note
Le jeton de session est de courte durée. Copiez-le immédiatement avant de l’utiliser dans Swagger, car il peut expirer.
:::
