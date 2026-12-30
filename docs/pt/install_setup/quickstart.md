---
title: Experimente localmente
description: Como experimentar o Gramps Web no seu próprio computador com um único comando do Docker.
---

Para experimentar o Gramps Web no seu computador local (Linux, Mac ou Windows) sem interferir na sua instalação do Gramps Desktop, você pode usar o Docker com o seguinte comando:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Isso disponibilizará uma nova instância vazia do Gramps Web em [http://localhost:5055](http://localhost:5055), onde você poderá criar um usuário administrador e importar um arquivo XML do Gramps.

:::note
Esta configuração simples destina-se apenas a experimentar o Gramps Web e não é compatível com o uso em produção.
Como ela não permite executar tarefas longas em um processo separado, a importação de um arquivo XML grande do Gramps pode falhar devido a um tempo limite no assistente da primeira execução.
:::

Para usar arquivos de mídia do seu computador, você pode montar a pasta de mídia do Gramps no contêiner com

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Observe que isso não manterá as alterações feitas no banco de dados quando você reiniciar o contêiner. Para configurar corretamente o Gramps Web, continue lendo sobre [Implantação](../deployment/).
