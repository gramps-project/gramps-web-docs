---
title: Guia do usuário
description: 'Como usar o Gramps Web: navegar pela interface, pela página inicial e instalar o Gramps Web como um aplicativo.'
---

Esta seção documenta os recursos disponíveis para você no Gramps Web.

:::note[Não vê todos os recursos?]
O Gramps Web usa um sistema de permissões baseado em funções. Alguns recursos – como editar dados, gerenciar etiquetas ou visualizar registros privados – estão disponíveis apenas para usuários com permissões suficientes. Você pode verificar sua função atual em [Configurações do usuário](settings/). Se precisar de mais acesso, entre em contato com o proprietário da sua árvore ou com o administrador. Consulte [Sistema de usuários](../install_setup/users/) para obter uma descrição de todas as funções.
:::

## Navegar pela interface

### Navegação principal

A barra lateral (ou o menu hambúrguer em dispositivos móveis) é a principal forma de você alternar entre as seções:

- **Início** – o painel (veja abaixo)
- **Blog** – histórias de família escritas como publicações de blog
- **Árvore genealógica** – gráficos de árvore interativos
- **Linha do tempo** – visualização cronológica dos eventos da árvore (requer uma versão suficientemente recente da API do Gramps Web)
- **Mapa** – visualização geográfica dos locais da árvore
- **DNA** – ferramentas de análise de correspondências de DNA
- **Listas** – navegar por todos os objetos de cada tipo: Pessoas, Famílias, Eventos, Locais, Fontes, Citações, Repositórios, Notas
- **Mídia** – navegar por todos os arquivos de mídia (fotos, documentos etc.)
- **Assistente** – assistente de chat de IA (se ativado pelo administrador)
- **Histórico** – objetos alterados recentemente
- **Favoritos** – seus favoritos salvos
- **Tarefas** – tarefas de pesquisa
- **Relatórios** – gerar relatórios
- **Exportar** – exportar a árvore genealógica
- **Revisões** – histórico completo de transações (visível para membros e níveis superiores)

:::note
As etiquetas não são mais gerenciadas pela barra lateral – o gerenciamento de etiquetas foi transferido para [Configurações de administração](../administration/settings/#tags) (somente proprietário/administrador). Consulte [Etiquetas](tags/) para saber como elas são usadas.
:::

### Barra superior do aplicativo

A barra na parte superior de todas as páginas contém:

- **Adicionar** (ícone de adição, visível para colaboradores e níveis superiores) – abre um menu para criar um novo objeto: Pessoa, Família, Evento, Local, Fonte, Citação, Repositório, Nota, Objeto de mídia ou Tarefa
- **Pesquisar** (lupa) – abre a página de pesquisa
- **Sino** – abre as [notificações](notifications/), incluindo alterações feitas por outros usuários e tarefas em segundo plano concluídas
- **Ícone do usuário** – abre o menu de configurações: Configurações do usuário, Administração (somente proprietários), Gerenciar usuários (somente proprietários), Informações do sistema

## A página inicial (painel)

O painel é exibido quando você faz login pela primeira vez. Ele tem duas colunas:

**Coluna esquerda:**

- **Cartão da pessoa inicial** – mostra o nome, a foto (se disponível) e os principais fatos da pessoa inicial escolhida por você, com um link para o perfil completo dela e navegação rápida para a árvore genealógica. Clique no botão **Definir pessoa inicial** no cartão para pesquisar e selecionar uma pessoa diferente.
- **Aniversários** – próximos aniversários de nascimento e de casamento da árvore, com base na data de hoje.
- **Alterados recentemente** – uma lista curta dos objetos modificados mais recentemente, útil para acompanhar edições colaborativas.

**Coluna direita:**

- **Publicações recentes do blog** – as entradas mais recentes do [blog](blog/), se houver.
- **Estatísticas** – um resumo da quantidade de objetos na árvore (número de pessoas, famílias, eventos etc.).

Enquanto a árvore ainda estiver vazia, o painel ocultará os painéis que não teriam nada para mostrar e exibirá um cartão **Primeiros passos** para usuários com permissões de edição: primeiro, ele oferecerá a opção de criar uma pessoa ou importar um arquivo de árvore genealógica e, assim que houver pessoas, a opção de conectá-las criando uma família. O cartão desaparecerá assim que a árvore contiver uma família.

Se o administrador da árvore tiver configurado uma **nota da página inicial** e/ou uma **imagem da página inicial**, elas serão exibidas com destaque acima das colunas principais. A imagem aparecerá ao lado do texto da nota quando ambas estiverem definidas. Consulte [Configurações de administração](../administration/customization/) para saber como configurá-las.

:::tip
Se a árvore estiver vazia e você tiver permissões de edição, o painel exibirá uma solicitação de "Primeiros passos" com botões para adicionar sua primeira pessoa ou importar um arquivo de árvore genealógica.
:::

## Instalar o Gramps Web como um aplicativo

O Gramps Web é um aplicativo web progressivo (PWA), o que significa que seu navegador pode instalá-lo junto com os outros aplicativos, em vez de mantê-lo em uma aba do navegador. Assim, ele terá seu próprio ícone e será aberto em sua própria janela, sem a barra de endereço e as barras de ferramentas do navegador.

A forma de instalá-lo depende do seu navegador:

- **Android (Chrome)** – abra o menu e escolha "Instalar aplicativo" ou "Adicionar à tela inicial".
- **iOS/iPadOS (Safari)** – toque no botão de compartilhamento e escolha "Adicionar à Tela de Início".
- **Computador (Chrome, Edge)** – clique no ícone de instalação na extremidade direita da barra de endereço ou use a opção "Instalar" do menu do navegador.
- **Computador (Firefox, Safari)** – a instalação não é compatível; use uma aba ou janela normal do navegador.

Nada muda na forma como o Gramps Web funciona, e nenhum dado é armazenado de maneira diferente – é o mesmo aplicativo, apenas apresentado como um aplicativo independente.

:::note
O Gramps Web ainda precisa alcançar seu servidor para mostrar seus dados, portanto, um aplicativo instalado não permite que você navegue pela sua árvore genealógica off-line.
:::
