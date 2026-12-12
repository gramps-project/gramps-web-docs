---
title: Gerenciar usuários
description: Como proprietários de árvores genealógicas visualizam, adicionam, editam, excluem e exportam contas de usuários e definem suas funções e permissões de chat com IA no Gramps Web.
---

A interface de gerenciamento de usuários está acessível em **Configurações > Gerenciar usuários** (o ícone de usuário na barra superior do aplicativo). Ela está disponível apenas para usuários com a função Proprietário ou Administrador.

## Funções dos usuários

Consulte [Sistema de usuários](../../install_setup/users/) para obter uma descrição completa das funções de usuário disponíveis e suas permissões. A principal diferença entre convidados e membros é que os convidados não podem ver [registros privados](../../user-guide/privacy/), portanto, escolha a função em conjunto com o que você marca como privado.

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

Essa é a principal maneira de **ativar um usuário que acabou de se registrar**: altere a função de *desativado* para qualquer função ativa (por exemplo, Membro ou Editor).

A caixa de diálogo de edição também pode vincular a conta à pessoa da árvore que a utiliza (Gramps Web API 3.27 ou posterior). Se o usuário não tiver escolhido uma [Pessoa inicial](../../user-guide/first-login/) em um dispositivo, a pessoa vinculada será usada. Os usuários podem ver o vínculo nas configurações, mas não podem alterá-lo. Em uma configuração com várias árvores, somente usuários da sua própria árvore podem ser vinculados.

Se o link em um e-mail de boas-vindas (consulte [abaixo](#add-a-user-manually)) tiver expirado, **Enviar e-mail de boas-vindas** na caixa de diálogo de edição enviará um novo.

Os endereços de e-mail não precisam ser exclusivos (desde o Gramps Web API 3.22), portanto, várias contas podem compartilhar o mesmo endereço.

Desativar um usuário ou alterar sua senha encerra todas as sessões dele em até 15 minutos.

:::note
Os proprietários não podem editar, alterar a senha ou excluir usuários com uma função superior, como o administrador do site. Usuários com a mesma função, como dois proprietários de uma árvore, podem gerenciar uns aos outros.
:::

## Adicionar um usuário manualmente

Clique no ícone de **adicionar usuário** (adicionar pessoa) acima da tabela para criar uma nova conta de usuário diretamente, sem exigir o autorregistro. Preencha o nome de usuário, o nome completo, o endereço de e-mail, a senha e a função na caixa de diálogo e clique em **Salvar**.

Se o servidor puder [enviar e-mails](../../install_setup/configuration/) e executar o Gramps Web API 3.27 ou posterior, você poderá deixar a senha para o usuário: com **Enviar e-mail de boas-vindas** marcado, o usuário receberá um e-mail com um link para escolhê-la.

## Mesclar dois usuários

Se alguém tiver duas contas – por exemplo, uma criada por autorregistro e outra por logon único –, um administrador do site poderá mesclá-las com **Mesclar em…** na caixa de diálogo de edição da conta a ser removida (Gramps Web API 3.26 ou posterior). Essa conta será excluída, e os métodos de login e o histórico de edições serão transferidos para a conta mantida.

## Excluir um usuário

Clique no ícone de exclusão (lixeira) em qualquer linha e confirme na caixa de diálogo. Essa ação não pode ser desfeita.

:::note
Para evitar que uma árvore fique sem ninguém que possa administrá-la, você não pode reduzir sua própria função para uma abaixo de Proprietário nem excluir sua própria conta se for o único Proprietário ou Administrador da árvore. Promova outro usuário a Proprietário primeiro. Um administrador ainda pode alterar ou remover o último proprietário da árvore de outro usuário, pois pode nomear um novo.
:::

## Exportar e importar contas de usuário

Esses botões são úteis ao [migrar para uma instância diferente do Gramps Web](../export/).

- **Exportar detalhes dos usuários** (ícone de download) – baixa um arquivo JSON contendo todas as contas de usuário (sem as senhas, pois elas são armazenadas de forma criptografada).
- **Importar contas de usuário** (ícone de adicionar grupo) – carrega um arquivo JSON exportado anteriormente para criar contas de usuário em massa. Todos os usuários importados precisarão definir uma nova senha por meio do link "Esqueci minha senha", pois as senhas não podem ser transferidas.

## Link de registro (somente em configurações com várias árvores)

Em uma configuração com várias árvores, o link de registro para novos usuários é exibido na parte superior da página de gerenciamento de usuários. Você pode copiar esse link e compartilhá-lo com as pessoas que deseja convidar a registrar uma conta na sua árvore.

:::note
Em uma configuração com uma única árvore, há um link genérico "Registrar" na página de login; o link de registro por árvore só é necessário em instalações com várias árvores.
:::

## Permissões de chat com IA

Se o chat com IA tiver sido ativado no servidor, uma lista suspensa na parte superior da página permite controlar quais funções de usuário podem usar o recurso de chat:

- Todos (incluindo convidados)
- Membro ou superior
- Colaborador ou superior
- Editor ou superior
- Somente proprietários e administradores
- Ninguém (desativar o chat para todos os usuários)
