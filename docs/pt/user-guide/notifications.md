---
title: Notificações
description: Como acompanhar alterações feitas por outros usuários e o progresso de tarefas em segundo plano, como importações e relatórios, nas notificações do Gramps Web.
---

O sino na barra superior do aplicativo abre as notificações. Um selo no sino mostra o número de notificações não lidas. O menu lista as tarefas em execução e as notificações mais recentes; **Mostrar todas** abre o registro completo de notificações. Em telas pequenas, o sino abre diretamente o registro.

As notificações são sobre:

- **Alterações feitas por outros usuários.** Quando outros usuários alteram a árvore enquanto você usa o Gramps Web, uma notificação informa quem alterou o quê, por exemplo, "Editar pessoa" ou "12 alterações". Clique nela para abrir a alteração no [histórico de revisões](../revisions/). Alterações que não têm um usuário do Gramps Web, como alterações feitas diretamente em um banco de dados compartilhado com o Gramps Desktop, são exibidas sem um nome. Isso está disponível apenas para usuários que podem ver o histórico de revisões (membros e níveis superiores).
- **Tarefas em segundo plano** – como importações e exportações, geração de relatórios, reconhecimento de texto por OCR, atualizações do banco de dados, exclusão ou edição de muitos objetos e reconstruções do índice de pesquisa – mostrando o estado delas (por exemplo, pendente, iniciada, em andamento) e notificando você quando são concluídas ou falham.
- **Erros** ocorridos durante sua sessão – solicitações de API malsucedidas, erros de tarefas em segundo plano, falhas ao salvar ou erros no nível do navegador.

Exportações concluídas e arquivos de mídia podem ser baixados a partir da notificação correspondente, mesmo depois que você sair da [página de exportação](../../administration/export/).

Algumas notificações incluem detalhes estruturados, como a mensagem de erro de uma tarefa malsucedida. Clicar em uma dessas entradas no registro de notificações abre uma caixa de diálogo com uma análise detalhada dos dados do erro e um botão **Copiar JSON**. Isso é útil ao relatar um erro, pois o JSON contém as informações exatas do erro fornecidas pelo servidor.

Use **Limpar tudo** no registro de notificações para dispensar todas as notificações.

As tarefas que alteram toda a árvore, como uma importação, uma restauração, a exclusão de todos os objetos ou a reconstrução do índice de pesquisa, não podem ser executadas ao mesmo tempo. Se você iniciar uma enquanto outra estiver em execução, uma mensagem informará que outra tarefa já está em execução nessa árvore, e a tarefa em execução será exibida com seu progresso.

:::note
As notificações são armazenadas apenas na memória e são limpas quando você recarrega a página. O Gramps Web verifica se há alterações feitas por outros usuários somente enquanto está aberto; portanto, alterações feitas enquanto você estava ausente não são relatadas. Consulte o [Histórico de revisões](../revisions/) para ver essas alterações.
:::
