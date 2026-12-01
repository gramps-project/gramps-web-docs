---
title: Telemetria
description: Quais dados de telemetria anônimos um servidor Gramps Web envia, por quê e como desativá-los.
---

A partir da versão 3.2.0 da API do Gramps Web, o Gramps Web envia, por padrão, dados de telemetria totalmente anonimizados a cada 24 horas para um endpoint de análise controlado pela equipe do Gramps Web. Esta página contém informações sobre os dados de telemetria coletados, como eles são usados e como desativá-los, se desejado.

## Quais dados são coletados?

Os dados de telemetria são um pequeno payload JSON no seguinte formato:

```json
{
  "server_uuid": "c04325bfa7ae4578bcf134ec8fc046a7",
  "tree_uuid": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
  "timestamp": 1701234567,
}
```

Como você pode verificar [no código-fonte](https://github.com/gramps-project/gramps-web-api/blob/master/gramps_webapi/api/telemetry.py#L83-L87), os identificadores do servidor e da árvore são exclusivos para o servidor e a árvore, mas não contêm nenhuma informação pessoalmente identificável. O `timestamp` é o horário atual como um timestamp Unix

## Por que os dados são coletados?

O envio de um identificador exclusivo uma vez por dia permite que a equipe do Gramps Web acompanhe quantos servidores exclusivos estão executando o Gramps Web e quantas árvores exclusivas estão sendo usadas.

Isso é importante para entender o impacto sobre serviços externos usados pelo Gramps Web, como blocos de mapas.

## Como os dados são coletados?

Quando uma solicitação é feita ao seu servidor da API do Gramps Web, ele verifica se a telemetria foi enviada nas últimas 24 horas (verificando uma chave no cache local). Caso contrário, o payload acima é enviado a um endpoint que registra os dados.

O endpoint de registro é hospedado no Google Cloud Run e implantado diretamente a partir de um [repositório de código aberto](https://github.com/DavidMStraub/cloud-run-telemetry), portanto você pode inspecionar como os dados são processados.

## O que será feito com os dados?

Acima de tudo, nenhum dado além do payload anonimizado que poderia hipoteticamente ser coletado (como o endereço IP do servidor) será usado pela equipe do Gramps Web.

Os IDs anonimizados coletados e o timestamp serão agregados para produzir gráficos como:

- Número de instalações ativas do Gramps Web em função do tempo
- Número de árvores ativas do Gramps Web em função do tempo

Esses gráficos serão publicados no site de documentação do Gramps Web.

## Como desativar a telemetria?

Como os dados estatísticos são úteis para a equipe do Gramps Web e garantimos que nenhum dado pessoalmente identificável é enviado, **ficaríamos gratos se você não desativasse a telemetria!**

Ainda assim, o Gramps Web oferece controle total aos usuários, portanto você pode, é claro, optar por desativar o recurso se quiser.

Para fazer isso, basta definir a opção de configuração `DISABLE_TELEMETRY` como `True` (por exemplo, definindo a variável de ambiente `GRAMPSWEB_DISABLE_TELEMETRY` como `true` &ndash; consulte a [documentação de configuração](../configuration/) para obter detalhes).
