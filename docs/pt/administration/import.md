---
title: Importar dados
description: Como importar uma árvore genealógica para o Gramps Web a partir do GEDCOM, Gramps XML ou outros programas de genealogia, e como resolver problemas comuns de importação.
---

Você pode trazer uma árvore genealógica existente para o Gramps Web carregando um arquivo exportado de outro programa de genealogia, de um serviço online ou do Gramps Desktop.

A importação tem sua própria página, disponível para proprietários e administradores de árvores. Abra-a com **Importar árvore genealógica** na seção **Dados** das [configurações de administração](../settings/) (ícone de usuário na barra superior do aplicativo ▸ Administração). Enquanto a árvore ainda estiver vazia, o botão **Importar árvore genealógica** do cartão "Primeiros passos" na página inicial, na árvore genealógica e nas listas também leva até lá.

## Qual arquivo usar

| Origem | Exporte sua árvore como | Extensão do arquivo |
|---|---|---|
| Outro programa de genealogia ou serviço online | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| Uma planilha | Gramps CSV | `.csv` |
| Um catálogo de endereços | vCard | `.vcf` |

GEDCOM é o formato comum de intercâmbio que quase todos os programas de genealogia e serviços online podem exportar. Procure uma opção "Exportar" ou "Baixar" no seu programa ou no site e escolha GEDCOM se várias opções de formato forem oferecidas. A página do Gramps Wiki [Importar de outro programa de genealogia](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) contém observações sobre programas específicos.

Se você usa o Gramps Desktop, escolha Gramps XML (`.gramps`) em vez de GEDCOM. Ele transporta todos os dados do Gramps sem perdas, e suas árvores online e offline mantêm os mesmos identificadores, para que possam ser [sincronizadas](../sync/). Consulte [Origem: Gramps Desktop](#coming-from-gramps-desktop) abaixo.

## Importar um arquivo de árvore genealógica

1. Abra a página de importação conforme descrito acima.
2. Em "Importar árvore genealógica", escolha seu arquivo e clique em **Importar**. O progresso do carregamento é exibido.
3. O arquivo é lido primeiro, e uma caixa de diálogo "Confirmar importação" mostra quantos objetos ele contém (pessoas, famílias, eventos, locais e assim por diante), além do [relatório](#the-import-report) do importador, se houver. Nada foi adicionado à sua árvore ainda. Verifique se as quantidades parecem plausíveis e clique em **Importar** para prosseguir ou em **Cancelar** para abortar sem alterar nada. Se sua árvore já contiver pessoas, a caixa de diálogo avisará que importar os mesmos dados novamente criará duplicatas.
4. A importação é executada em segundo plano e um indicador de progresso é exibido. Depois que os dados são importados, o índice de pesquisa é atualizado, o que pode levar algum tempo em uma árvore grande. Se a importação falhar, o motivo será exibido.
5. Se a árvore ainda não tiver uma pessoa principal, você poderá escolher uma.

Quando a importação terminar, verifique o resultado: compare o número de pessoas no painel **Estatísticas** da página inicial com o número do seu programa antigo e abra uma família que você conheça bem para verificar se pais, filhos, datas e locais foram transferidos conforme esperado. Se o arquivo fizer referência a fotos ou outros arquivos de mídia, adicione-os em seguida, em [Importar arquivos de mídia](../import-media/) na mesma página.

:::caution
Uma importação comum é puramente aditiva: ela sempre cria novos objetos e nunca atualiza nem exclui objetos existentes, mesmo quando já existem na sua árvore com o mesmo ID ou identificador do Gramps. Importar o mesmo arquivo duas vezes – ou importar um arquivo que se sobreponha a dados já existentes na árvore – duplicará todos os objetos correspondentes, em vez de mesclá-los ou ignorá-los.

Se você precisar trazer alterações feitas em outro local para uma árvore que já foi importada, use [Restaurar a partir de backup](../backups/#restore-from-backup), que substitui a árvore para que corresponda ao arquivo carregado, em vez de adicionar dados a ela. Isso requer um arquivo Gramps XML ou um backup do Gramps Web.
:::

## O relatório de importação

Os importadores informam o que não conseguiram importar completamente, por exemplo, linhas GEDCOM que não entenderam, referências a registros ausentes no arquivo ou um formato de arquivo desatualizado. O relatório é exibido em **Relatório**, tanto na caixa de diálogo de confirmação quanto após a importação. Leia-o antes de confirmar: ele frequentemente explica problemas que, de outra forma, você só perceberia mais tarde na árvore.

Nem toda mensagem indica um problema – muitos arquivos GEDCOM contêm dados específicos do programa que são relatados, mas mantidos; consulte [Dados específicos do programa](#program-specific-data). Use os botões ao lado do relatório para copiá-lo ou baixá-lo como arquivo de texto, por exemplo, para pedir ajuda no [fórum](../../help/help/).

## Cotas de uso

O administrador do servidor pode definir limites para sua árvore (consulte [Configuração do servidor](../../install_setup/configuration/)). A parte superior da seção **Dados** mostra o uso atual em relação a esses limites:

- **Pessoas** – o número de objetos de pessoa na árvore em comparação com o máximo configurado (∞ se ilimitado)
- **Armazenamento de mídia** – tamanho total dos arquivos de mídia carregados em comparação com a cota de armazenamento configurada (∞ se ilimitado)

Uma importação que ultrapassaria o limite do número de pessoas é recusada integralmente.

## Arquivos GEDCOM

É possível importar arquivos GEDCOM 5.5.1 e GEDCOM 7. Há alguns aspectos importantes a considerar.

### Codificação de caracteres

Um arquivo GEDCOM 5.5.1 declara sua codificação de caracteres no cabeçalho. São compatíveis as codificações UTF-8, UTF-16, ANSEL e Windows (ANSI). Se nomes com acentos ou outros caracteres especiais aparecerem corrompidos após a importação (por exemplo, `MÃ¼ller` em vez de `Müller`), provavelmente o arquivo foi exportado com uma codificação diferente da declarada. Exporte o arquivo novamente a partir do seu programa antigo, escolhendo UTF-8 se houver essa opção, e [comece novamente](#starting-over).

Os arquivos GEDCOM 7 devem sempre ser codificados como UTF-8; outros arquivos são rejeitados com o erro "Arquivo GEDCOM inválido".

### Dados específicos do programa

Muitos programas adicionam suas próprias extensões ao GEDCOM, que outros programas não entendem. O Gramps não descarta esses dados silenciosamente: as linhas que não consegue interpretar são reunidas em uma nota do tipo "Importação GEDCOM", anexada à pessoa, família ou outro objeto ao qual pertencem. Revise essas notas para verificar se algo importante não foi transferido.

### Arquivos de mídia

Um arquivo GEDCOM contém referências a arquivos de mídia (como fotos ou documentos digitalizados), mas não os próprios arquivos. Após a importação, os objetos de mídia existem na sua árvore, mas seus arquivos estão ausentes, o que é indicado em [Status do arquivo de mídia](../import-media/#media-file-status). Para adicionar os arquivos, consulte [Importar arquivos de mídia](../import-media/).

## Origem: Gramps Desktop

Se você usa o Gramps Desktop, há duas etapas para preparar seu banco de dados e garantir que tudo funcione corretamente depois.

1. Verifique e repare o banco de dados
    - Opcional: crie um backup do banco de dados exportando-o para Gramps XML
    - Execute a [ferramenta Verificar e reparar banco de dados](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database). Ela corrige algumas inconsistências internas que poderiam causar problemas no Gramps Web.
2. Converta os caminhos de mídia para relativos
    - Use o Gerenciador de mídia do Gramps para [converter todos os caminhos de mídia de absolutos para relativos](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Observe que, mesmo com caminhos relativos, quaisquer arquivos de mídia fora do diretório de mídia do Gramps não funcionarão corretamente quando sincronizados com o Gramps Web.

Em seguida, exporte sua árvore para Gramps XML (`.gramps`), importe-a conforme descrito acima e [carregue seus arquivos de mídia](../import-media/). Para continuar trabalhando na mesma árvore no computador e na web, use o [complemento Gramps Web Sync](../sync/).

### Por que não há suporte para o pacote Gramps XML?

Embora Gramps XML (`.gramps`) seja o formato preferencial para importar dados, o *pacote* Gramps XML (`.gpkg`) não é compatível com o Gramps Web. Isso ocorre porque as rotinas de importação e exportação de arquivos de mídia não são adequadas para uso em um servidor web.

## Problemas comuns

**"Formato não compatível".** Somente as extensões de arquivo listadas [acima](#which-file-to-use) podem ser importadas. Se seu programa ou serviço online forneceu um arquivo ZIP, descompacte-o e carregue o arquivo `.ged` contido nele.

**Tudo aparece duas vezes.** O mesmo arquivo foi importado duas vezes. Como as importações nunca fazem mesclagens, [comece novamente](#starting-over).

**Caracteres especiais corrompidos.** Consulte [Codificação de caracteres](#character-encoding).

**As fotos estão ausentes.** Consulte [Importar arquivos de mídia](../import-media/).

### Começar novamente

Se uma importação deu errado ou se você quiser corrigir algo no seu programa antigo e importar novamente, primeiro esvazie a árvore usando [Excluir todos os objetos](#delete-all-objects) e, em seguida, importe o arquivo corrigido. Observe que isso também exclui todas as alterações feitas no Gramps Web desde a importação.

### Excluir todos os objetos

:::danger
A exclusão de objetos é **irreversível**. Faça um [backup](../backups/) antes de prosseguir.
:::

A opção **Excluir todos os objetos** está na seção **Zona de perigo** das [configurações de administração](../settings/). Clicar em **Excluir** abre uma caixa de diálogo na qual você pode optar por excluir:

- **Todos os objetos** – limpa completamente a árvore
- **Tipos de objetos específicos** – por exemplo, somente eventos ou somente objetos de mídia

Você precisará se autenticar novamente (fazer login outra vez) para confirmar a ação. A exclusão é executada como uma tarefa em segundo plano e um indicador de progresso é exibido.

:::caution
Excluir apenas um subconjunto de tipos de objetos (em vez de todos os objetos de uma só vez) pode levar muito tempo em árvores grandes, pois o servidor precisa verificar e atualizar todas as relações entre os objetos.
:::
