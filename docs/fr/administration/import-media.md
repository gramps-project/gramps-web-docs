---
title: Importer des fichiers multimédias
description: Comment téléverser les fichiers multimédias d’un arbre généalogique importé vers Gramps Web sous forme de fichier ZIP, et comment les fichiers sont associés aux objets multimédias.
---

Si vous avez [importé un arbre généalogique](../import/) et que vous devez téléverser les fichiers multimédias correspondants, utilisez **Importer des fichiers multimédias** sur la [page d’importation](../import/), sous l’importation de l’arbre généalogique. Cette fonction attend un fichier ZIP contenant les fichiers multimédias manquants. Le téléversement n’est possible qu’une fois que l’arbre contient des objets multimédias, car les fichiers sont associés à des objets multimédias existants : un fichier d’arbre généalogique fait uniquement référence à ses fichiers multimédias ; vous devez donc commencer par l’importer.

Les fichiers sont associés aux objets multimédias de votre arbre de l’une des deux manières suivantes :

- **Par somme de contrôle.** Pour les objets multimédias qui possèdent une somme de contrôle — comme c’est le cas pour les arbres importés depuis Gramps Desktop — le fichier dont la somme de contrôle correspond est utilisé, quel que soit son nom ou la structure des dossiers dans le fichier ZIP. Cela ne fonctionne que si les sommes de contrôle de la base de données Gramps sont correctes, ce que garantit l’exécution de l’outil de vérification et de réparation.
- **Par chemin ou nom de fichier.** Les objets multimédias sans somme de contrôle — ce qui est habituel après une importation GEDCOM — sont associés à partir du chemin relatif stocké dans l’objet multimédia. Si aucun fichier du fichier ZIP ne possède ce chemin, ils sont associés uniquement par nom de fichier, sans tenir compte des majuscules et des minuscules (depuis Gramps Web API 3.26). Cela fonctionne également pour les chemins absolus provenant d’autres programmes, tels que `C:\Users\...\Family\grandpa.jpg`, ce qui vous permet de placer simplement tous les fichiers dans le fichier ZIP. Un nom de fichier n’est utilisé que s’il est unique, à la fois dans le fichier ZIP et parmi les objets multimédias qui ne possèdent pas encore de fichier.

Après le téléversement, le résultat indique pour combien d’objets multimédias un fichier a été trouvé et répertorie ceux pour lesquels le fichier ZIP ne contenait aucun fichier, avec leur identifiant Gramps et leur chemin enregistré. Utilisez cette liste pour trouver les fichiers manquants, puis téléversez un autre fichier ZIP contenant uniquement ces fichiers ; les fichiers déjà présents sur le serveur ne sont pas affectés.

Si plusieurs objets multimédias portent le même nom de fichier dans des dossiers différents, l’association par nom de fichier ne fonctionne pas pour eux. Vous pouvez soit recréer dans le fichier ZIP la structure des dossiers correspondant aux chemins enregistrés, soit tout importer d’abord dans Gramps Desktop, qui offre davantage d’options pour associer des fichiers multimédias existants à un arbre importé, puis passer à Gramps Web comme décrit dans [Depuis Gramps Desktop](../import/#coming-from-gramps-desktop).

## État des fichiers multimédias

La section **Données** des [paramètres d’administration](../settings/) affiche :

- Le nombre total d’objets multimédias dans l’arbre et indique si certains n’ont pas de somme de contrôle
- Le nombre d’objets multimédias dont le fichier associé est absent du serveur

Une coche verte indique que tout est en ordre. Si des problèmes sont détectés, des liens vers les objets concernés sont affichés. Les sommes de contrôle manquantes surviennent généralement lorsque les données ont été importées depuis un format tel que GEDCOM, qui inclut des références aux fichiers multimédias, mais pas les fichiers eux-mêmes. Les fichiers manquants peuvent être téléversés comme décrit ci-dessus.
