---
title: 'Gramps Web 26.12.1: novos gráficos de árvore genealógica, quadro de tarefas e mapa de calor'
date: 2026-12-20
author: David Straub
description: Gramps Web 26.12.1 adiciona um gráfico de longevidade, um gráfico de leque bidirecional, um gráfico que mostra como duas pessoas estão relacionadas, um quadro para tarefas de pesquisa e um mapa de calor dos seus lugares.
---

Mesmo a tempo das festas de fim de ano, o Gramps Web 26.12.1 adiciona várias novas formas de visualizar sua árvore genealógica: a longevidade dos seus antepassados em um único eixo temporal, um gráfico de leque que inclui o cônjuge e os filhos, e um gráfico que mostra como duas pessoas estão relacionadas.
As tarefas de pesquisa podem ser exibidas como um quadro, o mapa agora tem um mapa de calor, e a página de gerenciamento de usuários foi reformulada.

## Gráficos de árvore genealógica

### Longevidade

![Gráfico de longevidade de George V, com barras para seus avós, pais e filhos em um eixo temporal comum](/blog/gramps-web-26-12-1/lifespans.png)

O novo gráfico de [Longevidade](../../../../../user-guide/tree/#lifespans) mostra uma pessoa, seus antepassados e seus filhos como barras em um eixo temporal comum, agrupadas por geração.
Você pode ver rapidamente quem estava vivo ao mesmo tempo, por exemplo, se alguém poderia ter conhecido seus bisavós.
Os casamentos e os nascimentos dos filhos são marcados nas barras, juntamente com a idade do progenitor.
Quando uma data é apenas aproximada ou está ausente, a barra desaparece gradualmente.
Este gráfico foi desenvolvido por [@sharst](https://github.com/sharst).

### Gráfico de leque bidirecional

![Gráfico de leque bidirecional de George V, com três gerações de antepassados abertas em leque acima dele e sua esposa Mary of Teck e seus filhos abaixo](/blog/gramps-web-26-12-1/two-way-fan-chart.png)

O gráfico de leque agora pode mostrar o cônjuge e os filhos de uma pessoa abaixo dos antepassados.
Para mudar para esse tipo, defina o tipo de gráfico de leque como **Gráfico de leque bidirecional** nas [preferências do gráfico](../../../../../user-guide/tree/#fan-chart).
Os nomes nos dois tipos de gráfico de leque também são distribuídos de maneira mais uniforme e são mais fáceis de ler.
Ambas as melhorias foram desenvolvidas por [@michaelarnauts](https://github.com/michaelarnauts).

### Como duas pessoas estão relacionadas

![Grafo de relacionamento conectando George V e Nicholas II por meio de suas mães, as irmãs Alexandra e Dagmar da Dinamarca, e seus avós Christian IX e Louise de Hesse-Kassel](/blog/gramps-web-26-12-1/relationship.png)

No [grafo de relacionamento](../../../../../user-guide/tree/#relationship-graph), agora você pode escolher uma segunda pessoa para ver como as duas estão conectadas.
O gráfico mostra então apenas as pessoas que as conectam, por parentesco ou casamento, ou somente por parentesco.
Na página de uma pessoa, o relacionamento com sua pessoa inicial agora leva a este gráfico, para que você possa ver o que está por trás de um rótulo como “primo de segundo grau com uma geração de diferença”.

O grafo de relacionamento também ficou mais fácil de acompanhar em famílias grandes: as linhas paralelas ficam mais afastadas, e as linhas de famílias diferentes têm um pequeno intervalo onde se cruzam.

## Quadro de tarefas

![Quadro de tarefas com as colunas Abertas, Em andamento, Bloqueadas e Concluídas, e tarefas de pesquisa como “Encontrar o registro de batismo de Mary of Teck” com etiquetas, prioridade e idade](/blog/gramps-web-26-12-1/task-board.png)

As [tarefas de pesquisa](../../../../../user-guide/tasks/#board-view) agora podem ser exibidas como um quadro com uma coluna por status.
Arraste uma tarefa para outra coluna quando começar a trabalhar nela, ficar bloqueado ou concluí-la.
A lista continua disponível e agora agrupa as tarefas por status ou prioridade.
O quadro e a lista agrupada foram desenvolvidos por [@Spenhouet](https://github.com/Spenhouet).

As tarefas concluídas agora ficam ocultas 14 dias após sua última alteração, tanto na lista quanto no quadro.
Elas não são excluídas: você pode mostrá-las novamente a qualquer momento ou [alterar o número de dias ou desativar essa opção](../../../../../user-guide/tasks/#hidden-done-tasks).

## Mapa de calor

![Mapa de calor de lugares na Inglaterra e na Irlanda, com a maior concentração de eventos ao redor de Londres e Windsor, e o seletor de camadas com as configurações de tamanho e intensidade](/blog/gramps-web-26-12-1/heat-map.png)

Em uma árvore grande, centenas de marcadores no mapa dificultam saber onde ocorreu a maior parte da vida da sua família.
O [mapa de calor](../../../../../user-guide/map/#heat-map) mostra isso pelo número de eventos em cada lugar.
Ele funciona junto com os filtros e o controle deslizante de tempo, para que você possa acompanhar como uma família se mudou ao longo dos séculos ou observar apenas os antepassados de uma pessoa.
O mapa de calor também foi desenvolvido por [@Spenhouet](https://github.com/Spenhouet).

## Gerenciamento de usuários

![Página de gerenciamento de usuários com uma conta pendente acima da lista de usuários, exibidos com sua foto ou iniciais, endereço de e-mail, função e pessoa vinculada](/blog/gramps-web-26-12-1/manage-users.png)

A página de [gerenciamento de usuários](../../../../../administration/users/) foi reformulada.
As novas contas aguardando aprovação agora são listadas separadamente no topo, para que você não precise mais procurá-las entre todos os usuários.
A lista mostra a pessoa na árvore à qual cada conta está vinculada, pode ser classificada e pode ser usada em um telefone.

## Outras melhorias

- **Opções de relatório mais claras.** Cada opção agora mostra seu próprio nome. Antes, relatórios como o gráfico de estatísticas mostravam o mesmo texto de ajuda ao lado de várias opções.
- **Os nomes dos objetos continuam legíveis nas listas**, como no painel, quando um objeto tem muitas etiquetas.
- **Relacionamentos corrigidos.** Os antepassados diretos, a partir dos bisavós, não são mais também identificados como parentes por afinidade.
- **Datas incertas na linha do tempo** agora são tratadas corretamente quando você a limita a um período.
- **Árvores muito grandes**, com mais de aproximadamente 330.000 objetos, podem ser importadas novamente sem um erro do índice de pesquisa.

## Notas para administradores

**Recomendamos atualizar todos os servidores, pois o Gramps Web API 3.27.2 inclui correções para dois problemas de segurança:**

- Os editores podiam usar relatórios para ler arquivos de imagem [fora da pasta de mídia](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-4vx2-pvp9-2784). Arquivos de mídia no S3 ou em outro armazenamento de objetos não foram expostos. Imagens em [relatórios](../../../../../user-guide/reports/#running-a-report) nunca tiveram suporte oficial, e as opções de imagem foram removidas.
- Arquivos HTML enviados podiam [executar scripts no navegador](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-7v6r-9v3h-2jcc) de um usuário que os abrisse. Arquivos HTML e imagens SVG agora são baixados em vez de abertos.

Com a configuração padrão do Docker, não são necessárias etapas extras de atualização. Se você executar o aplicativo e a API separadamente, atualize ambos.

## Agradecimentos

Muito obrigado a todas as pessoas que contribuíram com código para esta versão:
[@jat255](https://github.com/jat255) (primeira contribuição),
[@michaelarnauts](https://github.com/michaelarnauts) (primeira contribuição),
[@sharst](https://github.com/sharst) e
[@Spenhouet](https://github.com/Spenhouet) (primeira contribuição),
e a todos os tradutores no [Weblate](https://hosted.weblate.org/projects/gramps-project/) que mantêm o Gramps Web disponível em tantos idiomas.

## Todas as alterações

A lista completa de alterações, com links para cada pull request, está nas [notas da versão no GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.1).
