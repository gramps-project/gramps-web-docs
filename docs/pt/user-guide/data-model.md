---
title: Como o Gramps organiza os dados
description: Como o Gramps e o Gramps Web organizam uma árvore genealógica como pessoas, famílias, eventos, locais e fontes vinculados, e como inserir datas.
---

O Gramps Web armazena uma árvore genealógica não como um gráfico, mas como objetos separados – pessoas, famílias, eventos, locais, fontes e assim por diante – vinculados uns aos outros. Depois que você entende como esses objetos se encaixam, inserir dados se torna previsível: tudo aquilo a que você deseja vincular algo precisa existir primeiro.

O Gramps Web usa o mesmo modelo de dados que o Gramps Desktop, portanto tudo nesta página se aplica a ambos.

## Os blocos de construção

| Objeto | O que representa | Exemplos |
|---|---|---|
| Pessoa | Um indivíduo | Você, sua avó |
| Família | Um casal, seus filhos ou ambos | Seus pais e seus filhos |
| Evento | Algo que aconteceu, com uma data e um local | Nascimento, casamento, censo, emigração |
| Local | Uma localização geográfica | Uma aldeia, uma paróquia, um país |
| Fonte | Um documento ou uma coleção de informações | Um registro paroquial, um censo, um livro |
| Citação | Uma referência específica dentro de uma fonte | Página 12, registro 3 do registro paroquial |
| Repositório | Onde uma fonte é mantida | Um arquivo, uma biblioteca, um site |
| Nota | Texto livre | Uma transcrição, observações de pesquisa |
| Objeto de mídia | Um arquivo | Uma foto, um certificado digitalizado |

Cada tipo de objeto tem sua própria lista no Gramps Web; consulte [Listas](../lists/).

## Pessoas e famílias

Pais e filhos não são vinculados diretamente uns aos outros, mas por meio de uma **família**. Uma família tem até dois parceiros e qualquer número de filhos:

- Seus pais e você estão vinculados por meio da família na qual você é filho.
- Seus irmãos são os outros filhos da mesma família.
- Você e seu cônjuge formam outra família, na qual vocês são parceiros, junto com seus filhos.

Uma pessoa pode ser filho em uma família e parceiro em várias. Cada filho tem um relacionamento com cada um dos pais, como nascimento, adoção ou enteado, e cada família tem um tipo de relacionamento, como casados ou união civil.

É por isso que "adicionar pais" a uma pessoa significa adicionar a pessoa como filho a uma família – o que o [gráfico da árvore](../tree-edit/) faz por você em uma única etapa.

## Eventos

Um nascimento, falecimento ou casamento não é um campo de uma pessoa, mas um **evento** próprio, com um tipo, uma data, um local e uma descrição. As pessoas são vinculadas a um evento com uma **função**: a pessoa cujo nascimento está sendo registrado tem a função "Principal", enquanto outra pessoa pode estar vinculada ao mesmo evento como testemunha.

Os eventos que dizem respeito a um casal, como um casamento, pertencem à família, e não a nenhum dos parceiros. Um evento também pode ser compartilhado por várias pessoas – por exemplo, um registro de censo que lista uma família inteira – em vez de ser inserido uma vez por pessoa.

Isso afeta a edição. O evento em si – seu tipo, data, local e descrição – é o mesmo para todas as pessoas vinculadas a ele, portanto editar um evento compartilhado na página de uma pessoa altera-o para todas elas. Por isso, a caixa de diálogo de edição lista primeiro os outros participantes, e os campos só se tornam editáveis depois de **Editar para todos**. O que pertence ao vínculo de uma pessoa com o evento – a função e as citações, notas e atributos que se aplicam somente a essa pessoa – é editado na página do evento, na aba **Participantes**, no modo de edição. Lá, você também pode adicionar e remover participantes. Por exemplo, a função de padrinho e a nota "assinou com uma marca" pertencem ao vínculo do padrinho com o batismo, não ao batismo em si.

O mesmo se aplica a outras partes de um registro. Nomes, atributos, endereços, associações, o vínculo entre um filho e sua família e o vínculo com um objeto de mídia podem ter suas próprias citações e notas – por exemplo, uma citação para um nome encontrado em apenas uma fonte. Adicione-os na caixa de diálogo de edição da linha; para um vínculo de mídia, use o lápis no bloco correspondente na galeria.

## Objetos compartilhados: locais e fontes

Locais, fontes, citações, repositórios, notas e objetos de mídia existem por si próprios, e qualquer número de outros objetos pode fazer referência ao mesmo objeto. Isso tem algumas consequências:

- **Crie uma vez, selecione muitas vezes.** A aldeia onde dez dos seus antepassados nasceram é um único local, selecionado em dez eventos de nascimento. Se você corrigir o nome ou as coordenadas, a correção será aplicada em todos os lugares.
- **Crie antes de selecionar.** Os formulários no Gramps Web selecionam locais e fontes que já existem. Crie primeiro um novo local ou uma nova fonte usando o botão **+** (Adicionar) na barra superior do aplicativo.
- **Os locais são aninhados.** Um local pode estar contido em um maior – uma aldeia em um condado, o condado em um país – para que você não precise repetir toda a hierarquia para cada aldeia.
- **Fontes e citações são separadas.** Uma fonte é o registro paroquial como um todo; uma citação é o registro específico que comprova um fato, com sua página, data e seu grau de confiança nele. Muitas citações podem apontar para a mesma fonte.

Se você criou acidentalmente o mesmo local ou a mesma fonte duas vezes, poderá [mesclar as duplicatas](../lists/#merge).

## Editar a página de um objeto

Na página de uma fonte, repositório ou objeto de mídia, clique no título no modo de edição para alterá-lo (no caso de um objeto de mídia, altere sua descrição). Pressione Enter, clique em ✓ ou clique em outro local para salvar; pressione Escape ou clique em ✕ para cancelar.

A maioria das listas na página de um objeto mantém a ordem que você define, por exemplo, os eventos, nomes, atributos, endereços, citações ou os filhos de uma família. No modo de edição, selecione uma linha e mova-a com os botões para cima e para baixo ou arraste-a para sua nova posição: com o mouse, pressione a linha e mova-a; em uma tela sensível ao toque, pressione e segure a linha até que ela seja levantada. Pressione Escape enquanto arrasta para cancelar. A mídia na galeria pode ser reordenada da mesma maneira; consulte [Fotos de perfil](../media/#profile-pictures).

## A Pessoa principal

A Pessoa principal é a pessoa a partir da qual os gráficos da árvore genealógica começam e o ponto de partida padrão dos relatórios. Consulte [Primeiro login](../first-login/) para saber como defini-la.

:::note[Diferente do Gramps Desktop]
No Gramps Desktop, a Pessoa principal é armazenada no banco de dados da árvore genealógica, portanto é a mesma para todas as pessoas que abrem esse banco de dados. O Gramps Web não a utiliza. Em vez disso, a Pessoa principal é armazenada no seu navegador, separadamente para cada árvore: ela não é compartilhada com outros usuários e não acompanha você em outro navegador ou dispositivo. Depois de importar uma árvore do Gramps Desktop, ou quando você usa o Gramps Web em outro dispositivo, é necessário defini-la novamente.
:::

## Uma ordem recomendada

Ao inserir manualmente uma nova família, esta ordem evita alternar entre os formulários:

1. **Locais e fontes.** Crie os locais necessários e, se você registrar fontes, a fonte da qual está trabalhando.
2. **Pessoas.** Adicione as pessoas com suas datas e locais de nascimento e falecimento. Isso é mais rápido no modo de edição do gráfico da Árvore genealógica, que cria as famílias para você – consulte [Iniciar uma nova árvore](../start-tree/) e [Editar a árvore genealógica](../tree-edit/).
3. **Outros eventos.** Abra uma família (por exemplo, na aba Relacionamentos de uma pessoa) para adicionar o casamento, e a página de uma pessoa para adicionar outros eventos.
4. **Citações.** Na aba Citações de fontes da pessoa, do evento ou de outro objeto que uma fonte comprova, adicione uma nova citação, selecione a fonte e insira a página.
5. **Notas e mídia.** Anexe transcrições, fotos e digitalizações – consulte [Adicionar arquivos de mídia](../media/).

## Inserir datas

Uma data é inserida em campos separados de ano, mês e dia, que também podem ser preenchidos usando um seletor de datas. Deixe de fora as partes que você não conhece: apenas o ano já é uma data válida.
Em vez de adivinhar um dia exato, descreva o que você realmente sabe escolhendo o tipo de data com os chips acima dos campos. Uma dica abaixo dos chips explica o tipo selecionado:

| O que você sabe | Tipo | Exemplo |
|---|---|---|
| A data exata ou parte dela | Regular | 12 de março de 1850 ou apenas 1850 |
| Uma data aproximada | Aproximada | por volta de 1850 |
| Um limite | Antes, Depois | antes de 1900 |
| A data está em algum ponto dentro de um período | Intervalo | entre 1850 e 1855 (campos "Mais antiga" e "Mais recente") |
| Algo durou durante um período | Período | de 1850 a 1855 |

Para um Período, qualquer uma das duas datas ("De" e "Até") pode ser deixada vazia, portanto "de 1850" ou "até 1855" é um Período com apenas uma data.

Os campos **Qualidade** e **Calendário** ficam em **Mais opções**, que é aberto automaticamente quando uma data usa qualquer um deles. A qualidade registra como você chegou a uma data: "Estimada" para uma suposição fundamentada, "Calculada" para uma data derivada de outras informações, como um ano de nascimento calculado a partir da idade ao falecer.

:::caution[Datas aproximadas e estimadas abrangem 50 anos para cada lado]
Quando o Gramps compara datas, ele trata uma data do tipo "aproximada" – e qualquer data com a qualidade "Estimada" – como um intervalo que vai de 50 anos antes a 50 anos depois da data informada. Por exemplo, filtrar a lista Pessoas para encontrar pessoas nascidas entre 1840 e 1860 também encontra uma pessoa nascida "por volta de 1880", porque essa data é considerada como abrangendo de 1830 a 1930. Da mesma forma, considera-se que "antes" e "depois" se estendem até 50 anos antes ou depois da data.

Isso pode levar a resultados surpreendentes, portanto use "aproximada" e "Estimada" somente quando você não puder restringir a data. Se você conhece um período mais curto, um Intervalo como "entre 1878 e 1882" é mais preciso.
:::

O calendário permite que você insira uma data no calendário usado no registro original, como o calendário juliano, em vez de convertê-la por conta própria.
