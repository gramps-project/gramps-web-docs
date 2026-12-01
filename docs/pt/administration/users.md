---
title: Gerenciar usuários
description: Como proprietários de árvores genealógicas visualizam, adicionam, editam, excluem e exportam contas de usuário e definem suas funções e permissões de chat de IA no Gramps Web.
---

A interface de gerenciamento de usuários está acessível em **Configurações > Gerenciar usuários** (o ícone de usuário na barra superior do aplicativo). Ela está disponível somente para usuários com a função de Proprietário ou Administrador.

## Funções de usuário

Consulte [Sistema de usuários](../../install_setup/users/) para obter uma descrição completa das funções de usuário disponíveis e de suas permissões. A principal diferença entre convidados e membros é que os convidados não podem ver [registros privados](../../user-guide/privacy/); portanto, escolha a função em conjunto com o que você marca como privado.

## Visualizar e filtrar usuários

A página de gerenciamento de usuários mostra uma tabela com todas as contas de usuário registradas e as seguintes colunas:

- **Nome de usuário** – o nome usado para fazer login
- **Nome completo** – o nome de exibição
- **E-mail** – o endereço de e-mail do usuário
- **Função** – a função atribuída (Convidado, Membro, Colaborador, Editor, Proprietário ou Administrador)
- **Origem da conta** – "Senha" (conta local) ou o nome de um provedor de identidade externo (por exemplo, ao usar OIDC)

Use o campo de pesquisa e a lista suspensa de funções na parte superior da tabela para filtrar a lista. Clique no botão de limpar filtros para redefinir todos os filtros.

## Editar um usuário

Clique no ícone de edição (lápis) em qualquer linha para abrir a caixa de diálogo de edição. Você pode alterar:

- Nome completo
- Endereço de e-mail
- Função

Esta é a principal maneira de **ativar um usuário que acabou de se registrar**: altere a função de *desabilitado* para qualquer função ativa (por exemplo, Membro ou Editor).

Os endereços de e-mail não precisam ser exclusivos (desde a versão 3.22 da API do Gramps Web), portanto, várias contas podem compartilhar o mesmo endereço.

Desabilitar um usuário ou alterar sua senha encerra todas as sessões desse usuário em até 15 minutos.

:::note
Os proprietários não podem editar, alterar a senha ou excluir usuários com uma função superior, como o administrador do site. Usuários com a mesma função, como dois proprietários de uma árvore, podem gerenciar uns aos outros.
:::

## Adicionar um usuário manualmente

Clique no ícone de **adicionar usuário** (adicionar pessoa) acima da tabela para criar uma nova conta de usuário diretamente, sem exigir o autorregistro. Preencha o nome de usuário, o nome completo, o endereço de e-mail, a senha e a função na caixa de diálogo e clique em **Salvar**.

## Excluir um usuário

Clique no ícone de exclusão (lixeira) em qualquer linha e confirme na caixa de diálogo. Esta ação não pode ser desfeita.

:::note
Para evitar que uma árvore fique sem ninguém que possa administrá-la, você não pode reduzir sua própria função para uma função abaixo de Proprietário nem excluir sua própria conta se você for o único Proprietário ou Administrador da árvore. Primeiro, promova outro usuário a Proprietário. Um administrador ainda pode alterar ou remover o último proprietário da árvore de outro usuário, pois pode nomear um novo proprietário.
:::

## Exportar e importar contas de usuário

Esses botões são úteis ao [migrar para outra instância do Gramps Web](../export/).

- **Exportar detalhes dos usuários** (ícone de download) – baixa um arquivo JSON contendo todas as contas de usuário (sem senhas, pois as senhas são armazenadas de forma criptografada).
- **Importar contas de usuário** (ícone de adicionar grupo) – envia um arquivo JSON exportado anteriormente para criar contas de usuário em massa. Todos os usuários importados precisarão definir uma nova senha por meio do link "Esqueci a senha", pois as senhas não podem ser transferidas.

## Link de registro (somente configuração com várias árvores)

Em uma configuração com várias árvores, o link de registro para novos usuários é exibido na parte superior da página de gerenciamento de usuários. Você pode copiar esse link e compartilhá-lo com as pessoas que deseja convidar para registrar uma conta na sua árvore.

:::note
Em uma configuração com uma única árvore, há um link genérico "Registrar" na página de login; o link de registro específico da árvore só é necessário em instalações com várias árvores.
:::

## Permissões de chat de IA

Se o chat de IA tiver sido habilitado no servidor, uma lista suspensa na parte superior da página permitirá controlar quais funções de usuário têm permissão para usar o recurso de chat:

- Todos (incluindo convidados)
- Membro e superiores
- Colaborador e superiores
- Editor e superiores
- Somente proprietários e administradores
- Ninguém (desabilitar o chat para todos os usuários)
