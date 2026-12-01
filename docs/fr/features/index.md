---
title: Fonctionnalités
description: 'Présentation des fonctionnalités de Gramps Web : arbres généalogiques interactifs, cartes, chronologie, assistant IA, outils ADN, collaboration, rapports et exportation des données.'
---

Gramps Web est une application web de généalogie collaborative. Elle est basée sur [Gramps](https://gramps-project.org/), le logiciel de généalogie open source, et utilise les mêmes données. Vous pouvez l’exécuter sur votre propre serveur ou utiliser un fournisseur d’hébergement.

<a class="gw-button gw-button--primary" href="#demo">Essayer la démonstration</a> <a class="gw-button" href="../install_setup/setup/">Commencer</a>

## Explorez votre arbre généalogique
<img src="/features/screenshots/fan.png" alt="Roue généalogique montrant sept générations d’ancêtres" width="400" class="align-right" />

### Graphiques interactifs de l’arbre généalogique

Parcourez votre arbre généalogique sous forme d’arbre des ancêtres, d’arbre des descendants, de graphique en sablier, de graphique des relations ou de roue généalogique, avec des graphiques interactifs de haute qualité et un nombre configurable de générations.

Survolez une personne pour afficher une carte d’aperçu contenant ses faits principaux, puis accédez directement depuis le graphique à sa page détaillée.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Chronologie des événements familiaux entre les années 1940 et 1970" width="400" class="align-left" />

### Chronologie

Consultez tous les événements de votre arbre généalogique disposés sur une chronologie horizontale et zoomable. Faites défiler les siècles et zoomez, puis filtrez jusqu’à une seule personne – ou jusqu’à tous ses ancêtres ou descendants – ou jusqu’à tout ce qui s’est passé dans un lieu donné.

Consultez la page [Chronologie](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Carte de Londres avec un lieu sélectionné, affichant sa photo et ses événements" width="400" class="align-right" />

### Carte interactive

Affichez tous les lieux de votre arbre sur une carte interactive et interrogeable. Recherchez de nouveaux lieux directement sur OpenStreetMap lors de la création d’un lieu, représentez géographiquement les personnes de votre base de données et retracez la vie d’une personne en reliant ses événements par des lignes sur la carte.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="Londres sur la couche OpenHistoricalMap, avec le curseur temporel réglé sur 1707" width="400" class="align-left" />

### Cartes historiques

Transformez une carte historique stockée comme objet multimédia dans Gramps en une superposition de carte personnalisée.

Vous pouvez également basculer vers les cartes vectorielles historiques du projet [OpenHistoricalMap](https://www.openhistoricalmap.org/). Utilisez le curseur temporel pour parcourir l’évolution des lieux de votre histoire familiale et afficher les lieux où vos ancêtres ont vécu ou où des événements se sont produits.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Résultats de recherche pour "Albert" parmi les personnes, les événements et les médias" width="400" class="align-right" />

### Trouvez n’importe quoi

Le moteur de recherche en texte intégral couvre tous les types d’objets Gramps, y compris le contenu des notes textuelles, et prend en charge les caractères génériques ainsi que les opérateurs logiques.

Pour les requêtes précises, les vues en liste des objets proposent un mode de filtrage avancé basé sur le [langage de requête des objets Gramps](../user-guide/goql/), ainsi que des filtres rapides par texte, étiquette et confidentialité.

Depuis la page d’une personne, la fonction [Recherche externe](../user-guide/external-search/) ouvre une recherche préremplie sur FamilySearch, Ancestry, CompGen et d’autres sites – et vous pouvez en ajouter d’autres.

<div style="clear:both;"></div>

## Construisez et faites vos recherches
<img src="/features/screenshots/tree-edit.png" alt="Arbre des ancêtres en mode édition avec la boîte de dialogue permettant d’ajouter un membre de la famille" width="400" class="align-left" />

### Construisez votre arbre directement dans le graphique

Passez la vue de l’arbre en mode édition et développez votre arbre généalogique sans quitter le graphique. Chaque fiche de personne comporte un bouton **+** permettant d’ajouter un père, une mère, un enfant ou un conjoint – soit en associant une personne déjà présente dans votre base de données, soit en créant immédiatement une personne entièrement nouvelle. Chaque modification est enregistrée immédiatement.

Consultez la page [Modifier l’arbre généalogique](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="L’assistant IA lisant un acte de naissance et proposant de nouveaux enregistrements" width="400" class="align-right" />

### Assistant IA intégré

Posez des questions sur votre arbre généalogique dans votre propre langue et obtenez des réponses basées sur vos données.

L’assistant ne se contente pas d’effectuer des recherches : il interroge directement votre base de données à l’aide d’un ensemble d’outils, en filtrant les personnes, les événements, les familles et les lieux, et en calculant les relations entre les individus. Vous pouvez observer les outils qu’il utilise pendant qu’il élabore une réponse, et les questions plus longues s’exécutent comme des tâches en arrière-plan afin que vous puissiez vous éloigner puis revenir.

L’assistant est facultatif et doit être [configuré par l’administrateur du serveur](../install_setup/chat/) avec un fournisseur de modèles IA.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Navigateur de chromosomes affichant les segments d’ADN partagés de onze correspondances" width="400" class="align-left" />

### Correspondances ADN, navigateur de chromosomes et ADN-Y

Importez les données de correspondances ADN fournies par votre prestataire de tests ADN, stockez-les avec votre arbre généalogique et consultez vos correspondances dans un navigateur de chromosomes interactif.

Les données brutes de SNP du chromosome Y peuvent être utilisées pour déterminer l’[haplogroupe ADN-Y](../user-guide/y-dna/) le plus probable d’une personne et afficher ses ancêtres patrilinéaires dans l’arbre du chromosome Y humain, avec des estimations chronologiques. L’analyse s’effectue entièrement sur votre propre serveur – aucune donnée n’est envoyée à un tiers.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Peinture avec deux personnes étiquetées et les autres visages détectés entourés" width="400" class="align-right" />

### Étiquetez les personnes sur les photos grâce à la détection automatique des visages

Identifiez vos ancêtres sur d’anciennes photos de famille avec vos proches. Les visages sont détectés automatiquement, de sorte qu’il suffit de deux clics pour étiqueter une personne.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Liste de tâches de recherche avec leur statut, leur priorité et leurs étiquettes" width="400" class="align-left" />

### Application intégrée de gestion des tâches

Gramps Web comprend une application intégrée de gestion des tâches pour organiser et planifier vos recherches généalogiques. Attribuez à chaque tâche un statut, une priorité et des étiquettes, documentez votre progression dans une description au format texte enrichi et joignez les médias recueillis au cours de vos recherches.

Les tâches sont stockées comme des sources dans la base de données Gramps. Elles font donc partie de vos données généalogiques et peuvent également être consultées et modifiées dans Gramps Desktop.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Article de blog sur l’identification des personnes présentes sur une photographie de famille" width="400" class="align-right" />

### Blog de généalogie inclus

Résumez vos recherches sous forme d’articles de blog illustrés et partagez-les avec vos proches. Un éditeur dédié simplifie la rédaction d’un nouvel article. Toutes les données sont stockées dans la base de données Gramps.

<div style="clear:both;"></div>

## Travaillez ensemble
<img src="/features/screenshots/list.png" alt="Liste des personnes de l’arbre généalogique" width="400" class="align-left" />

### Niveaux de confidentialité et accès des utilisateurs

Vous pouvez [marquer des enregistrements comme privés](../user-guide/privacy/) – jusqu’à un seul nom, lien d’événement ou correspondance ADN – et contrôler quels utilisateurs sont autorisés à consulter les enregistrements privés. Les enregistrements privés sont filtrés au niveau de la base de données pour une sécurité maximale. Vous pouvez également contrôler ce que les utilisateurs peuvent ajouter et modifier.

Les utilisateurs peuvent se connecter avec un mot de passe ou par l’intermédiaire d’un fournisseur d’identité externe utilisant [OpenID Connect](../install_setup/oidc/) – Google et Microsoft sont pris en charge par défaut, ainsi que des fournisseurs personnalisés tels que Keycloak, Authentik et Authelia.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Une révision montrant les champs modifiés dans une fiche de personne" width="400" class="align-right" />

### Historique complet des révisions – avec annulation

Chaque modification de votre arbre généalogique est enregistrée. Parcourez l’historique complet, regroupé par transaction, examinez en détail n’importe quelle modification individuelle pour voir exactement quels champs ont été ajoutés, supprimés ou modifiés, et annulez une transaction si elle s’avère être une erreur. La page de chaque objet comporte également son propre onglet de révisions indiquant qui l’a modifié et quand.

Consultez la page [Historique des révisions](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Menu Outils de Gramps Desktop avec l’entrée Gramps Web Sync" width="300" class="align-left" />

### Intégration complète avec Gramps Desktop

Gramps Web utilise le même modèle de données et la même base de données que [Gramps Desktop](https://gramps-project.org/). Vous pouvez consulter et modifier tous les mêmes [types d’enregistrements](https://gramps-project.org/wiki/index.php/Gramps_Data_Model) : personnes, familles, événements, lieux, dépôts, sources, citations, objets multimédias et notes.

Avec le module complémentaire [Gramps Web Sync](../administration/sync/) pour Gramps Desktop, vous pouvez synchroniser vos données dans les deux sens et continuer à travailler côte à côte dans Gramps Desktop et Gramps Web.

<div style="clear:both;"></div>

## Rapports et exportation des données
<img src="/features/screenshots/report.png" alt="Rapport d’ancêtres généré au format PDF" width="400" class="align-right" />

### Générez des rapports imprimables

Gramps Web repose sur le même noyau que Gramps Desktop. Vous pouvez donc générer directement depuis le navigateur presque tous les [rapports](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports) pris en charge par l’application de bureau, notamment des graphiques de relations ou des rapports d’ouvrages au format PDF.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Page d’exportation avec la liste des formats de fichiers disponibles" width="300" class="align-left" />

### Aucune dépendance – importation et exportation des données

Importez des données dans différents formats, notamment Gramps XML et GEDCOM, et téléchargez vos données à tout moment – données de l’arbre généalogique, fichiers multimédias et comptes utilisateurs – pour effectuer des sauvegardes ou migrer vers un autre serveur.

Les importations peuvent être prévisualisées sous forme de simulation avant toute écriture, et une sauvegarde complète peut être restaurée dans l’arbre.

<div style="clear:both;"></div>

## Utilisez-le partout
<img src="/features/screenshots/mobile.png" alt="La même page de personne sur un ordinateur et sur un téléphone" width="400" class="align-right" />

### Fonctionne sur tous les appareils

Utilisez Gramps Web sur tout appareil doté d’un navigateur web : téléversez des photos, créez ou modifiez des enregistrements, ou montrez votre arbre généalogique à vos proches lors de la prochaine réunion de famille.

Gramps Web est une application web progressive : installez-la sur votre écran d’accueil ou votre bureau et elle se comporte comme une application native. Sur ordinateur, les [raccourcis clavier](../user-guide/shortcuts/) vous permettent d’accéder à toutes les fonctions en quelques touches – appuyez sur `?` pour tous les afficher.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Menu de sélection de la langue" width="300" class="align-left" />

### Entièrement internationalisé

Utilisez l’interface dans l’une des plus de 50 langues traduites par la communauté Gramps.

<div style="clear:both;"></div>

## Et bien plus encore

- **Notifications et tâches en arrière-plan** – les importations, exportations, rapports et reconstructions d’index s’exécutent en arrière-plan, avec la progression et les erreurs regroupées au même endroit
- **Étiquettes, favoris et historique** – organisez les objets avec des étiquettes aux couleurs personnalisées et retrouvez facilement ce sur quoi vous travailliez
- **Modification en masse** – sélectionnez plusieurs objets dans les vues en liste pour les supprimer en une seule fois ou fusionner les objets en double
- **Vues en liste personnalisables** – choisissez les colonnes à afficher et filtrez par texte, étiquette ou confidentialité
- **Reconnaissance de texte (OCR)** – extrayez le texte de documents numérisés dans votre galerie multimédia
- **Vérification des données** – vérifiez que votre arbre ne contient pas de dates invraisemblables ni d’autres problèmes de données
- **Calendriers** – saisissez des dates dans les calendriers grégorien, julien, hébraïque, républicain français, persan, islamique ou suédois
- **Personnalisez-le** – donnez à votre site son propre nom, ses couleurs de thème et le texte ainsi que l’image de sa page d’accueil

## Démonstration

Pour vous connecter à la démonstration, utilisez l’une des paires nom d’utilisateur/mot de passe suivantes. Chacune correspond à l’un des rôles utilisateur de Gramps Web.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

La démonstration est réinitialisée toutes les deux heures. Toute modification que vous apportez est donc temporaire.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Accéder à la connexion de la démonstration</a>

### Remerciements

La démonstration est aimablement prise en charge par DigitalOcean.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="Badge de recommandation DigitalOcean" /></a>
