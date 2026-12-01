---
title: Sistema de usuários
description: Quais permissões cada função de usuário no Gramps Web possui e como os administradores do servidor gerenciam usuários na linha de comando.
---

O Gramps Web não foi projetado para ser exposto publicamente na internet, mas apenas para usuários autenticados. As contas de usuário podem ser criadas pelo proprietário do site por meio da linha de comando ou da interface web, ou por autorregistro e aprovação posterior pelo proprietário do site.

## Funções de usuário

As seguintes funções de usuário estão definidas atualmente.

Função | ID da função | Permissões
-----|---------|------------
Convidado | 0 | Visualizar objetos não privados
Membro | 1 | Convidado + visualizar objetos privados
Colaborador* | 2 | Membro + adicionar objetos
Editor | 3 | Colaborador + editar e excluir objetos
Proprietário | 4 | Editor + gerenciar usuários
Administrador | 5 | Proprietário + editar outras árvores em uma configuração com várias árvores

O fato de um registro ser privado é definido por registro; consulte [Registros privados](../../user-guide/privacy/). Nada é privado por padrão, nem mesmo pessoas vivas.

\* Observe que a função de “Colaborador” atualmente tem suporte apenas parcial; por exemplo, não é possível adicionar objetos de família, pois isso implica modificar os objetos de pessoa subjacentes dos membros da família. Recomenda-se usar as outras funções sempre que possível.

## Configurando quem pode usar o chat de IA

Se você [configurou o chat de IA](../chat/), verá aqui uma opção para escolher quais grupos de usuários têm permissão para usar o recurso de chat.

## Gerenciando usuários

Há duas maneiras de gerenciar usuários:

- Com permissões de proprietário usando a interface web
- Na linha de comando no servidor

A conta de proprietário necessária para acessar o aplicativo web pela primeira vez pode ser adicionada no assistente de integração, que é iniciado automaticamente ao acessar o Gramps Web com um banco de dados de usuários vazio.

### Gerenciando usuários na linha de comando

Ao usar o [Docker Compose](../deployment/), o comando básico é

```bash
docker compose run grampsweb python3 -m gramps_webapi user COMMAND [ARGS]
```

O `COMMAND` pode ser `add`, `set-password` ou `delete`. Use `--help` para exibir a sintaxe e as possíveis opções de configuração de `[ARGS]`.

`set-password NAME` define uma nova senha para um usuário existente sem precisar da senha antiga, por exemplo, quando ninguém mais consegue fazer login e o e-mail não está configurado para redefinições de senha (Gramps Web API 3.26+). A senha é solicitada duas vezes sem ser exibida, para que não fique registrada no histórico do shell. Todas as sessões do usuário são encerradas.

### Aprovando usuários autorregistrados

Quando um usuário faz autorregistro, ele não recebe acesso imediato. Um e-mail é enviado ao proprietário da árvore sobre o novo registro de usuário, e o usuário recebe uma solicitação por e-mail para confirmar seu endereço de e-mail. A confirmação bem-sucedida do endereço de e-mail altera a função do usuário de `unconfirmed` para `disabled`. Enquanto a conta de usuário estiver em qualquer uma dessas duas funções, o usuário não poderá fazer login. O proprietário da árvore deve analisar a solicitação do usuário e atribuir-lhe uma função apropriada antes que ele possa fazer login.
