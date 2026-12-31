# Server Configuration

URL: https://www.grampsweb.org/install_setup/configuration/

> How to configure the Gramps Web server with a configuration file or environment variables, with a list of all options and an example.

Using the default Docker image, all necessary configuration can be made from the browser. However, depending on the deployment, it can be necessary to customize the server configuration.

This page lists all methods to change the configuration and all existing configuration options.


## Configuration file vs. environment variables

For the settings, you can either use a configuration file or environment variables.

When you use the [Docker Compose based setup](https://www.grampsweb.org/install_setup/deployment/), you can include a configuration file by adding the following list item under the `volumes:` key in the `grampsweb:` block:

```yaml
      - /path/to/config.cfg:/app/config/config.cfg
```
where `/path/to/config.cfg` is the path to the config file in your server's file system (the right-hand side refers to the path in the container and must not be changed).

When using environment variables,

- prefix every setting name with `GRAMPSWEB_` to obtain the name of the environment variable
- Use double underscores for nested dictionary settings, e.g `GRAMPSWEB_THUMBNAIL_CACHE_CONFIG__CACHE_DEFAULT_TIMEOUT` will set the value of the `THUMBNAIL_CACHE_CONFIG['CACHE_DEFAULT_TIMEOUT']` config option

Note that configuration options set via the environment take precedence over the ones in the configuration file. If both are present, the environment variable "wins".

:::caution[Unprefixed environment variables are deprecated]
For historical reasons, a handful of settings – `TREE`, `SECRET_KEY`, `USER_DB_URI`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `MEDIA_BASE_DIR`, `SEARCH_INDEX_DIR`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `BASE_URL`, and `STATIC_PATH` – can still be set via an environment variable *without* the `GRAMPSWEB_` prefix. This is deprecated, logs a warning on startup, and will stop working in a future release. Always use the prefixed form, e.g. `GRAMPSWEB_TREE` instead of `TREE`.

Note that this only concerns environment variables. In a configuration file, the setting names are always used unprefixed.
:::

:::tip[Checking for deprecated options]
Deprecated configuration options that your server still relies on – such as unprefixed environment variables, `SEARCH_INDEX_DIR`, or `EMAIL_USE_TLS` – are logged as warnings on startup. Since Gramps Web API 3.22, they are also listed, together with their replacement and the version in which support will be removed, at the top of the **System Information** page (accessible via the user icon in the top app bar) when you are logged in as an administrator.

The e-mail settings and the base URL that the first-run wizard of older versions stored in the database are listed there as well. Set them in your configuration to the stored values; the warning disappears once they match.
:::

## Existing configuration settings
The following configuration options exist.

### Required settings

Key | Description
----|-------------
`TREE` | The name of the family tree database to use. Show available trees with `gramps -l`. If a tree with this name does not exist, a new empty one will be created.
`SECRET_KEY` | The secret key for flask. The secret must not be shared publicly. Changing it will invalidate all access tokens.
`USER_DB_URI` | The database URL of the user database. Any URL compatible with SQLAlchemy is allowed.
`CELERY_CONFIG` | Settings for the Celery background task queue. Required in production, together with a running Celery worker; without it, long tasks block the server and can be killed before they finish. Can only be omitted for development or for trying out Gramps Web. Set at least `GRAMPSWEB_CELERY_CONFIG__broker_url` and `GRAMPSWEB_CELERY_CONFIG__result_backend`, e.g. to `redis://grampsweb_redis:6379/0`. See [Celery](https://docs.celeryq.dev/en/stable/userguide/configuration.html) for all settings.

:::note
You can generate a secure secret key e.g. with the command

```
python3 -c "import secrets;print(secrets.token_urlsafe(32))"
```
:::

### Optional settings

Key | Description
----|-------------
`MEDIA_BASE_DIR` | Path to use as base directory for media files, overriding the media base directory set in Gramps. When using [S3](https://www.grampsweb.org/install_setup/s3/), must have the form `s3://<bucket_name>`
`TREE_ID` | The directory name of the family tree database to use in single-tree mode (when `TREE` is not set to `*`). When set, the server identifies the tree by its directory name rather than its display name, which is more robust to renames. Required if you want to rename the tree via the API. The directory name can be found via `GET /api/trees/-` (the `id` field).
`SEARCH_INDEX_DB_URI` | Database URL for the search index. Only `sqlite` or `postgresql` are allowed as backends. Defaults to `sqlite:///indexdir/search_index.db`, creating an SQLite file in the folder `indexdir` relative to the path where the script is run
`SEARCH_INDEX_DIR` | **Deprecated** (use `SEARCH_INDEX_DB_URI` instead). Directory containing the search index. If set while `SEARCH_INDEX_DB_URI` is unset, the search index URL is derived as `sqlite:///<SEARCH_INDEX_DIR>/search_index.db`.
`STATIC_PATH` | Path to serve static files from (e.g. a static web frontend)
`BASE_URL` | Base URL where the API can be reached (e.g. `https://mygramps.mydomain.com/`). This is necessary e.g. to build correct password reset links. Web Push also requires a publicly reachable HTTPS URL; the default `http://localhost/` disables Web Push. When configuring this setting through the environment, use `GRAMPSWEB_BASE_URL`.
`CORS_ORIGINS` | Origins where CORS requests are allowed from. By default, all are disallowed. Use `"*"` to allow requests from any domain.
`EMAIL_HOST` | SMTP server host (e.g. for sending password reset e-mails)
`EMAIL_PORT` | SMTP server port. defaults to 465
`EMAIL_HOST_USER` | SMTP server username
`EMAIL_HOST_PASSWORD` | SMTP server password
`EMAIL_USE_TLS` | **Deprecated** (use `EMAIL_USE_SSL` or `EMAIL_USE_STARTTLS` instead). Boolean, whether to use TLS for sending e-mails. Defaults to `True`. When using STARTTLS, set this to `False` and use a port different from 25.
`EMAIL_USE_SSL` | Boolean, whether to use implicit SSL/TLS for SMTP (v3.6.0+). Defaults to `True` if `EMAIL_USE_TLS` is not explicitly set. Typically used with port 465.
`EMAIL_USE_STARTTLS` | Boolean, whether to use explicit STARTTLS for SMTP (v3.6.0+). Defaults to `False`. Typically used with port 587 or 25.
`DEFAULT_FROM_EMAIL` | "From" address for automated e-mails
`WELCOME_LINK_EXPIRY_DAYS` | Number of days for which the link in the [welcome e-mail](https://www.grampsweb.org/administration/users/#invite-users) to a new user is valid (v3.27.0+). Defaults to `7`
`THUMBNAIL_CACHE_CONFIG` | Dictionary with settings for the thumbnail cache. See [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) for possible settings.
`REQUEST_CACHE_CONFIG` | Dictionary with settings for the request cache. See [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) for possible settings.
`PERSISTENT_CACHE_CONFIG` | Dictionary with settings for the persistent cache, used e.g. for telemetry. See [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) for possible settings.
`REPORT_DIR` | Temporary directory where the output of running Gramps reports will be stored
`EXPORT_DIR` | Temporary directory where the output of exporting the Gramps database will be stored
`BACKUP_DIR` | Directory where [backups](https://www.grampsweb.org/administration/backups/) are stored, in a subdirectory per tree (v3.24.0+). If unset (the default), backups can't be stored on the server, but can still be restored from an uploaded file. Use a persistent location, e.g. a Docker volume, and preferably one that is itself backed up or synchronized elsewhere.
`BACKUP_KEEP` | Number of stored backups kept per tree; older ones are deleted when a new backup is created (v3.24.0+). Defaults to `5`
`RATE_LIMIT_BACKUP` | Rate limit for creating backups, per tree (v3.24.0+). Defaults to `"10 per day"`
`RATE_LIMIT_MEDIA_ARCHIVE` | Rate limit for creating media archives on the Export page. Defaults to `"1 per hour"`
`REGISTRATION_DISABLED` | If `True`, disallow new user registration (default `False`). Since Gramps Web API 3.26, the login page then also hides its registration link.
`PROXY_FIX_X_FOR` | Number of trusted reverse proxies in front of Gramps Web (v3.26.0+). Set to `1` behind a single reverse proxy so that rate limits apply per client rather than to all users together. Defaults to `0`. Only set it if the server is reachable exclusively through these proxies.
`DISABLE_TELEMETRY` | If `True`, disable statistics telemetry (default `False`). See [telemetry](https://www.grampsweb.org/install_setup/telemetry/) for details.
`PILLOW_MAX_IMAGE_PIXELS` | Sets the PIL.Image.MAX_IMAGE_PIXELS parameter, which indicates the number of pixels that the processed image can contain. See [docs](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS) for details.
`MAX_THUMBNAIL_FILE_BYTES` | Sets a hard maximum file size for thumbnails. Defaults to `50 * 1024 * 1024` (50 MB). Raising it can greatly increase memory usage and may lead to out-of-memory crashes or data loss if large files are decompressed in memory.


:::note
When using environment variables for configuration, boolean options like `EMAIL_USE_SSL` must be either the string `true` or `false` (case sensitive!).
:::

### Settings for PostgreSQL databases

These settings are required if your family trees are hosted in a [PostgreSQL database](https://www.grampsweb.org/install_setup/postgres/) using the SharedPostgreSQL addon.

Key | Description
----|-------------
`POSTGRES_USER` | The user name for the database connection
`POSTGRES_PASSWORD` | The password for the database user


### Settings relevant for hosting multiple trees

The following settings are relevant when [hosting multiple trees](https://www.grampsweb.org/install_setup/multi-tree/).


Key | Description
----|-------------
`MEDIA_PREFIX_TREE` | Boolean, whether or not to use a separate subfolder for the media files of each tree. Defaults to `False`, but strongly recommend to use `True` in a multi-tree setup
`NEW_DB_BACKEND` | The database backend to use for newly created family trees. Must be one of `sqlite` or `sharedpostgresql`. Defaults to `sqlite`. The value `postgresql` is still accepted but deprecated, since the PostgreSQL backend will be removed in Gramps Web API 4.0.
`POSTGRES_HOST` | The host name of the PostgreSQL server used for creating new trees when using a multi-tree setup with the SharedPostgreSQL backend
`POSTGRES_PORT` | The port of the PostgreSQL server used for creating new trees when using a multi-tree setup with the SharedPostgreSQL backend


### Settings for OIDC authentication

These settings are needed if you want to use OpenID Connect (OIDC) authentication with external providers. For detailed setup instructions and examples, see [OIDC Authentication](https://www.grampsweb.org/install_setup/oidc/).

Key | Description
----|-------------
`OIDC_ENABLED` | Boolean, whether to enable OIDC authentication. Defaults to `False`.
`OIDC_ISSUER` | OIDC provider issuer URL (for custom OIDC providers)
`OIDC_CLIENT_ID` | OAuth client ID (for custom OIDC providers)
`OIDC_CLIENT_SECRET` | OAuth client secret (for custom OIDC providers)
`OIDC_NAME` | Custom display name for the provider. Defaults to "OIDC"
`OIDC_SCOPES` | OAuth scopes. Defaults to "openid email profile"
`OIDC_USERNAME_CLAIM` | The claim to use for the username. Defaults to "preferred_username"
`OIDC_OPENID_CONFIG_URL` | Optional: URL to the OpenID Connect configuration endpoint (if not using standard `/.well-known/openid-configuration`)
`OIDC_PKCE` | Boolean, whether to use PKCE. If unset, PKCE is used when the provider's discovery document lists `S256`. See [PKCE](https://www.grampsweb.org/install_setup/oidc/#pkce)
`OIDC_DISABLE_LOCAL_AUTH` | Boolean, whether to disable local username/password authentication. Defaults to `False`
`OIDC_AUTO_REDIRECT` | Boolean, whether to automatically redirect to OIDC when only one provider is configured. Defaults to `False`
`OIDC_ALLOWED_REDIRECT_URIS` | List of `https` URIs at which native apps may receive the login result (v3.26.0+), set as a JSON list in an environment variable. Empty by default. Only needed if a native app's documentation asks for it. See [Native apps](https://www.grampsweb.org/install_setup/oidc/#native-apps)

#### Built-in OIDC providers

For built-in providers (Google, Microsoft), use these settings:

Key | Description
----|-------------
`OIDC_GOOGLE_CLIENT_ID` | Client ID for Google OAuth
`OIDC_GOOGLE_CLIENT_SECRET` | Client secret for Google OAuth
`OIDC_MICROSOFT_CLIENT_ID` | Client ID for Microsoft OAuth
`OIDC_MICROSOFT_CLIENT_SECRET` | Client secret for Microsoft OAuth
`OIDC_GOOGLE_PKCE` | Boolean, PKCE setting for Google, see [PKCE](https://www.grampsweb.org/install_setup/oidc/#pkce)
`OIDC_MICROSOFT_PKCE` | Boolean, PKCE setting for Microsoft, see [PKCE](https://www.grampsweb.org/install_setup/oidc/#pkce)

#### OIDC Role Mapping

These settings allow you to map OIDC groups/roles from your identity provider to Gramps Web user roles:

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | The claim name in the OIDC token that contains the user's groups/roles. Defaults to "groups"
`OIDC_GROUP_ADMIN` | The group/role name from your OIDC provider that maps to the Gramps "Admin" role
`OIDC_GROUP_OWNER` | The group/role name from your OIDC provider that maps to the Gramps "Owner" role
`OIDC_GROUP_EDITOR` | The group/role name from your OIDC provider that maps to the Gramps "Editor" role
`OIDC_GROUP_CONTRIBUTOR` | The group/role name from your OIDC provider that maps to the Gramps "Contributor" role
`OIDC_GROUP_MEMBER` | The group/role name from your OIDC provider that maps to the Gramps "Member" role
`OIDC_GROUP_GUEST` | The group/role name from your OIDC provider that maps to the Gramps "Guest" role

### Settings only for AI features

These settings are needed if you want to use AI chat. See [Setting up AI chat](https://www.grampsweb.org/install_setup/chat/) for details.

:::note
The `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` and `VECTOR_EMBEDDING_API_KEY` settings for semantic search are ignored since Gramps Web API 3.25, which removed semantic search. AI chat only needs `LLM_MODEL`.
:::

Key | Description
----|-------------
`LLM_BASE_URL` | Base URL for the OpenAI-compatible chat API. Defaults to `None`, which uses the OpenAI API.
`LLM_MODEL` | The model to use for the OpenAI-compatible chat API. If unset (the default), chat is disabled. As of v3.6.0, the AI assistant uses Pydantic AI with tool calling capabilities.
`LLM_MAX_OUTPUT_TOKENS` | Maximum number of tokens the model may generate in a single response. Unset by default, leaving the limit to the model server. Useful for model servers without a limit of their own, where a response could otherwise go on indefinitely.
`LLM_MAX_REQUESTS` | Maximum number of requests to the model for a single question. Defaults to 15. See [Limits per question](https://www.grampsweb.org/install_setup/chat/#limits-per-question)
`LLM_MAX_TOKENS` | Maximum number of tokens, input and output together, that all requests for a single question may use. Defaults to 200000. See [Limits per question](https://www.grampsweb.org/install_setup/chat/#limits-per-question)
`LLM_MAX_CONTEXT_LENGTH` | Character limit for the family tree context provided to the LLM. Defaults to 50000.
`LLM_SYSTEM_PROMPT` | Custom system prompt for the LLM chat assistant (v3.6.0+). If unset, uses the default genealogy-optimized prompt.
`LLM_VISION` | Boolean, whether users can attach images to their questions (v3.26.0+). Only enable it if the model accepts images. Defaults to `False`. See [Images in questions](https://www.grampsweb.org/install_setup/chat/#images-in-questions)
`LLM_ALLOW_WRITE_PROPOSALS` | Boolean, whether the assistant can propose changes to the tree for users to review and apply (v3.26.0+). Defaults to `False`. See [Letting the assistant propose changes](https://www.grampsweb.org/install_setup/chat/#letting-the-assistant-propose-changes)
`LLM_DOCS_URL` | URL of the documentation index that the assistant reads to answer questions about Gramps Web itself (v3.27.0+). Defaults to `https://www.grampsweb.org/llms.txt`. Set it to an empty string to turn the documentation tool off. See [Questions about Gramps Web](https://www.grampsweb.org/install_setup/chat/#questions-about-gramps-web)


## Example configuration file

A minimal configuration file for production could look like this:
```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"
EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Use implicit SSL for port 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # your SMTP password
DEFAULT_FROM_EMAIL="gramps@example.com"
```
