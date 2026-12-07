---
description: "Seeed SO-101 で記録したデータセットを管理します。エピソードの削除、データセットの分割、結合、変換、可視化に使用する LeRobot のコマンドと例を紹介します。"
title: "Seeed SO-101 向け LeRobot データセットツール"
keywords: ["Seeed SO-101","lerobot SO-101 データセットツール","LeRobot","Hugging Face","アーム","ロボティクス"]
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
url: https://wiki.seeedstudio.com/ja/lerobot_dataset_tool/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Seeed SO-101 向け LeRobot データセットツール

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
    <span>SO-ARM101 キットを入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

## 概要

`lerobot-edit-dataset` を使用してデータセットを編集し、`lerobot-dataset-viz` を使用してエピソードをローカルで表示します。

まずデータセットを記録するには、[SO-ARM100 と SO-ARM101 の入門ガイド](/ja/lerobot_so100m_new/)を参照してください。

これらの例は、[Seeed の LeRobot データセットツールの実装](https://github.com/Seeed-Projects/lerobot/blob/d490e472a5d1a207cfe0255caaaf74b6d66e4656/src/lerobot/scripts/lerobot_edit_dataset.py)に基づいています。他のバージョンでは異なるオプションが使用される場合があります。

<div className="wiki-responsive-table" role="group" aria-label="Task, Purpose" tabIndex={0}>

| タスク | 目的 |
| --- | --- |
| [エピソードの削除](#エピソードの削除) | インデックスを指定してエピソードを削除します。 |
| [データセットの分割](#データセットの分割) | 割合またはエピソードのインデックスでデータを分割します。 |
| [データセットの結合](#データセットの結合) | 複数のデータセットを新しいデータセットに結合します。 |
| [特徴量の削除](#特徴量の削除) | カメラの画像など、選択した特徴量を削除します。 |
| [動画への変換](#動画への変換) | 画像フレームを動画としてエンコードし、必要に応じて結果を Hugging Face Hub にアップロードします。 |
| [データセットをオンラインで可視化](#データセットをオンラインで可視化) | アップロードしたデータセットをブラウザで表示します。 |
| [データセットをローカルで可視化](#データセットをローカルで可視化) | コマンドラインビューアーを使用して、Hub またはローカルのデータセットを表示します。 |

</div>

## Seeed SO-101 データセットツール：v2.1 から v3.0 への移行

LeRobot は、既存の v2.1 データセットを v3.0 形式に移行するための `convert_dataset_v21_to_v30` スクリプトを提供しています。このスクリプトは、エピソードごとの Parquet ファイルと MP4 ファイルをより大きなシャードに集約し、エピソードのオフセットとメタデータを書き込みます。

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>データセットとリポジトリ ID を特定する</h4>
    <p className="rebot-step-label">ステップ 1</p>

Hugging Face Hub 上のデータセットのリポジトリ ID を `<HF_USER/DATASET_ID>` の形式で確認し、データセットが v2.1 形式であることを確認します。

</div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>移行コマンドを実行する</h4>
    <p className="rebot-step-label">ステップ 2</p>

LeRobot がインストールされた環境で次のコマンドを実行し、Hub 上の v2.1 データセットを v3.0 に変換します。

```bash
python -m lerobot.scripts.convert_dataset_v21_to_v30 --repo-id="HF_USER/DATASET_ID"
```

</div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>移行後のファイルを確認する</h4>
    <p className="rebot-step-label">ステップ 3</p>

変換後、`file-000.parquet` や `file-000.mp4` などの集約されたシャードがデータセットディレクトリに表示されることを確認します。また、`meta/episodes/*` が、エピソードごとの長さ、タスク、バイト／フレームオフセットを含むチャンク化された Parquet に更新されていることを確認します。

</div>
</section>

</div>

<details className="rebot-demo-details">

<summary>ファイルとメタデータの構成を表示</summary>

<div className="wiki-responsive-table" role="group" aria-label="Before migration (v2.1), After migration (v3.0)" tabIndex={0}>

| 移行前（v2.1） | 移行後（v3.0） |
| --- | --- |
| エピソードごとの Parquet ファイル（`episode_000000.parquet`、`episode_000001.parquet`、…） | 集約された Parquet シャード（`file-000.parquet`、…） |
| エピソードごとの MP4 ファイル（`episode_000000.mp4`、`episode_000001.mp4`、…） | 集約された MP4 シャード（`file-000.mp4`、…） |
| 既存のエピソードメタデータのパス `meta/episodes/*` | エピソードごとの長さ、タスク、バイト／フレームオフセットを含むチャンク化された Parquet に更新 |

</div>

</details>

## エピソードの削除

ここでいうエピソードとは、ロボットの動作を一通り記録したものです。

<span id="command-1-delete-specific-episodes-in-a-dataset" aria-hidden="true" />
<span id="command-2-delete-episodes-and-save-as-a-new-dataset-preserve-the-original" aria-hidden="true" />

<Tabs defaultValue="new-dataset">
<TabItem value="new-dataset" label="新しいデータセットとして保存">

`--new_repo_id` を設定すると、元のデータセットを保持したまま結果を保存できます。この例では、エピソード 0、2、5 を削除します。

```bash
# Delete episodes and save to a new dataset (preserves original dataset)
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --new_repo_id lerobot/pusht_after_deletion \
    --operation.type delete_episodes \
    --operation.episode_indices "[0, 2, 5]"
```

</TabItem>
<TabItem value="in-place" label="元のデータセットを変更">

:::caution
このコマンドは元のデータセットを変更します。まずデータセット ID とエピソードのインデックスを確認してください。元のデータを保持するには、**新しいデータセットとして保存**を選択してください。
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

| オプション | 目的 |
| --- | --- |
| `--repo_id` | `lerobot/pusht` などの入力データセットの ID。 |
| `--new_repo_id` | コピーを保存する際の新しいデータセットの ID。 |
| `--operation.episode_indices` | 削除するエピソードのインデックスのリスト。 |

</div>

## データセットの分割

<span id="command-1-split-by-fractions" aria-hidden="true" />
<span id="command-2-split-by-explicit-episode-indices" aria-hidden="true" />

<Tabs defaultValue="fractions">
<TabItem value="fractions" label="割合で分割">

この例では、エピソードの約 80%、10%、10% をそれぞれ学習用、テスト用、検証用のセットに割り当てます。

```bash
# Split by fractions (e.g. 80% train, 10% test, 10% val)
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type split \
    --operation.splits '{"train": 0.8, "test": 0.1, "val": 0.1}'
```

</TabItem>
<TabItem value="indices" label="エピソードのインデックスで分割">

この例では、エピソード 0～3 を `task1` に、エピソード 4～5 を `task2` に割り当てます。

```bash
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type split \
    --operation.splits '{"task1": [0, 1, 2, 3], "task2": [4, 5]}'
```

</TabItem>
</Tabs>

分割された各データセットの名前は、入力 ID の末尾に追加されます。例えば `lerobot/pusht_train` となります。これらの例では結果をローカルに保存します。アップロードするには `--push_to_hub true` が必要です。

## データセットの結合

```bash
lerobot-edit-dataset \
    --new_repo_id lerobot/pusht_merged \
    --operation.type merge \
    --operation.repo_ids "['lerobot/pusht_train', 'lerobot/pusht_val']"
```

<div className="wiki-responsive-table" role="group" aria-label="Option, Example value, Purpose" tabIndex={0}>

| オプション | 値の例 | 目的 |
| --- | --- | --- |
| `--new_repo_id` | `lerobot/pusht_merged` | 結合後の新しいデータセットの ID。 |
| `--operation.type` | `merge` | データセットを結合します。 |
| `--operation.repo_ids` | `"['lerobot/pusht_train', 'lerobot/pusht_val']"` | 結合する元のデータセットの ID。 |

</div>

## 特徴量の削除

手首のカメラの映像だけが必要な場合は、上方カメラの特徴量を削除できます。この例では、データセットから `observation.images.top` を削除します。

```bash
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type remove_feature \
    --operation.feature_names "['observation.images.top']"
```

## 動画への変換

画像フレームを動画にエンコードし、新しいデータセットに保存します。これにより、ストレージの使用量を削減し、読み取り性能を向上させることができます。

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>出力先を選択する</h4>
<p className="rebot-step-label">ステップ 1</p>

<Tabs defaultValue="local-folder">
<TabItem value="local-folder" label="ローカルフォルダーに保存">

`--new_root` で出力ディレクトリを設定します。結果はローカルに保存されます。

```bash
# Local-only: Save to a custom output directory (no hub push)
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --new_root /path/to/output/pusht_video
```

</TabItem>
<TabItem value="new-id" label="新しいデータセット ID を使用">

`--new_repo_id` で出力データセットの ID を設定します。ファイルはローカルに保存されます。

```bash
# Save with new repo_id (local storage)
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --new_repo_id lerobot/pusht_video \
    --operation.type convert_image_to_video
```

</TabItem>
<TabItem value="hub" label="変換して Hub にアップロード">

対象のリポジトリへの書き込み権限があることを確認してください。`--push_to_hub true` を指定すると、変換後に結果がアップロードされます。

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
<h4>結果を確認する</h4>
<p className="rebot-step-label">ステップ 2</p>

出力先の `videos/` ディレクトリでカメラの MP4 ファイルを確認し、エピソード、統計情報、タスク定義が引き続き存在することを確認します。`.parquet` ファイルにはメタデータが格納され、画像フレームは動画に格納されます。

</div>
</section>

</div>

### 組み合わせて使用できる変換オプション

必要に応じて、出力設定とともに以下のオプションを使用します。

#### エンコードをカスタマイズする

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

#### 並列ワーカーを設定する

```bash
# Convert with multiple workers for parallel processing
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --new_root outputs/pusht_video \
    --operation.num_workers 8
```

#### バッチサイズを制限する

```bash
# For memory-constrained systems, users can now specify limits:
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --operation.max_episodes_per_batch 50 \
    --operation.max_frames_per_batch 10000
```

<div className="wiki-responsive-table" role="group" aria-label="Option, Purpose" tabIndex={0}>

| オプション | 用途 |
| --- | --- |
| `--new_root` | カスタムのローカル出力ディレクトリ。 |
| `--operation.rgb_encoder.vcodec` | `h264`、`hevc`、`libsvtav1` などの RGB 動画コーデック。 |
| `--operation.rgb_encoder.pix_fmt` | `yuv420p` などの RGB 動画のピクセル形式。 |
| `--operation.rgb_encoder.g` | キーフレーム間隔。 |
| `--operation.rgb_encoder.crf` | エンコード品質の設定。通常、値を小さくすると品質が向上し、ファイルサイズが大きくなります。 |
| `--operation.rgb_encoder.fast_decode` | 高速デコードの調整。対応する値はコーデックによって異なります。 |
| `--operation.episode_indices` | 変換するエピソードのインデックス。省略するとすべてのエピソードを変換します。 |
| `--operation.num_workers` | 並列ワーカーの数。デフォルトは 4 です。 |
| `--operation.max_episodes_per_batch` | バッチあたりのエピソードの最大数。 |
| `--operation.max_frames_per_batch` | バッチあたりのフレームの最大数。 |

</div>

## データセットをオンラインで可視化する

[Hugging Face データセット可視化ツール](https://huggingface.co/spaces/lerobot/visualize_dataset)でアップロード済みのデータセットを開きます。

## データセットをローカルで可視化する

<span id="visualize-a-dataset-from-the-hub-locally" aria-hidden="true" />
<span id="visualize-a-local-dataset" aria-hidden="true" />

<Tabs defaultValue="hub-dataset">
<TabItem value="hub-dataset" label="Hub のデータセットを表示">

Hub のデータセット ID を使用します。この例ではエピソード 0 を開きます。

```bash
lerobot-dataset-viz \
    --repo-id lerobot/pusht \
    --episode-index 0
```

</TabItem>
<TabItem value="local-dataset" label="ローカルデータセットを表示">

`--root` でローカルデータセットのディレクトリを指定し、`--mode local` を選択します。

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

| オプション | 用途 |
| --- | --- |
| `--repo-id` | 表示するデータセットの ID。 |
| `--episode-index` | 0 から始まるエピソードのインデックス。 |
| `--root` | ローカルデータセットのディレクトリ。 |
| `--mode local` | ローカルファイルシステムから読み込みます。 |

</div>

## よくある質問

- このガイドで使用するツールは [Seeed LeRobot リポジトリ](https://github.com/Seeed-Projects/lerobot.git)から入手してください。他のバージョンでは、コマンドやデータセット形式が異なる場合があります。
- ターミナルの出力がしばらく更新されない場合は、Enter キーを押して新しい出力があるか確認してください。圧縮されたデータセットの操作には時間がかかることがあります。進行状況バーを確認してください。

[LeRobot データセットツールのドキュメント](https://huggingface.co/docs/lerobot/using_dataset_tools)を参照してください。
