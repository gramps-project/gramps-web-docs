---
title: Gerenciar usuários
description: Como os proprietários da árvore convidam, visualizam, editam, excluem e exportam contas de usuário e definem suas funções e permissões de chat com IA no Gramps Web.
---

A interface de gerenciamento de usuários está acessível em **Configurações > Gerenciar usuários** (o ícone de usuário na barra superior do aplicativo). Ela está disponível somente para usuários com a função Proprietário ou Administrador.

## Funções de usuário

Consulte [Sistema de usuários](../../install_setup/users/) para obter uma descrição completa das funções de usuário disponíveis e suas permissões. A principal diferença entre convidados e membros é que os convidados não podem ver [registros privados](../../user-guide/privacy/), portanto escolha a função em conjunto com o que você marca como privado.

## Visualizar e filtrar usuários

As contas que ainda não podem entrar são listadas separadamente em **Contas pendentes**: usuários *não confirmados* ainda não confirmaram o endereço de e-mail, e usuários *desativados* estão aguardando que você [atribua uma função](#edit-a-user). A seção só é exibida enquanto houver contas desse tipo, e os filtros abaixo dela não se aplicam a ela.

**Métodos de entrada vinculados** lista os provedores externos (consulte [Autenticação OIDC](../../install_setup/oidc/)) que um usuário vinculou. Isso não informa se o usuário também pode entrar com uma senha.

## Convidar usuários

Para convidar alguém, clique em **Adicionar um novo usuário**, escolha a função dessa pessoa e deixe **Enviar e-mail de boas-vindas** marcado. A pessoa receberá um e-mail com um link para escolher a senha e poderá entrar imediatamente. O e-mail estará no idioma que você usa no Gramps Web.

Se a pessoa estiver na sua árvore, selecione-a na mesma caixa de diálogo (Gramps Web API 3.27 ou posterior). Ela se tornará automaticamente a [Pessoa inicial](../../user-guide/first-login/) do usuário, portanto os relacionamentos e gráficos serão relativos a ela desde o primeiro acesso. O usuário ainda poderá escolher uma Pessoa inicial diferente em cada dispositivo.

O link no e-mail funciona uma vez e expira após sete dias, a menos que o servidor esteja [configurado](../../install_setup/configuration/#optional-settings) de forma diferente. Para enviar um novo, escolha **Enviar e-mail de boas-vindas** no menu ⋮ da linha do usuário.

Se você não vir **Enviar e-mail de boas-vindas** ao adicionar um usuário, há dois motivos possíveis:

- O servidor não está configurado para [enviar e-mails](../../install_setup/configuration/) ou executa uma versão da Gramps Web API anterior à 3.27. Em ambos os casos, insira você mesmo uma senha para o novo usuário e repasse-a a ele.
- O servidor permite apenas [logon único](../../install_setup/oidc/), portanto não há senha para escolher.

### Permitir que as pessoas se registrem

As pessoas também podem se [registrar](../../user-guide/registration/) por conta própria, mas só poderão entrar depois que você [atribuir uma função a elas](#edit-a-user). Elas não serão notificadas quando você fizer isso.

Em uma configuração com várias árvores, elas precisarão do link da seção **Registro**, no topo da página, que fica oculto enquanto o registro estiver desativado para a árvore. Em uma configuração com uma única árvore, a página de login terá um link de registro, a menos que o administrador do servidor tenha desativado o registro.

## Editar um usuário

Clique no ícone de edição (lápis) em qualquer linha para abrir a caixa de diálogo de edição. Você pode alterar:

- Nome completo
- Endereço de e-mail
- Função

Esta é a principal maneira de **ativar um usuário que acabou de se registrar**: altere a função de *desativado* para qualquer função ativa (por exemplo, Membro ou Editor).

Você também pode escolher qual pessoa na árvore é o usuário ou alterá-la (Gramps Web API 3.27 ou posterior). Essa pessoa será a [Pessoa inicial](../../user-guide/first-login/) do usuário até que ele escolha outra. Os usuários podem ver essa pessoa em suas configurações, mas não podem alterá-la. Em uma configuração com várias árvores, você só pode fazer isso para usuários da sua própria árvore.

Os endereços de e-mail não precisam ser exclusivos (desde a Gramps Web API 3.22), portanto, várias contas podem compartilhar o mesmo endereço.

Desativar um usuário ou alterar sua senha encerra todas as sessões dele em até 15 minutos.

:::note
Os proprietários não podem editar, alterar a senha ou excluir usuários com uma função superior, como o administrador do site. Usuários com a mesma função, como dois proprietários de uma árvore, podem gerenciar uns aos outros.
:::

## Mesclar dois usuários

Se alguém tiver duas contas – por exemplo, uma criada por registro e outra por logon único –, um administrador do site poderá mesclá-las com **Mesclar em…** no menu ⋮ da conta a ser removida (Gramps Web API 3.26 ou posterior). Essa conta será excluída, e seus métodos de entrada e histórico de edição serão transferidos para a conta mantida.

## Excluir um usuário

Escolha **Excluir usuário** no menu ⋮ da linha do usuário e confirme na caixa de diálogo. Esta ação não pode ser desfeita.

:::note
Para evitar que uma árvore fique sem ninguém que possa administrá-la, você não pode reduzir sua própria função para abaixo de Proprietário nem excluir sua própria conta se for o único Proprietário ou Administrador da árvore. Primeiro, promova outro usuário a Proprietário. Um administrador ainda pode alterar ou remover o último proprietário da árvore de outro usuário, pois pode nomear um novo proprietário.
:::

## Exportar e importar contas de usuário

Esses botões são úteis ao [migrar para uma instância diferente do Gramps Web](../export/).

- **Exportar** – baixa um arquivo JSON contendo todas as contas de usuário (sem senhas, pois elas são armazenadas de forma criptografada).
- **Importar** – carrega um arquivo JSON exportado anteriormente para criar contas de usuário em massa. Todos os usuários importados precisarão definir uma nova senha pelo link "Esqueci minha senha", pois as senhas não podem ser transferidas.

## Permissões de chat com IA

Se o chat com IA tiver sido ativado no servidor, a seção **Assistente**, no topo da página, permite controlar quais funções de usuário podem usar o recurso de chat:

- Todos (incluindo convidados)
- Membro e superiores
- Colaborador e superiores
- Editor e superiores
- Somente proprietários e administradores
- Ninguém (desativar o chat para todos os usuários)
