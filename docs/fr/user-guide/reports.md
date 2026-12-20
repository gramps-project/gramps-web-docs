---
title: Rapports
description: Comment générer des rapports imprimables, tels que des rapports ou des graphiques d’ancêtres et de descendants, à partir de votre arbre généalogique dans Gramps Web.
---

Un rapport est un document mis en forme et téléchargeable, généré à partir des données de votre arbre généalogique. Les rapports sont les mêmes modules d’extension que ceux disponibles dans Gramps Desktop – consultez la [page du wiki Gramps sur les rapports](https://gramps-project.org/wiki/index.php/Gramps_5.1_Wiki_Manual_-_Reports) pour une vue d’ensemble complète. L’interface web utilise le même moteur de rapports sur le serveur et transmet le fichier généré à votre navigateur.

Les rapports sont accessibles depuis la barre latérale.

## Catégories de rapports

La page Rapports répertorie tous les rapports disponibles, regroupés par catégorie :

- **Rapports textuels** – documents narratifs ou tabulaires tels que les listes d’ancêtres, les rapports de descendants et les calendriers d’anniversaires. Les formats de sortie comprennent PDF, ODT/OpenDocument, RTF, HTML et d’autres.
- **Rapports graphiques** – graphiques et diagrammes tels que les arbres d’ancêtres et les diagrammes en éventail. Les formats de sortie comprennent PDF, SVG, PNG et d’autres.
- **Arbres** – diagrammes d’arbres généalogiques.
- **Livres** – livres de rapports à plusieurs chapitres qui combinent plusieurs rapports textuels et graphiques en un seul document.
- **Pages web** – générateurs de sites web statiques qui produisent un ensemble complet de pages HTML à partir de votre arbre.

Les rapports affichés dépendent des modules d’extension de rapports Gramps installés sur le serveur.

## Exécuter un rapport

Cliquez sur un rapport pour ouvrir sa page d’options, qui affiche :

- **Description** – contenu du rapport
- **Auteur** et **Version** du module d’extension
- **Options** – paramètres spécifiques au rapport tels que la personne de départ, le nombre de générations, le format de sortie, le format de page et d’autres paramètres

Ajustez les options selon vos besoins, puis cliquez sur **Générer**. Le rapport est généré sur le serveur et le fichier obtenu est automatiquement téléchargé dans votre navigateur.

:::tip
La plupart des rapports utilisent par défaut la **personne de référence de la base de données** – la personne de référence définie dans la base de données Gramps, qui peut différer de votre propre personne de référence définie dans le navigateur. Si le rapport porte sur la mauvaise personne, modifiez l’option de personne dans les paramètres du rapport.
:::

:::note
Les images ne sont pas prises en charge dans les rapports.
:::
