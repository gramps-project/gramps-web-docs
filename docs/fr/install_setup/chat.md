---
title: Configuration du chat IA
description: Comment configurer l’assistant de chat IA de Gramps Web avec un grand modèle de langage hébergé ou local (OpenAI, Mistral, Ollama et autres).
---

:::note
Le chat IA nécessite Gramps Web API version 2.5.0 ou ultérieure. La version 3.6.0 a introduit les capacités d’appel d’outils pour des interactions plus intelligentes.
:::

Gramps Web API permet de poser des questions sur la base de données généalogique à l’aide de grands modèles de langage (LLM) avec appel d’outils.

## Fonctionnement

L’assistant IA utilise des outils spécialisés pour interroger directement vos données généalogiques. Ces outils permettent à l’assistant d’effectuer des recherches en texte intégral dans la base de données, de filtrer les personnes/événements/familles/lieux selon des critères précis, de calculer les liens de parenté entre individus et de récupérer des fiches complètes, y compris les notes. L’assistant répond ensuite en se basant sur les fiches qu’il a consultées et fournit des liens vers celles-ci dans sa réponse. Il répond aux questions sur l’arbre uniquement à partir de l’arbre, et non à partir de connaissances générales : si l’arbre n’enregistre pas une information, l’assistant l’indique. Les questions concernant Gramps Web lui-même trouvent leur réponse dans [la documentation](#questions-about-gramps-web). Les liens vers des objets qui n’existent pas ou qui sont privés pour l’utilisateur sont remplacés par leur texte.

Le chat IA n’a pas besoin d’un modèle d’incorporation vectorielle. Les versions de Gramps Web API antérieures à la version 3.24 utilisaient également la *recherche sémantique* (génération augmentée par récupération, RAG), qui comparait la signification d’une question à un index de vecteurs numériques calculés pour tous les objets de la base de données. La recherche sémantique a été supprimée dans Gramps Web API 3.25 ; les paramètres `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` et `VECTOR_EMBEDDING_API_KEY` sont ignorés et peuvent être supprimés de votre configuration.

Pour activer le point de terminaison de chat dans Gramps Web API, deux étapes sont nécessaires :

1. Installer les dépendances requises,
2. Configurer un fournisseur de LLM.

Les deux étapes sont décrites ci-dessous, l’une après l’autre. Enfin, un propriétaire ou un administrateur doit [configurer les utilisateurs pouvant accéder à la fonctionnalité de chat](../users/#configuring-who-can-use-ai-chat) dans les paramètres de gestion des utilisateurs.

## Installation des dépendances requises

Les images Docker standard de Gramps Web disposent déjà de toutes les dépendances nécessaires au chat IA.

Lors de l’installation de Gramps Web API via `pip` (ce qui n’est pas nécessaire avec les images Docker), les dépendances nécessaires sont installées avec

```bash
pip install gramps_webapi[ai]
```


## Configuration d’un fournisseur de LLM

La communication avec le LLM utilise le framework Pydantic AI, qui prend en charge les API compatibles avec OpenAI. Cela permet d’utiliser un LLM déployé localement via Ollama (voir [Compatibilité OpenAI d’Ollama](https://ollama.com/blog/openai-compatibility)) ou des API hébergées telles qu’OpenAI, Anthropic ou Hugging Face TGI (Text Generation Inference). Le LLM est configuré via les paramètres de configuration `LLM_MODEL` et `LLM_BASE_URL`.

Outre les API compatibles avec OpenAI, les préfixes de modèles spécifiques aux fournisseurs de Pydantic AI peuvent être utilisés pour OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock et Ollama. D’autres fournisseurs, tels que Cohere, Hugging Face et xAI, ne sont pas installés ; les fournisseurs d’inférence Hugging Face peuvent néanmoins être utilisés via leur point de terminaison compatible avec OpenAI (`LLM_BASE_URL` défini sur `https://router.huggingface.co/v1`).

Si votre serveur de modèles ne limite pas la longueur d’une réponse, définissez `LLM_MAX_OUTPUT_TOKENS` sur le nombre maximal de jetons que le modèle peut générer par réponse (voir [Configuration](../configuration/)).


### Utilisation d’un LLM hébergé via l’API OpenAI

Lors de l’utilisation de l’API OpenAI, `LLM_BASE_URL` peut rester indéfini, tandis que `LLM_MODEL` doit être défini sur l’un des modèles OpenAI, par exemple `gpt-4o-mini`. Le LLM utilise l’appel d’outils pour répondre aux questions : il interroge directement la base de données à l’aide d’outils spécialisés et répond en se basant sur les fiches qu’il trouve. Il ne nécessite pas de connaissances généalogiques ou historiques approfondies. Vous pouvez donc vérifier si un modèle de petite taille ou peu coûteux suffit.

Vous devrez également créer un compte, obtenir une clé API et la stocker dans la variable d’environnement `OPENAI_API_KEY`.

:::note
`LLM_MODEL` est un paramètre de configuration ; si vous souhaitez le définir via une variable d’environnement, utilisez `GRAMPSWEB_LLM_MODEL` (voir [Configuration](../configuration/)). `OPENAI_API_KEY` n’est pas un paramètre de configuration, mais une variable d’environnement utilisée directement par la bibliothèque Pydantic AI ; elle ne doit donc pas être préfixée.
:::

### Utilisation de Mistral AI

Pour utiliser les modèles hébergés de Mistral AI, préfixez le nom du modèle par `mistral:` lors de la définition de `LLM_MODEL`.

Vous devrez créer un compte Mistral AI, obtenir une clé API et la stocker dans la variable d’environnement `MISTRAL_API_KEY`. Il n’est pas nécessaire de définir `LLM_BASE_URL`, car Pydantic AI utilisera automatiquement le point de terminaison approprié de l’API Mistral.

Exemple de configuration lors de l’utilisation de Docker Compose avec des variables d’environnement :
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Utilisation d’un LLM local via Ollama

[Ollama](https://ollama.com/) est une solution pratique pour exécuter des LLM localement. Consultez la documentation d’Ollama pour plus de détails. Veuillez noter que les LLM nécessitent des ressources informatiques importantes et que tous les modèles, sauf les plus petits, seront probablement trop lents sans prise en charge du GPU. Comme l’assistant s’appuie sur l’appel d’outils, choisissez un modèle prenant en charge les outils, tel que [`qwen2.5`](https://ollama.com/library/qwen2.5). Commencez par une variante de petite taille comme `qwen2.5:7b` et essayez-en une plus grande si les réponses ne sont pas assez satisfaisantes. N’hésitez pas à partager votre expérience avec la communauté !

Lors du déploiement de Gramps Web avec Docker Compose, vous pouvez ajouter un service Ollama et y connecter Gramps Web :

```yaml
services:
  grampsweb: &grampsweb
    # ... existing config ...
    environment:
      GRAMPSWEB_LLM_MODEL: ollama:qwen2.5:7b
      GRAMPSWEB_LLM_BASE_URL: http://ollama:11434/v1/

  grampsweb_celery: &grampsweb_celery
    # ... existing config ...
    environment:
      GRAMPSWEB_LLM_MODEL: ollama:qwen2.5:7b
      GRAMPSWEB_LLM_BASE_URL: http://ollama:11434/v1/

  ollama:
    image: ollama/ollama
    container_name: ollama
    ports:
      - "11434:11434"
    volumes:
      - ollama_data:/root/.ollama

volumes:
  ollama_data:
```

Après avoir démarré les services, téléchargez le modèle dans Ollama :

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

Voici quelques points à noter :

- Définissez `LLM_MODEL` sur le nom du modèle Ollama, y compris sa balise (la partie après les deux-points, par exemple `7b`), précédé de `ollama:`. Ce préfixe permet à Pydantic AI d’utiliser les paramètres spécifiques à Ollama pour le modèle, ce qui constitue la configuration recommandée.
- `LLM_BASE_URL` doit se terminer par `/v1/`, par exemple `http://ollama:11434/v1/`.
- Avec le préfixe `ollama:`, ni `OPENAI_API_KEY` ni la variable d’environnement `OLLAMA_BASE_URL` ne sont nécessaires. Si `LLM_BASE_URL` n’est pas défini, Gramps Web utilise `OLLAMA_BASE_URL` comme solution de repli.
- Vous pouvez également omettre le préfixe (par exemple `LLM_MODEL: qwen2.5:7b`) et utiliser Ollama via son API générique compatible avec OpenAI. Dans ce cas, vous devez aussi définir la variable d’environnement `OPENAI_API_KEY` sur `ollama` (toute valeur non vide convient).

Pour résoudre les problèmes liés à Ollama, vous pouvez activer la journalisation de débogage en définissant la variable d’environnement `OLLAMA_DEBUG=1` dans l’environnement du service Ollama.

:::note
Si vous utilisez Ollama pour le chat IA de Gramps Web, veuillez soutenir la communauté en complétant cette documentation avec les détails manquants.
:::

### Utilisation d’autres fournisseurs

N’hésitez pas à proposer une documentation pour d’autres fournisseurs et à partager votre expérience avec la communauté !

## Limites par question

Pour répondre à une question, l’assistant envoie généralement plusieurs requêtes au modèle, une après chaque recherche. `LLM_MAX_REQUESTS` (15 par défaut) limite le nombre de ces requêtes par question, et `LLM_MAX_TOKENS` (200 000 par défaut) limite le nombre total de jetons qu’elles utilisent.
Lorsqu’une question atteint l’une de ces limites, l’assistant cesse d’effectuer des recherches et répond à partir de ce qu’il a trouvé jusque-là (Gramps Web API 3.27+ ; les versions antérieures renvoyaient une erreur).
Le journal du serveur contient alors un avertissement mentionnant les deux paramètres. Si cela se produit souvent avec des questions que vos utilisateurs considèrent comme ordinaires, augmentez les limites : chaque requête prend du temps et, avec les modèles hébergés, coûte de l’argent.

## Questions concernant Gramps Web

Depuis Gramps Web API 3.27, l’assistant peut également répondre aux questions concernant Gramps Web lui-même, telles que « Comment fusionner deux personnes ? », en consultant cette documentation. Il ne lit que les pages répertoriées dans l’index à l’adresse `LLM_DOCS_URL`, qui est par défaut [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt), et met chaque page en cache pendant 24 heures.
Cela signifie que le serveur envoie des requêtes à www.grampsweb.org. Seules les adresses des pages de documentation sont demandées ; aucune donnée provenant de votre arbre ou de la question n’est envoyée.
Si votre serveur ne peut pas accéder à Internet, ou si vous ne le souhaitez pas, définissez `LLM_DOCS_URL` sur une chaîne vide pour désactiver cette fonctionnalité.

## Fonctionnalités facultatives

### Images dans les questions

Si votre modèle accepte les images, définissez `LLM_VISION` sur `True` pour permettre aux utilisateurs de joindre des images à leurs questions, par exemple des scans de documents (Gramps Web API 3.26+). Les images sont réduites à 1568 pixels au maximum sur leur côté le plus long avant d’être envoyées au modèle. Vérifiez que le modèle prend réellement en charge l’entrée d’images : de nombreux petits modèles locaux ne la prennent pas en charge, et le fournisseur rejette alors les questions contenant des images.

### Autoriser l’assistant à proposer des modifications

Lorsque `LLM_ALLOW_WRITE_PROPOSALS` est défini sur `True` (Gramps Web API 3.26+), l’assistant peut [proposer des modifications de l’arbre](../../user-guide/chat/#letting-the-assistant-change-your-tree), que les utilisateurs appliquent après les avoir vérifiées. L’assistant n’écrit jamais lui-même dans la base de données. Les propositions sont uniquement offertes aux utilisateurs autorisés à ajouter, modifier et supprimer des objets, c’est-à-dire aux éditeurs et aux utilisateurs disposant de privilèges supérieurs, et qui sont autorisés à utiliser le chat.

La rédaction de propositions correctes est plus difficile pour un modèle que la réponse aux questions ; testez-le donc avec votre modèle avant d’activer cette fonctionnalité pour vos utilisateurs. Les outils supplémentaires rendent également chaque requête adressée au modèle quelque peu plus volumineuse.
