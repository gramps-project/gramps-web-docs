---
title: Usando um banco de dados PostgreSQL
description: Como armazenar as árvores genealógicas do Gramps Web, o banco de dados de usuários e o índice de pesquisa no PostgreSQL em vez do SQLite.
---

Por padrão, o Gramps Web armazena cada árvore genealógica em seu próprio arquivo de banco de dados SQLite. Isso não requer nenhum serviço adicional, os backups são tão simples quanto copiar arquivos e funciona bem para a maioria das instalações, incluindo aquelas que [hospedam várias árvores](../multi-tree/).

Como alternativa, as árvores genealógicas podem ser hospedadas em um servidor PostgreSQL usando o complemento SharedPostgreSQL, que mantém todas as árvores em um único banco de dados. Isso pode fazer sentido se você já executa um servidor PostgreSQL e deseja gerenciar backups e monitoramento nele, ou se espera que muitos usuários editem ao mesmo tempo. O PostgreSQL também pode hospedar o [banco de dados de usuários](#using-a-postgresql-database-for-the-user-database) e o [índice de pesquisa](#using-a-postgresql-database-for-the-search-index), independentemente de onde as árvores genealógicas estejam armazenadas.

:::caution[Complemento PostgreSQL obsoleto]
O complemento PostgreSQL antigo, que armazena uma única árvore genealógica por banco de dados, está obsoleto desde o Gramps Web API 3.24 e não será mais compatível com o Gramps Web API 4.0, pois não é compatível com a hospedagem de várias árvores, que se torna o padrão nessa versão. Se você o estiver usando, consulte [Movendo uma árvore do complemento PostgreSQL para o SharedPostgreSQL](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql).
:::

## Configurando o servidor PostgreSQL

A opção mais fácil é executar o servidor PostgreSQL em um contêiner no mesmo host Docker que o Gramps Web, usando o Docker Compose.

O Gramps precisa que as localidades estejam instaladas no servidor PostgreSQL para ordenar objetos corretamente em diferentes idiomas, e as imagens padrão do PostgreSQL não incluem nenhuma. A imagem [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) as adiciona. Para usá-la, adicione a seguinte seção ao seu `docker-compose.yml`:
```yaml
  postgres_gramps:
    image: ghcr.io/davidmstraub/gramps-postgres:latest
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: postgres_password_admin
      POSTGRES_PASSWORD_GRAMPS: postgres_password_gramps
      POSTGRES_PASSWORD_GRAMPS_USER: postgres_password_gramps_user
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
e também adicione `postgres_data:` como chave na seção `volumes:` deste arquivo YAML. A imagem contém dois bancos de dados, cada um com seu próprio usuário e senha: `gramps`, para os dados genealógicos, e `grampswebuser`, para o banco de dados de usuários do Gramps Web.

Se você usar seu próprio servidor PostgreSQL, crie um banco de dados chamado `gramps` no qual o usuário configurado possa criar tabelas e certifique-se de que as localidades necessárias para seus usuários estejam instaladas.

## Configurando o Gramps Web

Novas árvores genealógicas são criadas no banco de dados SharedPostgreSQL quando o Gramps Web é executado no [modo de várias árvores](../multi-tree/) e a opção de configuração `NEW_DB_BACKEND` está definida como `sharedpostgresql`. Com a configuração do Docker Compose acima, adicione o seguinte sob a chave `environment:` do serviço `grampsweb` em `docker-compose.yml`:

```yaml
      # enable multi-tree mode
      GRAMPSWEB_TREE: "*"
      GRAMPSWEB_MEDIA_PREFIX_TREE: true
      # create new trees in the SharedPostgreSQL database
      GRAMPSWEB_NEW_DB_BACKEND: sharedpostgresql
      # The host and port of the PostgreSQL server. The
      # host is the name of the PostgreSQL service above
      GRAMPSWEB_POSTGRES_HOST: postgres_gramps
      GRAMPSWEB_POSTGRES_PORT: 5432
      # The credentials must agree with the ones used for
      # the PostgreSQL container
      GRAMPSWEB_POSTGRES_USER: gramps
      GRAMPSWEB_POSTGRES_PASSWORD: postgres_password_gramps
```

Consulte [Configuração](../configuration/) para obter uma descrição de todas essas opções. Observe que o host e a porta são salvos com cada árvore quando ela é criada, portanto, alterá-los posteriormente afeta apenas as novas árvores.

## Criando uma árvore e importando dados

Para criar uma nova árvore, faça uma requisição POST ao endpoint `/trees/`, conforme descrito em [Configuração para hospedar várias árvores](../multi-tree/#create-a-new-tree). A resposta contém o ID da nova árvore, que você precisa para [criar a conta do proprietário da árvore](../../administration/owner/#multi-tree-setup-create-tree-owner-account).

Depois que o proprietário da árvore fizer login, ele poderá [importar](../../administration/import/) uma árvore genealógica existente, por exemplo, um arquivo XML do Gramps exportado do Gramps Desktop, por meio da interface web.

## Usando um banco de dados PostgreSQL para o banco de dados de usuários

O banco de dados de usuários geralmente é um arquivo SQLite, independentemente de onde as árvores genealógicas estejam hospedadas. Para usar o PostgreSQL, defina a opção de configuração `USER_DB_URI` como a URL de um banco de dados PostgreSQL. Com a imagem `gramps-postgres` acima, use o banco de dados `grampswebuser`:
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## Usando um banco de dados PostgreSQL para o índice de pesquisa

O índice de pesquisa também é armazenado no SQLite por padrão. Para usar o PostgreSQL, defina a opção de configuração `SEARCH_INDEX_DB_URI` como a URL de um banco de dados PostgreSQL. Com a imagem `gramps-postgres` acima, você pode usar o banco de dados `gramps`, independentemente de suas árvores genealógicas também estarem hospedadas nele:
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

O índice de pesquisa requer o PostgreSQL 12 ou mais recente.

## Movendo uma árvore do complemento PostgreSQL para o SharedPostgreSQL

Instalações mais antigas podem hospedar sua árvore genealógica com o complemento PostgreSQL, que armazena uma única árvore por banco de dados e está obsoleto. Para descobrir qual complemento uma árvore usa, examine o arquivo `database.txt` no subdiretório da árvore dentro do diretório do banco de dados do Gramps: ele contém `postgresql` para o complemento PostgreSQL obsoleto e `sharedpostgresql` para o SharedPostgreSQL.

Para mover uma árvore do complemento PostgreSQL para o SharedPostgreSQL dentro da mesma instalação, mantendo suas contas de usuário e arquivos de mídia:

1. [Exporte sua árvore genealógica](../../administration/export/#export-the-family-tree-as-gramps-xml) como um arquivo XML do Gramps (`.gramps`), usando uma conta que possa visualizar registros privados.
2. Altere sua configuração conforme descrito em [Configurando o Gramps Web](#configuring-gramps-web). Você pode continuar usando seu contêiner `gramps-postgres` existente.
3. [Crie uma nova árvore](../multi-tree/#create-a-new-tree) e anote o ID da árvore.
4. Atribua suas contas de usuário existentes à nova árvore, conforme descrito em [Migrar o banco de dados de usuários existente](../multi-tree/#migrate-existing-user-database).
5. Mova seus arquivos de mídia para o local esperado para a nova árvore, conforme descrito em [Migrar arquivos de mídia existentes](../multi-tree/#migrate-existing-media-files).
6. Faça login e [importe](../../administration/import/) o arquivo XML do Gramps para a nova árvore.

Mantenha o arquivo XML do Gramps até verificar se a nova árvore está completa.

Se você estiver movendo para uma instalação separada do Gramps Web, siga as etapas em [Mover para uma instância diferente do Gramps Web](../../administration/export/#move-to-a-different-gramps-web-instance).

## Problemas

Em caso de problemas, monitore a saída do log do Gramps Web e do servidor PostgreSQL. No caso do Docker, isso é feito com

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Se você suspeitar que há um problema com o Gramps Web (ou com a documentação), registre um problema [no Github](https://github.com/gramps-project/gramps-web-api/issues).
