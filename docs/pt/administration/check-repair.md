---
title: Verificar e validar dados
description: Como encontrar e corrigir erros de banco de dados e dados implausíveis em uma árvore genealógica com as ferramentas Verificar e reparar e Validar os dados.
---

A seção **Processamento da árvore genealógica** das [Configurações de administração](../settings/) contém duas ferramentas que verificam a árvore genealógica: uma para problemas técnicos no banco de dados e outra para dados implausíveis.

## Verificar e reparar o banco de dados

Esta ferramenta verifica o banco de dados do Gramps em busca de inconsistências internas e corrige aquelas que consegue – de forma análoga à [ferramenta Verificar e reparar o banco de dados](https://www.gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database) do Gramps Desktop.

Clique em **Verificar e reparar** e aguarde a conclusão do indicador de progresso. O resultado é exibido abaixo do botão:

- Se nenhum erro for encontrado, uma mensagem de confirmação será exibida.
- Se forem encontrados erros, será mostrado um resumo das correções aplicadas.

Execute esta ferramenta se você encontrar erros ou comportamentos inesperados que possam ser causados por inconsistências no banco de dados, como relacionamentos ausentes entre objetos.

## Validar os dados

Enquanto [Verificar e reparar o banco de dados](#check-and-repair-database) procura inconsistências *técnicas*, esta ferramenta procura dados *implausíveis* – de forma análoga à [ferramenta Validar os dados](https://gramps-project.org/wiki/index.php/Gramps_5.0_Wiki_Manual_-_Tools#Verify_the_Data) do Gramps Desktop. Ela relata situações que não são impossíveis, mas são improváveis o suficiente para merecer uma segunda análise, como uma mãe de 12 anos ou uma pessoa que viveu até os 130 anos.

Em **Opções**, você pode ajustar os limites usados pelos testes – idade máxima, idade mínima e máxima para se casar ou ter filhos, número máximo de filhos e assim por diante –, além de definir se devem ser estimadas datas ausentes ou inexatas e se devem ser relatadas datas inválidas, como 31 de fevereiro. As opções alteradas são lembradas no navegador para a próxima execução; **Redefinir** restaura os padrões.

Clique em **Validar os dados** para começar. A verificação é executada como uma tarefa em segundo plano, e os resultados são listados em **Resultados da validação dos dados**. Nada é alterado por esta ferramenta: ela apenas relata o que encontra.

:::note
Um resultado não é prova de um erro. Vidas longas e grandes diferenças de idade realmente ocorrem, portanto, trate os resultados como uma lista de itens a verificar, e não como uma lista de itens a corrigir.
:::
