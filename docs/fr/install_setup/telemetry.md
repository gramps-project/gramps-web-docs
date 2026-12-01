---
title: Télémétrie
description: Quelles données de télémétrie anonymisées un serveur Gramps Web envoie, pourquoi il les envoie et comment désactiver cette fonctionnalité.
---

À partir de la version 3.2.0 de l’API Gramps Web, Gramps Web envoie par défaut toutes les 24 heures des données de télémétrie entièrement anonymisées à un point d’accès d’analyse contrôlé par l’équipe Gramps Web. Cette page contient des informations sur les données de télémétrie collectées, leur utilisation et la manière de les désactiver si vous le souhaitez.

## Quelles données sont collectées ?

Les données de télémétrie sont une petite charge utile JSON de la forme suivante :

```json
{
  "server_uuid": "c04325bfa7ae4578bcf134ec8fc046a7",
  "tree_uuid": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
  "timestamp": 1701234567,
}
```

Comme vous pouvez le vérifier vous-même [dans le code source](https://github.com/gramps-project/gramps-web-api/blob/master/gramps_webapi/api/telemetry.py#L83-L87), les identifiants du serveur et de l’arbre sont uniques pour le serveur et l’arbre, mais ils ne contiennent aucune information permettant d’identifier une personne. Le `timestamp` correspond à l’heure actuelle sous la forme d’un horodatage Unix

## Pourquoi ces données sont-elles collectées ?

L’envoi d’un identifiant unique une fois par jour permet à l’équipe Gramps Web de suivre le nombre de serveurs uniques exécutant Gramps Web, ainsi que le nombre d’arbres uniques utilisés.

Cela est important pour comprendre l’impact sur les services externes utilisés par Gramps Web, tels que les tuiles cartographiques.

## Comment les données sont-elles collectées ?

Lorsqu’une requête est effectuée vers votre serveur d’API Gramps Web, celui-ci vérifie si des données de télémétrie ont été envoyées au cours des dernières 24 heures (en vérifiant une clé dans le cache local). Dans le cas contraire, la charge utile ci-dessus est envoyée à un point d’accès qui enregistre les données.

Le point d’accès de journalisation est hébergé sur Google Cloud Run et est directement déployé depuis un [dépôt open source](https://github.com/DavidMStraub/cloud-run-telemetry), afin que vous puissiez examiner le traitement des données.

## Que fera-t-on de ces données ?

Avant toute chose, aucune donnée autre que la charge utile anonymisée, qui pourrait hypothétiquement être collectée (comme l’adresse IP du serveur), ne sera utilisée par l’équipe Gramps Web.

Les identifiants anonymisés et l’horodatage collectés seront agrégés afin de produire des graphiques tels que :

- Nombre d’installations Gramps Web actives en fonction du temps
- Nombre d’arbres Gramps Web actifs en fonction du temps

Ces graphiques seront publiés sur le site de documentation de Gramps Web.

## Comment désactiver la télémétrie ?

Puisque les données statistiques sont utiles à l’équipe Gramps Web et que nous avons veillé à ce qu’aucune donnée permettant d’identifier une personne ne soit envoyée, **nous vous serions reconnaissants de ne pas désactiver la télémétrie !**

Néanmoins, Gramps Web vous laisse le contrôle total, et vous pouvez bien entendu choisir de désactiver cette fonctionnalité si vous le souhaitez.

Pour ce faire, définissez simplement l’option de configuration `DISABLE_TELEMETRY` sur `True` (par exemple en définissant la variable d’environnement `GRAMPSWEB_DISABLE_TELEMETRY` sur `true` &ndash; consultez la [documentation de configuration](../configuration/) pour plus de détails).
