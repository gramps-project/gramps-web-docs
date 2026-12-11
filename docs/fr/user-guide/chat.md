---
title: Utiliser l’assistant IA
description: Comment poser des questions à l’assistant IA de Gramps Web sur votre arbre généalogique ou sur Gramps Web, et lui demander de proposer des modifications.
---

La vue **Assistant** de Gramps Web (si elle est activée dans votre installation) vous donne accès à un assistant IA qui répond aux questions sur votre arbre généalogique, ainsi que sur l’utilisation de Gramps Web.

:::caution
Comme avec tout assistant IA, les réponses peuvent être incorrectes. Utilisez les liens de la réponse pour vérifier les données sur lesquelles elle s’appuie.
:::

## Fonctionnement

L’assistant ne connaît pas votre arbre à l’avance. Pour répondre à une question, un grand modèle de langage recherche les données dont il a besoin, comme vous le feriez vous-même :

- il recherche dans l’arbre à l’aide de la [recherche en texte intégral](../search/),
- il filtre les personnes, les événements et les familles selon des critères tels que les noms, les dates, les lieux ou le nombre d’enfants,
- il trouve les ancêtres, les descendants et les autres proches d’une personne, ainsi que leur lien de parenté,
- il lit les fiches complètes des personnes, des familles, des événements, des lieux et des notes.

Il répond ensuite en se basant sur les données qu’il a trouvées, avec des liens vers celles-ci. Pendant qu’il travaille, les outils qu’il utilise sont affichés, afin que vous puissiez suivre son travail. Les questions qui prennent plus de temps s’exécutent en arrière-plan : vous pouvez naviguer ailleurs, puis revenir.

L’assistant répond aux questions sur votre famille uniquement à partir de votre arbre, et non à partir des connaissances générales du modèle de langage, même lorsqu’il s’agit de personnes connues. Si l’arbre ne contient pas une information, il vous le signale en mentionnant les informations associées qu’il a trouvées, par exemple dans une note. Il ne voit que les informations auxquelles vous êtes autorisé à accéder : les liens vers les données privées sont affichés sous forme de texte brut pour les utilisateurs qui ne peuvent pas les consulter.

Les questions complémentaires conservent le contexte des questions précédentes dans la même conversation. Vous pouvez donc demander « Et quand est-il mort ? » après avoir posé une question sur une personne.

## Ce que vous pouvez demander

- **Informations sur les personnes** : « Quand Mary Smith est-elle née ? » ou « Quels sont les noms des enfants de John Doe ? »
- **Liens de parenté** : « Qui sont les grands-parents de Jane Smith ? » ou « Quels descendants de Johann Meyer ont émigré en Amérique ? »
- **Recherches avec critères** : « Qui est né à Londres après 1850 ? », « Listez les mariages entre 1920 et 1950 » ou « Quels couples ont eu au moins cinq enfants ? »
- **Lieux** : « Quels événements ont eu lieu à Paris ? » ou « Qui est né au Danemark ? » Les lieux situés dans un lieu plus vaste sont inclus.
- **Notes** : « Que disent les notes sur la ferme de la famille Meyer ? »

Les questions qui nécessitent d’examiner l’ensemble de l’arbre en une seule fois, comme « Quel est le prénom le plus courant ? », fonctionnent moins bien, car l’assistant ne voit qu’un nombre limité de fiches par recherche.

## Questions sur Gramps Web

Vous pouvez également demander comment effectuer une action dans Gramps Web, par exemple « Comment fusionner deux personnes ? » ou « Comment rendre une personne privée ? ». Pour ces questions, l’assistant consulte cette documentation au lieu de votre arbre et fournit un lien vers la page sur laquelle sa réponse s’appuie. Il vous indique également si une fonctionnalité nécessite un rôle que vous n’avez pas ou doit être activée par l’administrateur du serveur. Cela fonctionne sauf si l’administrateur du serveur l’a désactivée.

## Poser des questions sur des images

Si l’administrateur du serveur l’a activée, l’invite comporte un bouton permettant de joindre des images. Vous pouvez également coller une image ou déposer des fichiers image sur l’invite. Jusqu’à quatre images peuvent être jointes à une question, par exemple la numérisation d’un registre paroissial pour demander : « Qui est mentionné dans cette entrée et se trouve-t-il dans mon arbre ? »

Les images sont envoyées uniquement avec la question à laquelle elles sont jointes. Les questions complémentaires peuvent faire référence à ce que l’assistant a dit à leur sujet, mais pas aux images elles-mêmes. Joignez-les donc à nouveau si nécessaire. Si votre arbre comporte une limite d’utilisation de l’IA, chaque image compte comme une question supplémentaire.

## Autoriser l’assistant à modifier votre arbre

Si l’administrateur du serveur l’a activée, les éditeurs, les propriétaires et les administrateurs peuvent demander à l’assistant de modifier l’arbre, par exemple « Ajoute un baptême le 3 mai 1802 à St. Mary’s pour Johann Meyer » ou « Corrige l’année de naissance d’Anna Smith : elle doit être 1871 ».

L’assistant ne modifie jamais quoi que ce soit de sa propre initiative. Il répond avec une carte **Modifications proposées** qui répertorie chaque fiche qu’il ajouterait, modifierait ou supprimerait, avec les anciennes valeurs barrées et les nouvelles valeurs mises en évidence. Rien ne se passe tant que vous n’avez pas cliqué sur **Appliquer**. Les modifications sont alors effectuées en une seule étape ; vous pouvez les annuler comme toute autre modification, depuis le message qui s’affiche ou dans l’[historique des révisions](../revisions/).

Vérifiez attentivement une proposition avant de l’appliquer, notamment que l’assistant a sélectionné la bonne personne et qu’il n’a pas ajouté une nouvelle fiche (comme un lieu ou une source) qui existe déjà dans votre arbre sous un nom légèrement différent. Si une proposition n’est pas tout à fait correcte, indiquez ce qu’il faut modifier et l’assistant fera une nouvelle proposition.

Une fois une proposition appliquée, les propositions précédentes de la même conversation ne peuvent plus être appliquées, car elles ont été générées pour l’état antérieur de l’arbre. Il en va de même si l’une des fiches concernées a été modifiée entre-temps.

## Conseils pour poser des questions

- **Nommez les personnes.** L’assistant ne sait pas qui vous êtes ni quelle est votre personne de référence. Au lieu de demander « ma grand-mère », demandez par exemple « la grand-mère d’Anna Smith (née en 1950) ». Vous pouvez également utiliser les identifiants Gramps, par exemple « les enfants de I0042 ».
- **Soyez précis** lorsque les noms sont courants : « Quand le John Smith né en 1850 à Boston s’est-il marié ? » est préférable à « Quand John Smith s’est-il marié ? »
- **Utilisez votre langue.** Vous pouvez poser vos questions dans votre propre langue et recevoir les réponses dans cette même langue.
- **Reformulez votre question** si une réponse semble incomplète, par exemple en indiquant le lieu ou la période qui vous intéressent.

:::tip
Veuillez partager avec la communauté votre expérience concernant les choses qui fonctionnent et celles qui ne fonctionnent pas.
:::
