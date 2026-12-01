---
title: Atualizar o Gramps Web
description: Como atualizar uma instalação do Gramps Web baseada em Docker Compose para a versão mais recente.
---

Se você estiver usando um dos métodos de instalação baseados em Docker Compose, atualizar o Gramps Web para a versão mais recente é simples. Na pasta onde o seu `docker-compose.yml` está localizado, execute os seguintes comandos

```bash
docker compose pull
docker compose up -d
```

Para saltos de versão menores da [API do Gramps Web](https://github.com/gramps-project/gramps-web-api), isso é tudo o que é necessário. No entanto, acompanhe as [notas de versão da API do Gramps Web](https://github.com/gramps-project/gramps-web-api/releases), pois pode haver alterações incompatíveis que exigem atenção adicional ou mudanças na configuração.

Observe que a imagem Docker padrão `grampsweb:latest` sempre combina a versão mais recente da API com a versão mais recente do frontend. Se você quiser atualizar os dois componentes separadamente — o que é possível — será necessária uma configuração mais complexa do que a descrita aqui.
