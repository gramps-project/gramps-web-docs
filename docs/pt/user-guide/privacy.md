---
title: Registros privados
description: 'Como funcionam os registros privados no Gramps Web: quem pode vê-los, como marcar registros como privados e o que você deve ter em mente.'
---

Qualquer registro na árvore pode ser marcado como privado. Junto com as [funções de usuário](../../install_setup/users/#user-roles), isso determina quem vê o quê.

## Quem pode ver o quê

O Gramps Web nunca é aberto ao público: somente usuários com uma conta podem ver qualquer coisa. "Público" no Gramps significa simplesmente "não privado", ou seja, visível para todos os usuários conectados da árvore.

| Função | Registros públicos | Registros privados |
|---|---|---|
| Convidado | visualizar | – |
| Membro | visualizar | visualizar |
| Colaborador | visualizar, adicionar | visualizar, adicionar |
| Editor, Proprietário, Administrador | visualizar, adicionar, editar, excluir | visualizar, adicionar, editar, excluir |

Para convidados, os registros privados não existem: eles são excluídos de páginas, listas, resultados de pesquisa, gráficos, relatórios, exportações e respostas do assistente de IA. Isso é imposto no local onde o servidor lê o banco de dados, e não ocultando coisas no aplicativo; portanto, um convidado também não pode acessar dados privados de nenhuma outra forma.

Contas que ainda não foram aprovadas (após o [autocadastro](../registration/)) não podem fazer login.

Portanto, se você não quiser que parentes ou outras pessoas com uma conta de convidado vejam determinadas informações, marque-as como privadas. Se todos os usuários de uma árvore puderem ver tudo, atribua a eles a função de membro (ou superior), e não será necessário marcar nada como privado.

## Pessoas vivas não são privadas automaticamente

Nada é tornado privado automaticamente — nem mesmo pessoas que ainda estão vivas. Os dados de pessoas vivas ficam visíveis para convidados até que você os marque como privados. Isso também se aplica a árvores importadas.

Para tornar privadas no Gramps Web as pessoas que provavelmente estão vivas:

1. Na lista de pessoas, abra o [filtro avançado](../lists/#advanced-filter) e adicione a condição "Pessoas provavelmente vivas" (deixe a data vazia para usar a data de hoje). Aplique o filtro.
2. Clique em **Selecionar**, marque a caixa de seleção no cabeçalho e escolha **Selecionar tudo**.
3. Escolha a ação **Privacidade** e marque os registros como privados.

"Provavelmente vivas" é uma estimativa baseada nas datas da pessoa e de seus parentes. Pessoas sem nenhuma data utilizável são consideradas vivas. Verifique o resultado e tenha em mente que a estimativa pode mudar conforme você adiciona dados.

Marcar uma pessoa como privada oculta a pessoa, mas não seus eventos, notas, mídias ou famílias — veja abaixo. O Gramps Desktop tem mais ferramentas para definir a privacidade de muitos registros relacionados de uma só vez, que você pode usar com o [complemento Sync](../../administration/sync/).

Pessoas que morrerem posteriormente também não se tornam públicas automaticamente. Você decide se deseja isso — muitos pesquisadores preferem manter as informações coletadas privadas por algum tempo.

## Como interpretar os ícones de cadeado

Usuários que podem visualizar dados privados veem um cadeado ao lado dos itens privados. Existem dois tipos:

- **Cadeado preenchido** – o próprio registro é privado. Na página de uma pessoa, por exemplo, um cadeado preenchido ao lado de um evento significa que o evento é privado, e ao lado de um filho significa que o filho é privado.
- **Cadeado contornado** – somente o *link* é privado, não o registro para o qual ele aponta. Por exemplo, o link de uma pessoa para um evento pode ser privado enquanto o próprio evento é público. O evento fica oculto na página dessa pessoa, mas continua visível em outros locais, como nas páginas de outros participantes ou na lista de eventos.

Se tanto o registro quanto o link forem privados, o cadeado preenchido será exibido.

A mesma distinção se aplica a filhos (o filho ou o link do filho para a família), associações, links de repositório de uma fonte e mídias em uma galeria. Nomes, atributos, endereços e URLs pertencem ao registro correspondente e têm somente o cadeado preenchido.

## Tornando algo privado

Você precisa de permissões de edição para alterar a privacidade.

- **Um registro inteiro**: abra a página dele, entre no modo de edição e clique no botão de cadeado na barra de ferramentas.
- **Parte de um registro** – um nome alternativo, atributo, endereço, URL, associação, link de filho ou link de repositório: abra a caixa de diálogo de edição desse item e ative a opção **Privado**. O nome principal não tem essa opção, pois, caso contrário, a pessoa seria exibida como "Privado".
- **Um evento da página de uma pessoa ou família**: a caixa de diálogo de edição do evento tem uma opção de privacidade para o próprio evento. Se o evento for compartilhado com outras pessoas, ele só poderá ser editado depois de **Editar para todos**, pois ele se torna privado para todos eles.
- **O link de uma pessoa para um evento**: na página do evento, abra a linha do participante no modo de edição. A opção de privacidade aplica-se somente ao link desse participante, portanto o evento continua visível para os outros participantes.
- **Um objeto de mídia em uma galeria**: no modo de edição, clique no cadeado no canto do bloco.
- **Muitos registros de uma vez**: selecione-os em uma lista e use a ação **Privacidade**; consulte [Listas](../lists/#tags-and-privacy).

Para verificar quais registros de uma lista são privados, ative a coluna **Privacidade** no seletor de colunas da lista.

## Pontos importantes

- Tornar um registro privado não torna privados os registros aos quais ele está vinculado. Se uma pessoa for privada, seus eventos, as famílias às quais ela pertence e as notas anexadas a ela continuarão visíveis, a menos que sejam privadas também. Use o filtro avançado ou a coluna **Privacidade** para verificar os registros relacionados.
- Tornar uma família ou um evento privado o oculta, mas não oculta as pessoas nele.
- [Correspondências de DNA e dados de Y-DNA](../dna-matches/#private-matches) têm sua própria opção **Privado** nas caixas de diálogo.
- As exportações e os arquivos de mídia criados por um usuário que não pode visualizar dados privados não contêm registros ou arquivos privados.
- A privacidade é um recurso do Gramps; portanto, os registros marcados como privados no Gramps Desktop também são privados no Gramps Web, e vice-versa.
