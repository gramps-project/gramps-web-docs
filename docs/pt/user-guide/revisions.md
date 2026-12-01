---
title: Histórico de revisões
description: Como visualizar o histórico de todas as alterações na sua árvore genealógica no Gramps Web e desfazê-las.
---

A visualização do histórico de revisões mostra todas as edições feitas na árvore genealógica.

A visualização em lista mostra as edições agrupadas por “transações”. Uma transação é um grupo de uma ou mais adições, exclusões ou alterações em objetos do Gramps. Por exemplo, adicionar uma nova família com duas pessoas existentes como pai e mãe gera uma transação com um objeto de família adicionado e dois objetos de pessoa modificados (porque eles contêm o link para o novo objeto de família).

Clicar em uma transação abre a visualização detalhada da transação. Ela contém a lista de adições, exclusões e atualizações individuais por objeto do Gramps.

Selecionar uma alteração individual abre uma visualização da representação JSON bruta do objeto do Gramps, com as adições e exclusões destacadas em verde e vermelho, respectivamente. Um botão acima da diferença leva você diretamente à própria página do objeto.

## Revisões de um único objeto

Para ver o histórico de uma pessoa, família, evento ou outro objeto específico, abra a página correspondente e alterne para a aba **Revisões**. Ela lista todas as alterações feitas nesse objeto, começando pelas mais recentes, com o tipo de alteração (adicionado, atualizado ou excluído), o usuário que a fez e quando. Clicar em uma entrada abre a transação à qual ela pertence, onde você pode inspecionar a diferença ou desfazê-la.

Clique em **Mostrar mais** para carregar entradas mais antigas; para objetos com um histórico muito extenso, somente as revisões mais recentes são mostradas. Para objetos alterados pela última vez antes do registro do histórico de revisões, a aba mostra apenas a data e hora da última alteração.

:::note
A aba Revisões fica visível para membros e níveis superiores e requer a versão 3.22 ou posterior da API do Gramps Web.
:::

## Desfazendo uma revisão

Na página de detalhes da transação, um botão **Desfazer** permite reverter essa transação. Clicar nele verifica se a operação pode ser realizada sem problemas.

**Desfazer sem conflitos** – se nenhum dos objetos afetados pela transação tiver sido modificado desde então, a operação poderá prosseguir sem riscos. Uma caixa de diálogo de confirmação será exibida e, ao clicar em **Desfazer**, a transação será revertida.

**Forçar operação necessário** – se um ou mais objetos afetados tiverem sido modificados por uma transação posterior, não será possível desfazer a operação sem conflitos. A caixa de diálogo avisa que forçar a operação poderá resultar em inconsistências nos dados, pois as alterações posteriores que dependem dos objetos em questão serão preservadas como estão, mesmo que os objetos subjacentes sejam revertidos. Em seguida, você poderá cancelar ou clicar em **Forçar desfazer** para prosseguir mesmo assim.

Em ambos os casos, a operação de desfazer é executada como uma tarefa em segundo plano e um indicador de progresso é exibido.
