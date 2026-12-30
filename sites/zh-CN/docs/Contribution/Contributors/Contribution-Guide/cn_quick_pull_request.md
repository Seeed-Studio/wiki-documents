---
description: 操作指南 - 快速精简流程
title: 快速提交拉取请求
keywords:
  - 社区
  - 项目
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /quick_pull_request
last_update:
  date: 09/01/2024
  author: Matthew
createdAt: '2024-08-27'
updatedAt: '2024-09-01'
url: https://wiki.seeedstudio.com/cn/quick_pull_request/
---

### 感谢您考虑为我们的 seeed-studio 文件做出贡献！

这个精简的贡献流程可让您快速提交文件的拉取请求（无需在本地部署网站）。如果您想在本地检查更改或新增的页面，可以点击[此处](/cn/full_steps_pull_request)。


## 一体化代码

假设您只添加 Markdown 文件和图片：

1. 请访问 [Seeed Studio Wiki 平台的 GitHub 仓库](https://github.com/Seeed-Studio/wiki-documents/tree/docusaurus-version)，然后将 'wiki-documents' 仓库 `fork` 到您自己的账户下。

2. 一次性复制所有代码并运行命令（记得将 `{your repo}` 替换为您派生的仓库）：

:::tip
例如，如果我的 GitHub 用户名是 `MatthewJeffson`，我的第一条命令是：`git clone --no-checkout --depth 1 https://github.com/MatthewJeffson/wiki-documents.git`
:::

```bash
git clone --no-checkout --depth 1 https://github.com/YOUR_GITHUB_USERNAME/wiki-documents.git
cd wiki-documents
git sparse-checkout init --cone
git sparse-checkout set sites/en Contributor_Files
git switch docusaurus-version
git pull origin docusaurus-version
```

您的电脑上会出现一个名为 "wiki-documents" 的文件夹。

2. 将所有文件（Markdown 文件和图片）存放在 "Contributor_Files" 文件夹中：

<p style={{textAlign: 'center'}}><img src="http://files.seeedstudio.com/wiki/wiki-platform/contributor/files_stored.png" alt="pir" width={800} height="auto" /></p>

3. 运行以下命令，将所有文件推送到 GitHub：

```
git add .
git commit -m "Add new document"
git push origin docusaurus-version
```

4. 在您自己的仓库中点击 "Pull Request"，即可完成所有操作。

<strong><font color={'8DC215'} size={"5"}>完成！</font></strong>

## 包含自动检查的分步介绍

以下是上述流程的介绍，并提供自动检查代码。

1. 首先，使用以下命令克隆仓库：

   ```
   git clone --no-checkout --depth 1 https://github.com/Seeed-Studio/wiki-documents.git
   ```

   这里使用了两个选项：
   - `--no-checkout`：克隆仓库时不检出任何文件，仅获取仓库元数据。这可以加快克隆过程。
   - `--depth 1`：仅克隆最新提交的文件和元数据，不获取完整历史记录。这可以进一步减少下载的数据量。

2. 克隆完成后，进入仓库目录：

   ```
   cd wiki-documents
   ```

3. 接下来，启用 Git 的稀疏检出功能：

   ```
   git sparse-checkout init --cone
   ```

   稀疏检出允许仅检出仓库中的部分文件，而不是整个仓库。`--cone` 选项启用锥形模式，支持更灵活的路径匹配。

4. 然后，配置稀疏检出规则：

   ```
   git sparse-checkout set sites/en Contributor_Files
   ```

   此命令会检出英文 Wiki 站点目录（`sites/en/`），包括其文档文件和 `sidebars.js`，以及用于存放新贡献文件的根目录下的 `Contributor_Files/` 目录。

5. 配置稀疏检出规则后，请确保切换到 `docusaurus-version` 分支：

   ```
   git switch docusaurus-version
   ```

   这一步是必要的，因为文档是在此分支上开发和维护的。

6. 切换到目标分支后，拉取已配置的文件和目录：

   ```
   git pull origin docusaurus-version
   ```

   此命令从远程仓库的 `docusaurus-version` 分支拉取最新版本的 `sites/en/` 和 `Contributor_Files/`。

7. 现在，贡献者可以将新的 Markdown 文件及其相关图片放入根目录下的 `Contributor_Files` 文件夹。此快速贡献流程无需修改 `sidebars.js`，也无需将文件直接放入 `sites/en/docs/`。

8. 添加新文档后，使用 Lint Markdown 工具检查新文件的语法：

   ```
   npm install -g @lint-md/cli
   npx @lint-md/cli Contributor_Files/new-file.md
   ```

   如果新文件中存在语法错误或不符合规范的内容，Lint Markdown 会提供提示。贡献者可以根据提示进行修改，直到没有错误信息为止。

9. 如果贡献者想要自动修复一些常见的语法错误，可以使用 `--fix` 选项：

   ```
   npx @lint-md/cli Contributor_Files/new-file.md --fix
   ```

   此命令会自动修复一些常见的格式问题，例如中英文文本之间缺少空格、省略号使用不正确等。

10. 最后，完成所有修改后，贡献者可以提交更改并推送到远程仓库：

    ```
    git add .
    git commit -m "Add new document"
    git push origin docusaurus-version
    ```

    至此，新文档已成功添加到远程仓库的 `docusaurus-version` 分支。

通过在步骤 8 和 9 中使用 Lint Markdown 工具，我们可以确保新增文档符合规范，提高文档的整体质量和一致性。

这一精简的贡献流程结合稀疏检出和 Lint Markdown，优化了贡献者的工作流程，使其更加高效、易用。
