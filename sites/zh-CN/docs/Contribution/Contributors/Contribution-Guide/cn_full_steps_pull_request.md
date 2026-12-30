---
description: 操作指南 - 快速精简版
title: 拉取请求完整步骤
keywords:
  - 贡献者
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /full_steps_pull_request
last_update:
  date: 09/01/2024
  author: Matthew
createdAt: '2023-03-02'
updatedAt: '2025-01-23'
url: https://wiki.seeedstudio.com/cn/full_steps_pull_request/
---

### 感谢您考虑为我们的 seeed-studio 文件做出贡献！

这个精简的贡献流程提供了通过拉取请求提交文件的完整步骤。如果您只想添加 Markdown 文件和图片，可以查看[此处](/cn/quick_pull_request)。


## 逐步将文件提交到仓库

### 前提条件：使用 `git clone` 克隆仓库并在本地部署网站

<strong><a href="/cn/Deploy_Page_Locally"><span><font color={'8DC215'} size={"4"}>点击此处，您可以在本地部署网站并查看更改！</font></span></a></strong>

### 1. 将您复刻的分支更新至最新状态

<div align="center"><img width={700} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/1.jpg" /></div>

### 2. 更新下载的文件

使用以下代码更新下载的文件。

```
git checkout docusaurus-version
git pull
```

### 3. 修改现有文件的内容

英文源文档存储在 `sites/en/docs/` 中。翻译后的文档存储在各自的语言目录中，包括 `sites/zh-CN/docs/`、`sites/ja/docs/`、`sites/es/docs/` 和 `sites/pt-BR/docs/`。为现有英文页面贡献更改时，请编辑 `sites/en/docs/` 下的对应文件。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/2.jpg" /></div>

:::note
您要修改的文件名通常是 URL 的最后一部分（以 Seeed Studio XIAO ESP32C3 为例）。
<div align="center"><img width={700} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/3.jpg" /></div>
:::

#### 如果您要添加文件

将所有添加的文件（Markdown 文件和图片）存储在 "Contributor_Files" 文件夹中：

<p style={{textAlign: 'center'}}><img src="http://files.seeedstudio.com/wiki/wiki-platform/contributor/files_stored.png" alt="pir" width={800} height="auto" /></p>


### 4. 在本地检查更改后的文件

完成更新后，您可以使用以下命令查看显示是否正常。

```
yarn start
```

注意：存储在根目录下 `Contributor_Files/` 文件夹中的文件是贡献暂存文件，不会自动包含在本地 Docusaurus 网站中。要预览新页面，请暂时将工作副本放在 `sites/en/docs/` 下的目标位置。在提交 `Contributor_Files/` 中的贡献包之前，请删除临时预览副本。

在编辑平台上：

![图片 4](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/4.jpg)

在本地页面上：

![图片 5](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/5.jpg)

### 5. 保存更改并推送到您复刻的 GitHub 仓库


如果一切正常，您可以使用以下命令将更改推送到您复刻的 GitHub 仓库。

```
git add "the files that you changed"
git commit -m "Update：I have updated ..."
git push
```

### 5. 向 Seeed Studio 仓库提交拉取请求

将更改推送到您的 GitHub 仓库后，页面上会自动出现一个提示栏。点击 "Compare & Pull Request" 按钮：

![图片 6](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/6.jpg)

向我们说明您所做的修改，然后点击 "create pull request" 按钮向我们提交请求。

![图片 7](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/7.jpg)

感谢您的贡献！