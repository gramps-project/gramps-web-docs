---
title: Árvore genealógica
description: 'Como visualizar e navegar pelos gráficos interativos da árvore genealógica do Gramps Web: árvore de antepassados, árvore de descendentes, gráfico ampulheta, gráfico de relacionamentos e gráfico em leque.'
---

A página Árvore genealógica pode ser acessada pela barra lateral e exibe gráficos interativos centralizados em uma pessoa selecionada. Cinco tipos de gráfico estão disponíveis por meio das abas na parte superior da página.

## Selecionar a pessoa inicial

Todos os gráficos começam pela pessoa atualmente selecionada na árvore (exibida na barra de ferramentas). A pessoa atualmente centralizada é destacada com uma sombra projetada. Use o botão **Pessoa inicial** para voltar à sua pessoa inicial ou o botão **Voltar** para retornar à pessoa visualizada anteriormente. Clicar no cartão de uma pessoa em qualquer gráfico centraliza novamente o gráfico nessa pessoa.

Se nenhuma pessoa inicial tiver sido definida, a página oferecerá um botão **Definir pessoa inicial** para pesquisar e selecionar uma diretamente. Se a árvore ainda não contiver pessoas, você verá um botão **Nova pessoa** caso tenha a função de Editor ou superior – a primeira pessoa criada em uma árvore vazia se tornará automaticamente sua pessoa inicial, portanto o gráfico será exibido imediatamente.

## Tipos de gráfico

### Árvore de antepassados

Um gráfico de ascendência que mostra os antepassados da pessoa selecionada. Os pais aparecem à esquerda (ou à direita, dependendo do layout), os avós mais afastados, e assim por diante.

### Árvore de descendentes

Mostra os descendentes da pessoa selecionada – filhos, netos e assim por diante.

### Gráfico ampulheta

Combina os antepassados acima e os descendentes abaixo da pessoa selecionada em uma única visualização.

### Gráfico de relacionamentos

Mostra o caminho de relacionamento entre duas pessoas. A pessoa selecionada é uma das extremidades; clique em qualquer outra pessoa no gráfico para definir a segunda extremidade e exibir o caminho de relacionamento mais curto entre elas.

Cada casal é conectado por um pequeno nó familiar entre os dois parceiros. Passe o cursor sobre ele ou clique ou toque nele para ver os detalhes da família – como a data e o local do casamento e os filhos – sem sair do gráfico. O botão **Abrir** na pré-visualização leva à página da família. O nó de um casal que não é casado tem um contorno tracejado.

:::note
A mesma pessoa pode aparecer mais de uma vez no gráfico – por exemplo, quando alguém se casou várias vezes e aparece em várias unidades familiares ao longo do caminho. Isso é intencional, não um erro.
:::

### Gráfico em leque

Um gráfico de ascendência circular. Os antepassados irradiam para fora a partir da pessoa selecionada no centro.

O botão **Cor** na barra de ferramentas colore os segmentos de acordo com uma propriedade de cada pessoa: o número de eventos ou notas, o ano de nascimento, o ano de falecimento, a idade, o sobrenome, a religião ou a frequência do antepassado (com que frequência uma pessoa aparece no gráfico). A coloração por sobrenome usa o sobrenome do nome de nascimento da pessoa ou do nome principal caso não haja nome de nascimento. Para remover a coloração, limpe o chip que mostra a cor escolhida.

## Ir para parentes e expandir ramos

Na Árvore de antepassados e no Gráfico em leque, a pessoa selecionada tem um botão de seta que abre um menu com seus filhos. Na Árvore de descendentes, ele abre um menu com seus pais. Escolher uma pessoa no menu centraliza o gráfico nela.

Na Árvore de antepassados, na Árvore de descendentes e no Gráfico ampulheta, as pessoas na extremidade do gráfico cujos pais ou filhos não são exibidos têm uma seta no lado em que o ramo continua. Clicar nela adiciona mais uma geração a esse ramo, enquanto a pessoa selecionada permanece a mesma. Dessa forma, você pode, por exemplo, ver todos os avós e depois seguir apenas uma linha mais para trás. Os ramos expandidos são redefinidos quando você seleciona outra pessoa ou muda para um gráfico diferente.

## Controles de navegação

Todos os tipos de gráfico compartilham uma barra de ferramentas com os seguintes botões:

- **Pessoa inicial** – voltar à sua pessoa inicial
- **Voltar** – retornar à pessoa centralizada anteriormente
- **Detalhes da pessoa** – abrir a página de perfil completa da pessoa atualmente centralizada
- **Preferências** – abrir uma caixa de diálogo para ajustar opções de exibição específicas do gráfico (veja abaixo)

Todos os gráficos oferecem suporte a **deslocamento** (clicar e arrastar) e **zoom** (roda de rolagem ou gesto de pinça).

## Preferências do gráfico

A caixa de diálogo **Preferências** (ícone de engrenagem na barra de ferramentas) permite ajustar as seguintes opções, dependendo do tipo de gráfico:

- **Máximo de gerações de antepassados** – quantas gerações de antepassados exibir
- **Máximo de gerações de descendentes** – quantas gerações de descendentes exibir
- **Máximo de graus de separação** – para o Gráfico de relacionamentos, o comprimento máximo do caminho a pesquisar. Valores altos podem tornar o carregamento do gráfico lento em árvores grandes.
- **Número máximo de imagens exibidas** – limita as fotos de perfil exibidas no gráfico para melhorar o desempenho
- **Formato de exibição dos nomes** – controla como os nomes são exibidos nos cartões das pessoas

Clique em **Redefinir** para restaurar os padrões ou em **Fechar** para aplicar suas alterações.

As configurações de preferência do gráfico são armazenadas no armazenamento local do navegador, portanto persistem entre sessões no mesmo dispositivo.

## Tipo de gráfico padrão

O tipo de gráfico exibido quando você abre a página Árvore genealógica pela primeira vez pode ser configurado em [Configurações do usuário](../settings/). O padrão escolhido por você se aplica a todos os seus dispositivos.

## Editar a árvore

Você pode adicionar e vincular pessoas diretamente pela Árvore de antepassados caso tenha a função de Editor ou superior. Consulte [Editar a árvore genealógica](../tree-edit/) para obter detalhes.
