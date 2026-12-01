---
title: Importar arquivos de mídia
description: Como carregar os arquivos de mídia de uma árvore genealógica importada para o Gramps Web como um arquivo ZIP e como os arquivos são associados aos objetos de mídia.
---

Se você [importou uma árvore genealógica](../import/) e precisa carregar os arquivos de mídia correspondentes, use **Importar arquivos de mídia** na [página de importação](../import/), abaixo da importação da árvore genealógica. É necessário um arquivo ZIP contendo os arquivos de mídia ausentes. O carregamento só é possível quando a árvore contém objetos de mídia, pois os arquivos são associados aos objetos de mídia existentes — um arquivo de árvore genealógica apenas faz referência aos arquivos de mídia; portanto, importe-o primeiro.

Os arquivos são associados aos objetos de mídia da sua árvore de uma destas duas formas:

- **Por soma de verificação.** Para objetos de mídia que têm uma soma de verificação — como é o caso de árvores importadas do Gramps Desktop — é usado o arquivo com a soma de verificação correspondente, independentemente do nome ou da estrutura de pastas no arquivo ZIP. Isso só funciona se as somas de verificação no banco de dados do Gramps estiverem corretas, o que é garantido pela execução da ferramenta de verificação e reparo.
- **Por caminho ou nome de arquivo.** Objetos de mídia sem uma soma de verificação — como é comum após uma importação GEDCOM — são associados pelo caminho relativo armazenado no objeto de mídia. Se nenhum arquivo no ZIP tiver esse caminho, eles serão associados apenas pelo nome do arquivo, ignorando maiúsculas e minúsculas (desde a versão 3.26 da API do Gramps Web). Isso também funciona para caminhos absolutos de outros programas, como `C:\Users\...\Family\grandpa.jpg`, portanto, você pode simplesmente colocar todos os arquivos no arquivo ZIP. Um nome de arquivo só é usado se for exclusivo, tanto no arquivo ZIP quanto entre os objetos de mídia que ainda não têm um arquivo.

Após o carregamento, o resultado informa para quantos objetos de mídia um arquivo foi encontrado e lista aqueles para os quais o arquivo ZIP não continha nenhum arquivo, com o ID do Gramps e o caminho armazenado. Use essa lista para encontrar os arquivos ausentes e, em seguida, carregue outro arquivo ZIP contendo apenas esses arquivos — os arquivos que já estão no servidor não serão afetados.

Se vários objetos de mídia tiverem o mesmo nome de arquivo em pastas diferentes, a associação pelo nome do arquivo não funcionará para eles. Recrie a estrutura de pastas dos caminhos armazenados no arquivo ZIP ou importe tudo primeiro para o Gramps Desktop, que oferece mais opções para associar arquivos de mídia existentes a uma árvore importada, e depois migre para o Gramps Web conforme descrito em [Vindo do Gramps Desktop](../import/#coming-from-gramps-desktop).

## Status dos arquivos de mídia

A seção **Dados** das [configurações de administração](../settings/) mostra:

- O número total de objetos de mídia na árvore e se algum deles não tem uma soma de verificação
- O número de objetos de mídia cujo arquivo associado está ausente do servidor

Uma marca de seleção verde indica que tudo está em ordem. Se forem detectados problemas, serão exibidos links para os objetos afetados. As somas de verificação ausentes geralmente ocorrem quando os dados são importados de um formato como GEDCOM, que inclui referências de mídia, mas não os arquivos propriamente ditos. Os arquivos ausentes podem ser carregados conforme descrito acima.
