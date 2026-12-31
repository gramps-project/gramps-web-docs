---
title: Desenvolver plugins
description: Como escrever, testar e publicar um plugin que estende o Gramps Web com recursos adicionais.
---

Um plugin estende o Gramps Web, por exemplo, com páginas, cartões do painel, gráficos de árvores genealógicas e seções nas páginas de pessoas ou lugares, sem alterar o próprio Gramps Web. Ele é um módulo JavaScript executado no navegador e que funciona com a árvore por meio da [API do Gramps Web](../backend/api/), com as permissões do usuário conectado. Ele não pode adicionar nada ao backend.

:::caution
A API de plugins é experimental e ainda pode mudar.
:::

## Onde encontrar o quê

- [Modelo de plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) – o repositório para começar, com compilação, verificações e uma página e um cartão de exemplo
- [SDK de plugins](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – a referência de tudo o que um plugin pode usar
- [Plugin de entrada de dados](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – um exemplo completo
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – onde os plugins são publicados

## Escrever e testar um plugin

1. Crie um repositório a partir do [modelo de plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) e escolha uma `key` e um nome conforme descrito no README. A chave não pode ser alterada após o primeiro lançamento.
2. Execute `npm install` e `npm run dev`. Isso disponibiliza o plugin em `http://localhost:8002` e o recompila a cada alteração.
3. No [`config.js`](../../install_setup/frontend-config/) de um [Gramps Web local](../frontend/setup/), defina o endereço do plugin e recarregue a página:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

O Gramps Web então carrega o plugin a cada carregamento de página, sem instalá-lo. Somente endereços no seu próprio computador são aceitos.

## Publicar um plugin

1. Certifique-se de que o repositório seja público, tenha uma licença de código aberto reconhecida pelo GitHub e contenha `package-lock.json`.
2. Publique uma versão no GitHub cuja tag seja a `version` em `manifest.json`, como `1.0.0` ou `v1.0.0`.
3. Abra uma solicitação de pull que adicione seu repositório a `plugins.yaml` em [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins).

Depois que um mantenedor revisar e mesclar a alteração, os proprietários de árvores poderão instalar o plugin, e ele aparecerá na [lista de plugins](../../plugins/) em cerca de um dia. A lista obtém o nome e a descrição, além das `translations`, se houver, de `manifest.json` e cria um link para o seu repositório; portanto, descreva no README o que o plugin faz e como usá-lo.

### Novas versões

Cada versão posterior do GitHub é publicada em cerca de uma hora, sem outra solicitação de pull. As notas da versão são mostradas aos proprietários de árvores quando eles atualizam. Pré-lançamentos não são publicados.

Uma versão que não compila ou falha nas verificações é ignorada e não é tentada novamente; portanto, corrija o problema com uma nova versão. `npm run check` executa as mesmas verificações no seu computador.

## Hospedar seus próprios plugins

Para oferecer plugins somente no seu próprio servidor, por exemplo, você pode executar um espelho: um site como `plugins.grampsweb.org` com sua própria seleção de plugins. Os repositórios dos plugins ainda precisam ser públicos. Consulte o [README de gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror) para saber como criar um, e [`pluginMirrors`](../../install_setup/frontend-config/#plugins) para saber como usá-lo.
