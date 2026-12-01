---
title: Tags
description: Como criar tags no Gramps Web, aplicá-las a pessoas e outros objetos e filtrá-los por tags.
---

Tags são rótulos que podem ser aplicados a qualquer objeto no banco de dados do Gramps – pessoas, famílias, eventos, lugares, fontes, citações, repositórios, notas e mídias. Elas são úteis para agrupar e filtrar objetos. As tags são armazenadas no banco de dados da árvore genealógica do Gramps e compartilhadas entre todos os usuários; elas também são totalmente compatíveis com tags criadas no Gramps Desktop.


## Gerenciando tags

As tags são gerenciadas na seção **Tags** de [Configurações de administração](../../administration/settings/#tags), que está disponível apenas para usuários com a função de Proprietário ou Administrador. Ela mostra todas as tags existentes e permite que você:

- **Crie** uma nova tag usando o botão **Nova tag**
- **Renomeie** uma tag usando o ícone de edição (lápis)
- **Altere a cor** de uma tag usando o seletor de cores
- **Exclua** uma tag usando o ícone de exclusão

:::note
Excluir uma tag remove-a de todos os objetos aos quais ela foi aplicada.
:::

## Aplicando tags a objetos

As tags podem ser aplicadas a um objeto ou removidas dele na página de detalhes, quando você estiver no modo de edição. Para marcar vários objetos de uma só vez, selecione-os em uma lista e use a ação **Adicionar tag** ou **Remover tag**; consulte [Listas](../lists/#tags-and-privacy).

As tags são exibidas na coluna **Tags** das listas e nos resultados de pesquisa, favoritos e histórico. Se uma lista não mostrar a coluna, ative-a no seletor de colunas.

## Filtrando por tag

Todas as [páginas de listas de objetos](../lists/) (Pessoas, Famílias, Eventos, Lugares, Fontes, Citações, Repositórios, Notas, Mídias) incluem um filtro de tags. Use-o para mostrar apenas os objetos aos quais uma tag específica foi aplicada.

## Tags especiais

Duas tags têm um significado especial no Gramps Web:

- **`Blog`** – qualquer fonte marcada com `Blog` é tratada como uma publicação de blog e aparece na visualização [Blog](../blog/)
- **`ToDo`** – qualquer nota marcada com `ToDo` é tratada como uma tarefa de pesquisa e aparece na visualização [Tarefas](../tasks/)

Essas tags são criadas automaticamente quando você usa os recursos Blog ou Tarefas pela primeira vez. Renomeá-las ou excluí-las interromperá o funcionamento do recurso correspondente.
