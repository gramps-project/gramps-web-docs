---
title: 'Gramps Web 26.12.2: plugins para todos e uma retrospectiva de 2026'
date: 2026-12-31
author: David Straub
description: Gramps Web 26.12.2 ativa os plugins por padrão e adiciona uma opção de formatos de data. Também fazemos uma retrospectiva de 2026 e uma prévia do Gramps 6.1.
---

O último lançamento do ano (prometo!) ativa os **plugins** para todos e permite que você escolha **como as datas são exibidas**.
Também é um bom momento para fazer uma retrospectiva de 2026.

## Retrospectiva de 2026

A comunidade do Gramps Web cresceu muito em 2026.
**58 pessoas contribuíram com código**, três vezes mais do que no ano anterior, e **cerca de 70 pessoas trabalharam nas traduções**, em mais de 35 idiomas e variantes regionais.
**Mais de 900 pull requests** foram incorporadas ao aplicativo e ao servidor, em comparação com pouco menos de 200 em 2025.

Há duas razões principais para esse crescimento.
Uma é que cada vez mais pessoas usam o Gramps Web, e algumas delas começam a aprimorá-lo.
A outra é a **IA**.
Os assistentes de programação mudaram a forma como muitos de nós trabalhamos no Gramps Web e tornaram muito mais fácil começar, até mesmo para pessoas que nunca haviam trabalhado com o código antes.

O que construímos juntos este ano pode ser visto em todo o aplicativo.
Agora você pode [desfazer alterações](../../../../../user-guide/revisions/#undoing-a-revision) na sua árvore, os [gráficos de árvore genealógica](../../../../../user-guide/tree/) e o [mapa](../../../../../user-guide/map/) foram aprimorados de várias formas, o [Gramps Web Sync](../../../../../administration/sync/) tem uma nova interface, e um servidor ocioso precisa de cerca de um terço da memória que usava antes.
O [assistente de IA](../../../../../user-guide/chat/) no aplicativo também aprendeu muito: agora ele pode propor alterações na sua árvore, ler digitalizações e capturas de tela e explicar como usar o Gramps Web.

E hoje, na véspera de Ano Novo, o Gramps Web alcançou **2.000 estrelas no GitHub**.
Este é um marco para todos nós: aqueles que escrevem código, traduzem, relatam erros, respondem a perguntas no fórum ou contam a outras pessoas sobre o Gramps Web.
Podemos ter orgulho do que alcançamos juntos!

## Plugins

Os plugins **adicionam recursos ao Gramps Web** sem alterar o próprio Gramps Web.
Eles foram introduzidos como uma prévia para desenvolvedores na versão 26.12.0.
A partir desta versão, **os proprietários de árvores podem instalá-los** sem que o administrador do servidor precise ativá-los primeiro.
Se você não instalar nenhum, nada muda.

### Por que plugins?

Com uma comunidade em crescimento, surgem mais ideias do que um aplicativo pode comportar.
Muitas delas são excelentes para alguns usuários, mas todos os recursos do próprio Gramps Web também precisam ser mantidos, traduzidos e compreendidos por todas as outras pessoas.

Os plugins criam espaço para essas ideias.
Seus desenvolvedores decidem o que um plugin faz e quando lançar uma nova versão, além de cuidarem dele por conta própria.
E você tem opções: um plugin com outro tipo de gráfico ou uma forma diferente de inserir dados estará disponível apenas para quem quiser usá-lo.

### Usando plugins

Os plugins podem adicionar novas **páginas**, **cartões do painel**, **gráficos de árvore genealógica** ou **seções** nas páginas de pessoas, lugares e outros objetos.
A [lista de plugins](../../../../../plugins/) mostra o que já está disponível, e esperamos que ela cresça nos próximos meses.

Os proprietários de árvores podem instalar plugins em **Configurações > Plugins**, e cada usuário decide então se deseja carregá-los.
Um plugin pode ler e alterar tudo o que você pode ler e alterar, portanto [leia isto antes de instalar um](../../../../../administration/plugins/#before-you-install-a-plugin).

### Para desenvolvedores

Os gráficos e as seções nas páginas de objetos são novidades desta versão.
Os plugins agora também podem armazenar configurações, mostrar imagens da árvore e permitir que os usuários escolham uma pessoa ou outro objeto na mesma caixa de diálogo que o restante do aplicativo.
Para escrever o seu próprio plugin, comece pelo [guia do desenvolvedor](../../../../../development/plugins/).
A interface dos plugins ainda pode mudar, portanto talvez você precise adaptar seu plugin a uma nova versão do Gramps Web.

### O que vem a seguir

Vamos ampliar o que os plugins podem fazer, com base nas necessidades de seus desenvolvedores.
Também revisaremos regularmente se um plugin deve se tornar parte do próprio Gramps Web.
Acima de tudo, estamos ansiosos pelas suas ideias!
Se você tiver uma ou estiver trabalhando em um plugin, compartilhe-a no [fórum](https://gramps.discourse.group/c/gramps-web/28).

## Novos recursos e melhorias

### Marcadores maiores para lugares com mais eventos

![Mapa do leste e centro dos Estados Unidos com marcadores pequenos e grandes, sendo o maior a sudoeste de Chicago](/blog/gramps-web-26-12-2/map-markers.png)

No mapa, o tamanho de um [marcador](../../../../../user-guide/map/#place-markers) agora mostra quantos eventos ocorreram ali, fazendo com que os lugares mais importantes para sua família se destaquem.
Assim como no mapa de calor, apenas os eventos que correspondem aos filtros e ao controle deslizante de tempo são contabilizados.
Esta contribuição foi feita por [@ehochwald](https://github.com/ehochwald).

### Outras alterações

- **Formato de data.** Agora você pode escolher [como as datas são exibidas](../../../../../user-guide/settings/#date-format), por exemplo, com o nome do mês ou na ordem comum no seu país. Contribuição de [@Nazivon](https://github.com/Nazivon).
- **Os links para uma página funcionam quando você não está conectado.** Se um parente enviar a você um link para uma pessoa ou foto, agora você chegará a essa página depois de fazer login, e não à página inicial. Contribuição de [@kjiwa](https://github.com/kjiwa).
- **Citações e notas para associações.** As associações entre pessoas agora podem ter suas próprias citações e notas, e o vínculo entre uma fonte e um repositório pode ter suas próprias notas. As abas **Citações** e **Notas** agora também listam aquelas anexadas a nomes, atributos e outras partes de um registro. Se você remover uma dessas partes, verá o que seria excluído com ela. Contribuição de [@petermgrund](https://github.com/petermgrund).
- **Convidando parentes.** Quando você [cria uma conta](../../../../../administration/users/#invite-users) para alguém, pode selecionar diretamente quem essa pessoa é na árvore. Essa pessoa será então a pessoa inicial dela desde o primeiro login.
- **Nomes completos de lugares nas listas.** As listas de pessoas, famílias e eventos mostram o nome completo do lugar, para que você possa distinguir lugares com o mesmo nome. Contribuição de [@Goldloli](https://github.com/Goldloli).
- **Resultados de pesquisa mais rápidos**, especialmente para pessoas com muitos eventos e parentes.
- **Remover um pai ou filho** na página de uma pessoa agora também atualiza a família. Antes, a família mantinha o seu lado do vínculo. Contribuição de [@akysil](https://github.com/akysil).

## Olhando para o futuro: Gramps 6.1

A primeira versão candidata de [Gramps 6.1](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1) foi lançada, e uma das próximas versões do Gramps Web será baseada nela.
A atualização para essa versão **exigirá uma migração do banco de dados**. Compartilharemos os detalhes com antecedência.

## Notas para administradores

**Recomendamos fazer a atualização**, pois o componente do servidor, a API do Gramps Web, inclui uma correção de segurança desde a versão 3.27.3.
Com a configuração padrão do Docker, nenhuma etapa extra de atualização é necessária.
Se você executar o aplicativo e a API separadamente, atualize ambos.

**Os plugins agora estão ativados por padrão**, mas nenhum é instalado até que um proprietário de árvore o instale.
Para desativá-los em todo o servidor, defina [`pluginsEnabled`](../../../../../install_setup/frontend-config/#plugins) como `false`.
Se o seu servidor web enviar uma Política de Segurança de Conteúdo, ela deverá permitir plugins, conforme descrito nessa página.

## Agradecimentos

Muito obrigado a todos que contribuíram com código para esta versão:
[@akysil](https://github.com/akysil) (primeira contribuição),
[@andrew-blake](https://github.com/andrew-blake) (primeira contribuição),
[@ehochwald](https://github.com/ehochwald) (primeira contribuição),
[@Goldloli](https://github.com/Goldloli) (primeira contribuição),
[@graydeon](https://github.com/graydeon),
[@Kelpy2004](https://github.com/Kelpy2004) (primeira contribuição),
[@kjiwa](https://github.com/kjiwa),
[@MichaelErmer](https://github.com/MichaelErmer) (primeira contribuição),
[@Nazivon](https://github.com/Nazivon) e
[@petermgrund](https://github.com/petermgrund),
e a todos os tradutores no [Weblate](https://hosted.weblate.org/projects/gramps-project/).

Feliz Ano Novo!

## Todas as alterações

A lista completa de alterações, com links para cada pull request, está nas [notas da versão no GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2).
