---
title: Listas
description: Como ordenar, filtrar, excluir, etiquetar e mesclar objetos nas visualizações de lista do Gramps Web, incluindo filtros avançados e salvos.
---

Todo tipo de objeto no Gramps Web tem uma visualização de lista: Pessoas, Famílias, Eventos, Lugares, Fontes, Citações, Repositórios, Notas e Mídia. Todas funcionam da mesma maneira e compartilham as mesmas ferramentas para ordenar, filtrar e editar em massa.

## Ordenação e paginação

Clique no cabeçalho de uma coluna para ordenar por essa coluna; clique novamente para inverter a ordem. A ordenação é realizada pelo servidor, portanto aplica-se à lista inteira, não apenas à página que você está visualizando.

Listas longas são divididas em páginas. Use os controles de paginação na parte inferior para alternar entre elas.

Em telas estreitas, a tabela muda automaticamente para um layout compacto, para que as visualizações de lista continuem utilizáveis em um telefone.

## Escolher colunas

Clique no ícone de engrenagem na extremidade direita da barra de ferramentas acima da lista para abrir a caixa de diálogo **Colunas**. Marque ou desmarque uma coluna para mostrá-la ou ocultá-la. **Redefinir** restaura a seleção padrão dessa lista.

Pelo menos uma coluna deve permanecer visível, portanto a última coluna restante não pode ser desmarcada.

Além das colunas padrão, toda lista oferece uma coluna **Etiquetas** e, para usuários que podem visualizar registros privados, uma coluna **Privacidade** que mostra um cadeado para cada objeto privado. Se você já alterou a seleção de colunas de uma lista, novas colunas, como **Etiquetas**, não são adicionadas automaticamente; marque-as na caixa de diálogo.

Sua seleção de colunas é lembrada por tipo de objeto e por árvore genealógica. Ela é armazenada no seu navegador, portanto não fica visível para outros usuários – mas também não acompanha você para outro navegador ou dispositivo.

## Filtragem

Clique no botão **filtro** para abrir o painel de filtros. Ele oferece três maneiras de filtrar, que podem ser combinadas:

- **Filtros prontos** em seções recolhíveis que dependem do tipo de objeto. Para pessoas, por exemplo, você pode filtrar por nome, ano de nascimento, ano de falecimento, várias propriedades da pessoa, número de associações, etiquetas e se um objeto é privado ou público. Famílias podem ser filtradas pelo nome do pai, da mãe ou de um filho; fontes, pelo autor; e lugares e repositórios, pelo tipo.
- **Filtro avançado** – um construtor de condições para filtros que os filtros prontos não conseguem expressar, descrito [abaixo](#advanced-filter).
- **GOQL** – um campo de texto para uma expressão na [Linguagem de Consulta de Objetos do Gramps](../goql/), com realce de sintaxe. Digite a expressão e pressione Enter ou clique em **Aplicar**. Se a expressão for inválida, o campo será marcado como um erro. Uma expressão é aplicada além dos outros filtros.

Os filtros ativos são mostrados como chips em uma linha abaixo da barra de ferramentas. Remova um único filtro clicando no botão de limpeza do chip ou use **Limpar todos os filtros** para remover todos de uma vez.

### Filtro avançado

Clique em **Filtro avançado** na parte inferior do painel de filtros para abrir o construtor de condições. Suas condições são as regras de filtro conhecidas do Gramps Desktop, como "Pessoas com o &lt;nome&gt;" ou "Antepassados de &lt;pessoa&gt;".

- Clique em **Adicionar condição** para escolher uma regra. As regras são agrupadas em categorias e podem ser pesquisadas por nome ou descrição.
- Preencha os parâmetros da regra. Cada parâmetro tem uma entrada correspondente, por exemplo, um campo de data, um seletor de etiquetas ou um seletor de objetos para uma pessoa ou lugar.
- Escolha como as condições de um grupo são combinadas: **Todas as condições**, **Qualquer condição** ou – pelo menu ao lado delas – **Exatamente uma condição**.
- Clique em **Adicionar grupo** para adicionar um grupo de condições dentro de outro grupo, com sua própria forma de combiná-las.
- Selecione **Não** em uma condição ou grupo para invertê-lo.

Clique em **Aplicar** para filtrar a lista.

Os filtros prontos e a expressão GOQL ativos quando você abre o construtor aparecem nele como condições. Uma expressão GOQL também pode ser adicionada como uma condição independente, por exemplo, para combinar várias expressões com **Qualquer condição**. Se o filtro que você criar puder ser expresso com os filtros prontos, ele será mostrado com eles após a aplicação. Caso contrário, será mostrado como um único chip de **Filtro avançado**, e o painel de filtros oferecerá um botão **Editar** para reabrir o construtor.

:::note
As regras que fazem referência a filtros personalizados salvos no Gramps Desktop não estão disponíveis no construtor. As regras são mostradas no seu idioma com o Gramps Web API 3.24 ou mais recente.
:::

#### Filtros salvos

Para reutilizar um filtro que você criou, clique em **Salvar** no construtor de condições e dê um nome a ele. Salvar com um nome existente substitui esse filtro. **Filtros salvos** no construtor lista os filtros salvos para o tipo de objeto atual; escolher um deles o carrega no construtor, onde você pode alterá-lo antes de clicar em **Aplicar**.

Os filtros salvos são armazenados no seu navegador, por árvore genealógica e tipo de objeto, portanto não ficam disponíveis para outros usuários nem em seus outros dispositivos.

Um filtro salvo pode deixar de funcionar quando a árvore muda, por exemplo, se fizer referência a uma pessoa que foi excluída desde então (o seletor de objetos exibirá "Não encontrado"). Esse filtro não poderá ser aplicado ou salvo até que a condição seja corrigida.

## Selecionar objetos e agir sobre eles em massa

Usuários com permissões de edição veem um botão **Selecionar** ao lado do botão de filtro. Clique nele para entrar no modo de seleção, que adiciona uma caixa de seleção a cada linha.

Marque os objetos desejados, e uma barra de ferramentas aparecerá mostrando quantos estão selecionados, junto com um menu suspenso **Ação** e um botão **Aplicar**.

A caixa de seleção no cabeçalho da tabela seleciona todos os objetos da página atual. Se houver mais objetos correspondentes aos filtros atuais, a barra de ferramentas oferecerá **Selecionar todos (N)**, que seleciona todos os N objetos correspondentes em todas as páginas. Desmarcar uma linha, mudar de página ou alterar os filtros, ou sair do modo de seleção encerra essa seleção.

### Excluir

Selecione um ou mais objetos, escolha **Excluir** e clique em **Aplicar**. Uma caixa de diálogo de confirmação solicita que você confirme, avisando que a ação não pode ser desfeita.

A exclusão de mais de dez objetos é executada como uma tarefa em segundo plano. O progresso é mostrado ao lado do botão **Aplicar** e em [Notificações](../notifications/), e a lista é recarregada quando a tarefa termina.

:::tip
As exclusões são registradas no [histórico de revisões](../revisions/) como qualquer outra alteração, portanto uma exclusão em massa acidental pode ser revertida desfazendo a transação correspondente.
:::

### Etiquetas e privacidade

As ações **Adicionar etiqueta**, **Remover etiqueta** e **Privacidade** alteram todos os objetos selecionados de uma só vez (requer o Gramps Web API 3.26 ou mais recente):

- **Adicionar etiqueta** adiciona uma etiqueta existente ou uma nova que você cria na caixa de diálogo.
- **Remover etiqueta** remove uma etiqueta dos objetos selecionados que a possuem.
- **Privacidade** marca os objetos selecionados como privados ou públicos. Isso altera apenas os próprios objetos, não suas partes nem os registros aos quais eles estão vinculados – consulte [Registros privados](../privacy/).

Assim como ocorre com a exclusão, a edição de mais de dez objetos é executada como uma tarefa em segundo plano. As alterações são registradas no [histórico de revisões](../revisions/) como uma única transação, portanto podem ser desfeitas juntas.

### Mesclar

Selecione **exatamente dois** objetos, escolha **Mesclar** e clique em **Aplicar**. Uma caixa de diálogo pergunta qual dos dois deve fornecer os dados principais para o objeto mesclado; clique naquele que você deseja manter como principal. Os dados do outro objeto são mesclados nele e as referências são atualizadas.

A mesclagem está disponível para pessoas, famílias, eventos, lugares, fontes e citações. Ela não está disponível para repositórios, notas e objetos de mídia.

Na visualização de mídia, a seleção funciona tanto na galeria quanto no layout de lista: no modo de seleção, clicar em um bloco ou linha o alterna. Objetos de mídia não podem ser mesclados.

Se você escolher uma ação sem uma seleção válida – por exemplo, uma mesclagem com apenas um objeto selecionado –, uma caixa de diálogo explicará o que é necessário.
