---
title: Fazer backup e restaurar
description: Como os proprietários de árvores criam, baixam e restauram backups de uma árvore genealógica, incluindo suas configurações e usuários, no Gramps Web.
---

Os proprietários de árvores podem criar, baixar e restaurar backups da árvore na seção **Backups** das [configurações de administração](../settings/).

Um backup contém os dados da árvore genealógica, incluindo registros privados, as configurações da árvore e os usuários da árvore. Os arquivos de mídia não são incluídos; consulte [Fazer backup dos seus arquivos de mídia](../export/#back-up-your-media-files).

## Backups armazenados

Se o administrador do servidor tiver definido um diretório de backup (`BACKUP_DIR`, consulte [Configuração do servidor](../../install_setup/configuration/)), os backups poderão ser armazenados no servidor. Caso contrário, a seção exibirá um aviso de que o armazenamento de backups não está configurado, e apenas a restauração a partir de um arquivo carregado estará disponível.

Clique em **Fazer backup...** para criar um backup. Ele é criado como uma tarefa em segundo plano e, em seguida, aparece na lista de backups armazenados, com sua data, o número de pessoas e seu tamanho. O servidor mantém apenas os backups mais recentes (cinco por padrão) e exclui automaticamente os mais antigos. O número de backups que podem ser criados por dia também é limitado.

Para cada backup armazenado, você pode:

- **Baixá-lo** como um arquivo `.tar`, por exemplo, para manter uma cópia em outro local.
- **Restaurá-lo**, conforme descrito abaixo.
- **Excluí-lo**, após confirmar.

Um backup feito com uma versão do Gramps Web mais recente do que a versão em execução no servidor é marcado com um ícone de aviso e não pode ser restaurado.

## Restaurar a partir de um backup

Restaura a árvore a partir de um backup armazenado ou de um arquivo carregado. Para restaurar um backup armazenado, clique no botão de restauração ao lado dele. Para restaurar a partir de um arquivo, selecione um backup do Gramps Web (`.tar`) ou um arquivo XML do Gramps (`.gramps`) e clique em **Restaurar**.

:::danger
A restauração dos dados é uma substituição destrutiva, não uma mesclagem. Qualquer objeto existente que não esteja presente no backup será excluído.
:::

Para um backup do Gramps Web, uma caixa de diálogo mostra quando o backup foi feito, para qual árvore e com qual versão, além de permitir que você escolha quais partes restaurar:

- **Dados** – os objetos da árvore genealógica
- **Configurações da árvore** – as configurações da página de Administração, como cores do tema, título do aplicativo e observação da página inicial
- **Usuários** – os usuários da árvore

Clique em **Visualizar** para ver o que a restauração alteraria. Um arquivo XML do Gramps contém apenas dados; portanto, para esse tipo de arquivo, a visualização começa imediatamente. Será solicitado que você se autentique novamente se sua sessão não for recente o suficiente. A visualização é executada como uma tarefa em segundo plano e, quando concluída, abre uma caixa de diálogo que resume as alterações por tipo de objeto (pessoas, famílias, eventos, locais, citações, fontes, repositórios, objetos de mídia, notas, etiquetas) e também para as configurações da árvore e os usuários, se selecionados:

- **Adicionar** – objetos presentes no backup, mas ausentes na árvore atual
- **Atualizar** – objetos presentes em ambos, mas diferentes
- **Excluir** – objetos na árvore atual que estão ausentes no backup
- **Inalterado** – objetos idênticos em ambos

Se algum objeto for excluído, a caixa de diálogo informará quantos. Revise o resumo e clique em **Restaurar** para aplicar as alterações ou em **Cancelar** para abortar.

Após a restauração, os usuários adicionados a partir do backup serão listados. Eles receberão uma senha aleatória; portanto, deverão redefinir a senha antes de poderem entrar. Os usuários que já existirem no servidor nunca serão alterados. Os objetos de mídia cujos arquivos estejam ausentes no servidor também serão listados; carregue-os por meio de [Importar arquivos de mídia](../import-media/).

:::note
A restauração de dados restaura apenas os dados dos objetos e as referências de mídia. Os próprios arquivos de mídia binários e os metadados da árvore (pessoa padrão, favoritos e grupos de nomes) não são afetados.
:::

:::tip
Use isto para reverter uma árvore para um backup conhecido e confiável, por exemplo, após uma importação incorreta ou uma edição em massa indesejada.
:::

## XML do Gramps como backup

Se o armazenamento de backups não estiver disponível ou se você quiser apenas manter uma cópia dos dados da árvore genealógica, [exporte](../export/) a árvore como XML do Gramps. Esse arquivo também pode ser restaurado por meio de [Restaurar a partir de um backup](#restore-from-backup).

Observe que, se o seu usuário do Gramps Web não tiver permissão para visualizar registros privados, a exportação não será um backup completo, pois não conterá nenhum registro privado.
