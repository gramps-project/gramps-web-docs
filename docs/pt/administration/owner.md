---
title: Crie uma conta para o proprietário da árvore
description: Como criar a primeira conta de administrador ou proprietário da árvore de uma nova instância do Gramps Web, para configurações de árvore única e de várias árvores.
---

Antes de começar a usar o Gramps Web, você precisa criar uma conta para o proprietário da árvore. Se não existir nenhuma conta de usuário para uma determinada árvore, será exibido um formulário para criar uma conta. O formulário depende de a configuração do servidor ser para uma única árvore ou para várias árvores.

## Configuração de árvore única: criar uma conta de administrador

Em um servidor com configuração de árvore única, quando ainda não existe nenhuma conta de usuário, abrir o Gramps Web exibe um formulário para criar uma conta de administrador. O usuário administrador será tanto o proprietário da (única) árvore quanto o administrador da instalação. O formulário também permite definir a configuração de e-mail necessária para as notificações por e-mail (por exemplo, para redefinir a senha de um usuário). Se a configuração de e-mail já tiver sido adicionada por meio de um arquivo de configuração ou de variáveis de ambiente no servidor, esta parte do formulário pode ser deixada vazia.

A senha deve ser inserida duas vezes; o formulário só poderá ser enviado quando ambas as entradas coincidirem.

Se a instância já tiver sido configurada, abrir o endereço do formulário exibirá uma mensagem solicitando que você faça login com uma conta existente.

## Configuração de várias árvores: criar uma conta de administrador

Em uma configuração de várias árvores, o mesmo formulário para criar uma conta de administrador será exibido se não existirem usuários *em nenhuma árvore*, ou seja, quando o servidor acabou de ser criado.

## Configuração de várias árvores: criar uma conta de proprietário da árvore

Em uma configuração de várias árvores, cada usuário está associado a uma única árvore. Mesmo que já existam usuários em outras árvores, um proprietário da árvore poderá ser criado na interface web se ainda não existir nenhum proprietário *para esta árvore*.

No entanto, o formulário de criação do proprietário não será exibido automaticamente na página inicial do Gramps Web, que é a mesma para todas as árvores. Em vez disso, ele pode ser acessado em `https://my-gramps-instance/firstrun/my-tree-id`, onde `https://my-gramps-instance` é o endereço base da sua instalação do Gramps Web e `my-tree-id` é o ID da sua árvore.

Um possível fluxo de trabalho para um administrador do site criar uma nova árvore é

- Criar uma árvore por meio da API REST, obtendo o ID da nova árvore
- Compartilhar o link para o formulário de criação do proprietário com o ID apropriado da árvore com o futuro proprietário da árvore

O formulário de criação do proprietário da árvore é análogo ao formulário de criação do administrador descrito acima, exceto pelo fato de não permitir alterar a configuração de e-mail (o que só é permitido para administradores).
