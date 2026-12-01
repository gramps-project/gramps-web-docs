---
title: 'Novembro de 2026: um visual renovado, um assistente de IA que edita sua árvore e muito mais'
date: 2026-11-18
author: David Straub
description: Um visual renovado, um assistente de IA que pode editar sua árvore, edição mais fácil e um servidor que precisa de um terço da memória.
---

Novembro trouxe uma das maiores atualizações da história do Gramps Web.
O aplicativo tem um **visual renovado**, com um novo menu e campo de pesquisa; o **assistente de IA pode propor alterações** na sua árvore; e muitas tarefas do dia a dia — editar eventos, marcar, filtrar, reordenar — ficaram mais fáceis.
Nos bastidores, a imagem Docker do servidor tem **menos da metade do tamanho anterior** e um servidor ocioso precisa de cerca de um terço da memória.

Esta publicação aborda quatro lançamentos de recursos do Gramps Web, da versão 26.11.0 à 26.11.3, e as versões 3.25 e 3.26 da API do Gramps Web.

## Um visual renovado

![Página de pessoa com o menu principal expandido mostrando o nome da árvore e a pesquisa da barra do aplicativo listando resultados para "Windsor" enquanto você digita](/blog/gramps-web-november-2026/app-bar.png)

O menu principal e a barra superior do aplicativo foram reconstruídos, e o estilo de todo o aplicativo foi renovado nesse processo.

- O **menu** pode ser recolhido para uma barra de ícones e mostra o nome da árvore na parte superior.
- A **barra do aplicativo** mostra o título da página atual.
- O **campo de pesquisa** na barra do aplicativo mostra resultados enquanto você digita e pode ser limitado a determinados tipos de objeto. Pressione `s` para acessá-lo.
- O **sino** abre um menu com tarefas em execução e as notificações mais recentes — incluindo uma notificação quando **outros usuários alteram a árvore**.
- O painel tem um cabeçalho com o nome da árvore e uma imagem de boas-vindas.

Se você tiver comentários sobre o novo visual, compartilhe-os [neste tópico do fórum](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177).

## O assistente de IA pode editar sua árvore

![Cartão de alterações propostas pelo assistente listando novos registros com campos destacados e um botão Aplicar](/blog/gramps-web-november-2026/ai-proposal.png)

Até agora, o [assistente de IA](../../../../../user-guide/chat/) só podia responder a perguntas.
Agora ele também pode propor alterações.
Digamos que você encontre uma pessoa em uma fonte: cole uma **captura de tela** dela no chat e peça ao assistente para adicionar a pessoa e uma citação.
O assistente lê a imagem, verifica o que já existe na sua árvore e mostra as alterações que propõe em um cartão abaixo da resposta, listando cada registro que adicionaria, editaria ou excluiria.
Nada é salvo até que você clique em **Aplicar**, e as alterações podem ser desfeitas como qualquer outra edição.

O assistente também ficou melhor em perguntas que exigem filtragem, como “quais casais tiveram cinco filhos ou mais?”.

Tanto as propostas quanto as imagens precisam ser ativadas pelo administrador do servidor; consulte [Notas para administradores](#notes-for-administrators) abaixo.

## Pesquisa mais rápida, menor e melhor

A parte do servidor do Gramps Web foi consideravelmente enxugada:

- A imagem Docker tem cerca de **750 MB** para baixar, em vez de 1,95 GB.
- Um servidor ocioso com as configurações padrão usa cerca de **0,6 GB de memória**, em vez de 1,8 GB.
- As **listas** de pessoas e eventos estão cerca de 4 a 7 vezes mais rápidas em árvores grandes, e a filtragem leva segundos em vez de minutos.
- A **pesquisa** foi reconstruída do zero. Ela está mais rápida e precisa — “birth” não corresponde mais a todas as pessoas — e encontra tipos padrão pelo nome no seu idioma; assim, “Taufe” encontra batismos em alemão.

Isso foi possível graças à remoção da pesquisa semântica, um recurso que alimentava a primeira versão do assistente de IA, mas exigia muitos recursos do servidor.
O assistente não precisa mais dela.

## Edição mais fácil

- **Arraste e solte** para reordenar linhas e mídias da galeria no modo de edição, com um toque prolongado em telas sensíveis ao toque.
- Um **editor de datas** reformulado explica cada tipo de data e detecta dias e meses inválidos.
- Clique no **título** de uma tarefa, fonte, repositório ou objeto de mídia para editá-lo diretamente no cabeçalho.
- Editar um **evento** a partir da página de uma pessoa ou família agora edita o próprio evento, com seu tipo, data, descrição e local. Você deverá confirmar se outras pessoas compartilham o evento.
- Na página de um evento, **participantes** podem ser adicionados, removidos e receber uma função diferente, e o vínculo deles com o evento pode ter suas próprias citações, notas e atributos.

## Trabalhando com muitos objetos

- Os objetos selecionados nas visualizações de lista podem ser **marcados** e **tornados privados ou públicos** de uma só vez, e **selecionar tudo** seleciona tudo o que corresponde aos filtros atuais.
- As [marcações](../../../../../user-guide/tags/) são mostradas em todas as tabelas e nos resultados da pesquisa.
- As listas têm **mais filtros**, por exemplo, pessoas por nome ou fontes por autor, e os filtros avançados podem ser salvos no seu dispositivo.
- A [lista de tarefas](../../../../../user-guide/tasks/) pode ser filtrada e ordenada, e cada linha tem um menu de status.
- Os links podem ser abertos em uma nova aba.

## Privacidade

Eventos, nomes, atributos, endereços e outras partes de um registro agora mostram um **cadeado** quando são [privados](../../../../../user-guide/privacy/), e suas caixas de diálogo de edição têm um controle de privacidade.
Um cadeado preenchido significa que o próprio objeto é privado; um cadeado contornado significa que apenas o vínculo com ele é privado.
As correspondências de DNA e os dados de Y-DNA também podem ser tornados privados.

## DNA

- As [correspondências de DNA](../../../../../user-guide/dna-matches/) mostram um **parentesco estimado** com base nos segmentos compartilhados, com um aviso quando ele não corresponde ao parentesco registrado na árvore.
- O [navegador de cromossomos](../../../../../user-guide/chromosome-browser/) pode colorir as correspondências pelos ancestrais comuns, não oculta mais segmentos sobrepostos e pode ser baixado como SVG.
- A linhagem de [Y-DNA](../../../../../user-guide/y-dna/) inclui a linha paterna documentada da sua árvore, e cada clado tem um link para a árvore YFull.

## Importação e exportação

A [importação](../../../../../administration/import/) tem sua própria página, e uma árvore vazia mostra um bloco **Começar** que leva até ela.
As importações mostram seu progresso, avisam quando a árvore já contém pessoas e informam o que não pôde ser importado — o relatório pode ser copiado ou baixado para compartilhá-lo no fórum.
As importações do GEDCOM 7 estão mais completas e agora incluem testemunhas, relações adotivas e de acolhimento, residências e ocupações.
Os arquivos de mídia de outros programas são identificados pelo nome do arquivo; assim, um caminho como `C:\Users\…\grandpa.jpg` encontra `grandpa.jpg` no arquivo ZIP.

As [exportações](../../../../../administration/export/) oferecem um botão **Baixar** assim que o arquivo estiver pronto.

## Ajuda no aplicativo

As telas que exigem conhecimentos que a interface não pode fornecer agora têm um **botão de ajuda** ao lado do cabeçalho, que abre a página correspondente desta documentação no seu idioma.
A documentação tem novas páginas para o [índice de pesquisa](../../../../../administration/search-index/), [Verificar e reparar](../../../../../administration/check-repair/) e [backups](../../../../../administration/backups/).

## Outras melhorias

- A visualização de mídia abre as mídias na **caixa de luz**; os vídeos recebem miniaturas, e o áudio e o vídeo são reproduzidos na caixa de luz, em publicações do blog e nas notas.
- O **mapa histórico** acompanha o controle deslizante de ano em tempo real, sua opacidade pode ser alterada e ele pode ser alinhado com mais precisão.
- A **linha do tempo** e o **mapa** incluem eventos familiares, como casamentos.
- O **gráfico de parentesco** abre uma prévia da família, e seu grau de separação não está mais limitado a 6.
- Os eventos mostram o **nome histórico** do local na data do evento.
- O **gráfico de leque** usa cores com base no sobrenome do nome de nascimento e não fica mais sem memória com muitas gerações.
- Alterar sua senha **mantém você conectado** e desconecta você de todos os outros lugares.
- Ao entrar novamente, são oferecidos os métodos de login vinculados à sua conta.

## Notas para administradores

**Com a configuração padrão do Docker, nenhuma ação é necessária.**
O índice de pesquisa de cada árvore é reconstruído em segundo plano na primeira vez que ela é aberta; portanto, os resultados da pesquisa podem ficar incompletos por um curto período após a atualização.

Você só precisa agir nestes casos:

- **PostgreSQL anterior à versão 12:** atualize-o, pois o novo índice de pesquisa precisa do PostgreSQL 12 ou posterior.
- **Modelos Cohere, Hugging Face ou xAI para o assistente de IA:** mude para outro provedor. Os modelos Hugging Face continuam utilizáveis por meio do endpoint compatível com OpenAI.
- **Ponto de entrada personalizado:** execute `python3 -m gramps_webapi --config <config> user migrate`.
- **Instalação com pip:** é necessária a versão 0.6.0 ou posterior do `gramps-gedcom7`.

Novas opções para o [assistente de IA](../../../../../install_setup/chat/):

- `LLM_ALLOW_WRITE_PROPOSALS` permite que o assistente proponha alterações para usuários com direitos de edição. Isso adiciona cerca de 3.300 tokens por solicitação para esses usuários.
- `LLM_VISION` deve ser definida se o seu modelo aceitar imagens. Cada imagem conta como uma unidade de uso de IA.

As opções `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` e `VECTOR_EMBEDDING_API_KEY` são ignoradas e podem ser removidas.
No SQLite, você pode excluir `search_index.db` antes de atualizar para liberar espaço em disco, pois ele será reconstruído de qualquer forma.

O mapa agora requer um navegador com suporte a WebGL2.

As imagens de lançamento do Gramps Web 26.11.3 contêm a API do Gramps Web 3.26, exigida por vários dos novos recursos. Se você executar o aplicativo e a API separadamente, atualize ambos.

## Agradecimentos

Essas versões contêm bem mais de 100 pull requests.
Muito obrigado a todos que contribuíram com código, especialmente àqueles que fizeram isso pela primeira vez:
[@dsblank](https://github.com/dsblank),
[@elig-45](https://github.com/elig-45),
[@giang17](https://github.com/giang17),
[@GrameJunior](https://github.com/GrameJunior) (primeira contribuição),
[@igordutra](https://github.com/igordutra) (primeira contribuição),
[@jayhemnani9910](https://github.com/jayhemnani9910) (primeira contribuição),
[@jerive](https://github.com/jerive),
[@jon99nelson-svg](https://github.com/jon99nelson-svg) (primeira contribuição),
[@lukasganster](https://github.com/lukasganster),
[@Nazivon](https://github.com/Nazivon) (primeira contribuição),
[@pcc0x](https://github.com/pcc0x) (primeira contribuição),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) e
[@thobgg](https://github.com/thobgg) (primeira contribuição),
e a todos os tradutores no [Weblate](https://hosted.weblate.org/projects/gramps-project/) que mantêm o Gramps Web disponível em tantos idiomas.

## Todas as alterações

A lista completa de alterações, com links para cada pull request, está nas notas de lançamento no GitHub:

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0), [26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1), [26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2), [26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- API do Gramps Web [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0), [3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)
