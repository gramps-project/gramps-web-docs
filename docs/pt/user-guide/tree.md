---
title: Árvore genealógica
description: 'Como visualizar e navegar pelos gráficos interativos da árvore genealógica do Gramps Web: árvore de antepassados, árvore de descendentes, gráfico ampulheta, gráfico de relacionamentos, gráfico em leque e expectativa de vida.'
---

A página Árvore genealógica pode ser acessada na barra lateral e exibe gráficos interativos centrados em uma pessoa selecionada. Seis tipos de gráfico estão disponíveis por meio das abas na parte superior da página.

## Selecionando a pessoa inicial

Todos os gráficos começam pela pessoa atualmente selecionada na árvore (exibida na barra de ferramentas). A pessoa atualmente centralizada é destacada com uma sombra projetada. Use o botão **Pessoa inicial** para voltar à sua pessoa inicial ou o botão **Voltar** para retornar à pessoa visualizada anteriormente. Clicar no cartão de uma pessoa em qualquer gráfico centraliza novamente o gráfico nessa pessoa.

Se nenhuma pessoa inicial tiver sido definida, a página oferecerá um botão **Definir pessoa inicial** para pesquisar e selecionar uma diretamente. Se a árvore ainda não contiver nenhuma pessoa, os usuários com a função Editor ou superior verão um botão **Nova pessoa** – a primeira pessoa criada em uma árvore vazia se tornará automaticamente sua pessoa inicial, portanto o gráfico será exibido imediatamente.

## Tipos de gráfico

### Árvore de antepassados

Um gráfico de linhagem que mostra os antepassados da pessoa selecionada. Os pais aparecem à esquerda (ou à direita, dependendo do layout), os avós mais afastados e assim por diante.

### Árvore de descendentes

Mostra os descendentes da pessoa selecionada – filhos, netos e assim por diante.

### Gráfico ampulheta

Combina os antepassados acima e os descendentes abaixo da pessoa selecionada em uma única visualização.

### Gráfico de relacionamentos

Mostra a pessoa selecionada com seus parentes em todas as direções, até o **Grau máximo de separação** definido nas [preferências](#chart-preferences).

Para ver como duas pessoas são relacionadas, escolha a segunda pessoa com o botão **Conexão com outra pessoa** na barra de ferramentas. O gráfico então mostra apenas as pessoas nas cadeias mais curtas de vínculos familiares entre as duas, incluindo vínculos por casamento. **Somente parentes consanguíneos** restringe os vínculos aos de nascimento, portanto relacionamentos por adoção, de enteados e de acolhimento também são deixados de fora. Na página de uma pessoa, o relacionamento com sua pessoa inicial é um link para este gráfico. Ambos precisam do Gramps Web API 3.27 ou posterior.

Cada casal é conectado por um pequeno nó familiar entre os dois parceiros. Passe o cursor sobre ele, ou clique ou toque nele, para ver os detalhes da família – como a data e o local do casamento e os filhos – sem sair do gráfico. O botão **Abrir** na visualização leva à página da família. O nó de um casal que não é casado tem um contorno tracejado.

:::note
A mesma pessoa pode aparecer mais de uma vez no gráfico – por exemplo, quando alguém se casou várias vezes e aparece em várias unidades familiares. Isso é intencional, não um erro.
:::

### Gráfico em leque

Um gráfico de linhagem circular. Os antepassados irradiam para fora a partir da pessoa selecionada no centro.

Para ver também o parceiro e os filhos da pessoa, defina **Tipo de gráfico em leque** nas [preferências](#chart-preferences) como **Gráfico em leque de 2 vias**. Se a pessoa tiver várias famílias ou mais filhos do que cabem, uma aba ao lado do parceiro ou dos filhos abrirá um menu para escolher entre eles.

O botão **Cor** na barra de ferramentas colore os segmentos de acordo com uma propriedade de cada pessoa: o número de eventos ou notas, o ano de nascimento, o ano de falecimento, a idade, o sobrenome, a religião ou a frequência dos antepassados (a frequência com que uma pessoa aparece no gráfico). A coloração por sobrenome usa o sobrenome do nome de nascimento da pessoa ou do nome principal, caso não haja nome de nascimento. Para remover a coloração, limpe o chip que mostra a cor escolhida.

### Expectativa de vida

Mostra as vidas da pessoa selecionada, de seus antepassados e de seus filhos como barras em um eixo temporal comum, para que você possa ver quem estava vivo ao mesmo tempo.

- Uma barra desaparece gradualmente onde uma data é incerta ou está ausente, e `~` marca uma idade calculada a partir de tal data.
- Alguém nascido há mais de 100 anos é tratado como falecido mesmo que nenhum falecimento esteja registrado.
- A roda de rolagem percorre as pessoas. Para ampliar ou reduzir o eixo temporal, mantenha Ctrl (ou Cmd) pressionado enquanto rola ou use os botões de zoom.

## Movendo-se para parentes e expandindo ramos

Na Árvore de antepassados e no Gráfico em leque, a pessoa selecionada tem um botão de seta que abre um menu com seus filhos. Na Árvore de descendentes, ele abre um menu com seus pais. Escolher uma pessoa no menu centraliza o gráfico nela.

Na Árvore de antepassados, na Árvore de descendentes e no Gráfico ampulheta, as pessoas na borda do gráfico cujos pais ou filhos não são exibidos têm uma seta no lado em que o ramo continua. Clicar nela adiciona mais uma geração a esse ramo, enquanto a pessoa selecionada permanece a mesma. Dessa forma, você pode, por exemplo, ver todos os avós e depois seguir apenas uma linha mais para trás. Os ramos expandidos são redefinidos quando você seleciona outra pessoa ou muda para um gráfico diferente.

## Controles de navegação

Todos os tipos de gráfico compartilham uma barra de ferramentas com os seguintes botões:

- **Pessoa inicial** – voltar à sua pessoa inicial
- **Voltar** – voltar à pessoa centralizada anteriormente
- **Detalhes da pessoa** – abrir a página de perfil completa da pessoa atualmente centralizada
- **Preferências** – abrir uma caixa de diálogo para ajustar as opções de exibição específicas do gráfico (veja abaixo)

Todos os gráficos aceitam **deslocamento** (clique e arraste) e, exceto [Expectativa de vida](#lifespans), **zoom** com a roda de rolagem ou usando o gesto de pinça.

## Preferências do gráfico

A caixa de diálogo **Preferências** (ícone de engrenagem na barra de ferramentas) permite ajustar as seguintes opções, dependendo do tipo de gráfico:

- **Máximo de gerações de antepassados** – quantas gerações de antepassados exibir
- **Máximo de gerações de descendentes** – quantas gerações de descendentes exibir
- **Grau máximo de separação** – para o Gráfico de relacionamentos, a quantos vínculos familiares de distância da pessoa selecionada as pessoas são mostradas. Valores altos podem tornar o carregamento do gráfico lento em árvores grandes.
- **Número máximo de imagens exibidas** – limita as fotos de perfil mostradas no gráfico para melhorar o desempenho
- **Formato de exibição dos nomes** – controla como os nomes são exibidos nos cartões das pessoas

Clique em **Redefinir** para restaurar os padrões ou em **Fechar** para aplicar suas alterações.

As configurações de preferências do gráfico são armazenadas no armazenamento local do navegador, portanto persistem entre sessões no mesmo dispositivo.

## Tipo de gráfico padrão

O tipo de gráfico exibido quando você abre a página Árvore genealógica pela primeira vez pode ser configurado em [Configurações do usuário](../settings/). Ele é armazenado no seu navegador, portanto você precisará escolhê-lo novamente em outros dispositivos.

## Editando a árvore

Usuários com a função Editor ou superior podem adicionar e vincular pessoas diretamente na Árvore de antepassados, na Árvore de descendentes, no Gráfico ampulheta e no Gráfico de relacionamentos. Consulte [Editando a árvore genealógica](../tree-edit/) para obter detalhes.
