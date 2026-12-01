---
title: Relatórios
description: Como gerar relatórios imprimíveis, como relatórios ou gráficos de antepassados e descendentes, a partir da sua árvore genealógica no Gramps Web.
---

Um relatório é um documento formatado e baixável gerado a partir dos dados da sua árvore genealógica. Os relatórios são os mesmos plugins disponíveis no Gramps Desktop – consulte a [página da Gramps Wiki sobre relatórios](https://gramps-project.org/wiki/index.php/Gramps_5.1_Wiki_Manual_-_Reports) para obter uma visão geral completa. A interface web executa o mesmo mecanismo de relatórios no servidor e entrega o arquivo resultante ao seu navegador.

Os relatórios estão acessíveis na barra lateral.

## Categorias de relatórios

A página Relatórios lista todos os relatórios disponíveis agrupados por categoria:

- **Relatórios de texto** – documentos narrativos ou tabulares, como listas de antepassados, relatórios de descendentes e calendários de aniversários. Os formatos de saída incluem PDF, ODT/OpenDocument, RTF, HTML e outros.
- **Relatórios gráficos** – gráficos e diagramas, como árvores de antepassados e gráficos em leque. Os formatos de saída incluem PDF, SVG, PNG e outros.
- **Árvores** – diagramas de árvores genealógicas.
- **Livros** – livros de relatórios com vários capítulos que combinam diversos relatórios de texto e gráficos em um único documento.
- **Páginas web** – geradores de sites estáticos que produzem um conjunto completo de páginas HTML a partir da sua árvore.

Os relatórios exibidos dependem de quais plugins de relatório do Gramps estão instalados no servidor.

## Executar um relatório

Clique em um relatório para abrir sua página de opções, que mostra:

- **Descrição** – o que o relatório contém
- **Autor** e **Versão** do plugin
- **Opções** – configurações específicas do relatório, como a pessoa inicial, o número de gerações, o formato de saída, o tamanho da página e outros parâmetros

Ajuste as opções conforme necessário e clique em **Gerar**. O relatório é gerado no servidor e o arquivo resultante é baixado automaticamente para o seu navegador.

:::tip
A maioria dos relatórios usa por padrão a **pessoa principal do banco de dados** – a pessoa principal definida no banco de dados do Gramps, que pode ser diferente da sua configuração pessoal de pessoa principal no navegador. Se o relatório abranger a pessoa errada, altere a opção de pessoa nas configurações do relatório.
:::
