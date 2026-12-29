---
description: 'Capítulo 14 do Curso para Iniciantes em IA Física da Seeed — estrutura do dataset e inspeção de qualidade: o que é realmente armazenado em disco, os quatro padrões de qualidade, reprodução e inspeção de imagens, e o que fazer quando problemas são encontrados.'
title: Capítulo 14 - Estrutura do Dataset e Inspeção de Qualidade
hide_title: true
keywords:
  - reBot
  - LeRobot
  - Dataset
  - Inspeção de Qualidade
  - Parquet
  - Curso
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_14
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-19
  author: ZhuYaoHui
createdAt: '2026-09-19'
updatedAt: '2026-09-28'
url: https://wiki.seeedstudio.com/pt-br/robotics/rebot_physical_ai_course_chapter_14/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Estágio 3 · Capítulo 14</span>
    <h1>Estrutura do conjunto de dados e inspeção de qualidade</h1>
    <p>Inspecione os arquivos do conjunto de dados e reproduza imagens e ações para decidir quando excluir, complementar ou regravar os dados.</p>
    <div className="hero-actions">
      <a href="#overview">Visão geral do capítulo</a>
      <a href="#inspection">Reprodução e inspeção</a>
    </div>
  </div>
</section>

<a id="overview"></a>
<a id="structure"></a>

## 14.1 Estrutura do Dataset: O Que é Realmente Armazenado em Disco

O dataset gravado no Capítulo 13, `seeed_rebot_b601_rs/test`, fica assim em disco:

```text
~/.cache/huggingface/lerobot/seeed_rebot_b601_rs/test/
├── data/
│   └── chunk-000/
│       └── file-000.parquet          ← All numeric frames (state / action / timestamps)
├── videos/
│   ├── observation.images.front/
│   │   └── chunk-000/
│   │       └── file-000.mp4          ← Overhead camera: 50 videos concatenated
│   └── observation.images.wrist/
│       └── chunk-000/
│           └── file-000.mp4          ← Wrist camera: same
└── meta/
    ├── info.json                     ← Info: version, fps, total frames, feature definitions
    ├── stats.json                    ← Stats: mean/variance/extremes per feature
    ├── tasks.parquet                 ← Task description table
    └── episodes/
        └── chunk-000/
            └── file-000.parquet      ← Profile card for each Episode
```

**Três formatos de armazenamento, cada um para um tipo de dado:**

| Formato | O que armazena | Por quê |
| :--- | :--- | :--- |
| Vídeo MP4 | Todos os frames de imagem de ambas as câmeras | Imagens ocupam >90% do tamanho do dataset; compressão de vídeo economiza de 1 a 2 ordens de magnitude em relação a imagens por frame. |
| Tabela Parquet | Valores numéricos por frame: estado, ação, timestamps, índices | Armazenamento colunar; ler "todos os valores da junta 3" não exige carregar o arquivo inteiro. |
| Metainfo | Definições de estrutura, estatísticas, tarefas, índice de episódios | Carregadores e programas de treinamento leem isto primeiro para saber como interpretar os outros dois. |

<a id="quality"></a>

## 14.2 O Que Conta Como Dados "Bons": Quatro Padrões de Qualidade

Para julgar se um dataset está pronto para treinamento, observe quatro dimensões:

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-14/ch14-01.png" alt="Quatro padrões de qualidade" />
</div>

<a id="inspection"></a>

## 14.3 Reprodução e Inspeção de Imagens

Para reprodução de visualização use `lerobot-dataset-viz`; para reprodução em robô real use `lerobot-replay`. Para reprodução em robô real, use **Episódio 0, um no meio e o último**: o primeiro verifica a correção do fluxo de trabalho, o do meio verifica deriva de estado, o último revela mais facilmente queda de qualidade relacionada à fadiga.

Durante a reprodução, verifique com base nestes critérios:

- Ambos os feeds de câmera presentes; sem telas pretas, artefatos ou streams congelados.
- Imagens nítidas e bem expostas; bloco e garra sempre visíveis.
- Ações sincronizadas com as imagens: no momento em que a garra fecha, ela deve estar tocando o bloco.
- Começa na pose inicial padrão, termina satisfazendo as condições de término.

## 14.4 O Que Fazer Quando Problemas São Encontrados

<a id="fix"></a>

## 14.4 O Que Fazer Quando Problemas São Encontrados: Excluir, Complementar ou Regravar Todo o Conjunto

Três caminhos quando problemas são encontrados:

- **Alguns poucos Episódios ruins** (por exemplo, Episódios 3 e 17 estão borrados) → exclua esses 2, depois grave mais 2.
- **Problemas em todo o lote** (por exemplo, metade tem iluminação diferente, o lote inteiro tem dessincronização de áudio e vídeo) → não faça remendos, regrave todo o conjunto. Um dataset remendado prejudica mais o modelo do que ter menos dados.

Dois fatos sobre exclusão: após a exclusão, a ferramenta **reconstrói** automaticamente o dataset — os episódios são renumerados de forma consecutiva, `stats.json` é recalculado; você não precisa corrigir nada manualmente. Seja excluindo ou complementando, a ferramenta regenera os metadados.

</div>
