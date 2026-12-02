---
description: "Gerencie conjuntos de dados gravados com o Seeed SO-101. Encontre comandos e exemplos do LeRobot para excluir episódios, dividir, mesclar, converter e visualizar conjuntos de dados."
title: "Ferramentas de conjuntos de dados LeRobot para Seeed SO-101"
keywords: ["Seeed SO-101","ferramentas de conjuntos de dados lerobot SO-101","LeRobot","Hugging Face","Braço","Robótica"]
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /lerobot_dataset_tool
sku: E24122002, 114993609, 114993608, 108090023, 108090003, 101090141, 101090142, 114090081,114090080,100049805,100038899,100028196
last_update:
  date: 2/11/2026
  author: ZhangJiaQuan
translation:
  skip: [zh-CN]
createdAt: '2026-03-02'
updatedAt: '2026-11-24'
url: https://wiki.seeedstudio.com/pt-br/lerobot_dataset_tool/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Ferramentas de conjuntos de dados LeRobot para Seeed SO-101

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-ARM100 and SO-ARM101 robotic arm kits"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira o kit SO-ARM101</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

## Visão geral

Use `lerobot-edit-dataset` para editar conjuntos de dados e `lerobot-dataset-viz` para visualizar episódios localmente.

Para gravar um conjunto de dados primeiro, consulte [Primeiros passos com SO-ARM100 e SO-ARM101](/pt-br/lerobot_so100m_new/).

Os exemplos seguem a [implementação da ferramenta de conjuntos de dados Seeed LeRobot](https://github.com/Seeed-Projects/lerobot/blob/d490e472a5d1a207cfe0255caaaf74b6d66e4656/src/lerobot/scripts/lerobot_edit_dataset.py). Outras versões podem usar opções diferentes.

<div className="wiki-responsive-table" role="group" aria-label="Task, Purpose" tabIndex={0}>

| Tarefa | Finalidade |
| --- | --- |
| [Excluir episódios](#excluir-episódios) | Remover episódios por índice. |
| [Dividir um conjunto de dados](#dividir-um-conjunto-de-dados) | Dividir dados por fração ou índice de episódio. |
| [Mesclar conjuntos de dados](#mesclar-conjuntos-de-dados) | Combinar vários conjuntos de dados em um novo conjunto. |
| [Remover recursos](#remover-recursos) | Remover recursos selecionados, como imagens de uma câmera. |
| [Converter em vídeo](#converter-em-vídeo) | Codificar quadros de imagem como vídeo e, opcionalmente, enviar o resultado ao Hugging Face Hub. |
| [Visualizar um conjunto de dados online](#visualizar-um-conjunto-de-dados-online) | Visualizar um conjunto de dados enviado no navegador. |
| [Visualizar um conjunto de dados localmente](#visualizar-um-conjunto-de-dados-localmente) | Usar o visualizador de linha de comando com um conjunto de dados do Hub ou local. |

</div>

## Ferramentas de conjuntos de dados Seeed SO-101: migrar da v2.1 para a v3.0

O LeRobot fornece o script `convert_dataset_v21_to_v30` para migrar um conjunto de dados existente da v2.1 para o formato v3.0. O script agrega arquivos Parquet e MP4 de cada episódio em fragmentos maiores e grava os deslocamentos e metadados dos episódios.

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Identifique o conjunto de dados e o ID do repositório</h4>
    <p className="rebot-step-label">Etapa 1</p>

Confirme o ID do repositório do conjunto de dados no Hugging Face Hub no formato `<HF_USER/DATASET_ID>` e confirme que o conjunto de dados usa o formato v2.1.

</div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Execute o comando de migração</h4>
    <p className="rebot-step-label">Etapa 2</p>

Execute o comando a seguir em um ambiente com o LeRobot instalado para converter o conjunto de dados v2.1 hospedado no Hub para a v3.0:

```bash
python -m lerobot.scripts.convert_dataset_v21_to_v30 --repo-id=<HF_USER/DATASET_ID>
```

</div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>Verifique os arquivos migrados</h4>
    <p className="rebot-step-label">Etapa 3</p>

Após a conversão, verifique se fragmentos agregados como `file-000.parquet` e `file-000.mp4` aparecem no diretório do conjunto de dados e confirme que `meta/episodes/*` foi atualizado para arquivos Parquet divididos em blocos, contendo durações, tarefas e deslocamentos de bytes/quadros de cada episódio.

</div>
</section>

</div>

<details className="rebot-demo-details">

<summary>Visualizar a organização dos arquivos e metadados</summary>

<div className="wiki-responsive-table" role="group" aria-label="Before migration (v2.1), After migration (v3.0)" tabIndex={0}>

| Antes da migração (v2.1) | Após a migração (v3.0) |
| --- | --- |
| Arquivos Parquet por episódio (`episode_000000.parquet`, `episode_000001.parquet`, …) | Fragmentos Parquet agregados (`file-000.parquet`, …) |
| Arquivos MP4 por episódio (`episode_000000.mp4`, `episode_000001.mp4`, …) | Fragmentos MP4 agregados (`file-000.mp4`, …) |
| Caminho existente dos metadados dos episódios `meta/episodes/*` | Atualizado para arquivos Parquet divididos em blocos, contendo durações, tarefas e deslocamentos de bytes/quadros de cada episódio |

</div>

</details>

## Excluir episódios

Aqui, um episódio é uma gravação completa de uma ação do robô.

<span id="command-1-delete-specific-episodes-in-a-dataset" aria-hidden="true" />
<span id="command-2-delete-episodes-and-save-as-a-new-dataset-preserve-the-original" aria-hidden="true" />

<Tabs defaultValue="new-dataset">
<TabItem value="new-dataset" label="Salvar como um novo conjunto de dados">

Defina `--new_repo_id` para salvar o resultado mantendo o conjunto de dados original. Este exemplo remove os episódios 0, 2 e 5.

```bash
# Delete episodes and save to a new dataset (preserves original dataset)
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --new_repo_id lerobot/pusht_after_deletion \
    --operation.type delete_episodes \
    --operation.episode_indices "[0, 2, 5]"
```

</TabItem>
<TabItem value="in-place" label="Modificar o original">

:::caution
Este comando modifica o conjunto de dados original. Verifique primeiro o ID do conjunto de dados e os índices dos episódios. Selecione **Salvar como um novo conjunto de dados** para manter os dados originais.
:::

```bash
# Delete episodes 0, 2, and 5 (modifies original dataset)
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type delete_episodes \
    --operation.episode_indices "[0, 2, 5]"
```

</TabItem>
</Tabs>

<div className="wiki-responsive-table" role="group" aria-label="Option, Purpose" tabIndex={0}>

| Opção | Finalidade |
| --- | --- |
| `--repo_id` | ID do conjunto de dados de entrada, como `lerobot/pusht`. |
| `--new_repo_id` | ID do novo conjunto de dados ao salvar uma cópia. |
| `--operation.episode_indices` | Lista de índices dos episódios a excluir. |

</div>

## Dividir um conjunto de dados

<span id="command-1-split-by-fractions" aria-hidden="true" />
<span id="command-2-split-by-explicit-episode-indices" aria-hidden="true" />

<Tabs defaultValue="fractions">
<TabItem value="fractions" label="Dividir por fração">

Este exemplo aloca cerca de 80%, 10% e 10% dos episódios aos conjuntos de treinamento, teste e validação.

```bash
# Split by fractions (e.g. 80% train, 10% test, 10% val)
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type split \
    --operation.splits '{"train": 0.8, "test": 0.1, "val": 0.1}'
```

</TabItem>
<TabItem value="indices" label="Dividir por índice de episódio">

Este exemplo coloca os episódios 0–3 em `task1` e os episódios 4–5 em `task2`.

```bash
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type split \
    --operation.splits '{"task1": [0, 1, 2, 3], "task2": [4, 5]}'
```

</TabItem>
</Tabs>

Cada divisão acrescenta seu nome ao ID de entrada, por exemplo, `lerobot/pusht_train`. Esses exemplos salvam os resultados localmente. O envio requer `--push_to_hub true`.

## Mesclar conjuntos de dados

```bash
lerobot-edit-dataset \
    --new_repo_id lerobot/pusht_merged \
    --operation.type merge \
    --operation.repo_ids "['lerobot/pusht_train', 'lerobot/pusht_val']"
```

<div className="wiki-responsive-table" role="group" aria-label="Option, Example value, Purpose" tabIndex={0}>

| Opção | Valor de exemplo | Finalidade |
| --- | --- | --- |
| `--new_repo_id` | `lerobot/pusht_merged` | ID do novo conjunto de dados mesclado. |
| `--operation.type` | `merge` | Mesclar conjuntos de dados. |
| `--operation.repo_ids` | `"['lerobot/pusht_train', 'lerobot/pusht_val']"` | IDs dos conjuntos de dados de origem a mesclar. |

</div>

## Remover recursos

Se você precisar apenas das imagens da câmera do pulso, poderá remover o recurso da câmera superior. Este exemplo remove `observation.images.top` do conjunto de dados.

```bash
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type remove_feature \
    --operation.feature_names "['observation.images.top']"
```

## Converter em vídeo

Codifique quadros de imagem em vídeo em um novo conjunto de dados. Isso pode reduzir o uso de armazenamento e melhorar o desempenho de leitura.

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Escolha uma saída</h4>
<p className="rebot-step-label">Etapa 1</p>

<Tabs defaultValue="local-folder">
<TabItem value="local-folder" label="Salvar em uma pasta local">

Defina o diretório de saída com `--new_root`. O resultado permanece local.

```bash
# Local-only: Save to a custom output directory (no hub push)
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --new_root /path/to/output/pusht_video
```

</TabItem>
<TabItem value="new-id" label="Usar um novo ID de conjunto de dados">

Defina o ID do conjunto de dados resultante com `--new_repo_id`. Os arquivos permanecem locais.

```bash
# Save with new repo_id (local storage)
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --new_repo_id lerobot/pusht_video \
    --operation.type convert_image_to_video
```

</TabItem>
<TabItem value="hub" label="Converter e enviar ao Hub">

Confirme que você tem acesso de gravação ao repositório de destino. `--push_to_hub true` envia o resultado após a conversão.

```bash
# Convert and push to Hugging Face Hub
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --new_repo_id lerobot/pusht_video \
    --operation.type convert_image_to_video \
    --push_to_hub true
```

</TabItem>
</Tabs>

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Verifique o resultado</h4>
<p className="rebot-step-label">Etapa 2</p>

Verifique os arquivos MP4 da câmera no diretório de saída `videos/` e confirme se os episódios, as estatísticas e as definições de tarefas ainda estão presentes. Os arquivos `.parquet` contêm metadados, enquanto os quadros de imagem são armazenados nos vídeos.

</div>
</section>

</div>

### Opções de conversão que podem ser combinadas

Use as opções a seguir com as configurações de saída, conforme necessário.

#### Personalizar a codificação

```bash
# Convert with custom video codec and quality settings
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --new_root outputs/pusht_video \
    --operation.rgb_encoder.vcodec libsvtav1 \
    --operation.rgb_encoder.pix_fmt yuv420p \
    --operation.rgb_encoder.g 2 \
    --operation.rgb_encoder.crf 30
```

#### Definir processos paralelos

```bash
# Convert with multiple workers for parallel processing
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --new_root outputs/pusht_video \
    --operation.num_workers 8
```

#### Limitar o tamanho do lote

```bash
# For memory-constrained systems, users can now specify limits:
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --operation.max_episodes_per_batch 50 \
    --operation.max_frames_per_batch 10000
```

<div className="wiki-responsive-table" role="group" aria-label="Option, Purpose" tabIndex={0}>

| Opção | Finalidade |
| --- | --- |
| `--new_root` | Diretório de saída local personalizado. |
| `--operation.rgb_encoder.vcodec` | Codec de vídeo RGB, como `h264`, `hevc` ou `libsvtav1`. |
| `--operation.rgb_encoder.pix_fmt` | Formato de pixel do vídeo RGB, como `yuv420p`. |
| `--operation.rgb_encoder.g` | Intervalo entre quadros-chave. |
| `--operation.rgb_encoder.crf` | Configuração de qualidade da codificação. Valores menores geralmente aumentam a qualidade e o tamanho do arquivo. |
| `--operation.rgb_encoder.fast_decode` | Ajuste para decodificação rápida. Os valores aceitos dependem do codec. |
| `--operation.episode_indices` | Índices dos episódios a converter. Omita para converter todos os episódios. |
| `--operation.num_workers` | Número de processos paralelos. O padrão é 4. |
| `--operation.max_episodes_per_batch` | Número máximo de episódios por lote. |
| `--operation.max_frames_per_batch` | Número máximo de quadros por lote. |

</div>

## Visualizar um conjunto de dados online

Abra um conjunto de dados enviado no [visualizador de conjuntos de dados do Hugging Face](https://huggingface.co/spaces/lerobot/visualize_dataset).

## Visualizar um conjunto de dados localmente

<span id="visualize-a-dataset-from-the-hub-locally" aria-hidden="true" />
<span id="visualize-a-local-dataset" aria-hidden="true" />

<Tabs defaultValue="hub-dataset">
<TabItem value="hub-dataset" label="Visualizar um conjunto de dados do Hub">

Use o ID do conjunto de dados do Hub. Este exemplo abre o episódio 0.

```bash
lerobot-dataset-viz \
    --repo-id lerobot/pusht \
    --episode-index 0
```

</TabItem>
<TabItem value="local-dataset" label="Visualizar um conjunto de dados local">

Informe o diretório do conjunto de dados local com `--root` e selecione `--mode local`.

```bash
lerobot-dataset-viz \
    --repo-id lerobot/pusht \
    --root ./my_local_data_dir \
    --mode local \
    --episode-index 0
```

</TabItem>
</Tabs>

<div className="wiki-responsive-table" role="group" aria-label="Option, Purpose" tabIndex={0}>

| Opção | Finalidade |
| --- | --- |
| `--repo-id` | ID do conjunto de dados a visualizar. |
| `--episode-index` | Índice do episódio, começando em 0. |
| `--root` | Diretório do conjunto de dados local. |
| `--mode local` | Ler do sistema de arquivos local. |

</div>

## Perguntas frequentes

- Obtenha a ferramenta usada neste guia no [repositório Seeed LeRobot](https://github.com/Seeed-Projects/lerobot.git). Outras versões podem usar comandos ou formatos de conjuntos de dados diferentes.
- Se a saída do terminal não for atualizada por algum tempo, pressione Enter para verificar se há novas mensagens. Operações em conjuntos de dados compactados podem levar algum tempo. Acompanhe a barra de progresso.

Consulte a [documentação das ferramentas de conjuntos de dados do LeRobot](https://huggingface.co/docs/lerobot/using_dataset_tools).
