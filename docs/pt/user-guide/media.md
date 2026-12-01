---
title: Adicionar arquivos de mídia
---

Existem duas maneiras de adicionar um novo arquivo de mídia (uma imagem, arquivo de áudio, arquivo de vídeo ou qualquer outro arquivo), e arquivos de mídia existentes podem ser vinculados a novos objetos à medida que são criados:

## Adicionar um novo arquivo de mídia independente

Para adicionar um arquivo de mídia independente, clique no ícone + na barra de aplicativos superior e selecione "Objeto de Mídia".

Clique em "selecionar um arquivo" para escolher um arquivo do seu computador. Em um dispositivo móvel, clicar neste botão lhe dará a opção de tirar uma foto diretamente com a câmera do seu dispositivo.

Opcionalmente,

- insira uma descrição do arquivo de mídia em "título"
- insira uma data
- defina o arquivo de mídia como privado (o que o tornará visível apenas para usuários com autorização suficiente)

Clique em "adicionar" para fazer o upload do arquivo e criar o objeto de mídia.

## Adicionar um novo arquivo de mídia e vinculá-lo a outro objeto

Os seguintes tipos de objetos no Gramps podem ter objetos de mídia anexados: pessoas, famílias, eventos, lugares, fontes e citações.

Na visualização de detalhes de qualquer objeto, clique no botão azul de editar no canto inferior direito (se você não vê-lo, seu usuário não tem permissões de edição). Clique na aba "galeria" e clique no botão azul +.

Uma caixa de diálogo será aberta que oferece os mesmos campos descritos na seção anterior. Clique em "salvar" para fazer o upload do arquivo, adicionar um novo objeto de mídia e vinculá-lo ao objeto visualizado.

## Fotos de perfil

A primeira imagem na galeria de uma pessoa é usada como sua foto de perfil. No modo de edição, ela é marcada com um selo "Foto de perfil". Para usar uma imagem diferente, mova-a para a primeira posição com os botões de seta nas miniaturas da galeria, ou arraste-a para lá: com o mouse, pressione a miniatura e mova-a; em uma tela sensível ao toque, pressione e segure até que ela seja levantada.  
Se uma pessoa ainda não tiver mídia, o modo de edição mostrará um espaço reservado **Adicionar foto de perfil** em vez disso. Clique nele para fazer o upload de um novo arquivo de mídia ou selecionar um existente.

## Vincular arquivos de mídia existentes ao criar um objeto

Quando você cria uma nova pessoa, família, evento, lugar, fonte ou citação, o formulário possui uma seção "Mídia". Lá você pode selecionar um ou mais objetos de mídia existentes, que serão vinculados ao novo objeto quando você salvá-lo.

Quando você cria uma pessoa junto com seus eventos de nascimento e morte, os objetos de mídia selecionados são vinculados apenas à pessoa, não aos eventos.

## Navegando pela mídia

A visualização de mídia mostra os objetos de mídia como uma galeria de miniaturas ou como uma lista; a escolha é lembrada em seu navegador. Como as outras [visualizações de lista](../lists/), ela pode ser classificada (incluindo por data), filtrada e usada para selecionar e excluir mídias em massa.

Clicar em um tile na galeria abre a mídia na lightbox. Use as teclas de seta, deslize ou clique nos botões de seta para navegar pelos resultados filtrados e classificados, através das páginas. O botão **Detalhes** na lightbox abre a página do objeto de mídia. Clicar em uma linha no layout de lista abre a página do objeto de mídia diretamente.

Os vídeos são mostrados com uma miniatura e um botão de play. Arquivos de áudio e vídeo podem ser reproduzidos na página do objeto de mídia, na lightbox, em [postagens de blog](../blog/) e quando incorporados em notas.

## Reconhecimento de texto (OCR)

Se o administrador do servidor ativou o suporte a OCR, um botão "Reconhecimento de Texto" aparece abaixo da imagem na visualização de detalhes de um objeto de mídia.

Clique em "Reconhecimento de Texto", escolha o idioma do texto mostrado na imagem e, em seguida, clique em "Executar". A imagem é processada com [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) e o texto reconhecido é exibido abaixo.

Se seu usuário tiver permissões de edição, clique em "Salvar como Nota" para criar uma nova nota (do tipo "Transcrição") contendo o texto reconhecido e vinculá-la ao objeto de mídia.

:::note
A precisão do OCR depende fortemente da qualidade da imagem e do idioma selecionado. Se o resultado parecer errado, tente um idioma diferente – por exemplo, documentos históricos alemães muitas vezes precisam da variante Fraktur em vez do alemão simples.
:::
