---
title: Pesquisa
description: Como encontrar pessoas, locais, fontes e outros registros com a pesquisa de texto completo do Gramps Web e a sintaxe de pesquisa.
---

A página de pesquisa pode ser acessada clicando no ícone de lupa na barra superior do aplicativo ou pressionando o atalho de teclado `s` [keyboard shortcut](../shortcuts/).

## Pesquisa de texto completo

Digite uma consulta no campo de pesquisa. Os resultados aparecem enquanto você digita, a partir do segundo caractere; pressione Enter para pesquisar um único caractere. O Gramps Web pesquisa em todos os tipos de objetos – pessoas, famílias, eventos, locais, fontes, citações, repositórios, notas e mídias – e retorna os resultados correspondentes classificados por relevância. Para limpar a pesquisa, clique no botão de limpar no campo ou pressione Escape.

Cada resultado mostra o tipo de objeto, seu nome e alguns detalhes, por exemplo, o nascimento e o falecimento de uma pessoa, o casamento de uma família, o autor de uma fonte ou a primeira linha de uma nota. Clique em qualquer resultado para abrir a página de detalhes correspondente.

## Sintaxe de pesquisa

- **Todas as palavras devem corresponder.** `Müller Berlin` encontra objetos que contêm ambas as palavras.
- **`or`** encontra objetos que contêm qualquer uma das palavras, por exemplo, `Meyer or Maier`. Você também pode digitar `and` entre as palavras, mas isso não faz diferença.
- **`or`** aplica-se às palavras diretamente adjacentes a ele: `Meyer or Maier Berlin` significa "(Meyer or Maier) and Berlin". Parênteses não são compatíveis.
- **Aspas** correspondem a uma frase, ou seja, palavras nesta ordem: `"Johann Georg"`.
- **Curinga:** um `*` no final corresponde a qualquer terminação, por exemplo, `Mey*` corresponde a "Meyer", "Meyers", "Meyerhofer" etc. Isso também funciona para frases: `"Johann Georg"*`.
- **A última palavra é completada.** Se a consulta terminar com uma letra ou um dígito, ela será pesquisada como se terminasse em `*`, portanto `Anna Smi` já encontra "Anna Smith". Para pesquisar a última palavra exatamente, termine a consulta com um espaço ou coloque a palavra entre aspas. O mesmo se aplica às caixas de pesquisa dos seletores de objetos e ao [mapa](../map/#search).
- `or` e `and` são reconhecidos em qualquer combinação de maiúsculas e minúsculas. Para pesquisar uma dessas palavras em si, coloque-a entre aspas.
- Não é possível excluir palavras; não existe "not".

## O que a pesquisa encontra

- Os acentos não precisam corresponder: "Müller" também encontra "Muller", e "muller" encontra "Müller".
- Famílias e eventos também são encontrados pelos nomes das pessoas relacionadas a eles, por exemplo, "Müller" encontra as famílias e os eventos de todas as pessoas chamadas Müller. Esses resultados são classificados abaixo das correspondências diretas.
- Os tipos padrão são encontrados pelos nomes no idioma da sua interface, por exemplo, "Taufe" encontra batismos na interface em alemão.
- Sublinhados separam palavras, portanto, "microfilm" encontra um arquivo de mídia chamado `scanned_microfilm.png`.
- Usuários que não podem visualizar registros privados não encontram objetos por meio de informações privadas, como uma família por meio do nome de um membro privado.

## Filtragem por tipo de objeto

Abaixo do campo de pesquisa, os botões de alternância para cada tipo de objeto (Pessoas, Famílias, Eventos, Locais, …) permitem restringir os resultados a um ou mais tipos específicos. Por padrão, todos os tipos são pesquisados. Ativar uma ou mais opções restringe os resultados apenas a esses tipos.
