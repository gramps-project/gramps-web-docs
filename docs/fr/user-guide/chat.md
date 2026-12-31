---
title: Utiliser l’assistant IA
description: Comment poser des questions à l’assistant IA de Gramps Web sur votre arbre généalogique ou sur Gramps Web, et lui demander de proposer des modifications.
---

La vue **Assistant** de Gramps Web (si elle est activée dans votre installation) vous donne accès à un assistant IA qui répond aux questions sur votre arbre généalogique – ainsi que sur l’utilisation de Gramps Web.

:::caution
Comme avec tout assistant IA, les réponses peuvent être incorrectes. Utilisez les liens dans la réponse pour vérifier les fiches sur lesquelles elle s’appuie.
:::

## Fonctionnement

L’assistant ne connaît pas votre arbre à l’avance. Pour répondre à une question, un grand modèle de langage recherche les fiches dont il a besoin, comme vous le feriez vous-même :

- il recherche dans l’arbre avec la [recherche en texte intégral](../search/),
- il filtre les personnes, les événements et les familles selon des critères tels que les noms, les dates, les lieux ou le nombre d’enfants,
- il trouve les ancêtres, les descendants et les autres membres de la famille d’une personne, avec leur lien de parenté,
- il lit les fiches complètes des personnes, des familles, des événements, des lieux et des notes.

Il répond ensuite en se basant sur les fiches qu’il a trouvées, avec des liens vers celles-ci. Pendant qu’il travaille, les outils qu’il utilise sont affichés, afin que vous puissiez suivre son fonctionnement. Les questions qui prennent plus de temps sont exécutées en arrière-plan – vous pouvez naviguer ailleurs et revenir ensuite.

L’assistant répond aux questions sur votre famille uniquement à partir de votre arbre, et non à partir des connaissances générales du modèle de langage – même lorsqu’il s’agit de personnes connues. Si l’arbre n’enregistre pas une information, il vous le dit en mentionnant les informations connexes qu’il a trouvées, par exemple dans une note. Il ne voit que ce que vous êtes autorisé à voir : les liens vers les fiches privées sont affichés en texte brut pour les utilisateurs qui ne peuvent pas les consulter.

Les questions complémentaires conservent le contexte des questions précédentes dans la même conversation ; vous pouvez donc demander « Et quand est-il mort ? » après avoir posé une question sur une personne.

## Questions que vous pouvez poser

- **Faits concernant des personnes** : « Quand Mary Smith est-elle née ? » ou « Quels sont les noms des enfants de John Doe ? »
- **Membres de la famille** : « Qui sont les grands-parents de Jane Smith ? » ou « Quels descendants de Johann Meyer ont émigré en Amérique ? »
- **Recherches avec critères** : « Qui est né à Londres après 1850 ? », « Listez les mariages entre 1920 et 1950 » ou « Quels couples ont eu cinq enfants ou plus ? »
- **Lieux** : « Quels événements ont eu lieu à Paris ? » ou « Qui est né au Danemark ? » – les lieux situés dans un lieu plus vaste sont inclus.
- **Notes** : « Que disent les notes au sujet de la ferme de la famille Meyer ? »

Les questions qui nécessitent d’examiner l’ensemble de l’arbre en une seule fois, telles que « Quel est le prénom le plus courant ? », donnent de moins bons résultats, car l’assistant ne voit qu’un nombre limité de fiches par recherche.

## Questions sur Gramps Web

Vous pouvez également demander comment effectuer une action dans Gramps Web, par exemple « Comment fusionner deux personnes ? » ou « Comment rendre une personne privée ? ». Pour ce type de questions, l’assistant consulte cette documentation au lieu de votre arbre et fournit un lien vers la page sur laquelle sa réponse s’appuie. Il vous indique également si une fonctionnalité nécessite un rôle que vous n’avez pas ou doit être activée par l’administrateur du serveur. Cela fonctionne tant que l’administrateur du serveur ne l’a pas désactivée.

## Poser des questions sur des images

Si l’administrateur du serveur l’a activée, l’invite comporte un bouton permettant de joindre des images. Vous pouvez également coller une image ou déposer des fichiers image dans l’invite. Jusqu’à quatre images peuvent être jointes à une question, par exemple le scan d’un registre paroissial pour demander « Qui est mentionné dans cette entrée et ces personnes figurent-elles dans mon arbre ? »

Les images sont envoyées uniquement avec la question à laquelle elles sont jointes. Les questions complémentaires peuvent faire référence à ce que l’assistant a dit à leur sujet, mais pas aux images elles-mêmes ; joignez-les à nouveau si nécessaire. Si votre arbre est soumis à une limite d’utilisation de l’IA, chaque image compte comme une question supplémentaire.

## Autoriser l’assistant à modifier votre arbre

Si l’administrateur du serveur l’a activée, les éditeurs, les propriétaires et les administrateurs peuvent demander à l’assistant de modifier l’arbre, par exemple « Ajoute un baptême le 3 mai 1802 à St. Mary's pour Johann Meyer » ou « Corrige l’année de naissance d’Anna Smith : elle doit être 1871 ».

L’assistant ne modifie jamais rien de lui-même. Il répond avec une carte **Modifications proposées** qui répertorie chaque fiche qu’il ajouterait, modifierait ou supprimerait, avec les anciennes valeurs barrées et les nouvelles valeurs mises en évidence. Rien ne se passe tant que vous n’avez pas cliqué sur **Appliquer**. Les modifications sont alors effectuées en une seule étape ; vous pouvez les annuler comme toute autre modification, depuis le message qui s’affiche ou dans l’[historique des révisions](../revisions/).

Vérifiez attentivement une proposition avant de l’appliquer – notamment que l’assistant a sélectionné la bonne personne et qu’il n’a pas ajouté une nouvelle fiche (telle qu’un lieu ou une source) qui existe déjà dans votre arbre sous un nom légèrement différent. Si une proposition n’est pas tout à fait correcte, indiquez ce qu’il faut modifier et l’assistant proposera à nouveau des changements.

Une fois une proposition appliquée, les propositions précédentes de la même conversation ne peuvent plus être appliquées, car elles ont été établies pour l’état antérieur de l’arbre. Il en va de même si l’une des fiches concernées a été modifiée entre-temps.

## Conseils pour poser des questions

- **Nommez les personnes.** Vous pouvez poser une question sur « ma grand-mère » si le propriétaire de l’arbre a [associé votre compte à une personne](../../administration/users/#edit-a-user) de l’arbre (Gramps Web API 3.27 ou version ultérieure). Sinon, l’assistant ne sait pas qui vous êtes, même si vous avez choisi une personne d’accueil ; demandez donc « la grand-mère d’Anna Smith (née en 1950) ». Vous pouvez également utiliser les identifiants Gramps, par exemple « les enfants de I0042 ».
- **Soyez précis** lorsque les noms sont courants : « Quand l’époux de John Smith, né à Boston en 1850, s’est-il marié ? » est préférable à « Quand John Smith s’est-il marié ? »
- **Utilisez votre langue.** Vous pouvez poser vos questions dans votre propre langue et recevoir les réponses dans cette même langue.
- **Reformulez votre question** si une réponse semble incomplète – par exemple en indiquant le lieu ou la période qui vous intéressent.

:::tip
Partagez votre expérience concernant les éléments qui fonctionnent et ceux qui ne fonctionnent pas avec la communauté.
:::
