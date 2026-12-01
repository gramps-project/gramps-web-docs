---
title: 使用 Let's Encrypt 和 Docker Compose 设置 HTTPS
description: 如何通过 Nginx 反向代理以及 Docker Compose 中自动生成的 Let's Encrypt 证书，通过 HTTPS 提供 Gramps Web 服务。
---

在公共互联网中提供服务时，Gramps Web **必须**使用 HTTPS 加密。

一个特别方便的选项是使用基于 Docker 的 Nginx 反向代理，并自动生成 Let's Encrypt 证书。您可以通过此 [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml) 实现这一点。
（需要将 [nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) 存储在同一目录中，以允许将大型媒体文件上传到 Gramps Web。）

请参阅 [acme-companion](https://github.com/nginx-proxy/acme-companion) 文档，了解如何设置您的域名。
