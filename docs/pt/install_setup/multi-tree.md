---
title: Configuração para hospedar várias árvores
description: Como hospedar várias árvores genealógicas separadas em um único servidor Gramps Web e como adicionar árvores e usuários a elas.
---

Por padrão, o Gramps Web permite acessar apenas um único banco de dados de árvore genealógica (“árvore”), especificado no arquivo de configuração.

No entanto, a partir da versão 0.7.0 do back-end da API do Gramps Web, também é possível disponibilizar várias árvores a partir de uma única instalação. No entanto, cada usuário está (atualmente) vinculado a uma única árvore, portanto, essa configuração não é adequada para compartilhar árvores entre usuários, mas sim para hospedar várias instâncias isoladas do Gramps Web.

## Ativar o suporte a várias árvores

Para ativar o suporte a várias árvores, a opção de configuração `TREE` deve ser definida como um único asterisco `*`, por exemplo, em um arquivo de configuração:

```python
TREE = "*"
```

Isso tornará acessíveis todas as árvores no diretório de banco de dados do Gramps no servidor (desde que o usuário tenha permissões suficientes). O ID da árvore é o nome do subdiretório. Você pode listar as árvores existentes (nomes e IDs) com o comando

```bash
python -m gramps_webapi --config /app/config/config.cfg tree list
```

Além disso, você deve definir a opção de configuração `MEDIA_PREFIX_TREE` como `True` para garantir que os arquivos de mídia sejam armazenados em subpastas separadas. Caso contrário, você poderá acessar arquivos de mídia pertencentes a uma árvore para a qual não tem permissão!

## Adicionar uma conta de usuário a uma árvore específica

Para adicionar um usuário a uma árvore específica, basta adicionar a opção de linha de comando `--tree TREEID` ao comando de adição de usuário. Você também pode fazer uma solicitação POST ao endpoint `/users/` com a propriedade `tree` definida na carga JSON.

Os nomes de usuário devem ser exclusivos em *todas* as árvores. Os endereços de e-mail não precisam ser exclusivos (desde a API do Gramps Web 3.22), portanto, a mesma pessoa pode, por exemplo, ter contas em várias árvores usando um único endereço de e-mail.

## Criar uma nova árvore

Para criar uma nova árvore, recomenda-se fazer uma solicitação POST ao endpoint `/trees/` em vez de usar a CLI do Gramps. Isso usará um UUIDv4 como ID da árvore, o que proporciona segurança adicional, pois o nome não pode ser adivinhado. As árvores recém-criadas usam o back-end de banco de dados definido na opção de configuração `NEW_DB_BACKEND`: SQLite (o padrão) ou SharedPostgreSQL. Consulte [Usando um banco de dados PostgreSQL](../postgres/) para obter detalhes.


## Autorizar

Para autorizar (obter um token), são necessários apenas o nome de usuário e a senha, assim como no modo de árvore única, pois o ID da árvore é conhecido para cada usuário e, portanto, não é necessário fornecê-lo.


## Migrar arquivos de mídia existentes

Se você quiser migrar uma instância existente do Gramps Web para o suporte a várias árvores e estiver usando arquivos de mídia locais, basta movê-los para uma subpasta do local original cujo nome seja o ID da árvore.

Se você estiver usando arquivos de mídia hospedados no S3, poderá usar o script fornecido no diretório `scripts` do repositório `gramps-web-api`:

```bash
python scripts/s3_rename.py BUCKET_NAME TREE_ID
```

Isso pressupõe que as chaves de acesso relevantes já estejam definidas como variáveis de ambiente.


## Migrar o banco de dados de usuários existente

Se você quiser ativar o suporte a várias árvores e reutilizar usuários existentes, precisará atribuí-los a uma árvore específica. Você pode usar o seguinte comando fornecido para esse fim:

```bash
python -m gramps_webapi --config /app/config/config.cfg user fill-tree TREE_ID
```


## Personalizar o frontend

A página de registro acessível a partir da página de login não funciona em uma configuração com várias árvores, pois é necessário especificar uma árvore para o registro. Portanto, é recomendável definir `hideRegisterLink` como `true` na [configuração do frontend](../frontend-config/).
