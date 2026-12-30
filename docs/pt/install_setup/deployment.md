---
title: Implantando o Gramps Web com Docker
description: Guia passo a passo para hospedar o Gramps Web em seu próprio servidor com Docker Compose.
---

A opção mais conveniente para hospedar o Gramps Web em seu próprio servidor (ou servidor virtual) é usar o Docker Compose.

Presumiremos que o Docker e o Docker Compose já estejam instalados em seu sistema. Você pode usar Windows, Mac OS ou Linux como sistema host. As arquiteturas compatíveis incluem não apenas x86-64 (sistemas desktop), mas também sistemas ARM, como um Raspberry Pi, que pode servir como um servidor web de baixo custo, mas suficientemente potente.

:::note
Você não precisa instalar o Gramps no servidor, pois ele está contido na imagem do Docker.
:::

## Etapa 1: Configuração do Docker

Crie um novo arquivo no servidor chamado `docker-compose.yml` e insira o seguinte conteúdo: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Isso gerará seis volumes nomeados para garantir que todos os dados relevantes persistam ao reiniciar o contêiner.

:::note
Se você adaptar este arquivo ou usar uma plataforma de contêiner diferente, mantenha os três serviços: o servidor web, o worker do Celery e o Redis (ou Valkey).
O worker executa tarefas longas, como importações, indexação de pesquisa e relatórios, e precisa da mesma configuração e dos mesmos volumes que o servidor web.
Executar apenas o contêiner do servidor web não é compatível com ambientes de produção, e definir `CELERY_CONFIG` sem um worker em execução fará com que as tarefas fiquem presas na fila.
:::

Defina `GRAMPSWEB_BASE_URL` como o endereço pelo qual o Gramps Web será acessado, por exemplo, `https://gramps.mydomain.com`. Ele é usado para criar links em e-mails, como redefinições de senha. Para enviar e-mails, adicione também as configurações de e-mail descritas em [configuração](../configuration/).

:::caution
O procedimento acima disponibilizará a API na porta 80 da máquina host **sem proteção SSL/TLS**. Você pode usá-lo para testes locais, mas não o exponha diretamente à internet, pois isso é completamente inseguro!
:::

## Etapa 2: Proteja o acesso com SSL/TLS

A API web **deve** ser disponibilizada na internet pública por HTTPS. Há várias opções, por exemplo:

- Usar uma hospedagem Docker que inclua SSL/TLS automaticamente
- Usar um proxy reverso Nginx com um certificado Let's Encrypt

Consulte [Docker com Let's Encrypt](../lets_encrypt/) para saber como configurar a primeira opção.

Se você planeja usar o Gramps Web apenas em sua rede local, pode pular esta etapa.

## Etapa 3: Inicie o servidor

Execute

```
docker compose up -d
```

Na primeira execução, o aplicativo exibirá um assistente de primeira execução que permitirá que você

- Crie uma conta para o usuário proprietário (administrador)
- Importe uma árvore genealógica no formato Gramps XML (`.gramps`)

## Etapa 4: Carregue arquivos de mídia

Há várias opções para carregar arquivos de mídia.

- Ao usar arquivos armazenados no mesmo servidor que o Gramps Web, você pode montar um diretório no contêiner do Docker em vez de usar um volume nomeado, ou seja, `/home/server_user/gramps_media/:/app/media` em vez de `gramps_media:/app/media`, e carregar seus arquivos de mídia nesse local.
- Ao usar arquivos de mídia [hospedados no S3](../s3/), você pode usar o complemento S3 Media Uploader
- A opção provavelmente mais conveniente é usar o [Gramps Web Sync](../../administration/sync/).
