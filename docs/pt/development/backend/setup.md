---
title: Configuração do desenvolvimento do backend
description: Como configurar um ambiente de desenvolvimento para a API Web do Gramps com Docker, VS Code e contêineres de desenvolvimento, e como executar tarefas e depurar.
---

Esta página lista as etapas necessárias para começar a desenvolver a [API Web do Gramps](https://github.com/gramps-project/gramps-web-api/), o backend (componente do servidor) do Gramps Web.


## Pré-requisitos

A configuração de desenvolvimento recomendada usa o Visual Studio Code com contêineres de desenvolvimento. Essa abordagem criará um ambiente de desenvolvimento pré-configurado com todas as ferramentas necessárias. Para começar, você precisará dos seguintes componentes:

- [Docker](https://docs.docker.com/get-docker/)
- [Visual Studio Code](https://code.visualstudio.com/) com a [extensão Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) instalada
- [Git](https://git-scm.com)

Você pode usar Linux, macOS ou Windows como sistema operacional.


## Primeiros passos

1. Abra o [repositório da API Web do Gramps](https://github.com/gramps-project/gramps-web-api) e clique em "fork"
2. Clone o repositório bifurcado em sua máquina local usando o Git
3. Abra o repositório clonado no Visual Studio Code. Quando solicitado, selecione "Reopen in Container" ou abra manualmente a paleta de comandos (Ctrl+Shift+P ou Cmd+Shift+P) e selecione "Dev Containers: Rebuild and Reopen in Container".
4. Aguarde a compilação e a inicialização do contêiner de desenvolvimento. Isso pode levar alguns minutos, especialmente na primeira vez.

    **Após a compilação bem-sucedida do contêiner de desenvolvimento, o comando retornará:**

    `Successfully installed gramps-webapi-x.x.x.`

    :::note
    Para recriar o contêiner no Visual Studio Code:

    - Se você estiver no contêiner, use o comando "Rebuild in container" da paleta.

    - Se você estiver na visualização de pastas (ou seja, não estiver no contêiner), use o comando "Rebuild and Reopen in Container" da paleta.
    :::

## Tarefas

Se você estiver modificando apenas o código do backend, não será necessariamente necessário iniciar um servidor web — os testes unitários usam um cliente de teste do Flask que permite simular solicitações à API sem a necessidade de um servidor em execução.

No entanto, executar um servidor é útil se você

- quiser testar suas alterações com solicitações HTTP reais (consulte [consultas manuais](../queries/)), 
- quiser visualizar o impacto das alterações no aplicativo completo do Gramps Web ou
- também quiser fazer alterações simultâneas no frontend (consulte [configuração do desenvolvimento do frontend](../../frontend/setup/)).

A execução do servidor é simplificada no contêiner de desenvolvimento por meio de tarefas predefinidas. Você pode executar essas tarefas na paleta de comandos (Ctrl+Shift+P ou Cmd+Shift+P), selecionando "Tasks: Run Task" e, em seguida, escolhendo uma das seguintes opções:
- "Serve Web API" - inicia o servidor de desenvolvimento Flask na porta 5555 com o registro de depuração ativado
- "Start Celery worker" - inicia um worker do Celery para processar tarefas em segundo plano.


## Depuração

A depuração pode ser desafiadora às vezes, especialmente ao tentar rastrear comportamentos complexos ou identificar problemas sutis. Para facilitar isso, você pode depurar uma instância da API em execução e casos de teste individuais diretamente no Visual Studio Code.

### Depurando a API Web do Gramps

Para depurar a API em execução:

1. Abra o Visual Studio Code e acesse a visualização **Run and Debug**.  
2. Selecione a configuração **"Web API"** no menu suspenso.  
3. Inicie a depuração.  
4. Quando você enviar solicitações ao backend (manualmente ou por meio da interface web do Gramps Web), a execução será pausada em qualquer ponto de interrupção definido no código.  
   Isso permite inspecionar variáveis, o fluxo de controle e outros detalhes do tempo de execução.

### Depurando casos de teste

Para depurar um caso de teste específico:

1. Abra o arquivo de teste que você deseja depurar (por exemplo, `test_people.py`).  
2. No Visual Studio Code, abra a visualização **Run and Debug**.  
3. Escolha a configuração **"Current Test File"**.  
4. Inicie a depuração — a execução será interrompida em qualquer ponto de interrupção definido nesse arquivo de teste.  

Essa configuração permite percorrer passo a passo a lógica do teste, examinar os valores das variáveis e compreender melhor as falhas nos testes ou os resultados inesperados.
