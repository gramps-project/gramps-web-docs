---
title: Instalação / configuração do Gramps Web
description: 'Como escolher uma forma de obter o Gramps Web: inscrevendo-se em uma instância hospedada ou hospedando-o por conta própria em seu próprio hardware ou na nuvem.'
---

Esta seção trata da instalação e configuração do Gramps Web, bem como de outras opções para começar.

## Primeiros passos com o Gramps Web

O Gramps Web é um aplicativo web executado em um servidor e acessado por meio do navegador. Ele foi projetado para ser disponibilizado a usuários autenticados pela internet.

Se você quiser usar o Gramps Web para seus dados de pesquisa genealógica, deverá escolher uma das seguintes opções:

| Opção | Configuração técnica | Para quem é adequada |
|--------|-----------------|--------------|
| [Inscrever-se em uma instância hospedada](#sign-up-for-a-hosted-instance) | Nenhuma | Qualquer pessoa que queira começar imediatamente, sem executar um servidor |
| [Hospedar por conta própria na nuvem](#self-host-in-the-cloud) | Alguma | Usuários que querem seu próprio servidor, mas não seu próprio hardware |
| [Hospedar por conta própria em seu próprio hardware](#self-host-on-your-own-hardware) | Maior | Usuários familiarizados com Docker que querem máxima flexibilidade e controle |

Todas as opções executam o mesmo software de código aberto – não há uma edição paga.

:::tip
Um dos principais princípios do Gramps Web é manter os usuários no controle de seus próprios dados a qualquer momento, portanto, migrar dados de uma instância para outra é simples. Não se preocupe com ficar preso depois de escolher uma das opções!
:::

## Inscrever-se em uma instância hospedada

Uma instância hospedada do Gramps Web é a maneira mais fácil de começar a usar o Gramps Web, pois não é necessária nenhuma instalação ou configuração.
O provedor executa o servidor, instala atualizações e faz backups; você só precisa de um navegador.

As instâncias hospedadas do Gramps Web são oferecidas pela [Grampshub](https://www.grampshub.com), um serviço de hospedagem pago administrado por David Straub, o principal desenvolvedor do Gramps Web.
A Grampshub financia parte da infraestrutura do projeto e contribui para seu desenvolvimento; consulte [Como a Grampshub apoia o Gramps Web](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html).
A comunidade de código aberto do Gramps não se responsabiliza por seus serviços.

Se você usar uma opção hospedada para o Gramps Web, poderá ignorar o restante desta seção e ir diretamente para a seção de [Administração](../../administration/admin/).

## Hospedar por conta própria na nuvem

A maneira mais simples de executar o Gramps Web em seu próprio servidor na nuvem é usar uma imagem de nuvem pré-instalada, como nosso [aplicativo de 1 clique da DigitalOcean](../digital_ocean/).
Ele configura o servidor para você, mas você é responsável pelas atualizações e pelos backups.

Como alternativa, você pode alugar qualquer servidor virtual e instalar o Gramps Web com o Docker Compose, conforme descrito em [Implantar com Docker](../deployment/).

:::note
O Gramps Web é executado em um servidor próprio e não é compatível com ofertas comuns de "hospedagem compartilhada" para sites.
:::

## Hospedar por conta própria em seu próprio hardware

O Gramps Web é executado em qualquer computador capaz de executar o Docker, incluindo um Raspberry Pi em seu porão, pois também fornecemos imagens do Docker para a arquitetura ARM.
Você o instala com o Docker Compose e cuida por conta própria das atualizações, dos backups e de torná-lo acessível pela internet.

Consulte [Implantar com Docker](../deployment/) para obter instruções de configuração.
