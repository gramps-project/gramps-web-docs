---
title: Recursos
description: 'Visão geral dos recursos do Gramps Web: gráficos interativos de árvores genealógicas, mapas, linha do tempo, assistente de IA, ferramentas de DNA, colaboração, relatórios e exportação de dados.'
---

O Gramps Web é um aplicativo web para genealogia colaborativa. Ele é baseado no [Gramps](https://gramps-project.org/), o programa de genealogia de código aberto, e funciona com os mesmos dados. Você pode executá-lo em seu próprio servidor ou usar um provedor de hospedagem.

<a class="gw-button gw-button--primary" href="#demo">Experimente a demonstração</a> <a class="gw-button" href="../install_setup/setup/">Comece agora</a>

## Explore sua árvore genealógica
<img src="/features/screenshots/fan.png" alt="Gráfico em leque mostrando sete gerações de antepassados" width="400" class="align-right" />

### Gráficos interativos de árvores genealógicas

Navegue pela sua árvore genealógica como uma árvore de antepassados, árvore de descendentes, gráfico de ampulheta, gráfico de relacionamentos, gráfico em leque ou expectativa de vida em um eixo temporal comum, com gráficos interativos de alta qualidade e um número configurável de gerações.

Passe o cursor sobre qualquer pessoa para ver um cartão de pré-visualização com seus fatos principais e vá diretamente do gráfico para a página de detalhes completa.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Linha do tempo de eventos familiares entre as décadas de 1940 e 1970" width="400" class="align-left" />

### Linha do tempo cronológica

Veja todos os eventos da sua árvore genealógica organizados em uma linha do tempo horizontal e ampliável. Role e amplie através dos séculos, depois filtre até chegar a uma única pessoa – ou a todos os seus antepassados ou descendentes – ou a tudo o que aconteceu em um só lugar.

Veja [Linha do tempo](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Mapa de Londres com um local selecionado, mostrando sua foto e seus eventos" width="400" class="align-right" />

### Mapa interativo

Exiba todos os locais da sua árvore em um mapa interativo e pesquisável. Pesquise novos locais diretamente no OpenStreetMap ao criar um local, trace geograficamente as pessoas do seu banco de dados, acompanhe a vida de uma única pessoa conectando seus eventos com linhas no mapa ou veja onde os eventos da sua família se concentram em um mapa de calor.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="Londres na camada OpenHistoricalMap, com o controle deslizante de tempo definido para 1707" width="400" class="align-left" />

### Mapas históricos

Transforme um mapa histórico armazenado como um objeto de mídia no Gramps em uma sobreposição de mapa personalizada.

Você também pode mudar para os mapas vetoriais históricos do projeto [OpenHistoricalMap](https://www.openhistoricalmap.org/). Use o controle deslizante de tempo para percorrer a evolução dos locais da história da sua família e exibir os locais onde os antepassados viveram ou onde ocorreram eventos.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Resultados da pesquisa por "Albert" entre pessoas, eventos e mídias" width="400" class="align-right" />

### Encontre qualquer coisa

O mecanismo de pesquisa de texto completo abrange todos os tipos de objetos do Gramps, incluindo o conteúdo de notas de texto, e aceita curingas e operadores lógicos.

Para consultas precisas, as visualizações de listas de objetos oferecem um modo de filtro avançado baseado na [Linguagem de Consulta de Objetos do Gramps](../user-guide/goql/), além de filtros rápidos por texto, etiqueta e privacidade.

Em qualquer página de pessoa, a [Pesquisa externa](../user-guide/external-search/) abre uma pesquisa pré-preenchida no FamilySearch, Ancestry, CompGen e outros sites – e você pode adicionar os seus próprios.

<div style="clear:both;"></div>

## Construa e pesquise
<img src="/features/screenshots/tree-edit.png" alt="Árvore de antepassados no modo de edição com a caixa de diálogo para adicionar um membro da família" width="400" class="align-left" />

### Construa sua árvore diretamente no gráfico

Mude a visualização da árvore para o modo de edição e aumente sua árvore genealógica sem sair do gráfico. Cada cartão de pessoa recebe um botão **+** para adicionar um pai, uma mãe, um filho ou um cônjuge – vinculando alguém que já está no seu banco de dados ou criando uma pessoa totalmente nova na hora. Cada alteração é salva imediatamente.

Veja [Editando a árvore genealógica](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="O assistente de IA lendo uma certidão de nascimento e propondo novos registros" width="400" class="align-right" />

### Assistente de IA integrado

Faça perguntas sobre sua árvore genealógica no seu próprio idioma e obtenha respostas baseadas nos seus dados.

O assistente não apenas pesquisa: ele consulta diretamente seu banco de dados com um conjunto de ferramentas, filtrando pessoas, eventos, famílias e locais, e calculando relacionamentos entre indivíduos. Você pode acompanhar quais ferramentas ele está usando enquanto cria uma resposta, e perguntas mais longas são executadas como tarefas em segundo plano para que você possa sair da página e voltar depois.

O assistente é opcional e precisa ser [configurado pelo administrador do servidor](../install_setup/chat/) com um provedor de modelos de IA.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Navegador de cromossomos mostrando os segmentos de DNA compartilhados de onze correspondências" width="400" class="align-left" />

### Correspondências de DNA, navegador de cromossomos e Y-DNA

Carregue dados de correspondências de DNA do seu provedor de testes de DNA, armazene-os junto com sua árvore genealógica e visualize suas correspondências em um navegador de cromossomos interativo.

Os dados brutos de SNP do cromossomo Y podem ser usados para determinar o [haplogrupo de Y-DNA](../user-guide/y-dna/) mais provável de uma pessoa e exibir seus antepassados patrilineares na árvore do cromossomo Y humano, com estimativas de tempo. A análise é executada inteiramente no seu próprio servidor – nenhum dado é enviado a terceiros.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Pintura com duas pessoas marcadas e os outros rostos detectados contornados" width="400" class="align-right" />

### Marque pessoas em fotos com detecção automatizada de rostos

Identifique antepassados em fotos antigas da família junto com seus parentes. Os rostos são detectados automaticamente, então marcar uma pessoa requer apenas dois cliques.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Lista de tarefas de pesquisa com status, prioridade e etiquetas" width="400" class="align-left" />

### Aplicativo integrado de gerenciamento de tarefas

O Gramps Web vem com um aplicativo integrado de gerenciamento de tarefas para organizar e planejar sua pesquisa genealógica. Visualize suas tarefas como uma lista ou um quadro, atribua a cada uma um status, uma prioridade e etiquetas, documente seu progresso em uma descrição em texto formatado e anexe as mídias coletadas ao longo do caminho.

As tarefas são armazenadas como fontes no banco de dados do Gramps, portanto fazem parte dos seus dados genealógicos e também podem ser acessadas e editadas no Gramps Desktop.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Publicação de blog sobre a identificação das pessoas em uma fotografia de família" width="400" class="align-right" />

### Blog genealógico incluído

Resuma sua pesquisa na forma de histórias de blog com imagens e compartilhe-as com seus parentes. Um editor dedicado facilita a escrita de uma nova publicação. Todos os dados são armazenados no banco de dados do Gramps.

<div style="clear:both;"></div>

## Trabalhe em conjunto
<img src="/features/screenshots/list.png" alt="Lista de pessoas na árvore genealógica" width="400" class="align-left" />

### Níveis de privacidade e acesso de usuários

Você pode [marcar registros como privados](../user-guide/privacy/) – até o nível de um único nome, vínculo de evento ou correspondência de DNA – e controlar quais usuários têm permissão para visualizar registros privados. Os registros privados são filtrados na camada do banco de dados para máxima segurança. Além disso, você pode controlar o que os usuários podem adicionar e editar.

Os usuários podem entrar com uma senha ou por meio de um provedor de identidade externo usando [OpenID Connect](../install_setup/oidc/) – Google e Microsoft prontos para uso, além de provedores personalizados como Keycloak, Authentik e Authelia.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Uma revisão mostrando os campos alterados em um registro de pessoa" width="400" class="align-right" />

### Histórico completo de revisões – com desfazer

Cada edição da sua árvore genealógica é registrada. Navegue pelo histórico completo agrupado por transação, aprofunde-se em qualquer alteração individual para ver exatamente quais campos foram adicionados, removidos ou modificados e desfaça uma transação caso ela tenha sido um erro. A página de cada objeto também tem sua própria aba de revisões, mostrando quem o alterou e quando.

Veja [Histórico de revisões](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Menu Ferramentas do Gramps Desktop com a entrada Gramps Web Sync" width="300" class="align-left" />

### Integração completa com o Gramps Desktop

O Gramps Web usa o mesmo modelo de dados e banco de dados que o [Gramps Desktop](https://gramps-project.org/). Você pode consultar e editar todos os mesmos [tipos de registros](https://gramps-project.org/wiki/index.php/Gramps_Data_Model): pessoas, famílias, eventos, locais, repositórios, fontes, citações, objetos de mídia e notas.

Com o [complemento Gramps Web Sync](../administration/sync/) para o Gramps Desktop, você pode sincronizar seus dados nos dois sentidos, mantendo o trabalho no Gramps Desktop e no Gramps Web lado a lado.

<div style="clear:both;"></div>

## Relatórios e exportação de dados
<img src="/features/screenshots/report.png" alt="Relatório de antepassados gerado como PDF" width="400" class="align-right" />

### Gere relatórios imprimíveis

O Gramps Web é baseado no mesmo núcleo do Gramps Desktop, portanto você pode gerar diretamente no navegador quase todos os [relatórios](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports) compatíveis com o aplicativo para desktop, incluindo gráficos de relacionamentos ou relatórios em formato de livro como PDF.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Página de exportação com a lista de formatos de arquivo disponíveis" width="300" class="align-left" />

### Sem aprisionamento – importação e exportação de dados

Importe dados em vários formatos, incluindo Gramps XML e GEDCOM, e baixe todos os seus dados a qualquer momento – dados da árvore genealógica, arquivos de mídia e contas de usuário – para backups ou para migrar para outro servidor.

As importações podem ser visualizadas em uma simulação antes que qualquer coisa seja gravada, e um backup completo pode ser restaurado na árvore.

<div style="clear:both;"></div>

## Use em qualquer lugar
<img src="/features/screenshots/mobile.png" alt="A mesma página de pessoa em um computador e em um telefone" width="400" class="align-right" />

### Funciona em qualquer dispositivo

Use o Gramps Web em qualquer dispositivo com um navegador web: carregue fotos, crie ou edite registros ou mostre sua árvore genealógica aos parentes no próximo reencontro familiar.

O Gramps Web é um aplicativo web progressivo: instale-o na tela inicial ou no desktop e ele funcionará como um aplicativo nativo. No desktop, os [atalhos de teclado](../user-guide/shortcuts/) levam você a qualquer lugar com apenas algumas teclas – pressione `?` para ver todos.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Menu de seleção de idioma" width="300" class="align-left" />

### Totalmente internacionalizado

Use a interface em qualquer um dos mais de 50 idiomas traduzidos pela comunidade do Gramps.

<div style="clear:both;"></div>

## E muito mais

- **Notificações e tarefas em segundo plano** – importações, exportações, relatórios e reconstruções de índices são executados em segundo plano, com progresso e erros reunidos em um só lugar
- **Etiquetas, favoritos e histórico** – organize objetos com etiquetas codificadas por cores e retorne ao que você estava fazendo
- **Edição em massa** – selecione vários objetos nas visualizações de lista para excluí-los de uma vez ou mesclar objetos duplicados
- **Visualizações de lista personalizáveis** – escolha quais colunas exibir e filtre por texto, etiqueta ou privacidade
- **Reconhecimento de texto (OCR)** – extraia texto de documentos digitalizados na sua galeria de mídia
- **Verificação de dados** – verifique se há datas implausíveis e outros problemas de dados na sua árvore
- **Calendários** – insira datas nos calendários gregoriano, juliano, hebraico, republicano francês, persa, islâmico ou sueco
- **Deixe tudo com a sua cara** – dê ao seu site um nome próprio, cores de tema e texto e imagem para a página inicial

## Demonstração

Para entrar na demonstração, use uma das seguintes combinações de nome de usuário e senha. Cada uma representa uma das funções de usuário no Gramps Web.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

A demonstração é redefinida a cada duas horas, portanto quaisquer alterações que você fizer serão temporárias.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Ir para o login da demonstração</a>

### Agradecimentos

A demonstração conta gentilmente com o apoio da DigitalOcean.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="Emblema de indicação da DigitalOcean" /></a>
