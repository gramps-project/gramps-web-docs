---
title: フロントエンド開発環境のセットアップ
description: Gramps Web フロントエンドの開発環境をセットアップし、開発サーバーを実行する方法です。
---

このページでは、フロントエンド開発を始めるために必要な手順について説明します。 

## 前提条件

推奨される開発環境では、devcontainer とともに Visual Studio Code を使用します。この方法では、必要なすべてのツールがそろった、事前構成済みの開発環境が作成されます。

必要な前提条件については、[バックエンド開発環境のセットアップ](../../backend/setup/#prerequisites)を参照してください。

## はじめに

1. [Gramps Web フロントエンドのリポジトリ](https://github.com/gramps-project/gramps-web)を開き、「fork」をクリックします
2. Git を使用して、フォークしたリポジトリをローカルマシンにクローンします
3. クローンしたリポジトリを Visual Studio Code で開きます。プロンプトが表示されたら「Reopen in Container」を選択するか、コマンドパレット（Ctrl+Shift+P または Cmd+Shift+P）を手動で開き、「Dev Containers: Rebuild and Reopen in Container」を選択します。
4. dev container のビルドと起動が完了するまで待ちます。特に初回は、数分かかる場合があります。


## フロントエンド開発サーバーの実行

フロントエンド開発サーバーを実行し、ブラウザーで変更の影響をプレビューするには、dev container で事前定義されたタスクを使用できます。

そのためには、まず [Gramps Web API バックエンド](../../backend/setup/#tasks)のインスタンスを起動する必要があります。これを行う最も簡単な方法は、バックエンドの dev container を使用し、別の VS Code ウィンドウで[「Serve Web API」タスクを実行する](../../backend/setup/#tasks)ことです。

バックエンドが実行されたら、コマンドパレット（Ctrl+Shift+P または Cmd+Shift+P）から「Tasks: Run Task」を選択し、続いて「Serve Gramps Web frontend」を選択すると、フロントエンド開発サーバーを実行できます。

これにより、ポート 8001 でフロントエンド開発サーバーが起動します。ブラウザーで `http://localhost:8001` にアクセスできます。フロントエンドのコードを変更するとブラウザーが自動的に再読み込みされるため、変更の影響をすぐに確認できます。
