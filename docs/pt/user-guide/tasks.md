---
title: Use o gerenciamento de tarefas integrado
description: Como planejar, priorizar e documentar sua pesquisa genealógica com o gerenciamento de tarefas integrado do Gramps Web.
---

O Gramps Web contém uma ferramenta integrada de gerenciamento de tarefas genealógicas. Ela foi criada para permitir que você planeje e priorize, mas também documente suas tarefas. É por isso que as tarefas são representadas como fontes no banco de dados do Gramps. Depois de concluir uma tarefa, o conteúdo associado pode servir como uma fonte que documenta o processo de pesquisa.

## Noções básicas sobre tarefas

As tarefas têm as seguintes propriedades:

- Status. Pode ser "Aberto", "Em andamento", "Bloqueado" ou "Concluído"
- Prioridade. Pode ser "Baixa", "Média" ou "Alta"
- Etiquetas. As etiquetas são etiquetas normais do Gramps da fonte subjacente. (Observe que todas as tarefas também têm a etiqueta `ToDo` para identificá-las como tarefas, mas essa etiqueta fica oculta na lista de tarefas para evitar excesso de informação.)
- Título. Exibido na lista de tarefas
- Descrição. Um campo de rich text que pode ser usado para descrever o problema, mas também para documentar qualquer progresso realizado
- Mídia. Quaisquer arquivos de mídia anexados à tarefa

## Criar uma tarefa

Como as tarefas são objetos normais do Gramps, elas podem ser editadas ou criadas pelo mesmo grupo de usuários que pode editar ou criar outros objetos (como pessoas ou eventos).

Para criar uma tarefa, clique no botão + na página da lista de tarefas. Insira pelo menos um título e, opcionalmente, uma prioridade, uma descrição, anexos e etiquetas. O status será sempre "Aberto" durante a criação.

## A lista de tarefas

Por padrão, a lista de tarefas é ordenada por status – as tarefas concluídas ficam por último – e, dentro de cada status, por prioridade, da mais alta para a mais baixa. O menu de ordenação na barra de filtros também permite ordenar por prioridade, título ou última alteração (mais recentes primeiro).

Clique em uma tarefa para abri-la. Usuários com permissões de edição também podem clicar no ícone de status de uma tarefa para alterar seu status diretamente na lista, por exemplo, para marcá-la como concluída.

O botão **filtro** acima da lista filtra as tarefas por título, status, prioridade ou etiqueta, com uma expressão [GOQL](../goql/) ou com o [filtro avançado](../lists/#advanced-filter). Marcar vários status ou prioridades exibe as tarefas que tenham qualquer um deles, por exemplo, todas as tarefas abertas e bloqueadas.

### Visualização em quadro

Os botões no final da barra de filtros alternam entre a lista e um quadro com uma coluna para cada status. Usuários com permissões de edição podem arrastar uma tarefa para outra coluna para alterar seu status. Dentro de uma coluna, as tarefas são sempre ordenadas por prioridade e, depois, por última alteração. Para alterar várias tarefas de uma só vez, use a lista.

### Tarefas concluídas ocultas

As tarefas concluídas ficam ocultas 14 dias após sua última alteração, tanto na lista quanto no quadro. O botão **Mostrar … tarefas concluídas mais antigas** as exibe novamente temporariamente. O botão **Ocultar tarefas concluídas** na barra de filtros define um número diferente de dias ou mostra todas elas permanentemente.

Essa configuração e a escolha entre lista e quadro são armazenadas no seu navegador, separadamente para cada árvore, e não afetam outros usuários.

## Editar uma tarefa

A página da tarefa não tem um "modo de edição" separado como outros objetos do Gramps:

- Clique no título para editá-lo. Pressione Enter, clique em ✓ ou clique em outro local para salvar; pressione Escape ou clique em ✕ para cancelar.
- As alterações no status e na prioridade são aplicadas imediatamente.
- Para editar a descrição ou os anexos, clique no botão de edição ao lado do título da seção. A descrição é salva com o botão "salvar" abaixo dela; a edição dos anexos termina com **Concluído**.
- O botão de bloqueio define se a tarefa é privada. A descrição da tarefa terá a mesma privacidade.

Usuários sem permissões de edição veem o status e a prioridade como texto, e as seções sem conteúdo ficam ocultas.

Abaixo do título, os editores veem mais dois botões: **Editar fonte** abre a fonte que representa a tarefa, onde suas outras notas, citações e atributos podem ser editados. **Excluir** exclui a tarefa após uma confirmação e retorna à lista de tarefas; a mensagem exibida tem um botão de desfazer para restaurar a tarefa.

## Alteração em massa das propriedades das tarefas

Usuários com permissões de edição veem uma caixa de seleção em cada linha da lista de tarefas. Selecione as tarefas e use **Definir prioridade** ou **Definir status** acima da lista para alterar todas as tarefas selecionadas de uma só vez.

## Tarefas no Gramps Desktop

Ao adicionar tarefas pelo Gramps Web, tanto as fontes quanto as notas terão a etiqueta `ToDo` anexada, portanto as tarefas serão exibidas no [To Do Notes Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) do desktop, bem como no [To Do Report](https://gramps-project.org/wiki/index.php/Addon:ToDoReport).

Para adicionar ou editar uma tarefa no Gramps Desktop, siga as orientações abaixo

- Adicione uma fonte com a etiqueta `ToDo` e o título da tarefa como título
- Opcionalmente, adicione uma nota à fonte com a etiqueta `ToDo`, tipo "To Do" e a descrição como texto
- Adicione um atributo "Status" e defina-o como "Open", "In Progress", "Blocked" ou "Done"
- Adicione um atributo "Priority" e defina-o como 9 para baixa, 5 para média ou 1 para alta (esses valores contraintuitivos são extraídos da especificação do iCalendar)
