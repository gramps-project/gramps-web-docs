---
title: Synchroniser Gramps Web et Gramps Desktop
description: 'Comment maintenir Gramps Desktop et Gramps Web synchronisés avec l’addon Gramps Web Sync : installation, utilisation et dépannage.'
---

*Gramps Web Sync* est un addon pour Gramps qui synchronise la base de données Gramps de votre ordinateur avec Gramps Web, y compris les fichiers multimédias. Les modifications effectuées d’un côté sont reportées de l’autre, afin que vous puissiez travailler localement et sur le web sur le même arbre généalogique.

Comme tout outil de synchronisation, ce n’est pas une sauvegarde : si vous supprimez quelque chose d’un côté, il sera également supprimé de l’autre. Effectuez régulièrement des sauvegardes de votre arbre généalogique au format XML de Gramps.

## Installation

L’addon nécessite Gramps 6.0 fonctionnant avec Python 3.10 ou une version ultérieure. Il est disponible dans Gramps Desktop et peut être installé [de la manière habituelle](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Cette documentation décrit la dernière version de l’addon ; utilisez le gestionnaire d’addons de Gramps pour le mettre à jour si nécessaire.

Votre ordinateur et votre serveur doivent utiliser la même version de Gramps. La version suit le format `MAJOR.MINOR.PATCH`, et `MAJOR` et `MINOR` doivent correspondre. Consultez [Obtenir de l’aide](../../help/help/) pour savoir quelle version de Gramps votre serveur utilise.

### Exigences du serveur

L’addon vérifie deux éléments concernant votre serveur dès qu’il se connecte, avant qu’un quelconque élément soit téléchargé, et s’arrête avec un message si l’un d’eux n’est pas respecté :

- **Version 3.x de l’API Gramps Web.** Cette version de l’addon, pour Gramps 6.0, fonctionne avec l’API Gramps Web 3. Un serveur plus ancien doit être mis à jour ; un serveur exécutant une version *majeure* plus récente de l’API nécessite une version plus récente de Gramps, et non un addon plus récent, car chaque branche de versions de Gramps correspond à une version de l’API. Vous pouvez trouver la version de votre serveur sous *Paramètres ▸ Informations système* dans Gramps Web.
- **Une file de tâches en arrière-plan.** Les modifications sont appliquées sur le serveur comme une tâche en arrière-plan. Sans file de tâches, cette opération serait exécutée de manière synchrone et expirerait sur tout arbre généalogique réel.

Pour appliquer des modifications à la base de données distante, vous devez disposer d’un compte avec le rôle d’éditeur, de propriétaire ou d’administrateur.

### Rester connecté (facultatif)

Installez `keyring` (par ex. `sudo apt install python3-keyring` ou `sudo dnf install python3-keyring`) afin que l’addon puisse vous garder connecté ; consultez [Connexion](#connecting). Sur macOS, cela n’est pas nécessaire, car l’addon utilise le trousseau macOS. Si le trousseau ne peut pas être utilisé, l’addon vous en informe et continue sans lui : votre mot de passe vous sera simplement demandé à chaque fois.

Dans le paquet **Snap** de Gramps, le trousseau système est bloqué par le confinement jusqu’à ce que vous connectiez l’interface une fois. L’addon affiche cette commande lorsqu’il détecte la situation :

```bash
snap connect gramps:password-manager-service
```

Sur de nombreuses configurations de bureau Gnome, un [bug dans python keyring](https://github.com/jaraco/keyring/issues/496) signifie que vous devez créer le fichier de configuration `~/.config/python_keyring/keyringrc.cfg` avec le contenu suivant :

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Utilisation

L’addon est disponible dans Gramps sous *Outils ▸ Traitement de l’arbre généalogique ▸ Gramps&nbsp;Web&nbsp;Sync*. Après confirmation de la boîte de dialogue avertissant que l’historique d’annulation sera supprimé, la fenêtre de synchronisation s’ouvre. Aucune modification n’est appliquée à votre arbre local ni au serveur tant que vous ne l’avez pas explicitement confirmée.

Une barre située en haut de la fenêtre indique le nom de l’arbre généalogique avec lequel vous effectuez la synchronisation, le compte et l’adresse auxquels il appartient, ainsi que la date de sa dernière synchronisation. En bas, la version de l’addon et celle de l’API Web du serveur sont affichées, ce qui est utile pour signaler un problème.

### Connexion

Si vous avez déjà synchronisé cet arbre généalogique et êtes resté connecté, l’addon se connecte dès son ouverture et passe directement à la comparaison. Sinon, il vous demande l’URL de base de votre instance Gramps Web (exemple : `https://mygrampsweb.com/`), votre nom d’utilisateur et votre mot de passe.

L’URL et le nom d’utilisateur sont stockés en texte brut dans votre répertoire utilisateur Gramps. Si vous laissez **Rester connecté** coché, l’addon ne stocke pas votre mot de passe : il crée un jeton de synchronisation pour cet ordinateur, nommé « Gramps Web Sync on » suivi du nom de l’ordinateur, et le stocke dans votre gestionnaire de mots de passe système. Le jeton peut uniquement lire et modifier l’arbre généalogique, et non votre compte. Vous pouvez l’afficher et le révoquer dans Gramps Web sous [*Paramètres utilisateur ▸ Jetons d’accès*](../../user-guide/settings/), par exemple en cas de perte d’un ordinateur portable ; l’addon vous demandera alors à nouveau votre mot de passe. Une nouvelle connexion remplace le précédent jeton de cet ordinateur. Les serveurs antérieurs à l’API Gramps Web 3.23 ne disposent pas de jetons de synchronisation ; le mot de passe y est donc stocké à la place. Décocher **Rester connecté** supprime les informations stockées pour ce serveur. Si vous saisissez une adresse commençant par `http://` plutôt que `https://`, l’addon vous avertit pendant la saisie, car votre mot de passe serait envoyé en clair.

Chaque serveur avec lequel vous effectuez une synchronisation est stocké séparément, avec son propre enregistrement de la date de sa dernière synchronisation, afin que vous puissiez alterner entre deux serveurs sans perturber l’un ou l’autre. Chaque entrée indique également de quel arbre généalogique local elle a été synchronisée pour la dernière fois. L’addon ne se connecte automatiquement que si cet arbre correspond à celui que vous avez ouvert ; sinon, il affiche les détails de connexion et attend que vous appuyiez sur *Se connecter*.

Deux actions sont disponibles tant qu’aucune donnée n’est en cours d’écriture :

- **Changer de serveur…**, dans la barre supérieure, revient aux détails de connexion afin que vous puissiez associer cet arbre à un autre serveur. Cette action interrompt une comparaison en cours plutôt que de vous faire attendre qu’elle se termine.
- **Oublier ce serveur**, dans le volet de connexion, supprime l’adresse, le nom d’utilisateur et le jeton de synchronisation ou le mot de passe stockés, ainsi que l’enregistrement de la dernière synchronisation de cet arbre. La synchronisation suivante compare alors les deux arbres depuis le début. Le jeton de synchronisation reste valide sur le serveur jusqu’à ce que vous le révoquiez dans Gramps Web, sous *Paramètres utilisateur ▸ Jetons d’accès*.

### Examiner les modifications

L’addon compare les bases de données locale et distante et affiche les actions qu’il propose d’effectuer, regroupées selon la base de données qu’elles modifient :

```
▾ Sera modifié sur cet ordinateur (7 objets)
    ▾ Ajouter 3 objets
        Personne   Jean Dupont        I0123
    ▾ Mettre à jour 4 objets
        …
▾ Sera modifié sur le serveur (5 objets)
    …
```

Chaque ligne nomme l’objet, afin que vous puissiez savoir qui ou quoi est concerné, plutôt que de voir uniquement un identifiant Gramps. Si des suppressions sont prévues, une note au-dessus de la liste indique le nombre d’objets concernés et le côté sur lequel elles auront lieu.

Pour voir pourquoi un objet est répertorié comme mis à jour ou fusionné, sélectionnez-le. Un tableau situé sous la liste affiche les champs dans lesquels la version de cet ordinateur et celle du serveur diffèrent. Les valeurs longues y sont abrégées ; **Copier les différences** les copie intégralement, par exemple pour demander de l’aide sur le forum.

Appuyez sur **Appliquer** pour effectuer les opérations décrites dans la liste.

La fenêtre de synchronisation ne bloque pas le reste de Gramps ; vous pouvez donc continuer à travailler pendant que la liste est ouverte. Si vous modifiez entre-temps un objet concerné, l’addon le détecte lorsque vous appuyez sur Appliquer, s’arrête sans rien modifier et vous demande d’effectuer une nouvelle comparaison.

#### Mode de synchronisation

Le mode de synchronisation est sélectionné au-dessus de la liste des modifications. Le modifier reconstruit la liste, car le mode détermine ce que devient chaque différence.

- **Synchronisation bidirectionnelle** (par défaut) – les modifications des deux côtés sont combinées. Les objets modifiés aux deux endroits sont fusionnés. Si des objets différents portant le même identifiant Gramps ont été ajoutés des deux côtés, celui ajouté sur cet ordinateur reçoit un nouvel identifiant.
- **Réinitialiser le serveur pour qu’il corresponde à cet ordinateur** – le serveur est rendu identique à cet ordinateur. Tout ce qui a été modifié uniquement sur le serveur est ignoré.
- **Réinitialiser cet ordinateur pour qu’il corresponde au serveur** – cet ordinateur est rendu identique au serveur. Tout ce qui a été modifié uniquement ici est ignoré.

Le mode **fusion** disponible dans les versions antérieures à la 1.5 a été supprimé. Il ne différait de la synchronisation bidirectionnelle que par la restauration des objets supprimés d’un côté au lieu de propager la suppression. Si vous l’utilisiez, utilisez la synchronisation bidirectionnelle et restaurez depuis une sauvegarde tout ce que vous souhaitez conserver.

### Fichiers multimédias

Les fichiers multimédias sont traités dans le cadre de la même confirmation, et non lors d’une étape distincte. Si des fichiers doivent être transférés, une case à cocher située sous la liste propose de les déplacer :

```
[x] Transférer également 12 fichiers multimédias (4 à télécharger, 8 à envoyer)
```

Décochez-la pour synchroniser les modifications des objets sans toucher aux fichiers.

Les fichiers manquants des *deux* côtés sont répertoriés séparément, car aucune action n’est possible :

```
2 fichiers multimédias sont manquants des deux côtés et ne peuvent pas être transférés.
```

La synchronisation des fichiers multimédias présente deux limitations :

- Si un fichier local possède une somme de contrôle différente de celle stockée dans la base de données Gramps (cela peut arriver, par exemple, pour des fichiers Word modifiés après leur ajout à Gramps), l’envoi échoue avec un message d’erreur.
- L’outil ne vérifie pas l’intégrité de tous les fichiers locaux. Si un fichier existe à l’emplacement enregistré pour l’objet multimédia mais diffère du fichier présent sur le serveur, l’outil ne le détecte pas. Utilisez l’addon de vérification des fichiers multimédias pour trouver les fichiers dont les sommes de contrôle sont incorrectes.

### En cas d’échec d’une synchronisation

Si une synchronisation échoue en cours de route, par exemple en raison d’une déconnexion, l’addon indique ce qu’il avait déjà appliqué et propose **Réessayer**, ce qui reprend à l’étape qui a échoué plutôt que de recommencer. La copie téléchargée de l’arbre distant est conservée ; une nouvelle tentative ne la télécharge ni ne la compare une seconde fois.

Les détails techniques de l’échec sont disponibles derrière un volet dépliable *Détails*, avec un bouton permettant de les copier pour un rapport de bug.

## Dépannage

**Modifications inattendues.** Si l’addon propose un nombre alarmant de suppressions, vérifiez d’abord la barre supérieure : elle indique l’arbre généalogique du serveur dans lequel vous êtes sur le point d’écrire. Synchroniser un arbre avec un serveur contenant un *autre* arbre produit exactement ce symptôme.

Si de nombreux objets que vous n’avez pas modifiés sont répertoriés comme modifiés des deux côtés, [sélectionnez-en un](#reviewing-the-changes) pour voir ce qui diffère. La différence peut être difficile à repérer ailleurs, par exemple des identifiants Gramps dans un format différent (`N0850` d’un côté, `N00850` de l’autre) ou des caractères invisibles tels que des sauts de ligne. Si vous appliquez les modifications, les objets fusionnés conservent l’identifiant Gramps du serveur.

Sinon, les différences inattendues peuvent provenir d’incohérences dans l’une des bases de données ou d’horloges désynchronisées entre votre ordinateur et votre serveur. Vérifiez que les deux horloges sont correctement réglées (le fuseau horaire n’a pas d’importance, car l’outil utilise des horodatages Unix) et exécutez l’outil de vérification et de réparation sur votre base de données locale. En dernier recours, exportez votre base de données locale au format XML de Gramps et réimportez-la dans une nouvelle base de données vide. Cette opération est sans perte, mais garantit que toutes les données sont stockées de manière cohérente.

**Erreurs de fichiers multimédias.** Un échec de l’envoi est souvent causé par une différence entre la somme de contrôle du fichier sur le disque et celle de la base de données Gramps locale, ce qui se produit avec les fichiers modifiables tels que les documents bureautiques modifiés en dehors de Gramps. Utilisez l’addon de vérification des fichiers multimédias de Gramps pour corriger les sommes de contrôle.

**Erreurs d’autorisation.** Vérifiez le rôle de votre compte utilisateur Gramps Web : seuls les éditeurs, les propriétaires et les administrateurs peuvent appliquer des modifications à la base de données distante.

### Demander de l’aide

Si rien de ce qui précède ne vous aide, demandez de l’aide à la communauté en publiant un message dans la [catégorie Gramps Web du forum Gramps](https://gramps.discourse.group/c/gramps-web/28). Veuillez fournir :

- la version de l’addon Gramps Web Sync, affichée en bas de la fenêtre de synchronisation à côté de la version de l’API Web du serveur (et veuillez utiliser la dernière version publiée)
- la version de Gramps Desktop que vous utilisez
- les informations de version de Gramps Web, disponibles sous *Paramètres ▸ Informations système*
- tous les détails concernant votre installation de Gramps Web (auto-hébergée, Grampshub, ...)
- le résultat des journaux de votre serveur Gramps Web, si vous y avez accès (avec Docker : `docker compose logs --tail 100 grampsweb` et `docker compose logs --tail 100 grampsweb-celery`)

Si l’on vous demande un journal de débogage, démarrez Gramps [depuis la ligne de commande](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) avec la journalisation du débogage activée et reproduisez le problème :

```bash
gramps --debug grampswebsync
```

## Contexte : fonctionnement de l’addon

L’addon est conçu pour maintenir une base de données Gramps locale synchronisée avec une base de données Gramps Web distante, en permettant les modifications locales et distantes (édition collaborative).

Il **ne convient pas**

- pour effectuer une synchronisation avec une base de données qui n’est pas un dérivé direct (à partir d’une copie de base de données ou d’un export/import XML de Gramps) de la base de données locale,
- pour fusionner deux bases de données comportant un grand nombre de modifications des deux côtés nécessitant une intervention manuelle pour la fusion. Utilisez à cette fin l’excellent [outil de fusion des importations](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool).

Les principes de fonctionnement sont simples :

- Il compare les bases de données locale et distante.
- S’il existe des différences, il vérifie l’horodatage du dernier objet identique ; appelons-le **t**.
- Si un objet modifié plus récemment que **t** existe dans une base de données mais pas dans l’autre, il est synchronisé dans les deux (on suppose qu’il s’agit d’un nouvel objet).
- Si un objet modifié pour la dernière fois avant **t** est absent d’une base de données, il est supprimé des deux (on suppose qu’il s’agit d’un objet supprimé).
- Si un objet est différent mais n’a été modifié qu’après **t** dans une seule base de données, il est synchronisé avec l’autre (on suppose qu’il s’agit d’un objet modifié).
- Si un objet est différent mais a été modifié après **t** dans les deux bases de données, elles sont fusionnées (on suppose qu’il s’agit d’une modification conflictuelle).

L’heure de la dernière synchronisation réussie est également enregistrée, séparément pour chaque serveur, et utilisée comme **t** lorsqu’elle est plus récente que l’objet identique le plus récent.

Cet algorithme est simple et robuste, car il ne nécessite pas de suivre l’historique des synchronisations. Cependant, il fonctionne mieux lorsque vous *synchronisez fréquemment*.
