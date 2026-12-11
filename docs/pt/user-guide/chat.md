---
title: Usando o Assistente de IA
description: Como fazer perguntas ao assistente de IA do Gramps Web sobre sua árvore genealógica ou sobre o Gramps Web e permitir que ele proponha alterações.
---

A visualização **Assistente** no Gramps Web (se estiver ativada na sua instalação) dá acesso a um assistente de IA que responde a perguntas sobre sua árvore genealógica – e sobre como usar o Gramps Web.

:::caution
Como acontece com qualquer assistente de IA, as respostas podem estar erradas. Use os links na resposta para verificar os registros nos quais ela se baseia.
:::

## Como funciona

O assistente não conhece sua árvore antecipadamente. Para responder a uma pergunta, um modelo de linguagem de grande escala procura os registros de que precisa, assim como você faria:

- ele pesquisa na árvore usando a [pesquisa de texto completo](../search/),
- ele filtra pessoas, eventos e famílias por critérios como nomes, datas, locais ou número de filhos,
- ele encontra antepassados, descendentes e outros parentes de uma pessoa, com o respectivo grau de parentesco,
- ele lê registros completos de pessoas, famílias, eventos, locais e notas.

Em seguida, ele responde com base nos registros encontrados, incluindo links para eles. Enquanto está trabalhando, as ferramentas que ele está usando são exibidas, para que você possa acompanhar. As perguntas que demoram mais são executadas em segundo plano – você pode sair da página e voltar depois.

O assistente responde a perguntas sobre sua família somente a partir da sua árvore, não do conhecimento geral do modelo de linguagem – mesmo no caso de pessoas conhecidas. Se a árvore não registrar algo, ele informa isso, mencionando informações relacionadas que encontrou, por exemplo, em uma nota. Ele vê apenas o que você tem permissão para ver: links para registros privados são exibidos como texto simples para usuários que não podem visualizá-los.

As perguntas de acompanhamento mantêm o contexto das perguntas anteriores na mesma conversa, para que você possa perguntar "E quando ele morreu?" depois de perguntar sobre uma pessoa.

## O que você pode perguntar

- **Fatos sobre pessoas**: "Quando Mary Smith nasceu?" ou "Quais são os nomes dos filhos de John Doe?"
- **Parentes**: "Quem são os avós de Jane Smith?" ou "Quais descendentes de Johann Meyer emigraram para a América?"
- **Pesquisas com critérios**: "Quem nasceu em Londres depois de 1850?", "Liste os casamentos entre 1920 e 1950" ou "Quais casais tiveram cinco filhos ou mais?"
- **Locais**: "Quais eventos aconteceram em Paris?" ou "Quem nasceu na Dinamarca?" – locais dentro de um local maior são incluídos.
- **Notas**: "O que dizem as notas sobre a fazenda da família Meyer?"

As perguntas que exigem a árvore inteira de uma só vez, como "Qual é o primeiro nome mais comum?", funcionam menos bem, pois o assistente vê apenas um número limitado de registros por pesquisa.

## Perguntas sobre o Gramps Web

Você também pode perguntar como fazer algo no Gramps Web, por exemplo, "Como faço para mesclar duas pessoas?" ou "Como posso tornar uma pessoa privada?". Para esse tipo de pergunta, o assistente lê esta documentação em vez da sua árvore e inclui um link para a página na qual sua resposta se baseia. Ele também informa se um recurso exige uma função que você não possui ou precisa ser ativado pelo administrador do servidor. Isso funciona a menos que o administrador do servidor o tenha desativado.

## Perguntando sobre imagens

Se o administrador do servidor tiver ativado esse recurso, o campo de pergunta terá um botão para anexar imagens. Você também pode colar uma imagem ou arrastar arquivos de imagem para o campo de pergunta. Até quatro imagens podem ser anexadas a uma pergunta, por exemplo, uma digitalização de um registro da igreja para perguntar "Quem é mencionado neste registro e essas pessoas estão na minha árvore?"

As imagens são enviadas somente com a pergunta à qual estão anexadas. As perguntas de acompanhamento podem se referir ao que o assistente disse sobre elas, mas não às próprias imagens; portanto, anexe-as novamente se necessário. Se sua árvore tiver um limite de uso de IA, cada imagem contará como uma pergunta adicional.

## Permitindo que o assistente altere sua árvore

Se o administrador do servidor tiver ativado esse recurso, editores, proprietários e administradores poderão pedir ao assistente que altere a árvore, por exemplo, "Adicione um batismo em 3 de maio de 1802 em St. Mary's para Johann Meyer" ou "Corrija o ano de nascimento de Anna Smith; deveria ser 1871".

O assistente nunca altera nada por conta própria. Ele responde com um cartão de **Alterações propostas** que lista cada registro que adicionaria, editaria ou excluiria, com os valores antigos tachados e os novos valores destacados. Nada acontece até que você clique em **Aplicar**. As alterações são então feitas em uma única etapa, que você pode desfazer como qualquer outra edição, a partir da mensagem exibida ou no [histórico de revisões](../revisions/).

Verifique cuidadosamente uma proposta antes de aplicá-la – especialmente se o assistente selecionou a pessoa correta e se não adicionou um novo registro (como um local ou uma fonte) que já exista na sua árvore com um nome ligeiramente diferente. Se uma proposta não estiver totalmente correta, diga o que deve ser alterado, e o assistente fará uma nova proposta.

Depois que uma proposta for aplicada, as propostas anteriores na mesma conversa não poderão mais ser aplicadas, pois foram feitas para a árvore como ela estava antes. O mesmo acontece se um dos registros afetados tiver sido alterado nesse meio-tempo.

## Dicas para fazer perguntas

- **Identifique as pessoas pelo nome.** O assistente não sabe quem você é nem quem é sua pessoa inicial; portanto, em vez de "minha avó", pergunte sobre "a avó de Anna Smith (nascida em 1950)". Você também pode usar IDs do Gramps, por exemplo, "os filhos de I0042".
- **Seja específico** quando os nomes forem comuns: "Quando o John Smith nascido em 1850 em Boston se casou?" é melhor do que "Quando John Smith se casou?"
- **Use seu idioma.** Você pode perguntar no seu próprio idioma e receber respostas no mesmo idioma.
- **Pergunte novamente de outra forma** se uma resposta parecer incompleta – por exemplo, informando o local ou o período que interessa a você.

:::tip
Compartilhe sua experiência com a comunidade sobre o que funciona e o que não funciona.
:::
