---
title: Histórico de revisões
description: Como visualizar o histórico de todas as alterações na sua árvore genealógica no Gramps Web e desfazê-las.
---

A visualização do histórico de revisões mostra todas as edições feitas na árvore genealógica.

A visualização em lista mostra as edições agrupadas por “transações”. Uma transação é um grupo de uma ou mais adições, exclusões ou alterações em objetos do Gramps. Por exemplo, adicionar uma nova família com duas pessoas existentes como pai e mãe gera uma transação com um objeto de família adicionado e dois objetos de pessoa modificados (porque eles contêm o link para o novo objeto de família).

A lista pode ser filtrada por data e por usuário. O filtro de usuário só aparece depois que pelo menos dois usuários tiverem feito alterações e requer o Gramps Web API 3.27 ou posterior.

Clicar em uma transação abre a visualização de detalhes da transação. Ela contém a lista de adições, exclusões e atualizações individuais por objeto do Gramps.

Selecionar uma alteração individual mostra os campos alterados. O **JSON** abaixo deles mostra a representação JSON bruta do objeto, com adições e exclusões destacadas em verde e vermelho. Um botão acima das alterações leva você diretamente à página do próprio objeto.

## Revisões de um único objeto

Para ver o histórico de uma determinada pessoa, família, evento ou outro objeto, abra a página correspondente e selecione a aba **Revisões**. Ela lista todas as alterações feitas nesse objeto, começando pelas mais recentes, com o tipo de alteração (adicionado, atualizado ou excluído), o usuário que a fez e quando. Clicar em uma entrada abre a transação à qual ela pertence, onde você pode inspecionar a diferença ou desfazê-la.

Clique em **Mostrar mais** para carregar entradas mais antigas; para objetos com um histórico muito longo, somente as revisões mais recentes são mostradas. Para objetos alterados pela última vez antes do registro do histórico de revisões, a aba mostra apenas a data da última alteração.

:::note
A aba Revisões fica visível para membros e níveis superiores e requer o Gramps Web API versão 3.22 ou posterior.
:::

## Desfazendo uma revisão

Na página de detalhes da transação, um botão **Desfazer** permite reverter essa transação. Clicar nele verifica se a ação pode ser realizada sem conflitos.

**Desfazer sem conflitos** – se nenhum dos objetos afetados pela transação tiver sido modificado desde então, a ação poderá prosseguir sem riscos. Uma caixa de diálogo de confirmação é exibida; clicar em **Desfazer** reverte a transação.

**Forçar necessário** – se um ou mais objetos afetados tiverem sido modificados por uma transação posterior, não será possível desfazer sem conflitos. A caixa de diálogo avisa que forçar a ação pode resultar em inconsistências nos dados, pois as alterações posteriores que dependem dos objetos em questão serão preservadas como estão, mesmo que os objetos subjacentes estejam sendo revertidos. Você poderá cancelar ou clicar em **Forçar desfazer** para prosseguir mesmo assim.

Em ambos os casos, a ação de desfazer é executada como uma tarefa em segundo plano e um indicador de progresso é exibido.
