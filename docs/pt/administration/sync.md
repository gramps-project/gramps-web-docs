---
title: Sincronizar o Gramps Web e o Gramps Desktop
description: 'Como manter o Gramps Desktop e o Gramps Web sincronizados com o complemento Gramps Web Sync: instalação, uso e solução de problemas.'
---

O *Gramps Web Sync* é um complemento do Gramps que sincroniza o banco de dados do Gramps no seu computador desktop com o Gramps Web, incluindo arquivos de mídia. As alterações feitas em qualquer um dos lados são transferidas para o outro, para que você possa trabalhar localmente e na web na mesma árvore genealógica.

Como qualquer ferramenta de sincronização, ele não é um backup: se você excluir algo em um dos lados, isso também será excluído no outro lado. Mantenha backups regulares da sua árvore genealógica no formato Gramps XML.

## Instalação

O complemento requer o Gramps 6.0 executado no Python 3.10 ou mais recente. Ele está disponível no Gramps Desktop e pode ser instalado [da maneira habitual](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Esta documentação descreve a versão mais recente do complemento; use o gerenciador de complementos do Gramps para atualizá-lo, se necessário.

Seu desktop e seu servidor devem executar a mesma versão do Gramps. A versão tem o formato `MAJOR.MINOR.PATCH`, e `MAJOR` e `MINOR` devem ser iguais. Consulte [Obter ajuda](../../help/help/) para saber qual versão do Gramps seu servidor está executando.

### Requisitos do servidor

O complemento verifica duas coisas sobre o seu servidor assim que se conecta, antes de baixar qualquer conteúdo, e interrompe com uma mensagem se alguma delas não for atendida:

- **Versão 3.x da API do Gramps Web.** Esta versão do complemento, para o Gramps 6.0, funciona com a API 3 do Gramps Web. Um servidor mais antigo precisa ser atualizado; um servidor que executa uma versão principal *mais recente* da API precisa de uma versão mais recente do Gramps, não de um complemento mais recente, pois cada linha de versões do Gramps corresponde a uma versão da API. Você pode encontrar a versão do seu servidor em *Configurações ▸ Informações da versão* no Gramps Web.
- **Uma fila de tarefas em segundo plano.** As alterações são aplicadas no servidor como uma tarefa em segundo plano. Sem uma fila de tarefas, isso seria executado de forma síncrona e atingiria o tempo limite em qualquer árvore genealógica real.

Para aplicar alterações ao banco de dados remoto, você precisa de uma conta com a função de editor, proprietário ou administrador.

### Permanecer conectado (opcional)

Instale o `keyring` (por exemplo, `sudo apt install python3-keyring` ou `sudo dnf install python3-keyring`) para que o complemento possa manter você conectado; consulte [Conexão](#connecting). Se o keyring não puder ser usado, o complemento informará isso e continuará sem ele – você simplesmente terá que fornecer sua senha todas as vezes.

No pacote **Snap** do Gramps, o keyring do sistema é bloqueado pelo confinamento até que você conecte a interface uma vez. O complemento mostra este comando quando detecta a situação:

```bash
snap connect gramps:password-manager-service
```

Em muitas configurações de desktop Gnome, um [bug no python keyring](https://github.com/jaraco/keyring/issues/496) significa que você precisa criar o arquivo de configuração `~/.config/python_keyring/keyringrc.cfg` com o seguinte conteúdo:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Uso

O complemento está disponível no Gramps em *Ferramentas ▸ Processamento da árvore genealógica ▸ Gramps&nbsp;Web&nbsp;Sync*. Depois de confirmar a caixa de diálogo que avisa que o histórico de desfazer será descartado, a janela de sincronização é aberta. Nenhuma alteração é aplicada à sua árvore local ou ao servidor até que você as confirme explicitamente.

Uma faixa na parte superior da janela informa o nome da árvore genealógica com a qual você está sincronizando, a conta e o endereço aos quais ela pertence e quando foi sincronizada pela última vez. Na parte inferior, são mostradas a versão do complemento e da API Web do servidor, o que é útil ao relatar um problema.

### Conexão

Se você já sincronizou esta árvore genealógica e permaneceu conectado, o complemento se conecta assim que é aberto e vai diretamente para a comparação. Caso contrário, ele solicita o URL da sua instância do Gramps Web (exemplo: `https://mygrampsweb.com/`), seu nome de usuário e sua senha.

O URL e o nome de usuário são armazenados em texto simples no diretório de usuário do Gramps. Se você deixar **Permanecer conectado** marcado, o complemento não armazenará sua senha: ele criará um token de sincronização para este computador, chamado "Gramps Web Sync on" seguido do nome do computador, e o armazenará no gerenciador de senhas do sistema. O token pode apenas ler e alterar a árvore genealógica, não a sua conta. Você pode visualizá-lo e revogá-lo no Gramps Web em *Configurações ▸ Tokens de acesso ▸ Sincronização desktop*, por exemplo, no caso de perda do laptop; então o complemento solicitará sua senha novamente. Conectar-se novamente substitui o token anterior deste computador. Servidores anteriores à API 3.23 do Gramps Web não têm tokens de sincronização; nesses servidores, a senha é armazenada. Desmarcar **Permanecer conectado** remove o que estiver armazenado para esse servidor. Se você inserir um endereço começando com `http://` em vez de `https://`, o complemento avisará enquanto você digita, pois sua senha seria enviada em texto simples.

Cada servidor com o qual você sincroniza é armazenado separadamente, juntamente com seu próprio registro de quando foi sincronizado pela última vez, para que você possa alternar entre dois servidores sem afetar nenhum deles. Cada entrada também registra de qual árvore genealógica local ela foi sincronizada pela última vez. O complemento só se conecta automaticamente quando isso corresponde à árvore que você abriu; caso contrário, ele mostra os detalhes da conexão e aguarda que você pressione *Conectar*.

Duas ações estão disponíveis enquanto nada está sendo gravado:

- **Alterar servidor…**, na faixa superior, retorna aos detalhes da conexão para que você possa apontar esta árvore para um servidor diferente. Isso interrompe uma comparação em andamento em vez de fazer você esperar que ela termine.
- **Esquecer este servidor**, no painel de conexão, remove o endereço, o nome de usuário e o token de sincronização ou a senha armazenados, juntamente com o registro de quando esta árvore foi sincronizada pela última vez. A próxima sincronização comparará as duas árvores desde o início. O token de sincronização continuará válido no servidor até que você o revogue no Gramps Web, em *Configurações ▸ Tokens de acesso ▸ Sincronização desktop*.

### Revisar as alterações

O complemento compara os bancos de dados local e remoto e mostra as ações que propõe executar, agrupadas de acordo com o banco de dados que elas alteram:

```
▾ Será alterado neste computador (7 objetos)
    ▾ Adicionar 3 objetos
        Pessoa   John Smith        I0123
    ▾ Atualizar 4 objetos
        …
▾ Será alterado no servidor (5 objetos)
    …
```

Cada linha identifica o objeto, para que você possa saber quem ou o que será afetado, em vez de ver apenas um ID do Gramps. Se algo for excluído, uma observação acima da lista informará quantos objetos e em qual lado.

Pressione **Aplicar** para executar o que a lista descreve.

A janela de sincronização não bloqueia o restante do Gramps, portanto você pode continuar trabalhando enquanto a lista estiver aberta. Se você editar um objeto afetado nesse meio-tempo, o complemento perceberá isso quando você pressionar Aplicar, interromperá a operação sem alterar nada e solicitará que você compare novamente.

#### Modo de sincronização

O modo de sincronização é selecionado acima da lista de alterações. Alterá-lo recria a lista, pois o modo determina no que cada diferença se transforma.

- **Sincronização bidirecional** (o padrão) – as alterações de ambos os lados são combinadas. Objetos editados nos dois locais são mesclados.
- **Redefinir o servidor para corresponder a este computador** – o servidor será ajustado para corresponder a este computador. Tudo o que foi alterado apenas no servidor será descartado.
- **Redefinir este computador para corresponder ao servidor** – este computador será ajustado para corresponder ao servidor. Tudo o que foi alterado apenas aqui será descartado.

O modo de **mesclagem** disponível nas versões anteriores à 1.5 foi removido. Ele diferia da sincronização bidirecional apenas por restaurar objetos excluídos em um dos lados, em vez de propagar a exclusão. Se você dependia dele, use a sincronização bidirecional e restaure de um backup tudo o que quiser manter.

### Arquivos de mídia

Os arquivos de mídia são tratados como parte da mesma confirmação, não como uma etapa separada. Se algum arquivo precisar ser transferido, uma caixa de seleção abaixo da lista oferecerá a opção de movê-los:

```
[x] Transferir também 12 arquivos de mídia (4 para baixar, 8 para enviar)
```

Desmarque-a para sincronizar as alterações dos objetos sem tocar nos arquivos.

Os arquivos ausentes *em ambos* os lados são listados separadamente, pois nada pode ser feito em relação a eles:

```
2 arquivos de mídia estão ausentes em ambos os lados e não podem ser transferidos.
```

A sincronização de arquivos de mídia tem duas limitações:

- Se um arquivo local tiver uma soma de verificação diferente daquela armazenada no banco de dados do Gramps (isso pode acontecer, por exemplo, com arquivos do Word editados depois de serem adicionados ao Gramps), o envio falhará com uma mensagem de erro.
- A ferramenta não verifica a integridade de todos os arquivos locais. Se existir um arquivo no caminho armazenado para o objeto de mídia, mas ele for diferente do arquivo no servidor, a ferramenta não o detectará. Use o complemento Media Verify para encontrar arquivos com somas de verificação incorretas.

### Se uma sincronização falhar

Se uma sincronização falhar no meio do processo – por exemplo, devido a uma conexão interrompida –, o complemento informará o que já havia aplicado e oferecerá **Tentar novamente**, retomando na etapa que falhou em vez de começar de novo. A cópia baixada da árvore remota será mantida, portanto tentar novamente não fará com que ela seja baixada e comparada uma segunda vez.

Os detalhes técnicos da falha estão disponíveis atrás de um expansor *Detalhes*, com um botão para copiá-los para um relatório de bug.

## Solução de problemas

**Alterações inesperadas.** Se o complemento propuser um número alarmante de exclusões, verifique primeiro a faixa superior: ela identifica a árvore genealógica no servidor que você está prestes a alterar. Sincronizar uma árvore com um servidor que contém uma árvore *diferente* produz exatamente esse sintoma.

Caso contrário, diferenças que você não esperava podem resultar de inconsistências em um dos bancos de dados ou de relógios dessincronizados entre seu computador e seu servidor. Verifique se ambos os relógios estão configurados corretamente (o fuso horário não importa, pois a ferramenta usa carimbos de data e hora Unix) e execute a ferramenta de verificação e reparo no seu banco de dados local. Como último recurso, exporte seu banco de dados local para Gramps XML e importe-o novamente em um banco de dados novo e vazio. Essa é uma operação sem perdas, mas garante que todos os dados sejam armazenados de forma consistente.

**Erros em arquivos de mídia.** Um envio que falha geralmente é causado por uma divergência entre a soma de verificação do arquivo no disco e a soma de verificação no banco de dados local do Gramps, o que acontece com arquivos editáveis, como documentos de escritório editados fora do Gramps. Use o complemento Gramps Media Verify para corrigir as somas de verificação.

**Erros de permissão.** Verifique a função da sua conta de usuário do Gramps Web: apenas editores, proprietários e administradores podem aplicar alterações ao banco de dados remoto.

### Pedir ajuda

Se nenhuma das opções acima ajudar, peça ajuda à comunidade publicando na [categoria Gramps Web do fórum do Gramps](https://gramps.discourse.group/c/gramps-web/28). Forneça:

- a versão do complemento Gramps Web Sync, mostrada na parte inferior da janela de sincronização, ao lado da versão da API Web do servidor (e use a versão lançada mais recente)
- a versão do Gramps desktop que você está usando
- as informações da versão do Gramps Web, encontradas em *Configurações ▸ Informações da versão*
- quaisquer detalhes sobre a instalação do Gramps Web (auto-hospedada, Grampshub, ...)
- a saída dos logs do seu servidor Gramps Web, se você tiver acesso a eles (ao usar Docker: `docker compose logs --tail 100 grampsweb` e `docker compose logs --tail 100 grampsweb-celery`)

Se for solicitado um log de depuração, inicie o Gramps [a partir da linha de comando](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) com o registro de depuração ativado e reproduza o problema:

```bash
gramps --debug grampswebsync
```

## Contexto: como o complemento funciona

O complemento foi projetado para manter um banco de dados local do Gramps sincronizado com um banco de dados remoto do Gramps Web, permitindo alterações locais e remotas (edição colaborativa).

Ele **não é adequado**

- para sincronizar com um banco de dados que não seja um derivado direto (originado de uma cópia do banco de dados ou de uma exportação/importação do Gramps XML) do banco de dados local;
- para mesclar dois bancos de dados com um grande número de alterações em ambos os lados que exijam atenção manual para a mesclagem. Use a excelente [Ferramenta de mesclagem de importação](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) para essa finalidade.

Os princípios de funcionamento são simples:

- Ele compara os bancos de dados local e remoto.
- Se houver diferenças, verifica o carimbo de data e hora do objeto idêntico mais recente; vamos chamá-lo de **t**.
- Se um objeto alterado mais recentemente que **t** existir em um banco de dados, mas não no outro, ele será sincronizado em ambos (presume-se que seja um objeto novo).
- Se um objeto alterado pela última vez antes de **t** estiver ausente em um banco de dados, ele será excluído em ambos (presume-se que seja um objeto excluído).
- Se um objeto for diferente, mas tiver sido alterado após **t** apenas em um banco de dados, ele será sincronizado com o outro (presume-se que seja um objeto modificado).
- Se um objeto for diferente, mas tiver sido alterado após **t** em ambos os bancos de dados, eles serão mesclados (presume-se que seja uma modificação conflitante).

O horário da última sincronização bem-sucedida também é registrado, separadamente para cada servidor, e usado como **t** quando for mais recente que o objeto idêntico mais recente.

Esse algoritmo é simples e robusto, pois não requer o rastreamento do histórico de sincronização. No entanto, ele funciona melhor quando você *sincroniza com frequência*.
