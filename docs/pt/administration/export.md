---
title: Exportar dados
description: Como exportar uma árvore genealógica do Gramps Web como Gramps XML, GEDCOM ou outros formatos e baixar todos os arquivos de mídia.
---

A página Exportar permite que você baixe os dados da árvore genealógica em vários formatos, bem como um arquivo compactado com todos os arquivos de mídia.

## Exportar a árvore genealógica como Gramps XML

Para obter uma cópia dos dados da árvore genealógica, abra a página Exportar no Gramps Web e selecione o formato Gramps XML. Clique em **Gerar** para criar o arquivo e em **Baixar** quando ele estiver pronto. Para uma árvore grande, a geração do arquivo pode demorar; você pode sair da página enquanto isso e baixar o arquivo posteriormente na entrada correspondente em [notificações](../../user-guide/notifications/).

Observe que, se o seu usuário do Gramps Web não tiver permissão para visualizar registros privados, a exportação não conterá nenhum registro privado.

## Fazer backup da árvore genealógica

Para fazer backups completos da árvore – incluindo suas configurações e usuários –, consulte [Fazer backup e restaurar](../backups/). Uma exportação Gramps XML pode servir como backup apenas dos dados da árvore genealógica e pode ser restaurada por meio de [Restaurar do backup](../backups/#restore-from-backup).

## Compartilhar sua árvore genealógica com usuários de outros programas de genealogia

Quando compartilhar dados genealógicos como Gramps XML não for uma opção, você também poderá exportar um arquivo GEDCOM. Observe que esse formato não é adequado como backup da sua árvore do Gramps Web.

Escolha **GEDCOM 7** se o outro programa puder importá-lo; caso contrário, escolha **GEDCOM** (versão 5.5.1) – quase todos os programas de genealogia são compatíveis. Após uma exportação GEDCOM 7, a página listará os dados que não puderam ser gravados no arquivo.

O arquivo GEDCOM faz referência aos seus arquivos de mídia, mas não os contém. Para transferi-los também, crie um [arquivo compactado de mídia](#back-up-your-media-files).

## Fazer backup dos arquivos de mídia

Para fazer backup dos seus arquivos de mídia, você pode criar e baixar um arquivo ZIP com todos os arquivos de mídia na página Exportar.

Observe que, especialmente para árvores grandes, essa operação pode consumir muitos recursos do servidor e só deve ser realizada se for absolutamente necessário. Por esse motivo, o número de arquivos compactados de mídia que podem ser criados é limitado (por padrão, a um por hora). Se você atingir o limite, a mensagem de erro informará isso.

Uma opção melhor para fazer backup regularmente dos seus arquivos de mídia é usar o [complemento Gramps Web Sync](../sync/) (que, por si só, não é uma solução de backup) e criar backups incrementais no seu computador local.

Em ambos os casos, se o seu usuário do Gramps Web não tiver permissão para visualizar registros privados, a exportação não conterá arquivos de objetos de mídia privados.

## Mudar para outra instância do Gramps Web

O Gramps Web não prende você a um provedor específico, e você sempre pode mudar para outra instância do Gramps Web sem perder nenhum dado e sem ter acesso direto a nenhum dos servidores.

Para realizar uma migração completa, siga estas etapas (supondo que você tenha permissões de proprietário da árvore):

1. Acesse a página Exportar e exporte sua árvore como um arquivo Gramps XML (`.gramps`). Se você usar o [complemento Sync](../sync/), também poderá gerar a exportação no Gramps para desktop.
2. Na página Exportar, gere e baixe um arquivo compactado de mídia. Se você usar o [complemento Sync](../sync/), também poderá simplesmente compactar em ZIP a pasta de mídia local do Gramps.
3. Acesse Configurações > Administração > Gerenciar usuários e clique no botão "Exportar detalhes dos usuários". Um arquivo JSON será baixado.
4. Na nova instância do Gramps Web, abra a [página Importar](../import/). Importe o arquivo `.gramps` exportado na etapa 1.
5. Na página Importar da nova instância do Gramps Web, carregue o arquivo compactado de mídia (ZIP) em [Importar arquivos de mídia](../import-media/).
6. Acesse Configurações > Administração > Gerenciar usuários da nova instância do Gramps Web. Clique no botão "Importar contas de usuário" e carregue o arquivo JSON baixado na etapa 3.

Observe que, embora suas contas de usuário sejam migradas, todos os seus usuários precisarão definir novas senhas usando o link "esqueci a senha", pois as senhas são armazenadas de forma criptografada e não podem ser exportadas.
