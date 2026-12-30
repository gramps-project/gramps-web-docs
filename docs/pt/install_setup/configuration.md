---
title: Configuração do servidor
description: Como configurar o servidor do Gramps Web com um arquivo de configuração ou variáveis de ambiente, com uma lista de todas as opções e um exemplo.
---

Usando a imagem Docker padrão, toda a configuração necessária pode ser feita pelo navegador. No entanto, dependendo da implantação, pode ser necessário personalizar a configuração do servidor.

Esta página lista todos os métodos para alterar a configuração e todas as opções de configuração existentes.


## Arquivo de configuração versus variáveis de ambiente

Para as configurações, você pode usar um arquivo de configuração ou variáveis de ambiente.

Ao usar a [configuração baseada no Docker Compose](../deployment/), você pode incluir um arquivo de configuração adicionando o seguinte item de lista sob a chave `volumes:` no bloco `grampsweb:`:

```yaml
      - /path/to/config.cfg:/app/config/config.cfg
```
onde `/path/to/config.cfg` é o caminho para o arquivo de configuração no sistema de arquivos do seu servidor (o lado direito refere-se ao caminho no contêiner e não deve ser alterado).

Ao usar variáveis de ambiente,

- prefixe cada nome de configuração com `GRAMPSWEB_` para obter o nome da variável de ambiente
- use dois sublinhados para configurações de dicionário aninhadas, por exemplo, `GRAMPSWEB_THUMBNAIL_CACHE_CONFIG__CACHE_DEFAULT_TIMEOUT` definirá o valor da opção de configuração `THUMBNAIL_CACHE_CONFIG['CACHE_DEFAULT_TIMEOUT']`

Observe que as opções de configuração definidas pelo ambiente têm precedência sobre as do arquivo de configuração. Se ambas estiverem presentes, a variável de ambiente terá precedência.

:::caution[Variáveis de ambiente sem prefixo estão obsoletas]
Por razões históricas, algumas configurações — `TREE`, `SECRET_KEY`, `USER_DB_URI`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `MEDIA_BASE_DIR`, `SEARCH_INDEX_DIR`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`, `BASE_URL` e `STATIC_PATH` — ainda podem ser definidas por uma variável de ambiente *sem* o prefixo `GRAMPSWEB_`. Isso está obsoleto, registra um aviso na inicialização e deixará de funcionar em uma versão futura. Use sempre a forma com prefixo, por exemplo, `GRAMPSWEB_TREE` em vez de `TREE`.

Observe que isso diz respeito apenas às variáveis de ambiente. Em um arquivo de configuração, os nomes das configurações são sempre usados sem prefixo.
:::

:::tip[Verificando opções obsoletas]
As opções de configuração obsoletas das quais o seu servidor ainda depende — como variáveis de ambiente sem prefixo, `SEARCH_INDEX_DIR` ou `EMAIL_USE_TLS` — são registradas como avisos na inicialização. Desde o Gramps Web API 3.22, elas também são listadas, juntamente com sua substituição e a versão na qual o suporte será removido, no topo da página **Informações do sistema** (acessível pelo ícone de usuário na barra superior do aplicativo) quando você estiver conectado como administrador.

As configurações de e-mail e a URL base que o assistente de primeira execução de versões antigas armazenava no banco de dados também são listadas ali. Defina-as na sua configuração com os valores armazenados; o aviso desaparecerá assim que coincidirem.
:::

## Configurações existentes
As seguintes opções de configuração existem.

### Configurações obrigatórias

Chave | Descrição
----|-------------
`TREE` | O nome do banco de dados da árvore genealógica a ser usado. Mostre as árvores disponíveis com `gramps -l`. Se não existir uma árvore com esse nome, uma nova árvore vazia será criada.
`SECRET_KEY` | A chave secreta do flask. O segredo não deve ser compartilhado publicamente. Alterá-lo invalidará todos os tokens de acesso.
`USER_DB_URI` | A URL do banco de dados de usuários. Qualquer URL compatível com SQLAlchemy é permitida.
`CELERY_CONFIG` | Configurações da fila de tarefas em segundo plano do Celery. Obrigatória em produção, juntamente com um worker Celery em execução; sem ela, tarefas longas bloqueiam o servidor e podem ser encerradas antes de terminarem. Só pode ser omitida para desenvolvimento ou para experimentar o Gramps Web. Defina pelo menos `GRAMPSWEB_CELERY_CONFIG__broker_url` e `GRAMPSWEB_CELERY_CONFIG__result_backend`, por exemplo, como `redis://grampsweb_redis:6379/0`. Consulte o [Celery](https://docs.celeryq.dev/en/stable/userguide/configuration.html) para ver todas as configurações.

:::note
Você pode gerar uma chave secreta segura, por exemplo, com o comando

```
python3 -c "import secrets;print(secrets.token_urlsafe(32))"
```
:::

### Configurações opcionais

Chave | Descrição
----|-------------
`MEDIA_BASE_DIR` | Caminho a ser usado como diretório base para arquivos de mídia, substituindo o diretório base de mídia definido no Gramps. Ao usar [S3](../s3/), deve ter o formato `s3://<bucket_name>`
`TREE_ID` | O nome do diretório do banco de dados da árvore genealógica a ser usado no modo de árvore única (quando `TREE` não está definido como `*`). Quando definido, o servidor identifica a árvore pelo nome do diretório em vez do nome de exibição, o que é mais robusto contra renomeações. Obrigatório se você quiser renomear a árvore pela API. O nome do diretório pode ser encontrado via `GET /api/trees/-` (o campo `id`).
`SEARCH_INDEX_DB_URI` | URL do banco de dados para o índice de pesquisa. Somente `sqlite` ou `postgresql` são permitidos como backends. O padrão é `sqlite:///indexdir/search_index.db`, criando um arquivo SQLite na pasta `indexdir` relativa ao caminho onde o script é executado
`SEARCH_INDEX_DIR` | **Obsoleto** (use `SEARCH_INDEX_DB_URI` em seu lugar). Diretório que contém o índice de pesquisa. Se definido enquanto `SEARCH_INDEX_DB_URI` não estiver definido, a URL do índice de pesquisa será derivada como `sqlite:///<SEARCH_INDEX_DIR>/search_index.db`.
`STATIC_PATH` | Caminho de onde servir arquivos estáticos (por exemplo, um frontend web estático)
`BASE_URL` | URL base na qual a API pode ser acessada (por exemplo, `https://mygramps.mydomain.com/`). Isso é necessário, por exemplo, para criar links corretos de redefinição de senha. O Web Push também exige uma URL HTTPS acessível publicamente; o padrão `http://localhost/` desativa o Web Push. Ao configurar esta opção pelo ambiente, use `GRAMPSWEB_BASE_URL`.
`CORS_ORIGINS` | Origens das quais as solicitações CORS são permitidas. Por padrão, todas são proibidas. Use `"*"` para permitir solicitações de qualquer domínio.
`EMAIL_HOST` | Host do servidor SMTP (por exemplo, para enviar e-mails de redefinição de senha)
`EMAIL_PORT` | Porta do servidor SMTP. o padrão é 465
`EMAIL_HOST_USER` | Nome de usuário do servidor SMTP
`EMAIL_HOST_PASSWORD` | Senha do servidor SMTP
`EMAIL_USE_TLS` | **Obsoleto** (use `EMAIL_USE_SSL` ou `EMAIL_USE_STARTTLS` em seu lugar). Booleano que indica se TLS deve ser usado para enviar e-mails. O padrão é `True`. Ao usar STARTTLS, defina como `False` e use uma porta diferente de 25.
`EMAIL_USE_SSL` | Booleano que indica se SSL/TLS implícito deve ser usado para SMTP (v3.6.0+). O padrão é `True` se `EMAIL_USE_TLS` não estiver definido explicitamente. Normalmente usado com a porta 465.
`EMAIL_USE_STARTTLS` | Booleano que indica se STARTTLS explícito deve ser usado para SMTP (v3.6.0+). O padrão é `False`. Normalmente usado com a porta 587 ou 25.
`DEFAULT_FROM_EMAIL` | Endereço "De" para e-mails automatizados
`THUMBNAIL_CACHE_CONFIG` | Dicionário com configurações para o cache de miniaturas. Consulte o [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) para ver as configurações possíveis.
`REQUEST_CACHE_CONFIG` | Dicionário com configurações para o cache de solicitações. Consulte o [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) para ver as configurações possíveis.
`PERSISTENT_CACHE_CONFIG` | Dicionário com configurações para o cache persistente, usado, por exemplo, para telemetria. Consulte o [Flask-Caching](https://flask-caching.readthedocs.io/en/latest/) para ver as configurações possíveis.
`REPORT_DIR` | Diretório temporário onde será armazenada a saída da execução de relatórios do Gramps
`EXPORT_DIR` | Diretório temporário onde será armazenada a saída da exportação do banco de dados do Gramps
`BACKUP_DIR` | Diretório onde os [backups](../../administration/backups/) são armazenados, em um subdiretório por árvore (v3.24.0+). Se não definido (o padrão), os backups não podem ser armazenados no servidor, mas ainda podem ser restaurados a partir de um arquivo enviado. Use um local persistente, por exemplo, um volume Docker, e de preferência um local que também tenha backup ou seja sincronizado em outro lugar.
`BACKUP_KEEP` | Número de backups armazenados mantidos por árvore; os mais antigos são excluídos quando um novo backup é criado (v3.24.0+). O padrão é `5`
`RATE_LIMIT_BACKUP` | Limite de taxa para criação de backups, por árvore (v3.24.0+). O padrão é `"10 per day"`
`RATE_LIMIT_MEDIA_ARCHIVE` | Limite de taxa para criação de arquivos de mídia na página Exportar. O padrão é `"1 per hour"`
`REGISTRATION_DISABLED` | Se `True`, impede o registro de novos usuários (padrão `False`). Desde o Gramps Web API 3.26, a página de login também oculta o link de registro.
`PROXY_FIX_X_FOR` | Número de proxies reversos confiáveis à frente do Gramps Web (v3.26.0+). Defina como `1` atrás de um único proxy reverso para que os limites de taxa sejam aplicados por cliente, em vez de a todos os usuários em conjunto. O padrão é `0`. Defina-o somente se o servidor for acessível exclusivamente por meio desses proxies.
`DISABLE_TELEMETRY` | Se `True`, desativa a telemetria de estatísticas (padrão `False`). Consulte [telemetria](../telemetry/) para obter detalhes.
`PILLOW_MAX_IMAGE_PIXELS` | Define o parâmetro PIL.Image.MAX_IMAGE_PIXELS, que indica o número de pixels que a imagem processada pode conter. Consulte a [documentação](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS) para obter detalhes.
`MAX_THUMBNAIL_FILE_BYTES` | Define um tamanho máximo rígido para arquivos de miniaturas. O padrão é `50 * 1024 * 1024` (50 MB). Aumentá-lo pode elevar muito o uso de memória e causar falhas por falta de memória ou perda de dados se arquivos grandes forem descompactados na memória.


:::note
Ao usar variáveis de ambiente para a configuração, as opções booleanas como `EMAIL_USE_SSL` devem ser a string `true` ou `false` (diferencia maiúsculas de minúsculas!).
:::

### Configurações para bancos de dados PostgreSQL

Estas configurações são obrigatórias se suas árvores genealógicas estiverem hospedadas em um [banco de dados PostgreSQL](../postgres/) usando o complemento SharedPostgreSQL.

Chave | Descrição
----|-------------
`POSTGRES_USER` | O nome de usuário para a conexão com o banco de dados
`POSTGRES_PASSWORD` | A senha do usuário do banco de dados


### Configurações relevantes para hospedar várias árvores

As configurações a seguir são relevantes ao [hospedar várias árvores](../multi-tree/).


Chave | Descrição
----|-------------
`MEDIA_PREFIX_TREE` | Booleano que indica se uma subpasta separada deve ser usada para os arquivos de mídia de cada árvore. O padrão é `False`, mas é altamente recomendável usar `True` em uma configuração com várias árvores
`NEW_DB_BACKEND` | O backend de banco de dados a ser usado para árvores genealógicas recém-criadas. Deve ser `sqlite` ou `sharedpostgresql`. O padrão é `sqlite`. O valor `postgresql` ainda é aceito, mas está obsoleto, pois o backend PostgreSQL será removido no Gramps Web API 4.0.
`POSTGRES_HOST` | O nome do host do servidor PostgreSQL usado para criar novas árvores ao usar uma configuração com várias árvores e o backend SharedPostgreSQL
`POSTGRES_PORT` | A porta do servidor PostgreSQL usado para criar novas árvores ao usar uma configuração com várias árvores e o backend SharedPostgreSQL


### Configurações para autenticação OIDC

Estas configurações são necessárias se você quiser usar a autenticação OpenID Connect (OIDC) com provedores externos. Para obter instruções detalhadas de configuração e exemplos, consulte [Autenticação OIDC](../oidc/).

Chave | Descrição
----|-------------
`OIDC_ENABLED` | Booleano que indica se a autenticação OIDC deve ser habilitada. O padrão é `False`.
`OIDC_ISSUER` | URL do emissor do provedor OIDC (para provedores OIDC personalizados)
`OIDC_CLIENT_ID` | ID do cliente OAuth (para provedores OIDC personalizados)
`OIDC_CLIENT_SECRET` | Segredo do cliente OAuth (para provedores OIDC personalizados)
`OIDC_NAME` | Nome de exibição personalizado do provedor. O padrão é "OIDC"
`OIDC_SCOPES` | Escopos OAuth. O padrão é "openid email profile"
`OIDC_USERNAME_CLAIM` | A declaração a ser usada para o nome de usuário. O padrão é "preferred_username"
`OIDC_OPENID_CONFIG_URL` | Opcional: URL do endpoint de configuração do OpenID Connect (se não estiver usando `/.well-known/openid-configuration` padrão)
`OIDC_PKCE` | Booleano que indica se PKCE deve ser usado. Se não definido, PKCE será usado quando o documento de descoberta do provedor listar `S256`. Consulte [PKCE](../oidc/#pkce)
`OIDC_DISABLE_LOCAL_AUTH` | Booleano que indica se a autenticação local por nome de usuário/senha deve ser desabilitada. O padrão é `False`
`OIDC_AUTO_REDIRECT` | Booleano que indica se deve haver redirecionamento automático para OIDC quando apenas um provedor estiver configurado. O padrão é `False`
`OIDC_ALLOWED_REDIRECT_URIS` | Lista de URIs `https` nas quais aplicativos nativos podem receber o resultado do login (v3.26.0+), definida como uma lista JSON em uma variável de ambiente. Vazia por padrão. Necessária apenas se a documentação de um aplicativo nativo solicitar isso. Consulte [Aplicativos nativos](../oidc/#native-apps)

#### Provedores OIDC integrados

Para provedores integrados (Google, Microsoft), use estas configurações:

Chave | Descrição
----|-------------
`OIDC_GOOGLE_CLIENT_ID` | ID do cliente para o OAuth do Google
`OIDC_GOOGLE_CLIENT_SECRET` | Segredo do cliente para o OAuth do Google
`OIDC_MICROSOFT_CLIENT_ID` | ID do cliente para o OAuth da Microsoft
`OIDC_MICROSOFT_CLIENT_SECRET` | Segredo do cliente para o OAuth da Microsoft
`OIDC_GOOGLE_PKCE` | Booleano, configuração de PKCE para o Google; consulte [PKCE](../oidc/#pkce)
`OIDC_MICROSOFT_PKCE` | Booleano, configuração de PKCE para a Microsoft; consulte [PKCE](../oidc/#pkce)

#### Mapeamento de funções OIDC

Estas configurações permitem mapear grupos/funções OIDC do seu provedor de identidade para funções de usuário do Gramps Web:

Chave | Descrição
----|-------------
`OIDC_ROLE_CLAIM` | O nome da declaração no token OIDC que contém os grupos/funções do usuário. O padrão é "groups"
`OIDC_GROUP_ADMIN` | O nome do grupo/função do seu provedor OIDC que é mapeado para a função "Administrador" do Gramps
`OIDC_GROUP_OWNER` | O nome do grupo/função do seu provedor OIDC que é mapeado para a função "Proprietário" do Gramps
`OIDC_GROUP_EDITOR` | O nome do grupo/função do seu provedor OIDC que é mapeado para a função "Editor" do Gramps
`OIDC_GROUP_CONTRIBUTOR` | O nome do grupo/função do seu provedor OIDC que é mapeado para a função "Colaborador" do Gramps
`OIDC_GROUP_MEMBER` | O nome do grupo/função do seu provedor OIDC que é mapeado para a função "Membro" do Gramps
`OIDC_GROUP_GUEST` | O nome do grupo/função do seu provedor OIDC que é mapeado para a função "Convidado" do Gramps

### Configurações somente para recursos de IA

Estas configurações são necessárias se você quiser usar o chat de IA. Consulte [Configurando o chat de IA](../chat/) para obter detalhes.

:::note
As configurações `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` e `VECTOR_EMBEDDING_API_KEY` para pesquisa semântica são ignoradas desde o Gramps Web API 3.25, que removeu a pesquisa semântica. O chat de IA precisa apenas de `LLM_MODEL`.
:::

Chave | Descrição
----|-------------
`LLM_BASE_URL` | URL base para a API de chat compatível com OpenAI. O padrão é `None`, que usa a API da OpenAI.
`LLM_MODEL` | O modelo a ser usado para a API de chat compatível com OpenAI. Se não definido (o padrão), o chat será desabilitado. A partir da v3.6.0, o assistente de IA usa Pydantic AI com recursos de chamada de ferramentas.
`LLM_MAX_OUTPUT_TOKENS` | Número máximo de tokens que o modelo pode gerar em uma única resposta. Não definido por padrão, deixando o limite a cargo do servidor do modelo. Útil para servidores de modelos sem limite próprio, nos quais uma resposta poderia continuar indefinidamente.
`LLM_MAX_REQUESTS` | Número máximo de solicitações ao modelo para uma única pergunta. O padrão é 15. Consulte [Limites por pergunta](../chat/#limits-per-question)
`LLM_MAX_TOKENS` | Número máximo de tokens, de entrada e saída juntos, que todas as solicitações de uma única pergunta podem usar. O padrão é 200000. Consulte [Limites por pergunta](../chat/#limits-per-question)
`LLM_MAX_CONTEXT_LENGTH` | Limite de caracteres para o contexto da árvore genealógica fornecido ao LLM. O padrão é 50000.
`LLM_SYSTEM_PROMPT` | Prompt de sistema personalizado para o assistente de chat LLM (v3.6.0+). Se não definido, usa o prompt padrão otimizado para genealogia.
`LLM_VISION` | Booleano que indica se os usuários podem anexar imagens às suas perguntas (v3.26.0+). Habilite-o somente se o modelo aceitar imagens. O padrão é `False`. Consulte [Imagens nas perguntas](../chat/#images-in-questions)
`LLM_ALLOW_WRITE_PROPOSALS` | Booleano que indica se o assistente pode propor alterações na árvore para que os usuários as revisem e apliquem (v3.26.0+). O padrão é `False`. Consulte [Permitir que o assistente proponha alterações](../chat/#letting-the-assistant-propose-changes)
`LLM_DOCS_URL` | URL do índice de documentação que o assistente lê para responder a perguntas sobre o próprio Gramps Web (v3.27.0+). O padrão é `https://www.grampsweb.org/llms.txt`. Defina-o como uma string vazia para desativar a ferramenta de documentação. Consulte [Perguntas sobre o Gramps Web](../chat/#questions-about-gramps-web)


## Exemplo de arquivo de configuração

Um arquivo de configuração mínimo para produção poderia ser assim:
```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # sua chave secreta
USER_DB_URI="sqlite:////path/to/users.sqlite"
EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Use SSL implícito para a porta 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # sua senha SMTP
DEFAULT_FROM_EMAIL="gramps@example.com"
```
