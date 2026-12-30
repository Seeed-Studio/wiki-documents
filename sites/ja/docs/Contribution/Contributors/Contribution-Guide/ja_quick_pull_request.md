---
description: 簡略化されたクイックガイド
title: クイックプルリクエスト
keywords:
  - コミュニティ
  - プロジェクト
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /quick_pull_request
last_update:
  date: 09/01/2024
  author: Matthew
createdAt: '2024-08-27'
updatedAt: '2024-09-01'
url: https://wiki.seeedstudio.com/ja/quick_pull_request/
---

### seeed-studio のファイルへの貢献をご検討いただき、ありがとうございます！

この簡略化された貢献手順では、ファイルのプルリクエストをすばやく作成できます（ウェブサイトをローカルにデプロイする必要はありません）。変更内容や追加するページをローカルで確認したい場合は、[こちら](/ja/full_steps_pull_request)をクリックしてください。


## オールインワンコード

Markdown ファイルと画像のみを追加する場合を想定します：

1. [Seeed Studio Wiki プラットフォームの GitHub リポジトリ](https://github.com/Seeed-Studio/wiki-documents/tree/docusaurus-version)にアクセスし、'wiki-documents' リポジトリを自分のアカウントに `fork` してください。

2. すべてのコードを一度にコピーしてコマンドを実行します（`{your repo}` をフォークしたリポジトリに置き換えてください）：

:::tip
例えば、GitHub のユーザー名が `MatthewJeffson` の場合、最初のコマンドは `git clone --no-checkout --depth 1 https://github.com/MatthewJeffson/wiki-documents.git` です。
:::

```bash
git clone --no-checkout --depth 1 https://github.com/YOUR_GITHUB_USERNAME/wiki-documents.git
cd wiki-documents
git sparse-checkout init --cone
git sparse-checkout set sites/en Contributor_Files
git switch docusaurus-version
git pull origin docusaurus-version
```

PC に「wiki-documents」というフォルダーが作成されます。

2. すべてのファイル（Markdown ファイルと画像）を「Contributor_Files」フォルダーに保存します：

<p style={{textAlign: 'center'}}><img src="http://files.seeedstudio.com/wiki/wiki-platform/contributor/files_stored.png" alt="pir" width={800} height="auto" /></p>

3. 次のコマンドを実行して、すべてのファイルを GitHub にプッシュします：

```
git add .
git commit -m "Add new document"
git push origin docusaurus-version
```

4. 自分のリポジトリで "Pull Request" をクリックすれば完了です。

<strong><font color={'8DC215'} size={"5"}>完了です！</font></strong>

## 自動チェックを含む手順ごとの説明

以下では、上記の手順を説明し、自動チェック用のコードを紹介します。

1. まず、次のコマンドを使用してリポジトリをクローンします：

   ```
   git clone --no-checkout --depth 1 https://github.com/Seeed-Studio/wiki-documents.git
   ```

   ここでは、2 つのオプションを使用します：
   - `--no-checkout`：ファイルをチェックアウトせず、リポジトリのメタデータのみを取得してクローンします。これにより、クローン処理が高速化されます。
   - `--depth 1`：履歴全体を取得せず、ファイルとメタデータの最新のコミットのみをクローンします。これにより、ダウンロードするデータ量がさらに削減されます。

2. クローン後、リポジトリのディレクトリに移動します：

   ```
   cd wiki-documents
   ```

3. 次に、Git のスパースチェックアウト機能を有効にします：

   ```
   git sparse-checkout init --cone
   ```

   スパースチェックアウトを使用すると、リポジトリ全体ではなく、一部のファイルのみをチェックアウトできます。`--cone` オプションは、より柔軟なパスマッチングをサポートするコーンモードを有効にします。

4. 次に、スパースチェックアウトのルールを設定します：

   ```
   git sparse-checkout set sites/en Contributor_Files
   ```

   このコマンドは、ドキュメントファイルと `sidebars.js` を含む英語版 Wiki サイトのディレクトリ（`sites/en/`）と、新しい貢献ファイルの保存に使用するルートレベルの `Contributor_Files/` ディレクトリをチェックアウトします。

5. スパースチェックアウトのルールを設定したら、必ず `docusaurus-version` ブランチに切り替えます：

   ```
   git switch docusaurus-version
   ```

   ドキュメントはこのブランチで開発・保守されているため、この手順が必要です。

6. 対象のブランチに切り替えたら、設定したファイルとディレクトリをプルします：

   ```
   git pull origin docusaurus-version
   ```

   このコマンドは、リモートリポジトリの `docusaurus-version` ブランチから `sites/en/` と `Contributor_Files/` の最新版をプルします。

7. これで、貢献者は新しい Markdown ファイルと関連する画像をルートレベルの `Contributor_Files` フォルダーに配置できます。この簡単な貢献ワークフローでは、`sidebars.js` を変更したり、ファイルを `sites/en/docs/` に直接配置したりする必要はありません。

8. 新しいドキュメントを追加したら、Lint Markdown ツールを使用して新しいファイルの構文をチェックします：

   ```
   npm install -g @lint-md/cli
   npx @lint-md/cli Contributor_Files/new-file.md
   ```

   新しいファイルに構文エラーや規約違反がある場合、Lint Markdown が指摘を表示します。貢献者はエラーメッセージがなくなるまで、指摘に基づいて修正できます。

9. よくある構文エラーの一部を自動的に修正したい場合は、`--fix` オプションを使用できます：

   ```
   npx @lint-md/cli Contributor_Files/new-file.md --fix
   ```

   このコマンドは、中国語と英語のテキスト間のスペースの欠落や三点リーダーの誤用など、よくある書式の問題を自動的に修正します。

10. 最後に、すべての修正が完了したら、変更をコミットしてリモートリポジトリにプッシュします：

    ```
    git add .
    git commit -m "Add new document"
    git push origin docusaurus-version
    ```

    これで、新しいドキュメントがリモートリポジトリの `docusaurus-version` ブランチに追加されました。

手順 8 と 9 で Lint Markdown ツールを使用することで、新しく追加されたドキュメントが規約に準拠していることを確認し、ドキュメント全体の品質と一貫性を向上させることができます。

この簡略化された貢献手順は、スパースチェックアウトと Lint Markdown の使用と合わせて、貢献者のワークフローを最適化し、より効率的で使いやすいものにします。
