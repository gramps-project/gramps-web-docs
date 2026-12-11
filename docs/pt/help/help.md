---
title: Obter ajuda
description: Onde fazer perguntas sobre o Gramps Web, como obter respostas melhores de assistentes de IA, como relatar problemas e como sugerir novos recursos.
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

## Perguntando a um assistente de IA

Se o [assistente de IA](../../user-guide/chat/) estiver habilitado no seu Gramps Web, você pode perguntar diretamente a ele como fazer algo no Gramps Web: ele lê esta documentação para responder a esse tipo de pergunta (Gramps Web API 3.27+).

Assistentes de IA gerais, como o ChatGPT ou o Claude, geralmente sabem pouco sobre o Gramps Web.
Para obter respostas melhores, forneça ao assistente o link [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) junto com sua pergunta: ele lista todas as páginas desta documentação, para que o assistente possa ler as que forem necessárias.
As respostas ainda podem estar erradas, portanto, verifique-as comparando-as com a documentação.

## Relatando problemas

Se você encontrar um problema que acredita ser um bug no Gramps Web, relate-o pelo GitHub.

Há dois repositórios separados no GitHub para o código usado no Gramps Web: um para a interface do usuário (&ldquo;frontend&rdquo;) e outro para o código do servidor (&ldquo;backend&rdquo;):

- [Problemas do frontend](https://github.com/gramps-project/gramps-web/issues)
- [Problemas do backend](https://github.com/gramps-project/gramps-web-api/issues)


Se você não tiver certeza de onde abrir um problema, não se preocupe e escolha qualquer um dos dois &ndash; os mantenedores poderão transferir o problema, se necessário.

Em qualquer caso, inclua sempre as seguintes informações no seu relatório:

- Detalhes sobre sua configuração (por exemplo, um arquivo docker-compose com os valores confidenciais ocultados, ou se você está usando uma versão hospedada, como o Grampshub, ou uma imagem pré-configurada, como a DigitalOcean)
- Informações da versão. Para obtê-las, acesse a aba "Informações do sistema" na página Configurações do Gramps Web e copie/cole os valores exibidos na caixa, que devem ser semelhantes a:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Sugerindo melhorias

Para ideias gerais e discussões sobre melhorias futuras, sinta-se à vontade para abrir uma discussão no [fórum](https://gramps.discourse.group/c/gramps-web/). Você também pode verificar as páginas de problemas (consulte os links acima) para saber se um determinado recurso já está planejado ou em desenvolvimento.

Para melhorias específicas com escopo limitado, sinta-se à vontade para abrir diretamente uma solicitação de recurso no repositório apropriado do Github, seja de frontend ou de backend.
