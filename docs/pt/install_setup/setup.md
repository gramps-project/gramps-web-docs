---
title: Instalação / Configuração do Gramps Web
description: 'Como escolher uma maneira de obter o Gramps Web: auto-hospedagem no seu próprio hardware ou na nuvem, ou inscrição em uma instância hospedada.'
---

Esta seção trata da instalação e configuração do Gramps Web, bem como de outras opções para começar.

## Primeiros passos com o Gramps Web

O Gramps Web é um aplicativo web executado em um servidor e acessado por meio do navegador. Ele foi projetado para ser disponibilizado a usuários autenticados via internet.

Se você quiser usar o Gramps Web para seus dados de pesquisa genealógica, deverá escolher uma das seguintes opções:

1. Fazer a auto-hospedagem no seu próprio hardware
2. Fazer a auto-hospedagem na nuvem
3. Inscrever-se em uma instância hospedada

Embora a primeira opção ofereça flexibilidade e controle máximos, ela também pode ser tecnicamente desafiadora.

:::tip
Um dos principais princípios do Gramps Web é manter os usuários no controle dos próprios dados a qualquer momento, portanto, migrar dados de uma instância para outra é simples. Não se preocupe com ficar preso depois de escolher uma das opções!
:::

## Fazer a auto-hospedagem no seu próprio hardware

A maneira mais conveniente de fazer a auto-hospedagem do Gramps Web é por meio do Docker Compose. Também fornecemos imagens Docker para a arquitetura ARM, para que você possa executar o Gramps Web em um Raspberry Pi no seu porão.

Consulte [Implantar com Docker](../deployment/) para obter instruções de configuração.


## Fazer a auto-hospedagem na nuvem

Instalar o Gramps Web pode ser mais desafiador do que instalar outros aplicativos web simples e não é compatível com provedores comuns de “hospedagem compartilhada”. Você pode contratar um servidor virtual e instalar o Gramps Web [manualmente](../deployment/).

Uma opção mais simples é usar uma imagem de nuvem pré-instalada. Um exemplo é o nosso [aplicativo de 1 clique da DigitalOcean](../digital_ocean/).

## Inscrever-se em uma instância hospedada

Um Gramps Web hospedado é a maneira mais fácil de começar a usar o Gramps Web, pois nenhuma instalação ou configuração é necessária.

Aqui está uma lista de provedores de hospedagem dedicados para o Gramps Web (a comunidade de código aberto do Gramps não se responsabiliza pelos serviços deles):

- Grampshub ([www.grampshub.com](https://www.grampshub.com)), oferecido por um dos principais colaboradores do Gramps Web

Se você usar uma opção hospedada para o Gramps Web, poderá ignorar o restante desta seção e ir diretamente para a seção [Administração](../../administration/admin/).
