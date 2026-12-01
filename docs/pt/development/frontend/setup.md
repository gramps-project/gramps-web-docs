---
title: Configuração do desenvolvimento do frontend
description: Como configurar um ambiente de desenvolvimento para o frontend do Gramps Web e executar o servidor de desenvolvimento.
---

Esta página descreve as etapas necessárias para começar o desenvolvimento do frontend. 

## Pré-requisitos

A configuração de desenvolvimento recomendada usa o Visual Studio Code com contêineres de desenvolvimento. Essa abordagem criará um ambiente de desenvolvimento pré-configurado com todas as ferramentas necessárias.

Consulte [Configuração do desenvolvimento do backend](../../backend/setup/#prerequisites) para ver os pré-requisitos necessários.

## Primeiros passos

1. Abra o [repositório do frontend do Gramps Web](https://github.com/gramps-project/gramps-web) e clique em "fork"
2. Clone o repositório bifurcado para sua máquina local usando o Git
3. Abra o repositório clonado no Visual Studio Code. Quando solicitado, selecione "Reopen in Container" ou abra manualmente a paleta de comandos (Ctrl+Shift+P ou Cmd+Shift+P) e selecione "Dev Containers: Rebuild and Reopen in Container".
4. Aguarde até que o contêiner de desenvolvimento seja criado e iniciado. Isso pode levar alguns minutos, especialmente na primeira vez.


## Executar o servidor de desenvolvimento do frontend

Para executar o servidor de desenvolvimento do frontend e visualizar no navegador o impacto das suas alterações, você pode usar as tarefas predefinidas no contêiner de desenvolvimento.

Para que isso funcione, primeiro você precisa iniciar uma instância do [backend da API Web do Gramps](../../backend/setup/#tasks). A maneira mais fácil de fazer isso é usar o contêiner de desenvolvimento do backend e [executar a tarefa "Serve Web API"](../../backend/setup/#tasks) em uma janela separada do VS Code.

Quando o backend estiver em execução, você poderá executar o servidor de desenvolvimento do frontend selecionando "Tasks: Run Task" na paleta de comandos (Ctrl+Shift+P ou Cmd+Shift+P) e, em seguida, escolhendo "Serve Gramps Web frontend".

Isso iniciará o servidor de desenvolvimento do frontend na porta 8001, que você poderá acessar no navegador em `http://localhost:8001`. O navegador será recarregado automaticamente quando você fizer alterações no código do frontend, permitindo que você veja imediatamente o impacto das suas alterações.
