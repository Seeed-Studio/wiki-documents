---
description: Como fazer - Processo rápido e simplificado
title: Pull Request rápido
keywords:
  - Comunidade
  - Projetos
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /quick_pull_request
last_update:
  date: 09/01/2024
  author: Matthew
createdAt: '2024-08-27'
updatedAt: '2024-09-01'
url: https://wiki.seeedstudio.com/pt-br/quick_pull_request/
---

### Obrigado por considerar contribuir com nossos arquivos da seeed-studio!

Este processo simplificado de contribuição permite enviar arquivos rapidamente por meio de um PR (sem precisar executar sites localmente). Se quiser verificar as alterações ou a página adicionada localmente, clique [aqui](/pt-br/full_steps_pull_request).


## Código TUDO EM UM

Imagine que você esteja adicionando apenas arquivos Markdown e imagens:

1. Acesse o [repositório da plataforma Wiki da Seeed Studio no GitHub](https://github.com/Seeed-Studio/wiki-documents/tree/docusaurus-version) e faça um `fork` do repositório 'wiki-documents' para sua conta.

2. Copie todo o código de uma vez e execute os comandos (lembre-se de substituir `{your repo}` pelo repositório do seu fork):

:::tip
Por exemplo, se meu nome de usuário no GitHub for `MatthewJeffson`, meu primeiro comando será: `git clone --no-checkout --depth 1 https://github.com/MatthewJeffson/wiki-documents.git`
:::

```bash
git clone --no-checkout --depth 1 https://github.com/YOUR_GITHUB_USERNAME/wiki-documents.git
cd wiki-documents
git sparse-checkout init --cone
git sparse-checkout set sites/en Contributor_Files
git switch docusaurus-version
git pull origin docusaurus-version
```

Uma pasta chamada "wiki-documents" será criada no seu computador.

2. Armazene todos os arquivos (os arquivos Markdown e as imagens) na pasta "Contributor_Files":

<p style={{textAlign: 'center'}}><img src="http://files.seeedstudio.com/wiki/wiki-platform/contributor/files_stored.png" alt="pir" width={800} height="auto" /></p>

3. Envie todos os arquivos para o GitHub executando estes comandos:

```
git add .
git commit -m "Add new document"
git push origin docusaurus-version
```

4. Clique em "Pull Request" no seu repositório e pronto.

<strong><font color={'8DC215'} size={"5"}>Concluído!</font></strong>

## Introdução PASSO A PASSO com verificação automática

A seguir, apresentamos uma explicação do processo acima e os códigos de verificação automática.

1. Primeiro, clone o repositório usando o seguinte comando:

   ```
   git clone --no-checkout --depth 1 https://github.com/Seeed-Studio/wiki-documents.git
   ```

   Aqui, usamos duas opções:
   - `--no-checkout`: Clona o repositório sem fazer checkout de nenhum arquivo, buscando apenas os metadados do repositório. Isso acelera o processo de clonagem.
   - `--depth 1`: Clona apenas o commit mais recente dos arquivos e metadados, sem buscar todo o histórico. Isso reduz ainda mais a quantidade de dados baixados.

2. Após a clonagem, acesse o diretório do repositório:

   ```
   cd wiki-documents
   ```

3. Em seguida, ative o recurso de checkout esparso do Git:

   ```
   git sparse-checkout init --cone
   ```

   O checkout esparso permite fazer checkout apenas de um subconjunto de arquivos, em vez de todo o repositório. A opção `--cone` ativa o modo de cone, que oferece suporte a uma correspondência de caminhos mais flexível.

4. Em seguida, configure as regras de checkout esparso:

   ```
   git sparse-checkout set sites/en Contributor_Files
   ```

   Este comando faz checkout do diretório do site Wiki em inglês (`sites/en/`), incluindo seus arquivos de documentação e `sidebars.js`, bem como do diretório `Contributor_Files/` na raiz, usado para armazenar novos arquivos de contribuição.

5. Após configurar as regras de checkout esparso, certifique-se de mudar para a branch `docusaurus-version`:

   ```
   git switch docusaurus-version
   ```

   Esta etapa é necessária porque a documentação é desenvolvida e mantida nessa branch.

6. Após mudar para a branch de destino, obtenha os arquivos e diretórios configurados:

   ```
   git pull origin docusaurus-version
   ```

   Este comando obtém a versão mais recente de `sites/en/` e `Contributor_Files/` da branch `docusaurus-version` do repositório remoto.

7. Agora, os colaboradores podem colocar novos arquivos Markdown e suas imagens relacionadas na pasta `Contributor_Files` na raiz. Este fluxo rápido de contribuição não exige modificar `sidebars.js` nem colocar arquivos diretamente em `sites/en/docs/`.

8. Após adicionar novos documentos, use a ferramenta Lint Markdown para verificar a sintaxe dos novos arquivos:

   ```
   npm install -g @lint-md/cli
   npx @lint-md/cli Contributor_Files/new-file.md
   ```

   Se houver erros de sintaxe ou violações das convenções nos novos arquivos, o Lint Markdown exibirá avisos. Os colaboradores podem fazer alterações com base nos avisos até que não haja mais mensagens de erro.

9. Se os colaboradores quiserem corrigir automaticamente alguns erros comuns de sintaxe, poderão usar a opção `--fix`:

   ```
   npx @lint-md/cli Contributor_Files/new-file.md --fix
   ```

   Este comando corrigirá automaticamente alguns problemas comuns de formatação, como a falta de espaços entre textos em chinês e inglês, o uso incorreto de reticências etc.

10. Por fim, após concluir todas as alterações, os colaboradores podem criar um commit e enviá-lo ao repositório remoto:

    ```
    git add .
    git commit -m "Add new document"
    git push origin docusaurus-version
    ```

    Com isso, o novo documento é adicionado com sucesso à branch `docusaurus-version` do repositório remoto.

Ao usar a ferramenta Lint Markdown nas etapas 8 e 9, podemos garantir que os documentos recém-adicionados sigam as convenções, melhorando a qualidade geral e a consistência da documentação.

Este processo simplificado de contribuição, juntamente com o uso de checkout esparso e Lint Markdown, otimiza o fluxo de trabalho dos colaboradores, tornando-o mais eficiente e fácil de usar.
