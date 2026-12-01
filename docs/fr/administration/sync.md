---
title: Synchroniser Gramps Web et Gramps Desktop
description: 'Comment maintenir Gramps Desktop et Gramps Web synchronisés avec l’extension Gramps Web Sync : installation, utilisation et dépannage.'
---

*Gramps Web Sync* est une extension pour Gramps qui synchronise la base de données Gramps de votre ordinateur avec Gramps Web, y compris les fichiers multimédias. Les modifications effectuées d’un côté sont reportées de l’autre côté, afin que vous puissiez travailler localement et sur le Web avec le même arbre généalogique.

Comme tout outil de synchronisation, ce n’est pas une sauvegarde : si vous supprimez quelque chose d’un côté, il sera également supprimé de l’autre côté. Conservez des sauvegardes régulières de votre arbre généalogique au format XML de Gramps.

## Installation

L’extension nécessite Gramps 6.0 exécuté avec Python 3.10 ou une version ultérieure. Elle est disponible dans Gramps Desktop et peut être installée [de la manière habituelle](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Cette documentation décrit la dernière version de l’extension ; utilisez le gestionnaire d’extensions de Gramps pour la mettre à jour si nécessaire.

Votre ordinateur et votre serveur doivent exécuter la même version de Gramps. La version se présente sous la forme `MAJOR.MINOR.PATCH`, et `MAJOR` et `MINOR` doivent correspondre. Consultez [Obtenir de l’aide](../../help/help/) pour savoir comment connaître la version de Gramps exécutée par votre serveur.

### Configuration requise du serveur

L’extension vérifie deux éléments concernant votre serveur dès qu’elle s’y connecte, avant tout téléchargement, et s’arrête avec un message si l’un d’eux n’est pas respecté :

- **Version 3.x de l’API Gramps Web.** Cette version de l’extension, destinée à Gramps 6.0, fonctionne avec l’API Gramps Web 3. Un serveur plus ancien doit être mis à jour ; un serveur exécutant une version *majeure* plus récente de l’API nécessite une version plus récente de Gramps, et non une extension plus récente, car chaque branche de publication de Gramps correspond à une version d’API. Vous pouvez trouver la version de votre serveur sous *Paramètres ▸ Informations de version* dans Gramps Web.
- **Une file d’attente de tâches en arrière-plan.** Les modifications sont appliquées sur le serveur comme une tâche en arrière-plan. Sans file d’attente de tâches, cette opération serait exécutée de manière synchrone et expirerait pour tout arbre généalogique réel.

Pour appliquer des modifications à la base de données distante, vous devez disposer d’un compte avec le rôle d’éditeur, de propriétaire ou d’administrateur.

### Rester connecté (facultatif)

Installez `keyring` (par exemple, `sudo apt install python3-keyring` ou `sudo dnf install python3-keyring`) afin que l’extension puisse vous laisser connecté ; consultez [Connexion](#connecting). Si le gestionnaire de mots de passe ne peut pas être utilisé, l’extension vous l’indique et continue sans lui : vous devrez simplement saisir votre mot de passe à chaque fois.

Avec le paquet **Snap** de Gramps, le gestionnaire de mots de passe système est bloqué par le confinement jusqu’à ce que vous connectiez l’interface une fois. L’extension affiche cette commande lorsqu’elle détecte la situation :

```bash
snap connect gramps:password-manager-service
```

Sur de nombreuses configurations de bureau Gnome, un [bogue de python keyring](https://github.com/jaraco/keyring/issues/496) signifie que vous devez créer le fichier de configuration `~/.config/python_keyring/keyringrc.cfg` avec le contenu suivant :

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Utilisation

L’extension est disponible dans Gramps sous *Outils ▸ Traitement de l’arbre généalogique ▸ Gramps&nbsp;Web&nbsp;Sync*. Après confirmation de la boîte de dialogue avertissant que l’historique d’annulation sera supprimé, la fenêtre de synchronisation s’ouvre. Aucune modification n’est appliquée à votre arbre local ou au serveur tant que vous ne l’avez pas explicitement confirmée.

Une bande située en haut de la fenêtre indique l’arbre généalogique avec lequel vous effectuez la synchronisation, le compte et l’adresse auxquels il appartient, ainsi que la date de sa dernière synchronisation. En bas, la version de l’extension et celle de l’API Web du serveur sont affichées, ce qui est utile pour signaler un problème.

### Connexion

Si vous avez déjà synchronisé cet arbre généalogique et êtes resté connecté, l’extension se connecte dès son ouverture et passe directement à la comparaison. Sinon, elle vous demande l’URL de base de votre instance Gramps Web (exemple : `https://mygrampsweb.com/`), votre nom d’utilisateur et votre mot de passe.

L’URL et le nom d’utilisateur sont enregistrés en texte brut dans votre répertoire utilisateur Gramps. Si vous laissez **Rester connecté** coché, l’extension n’enregistre pas votre mot de passe : elle crée un jeton de synchronisation pour cet ordinateur, nommé « Gramps Web Sync on » suivi du nom de l’ordinateur, et l’enregistre dans votre gestionnaire de mots de passe système. Le jeton peut uniquement lire et modifier l’arbre généalogique, et non votre compte. Vous pouvez le consulter et le révoquer dans Gramps Web sous *Paramètres ▸ Jetons d’accès ▸ Synchronisation de bureau*, par exemple en cas de perte d’un ordinateur portable ; l’extension vous demandera alors à nouveau votre mot de passe. Une nouvelle connexion remplace le jeton précédent de cet ordinateur. Les serveurs antérieurs à Gramps Web API 3.23 ne disposent pas de jetons de synchronisation ; le mot de passe y est donc enregistré à la place. Décocher **Rester connecté** supprime les informations enregistrées pour ce serveur. Si vous saisissez une adresse commençant par `http://` plutôt que `https://`, l’extension vous avertit pendant la saisie, car votre mot de passe serait envoyé en clair.

Chaque serveur avec lequel vous effectuez une synchronisation est enregistré séparément, avec son propre enregistrement de la date de sa dernière synchronisation, afin que vous puissiez alterner entre deux serveurs sans perturber l’un ou l’autre. Chaque entrée indique également depuis quel arbre généalogique local elle a effectué sa dernière synchronisation. L’extension se connecte automatiquement uniquement lorsque cet arbre correspond à celui que vous avez ouvert ; sinon, elle affiche les informations de connexion et attend que vous appuyiez sur *Se connecter*.

Deux actions sont disponibles lorsqu’aucune donnée n’est en cours d’écriture :

- **Changer de serveur…**, dans la bande supérieure, revient aux informations de connexion afin que vous puissiez associer cet arbre à un autre serveur. Cette action interrompt une comparaison en cours au lieu de vous faire attendre sa fin.
- **Oublier ce serveur**, dans le volet de connexion, supprime l’adresse, le nom d’utilisateur et le jeton de synchronisation ou le mot de passe enregistrés, ainsi que l’enregistrement de la dernière synchronisation de cet arbre. La synchronisation suivante compare alors les deux arbres depuis le début. Le jeton de synchronisation reste valide sur le serveur jusqu’à ce que vous le révoquiez dans Gramps Web, sous *Paramètres ▸ Jetons d’accès ▸ Synchronisation de bureau*.

### Examiner les modifications

L’extension compare les bases de données locale et distante et affiche les actions qu’elle propose d’effectuer, regroupées selon la base de données qu’elles modifient :

```
▾ Sera modifié sur cet ordinateur (7 objets)
    ▾ Ajouter 3 objets
        Personne   Jean Dupont        I0123
    ▾ Mettre à jour 4 objets
        …
▾ Sera modifié sur le serveur (5 objets)
    …
```

Chaque ligne nomme l’objet, afin que vous puissiez savoir qui ou quoi est concerné au lieu de voir uniquement un identifiant Gramps. Si des suppressions sont prévues, une note au-dessus de la liste indique le nombre d’objets concernés et le côté sur lequel elles auront lieu.

Appuyez sur **Appliquer** pour effectuer les opérations décrites par la liste.

La fenêtre de synchronisation ne bloque pas le reste de Gramps ; vous pouvez donc continuer à travailler tandis que la liste est ouverte. Si vous modifiez entre-temps un objet concerné, l’extension le détecte lorsque vous appuyez sur Appliquer, s’arrête sans rien modifier et vous demande de comparer à nouveau.

#### Mode de synchronisation

Le mode de synchronisation est sélectionné au-dessus de la liste des modifications. Le modifier reconstruit la liste, car le mode détermine ce que devient chaque différence.

- **Synchronisation bidirectionnelle** (par défaut) : les modifications des deux côtés sont combinées. Les objets modifiés aux deux endroits sont fusionnés.
- **Réinitialiser le serveur pour qu’il corresponde à cet ordinateur** : le serveur est rendu conforme à cet ordinateur. Tout ce qui a été modifié uniquement sur le serveur est supprimé.
- **Réinitialiser cet ordinateur pour qu’il corresponde au serveur** : cet ordinateur est rendu conforme au serveur. Tout ce qui a été modifié uniquement ici est supprimé.

Le mode **fusion**, disponible dans les versions antérieures à la version 1.5, a été supprimé. Il ne différait de la synchronisation bidirectionnelle que par la restauration des objets supprimés d’un côté au lieu de propager la suppression. Si vous en dépendiez, utilisez la synchronisation bidirectionnelle et restaurez depuis une sauvegarde tout ce que vous souhaitez conserver.

### Fichiers multimédias

Les fichiers multimédias sont traités dans le cadre de la même confirmation, et non lors d’une étape distincte. Si des fichiers doivent être transférés, une case à cocher sous la liste propose de les déplacer :

```
[x] Transférer également 12 fichiers multimédias (4 à télécharger, 8 à téléverser)
```

Décochez-la pour synchroniser les modifications des objets sans toucher aux fichiers.

Les fichiers absents des *deux* côtés sont répertoriés séparément, car aucune action n’est possible dans leur cas :

```
2 fichiers multimédias sont absents des deux côtés et ne peuvent pas être transférés.
```

La synchronisation des fichiers multimédias comporte deux limitations :

- Si un fichier local possède une somme de contrôle différente de celle enregistrée dans la base de données Gramps (cela peut arriver, par exemple, pour des fichiers Word modifiés après avoir été ajoutés à Gramps), le téléversement échouera avec un message d’erreur.
- L’outil ne vérifie pas l’intégrité de tous les fichiers locaux. Si un fichier existe à l’emplacement enregistré pour l’objet multimédia mais diffère du fichier présent sur le serveur, l’outil ne le détectera pas. Utilisez l’extension de vérification des médias pour trouver les fichiers dont les sommes de contrôle sont incorrectes.

### En cas d’échec d’une synchronisation

Si une synchronisation échoue en cours de route, par exemple à cause d’une perte de connexion, l’extension indique ce qu’elle avait déjà appliqué et propose **Réessayer**, ce qui reprend à l’étape qui a échoué au lieu de recommencer depuis le début. La copie téléchargée de l’arbre distant est conservée ; une nouvelle tentative ne la télécharge donc pas et ne la compare pas une deuxième fois.

Les détails techniques de l’échec sont disponibles derrière un volet extensible *Détails*, avec un bouton permettant de les copier pour signaler un bogue.

## Dépannage

**Modifications inattendues.** Si l’extension propose un nombre alarmant de suppressions, vérifiez d’abord la bande supérieure : elle indique l’arbre généalogique du serveur vers lequel vous êtes sur le point d’écrire. Synchroniser un arbre avec un serveur contenant un *autre* arbre produit exactement ce symptôme.

Sinon, les différences inattendues peuvent provenir d’incohérences dans l’une des bases de données ou d’horloges désynchronisées entre votre ordinateur et votre serveur. Vérifiez que les deux horloges sont correctement réglées (le fuseau horaire n’a pas d’importance, car l’outil utilise des horodatages Unix) et exécutez l’outil de vérification et de réparation sur votre base de données locale. En dernier recours, exportez votre base de données locale au format XML de Gramps et réimportez-la dans une nouvelle base de données vide. Cette opération est sans perte, mais garantit que toutes les données sont enregistrées de manière cohérente.

**Erreurs de fichiers multimédias.** Un échec de téléversement est souvent dû à une différence entre la somme de contrôle du fichier sur le disque et celle enregistrée dans la base de données Gramps locale, ce qui se produit avec des fichiers modifiables tels que des documents bureautiques modifiés en dehors de Gramps. Utilisez l’extension de vérification des médias de Gramps pour corriger les sommes de contrôle.

**Erreurs d’autorisation.** Vérifiez le rôle de votre compte utilisateur Gramps Web : seuls les éditeurs, les propriétaires et les administrateurs peuvent appliquer des modifications à la base de données distante.

### Demander de l’aide

Si rien de ce qui précède ne vous aide, demandez de l’aide à la communauté en publiant un message dans la [catégorie Gramps Web du forum Gramps](https://gramps.discourse.group/c/gramps-web/28). Veuillez fournir :

- la version de l’extension Gramps Web Sync, affichée en bas de la fenêtre de synchronisation à côté de la version de l’API Web du serveur (et utilisez la dernière version publiée)
- la version de Gramps Desktop que vous utilisez
- les informations de version de Gramps Web, disponibles sous *Paramètres ▸ Informations de version*
- tout détail concernant votre installation de Gramps Web (auto-hébergée, Grampshub, ...)
- la sortie des journaux de votre serveur Gramps Web, si vous y avez accès (avec Docker : `docker compose logs --tail 100 grampsweb` et `docker compose logs --tail 100 grampsweb-celery`)

Si l’on vous demande un journal de débogage, démarrez Gramps [depuis la ligne de commande](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) avec la journalisation de débogage activée et reproduisez le problème :

```bash
gramps --debug grampswebsync
```

## Contexte : fonctionnement de l’extension

L’extension est conçue pour maintenir une base de données Gramps locale synchronisée avec une base de données Gramps Web distante, en permettant les modifications locales et distantes (édition collaborative).

Elle **ne convient pas**

- pour synchroniser une base de données qui n’est pas un dérivé direct (créé à partir d’une copie de base de données ou d’un export/import XML de Gramps) de la base de données locale ;
- pour fusionner deux bases de données comportant un grand nombre de modifications des deux côtés nécessitant une intervention manuelle pour la fusion. Utilisez pour cela l’excellent [outil de fusion des importations](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool).

Les principes de fonctionnement sont simples :

- Elle compare les bases de données locale et distante.
- S’il existe des différences, elle vérifie l’horodatage du dernier objet identique, que nous appellerons **t**.
- Si un objet modifié plus récemment que **t** existe dans une base de données mais pas dans l’autre, il est synchronisé dans les deux bases (en supposant qu’il s’agit d’un nouvel objet).
- Si un objet modifié pour la dernière fois avant **t** est absent d’une base de données, il est supprimé des deux bases (en supposant qu’il s’agit d’un objet supprimé).
- Si un objet est différent mais n’a été modifié après **t** que dans une seule base de données, il est synchronisé avec l’autre (en supposant qu’il s’agit d’un objet modifié).
- Si un objet est différent mais a été modifié après **t** dans les deux bases de données, elles sont fusionnées (en supposant qu’il s’agit d’une modification conflictuelle).

L’heure de la dernière synchronisation réussie est également enregistrée séparément pour chaque serveur et utilisée comme **t** lorsqu’elle est plus récente que celle du dernier objet identique.

Cet algorithme est simple et robuste, car il ne nécessite pas de suivre l’historique des synchronisations. Cependant, il fonctionne mieux lorsque vous *effectuez souvent des synchronisations*.
