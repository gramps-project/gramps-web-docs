---
title: Plugins
description: Como os proprietários das árvores instalam, atualizam e removem plugins do Gramps Web, e por que cada usuário precisa ativá-los.
---

Os plugins estendem o Gramps Web com recursos adicionais. A [lista de plugins](../../plugins/) mostra o que está disponível. Os proprietários das árvores os instalam para a árvore em **Configurações > Plugins**.

:::note[Se você não vê Plugins nas configurações]
Quem administra o servidor pode ter [desativado os plugins](../../install_setup/frontend-config/#plugins). Até o Gramps Web 26.12.1, eles ficam desativados, a menos que `pluginsEnabled` esteja definido como `true`.
:::

## Antes de instalar um plugin

Um plugin é executado com as permissões da pessoa que o utiliza: ele pode ler, alterar e excluir tudo o que essa pessoa puder, incluindo registros privados.

Os plugins são softwares de terceiros, desenvolvidos independentemente do Gramps Web. Um mantenedor do Gramps Web revisa um plugin antes que ele seja listado pela primeira vez, mas não cada nova versão. Instale apenas plugins nos quais você confia; o código-fonte deles está vinculado na lista.

## Cada usuário ativa os plugins

Instalar um plugin o torna disponível para todos na árvore, mas ele só é executado para os usuários que concordam com isso. Você concorda ao instalá-lo; todas as outras pessoas precisam ativar **Carregar** em **Configurações > Plugins**.

Essa escolha se aplica a um navegador, portanto precisa ser feita novamente em outro dispositivo. Ela também se aplica a uma versão: após uma atualização que altere o código do plugin, os usuários precisam ativar **Carregar** novamente.

Para adicionar as páginas de um plugin ao menu principal para todos, ative **Mostrar no menu**. Os usuários que não carregarem o plugin não as verão.

## Atualizações

As novas versões nunca são instaladas automaticamente. Quando há uma nova versão, um botão **Atualizar** e as notas de versão aparecem ao lado do plugin instalado.

Se uma versão se revelar prejudicial, os mantenedores poderão retirá-la. O Gramps Web deixará de carregá-la e mostrará o motivo.

## Se um plugin não carregar

- **O Gramps Web não é servido por HTTPS.** Os navegadores só disponibilizam a função que verifica o código de um plugin em páginas HTTPS e em `localhost`, portanto os plugins não carregam em um endereço como `http://192.168.1.10:5055`. Consulte [Docker com Let's Encrypt](../../install_setup/lets_encrypt/) para conhecer uma forma de configurar o HTTPS.
- **Você está conectado como administrador.** Os plugins nunca são executados com a função Admin, que tem acesso a todas as árvores no servidor. Os administradores podem instalá-los, mas precisam de uma conta com a função Proprietário ou inferior para utilizá-los.
- **O servidor envia uma Política de Segurança de Conteúdo.** Ela precisa [permitir plugins](../../install_setup/frontend-config/#plugins).
