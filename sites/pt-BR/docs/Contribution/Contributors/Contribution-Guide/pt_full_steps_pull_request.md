---
description: Como fazer - Guia rápido e simplificado
title: Etapas completas para um pull request
keywords:
  - Colaborador
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /full_steps_pull_request
last_update:
  date: 09/01/2024
  author: Matthew
createdAt: '2023-03-02'
updatedAt: '2025-01-23'
url: https://wiki.seeedstudio.com/pt-br/full_steps_pull_request/
---

### Agradecemos por considerar contribuir com nossos arquivos do seeed-studio!

Este processo simplificado de contribuição apresenta todas as etapas para enviar os arquivos por meio de um pull request. Se você quiser apenas adicionar um arquivo Markdown e imagens, consulte [aqui](/pt-br/quick_pull_request).


## Passo a passo para enviar os arquivos ao repositório

### Pré-requisito: executar `git clone` no repositório e implantar os sites localmente

<strong><a href="/pt-br/Deploy_Page_Locally"><span><font color={'8DC215'} size={"4"}>Você pode implantar o site localmente e ver as alterações clicando aqui!</font></span></a></strong>

### 1. Atualize sua branch do fork

<div align="center"><img width={700} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/1.jpg" /></div>

### 2. Atualize os arquivos baixados

Use o código abaixo para atualizar os arquivos baixados.

```
git checkout docusaurus-version
git pull
```

### 3. Modifique o conteúdo dos arquivos existentes

Os documentos originais em inglês são armazenados em `sites/en/docs/`. Os documentos traduzidos são armazenados nos respectivos diretórios de idioma, incluindo `sites/zh-CN/docs/`, `sites/ja/docs/`, `sites/es/docs/` e `sites/pt-BR/docs/`. Ao contribuir com alterações em uma página existente em inglês, edite o arquivo correspondente em `sites/en/docs/`.

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/2.jpg" /></div>

:::note
O nome do arquivo que você deseja alterar geralmente é a última parte da URL (usando o Seeed Studio XIAO ESP32C3 como exemplo).
<div align="center"><img width={700} src="https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/3.jpg" /></div>
:::

#### Se você for adicionar arquivos

Armazene todos os arquivos adicionados (arquivos Markdown e imagens) na pasta "Contributor_Files":

<p style={{textAlign: 'center'}}><img src="http://files.seeedstudio.com/wiki/wiki-platform/contributor/files_stored.png" alt="pir" width={800} height="auto" /></p>


### 4. Verifique os arquivos alterados localmente

Depois de concluir a atualização, você pode usar o comando abaixo para verificar se tudo é exibido corretamente.

```
yarn start
```

Observação: os arquivos armazenados na pasta `Contributor_Files/` no diretório raiz são arquivos de preparação para contribuição e não são incluídos automaticamente no site local do Docusaurus. Para visualizar uma nova página, coloque temporariamente uma cópia funcional no local pretendido em `sites/en/docs/`. Remova a cópia temporária de visualização antes de enviar o pacote de contribuição em `Contributor_Files/`.

Na plataforma de edição:

![imagem4](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/4.jpg)

Na página local:

![imagem5](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/5.jpg)

### 5. Salve e envie as alterações para seu repositório fork no GitHub


Se tudo estiver correto, você pode usar o comando abaixo para enviar as alterações para seu repositório fork no GitHub.

```
git add "the files that you changed"
git commit -m "Update：I have updated ..."
git push
```

### 5. Envie um pull request para o repositório da Seeed Studio

Depois de enviar as alterações para seu repositório no GitHub, uma coluna aparecerá automaticamente. Clique no botão "Compare & Pull Request":

![imagem6](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/6.jpg)

Mostre o que você editou e clique no botão "create pull request" para nos enviar a solicitação.

![imagem7](https://files.seeedstudio.com/wiki/wiki-platform/contributor/PR_Guide/7.jpg)

Agradecemos suas contribuições!