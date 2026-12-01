---
title: Carte
description: Comment explorer les lieux de votre arbre généalogique sur la carte de Gramps Web, avec des cartes historiques, des superpositions personnalisées et un curseur temporel.
---

La page Carte affiche tous les lieux de votre arbre généalogique sous forme de marqueurs interactifs sur une carte géographique. Elle est accessible depuis la barre latérale.

## Marqueurs de lieux

Seuls les lieux dont les coordonnées GPS sont enregistrées dans la base de données Gramps sont affichés sur la carte. Les lieux sans coordonnées sont simplement omis. Les coordonnées GPS peuvent être définies sur la page de détails du lieu (modifiez le lieu et renseignez les champs de latitude et de longitude).

:::tip
Si plusieurs de vos lieux sont absents de la carte, ouvrez une page de détails de lieu et vérifiez si la latitude et la longitude sont définies. Vous pouvez ajouter ou corriger les coordonnées directement depuis la vue d’édition du lieu.
:::

Chaque lieu comportant des coordonnées est affiché sous forme de marqueur. Cliquer sur un marqueur ouvre une fiche récapitulative affichant le nom du lieu ainsi que les événements et les personnes qui lui sont associés. Cliquez sur le nom du lieu dans la fiche pour ouvrir la page complète de détails du lieu.

## Recherche

La zone de recherche située dans l’angle supérieur gauche de la carte effectue une recherche au fur et à mesure de votre saisie et regroupe les résultats sous trois rubriques :

- **Lieux** – lieux de votre arbre généalogique. En sélectionner un centre la carte sur celui-ci et met son marqueur en évidence.
- **Personnes** – personnes de votre arbre généalogique. En sélectionner une fait passer la carte dans le mode personne décrit [ci-dessous](#suivre-une-personne-sur-la-carte).
- **Externe** – lieux provenant d’[OpenStreetMap](https://www.openstreetmap.org/), partout dans le monde. En sélectionner un centre et zoome simplement la carte sur ce lieu ; cela ne filtre pas les lieux de votre arbre et ne les modifie pas.

Les résultats externes sont également utiles lorsque vous ajoutez des coordonnées à un lieu : vous pouvez rechercher le lieu ici afin de voir où il se trouve avant de saisir sa latitude et sa longitude.

## Suivre une personne sur la carte

Sélectionner une personne – depuis la zone de recherche de la carte ou à l’aide du bouton **Ouvrir sur la carte** sur la page de détails d’une personne – affiche les lieux associés aux événements de cette personne, y compris les événements de ses familles, tels que les mariages, reliés par des lignes dans l’ordre chronologique. De petites flèches le long de chaque ligne indiquent la direction du déplacement, afin que vous puissiez suivre la vie d’une personne, de sa naissance à son décès, sur la carte.

Les lieux affichés sur une page de détails de lieu disposent également d’un bouton **Ouvrir sur la carte**, qui ouvre la carte centrée sur ce lieu.

## Curseur temporel

Le curseur temporel situé en bas de la page filtre les marqueurs de lieux affichés en fonction de l’année des événements qui leur sont associés :

- Faites glisser la poignée pour sélectionner une année.
- Seuls les lieux associés à des événements compris dans la période sélectionnée sont affichés.
- Utilisez cette fonction pour retracer les lieux où vos ancêtres ont vécu à un moment donné de l’histoire.

## Couches de la carte

Un bouton de sélection des couches (icône de couches empilées, en bas à gauche) vous permet de choisir entre deux cartes de base. En dessous, il répertorie vos propres couches cartographiques sous « Vos cartes » (voir [Superpositions cartographiques personnalisées](#superpositions-cartographiques-personnalisées) et [Fichiers cartographiques des lieux](#fichiers-cartographiques-des-lieux)), ainsi que la couche [Bâtiments Wikidata](#bâtiments-wikidata) sous « Externe », chacune pouvant être activée ou désactivée.

Les libellés des deux cartes de base sont affichés dans la langue que vous avez sélectionnée dans Gramps Web lorsque les données cartographiques possèdent un nom dans cette langue, et dans le nom local dans le cas contraire.

### Carte de base

La couche par défaut, fournie par [OpenFreeMap](https://openfreemap.org) (style Liberty pour le mode clair, style sombre pour le mode sombre). Il s’agit d’une carte moderne à usage général, adaptée à la localisation des lieux.

### Carte historique

Remplace la carte de base par [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM), un projet communautaire qui cartographie le monde tel qu’il existait à différentes périodes – vous pouvez le considérer comme l’équivalent historique d’OpenStreetMap.

Lorsque la couche Carte historique est active, le curseur temporel filtre également les tuiles cartographiques elles-mêmes : OHM affiche la carte telle qu’elle apparaissait au cours de l’année sélectionnée. Les frontières, les noms de lieux et les éléments historiques sont donc affichés à la place de leurs équivalents modernes. Il devient ainsi possible de voir à la fois le lieu où se trouvait votre ancêtre et le contexte géographique et politique contemporain dans une seule vue.

:::note
La couverture d’OpenHistoricalMap varie selon les régions et les périodes. Les zones ou les époques ayant reçu peu de contributions peuvent présenter peu de détails historiques. Si vous remarquez des données historiques manquantes ou inexactes, envisagez de [contribuer à OpenHistoricalMap](https://www.openhistoricalmap.org) : il s’agit d’un projet communautaire ouvert que tout le monde peut modifier.
:::

## Superpositions cartographiques personnalisées

En plus des couches de base intégrées, vous pouvez transformer toute image de carte historique numérisée – stockée dans Gramps comme objet **Média** – en une superposition personnalisée positionnée sur la carte actuelle. Cette fonction est utile pour les numérisations d’anciens plans de ville, de cartes paroissiales ou de plans de propriétés que vous souhaitez comparer directement à la géographie moderne ou historique.

### Géoréférencer une image

1. Ouvrez l’objet média correspondant à l’image de carte numérisée et passez en mode édition.
2. Ouvrez l’onglet « Carte » et cliquez sur **Modifier les coordonnées**. Une boîte de dialogue de géoréférencement s’ouvre, avec l’image à côté d’une carte.
3. Cliquez sur **Sélectionner un point sur la carte**, puis cliquez sur l’emplacement de la carte auquel doit correspondre un point de l’image. L’image est placée sur la carte pour la première fois dès qu’un point est sélectionné.
4. Utilisez le curseur **Échelle** pour redimensionner l’image et le curseur **Opacité** pour voir la carte de base à travers celle-ci pendant son positionnement.
5. Cliquez sur **Aligner l’image**, puis cliquez à nouveau sur la carte pour déplacer l’image afin que le point épinglé soit parfaitement aligné.
6. Répétez les étapes de mise à l’échelle, de réglage de l’opacité et d’alignement jusqu’à ce que l’image corresponde à la géographie sous-jacente, puis enregistrez.

En arrière-plan, cela enregistre les coordonnées des angles de l’image dans un attribut `map:bounds` de l’objet média.

### Afficher les superpositions sur la page Carte

Une fois qu’un objet média a été géoréférencé de cette manière, il devient automatiquement disponible comme couche activable sur la page Carte. Ouvrez le sélecteur de couches (icône de couches empilées, en bas à gauche) pour afficher ou masquer chaque superposition indépendamment de la carte de base. Les superpositions sont répertoriées selon le titre de l’objet média.

Chaque superposition dispose d’un curseur d’opacité sous son nom, afin que vous puissiez voir la carte de base à travers celle-ci.

## Fichiers cartographiques des lieux

Des fichiers cartographiques peuvent être associés aux lieux en tant qu’objets média – par exemple les limites d’une paroisse, d’un district ou d’un domaine, ou encore un itinéraire. Les formats pris en charge sont KML (`.kml`), GeoJSON (`.geojson`) et GPX (`.gpx`).

Lorsque vous sélectionnez un lieu sur la carte, ses fichiers cartographiques sont dessinés par-dessus la carte, en utilisant les couleurs enregistrées dans le fichier lorsque celui-ci en contient. Cela fonctionne également pour les lieux sans coordonnées : la carte zoome alors sur la zone couverte par les fichiers. Tant que le lieu est sélectionné, ses fichiers sont répertoriés dans le sélecteur de couches sous « Vos cartes », où vous pouvez désactiver chacun d’eux.

Pour ajouter un fichier cartographique à un lieu, ajoutez-le à la galerie du lieu comme tout autre [fichier média](../media/).

## Bâtiments Wikidata

La couche « Bâtiments Wikidata » affiche les bâtiments enregistrés dans [Wikidata](https://www.wikidata.org/), tels que des églises, des fermes ou des maisons de ville. Elle est désactivée par défaut et peut être activée dans le sélecteur de couches sous « Externe ». Les bâtiments ne sont affichés que lorsque la carte est suffisamment zoomée. Lorsque le curseur temporel est actif, seuls les bâtiments qui existaient à la période sélectionnée sont affichés.

Cliquez sur un bâtiment pour afficher ses détails provenant de Wikidata, tels que sa date de construction ou de démolition, ses adresses, ses occupants et ses propriétaires.

### Enregistrer un bâtiment comme lieu

Les utilisateurs autorisés à ajouter des objets voient un bouton **Enregistrer comme lieu** dans les détails du bâtiment. Celui-ci ouvre le formulaire de création d’un nouveau lieu, prérempli avec le nom du bâtiment dans votre langue, un type de lieu (`Farm` pour les fermes, `Building` dans les autres cas), ses coordonnées et un lien vers l’élément Wikidata. Complétez le formulaire, par exemple en sélectionnant le lieu englobant, puis enregistrez-le.

Si un lieu de votre arbre se trouve au même emplacement que le bâtiment, le bouton affiche à la place **Ouvrir le lieu enregistré** et montre ce lieu.

:::note
L’administrateur du serveur peut supprimer la couche des bâtiments Wikidata à l’aide de l’option `mapWikidata` de la [configuration du frontend](../../install_setup/frontend-config/).
:::
