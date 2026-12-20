---
title: Gerenciar usuários
description: Como os proprietários de árvores genealógicas visualizam, adicionam, editam, excluem e exportam contas de usuário, além de definir suas funções e permissões de bate-papo com IA no Gramps Web.
---

A interface de gerenciamento de usuários está acessível em **Configurações > Gerenciar usuários** (o ícone de usuário na barra superior do aplicativo). Ela só está disponível para usuários com a função de Proprietário ou Administrador.

## Funções de usuário

Consulte [Sistema de usuários](../../install_setup/users/) para obter uma descrição completa das funções de usuário disponíveis e suas permissões. A principal diferença entre convidados e membros é que os convidados não podem ver [registros privados](../../user-guide/privacy/); portanto, escolha a função em conjunto com o que você marca como privado.

## Visualizar e filtrar usuários

As contas que ainda não podem iniciar sessão são listadas separadamente em **Contas pendentes**: usuários *não confirmados* ainda não confirmaram seu endereço de e-mail, e usuários *desativados* estão aguardando que você [atribua uma função a eles](#edit-a-user). A seção só é exibida enquanto houver contas desse tipo, e os filtros abaixo dela não se aplicam a ela.

**Métodos de início de sessão vinculados** lista os provedores externos (consulte [Autenticação OIDC](../../install_setup/oidc/)) que um usuário vinculou. Isso não informa se o usuário também pode iniciar sessão com uma senha.

## Editar um usuário

Clique no ícone de edição (lápis) em qualquer linha para abrir a caixa de diálogo de edição. Você pode alterar:

- Nome completo
- Endereço de e-mail
- Função

Essa é a principal maneira de **ativar um usuário que acabou de se registrar por conta própria**: altere a função dele de *desativado* para qualquer função ativa (por exemplo, Membro ou Editor).

A caixa de diálogo de edição também pode vincular a conta à pessoa na árvore que a utiliza (Gramps Web API 3.27 ou posterior). Se o usuário não tiver escolhido uma [Pessoa inicial](../../user-guide/first-login/) em um dispositivo, a pessoa vinculada será usada. Os usuários podem ver o vínculo em suas configurações, mas não podem alterá-lo. Em uma configuração com várias árvores, somente usuários da sua própria árvore podem ser vinculados.

Se o link em um e-mail de boas-vindas (consulte [abaixo](#add-a-user-manually)) tiver expirado, **Enviar e-mail de boas-vindas** na caixa de diálogo de edição enviará um novo.

Os endereços de e-mail não precisam ser exclusivos (desde o Gramps Web API 3.22), portanto, várias contas podem compartilhar o mesmo endereço.

Desativar um usuário ou alterar a senha dele encerra todas as sessões dele em até 15 minutos.

:::note
Os proprietários não podem editar, alterar a senha ou excluir usuários com uma função superior, como o administrador do site. Usuários com a mesma função, como dois proprietários de uma árvore, podem gerenciar uns aos outros.
:::

## Adicionar um usuário manualmente

Clique em **Adicionar um novo usuário** para criar uma conta sem exigir o registro por conta própria.

Se o servidor puder [enviar e-mails](../../install_setup/configuration/) e executar o Gramps Web API 3.27 ou posterior, você poderá deixar a senha a cargo do usuário: com **Enviar e-mail de boas-vindas** marcado, o usuário receberá um e-mail com um link para escolhê-la.

## Mesclar dois usuários

Se alguém tiver duas contas – por exemplo, uma criada por registro próprio e outra por logon único –, um administrador do site poderá mesclá-las com **Mesclar em…** na caixa de diálogo de edição da conta a ser removida (Gramps Web API 3.26 ou posterior). Essa conta será excluída, e seus métodos de início de sessão e histórico de edição serão transferidos para a conta mantida.

## Excluir um usuário

Clique no ícone de exclusão (lixeira) em qualquer linha e confirme na caixa de diálogo. Essa ação não pode ser desfeita.

:::note
Para evitar que uma árvore fique sem ninguém que possa administrá-la, você não pode reduzir sua própria função para uma abaixo de Proprietário nem excluir sua própria conta se for o único Proprietário ou Administrador da árvore. Primeiro, promova outro usuário a Proprietário. Um administrador ainda pode alterar ou remover o último proprietário da árvore de outro usuário, pois pode nomear um novo.
:::

## Exportar e importar contas de usuário

Esses botões são úteis ao [migrar para uma instância diferente do Gramps Web](../export/).

- **Exportar** – baixa um arquivo JSON contendo todas as contas de usuário (sem senhas, pois as senhas são armazenadas de forma criptografada).
- **Importar** – envia um arquivo JSON exportado anteriormente para criar contas de usuário em massa. Todos os usuários importados precisarão definir uma nova senha por meio do link "Esqueci minha senha", pois as senhas não podem ser transferidas.

## Link de registro (somente em configurações com várias árvores)

Em uma configuração com várias árvores, o link de registro para novos usuários está na seção **Registro**, na parte superior da página de gerenciamento de usuários. Você pode copiar esse link e compartilhá-lo com as pessoas que deseja convidar para registrar uma conta na sua árvore. A seção fica oculta enquanto o registro está desativado para a árvore.

:::note
Em uma configuração com uma única árvore, há um link genérico "Registrar" na página de início de sessão; o link de registro específico da árvore só é necessário em instalações com várias árvores.
:::

## Permissões de bate-papo com IA

Se o bate-papo com IA tiver sido ativado no servidor, a seção **Assistente**, na parte superior da página, permitirá que você controle quais funções de usuário podem usar o recurso de bate-papo:

- Todos (incluindo convidados)
- Membro e superiores
- Colaborador e superiores
- Editor e superiores
- Somente proprietários e administradores
- Ninguém (desativar o bate-papo para todos os usuários)
