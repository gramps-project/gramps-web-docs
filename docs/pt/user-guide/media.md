---
title: Adicionar arquivos de mídia
description: Como adicionar fotos, documentos e outros arquivos de mídia ao Gramps Web e vinculá-los a pessoas e outros objetos, incluindo reconhecimento de texto (OCR).
---

Há duas maneiras de adicionar um novo arquivo de mídia (uma imagem, um arquivo de áudio, um vídeo ou qualquer outro arquivo), e os arquivos de mídia existentes podem ser vinculados a novos objetos à medida que são criados:

## Adicionar um novo arquivo de mídia independente

Para adicionar um arquivo de mídia independente, clique no ícone + na barra superior do aplicativo e selecione "Objeto de mídia".

Clique em "selecionar um arquivo" para selecionar um arquivo do seu computador. Em um dispositivo móvel, clicar neste botão dará a você a opção de tirar uma foto diretamente com a câmera do dispositivo.

Opcionalmente,

- insira uma descrição do arquivo de mídia em "título"
- insira uma data
- defina o arquivo de mídia como privado (o que fará com que ele fique visível apenas para usuários com autorização suficiente)

Clique em "adicionar" para carregar o arquivo e criar o objeto de mídia.

## Adicionar um novo arquivo de mídia e vinculá-lo a outro objeto

Os seguintes tipos de objeto no Gramps podem ter objetos de mídia anexados: pessoas, famílias, eventos, locais, fontes e citações.

Na visualização detalhada de qualquer objeto, clique no botão azul de edição no canto inferior direito (se você não o vir, seu usuário não tem permissões de edição). Clique na aba "galeria" e clique no botão azul +.

Uma caixa de diálogo será aberta, oferecendo os mesmos campos descritos na seção anterior. Clique em "salvar" para carregar o arquivo, adicionar um novo objeto de mídia e vinculá-lo ao objeto visualizado.

Os formulários para novos objetos no menu + da barra superior do aplicativo também podem carregar um novo arquivo de mídia. Colaboradores, que podem adicionar, mas não editar objetos, só podem selecionar mídias existentes nesse local.

## Fotos de perfil

A primeira imagem na galeria de uma pessoa é usada como foto de perfil. No modo de edição, ela é marcada com um selo "Foto de perfil". Para usar uma imagem diferente, mova-a para a primeira posição com os botões de seta nas miniaturas da galeria ou arraste-a para lá: com o mouse, pressione a miniatura e mova-a; em uma tela sensível ao toque, pressione e segure-a até que ela seja selecionada.
Se uma pessoa ainda não tiver nenhuma mídia, o modo de edição mostrará, em vez disso, um espaço reservado **Adicionar foto de perfil**. Clique nele para carregar um novo arquivo de mídia ou selecionar um existente.

## Vincular arquivos de mídia existentes ao criar um objeto

Quando você cria uma nova pessoa, família, evento, local, fonte ou citação, o formulário tem uma seção "Mídia". Nela, você pode selecionar um ou mais objetos de mídia existentes, que serão vinculados ao novo objeto quando você o salvar.

Quando você cria uma pessoa juntamente com seus eventos de nascimento e falecimento, os objetos de mídia selecionados são vinculados apenas à pessoa, não aos eventos.

## Navegar pelas mídias

A visualização de mídia mostra os objetos de mídia como uma galeria de miniaturas ou como uma lista; essa escolha é memorizada no seu navegador. Assim como as outras [visualizações de lista](../lists/), ela pode ser classificada (inclusive por data), filtrada e usada para selecionar e excluir mídias em massa.

Clicar em um bloco na galeria abre a mídia no visualizador ampliado. Use as teclas de seta, deslize ou clique nos botões de seta para percorrer os resultados filtrados e classificados, entre as páginas. O botão **Detalhes** no visualizador ampliado abre a página do objeto de mídia. Clicar em uma linha no layout de lista abre diretamente a página do objeto de mídia.

Os vídeos são exibidos com uma miniatura e um botão de reprodução. Arquivos de áudio e vídeo podem ser reproduzidos na página do objeto de mídia, no visualizador ampliado, em [publicações do blog](../blog/) e quando incorporados às notas.

## Reconhecimento de texto (OCR)

Se o administrador do servidor tiver ativado o suporte a OCR, um botão "Reconhecimento de texto" aparecerá abaixo da imagem na visualização detalhada de um objeto de mídia.

Clique em "Reconhecimento de texto", escolha o idioma do texto mostrado na imagem e clique em "Executar". A imagem será processada com o [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) e o texto reconhecido será exibido abaixo.

Se seu usuário tiver permissões de edição, clique em "Salvar como nota" para criar uma nova nota (do tipo "Transcrição") contendo o texto reconhecido e vinculá-la ao objeto de mídia.

:::tip
A precisão do OCR depende muito da qualidade da imagem e do idioma selecionado. Se o resultado parecer incorreto, tente um idioma diferente — por exemplo, documentos históricos alemães geralmente precisam da variante Fraktur, em vez do alemão comum.
:::
