---
title: Gramps Web DigitalOcean 1-Click App
description: DigitalOcean 1-Click Appを使用してセルフホスト型Gramps Webインスタンスをデプロイする方法です。
---

[Gramps Webを自分でセットアップする](../deployment/)代わりに、[Gramps Web DigitalOcean 1-Click App](https://marketplace.digitalocean.com/apps/gramps-web?refcode=b1d13ebe86ac&action=deploy)を使用することもできます。DigitalOceanはGramps Webのデモ版をホストしています。

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOcean紹介バッジ" /></a>

セットアップ手順の一環として、DigitalOceanのアカウントを作成し、使用する「droplet」（仮想マシン）の有料プランを選択する必要があります。

これは現在、自分のハードウェアを使用せずに、SSLで保護された独自のセルフホスト型Gramps Webインスタンスをデプロイする最も簡単な方法と言えるでしょう。

:::note
DigitalOceanのホスティングサービスに料金を支払う必要があることに注意してください。Grampsオープンソースプロジェクトでは、有料サポートを提供していません。
:::

## 手順1：DigitalOceanアカウントを作成する

まだアカウントをお持ちでない場合は、[DigitalOcean](https://www.digitalocean.com/)でアカウントを作成してください。

## 手順2：dropletを作成する

- [Gramps Web 1-Click App](https://marketplace.digitalocean.com/apps/gramps-web?refcode=b1d13ebe86ac&action=deploy)に移動し、「Create Gramps Web Droplet」をクリックしてください。
- RAMが少なくとも2 GBあるプランを選択してください。
- dropletの認証を設定してください
- 「Create Droplet」をクリックしてください

## 手順3：ドメイン名を設定する

ドメイン名（またはサブドメイン）が必要です。ドメインを所有している場合は、dropletのIPアドレスを指すように設定してください。それ以外の場合は、[DuckDNS](https://www.duckdns.org/)などの無料サービスを使用できます。

## 手順4：dropletにログインする

dropletにSSH接続してください。「Welcome to the Gramps Web DigitalOcean 1-click app setup!」というメッセージが表示されるはずです。表示されない場合は、数分待ってから再度お試しください（インストールがまだ完了していない可能性があります）。

セットアップスクリプトによって、ドメイン名（例：`mygrampswebinstance.duckdns.org`）とメールアドレス（Let's Encrypt証明書に必要）の入力を求められます。必要に応じて、パスワードのリセットなど、Gramps Webがメール送信に使用するSMTP設定も入力できます。これを省略する場合は、SMTPホストを空のままにしてください。

これが完了したら、バックグラウンドでセットアップが完了するまで待ってください

## 手順5：Gramps Webを起動する

これで、ドメインのルートからGramps Webインスタンスにアクセスできるようになっているはずです。有効なSSL証明書が設定され、初回実行アシスタントが表示されます。

## 後から設定を変更する

セットアップスクリプトは、ベースURLとメール設定を、`GRAMPSWEB_`を接頭辞とする[設定オプション](../configuration/)としてファイル`/root/letsencrypt.env`に保存します。例：

```
GRAMPSWEB_EMAIL_HOST=smtp.example.com
GRAMPSWEB_EMAIL_PORT=587
GRAMPSWEB_EMAIL_USE_STARTTLS=true
```

設定を追加または変更するには、droplet上でこのファイルを編集し、次のコマンドで変更を適用してください。

```bash
cd /opt/grampsweb && docker compose up -d
```
