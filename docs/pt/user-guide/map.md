---
title: Mapa
description: Como explorar os locais da sua árvore genealógica no mapa do Gramps Web, com mapas históricos, sobreposições personalizadas e um controle deslizante de tempo.
---

A página Mapa exibe todos os locais da sua árvore genealógica como marcadores interativos em um mapa geográfico. Ela pode ser acessada na barra lateral.

## Marcadores de locais

Somente os locais que têm coordenadas GPS armazenadas no banco de dados do Gramps são exibidos no mapa. Locais sem coordenadas são silenciosamente omitidos. As coordenadas GPS podem ser definidas na página de detalhes do local (edite o local e preencha os campos de latitude e longitude).

:::tip
Se muitos dos seus locais estiverem ausentes do mapa, abra uma página de detalhes de um local e verifique se a latitude e a longitude estão definidas. Você pode adicionar ou corrigir as coordenadas diretamente na visualização de edição do local.
:::

Cada local com coordenadas é exibido como um marcador. Clicar em um marcador abre um cartão de resumo mostrando o nome do local e seus eventos e pessoas vinculados. Clique no nome do local no cartão para abrir a página completa de detalhes do local.

## Pesquisa

A caixa de pesquisa no canto superior esquerdo do mapa pesquisa conforme você digita e agrupa os resultados sob três títulos:

- **Locais** – locais da sua árvore genealógica. Selecionar um deles move o mapa até ele e destaca seu marcador.
- **Pessoas** – pessoas da sua árvore genealógica. Selecionar uma delas muda o mapa para a visualização da pessoa descrita [abaixo](#following-a-person-across-the-map).
- **Externo** – locais do [OpenStreetMap](https://www.openstreetmap.org/), de qualquer lugar do mundo. Selecionar um deles simplesmente move e amplia o mapa até esse local; isso não filtra nem altera os locais da sua árvore.

Os resultados externos também são úteis ao adicionar coordenadas a um local: você pode procurar o local aqui para ver onde ele fica antes de inserir sua latitude e longitude.

## Acompanhar uma pessoa pelo mapa

Selecionar uma pessoa – na caixa de pesquisa do mapa ou usando o botão **Abrir no mapa** na página de detalhes de uma pessoa – mostra os locais associados aos eventos dessa pessoa – incluindo os eventos das famílias dela, como casamentos – conectados por linhas em ordem cronológica. Pequenas setas ao longo de cada linha indicam a direção do deslocamento, para que você possa acompanhar a vida de uma pessoa, do nascimento até a morte, pelo mapa.

Os locais em uma página de detalhes de um local também têm um botão **Abrir no mapa**, que abre o mapa centralizado nesse local.

## Controle deslizante de tempo

O controle deslizante de tempo na parte inferior da página filtra os marcadores de locais exibidos com base no ano dos eventos associados a eles:

- Arraste o controle para selecionar um ano.
- Somente os locais vinculados a eventos que estejam dentro do período selecionado são exibidos.
- Use esse recurso para rastrear onde seus antepassados viveram em um determinado momento da história.

## Camadas do mapa

Um botão de seleção de camadas (ícone de camadas empilhadas, no canto inferior esquerdo) permite escolher entre dois mapas-base. Abaixo deles, ele lista suas próprias camadas de mapa em "Seus mapas" (consulte [Sobreposições personalizadas do mapa](#custom-map-overlays) e [Arquivos de mapa dos locais](#map-files-of-places)) e a camada [Edifícios do Wikidata](#wikidata-buildings) em "Externo", cada uma podendo ser ativada ou desativada.

Os rótulos dos dois mapas-base são exibidos no idioma selecionado por você no Gramps Web quando os dados do mapa têm um nome nesse idioma; caso contrário, no nome local.

### Mapa-base

A camada padrão, fornecida pelo [OpenFreeMap](https://openfreemap.org) (estilo Liberty para o modo claro e estilo escuro para o modo escuro). Este é um mapa moderno de uso geral, adequado para localizar locais.

### Mapa histórico

Muda o mapa-base para o [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM), um projeto colaborativo que mapeia o mundo como ele existia em diferentes momentos – pense nele como um equivalente histórico do OpenStreetMap.

Quando a camada Mapa histórico está ativa, o controle deslizante de tempo também filtra os próprios blocos do mapa: o OHM renderiza o mapa como ele aparecia no ano selecionado, para que fronteiras históricas, nomes de locais e características sejam exibidos em vez dos modernos. Isso possibilita ver tanto a localização do seu antepassado quanto o contexto geográfico e político contemporâneo em uma única visualização.

:::note
A cobertura do OpenHistoricalMap varia conforme a região e o período. Áreas ou épocas com poucas contribuições podem apresentar detalhes históricos limitados. Se você notar dados históricos ausentes ou imprecisos, considere [contribuir para o OpenHistoricalMap](https://www.openhistoricalmap.org) – trata-se de um projeto comunitário aberto que qualquer pessoa pode editar.
:::

## Sobreposições personalizadas do mapa

Além das camadas-base integradas, você pode transformar qualquer imagem de mapa histórico digitalizada – armazenada no Gramps como um objeto **Mídia** – em uma sobreposição personalizada posicionada no mapa atual. Isso é útil para digitalizações de plantas antigas de cidades, mapas de paróquias ou mapas de propriedades que você deseja comparar diretamente com a geografia moderna ou histórica.

### Georreferenciar uma imagem

1. Abra o objeto de mídia correspondente à imagem de mapa digitalizada e alterne para o modo de edição.
2. Abra a aba "Mapa" e clique em **Editar coordenadas**. Isso abre uma caixa de diálogo de georreferenciamento com a imagem ao lado de um mapa.
3. Clique em **Selecionar um ponto no mapa** e, em seguida, clique no local do mapa ao qual um ponto da imagem deve corresponder. A imagem é colocada no mapa pela primeira vez assim que um ponto é selecionado.
4. Use o controle deslizante **Escala** para redimensionar a imagem e o controle deslizante **Opacidade** para visualizar o mapa-base através dela durante o posicionamento.
5. Clique em **Alinhar a imagem** e clique novamente no mapa para deslocar a imagem de modo que o ponto fixado fique precisamente alinhado.
6. Repita as etapas de escala, opacidade e alinhamento até que a imagem corresponda à geografia subjacente e, em seguida, salve.

Nos bastidores, isso armazena as coordenadas dos cantos da imagem em um atributo `map:bounds` no objeto de mídia.

### Visualizar sobreposições na página Mapa

Depois que um objeto de mídia é georreferenciado dessa forma, ele se torna automaticamente disponível como uma camada ativável na página Mapa. Abra o seletor de camadas (ícone de camadas empilhadas, no canto inferior esquerdo) para mostrar ou ocultar cada sobreposição independentemente do mapa-base. As sobreposições são listadas pelo título do objeto de mídia.

Cada sobreposição tem um controle deslizante de opacidade abaixo do nome, para que você possa ver o mapa-base através dela.

## Arquivos de mapa dos locais

Os locais podem ter arquivos de mapa anexados como objetos de mídia – por exemplo, os limites de uma paróquia, de um distrito ou de uma propriedade, ou uma rota. São compatíveis arquivos KML (`.kml`), GeoJSON (`.geojson`) e GPX (`.gpx`).

Quando você seleciona um local no mapa, os arquivos de mapa dele são desenhados sobre o mapa, usando as cores armazenadas no arquivo quando disponíveis. Isso também funciona para locais sem coordenadas: nesse caso, o mapa amplia a área abrangida pelos arquivos. Enquanto o local estiver selecionado, os arquivos dele serão listados no seletor de camadas em "Seus mapas", onde você poderá desativar cada um deles.

Para adicionar um arquivo de mapa a um local, adicione-o à galeria do local como qualquer outro [arquivo de mídia](../media/).

## Edifícios do Wikidata

A camada "Edifícios do Wikidata" mostra edifícios registrados no [Wikidata](https://www.wikidata.org/), como igrejas, fazendas ou casas urbanas. Ela fica desativada por padrão e pode ser ativada no seletor de camadas em "Externo". Os edifícios só são exibidos quando o mapa está ampliado o suficiente. Quando o controle deslizante de tempo está ativo, somente os edifícios que existiam no momento selecionado são exibidos.

Clique em um edifício para ver seus detalhes no Wikidata, como quando foi construído ou demolido, seus endereços, ocupantes e proprietários.

### Salvar um edifício como local

Usuários que podem adicionar objetos veem um botão **Salvar como local** nos detalhes do edifício. Ele abre o formulário para um novo local, preenchido previamente com o nome do edifício no seu idioma, um tipo de local (`Farm` para fazendas; caso contrário, `Building`), suas coordenadas e um link para o item do Wikidata. Preencha o formulário, por exemplo selecionando o local que o contém, e salve-o.

Se houver um local na sua árvore exatamente no mesmo lugar que o edifício, o botão exibirá **Abrir local salvo** e mostrará esse local.

:::note
O administrador do servidor pode remover a camada de edifícios do Wikidata usando a opção `mapWikidata` da [configuração do frontend](../../install_setup/frontend-config/).
:::
