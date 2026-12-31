---
title: Editando a árvore genealógica
description: Como adicionar pais, filhos, parceiros e irmãos diretamente no gráfico da árvore genealógica do Gramps Web.
---

Os [gráficos de árvores genealógicas](../tree/) oferecem uma maneira rápida de criar e expandir a estrutura da sua árvore genealógica, sem sair do gráfico.

:::note
A edição da árvore está disponível nas abas Árvore de ancestrais, Árvore de descendentes, Gráfico ampulheta e Gráfico de relacionamento. Ela não está disponível no Gráfico em leque e em Vidas. Somente usuários com a função Editor ou superior podem usá-la.
:::

## Entrando e saindo do modo de edição

Usuários com permissões de edição veem um botão flutuante com um lápis (no canto inferior direito) nas páginas de gráficos compatíveis. Clique nele para entrar no modo de edição ou pressione o atalho de teclado `e` [keyboard shortcut](../shortcuts/). A barra do aplicativo exibirá um indicador do modo de edição.

Cada alteração (adicionar ou vincular uma pessoa) é salva imediatamente no banco de dados quando confirmada na caixa de diálogo. Para sair do modo de edição, clique no botão de fechar na barra do aplicativo ou mude para outra aba de gráfico.

:::note
Mudar de aba de gráfico encerra automaticamente o modo de edição.
:::

## Adicionando um membro da família

No modo de edição, cada cartão de pessoa no gráfico mostra um pequeno botão **+**. Clicar nele abre a caixa de diálogo **Adicionar membro da família** para essa pessoa, com um ou dois ícones para cada relacionamento disponível:

- **Pai** – mostrado somente se a pessoa ainda não tiver um pai na família parental principal
- **Mãe** – mostrado somente se a pessoa ainda não tiver uma mãe na família parental principal
- **Filho**
- **Cônjuge**

Cada relacionamento oferece duas opções lado a lado:

- **Ícone de vínculo** – conectar uma pessoa existente que já está no banco de dados
- **Ícone +** – criar uma pessoa totalmente nova

## Vinculando uma pessoa existente

Escolha o ícone de vínculo e pesquise a pessoa pelo nome. Selecione-a nos resultados para criar o vínculo familiar.

Para um **filho**, você também pode definir o tipo de relacionamento com o pai e a mãe (Nascimento, Adotado, Enteado etc.).

Para um **cônjuge**, você pode definir o tipo de relacionamento familiar (Casado, União civil, Desconhecido etc.).

## Criando uma nova pessoa

Escolha o ícone + para abrir um formulário mínimo de criação. Os campos disponíveis são:

- **Nome** (nome e sobrenome)
- **Gênero** (Desconhecido, Masculino, Feminino, Outro)
- **Data e local de nascimento**
- **Data e local de falecimento**

A nova pessoa é salva e imediatamente vinculada à pessoa selecionada no gráfico.

## Limitações

A visualização de edição da árvore serve para criar rapidamente o esqueleto de uma árvore genealógica. Use a página de detalhes da pessoa para qualquer coisa além do básico: citações, notas, mídias, atributos, nomes alternativos, detalhes de eventos existentes, várias famílias parentais (somente a família principal está acessível aqui) e gerenciamento de vários cônjuges.

Use **Detalhes da pessoa** (o ícone de cartão da conta na barra de ferramentas) para ir diretamente à visualização completa de edição da pessoa atualmente centralizada.
