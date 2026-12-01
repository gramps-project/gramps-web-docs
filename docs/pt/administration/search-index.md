---
title: Índice de pesquisa
description: Como o índice de pesquisa de texto completo de uma árvore do Gramps Web é mantido atualizado e como reconstruí-lo.
---

A seção **Índice de pesquisa** das [configurações de administração](../settings/) mostra o estado do índice de pesquisa de texto completo e permite reconstruí-lo.

## Gerenciar o índice de pesquisa

O Gramps Web mantém um índice de pesquisa de texto completo que normalmente é atualizado automaticamente sempre que os dados são alterados. O indicador de status mostra quantos objetos estão indexados no momento em comparação com o número total de objetos.

Clique em **Atualizar índice de pesquisa** para iniciar uma reconstrução completa. Um indicador de progresso é exibido enquanto a tarefa é executada em segundo plano. Isso raramente é necessário.

Se uma árvore ainda não tiver um índice de pesquisa, por exemplo, após uma atualização do servidor que tenha alterado o formato do índice, o Gramps Web o criará em segundo plano na primeira vez que a árvore for aberta. Enquanto ele estiver sendo criado, a seção exibirá "O índice de pesquisa está sendo criado." em vez das contagens, **Atualizar índice de pesquisa** ficará desativado e os resultados da pesquisa poderão estar incompletos. A criação aparecerá em [Notificações](../../user-guide/notifications/) como a tarefa "Atualizar índice de pesquisa".
