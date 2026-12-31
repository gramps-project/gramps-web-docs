---
title: Inscription
description: Comment inscrire un nouveau compte utilisateur sur une instance Gramps Web et le faire activer par le propriétaire de l’arbre.
---

Dans une installation à arbre unique, n’importe qui peut créer un nouveau compte sur une instance Gramps Web, mais celui-ci devra être activé manuellement par un propriétaire du site avant de pouvoir être utilisé pour se connecter.

Dans une installation multi-arbres, les utilisateurs ont également besoin de l’ID de l’arbre pour s’inscrire ; en pratique, cela signifie qu’ils peuvent s’inscrire à l’aide d’un lien d’inscription partagé par le propriétaire de l’arbre.

## 1. Trouver le formulaire d’inscription

Sur le formulaire de connexion de la page d’accueil de Gramps Web, un lien « Inscrire un nouveau compte » est généralement présent.

Si ce lien est absent, soit l’inscription est désactivée sur ce serveur, soit il s’agit d’une installation multi-arbres de Gramps Web. Dans les deux cas, contactez le propriétaire de l’arbre, qui peut créer un compte pour vous ou vous envoyer un lien d’inscription.

Si le serveur prend en charge la connexion avec un compte externe (tel que Google, Microsoft ou le système d’authentification unique de votre organisation), la page d’inscription propose également ces options. En choisir une crée votre compte sans mot de passe et sans la confirmation par e-mail décrite ci-dessous. À moins que le serveur n’attribue automatiquement les rôles, le compte doit toujours être activé par le propriétaire de l’arbre (étape 4).

Le propriétaire de l’arbre peut trouver et copier le lien d’inscription sous [Paramètres > Gérer les utilisateurs](../../administration/users/#let-people-register-themselves).

## 2. Envoyer le formulaire d’inscription

Le formulaire d’inscription comporte quatre champs obligatoires : nom d’utilisateur, mot de passe, adresse e-mail et nom complet. Une fois les quatre champs remplis, cliquez sur « envoyer » pour commencer le processus d’inscription.


## 3. Confirmer l’adresse e-mail

Après l’envoi du formulaire, un e-mail automatique sera envoyé à l’adresse e-mail fournie. Il contiendra un lien de confirmation de l’adresse e-mail. En cliquant dessus, vous ouvrirez une page de confirmation.

Si l’e-mail de confirmation n’arrive pas (et que vous avez vérifié votre dossier de courrier indésirable), il est possible que la messagerie n’ait pas été correctement configurée par l’administrateur du serveur Gramps Web.

## 4. Activer le compte

Une fois l’adresse e-mail confirmée, le propriétaire de l’arbre recevra une notification par e-mail et pourra activer le nouveau compte utilisateur sous **Paramètres > Gérer les utilisateurs**, où celui-ci figure sous **Comptes en attente**, en faisant passer le rôle utilisateur de « désactivé » à l’un des [autres rôles](../../install_setup/users/).

Notez que le nouvel utilisateur *ne recevra pas* de notification automatique l’informant que son compte a été activé. Il est donc conseillé à l’administrateur de l’en informer personnellement.
