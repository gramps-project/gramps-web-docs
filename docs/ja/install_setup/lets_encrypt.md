---
title: Let's Encrypt と Docker Compose を使用した HTTPS の設定
description: Nginx リバースプロキシと Docker Compose で、自動生成された Let's Encrypt 証明書を使用して Gramps Web を HTTPS 経由で提供する方法です。
---

パブリックインターネット上に公開する場合、Gramps Web では **HTTPS 暗号化が必須です**。

特に便利な方法は、Let's Encrypt 証明書の生成を自動化した Docker 化 Nginx リバースプロキシを使用することです。これは、この [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml) を使用して実現できます。
（大きなメディアファイルを Gramps Web にアップロードできるようにするには、[nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) を同じディレクトリに保存する必要があります。）

ドメインの設定方法については、[acme-companion](https://github.com/nginx-proxy/acme-companion) のドキュメントを参照してください。
