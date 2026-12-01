---
title: Obter ajuda
description: Onde fazer perguntas sobre o Gramps Web, como relatar problemas e como sugerir novos recursos.
---

Se você encontrar problemas ou precisar de ajuda com o Gramps Web, escolha uma das opções a seguir.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Fórum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Problemas do backend</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Problemas do frontend</a>

Veja abaixo algumas orientações sobre por onde começar.

## Fazendo perguntas

O fórum oficial do Gramps no Discourse tem uma [categoria separada para o Gramps Web](https://gramps.discourse.group/c/gramps-web/). Use-a para fazer quaisquer perguntas que você possa ter sobre o Gramps Web, por exemplo:

- Perguntas sobre o uso do Gramps Web
- Perguntas sobre a configuração do Gramps Web
- Solução de problemas em uma implantação do Gramps Web
- Ideias sobre melhorias no Gramps Web
- ...

## Relatando problemas

Se você encontrar um problema que acredita ser um bug no Gramps Web, relate-o pelo GitHub.

Há dois repositórios separados no GitHub para o código usado no Gramps Web: um para a interface do usuário (&ldquo;frontend&rdquo;) e outro para o código do servidor (&ldquo;backend&rdquo;):

- [Problemas do frontend](https://github.com/gramps-project/gramps-web/issues)
- [Problemas do backend](https://github.com/gramps-project/gramps-web-api/issues)


Se você não tiver certeza de onde registrar um problema, não se preocupe e escolha qualquer um dos dois &ndash; os mantenedores poderão transferir o problema, se necessário.

Em qualquer caso, inclua sempre as seguintes informações no seu relato:

- Detalhes sobre sua configuração (por exemplo, um arquivo docker-compose com os valores confidenciais ocultados, ou se você está usando uma versão hospedada, como o Grampshub, ou uma imagem pré-configurada, como a DigitalOcean)
- Informações da versão. Para obtê-las, acesse a aba "Informações do sistema" na página Configurações do Gramps Web e copie/cole os valores na caixa, que deve ser semelhante a esta:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Sugerindo melhorias

Para ideias gerais e discussões sobre futuras melhorias, sinta-se à vontade para abrir uma discussão no [fórum](https://gramps.discourse.group/c/gramps-web/). Você também pode verificar as páginas de problemas (consulte os links acima) para saber se um determinado recurso já está planejado ou em desenvolvimento.

Para melhorias específicas com escopo limitado, sinta-se à vontade para abrir diretamente um problema com uma solicitação de recurso no repositório apropriado do Github, de frontend ou de backend.
