---
title: Configuração do TrueNAS
description: Como instalar o Gramps Web como um aplicativo Docker Compose no TrueNAS Community Edition 25.04 ou posterior.
---

Este guia explica como configurar o Gramps Web no TrueNAS Community Edition 25.04.

:::caution
Este guia destina-se ao TrueNAS Community Edition 25.04 ou posterior, que introduziu um novo sistema de aplicativos baseado em Docker Compose. Ele não se aplica a versões anteriores do TrueNAS.
:::

## Pré-requisitos

- TrueNAS Community Edition 25.04 ou posterior
- Familiaridade básica com a interface web do TrueNAS
- Um dataset para armazenar os dados do Gramps Web

## Visão geral

O TrueNAS Community Edition 25.04 introduziu um novo sistema de aplicativos baseado em Docker Compose que substitui a abordagem anterior baseada em charts do Helm. Este guia mostrará como criar um aplicativo personalizado para o Gramps Web usando Docker Compose.

## Etapa 1: Preparar o armazenamento

1. Navegue até **Datasets** na interface web do TrueNAS
2. Crie um novo dataset para o Gramps Web (por exemplo, `grampsweb`). Anote o caminho completo para esse dataset, por exemplo, `/mnt/storage/grampsweb`, pois você precisará dele mais tarde.

Crie subdiretórios para os vários componentes:
- `users` - Banco de dados de usuários
- `database` - Arquivo(s) do banco de dados do Gramps
- `media` - Arquivos de mídia



## Etapa 2: Criar o aplicativo Docker Compose

1. Navegue até **Apps** na interface web do TrueNAS
2. Clique em **Discover Apps**
3. Pesquise por "Gramps Web" e clique nele
4. Clique em "Install"

Isso levará você à página de configuração do aplicativo.

## Etapa 3: Configurar o aplicativo

### Configuração do Gramps Web

- **Fuso horário:** Defina o seu fuso horário local (por exemplo, `Europe/Berlin`)
- **Senha do Redis:** Defina uma senha para o Redis. Ela será usada apenas internamente pelo aplicativo.
- **Desativar telemetria:** deixe esta caixa desmarcada – consulte [aqui para obter detalhes](../telemetry/).
- **Chave secreta:** é fundamental que você defina um valor forte e exclusivo. Consulte [configuração do servidor](../configuration/#existing-configuration-settings) para obter instruções sobre como gerar uma chave aleatória.
- **Variáveis de ambiente adicionais:** Você precisará definir todas as [opções de configuração](../configuration/) adicionais como variáveis de ambiente prefixadas com `GRAMPSWEB_`. Consulte atentamente a [documentação de configuração](../configuration/) – por exemplo, observe que os valores booleanos precisam ser definidos como `true` ou `false` (todos em letras minúsculas) no caso de variáveis de ambiente, um erro comum.

Defina **pelo menos** `GRAMPSWEB_BASE_URL` como a URL na qual sua instância do Gramps Web estará acessível – isso é necessário para o funcionamento adequado.

Você também pode configurar o e-mail nesta etapa, o que é necessário, por exemplo, para redefinições de senha. As variáveis de ambiente relevantes são:

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

Todas as configurações podem ser alteradas posteriormente clicando em "Edit" na interface de Apps do TrueNAS.


### Configuração do armazenamento

- **Armazenamento de usuários**: Selecione o caminho para o diretório `users` criado anteriormente.
- **Armazenamento do índice**: Você pode manter a configuração padrão "ixVolume (Dataset created automatically by the system)"
- **Armazenamento do cache de miniaturas**: Você pode manter a configuração padrão "ixVolume (Dataset created automatically by the system)"
- **Armazenamento do cache**: Você pode manter a configuração padrão "ixVolume (Dataset created automatically by the system)"
- **Armazenamento de mídia**: Selecione o caminho para o diretório `media` criado anteriormente.
- **Armazenamento do banco de dados do Gramps**: Selecione o caminho para o diretório `database` criado anteriormente.

### Configuração de recursos

Recomendamos alocar pelo menos 2 CPUs e 4096 MB de RAM para garantir um funcionamento adequado.


## Etapa 4: Acessar o Gramps Web

Depois que o aplicativo for implantado, você poderá acessar o Gramps Web clicando no botão "Web UI" na interface de Apps do TrueNAS. Você deverá ver o assistente de integração "Welcome to Gramps Web".

Se você quiser permitir que os usuários acessem sua interface do Gramps Web, **não** exponha o aplicativo diretamente à Internet; prossiga para a próxima etapa.


## Etapa 5: Configurar um proxy reverso

Para expor sua instância do Gramps Web aos usuários com segurança, é recomendável configurar um proxy reverso. Isso permite gerenciar certificados SSL/TLS e controlar o acesso.

A opção mais fácil é usar o aplicativo oficial Nginx Proxy Manager do TrueNAS. Pesquise o aplicativo na interface de Apps do TrueNAS e instale-o. Você pode manter todas as configurações padrão, mas recomendamos definir uma variável de ambiente adicional: `DISABLE_IPV6` com o valor `true` para evitar possíveis problemas relacionados ao IPv6.

Depois de implantado, abra a interface web do Nginx Proxy Manager e crie um novo host de proxy com as seguintes configurações:

- Esquema: `http`
- Nome do host / IP de encaminhamento: o nome do host do seu servidor TrueNAS (por exemplo, `truenas`)
- Porta de encaminhamento: a porta atribuída ao seu aplicativo Gramps Web (consulte a interface de Apps do TrueNAS para verificar a porta exata)
- Na aba "SSL", marque "Force SSL"
- Em "SSL Certificates", selecione "Add SSL Certificate" > "Let's Encrypt" para criar um novo certificado Let's Encrypt para o seu domínio.

Consulte a [documentação do Nginx Proxy Manager](https://nginxproxymanager.com/guide/) para obter mais detalhes sobre como configurar o roteador e obter certificados SSL.
