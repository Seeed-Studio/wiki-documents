---
description: 手順 - 簡単で効率的
title: プルリクエストの全手順
keywords:
  - コントリビューター
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /full_steps_pull_request
last_update:
  date: 09/01/2024
  author: Matthew
createdAt: '2023-03-02'
updatedAt: '2025-01-23'
url: https://wiki.seeedstudio.com/ja/full_steps_pull_request/
---

### seeed-studio のファイルへの貢献をご検討いただき、ありがとうございます！

この効率化された貢献プロセスでは、ファイルのプルリクエストを作成するための全手順を説明します。Markdown ファイルと画像を追加するだけの場合は、[こちら](/ja/quick_pull_request)をご確認ください。


## ファイルをリポジトリに送信する手順

### 前提条件：リポジトリを `git clone` し、ウェブサイトをローカルにデプロイする

<strong><a href="/ja/Deploy_Page_Locally"><span><font color={'8DC215'} size={"4"}>ここをクリックすると、ウェブサイトをローカルにデプロイして変更を確認できます！</font></span></a></strong>

### 1. フォークしたブランチを最新の状態にする

<div align="center"><img width={700} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/1.jpg" /></div>

### 2. ダウンロードしたファイルを更新する

以下のコードを使用して、ダウンロードしたファイルを更新します。

```
git checkout docusaurus-version
git pull
```

### 3. 既存のファイルの内容を変更する

英語の原文ドキュメントは `sites/en/docs/` に保存されています。翻訳されたドキュメントは、`sites/zh-CN/docs/`、`sites/ja/docs/`、`sites/es/docs/`、`sites/pt-BR/docs/` など、それぞれの言語ディレクトリに保存されています。既存の英語ページに変更を加える場合は、`sites/en/docs/` 内の対応するファイルを編集してください。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/2.jpg" /></div>

:::note
変更したいファイルの名前は、通常 URL の最後の部分です（Seeed Studio XIAO ESP32C3 を例にします）。
<div align="center"><img width={700} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/3.jpg" /></div>
:::

#### ファイルを追加する場合

追加するすべてのファイル（Markdown ファイルと画像）を "Contributor_Files" フォルダーに保存します：

<p style={{textAlign: 'center'}}><img src="http://files.seeedstudio.com/wiki/wiki-platform/contributor/files_stored.png" alt="pir" width={800} height="auto" /></p>


### 4. ローカルで変更したファイルを確認する

更新が完了したら、以下のコマンドを使用して正しく表示されるか確認できます。

```
yarn start
```

注：ルートレベルの `Contributor_Files/` フォルダーに保存されたファイルは、貢献用の一時ファイルであり、ローカルの Docusaurus ウェブサイトには自動的に含まれません。新しいページをプレビューするには、作業用コピーを `sites/en/docs/` 内の配置予定の場所に一時的に置いてください。`Contributor_Files/` 内の貢献パッケージを送信する前に、一時的なプレビュー用コピーを削除してください。

編集画面：

![画像4](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/4.jpg)

ローカルページ：

![画像5](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/5.jpg)

### 5. 変更を保存し、フォークした GitHub リポジトリにプッシュする


すべて問題なければ、以下のコマンドを使用して変更をフォークした GitHub リポジトリにプッシュできます。

```
git add "the files that you changed"
git commit -m "Update：I have updated ..."
git push
```

### 5. Seeed Studio リポジトリにプルリクエストを送信する

変更を GitHub リポジトリにプッシュすると、欄が自動的に表示されます。"Compare & Pull Request" ボタンをクリックします：

![画像6](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/6.jpg)

編集した内容を示し、"create pull request" ボタンをクリックして送信してください。

![画像7](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/7.jpg)

ご貢献ありがとうございます！