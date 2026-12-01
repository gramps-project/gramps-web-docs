---
title: 'Gramps Web 開発: 概要'
description: Gramps Web の 2 つのコンポーネント（Python バックエンドの Gramps Web API と JavaScript フロントエンド）の概要、およびそれらのバージョン管理方法です。
---

Gramps Web は、個別に開発されている 2 つのコンポーネントで構成されるウェブアプリケーションです。

- **Gramps Web API** は、Flask を基盤とする Python で記述された RESTful API です。ソースコードは [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/) でホストされています。Gramps Python ライブラリを直接利用して、データベースアクセスと系譜機能を管理します。Gramps Web のバックエンドとして機能します。開発ドキュメントについては、[Backend](../backend/) を参照してください。
- **Gramps Web Frontend** は、Gramps Web のフロントエンドとして機能する Javascript ウェブアプリケーションです。ソースコードは [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/) でホストされています。開発ドキュメントについては、[Frontend](../frontend/) を参照してください。

バージョン管理についての注意点です。Gramps Web API と Gramps Web フロントエンドは、それぞれ独立してバージョン管理されています。現時点では、「Gramps Web」&ndash; 統合されたアプリケーション全体 &ndash; に個別のバージョン番号はありません。両プロジェクトとも [SemVer](https://semver.org/) に準拠しています。

Python または Javascript の開発者でない場合でも Gramps Web に貢献したい場合は、[Contribute](../../contribute/contribute/) をご確認ください。
