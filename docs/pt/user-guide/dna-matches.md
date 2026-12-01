---
title: Trabalhando com correspondências de DNA
description: Como inserir, visualizar e editar dados de correspondências de DNA autossômico no Gramps Web e como verificar as estimativas de relacionamento em comparação com a sua árvore.
---

As correspondências de DNA são segmentos de DNA que coincidem entre duas pessoas, identificados pela presença de marcadores, os chamados SNPs (a sigla em inglês para polimorfismos de nucleotídeo único, pronunciada &ldquo;snips&rdquo;).

Para obter esses dados, você precisa ter acesso a um teste de DNA enviado para um banco de dados de correspondências que permita visualizar dados de correspondências de segmentos de DNA (por exemplo, MyHeritage, Gedmatch, FamilytreeDNA). O Gramps Web não realiza a correspondência em si, pois só tem acesso aos dados que você envia.

## Inserindo dados de correspondências de DNA

Para inserir dados de correspondências de DNA, você precisa de [permissões de edição](../../install_setup/users/), pois os dados são armazenados como uma nota no banco de dados do Gramps. A visualização de DNA, acessível pelo menu principal, oferece uma maneira conveniente de inserir esses dados no formato correto.

Para inserir uma nova correspondência, clique no botão + no canto inferior direito. Na caixa de diálogo que é aberta, selecione as duas pessoas. Observe que a &ldquo;Primeira pessoa&rdquo; e a &ldquo;Segunda pessoa&rdquo; são tratadas de forma diferente: a correspondência é armazenada como uma associação da primeira pessoa com a segunda. Somente a primeira pessoa poderá ser selecionada para a visualização de correspondências de DNA e o navegador de cromossomos. Normalmente, a primeira pessoa é aquela cujo teste de DNA você tem acesso e a segunda pessoa é um parente mais distante.

Se a segunda pessoa não estiver no banco de dados, você precisa criá-la primeiro usando o botão &ldquo;Criar pessoa&rdquo; no canto superior direito da interface do usuário. Depois de criar a pessoa, você pode retornar à visualização de correspondências de DNA e selecionar a pessoa recém-criada.

Em seguida, cole os dados brutos no campo de texto. Os dados devem ser uma tabela de correspondências separada por vírgulas ou tabulações, normalmente contendo o número do cromossomo, a posição inicial e final da correspondência, o número de SNPs na correspondência e o comprimento da correspondência em unidades de centimorgans (cM). Você também pode arrastar e soltar um arquivo com os dados da correspondência no campo de texto.

Um exemplo mínimo dessa tabela é:

```csv
Chromosome,Start Location,End Location,Centimorgans,SNPs
6,6358001,18115715,19.6,7424
7,150135758,154205894,10.9,2816
```

Se o formato for válido, uma prévia será exibida abaixo do campo de texto como uma tabela. 

Por fim, clique no botão &ldquo;Salvar&rdquo; para armazenar a correspondência no banco de dados.

## Visualizando dados de correspondências de DNA

A visualização de correspondências de DNA tem uma lista suspensa que permite selecionar cada pessoa do banco de dados que possui uma correspondência de DNA associada. Depois que uma pessoa é selecionada, as correspondências dela são listadas em uma tabela: o nome da correspondência, o relacionamento dela com a pessoa selecionada, o comprimento total do DNA compartilhado em centimorgans (cM), o número de segmentos compartilhados e o comprimento do maior desses segmentos.

Para correspondências que já estão posicionadas na árvore, a coluna de relacionamento mostra o relacionamento registrado na árvore (determinado automaticamente a partir do banco de dados do Gramps). Para correspondências que não têm um relacionamento com a pessoa selecionada na árvore, ela mostra o relacionamento estimado a partir do DNA compartilhado, marcado com "≈".

Clicar em uma correspondência abre a página dela, com um resumo do DNA compartilhado, a [estimativa de relacionamento](#relationship-estimate), um gráfico do relacionamento na árvore e a lista de segmentos. Cada segmento mostra se está no lado paterno ou materno. O lado pode ser inserido manualmente (fornecendo um `P` para paterno ou `M` para materno em uma coluna chamada `Side` nos dados brutos) ou determinado automaticamente a partir do ancestral comum mais recente. O botão de download ao lado dos segmentos os salva como um arquivo CSV no formato aceito pela caixa de diálogo de correspondência.

## Estimativa de relacionamento

O DNA compartilhado não é uma prova de um relacionamento específico: a quantidade de DNA compartilhada por dois parentes varia muito, e diferentes relacionamentos se sobrepõem. Por isso, o Gramps Web mostra uma faixa de relacionamentos possíveis com suas probabilidades, calculadas a partir do número e dos comprimentos dos segmentos compartilhados (requer a API do Gramps Web 3.26 ou mais recente).

Os relacionamentos são agrupados por seu *grau*:

- **Pai ou filho** e **Irmão completo** são mostrados separadamente.
- **Parente de grau 2** inclui meio-irmãos, avós e netos, além de tios, tias, sobrinhas e sobrinhos.
- **Parente de grau 3** inclui primos de primeiro grau, bisavós, tios-avós e tias-avós, além de meios-tios e meias-tias.
- Cada grau adicional corresponde a aproximadamente uma geração a mais de distância; por exemplo, primos de primeiro grau com uma geração de diferença são de grau 4, e primos de segundo grau são de grau 5. O grau 9 e os seguintes são agrupados como "9+".

Relacionamentos com o mesmo grau compartilham aproximadamente a mesma quantidade de DNA em média, portanto o DNA, por si só, não pode distingui-los. Use as idades das pessoas para decidir entre eles – um parente de grau 2 de 30 anos de uma pessoa de 60 anos tem mais probabilidade de ser uma sobrinha do que uma avó.

A estimativa é mais confiável para parentes próximos. Em relacionamentos distantes, as correspondências compartilham poucos segmentos, e as probabilidades se distribuem por vários graus.

### Verificando a árvore em comparação com o DNA

Se a correspondência estiver posicionada na árvore, o Gramps Web verifica se o DNA compartilhado é compatível com o relacionamento registrado nela. Se o DNA for muito improvável para esse relacionamento, um ícone de aviso será mostrado na tabela de correspondências e um aviso será exibido na página da correspondência. O número entre parênteses, por exemplo, "1 : 500", compara a probabilidade de o DNA corresponder ao relacionamento registrado com a probabilidade de corresponder ao relacionamento mais provável.

Um aviso é um motivo para investigar mais detalhadamente, não uma prova de erro. As causas comuns são:

- um erro na árvore, como um pai incorreto;
- uma atribuição incorreta de parentesco, por exemplo, uma adoção desconhecida ou um pai biológico diferente;
- dados de correspondência incompletos, por exemplo, se apenas segmentos acima de um limite alto foram copiados do serviço de testes;
- relacionamentos por mais de uma linha, por exemplo, pessoas relacionadas tanto pela mãe quanto pelo pai ("colapso de pedigree"), que compartilham mais DNA do que o esperado.

Relacionamentos que não são de nascimento, como os decorrentes de uma adoção, não são verificados.

## Editando uma correspondência

Para editar uma correspondência, abra a página dela e clique no botão de edição ou pressione `e`. Observe que você pode alterar os dados brutos, mas não as pessoas associadas à correspondência – você precisa excluir a correspondência e criar uma nova se quiser alterar as pessoas.

## Correspondências privadas

As caixas de diálogo para adicionar e editar uma correspondência têm um seletor **Privada**. Uma correspondência privada, incluindo seus segmentos, fica oculta para usuários que não podem visualizar registros privados. As correspondências privadas são marcadas com um cadeado para todas as outras pessoas. Consulte [Registros privados](../privacy/) para obter mais informações sobre privacidade.

## Trabalhando com dados de correspondências no Gramps Desktop

Os dados da correspondência de DNA são armazenados como uma nota no banco de dados do Gramps. O formato é compatível com o 
[DNA Segment Map Addon](https://gramps-project.org/wiki/index.php/Addon:DNASegmentMapGramplet)
disponível para o Gramps Desktop. A página wiki contém mais detalhes sobre como obter os dados, como interpretá-los e como inseri-los no Gramps.

:::note
A API do Gramps Web v2.8.0 introduziu algumas alterações para aceitar uma variedade mais ampla de dados brutos de correspondências de DNA, o que ainda não está disponível no Addon do Gramps Desktop. O Addon do Gramps Desktop será atualizado no futuro para oferecer suporte aos mesmos formatos.
:::
