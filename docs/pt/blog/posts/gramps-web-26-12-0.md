---
title: 'Gramps Web 26.12.0: convites mais fáceis, histórico de edições mais claro'
date: 2026-12-12
author: David Straub
description: O Gramps Web 26.12.0 simplifica o convite de parentes, facilita a revisão das edições de outros colaboradores e mostra mais citações e notas na sua árvore.
---

O Gramps Web 26.12.0 facilita o convite de parentes e o trabalho conjunto em uma árvore.
Você pode enviar aos novos usuários um link para definirem a senha, revisar as edições de um colaborador sem pesquisar entre as edições de todos os outros e ler citações e notas que antes ficavam ocultas no Gramps Web.
Esta publicação apresenta as mudanças do Gramps Web 26.12.0 e da API do Gramps Web 3.27.

## Convidando parentes

Quando um parente está pronto para ver sua árvore, ter que se registrar e depois aguardar aprovação pode ser suficiente para fazê-lo desistir.
A [solicitação de convites por e-mail](https://github.com/gramps-project/gramps-web/issues/842) descreveu as repetidas trocas de mensagens necessárias apenas para conseguir que alguém entrasse.

Agora você pode criar a conta dessa pessoa, escolher a função dela e enviar um [e-mail de boas-vindas](../../../../../administration/users/#add-a-user-manually) na mesma caixa de diálogo.
Ela segue o link, escolhe uma senha e pode entrar quando for conveniente, com o acesso já aprovado.
Você não precisa enviar uma senha temporária nem explicar como usar “Esqueci a senha”.

Os proprietários da árvore também podem [vincular a conta ao registro da pessoa correspondente](../../../../../administration/users/#edit-a-user).
Se a pessoa ainda não tiver escolhido uma pessoa principal no dispositivo, o Gramps Web usará essa pessoa, de modo que os rótulos de parentesco e os gráficos sejam relativos a ela desde o início.
O assistente de IA também pode usar o vínculo: ela poderá perguntar “Quem eram meus bisavós?” sem precisar explicar primeiro quem é.
Se a pessoa vinculada tiver uma foto, ela também aparecerá no botão da conta na barra superior.

Para parentes que acabaram com contas separadas para acesso por senha e por login único, um administrador do site agora pode [mesclar as contas](../../../../../administration/users/#merge-two-users), mantendo as duas formas de entrar e o histórico de edições.

## Revisando as edições de outro colaborador

![Página de revisão de uma edição de Anna Miller em um evento de nascimento: uma citação foi adicionada, a data mudou de 1852-01-23 para 1853-01-23, a descrição foi reescrita e o local mudou de Eureka para Great Falls](/blog/gramps-web-26-12-0/revision.png)

Uma [solicitação de recurso](https://github.com/gramps-project/gramps-web/issues/1717) veio de alguém que ajudava um familiar menos experiente a editar a árvore.
Quando ocorria um erro, descobrir o que havia mudado significava abrir as revisões uma por uma, voltar à lista depois de cada uma e decifrar JSON bruto.

O [histórico de revisões](../../../../../user-guide/revisions/) existente recebeu várias melhorias para isso:

- **Filtre por usuário** para ver apenas as edições dessa pessoa.
- **Comece em uma data** para chegar a alterações mais antigas sem percorrer todas as recentes.
- **Os botões Anterior e Próximo** permitem percorrer as revisões sem voltar à lista.
- **Uma exibição legível dos campos** mostra as alterações com rótulos, datas formatadas e links para os registros referenciados. O JSON bruto continua disponível.

Isso facilita refazer o caminho de uma sessão de edição e decidir quais alterações precisam ser corrigidas ou desfeitas.

## Citações e notas em nomes, endereços e outros detalhes

O Gramps permite anexar uma citação ou nota a um nome, endereço ou atributo individual, bem como a uma pessoa como um todo.
Grande parte dessas informações ficava anteriormente invisível no Gramps Web, mesmo quando já estava presente na sua árvore.

Agora você pode [visualizá-las e editá-las](../../../../../user-guide/data-model/#events) em nomes, atributos, endereços, vínculos de filhos e vínculos de mídia.
Por exemplo, você pode ler a citação por trás de uma grafia alternativa de um nome ou a nota anexada ao vínculo de uma fotografia com uma determinada pessoa.
Uma contagem na linha ou no bloco da galeria abre os detalhes; no modo de edição, você pode adicioná-los ou alterá-los.

## Relacionamentos

As páginas de pessoas agora mostram relacionamentos por casamento, como **cunhada** ou **sogro**, além dos relacionamentos consanguíneos.
Se alguém for ao mesmo tempo parente por casamento e parente consanguíneo distante, os dois relacionamentos serão mostrados, com o mais próximo primeiro.

Os cálculos de parentesco consanguíneo também estão muito mais rápidos e pesquisam mais para trás, podendo encontrar relacionamentos distantes que antes não eram identificados.
Isso ajuda especialmente árvores em que os antepassados aparecem em muitas linhas de descendência: nessas árvores, os cálculos podiam ficar muito lentos, mesmo para parentes próximos.
O gráfico de conexão de uma [correspondência de DNA](../../../../../user-guide/dna-matches/) recebeu uma melhoria semelhante, corrigindo casos em que o gráfico podia exceder o tempo limite até mesmo para irmãos ou primos de primeiro grau.

## Ajuda do assistente de IA

Se você não souber como fazer algo no Gramps Web, agora poderá perguntar diretamente ao [assistente de IA](../../../../../user-guide/chat/#questions-about-gramps-web).
Para perguntas como “Como mesclo duas pessoas?” ou “Como posso tornar uma pessoa privada?”, ele consulta a documentação e fornece links para as instruções utilizadas.
Ele também leva em conta a versão instalada e a função do usuário, inclusive se um recurso precisa ser habilitado pelo administrador do servidor.

## Edição e exploração

- **Envie mídia ao criar um registro.** Se o documento ou a foto de que você precisa ainda não estiver na árvore, você poderá [enviá-lo diretamente](../../../../../user-guide/media/) da nova página de pessoa, família, evento, local, fonte, citação ou tarefa. Você não precisa mais sair da página para fazer o envio primeiro.
- **Edite uma nota sem sair do registro.** No modo de edição, um lápis em cada nota na aba Notas abre o texto para edição. Se a nota também estiver anexada a outros registros, a caixa de diálogo informará que as alterações aparecerão neles também.
- **Edite publicações do blog com o mesmo formulário usado para escrevê-las.** Antes, editar uma publicação significava trabalhar com o código-fonte e a nota subjacentes. Agora você pode editar o texto, as imagens e os detalhes [na própria publicação](../../../../../user-guide/blog/). As publicações também têm sua própria data, portanto corrigir uma história antiga não a move para o topo do blog.
- **Filtre o mapa para os antepassados de uma pessoa.** Em vez de mostrar eventos de toda a árvore, o [mapa](../../../../../user-guide/map/#following-a-person-across-the-map) pode mostrar uma pessoa e seus antepassados. Combine isso com os filtros de data e tipo de evento para se concentrar nos lugares e no período que você está pesquisando.
- **Use listas aninhadas nas notas.** Enter continua uma lista; Tab e Shift+Tab recuam e removem o recuo dos itens.
- **Mais conteúdo do painel cabe em telas largas**, com até três colunas e uma disposição mais equilibrada dos cartões.
- **O suporte inicial a layouts da direita para a esquerda** melhora a interface para hebraico e árabe, incluindo o posicionamento da pontuação.
- A [pesquisa externa](../../../../../user-guide/external-search/) agora inclui Human Lineage e Genealogie Online, os tipos de local são traduzidos na lista de locais e textos longos não deixam mais as linhas das listas desnecessariamente altas.

## Prévia do sistema de plugins para desenvolvedores

Esta versão inclui uma prévia experimental de um sistema de plugins para o Gramps Web.
Os plugins podem adicionar páginas e cartões ao painel sem modificar o próprio Gramps Web.
O suporte a plugins está desativado por padrão, e a API de plugins ainda está sendo definida.

Se você quiser criar um plugin, comece pela [documentação do SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) e pelo [modelo inicial](https://github.com/DavidMStraub/gramps-web-plugin-template).
O [plugin de entrada de dados](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), que insere uma família inteira em um único formulário, fornece um exemplo completo.
Convidamos os desenvolvedores a experimentar criar seus próprios plugins e compartilhar comentários sobre a API enquanto ela ainda está evoluindo.

## Notas para administradores

**Com a configuração padrão do Docker, não são necessárias etapas extras de atualização.**

As imagens de lançamento do Gramps Web 26.12.0 incluem a API do Gramps Web 3.27, exigida pelo cálculo mais rápido de relacionamentos, pelos e-mails de boas-vindas e pelos vínculos entre contas e pessoas.
Se você executar o aplicativo e a API separadamente, atualize ambos.
O frontend agora exige pelo menos a API do Gramps Web 3.24.
As instalações que não usam a migração automática do Docker também precisam executar `python3 -m gramps_webapi --config <config> user migrate`.

Os e-mails de boas-vindas exigem que o [e-mail de saída esteja configurado](../../../../../install_setup/configuration/).
O link da senha é válido por sete dias por padrão; `WELCOME_LINK_EXPIRY_DAYS` altera esse período.

Para responder a perguntas sobre o Gramps Web, o assistente de IA lê a documentação de www.grampsweb.org.
Defina `LLM_DOCS_URL` como uma string vazia se o seu servidor não puder ou não dever acessá-la.
Se uma pergunta atingir o [limite configurado de solicitações ou tokens](../../../../../install_setup/chat/#limits-per-question), o assistente agora fará uma última tentativa de responder com base nas informações que já encontrou, em vez de simplesmente parar.

## Agradecimentos

Muito obrigado a todos que contribuíram com código para esta versão, incluindo **cinco colaboradores de primeira viagem**:
[@arjanz](https://github.com/arjanz) (primeira contribuição),
[@Dheirav](https://github.com/Dheirav) (primeira contribuição),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (primeira contribuição),
[@nataliapc](https://github.com/nataliapc) (primeira contribuição),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) e
[@x4sq](https://github.com/x4sq) (primeira contribuição),
e a todos os tradutores no [Weblate](https://hosted.weblate.org/projects/gramps-project/) que mantêm o Gramps Web disponível em tantos idiomas.

## Todas as alterações

A lista completa de alterações, com links para cada pull request, está nas notas de lançamento no GitHub:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- API do Gramps Web [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)


Translated document in Portuguese:
