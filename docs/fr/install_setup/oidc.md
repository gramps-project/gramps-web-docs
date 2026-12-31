---
title: Authentification OIDC
description: Comment permettre aux utilisateurs de se connecter à Gramps Web avec des fournisseurs OpenID Connect tels que Google, Microsoft, Keycloak, Authentik ou Authelia, y compris le mappage des rôles.
---

Gramps Web prend en charge l’authentification OpenID Connect (OIDC), permettant aux utilisateurs de se connecter à l’aide de fournisseurs d’identité externes. Cela inclut les fournisseurs intégrés Google et Microsoft, ainsi que les fournisseurs OIDC personnalisés tels que Keycloak, Authentik et Authelia.

:::caution[GitHub n’est plus pris en charge comme fournisseur OIDC]
Si vous avez défini `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` dans une version précédente, supprimez-les : ils sont désormais ignorés et les utilisateurs qui s’étaient auparavant connectés via GitHub ne peuvent plus se connecter de cette manière. GitHub est un fournisseur OAuth 2.0, et non un fournisseur OpenID Connect, et n’a jamais renvoyé la revendication sur laquelle Gramps Web s’appuie pour l’identité ; cette intégration n’a donc jamais été totalement fiable.
:::

## Vue d’ensemble

L’authentification OIDC vous permet de :

- Utiliser des fournisseurs d’identité externes pour l’authentification des utilisateurs
- Prendre en charge plusieurs fournisseurs d’authentification simultanément
- Mapper les groupes/rôles OIDC aux rôles des utilisateurs de Gramps Web
- Mettre en œuvre l’authentification unique (SSO) et la déconnexion unique
- Désactiver éventuellement l’authentification locale par nom d’utilisateur/mot de passe

## Configuration

Pour activer l’authentification OIDC, vous devez configurer les paramètres appropriés dans votre fichier de configuration Gramps Web ou dans les variables d’environnement. Consultez la page [Configuration du serveur](../configuration/#settings-for-oidc-authentication) pour obtenir la liste complète des paramètres OIDC disponibles.

:::note
Lorsque vous utilisez des variables d’environnement, n’oubliez pas de préfixer chaque nom de paramètre par `GRAMPSWEB_` (par exemple, `GRAMPSWEB_OIDC_ENABLED`). Consultez [Fichier de configuration et variables d’environnement](../configuration/#configuration-file-vs-environment-variables) pour plus de détails.
:::

### Fournisseurs intégrés

Gramps Web prend en charge nativement les fournisseurs d’identité populaires. Pour les utiliser, il vous suffit de fournir l’ID client et le secret client :

- **Google** : `OIDC_GOOGLE_CLIENT_ID` et `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft** : `OIDC_MICROSOFT_CLIENT_ID` et `OIDC_MICROSOFT_CLIENT_SECRET`

Vous pouvez configurer plusieurs fournisseurs simultanément. Le système détectera automatiquement les fournisseurs disponibles en fonction des valeurs de configuration.

:::tip[Microsoft : déploiements à locataire unique]
Le fournisseur Microsoft intégré utilise le point de terminaison `/common` multi-locataire et accepte par conception les connexions de tout compte Microsoft. Si vous souhaitez autoriser uniquement les utilisateurs de votre propre locataire, utilisez plutôt le [fournisseur OIDC personnalisé](#custom-oidc-providers) avec l’URL d’émetteur spécifique à votre locataire ; la validation de l’émetteur reste ainsi active et les connexions sont limitées à ce locataire.
:::

### Fournisseurs OIDC personnalisés

Pour les fournisseurs OIDC personnalisés (tels que Keycloak, Authentik, Authelia ou un locataire Microsoft Entra à locataire unique), utilisez les paramètres suivants :

Clé | Description
----|-------------
`OIDC_ENABLED` | Booléen indiquant s’il faut activer l’authentification OIDC. Définissez-le sur `True`.
`OIDC_ISSUER` | URL de l’émetteur de votre fournisseur. La découverte est effectuée à partir de `<issuer>/.well-known/openid-configuration`.
`OIDC_CLIENT_ID` | ID client de votre fournisseur OIDC
`OIDC_CLIENT_SECRET` | Secret client de votre fournisseur OIDC
`OIDC_NAME` | Nom d’affichage personnalisé (facultatif, « OIDC » par défaut)
`OIDC_SCOPES` | Étendues OAuth (facultatif, « openid email profile » par défaut)
`OIDC_USERNAME_CLAIM` | Revendication utilisée pour générer le nom d’utilisateur (facultatif, « preferred_username » par défaut)
`OIDC_PKCE` | Indique s’il faut utiliser PKCE, voir [PKCE](#pkce) (facultatif, activé automatiquement si le fournisseur le prend en charge)

### PKCE

Depuis Gramps Web API 3.23, Gramps Web prend en charge [PKCE](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, méthode `S256`) pour le flux de code d’autorisation. Certains fournisseurs d’identité, tels que Pocket ID, peuvent être configurés pour *exiger* PKCE pour un client et refuser les connexions qui ne l’utilisent pas. Les anciennes versions de Gramps Web API n’utilisent jamais PKCE ; les connexions avec un tel client échouent donc.

L’utilisation de PKCE est déterminée lors de la connexion comme suit :

- Si `OIDC_PKCE` est défini sur `True`, PKCE est utilisé.
- Si `OIDC_PKCE` est défini sur `False`, PKCE n’est pas utilisé, même si le fournisseur le prend en charge.
- Si `OIDC_PKCE` n’est pas défini, ou est défini mais vide, PKCE est utilisé si le document de découverte du fournisseur (`/.well-known/openid-configuration`) répertorie `S256` dans `code_challenge_methods_supported`, et n’est pas utilisé dans le cas contraire.

Pour la plupart des configurations, vous n’avez rien à définir. Définissez `OIDC_PKCE` sur `True` si votre fournisseur exige PKCE mais n’annonce pas `S256` dans son document de découverte, et sur `False` si votre fournisseur annonce `S256` mais le gère incorrectement. En tant que variables d’environnement, les booléens doivent être en minuscules (`GRAMPSWEB_OIDC_PKCE=true`) ; consultez [Configuration](../configuration/).

Pour les fournisseurs intégrés, les options correspondantes sont `OIDC_GOOGLE_PKCE` et `OIDC_MICROSOFT_PKCE`.

Le vérificateur de code PKCE est conservé dans la session de l’utilisateur entre la redirection vers le fournisseur et le rappel ; cela ne nécessite donc aucune modification des URI de redirection.

### Configurations multi-arbres

Sur un serveur multi-arbres, un utilisateur qui se connecte avec une identité déjà associée à un compte Gramps Web est connecté à l’arbre de ce compte ; la page de connexion simple fonctionne donc pour lui.

Pour créer un *nouveau* compte avec une identité OIDC, Gramps Web doit connaître l’arbre auquel il doit appartenir. Les nouveaux utilisateurs doivent donc commencer depuis le lien d’inscription de l’arbre (`/register/<tree_id>`, voir [Lien d’inscription](../../administration/users/#let-people-register-themselves)) ou depuis la page de connexion de l’arbre (`/login/<tree_id>`). Les deux proposent les fournisseurs configurés. Une connexion avec une identité inconnue depuis la page de connexion simple est refusée avec un message renvoyant vers le lien d’inscription. Cela nécessite Gramps Web API 3.25.3 et Gramps Web 26.11.2 ou une version ultérieure.

En arrière-plan, la connexion commence par :

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

où `tree` est facultatif, sauf lorsqu’un nouveau compte est créé. Fournir l’identifiant d’un arbre inexistant fait échouer la connexion. Sur un serveur à arbre unique, `tree` est facultatif, mais s’il est fourni, il doit correspondre à la valeur configurée pour `TREE`.

Une identité OIDC est associée à un seul compte Gramps Web, lequel appartient à son tour à un seul arbre ; une connexion à un autre arbre échoue au lieu de déplacer le compte. Il n’est pas possible d’associer une même identité auprès du fournisseur à des comptes appartenant à plusieurs arbres ; les utilisateurs qui doivent accéder à plusieurs arbres ont besoin d’identités distinctes auprès du fournisseur (par exemple des noms d’utilisateur ou comptes différents).

:::caution
Un compte administrateur du site sans arbre associé (voir [créer un compte administrateur](../../administration/owner/)) ne peut pas être créé via OIDC, car un compte créé par une connexion OIDC appartient toujours à un arbre. Créez ces comptes avec un nom d’utilisateur et un mot de passe locaux.
:::

### Applications natives

Les applications natives, telles que les applications mobiles pour Gramps Web, peuvent permettre à l’utilisateur de se connecter dans le navigateur système et de recevoir le résultat à une adresse `https` de l’application. Depuis Gramps Web API 3.26, cela fonctionne si le lien est répertorié dans `OIDC_ALLOWED_REDIRECT_URIS`, par exemple :

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

La documentation de l’application vous indique quel lien ajouter. Les URI de redirection enregistrées auprès du fournisseur d’identité restent inchangées.

## URI de redirection requises

Lors de la configuration de votre fournisseur OIDC, vous devez enregistrer l’URI de redirection suivante :

**Pour les fournisseurs OIDC prenant en charge les caractères génériques : (par exemple, Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Où `*` est un caractère générique d’expression régulière. Selon l’interpréteur d’expressions régulières de votre fournisseur, il peut également s’agir de `.*` ou d’une expression similaire.
Assurez-vous que les expressions régulières sont activées si votre fournisseur l’exige (par exemple, Authentik).

**Pour les fournisseurs OIDC ne prenant pas en charge les caractères génériques : (par exemple, Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

L’arbre ne fait jamais partie de l’URI de redirection, même sur les serveurs multi-arbres : il est transmis séparément dans la session, car les fournisseurs exigent que l’URI de redirection corresponde exactement à celle qui est enregistrée.

## Mappage des rôles

Gramps Web peut mapper automatiquement les groupes ou rôles OIDC de votre fournisseur d’identité aux rôles des utilisateurs de Gramps Web. Cela vous permet de gérer les autorisations des utilisateurs de manière centralisée dans votre fournisseur d’identité. Le mappage des rôles fonctionne de la même manière pour tous les fournisseurs, intégrés ou personnalisés.

### Configuration

Utilisez les paramètres suivants pour configurer le mappage des rôles :

Clé | Description
----|-------------
`OIDC_ROLE_CLAIM` | Nom de la revendication dans le jeton OIDC contenant les groupes/rôles de l’utilisateur. La valeur par défaut est « groups ». Les chemins avec points sont pris en charge, par exemple `realm_access.roles`.
`OIDC_GROUP_ADMIN` | Nom du groupe/rôle de votre fournisseur OIDC correspondant au rôle Gramps « Admin »
`OIDC_GROUP_OWNER` | Nom du groupe/rôle de votre fournisseur OIDC correspondant au rôle Gramps « Owner »
`OIDC_GROUP_EDITOR` | Nom du groupe/rôle de votre fournisseur OIDC correspondant au rôle Gramps « Editor »
`OIDC_GROUP_CONTRIBUTOR` | Nom du groupe/rôle de votre fournisseur OIDC correspondant au rôle Gramps « Contributor »
`OIDC_GROUP_MEMBER` | Nom du groupe/rôle de votre fournisseur OIDC correspondant au rôle Gramps « Member »
`OIDC_GROUP_GUEST` | Nom du groupe/rôle de votre fournisseur OIDC correspondant au rôle Gramps « Guest »

### Fonctionnement du mappage des rôles

Si aucun paramètre `OIDC_GROUP_*` n’est configuré, le mappage des rôles est désactivé et les rôles sont gérés manuellement dans Gramps Web ; les nouveaux comptes OIDC sont alors créés désactivés et doivent être approuvés par un propriétaire ou un administrateur existant (voir [Première connexion et initialisation](#first-login-and-bootstrapping) ci-dessous).

Une fois le mappage des rôles configuré, à chaque connexion :

- Si la revendication de rôle est présente et que l’utilisateur appartient à un groupe mappé, le rôle correspondant lui est attribué.
- Si la revendication de rôle est présente mais que l’utilisateur n’appartient à aucun groupe mappé, son rôle est défini sur désactivé. Il s’agit d’un comportement par défaut de type « échec fermé », et non d’un bug : Gramps Web ne peut pas déduire un rôle pour un groupe qu’il ne reconnaît pas.
- Si la revendication de rôle est totalement absente du jeton, le rôle existant reste inchangé ; un nouveau compte reste toutefois désactivé par défaut.

:::caution[Google n’envoie pas de revendication de groupes]
Les jetons de Google ne contiennent jamais de revendication `groups` ; lorsque le mappage des rôles est activé, les connexions Google relèvent donc du cas « revendication absente » ci-dessus : les utilisateurs existants conservent leur rôle, mais les nouveaux utilisateurs Google sont créés désactivés et nécessitent une approbation manuelle. Gardez cela à l’esprit avant d’activer le mappage des rôles uniquement pour un autre fournisseur : cela ne désactive pas en soi les utilisateurs Google existants.
:::

Microsoft Entra renvoie les rôles d’application et les appartenances aux groupes uniquement dans le jeton d’ID, et non depuis le point de terminaison userinfo. Gramps Web fusionne les revendications du jeton d’ID avec la réponse userinfo afin que `OIDC_ROLE_CLAIM` fonctionne de la même manière qu’avec les autres fournisseurs ; lorsque les deux contiennent une revendication, la valeur userinfo est prioritaire.

## Première connexion et initialisation

Les nouveaux comptes créés via OIDC sont initialement désactivés, sauf si le mappage des rôles leur attribue un rôle (voir ci-dessus). Sur une instance toute nouvelle, personne ne peut approuver un compte désactivé et, si `OIDC_DISABLE_LOCAL_AUTH` est également activé, il n’existe aucune connexion par mot de passe de secours.

:::caution[Configurez un groupe propriétaire/administrateur avant la première connexion]
Avant que quiconque ne se connecte via OIDC pour la première fois, définissez `OIDC_GROUP_OWNER` (ou `OIDC_GROUP_ADMIN`) et assurez-vous que le premier utilisateur appartient à ce groupe auprès du fournisseur. Sinon, l’instance ne peut pas être initialisée via OIDC.
:::

## Comptes et noms d’utilisateur

Les comptes créés via OIDC reçoivent un nom d’utilisateur généré, attribué une seule fois lors de la création du compte et jamais modifié lors des connexions ultérieures :

- Fournisseurs intégrés : `<provider>_<claim value>`, par exemple `microsoft_alice@contoso.com`
- Fournisseur personnalisé : valeur brute de la revendication, par exemple `alice`

Un suffixe numérique est ajouté en cas de conflit. Il n’est pas possible de renommer ultérieurement le nom d’utilisateur d’un compte créé via OIDC ; en revanche, le nom complet et l’adresse e-mail sont actualisés à chaque connexion.

Une connexion OIDC ne s’associe jamais à un compte local existant qui partagerait la même adresse e-mail : cela est intentionnel, car l’association de comptes par adresse e-mail constitue un vecteur de prise de contrôle de compte. Un utilisateur qui possède déjà un compte local obtient un second compte distinct lors de sa première connexion via OIDC, sauf s’il associe d’abord le fournisseur à son compte.

Depuis Gramps Web API 3.24, les utilisateurs peuvent associer des identités OIDC à leur compte existant, les répertorier et les dissocier, dans [Paramètres utilisateur > Méthodes de connexion associées](../../user-guide/settings/#linked-sign-in-methods). L’association nécessite une connexion récente et est confirmée avec le propre jeton de l’utilisateur ; elle fonctionne donc également lorsque l’interface est sur une origine différente de celle de l’API. Une identité ne peut appartenir qu’à un seul compte ; pour associer une identité qui possède déjà son propre compte, un administrateur doit d’abord supprimer ce compte (ses modifications sont conservées, mais l’historique des révisions n’affiche plus son nom). La dernière identité associée ne peut être dissociée qu’avec le mot de passe actuel du compte, et ne peut pas l’être du tout si `OIDC_DISABLE_LOCAL_AUTH` est défini.

Les adresses e-mail du fournisseur ne sont enregistrées que si le fournisseur les marque comme vérifiées (ou omet complètement la revendication `email_verified`) ; sinon, la connexion se poursuit sans enregistrer d’adresse e-mail. Comme les adresses e-mail ne doivent pas être uniques (depuis Gramps Web API 3.22), une adresse est enregistrée même si un autre compte l’utilise déjà.

## Déconnexion OIDC

Gramps Web prend en charge la déconnexion unique (SSO) pour les fournisseurs OIDC. `GET /api/oidc/logout/` recherche le `end_session_endpoint` du fournisseur et le renvoie sous la forme de `logout_url` dans la réponse ; c’est l’interface Gramps Web qui redirige le navigateur vers cette adresse afin de mettre réellement fin à la session auprès du fournisseur d’identité. `logout_url` vaut `null` lorsque le fournisseur ne possède pas de `end_session_endpoint`.

:::caution[Les jetons ne sont pas révoqués lors de la déconnexion]
La déconnexion met uniquement fin à la session du navigateur ; il n’existe actuellement aucun moyen de révoquer un jeton Gramps Web déjà émis. Les jetons restent valides jusqu’à leur expiration (`JWT_ACCESS_TOKEN_EXPIRES`, 15 minutes par défaut pour les jetons d’accès), que l’utilisateur se soit depuis déconnecté de Gramps Web ou du fournisseur d’identité.
:::

## Résolution des problèmes

Commencez au point où la connexion s’arrête et suivez la branche correspondante. Gramps Web consigne la raison d’un rappel échoué (recherchez `OIDC callback error for provider` dans le journal du serveur), qui est généralement plus précise que le message affiché dans le navigateur.

**1. Le bouton de connexion est-il absent ?**

- Vérifiez `<BASE_URL>/api/oidc/config/`. Si `enabled` vaut `false` ou si `providers` est vide, OIDC n’est pas configuré : `OIDC_ENABLED` doit être défini sur `True`, et un fournisseur personnalisé nécessite à la fois `OIDC_ISSUER` et `OIDC_CLIENT_ID`.
- Un fournisseur intégré (Google, Microsoft) est enregistré uniquement si son ID client et son secret client sont tous deux définis.
- Consultez le journal du serveur au démarrage pour rechercher `Could not load discovery document`. Cela signifie que le serveur n’a pas pu accéder à `<issuer>/.well-known/openid-configuration` (ou à `OIDC_OPENID_CONFIG_URL`). Il réessaie lors de la première utilisation, mais le conteneur Gramps Web doit pouvoir résoudre et atteindre lui-même l’URL de l’émetteur, et pas uniquement votre navigateur.

**2. Le navigateur reçoit-il une erreur juste après avoir été redirigé vers le fournisseur ?**

L’erreur est affichée par le fournisseur d’identité, avant votre connexion.

- *« redirect URI mismatch »* (ou message similaire) : l’URI de redirection enregistrée auprès du fournisseur doit correspondre exactement, y compris le schéma, l’hôte, le port et l’ID du fournisseur. Voir [URI de redirection requises](#required-redirect-uris). Notez qu’elle est construite à partir de `BASE_URL`; une valeur incorrecte de `BASE_URL` produit donc une URI de redirection incorrecte.
- *Erreur PKCE* (par exemple `invalid_request`, « code challenge required » ou paramètre `code_challenge` manquant) : le fournisseur exige PKCE mais Gramps Web ne l’a pas envoyé. Consultez [la branche PKCE](#pkce-branch) ci-dessous.

**3. Le fournisseur accepte-t-il la connexion, mais Gramps Web affiche-t-il ensuite une erreur ?**

- *`mismatching_state`, ou l’erreur mentionne la session ou l’état* : le navigateur n’a pas renvoyé le cookie de session défini par Gramps Web au début de la connexion. Ce cookie contient également le vérificateur de code PKCE. Assurez-vous que l’adresse affichée dans le navigateur correspond à `BASE_URL` (même schéma et même hôte), qu’un proxy inverse transmet les cookies et l’hôte d’origine, et que la connexion est commencée et terminée dans le même onglet ou la même fenêtre du navigateur.
- *`OIDC authentication failed for <provider>` (HTTP 401)* : consultez le journal du serveur pour connaître la raison sous-jacente. Les causes courantes sont un secret client incorrect, une URL d’émetteur qui ne correspond pas à la revendication `iss` des jetons, et le renvoi d’une erreur par le fournisseur au rappel (par exemple PKCE, voir ci-dessous).
- *Trop de tentatives* : les points de terminaison de connexion et de rappel sont limités en débit (5 requêtes par minute). Attendez une minute, puis réessayez.

**4. La connexion réussit-elle, mais voyez-vous « Compte en cours d’examen » ou ne pouvez-vous rien faire ?**

Les nouveaux comptes sont créés désactivés, sauf si le mappage des rôles leur attribue un rôle. Voir [Première connexion et initialisation](#first-login-and-bootstrapping) et [Fonctionnement du mappage des rôles](#role-mapping-behavior). Un administrateur peut également activer le compte dans Paramètres > Administration > Gérer les utilisateurs.

### Branche PKCE

Gramps Web détermine s’il faut utiliser PKCE au début d’une connexion (voir [PKCE](#pkce)). Pour déterminer ce qui s’est produit dans votre configuration, répondez aux questions suivantes dans l’ordre :

1. **`OIDC_PKCE` est-il défini ?** (Pour les fournisseurs intégrés, `OIDC_GOOGLE_PKCE` ou `OIDC_MICROSOFT_PKCE`.)
    - `True` : PKCE est utilisé. Passez à la question 3.
    - `False` : PKCE est volontairement désactivé et le document de découverte du fournisseur est ignoré. Si votre fournisseur exige PKCE, supprimez ce paramètre ou définissez-le sur `True`.
    - Non défini ou vide : passez à la question 2.
2. **Le document de découverte répertorie-t-il `S256` ?** Ouvrez `<issuer>/.well-known/openid-configuration` et recherchez `S256` dans `code_challenge_methods_supported`.
    - Oui : PKCE est utilisé automatiquement. Passez à la question 3.
    - Non, ou champ absent : PKCE **n’est pas** utilisé. Définissez `OIDC_PKCE` sur `True` si votre fournisseur l’exige. Consultez également le journal du serveur pour rechercher `Could not check the provider for PKCE support`, ce qui signifie que le document de découverte n’a pas pu être récupéré et que PKCE a donc été désactivé.
3. **PKCE a-t-il réellement été envoyé ?** Commencez une connexion et examinez l’adresse de la page de connexion du fournisseur (ou la première redirection dans l’onglet réseau de votre navigateur). Elle doit contenir `code_challenge=` et `code_challenge_method=S256`.
    - Présent, mais la connexion échoue toujours au rappel : le fournisseur a rejeté le vérificateur de code. Le cookie de session a peut-être été perdu entre la redirection et le rappel (voir la branche 3 ci-dessus), ou le fournisseur ne prend pas en charge `S256` ; dans ce cas, définissez `OIDC_PKCE` sur `False` si le fournisseur n’exige pas PKCE.
    - Absent : les paramètres ci-dessus n’ont pas été appliqués. Vérifiez que la variable d’environnement possède le bon préfixe et une valeur en minuscules (par exemple `GRAMPSWEB_OIDC_PKCE=true` dans Docker ; `True` n’est pas interprété comme un booléen), redémarrez le serveur et vérifiez à nouveau la configuration.

:::note
Lorsque PKCE est activé comme *facultatif* chez le fournisseur, ou n’est pas activé du tout, les connexions fonctionnent que Gramps Web envoie ou non un challenge. Seuls les fournisseurs (ou clients) configurés pour *exiger* PKCE rendent ce paramètre important.
:::

## Exemples de configurations

### Fournisseur OIDC personnalisé (Keycloak)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom OIDC Configuration
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Family SSO"
OIDC_SCOPES="openid email profile"
OIDC_AUTO_REDIRECT=True  # Optional: automatically redirect to SSO login
OIDC_DISABLE_LOCAL_AUTH=True  # Optional: disable username/password login

# Optional: Role mapping from OIDC groups to Gramps roles
OIDC_ROLE_CLAIM="groups"  # or "roles" depending on your provider
OIDC_GROUP_ADMIN="gramps-admins"
OIDC_GROUP_EDITOR="gramps-editors"
OIDC_GROUP_MEMBER="gramps-members"

EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Use implicit SSL for port 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # your SMTP password
DEFAULT_FROM_EMAIL="gramps@example.com"
```

### Fournisseur intégré (Google)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Plusieurs fournisseurs

Vous pouvez activer plusieurs fournisseurs OIDC simultanément :

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom provider
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Company SSO"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Microsoft OAuth
OIDC_MICROSOFT_CLIENT_ID="your-microsoft-client-id"
OIDC_MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"
```

### Pocket ID

Créez un client OIDC dans Pocket ID avec l’URI de redirection `<BASE_URL>/api/oidc/callback/custom` (voir [URI de redirection requises](#required-redirect-uris)). Si vous activez « Require PKCE » pour le client, aucune configuration supplémentaire de Gramps Web n’est nécessaire, car Pocket ID annonce la prise en charge de PKCE dans son document de découverte. Configurez ensuite :

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Un guide de configuration OIDC de Gramps Web créé par la communauté est disponible sur le [site officiel de la documentation d’Authelia](https://www.authelia.com/integration/openid-connect/clients/gramps/).

### Keycloak

La plupart des paramètres de configuration de Keycloak peuvent conserver leurs valeurs par défaut (*Client → Create client → Client authentication ON*).
Il existe quelques exceptions :

1. **Étendue OpenID** – L’étendue `openid` n’est pas incluse par défaut dans toutes les versions de Keycloak. Pour éviter les problèmes, ajoutez-la manuellement : *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Rôles** – Les rôles peuvent être attribués au niveau du client ou globalement pour chaque domaine.

    * Si vous utilisez des rôles client, définissez l’option de configuration `OIDC_ROLE_CLAIM` sur : `resource_access.[gramps-client-name].roles`
    * Pour rendre les rôles visibles par Gramps, accédez à *Client Scopes* (la section de niveau supérieur, et non celle située sous le client spécifique), puis : *Roles → Mappers → client roles → Add to userinfo → ON.*
