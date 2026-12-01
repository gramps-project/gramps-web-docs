---
title: Usando o Gramps Web para análise de Y-DNA
description: Como o Gramps Web determina o haplogrupo de Y-DNA de uma pessoa a partir de dados brutos de SNPs e mostra a linha paterna dela na árvore do cromossomo Y.
---

:::note[Nota]
Este recurso requer o Gramps Web API versão 3.3.0 ou posterior e o frontend do Gramps Web versão 25.9.0 ou posterior.
:::

A visualização de Y-DNA no Gramps Web pode usar dados brutos de polimorfismos de nucleotídeo único (SNPs) do cromossomo Y para determinar o haplogrupo de Y-DNA mais provável de uma pessoa e exibir os ancestrais derivados na árvore do cromossomo Y humano, juntamente com estimativas de datação.

## Como obter e armazenar os dados de SNPs de Y-DNA

Para obter os dados de SNPs de Y-DNA, você precisa realizar um teste de Y-DNA por meio de um serviço de testes genéticos. O resultado é representado como um conjunto de mutações (SNPs), cada uma identificada por uma string (por exemplo, `R-BY44535`) e um sinal `+` ou `-` indicando se a mutação está presente ou ausente. O Gramps Web espera que a string de todos os SNPs testados, no formato `SNP1+, SNP2-, SNP3+,...`, seja armazenada em um atributo de pessoa do tipo personalizado `Y-DNA` (diferencia maiúsculas de minúsculas). Você pode criar manualmente esse atributo no Gramps Web ou no Gramps Desktop, ou navegar até a visualização de Y-DNA no Gramps Web, clicar no botão azul "Adicionar", selecionar a pessoa à qual os dados devem ser adicionados e colar a string de SNPs. Em qualquer caso, os dados serão armazenados como um atributo de pessoa no seu banco de dados do Gramps.

[Veja abaixo](#instructions-for-obtaining-snp-data-from-testing-services) as instruções sobre como obter os dados de SNPs de vários serviços de testes.

## Como funciona

Quando uma pessoa tem um atributo `Y-DNA` contendo os dados de SNPs, o Gramps Web usa a biblioteca Python de código aberto [yclade](https://github.com/DavidMStraub/yclade) para determinar a posição mais provável dessa pessoa na árvore do cromossomo Y humano. A árvore foi criada pelo projeto [YFull](https://www.yfull.com/) com base em dezenas de milhares de testes de Y-DNA. Observe que o Gramps Web usa uma cópia local da árvore do YFull, portanto nenhum dado é enviado a terceiros.

A árvore é percorrida da raiz até as folhas e, em cada nó, os SNPs associados a esse nó são comparados aos SNPs testados positiva e negativamente da pessoa, e o ramo apropriado é seguido.

O resultado final é uma sucessão de clados desde a raiz da árvore (o [“Adão” cromossômico Y](https://en.wikipedia.org/wiki/Y-chromosomal_Adam)) até o clado mais derivado que seja consistente com os dados de SNPs da pessoa. Cada clado tem uma idade estimada com base nas idades das amostras do banco de dados do YFull que pertencem a esse clado.

Como os cromossomos Y são herdados do pai para o filho, essa sucessão corresponde a um trecho da ancestralidade patrilinear da pessoa.

## Como interpretar os resultados

A informação mais importante é o haplogrupo mais provável da pessoa, exibido no topo da página. O nome está vinculado à página correspondente no site do [YFull](https://www.yfull.com/), que contém mais informações, como o país de origem das amostras testadas pertencentes a esse haplogrupo.

Na árvore de ancestrais patrilineares exibida no Gramps Web, a caixa diretamente acima da pessoa testada representa o ancestral comum mais recente (MRCA) de todas as amostras testadas pertencentes ao haplogrupo da pessoa. A data exibida para esse ancestral é a data aproximada estimada de seu nascimento. O ancestral acima dele é o ancestral no qual surgiu pela primeira vez a mutação que define esse haplogrupo.

Devido à baixa taxa de mutação dos cromossomos Y, o MRCA pode ter vivido há muitas centenas de anos. Para haplogrupos raros (ou seja, haplogrupos para os quais poucas pessoas foram testadas até o momento), isso pode representar até milhares de anos.

Entre o MRCA e a pessoa testada, o gráfico mostra a linha paterna até onde ela está documentada na sua árvore: o pai, o pai dele e assim por diante, começando pelo mais antigo. A linha pontilhada acima do ancestral documentado mais antigo representa as gerações que não estão documentadas, com uma estimativa de sua quantidade. Apenas pais biológicos são seguidos — a linha para em um pai adotivo ou padrasto, pois eles não transmitiram o cromossomo Y. Clique em uma pessoa da linha para abrir a página dela.

O ícone em cada caixa de clado abre esse clado no site do YFull.

## Dados privados de Y-DNA

As caixas de diálogo para adicionar e editar dados de Y-DNA têm um seletor **Privado**. Os dados privados de Y-DNA ficam ocultos para usuários que não podem visualizar registros privados. Consulte [Registros privados](../privacy/).


## Instruções para obter dados de SNPs de serviços de testes

### [YSEQ](https://www.yseq.net/)

Depois de fazer login em "Minha conta", acesse "Meus resultados / Visualizar meus alelos" e navegue até o final da página. O campo de texto " Lista compacta de alelos" foi adicionado especificamente para o Gramps Web e está exatamente no formato correto para ser colado no atributo `Y-DNA`.
