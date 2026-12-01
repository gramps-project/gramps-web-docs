---
title: 'Desenvolvimento do Gramps Web: visão geral'
description: Visão geral dos dois componentes do Gramps Web – o backend Python Gramps Web API e o frontend JavaScript – e como eles são versionados.
---

O Gramps Web é uma aplicação web que consiste em dois componentes desenvolvidos separadamente:

- **Gramps Web API** é uma API RESTful escrita em Python e baseada no Flask. O código-fonte está hospedado em [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/). Ela gerencia o acesso ao banco de dados e as funções genealógicas diretamente, aproveitando a biblioteca Python do Gramps. Ela atua como o backend do Gramps Web. Para consultar a documentação de desenvolvimento, veja [Backend](../backend/).
- **Gramps Web Frontend** é uma aplicação web Javascript que atua como frontend do Gramps Web. O código-fonte está hospedado em [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/). Para consultar a documentação de desenvolvimento, veja [Frontend](../frontend/).

Uma observação sobre o versionamento: o Gramps Web API e o frontend do Gramps Web são versionados de forma independente. Atualmente, o "Gramps Web" &ndash; a aplicação combinada &ndash; não possui um número de versão separado. Ambos os projetos seguem o [SemVer](https://semver.org/).

Se você não é desenvolvedor Python ou Javascript, mas ainda assim gostaria de contribuir para o Gramps Web, consulte [Contribua](../../contribute/contribute/).
