---
title: Importar dados
---

Você pode trazer uma árvore genealógica existente para o Gramps Web fazendo o upload de um arquivo exportado de outro programa de genealogia, de um serviço online ou do Gramps Desktop.

A importação possui sua própria página, disponível para proprietários de árvores e administradores. Abra-a com **Importar Árvore Genealógica** na seção **Dados** das [configurações de administração](../settings/) (ícone do usuário na barra superior do aplicativo ▸ Administração). Enquanto a árvore ainda estiver vazia, o botão **Importar Árvore Genealógica** do cartão "Começar" na página inicial, na árvore genealógica e nas listas também leva a essa página.

## Qual arquivo usar

| Vindo de | Exporte sua árvore como | Extensão do arquivo |
|---|---|---|
| Outro programa de genealogia ou serviço online | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| Uma planilha | Gramps CSV | `.csv` |
| Um catálogo de endereços | vCard | `.vcf` |

GEDCOM é o formato de troca comum que quase todos os programas de genealogia e serviços online podem exportar. Procure uma opção "Exportar" ou "Baixar" em seu programa ou no site e escolha GEDCOM se você tiver várias opções de formato. A página da Wiki do Gramps [Importar de outro programa de genealogia](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) tem notas sobre programas específicos.

Se você usar o Gramps Desktop, escolha Gramps XML (`.gramps`) em vez de GEDCOM. Ele carrega todos os dados do Gramps sem perda, e suas árvores online e offline mantêm os mesmos identificadores, para que possam ser [sincronizadas](../sync/). Veja [Vindo do Gramps Desktop](#coming-from-gramps-desktop) abaixo.

## Importar um arquivo de árvore genealógica

1. Abra a página de Importação conforme descrito acima.
2. Em "Importar Árvore Genealógica", escolha seu arquivo e clique em **Importar**. O progresso do upload é exibido.
3. O arquivo é lido primeiro, e um diálogo "Confirmar Importação" mostra quantos objetos ele contém (pessoas, famílias, eventos, lugares, e assim por diante), e o [relatório](#the-import-report) do importador, se houver um. Nada foi adicionado à sua árvore ainda. Verifique se as contagens parecem plausíveis, então clique em **Importar** para prosseguir ou **Cancelar** para abortar sem alterar nada. Se sua árvore já contém pessoas, o diálogo avisa que importar os mesmos dados novamente criará duplicatas.
4. A importação é executada em segundo plano e um indicador de progresso é exibido. Assim que os dados forem importados, o índice de busca é atualizado, o que pode levar algum tempo para uma árvore grande. Se a importação falhar, o motivo é exibido.
5. Se a árvore ainda não tiver uma pessoa principal, você será convidado a escolher uma.

Quando a importação terminar, verifique o resultado: compare o número de pessoas no painel **Estatísticas** na página inicial com o número em seu programa antigo e abra uma família que você conhece bem para ver se pais, filhos, datas e lugares foram transferidos conforme esperado. Se o arquivo se referir a fotos ou outros arquivos de mídia, adicione-os em seguida, na seção [Importar Arquivos de Mídia](../import-media/) na mesma página.

:::caution
Uma importação regular é puramente aditiva: ela sempre cria novos objetos e nunca atualiza ou exclui os existentes, mesmo para objetos que já existem em sua árvore sob o mesmo ID ou identificador do Gramps. Importar o mesmo arquivo duas vezes – ou importar um arquivo que se sobreponha a dados já existentes na árvore – duplicará cada objeto correspondente em vez de mesclar ou ignorá-lo.

Se você precisar trazer alterações feitas em outro lugar para uma árvore que já foi importada, use [Restaurar de Backup](../backups/#restore-from-backup) em vez disso, que substitui a árvore para corresponder ao arquivo carregado em vez de adicionar a ele. Isso requer um arquivo Gramps XML ou um backup do Gramps Web.
:::

## O relatório de importação

Os importadores relatam o que não puderam importar completamente, por exemplo, linhas GEDCOM que não entenderam, referências a registros ausentes do arquivo ou um formato de arquivo desatualizado. O relatório é exibido em **Relatório**, tanto na caixa de diálogo de confirmação quanto após a importação. Leia-o antes de confirmar: ele frequentemente explica problemas que você notaria apenas mais tarde na árvore.

Nem toda mensagem é um problema – muitos arquivos GEDCOM contêm dados específicos de programas que são relatados, mas mantidos, veja [Dados específicos de programas](#program-specific-data). Use os botões ao lado do relatório para copiá-lo ou baixá-lo como um arquivo de texto, por exemplo, para pedir ajuda no [fórum](../../help/help/).

## Quotas de uso

O administrador do servidor pode definir limites para sua árvore (veja [Configuração do servidor](../../install_setup/configuration/)). O topo da seção **Dados** mostra o uso atual em relação a esses limites:

- **Pessoas** – o número de objetos de pessoa na árvore em comparação com o máximo configurado (∞ se ilimitado)
- **Armazenamento de mídia** – tamanho total dos arquivos de mídia carregados em comparação com a cota de armazenamento configurada (∞ se ilimitado)

Uma importação que excederia o limite no número de pessoas é recusada como um todo.

## Arquivos GEDCOM

Tanto arquivos GEDCOM 5.5.1 quanto GEDCOM 7 podem ser importados. Há algumas coisas a serem observadas.

### Codificação de caracteres

Um arquivo GEDCOM 5.5.1 declara sua codificação de caracteres em seu cabeçalho. Codificações UTF-8, UTF-16, ANSEL e Windows (ANSI) são suportadas. Se nomes com acentos ou outros caracteres especiais parecerem embaralhados após a importação (por exemplo, `MÃ¼ller` em vez de `Müller`), o arquivo provavelmente foi exportado com uma codificação diferente da que declara. Exporte o arquivo novamente de seu programa antigo, escolhendo UTF-8 se houver essa opção, e [comece de novo](#starting-over).

Arquivos GEDCOM 7 devem sempre ser codificados como UTF-8; outros arquivos são rejeitados com um erro "Arquivo GEDCOM inválido".

### Dados específicos de programas

Muitos programas adicionam suas próprias extensões ao GEDCOM que outros programas não entendem. O Gramps não descarta silenciosamente esses dados: linhas que não pode interpretar são coletadas em uma nota do tipo "importação GEDCOM", anexada à pessoa, família ou outro objeto a que pertencem. Revise essas notas para ver se algo importante não foi transferido.

### Arquivos de mídia

Um arquivo GEDCOM contém referências a arquivos de mídia (como fotos ou documentos digitalizados), mas não os próprios arquivos. Após a importação, os objetos de mídia existem em sua árvore, mas seus arquivos estão ausentes, o que é mostrado na seção [Status do arquivo de mídia](../import-media/#media-file-status). Para adicionar os arquivos, veja [Importar arquivos de mídia](../import-media/).

## Vindo do Gramps Desktop

Se você estiver usando o Gramps Desktop, há duas etapas para preparar seu banco de dados e garantir que tudo funcione corretamente a seguir.

1. Verifique e repare o banco de dados
    - Opcional: crie um backup do banco de dados exportando para Gramps XML
    - Execute a [ferramenta de Verificação e Reparo do banco de dados](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database). Isso corrige algumas inconsistências internas que podem levar a problemas no Gramps Web.
2. Converta caminhos de mídia para relativos
    - Use o Gerenciador de Mídia do Gramps para [converter todos os caminhos de mídia de absolutos para relativos](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Observe que mesmo com caminhos relativos, quaisquer arquivos de mídia fora do diretório de mídia do Gramps não funcionarão corretamente quando sincronizados com o Gramps Web.

Em seguida, exporte sua árvore para Gramps XML (`.gramps`), importe-a conforme descrito acima e [carregue seus arquivos de mídia](../import-media/). Para continuar trabalhando na mesma árvore em seu computador e na web, use o [complemento de Sincronização do Gramps Web](../sync/).

### Por que não há suporte para pacote Gramps XML?

Embora Gramps XML (`.gramps`) seja o formato preferido para importar dados, o pacote Gramps XML (`.gpkg`) não é suportado pelo Gramps Web. Isso ocorre porque as rotinas de importação e exportação para arquivos de mídia não são adequadas para uso em um servidor web.

## Problemas comuns

**"Formato não suportado".** Apenas as extensões de arquivo listadas [acima](#qual-arquivo-usar) podem ser importadas. Se seu programa ou serviço online lhe deu um arquivo ZIP, descompacte-o e faça o upload do arquivo `.ged` dentro.

**Tudo aparece duas vezes.** O mesmo arquivo foi importado duas vezes. Como as importações nunca mesclam, [comece de novo](#starting-over).

**Caracteres especiais embaralhados.** Veja [Codificação de caracteres](#character-encoding).

**Fotos estão faltando.** Veja [Importar arquivos de mídia](../import-media/).

### Começando de novo

Se uma importação deu errado ou você deseja corrigir algo em seu programa antigo e importar novamente, primeiro esvazie a árvore usando [Excluir todos os objetos](#delete-all-objects), depois importe o arquivo corrigido. Observe que isso também exclui quaisquer alterações que você tenha feito no Gramps Web desde a importação.

### Excluir todos os objetos

:::danger
Excluir objetos é **irreversível**. Faça um [backup](../backups/) antes de prosseguir.
:::

**Excluir todos os objetos** é encontrado na seção **Zona de Perigo** das [configurações de administração](../settings/). Clicar em **Excluir** abre um diálogo onde você pode escolher excluir:

- **Todos os objetos** – limpa completamente a árvore
- **Tipos de objetos específicos** – por exemplo, apenas eventos ou apenas objetos de mídia

Você será solicitado a re-autenticar (fazer login novamente) para confirmar a ação. A exclusão é executada como uma tarefa em segundo plano e um indicador de progresso é exibido.

:::caution
Excluir apenas um subconjunto de tipos de objetos (em vez de todos os objetos de uma vez) pode levar muito tempo para árvores grandes, pois o servidor deve verificar e atualizar todos os relacionamentos entre os objetos.
:::
