---
title: Enregistrements privés
description: 'Fonctionnement des enregistrements privés dans Gramps Web : qui peut les voir, comment marquer des enregistrements comme privés et les points à garder à l’esprit.'
---

Tout enregistrement de l’arbre peut être marqué comme privé. Avec les [rôles des utilisateurs](../../install_setup/users/#user-roles), cela détermine qui voit quoi.

## Qui peut voir quoi

Gramps Web n’est jamais ouvert au public : seuls les utilisateurs disposant d’un compte peuvent voir quoi que ce soit. Dans Gramps, « public » signifie simplement « non privé », c’est-à-dire visible par tous les utilisateurs connectés de l’arbre.

| Rôle | Enregistrements publics | Enregistrements privés |
|---|---|---|
| Invité | voir | – |
| Membre | voir | voir |
| Contributeur | voir, ajouter | voir, ajouter |
| Éditeur, Propriétaire, Administrateur | voir, ajouter, modifier, supprimer | voir, ajouter, modifier, supprimer |

Pour les invités, les enregistrements privés n’existent pas : ils sont exclus des pages, des listes, des résultats de recherche, des graphiques, des rapports, des exportations et des réponses de l’assistant IA. Cette règle est appliquée au moment où le serveur lit la base de données, et non en masquant les éléments dans l’application ; un invité ne peut donc pas accéder aux données privées d’une autre manière non plus.

Les comptes qui n’ont pas encore été approuvés (après une [auto-inscription](../registration/)) ne peuvent pas se connecter du tout.

Ainsi, si des proches ou d’autres personnes disposant d’un compte invité ne doivent pas voir certaines informations, marquez-les comme privées. Si tous les utilisateurs d’un arbre peuvent tout voir, attribuez-leur le rôle de membre (ou un rôle supérieur) et il n’est pas nécessaire de marquer quoi que ce soit comme privé.

## Les personnes vivantes ne sont pas automatiquement privées

Rien n’est rendu privé automatiquement, pas même les personnes qui sont encore en vie. Les données des personnes vivantes sont visibles par les invités jusqu’à ce que vous les marquiez comme privées. Cela s’applique également aux arbres importés.

Pour rendre privées dans Gramps Web les personnes qui sont probablement encore en vie :

1. Dans la liste des personnes, ouvrez le [filtre avancé](../lists/#advanced-filter) et ajoutez la condition « Personnes probablement vivantes » (laissez la date vide pour utiliser la date du jour). Appliquez le filtre.
2. Cliquez sur **Sélectionner**, cochez la case dans l’en-tête et choisissez **Tout sélectionner**.
3. Choisissez l’action **Confidentialité** et marquez les enregistrements comme privés.

L’état « probablement vivant » est estimé à partir des dates de la personne et de ses proches. Les personnes pour lesquelles aucune date exploitable n’est disponible sont considérées comme vivantes. Vérifiez le résultat et gardez à l’esprit que l’estimation peut changer à mesure que vous ajoutez des données.

Marquer une personne comme privée masque la personne, mais pas ses événements, ses notes, ses médias ou ses familles ; voir ci-dessous. Gramps Desktop dispose de davantage d’outils pour définir en une seule fois la confidentialité de nombreux enregistrements associés, que vous pouvez utiliser avec le [module complémentaire Sync](../../administration/sync/).

Les personnes qui décèdent ultérieurement ne deviennent pas automatiquement publiques non plus. C’est à vous de décider si vous le souhaitez ; de nombreux chercheurs préfèrent conserver les informations recueillies privées pendant un certain temps.

## Comprendre les icônes de cadenas

Les utilisateurs qui peuvent voir les données privées voient un cadenas à côté des éléments privés. Il en existe deux types :

- **Cadenas plein** – l’enregistrement lui-même est privé. Sur la page d’une personne, par exemple, un cadenas plein à côté d’un événement signifie que l’événement est privé, et à côté d’un enfant que l’enfant est privé.
- **Cadenas contour** – seul le *lien* est privé, et non l’enregistrement vers lequel il mène. Par exemple, le lien d’une personne vers un événement peut être privé alors que l’événement lui-même est public. L’événement est alors masqué sur la page de cette personne, mais reste visible ailleurs, notamment sur les pages des autres participants ou dans la liste des événements.

Si l’enregistrement et son lien sont tous deux privés, le cadenas plein est affiché.

La même distinction s’applique aux enfants (l’enfant ou le lien de l’enfant vers la famille), aux associations, aux liens vers les dépôts d’une source et aux médias d’une galerie. Les noms, attributs, adresses et URL appartiennent à leur enregistrement et n’affichent que le cadenas plein.

## Rendre un élément privé

Vous devez disposer des droits de modification pour changer la confidentialité.

- **Un enregistrement entier** : ouvrez sa page, passez en mode modification et cliquez sur le bouton représentant un cadenas dans la barre d’outils.
- **Une partie d’un enregistrement** – un autre nom, un attribut, une adresse, une URL, une association, un lien vers un enfant ou un lien vers un dépôt : ouvrez la boîte de dialogue de modification de cet élément et activez le bouton **Privé**. Le nom principal ne possède pas ce bouton, car la personne apparaîtrait sinon comme « Privé ».
- **Un événement depuis la page d’une personne ou d’une famille** : la boîte de dialogue de modification de l’événement contient un bouton de confidentialité pour l’événement lui-même. Si l’événement est partagé avec d’autres personnes, il ne devient modifiable qu’après avoir choisi **Modifier pour tout le monde**, puisqu’il est privé pour toutes ces personnes.
- **Le lien d’une personne vers un événement** : sur la page de l’événement, ouvrez la ligne du participant en mode modification. Le bouton de confidentialité qui s’y trouve s’applique uniquement au lien de ce participant ; l’événement reste donc visible pour les autres participants.
- **Un objet média dans une galerie** : en mode modification, cliquez sur le cadenas dans le coin de la vignette.
- **Plusieurs enregistrements à la fois** : sélectionnez-les dans une liste et utilisez l’action **Confidentialité** ; voir [Listes](../lists/#tags-and-privacy).

Pour vérifier quels enregistrements d’une liste sont privés, activez la colonne **Confidentialité** dans le sélecteur de colonnes de la liste.

## Points à garder à l’esprit

- Rendre un enregistrement privé ne rend pas privés les enregistrements vers lesquels il pointe. Si une personne est privée, ses événements, les familles auxquelles elle appartient et les notes qui lui sont associées restent visibles, sauf s’ils sont eux-mêmes privés. Utilisez le filtre avancé ou la colonne **Confidentialité** pour vérifier les enregistrements associés.
- Rendre une famille ou un événement privé le masque, mais ne masque pas les personnes qui y figurent.
- Les [correspondances ADN et données Y-ADN](../dna-matches/#private-matches) disposent de leur propre bouton **Privé** dans leurs boîtes de dialogue.
- Les exportations et les archives de médias créées par un utilisateur qui ne peut pas voir les données privées ne contiennent aucun enregistrement ni fichier privé.
- La confidentialité est une fonctionnalité de Gramps : les enregistrements marqués comme privés dans Gramps Desktop sont également privés dans Gramps Web, et inversement.
