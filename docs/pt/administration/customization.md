---
title: Personalizar a árvore
description: Como os proprietários de árvores alteram o nome, as cores, o título do aplicativo e a página inicial de uma árvore do Gramps Web para todos os usuários.
---

Os proprietários e administradores de árvores podem adaptar o nome e a aparência da árvore, bem como a página inicial, para todos os usuários. Essas configurações estão nas seções **Configurações da árvore** e **Personalização** das [Configurações de administração](../settings/).

## Nome da árvore genealógica

:::note
A renomeação da árvore só funciona em uma [configuração com várias árvores](../../install_setup/multi-tree/) ou quando `TREE_ID` está explicitamente definido na [configuração do servidor](../../install_setup/configuration/). Em uma instalação padrão de uma única árvore sem `TREE_ID` definido, isso gerará um erro.
:::

Isso permite alterar o nome do banco de dados subjacente da árvore genealógica do Gramps. Insira um novo nome e clique em **Renomear** para aplicar.

:::tip
Se você quiser apenas alterar o nome exibido na barra do aplicativo sem renomear o banco de dados, use a configuração [Título do aplicativo](#app-title).
:::

## Informações do pesquisador

Defina o nome, o endereço e os dados de contato do pesquisador principal. Essas informações são incorporadas às exportações (por exemplo, arquivos GEDCOM).

## Cores do tema

Defina uma **cor primária** e uma **cor de destaque** personalizadas para a interface do Gramps Web. Essas cores são aplicadas a todos os usuários desta árvore e entram em vigor imediatamente após o salvamento.

Use os seletores de cores para escolher as cores e clique em **Salvar**. Clique em **Redefinir** para restaurar os padrões.

## Título do aplicativo

Defina um título personalizado para o aplicativo. Se definido, ele substituirá o nome da árvore genealógica na barra de título do navegador e na barra superior do aplicativo.

Insira um título e clique em **Salvar**. Deixe em branco para usar o padrão (o nome da árvore genealógica).

## Observação da página inicial

Selecione um objeto **Nota** do Gramps para exibi-lo na página inicial do painel. O conteúdo da nota é renderizado abaixo das colunas principais do painel e fica visível para todos os usuários com acesso à árvore.

Use o seletor de objetos para pesquisar e escolher uma nota e, em seguida, salve. Clique em **Remover** para limpar a observação atual da página inicial.

## Imagem da página inicial

Selecione um objeto **Mídia** do Gramps para exibi-lo como uma imagem na página inicial do painel. Quando combinado com uma observação da página inicial, a imagem aparece ao lado do texto da nota. Sem uma nota, somente a imagem é exibida.

Use o seletor de objetos para pesquisar e escolher um objeto de mídia e, em seguida, salve. Clique em **Remover** para limpar a imagem atual da página inicial.

## Configurações de exportação/importação

As configurações no nível da árvore (título do aplicativo, cores do tema, observação/imagem da página inicial etc.) podem ser exportadas como um arquivo JSON para backup ou para cópia para outra instância do Gramps Web.

- Clique em **Exportar configurações** para baixar as configurações atuais como um arquivo JSON.
- Clique em **Importar configurações da árvore** para carregar um arquivo JSON exportado anteriormente e aplicar as configurações.
