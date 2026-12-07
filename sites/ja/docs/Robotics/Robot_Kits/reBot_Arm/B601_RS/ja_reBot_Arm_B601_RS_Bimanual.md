---
description: この Wiki では、LeRobot を使用した 2 台の reBot RS / DM アームのキャリブレーション、遠隔操作、データ収集、ACT 学習について説明します。
title: reBot-RS の両腕協調
keywords:
  - LeRobot
  - Huggingface
  - ロボットアーム
  - rebot アーム
  - ロボティクス
slug: /rebot_arm_b601_rs_bimanual
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_Bimanual/rs_bimanual.webp
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-11-19
  author: zhuyuan
translation:
  skip: [[zh-CN]]
createdAt: '2026-11-19'
updatedAt: '2026-11-23'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_rs_bimanual/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot-RS の両腕協調

<div style={{ textAlign: 'center' }}>
    <img width={800} style={{ maxWidth: '100%', height: 'auto' }} alt="reBot-RS bimanual collaboration"
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_Bimanual/rs_bimanual.webp" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/catalog/product/view/id/7046" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>


## 1. 環境のセットアップ

2 台のアームを使用する前に、シングルアームの入門チュートリアルに従って環境をセットアップしてください：

- [reBot-RS クイックスタート](/ja/rebot_b601_rs_getting_started/)
- [reBot-RS と LeRobot](/ja/rebot_arm_b601_rs_lerobot/)

### 1.1 既存の環境を有効化する

シングルアームのワークフロー全体を正常に完了したら、両腕用環境のインストールに進みます。

```bash
conda activate lerobot

cd ~
git clone https://github.com/xiehuangbao888/lerobot-robot-seeed-b601.git
cd lerobot-robot-seeed-b601
pip install -e .
```

### 1.2 このガイドで使用するポートの割り当て

| デバイス | 左 | 右 |
| --- | --- | --- |
| Arm 102 リーダー | `/dev/ttyUSB0` | `/dev/ttyUSB1` |
| RS フォロワー | `can0` | `can1` |
| DM フォロワー、Damiao シリアル | `/dev/ttyACM0` | `/dev/ttyACM1` |

## 2. 両腕のキャリブレーション

キャリブレーション時とその後の操作では、同じ `robot.id` と `teleop.id` を使用してください。RS と DM の例ではどちらも `bi_follower` を使用し、2 台のリーダーには `bi_leader` を使用します。`id` はモーターのモデルではなく、キャリブレーションファイルを識別します。以前に DM アームを `bi_follower_dm` でキャリブレーションした場合は、それらのアームに対する以降のコマンドでもその ID を引き続き使用してください。

<Tabs groupId="rebot-bimanual-motor" defaultValue="rs">
<TabItem value="rs" label="RS">

### 2.1 2 台の RS フォロワーをキャリブレーションする

**RS**

**左**

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

**右**

```bash
sudo ip link set can1 down 2>/dev/null
sudo ip link set can1 type can bitrate 1000000
sudo ip link set can1 up
```

```bash
lerobot-calibrate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=rs \
    --robot.left_arm_config.port=can0 \
    --robot.right_arm_config.motor_family=rs \
    --robot.right_arm_config.port=can1
```

</TabItem>
<TabItem value="dm" label="DM">

### 2.2 2 台の DM フォロワーをキャリブレーションする：Damiao シリアル

```bash
sudo chmod 666 /dev/ttyACM*
```

```bash
lerobot-calibrate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=dm \
    --robot.left_arm_config.port=/dev/ttyACM0 \
    --robot.right_arm_config.motor_family=dm \
    --robot.right_arm_config.port=/dev/ttyACM1
```

</TabItem>
</Tabs>

### 2.3 2 台のリーダーをキャリブレーションする

```bash
lerobot-calibrate \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1
```

### 2.4 キャリブレーション手順

:::warning

1. 画面の指示に従って、左右のアームを順番にキャリブレーションします。
2. キャリブレーションがすでに存在する場合は、Enter キーを押して再利用するか、`c` を入力して Enter キーを押し、再キャリブレーションします。
3. アームを手動でゼロ位置に配置するよう求められたら、対象のアーム全体を指定されたゼロ姿勢に動かし、何も挟んでいないグリッパーを完全に閉じてから確定します。
4. フォロワーのキャリブレーションでは、グリッパーだけでなく、フォロワーアーム全体のすべてのモーターのゼロ位置がリセットされます。任意の姿勢でゼロ位置の設定を確定しないでください。

キャリブレーションを終了しても、アームは自動的にリセットされません。キャリブレーションファイルはデフォルトで `~/.cache/huggingface/lerobot/calibration/` 以下に保存され、実際のデバイスタイプごとにサブディレクトリが作成され、各側の ID には `_left` または `_right` が付加されます。実機のアームを交換した場合やモーターのゼロ位置を変更した場合は、キャリブレーションを再確認してください。

:::

## 3. 両腕の遠隔操作

<Tabs groupId="rebot-bimanual-motor" defaultValue="rs">
<TabItem value="rs" label="RS">

### 3.1 2 台の RS アームを遠隔操作する

```bash
lerobot-teleoperate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=rs \
    --robot.left_arm_config.port=can0 \
    --robot.right_arm_config.motor_family=rs \
    --robot.right_arm_config.port=can1 \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1
```

</TabItem>
<TabItem value="dm" label="DM">

### 3.2 2 台の DM アームを遠隔操作する：Damiao シリアル

```bash
lerobot-teleoperate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=dm \
    --robot.left_arm_config.port=/dev/ttyACM0 \
    --robot.right_arm_config.motor_family=dm \
    --robot.right_arm_config.port=/dev/ttyACM1 \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1
```

</TabItem>
</Tabs>

## 4. データ収集

記録コマンドを実行する前に、遠隔操作が動作することを確認してください。例では、データパイプラインを確認するために、20 秒のエピソードを 2 つ記録します。`dataset.single_task` を実際に実演するタスクに置き換えてください。

<Tabs groupId="rebot-bimanual-motor" defaultValue="rs">
<TabItem value="rs" label="RS">

### 4.1 2 台の RS アーム：3 台のカメラによる記録

```bash
lerobot-record \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=rs \
    --robot.left_arm_config.port=can0 \
    --robot.right_arm_config.motor_family=rs \
    --robot.right_arm_config.port=can1 \
    --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1 \
    --dataset.repo_id=seeed_rebot/test \
    --dataset.single_task="pick the cube" \
    --dataset.fps=30 \
    --dataset.num_episodes=2 \
    --dataset.episode_time_s=20 \
    --dataset.reset_time_s=10 \
    --dataset.push_to_hub=false \
    --display_data=false
```

</TabItem>
<TabItem value="dm" label="DM">

### 4.2 2 台の DM アーム：Damiao シリアルと 3 台のカメラによる記録

```bash
lerobot-record \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=dm \
    --robot.left_arm_config.port=/dev/ttyACM0 \
    --robot.right_arm_config.motor_family=dm \
    --robot.right_arm_config.port=/dev/ttyACM1 \
    --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1 \
    --dataset.repo_id=seeed_rebot/test \
    --dataset.single_task="pick the cube" \
    --dataset.fps=30 \
    --dataset.num_episodes=2 \
    --dataset.episode_time_s=20 \
    --dataset.reset_time_s=10 \
    --dataset.push_to_hub=false \
    --display_data=false
```

</TabItem>
</Tabs>

## 5. 学習と評価

:::note

このセクションでは、reBot-RS の LeRobot 学習方法をそのまま使用し、評価、任意の遠隔操作、非同期推論クライアントを上記の RS 両腕構成に合わせて調整します。両腕のデータセットで学習したモデルを使用し、キャリブレーション ID、カメラ名、解像度、フレームレートを記録時と一致させてください。データセット名、タスクの説明、モデルのパスは実際の値に置き換えてください。この両腕用環境では `trackio.enable` を使用します。元のチュートリアルの `wandb.enable` 設定は、インストール済みのバージョンに合わせて変更してください。

:::

<Tabs>
<TabItem value="act" label="ACT">

公式チュートリアル [ACT](https://huggingface.co/docs/lerobot/act) を参照してください。

**学習**

ロボットを制御するポリシーを学習するには、`python -m lerobot.scripts.train` スクリプトを使用します。いくつかのパラメータが必要です。以下はコマンドの例です：

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/rebot_test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --steps=300000
```

**ローカルデータセットで学習する場合は、`repo_id` がデータ収集時に使用した名前と一致していることを確認し、`--policy.push_to_hub=false` を追加してください。**

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::tip

RTX 50 シリーズの GPU を使用している場合は、`--dataset.video_backend=pyav` を追加して、プレビュー版の torchvision に不足している API を回避する必要があります。学習コマンドは次のようになります：

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --dataset.video_backend=pyav \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::

コマンドの説明

- **データセットの指定**：パラメータ `--dataset.repo_id=${HF_USER}/rebot_test` でデータセットを指定します。
- **学習ステップ数**：`--steps=300000` で学習ステップ数を変更します。アルゴリズムのデフォルトは 800000 ステップです。タスクの難易度に応じて調整してください。迷った場合は、学習中にチェックポイントが生成され、任意のチェックポイントから評価を再開できるため、より大きな値に設定できます。
- **ポリシーの種類**：`policy.type=act` でポリシーを指定します。同様に、[`act`, `diffusion`, `pi0`, `pi0fast`, `sac`, `smolvla`] などのポリシーを切り替えることができます。これにより、`configuration_act.py` から設定が読み込まれます。重要な点として、このポリシーはロボットのモーター状態、モーター動作、カメラの数に自動的に適応します。これらの情報はすでにデータセットに保存されているためです。
- **デバイスの選択**：Nvidia GPU で学習するため `policy.device=cuda` を指定しますが、Apple Silicon で学習する場合は `policy.device=mps` を使用できます。
- **可視化ツール**：[Weights and Biases](https://docs.wandb.ai/quickstart) を使用して学習グラフを可視化するために `wandb.enable=true` を指定します。これは任意ですが、使用する場合は `wandb login` を実行してログインしていることを確認してください。

**評価**

[`lerobot/record.py`](https://github.com/huggingface/lerobot/blob/main/lerobot/record.py) の `record` 関数を使用し、ポリシーのチェックポイントを入力として指定できます。例えば、次のコマンドを実行すると、10 エピソードの評価を記録できます：

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=false \
  --dataset.repo_id=seeed/eval_test123 \
  --dataset.single_task="Put lego brick into the transparent box" \
  --policy.path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model
```

1. `--policy.path` パラメータは、ポリシーの学習結果の重みファイルへのパスを示します（例：`outputs/train/act_rebot_test/checkpoints/last/pretrained_model`）。モデルの学習結果の重みファイルを Hub にアップロードした場合は、モデルリポジトリ（例：`${HF_USER}/act_rebot_test`）も使用できます。
2. データセット名 `dataset.repo_id` は `eval_` で始まります。この操作では、評価中の動画とデータが別途記録され、`seeed/eval_test123` のような `eval_` で始まるフォルダに保存されます。
3. 評価段階で `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` が表示された場合は、まず `eval_` で始まるフォルダを削除してから、プログラムを再実行してください。
4. `mean is infinity. You should either initialize with stats as an argument or use a pretrained model` が表示された場合は、`--robot.cameras` パラメータ内の `top`、`left_wrist`、`right_wrist` などのキーワードが、データセットの収集時に使用したものと完全に一致している必要があることに注意してください。

</TabItem>

<TabItem value="smolvla" label="SmolVLA">

公式チュートリアル [SmolVLA](https://huggingface.co/docs/lerobot/smolvla) を参照してください。

SmolVLA は Hugging Face が提供する**軽量なロボット基盤モデル**です。自分で記録した LeRobot データセットを使って**素早くファインチューニング**し、実際のロボットで成果を得られるように設計されています。

簡単に言うと、入力と出力は次のとおりです：

- 入力：複数のカメラ映像 + ロボットの現在の状態（センサーや関節など）+ 自然言語によるタスク指示
- 出力：ロボットアームを動かしてタスクを実行するための連続した動作チャンク

```bash
pip install -e ".[smolvla]"
```

**データセットの収集（推奨）**

SmolVLA は「基盤モデル」です。お使いの卓上環境、カメラ、グリッパー、対象物で十分な性能を発揮させるには、通常、独自のデータでファインチューニングする必要があります。

- 約 50 エピソードから始めます（少なすぎると学習や汎化が不十分になる可能性があります）。
- タスクに「変数」（テーブル上のキューブの位置の違いなど）がある場合は、それぞれのバリエーションに十分な実演データがあることを確認してください：
  - 例：5 つの位置 × 各 10 エピソード = 50 エピソード
- 経験上、25 エピソードだけの記録では不十分なことが多いです。データの質と量の両方が重要です。

**学習**

`smolvla_base`（事前学習済みの 4 億 5000 万パラメータモデル）を出発点として、独自のデータセットでファインチューニングします。公式の例では 2 万ステップの学習を行い、A100 1 基で約 4 時間かかります（参考値であり、実際の時間はハードウェアによって異なります）。

GPU を使用できない場合は、Colab ノートブックでの学習を検討してください（公式チュートリアルを参照）。

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --dataset.repo_id=${HF_USER}/mydataset \
  --batch_size=64 \
  --steps=20000 \
  --output_dir=outputs/train/my_smolvla \
  --job_name=my_smolvla_training \
  --policy.device=cuda \
  --wandb.enable=true
```

ヒント：

- メモリが不足した場合は、まず `--batch_size` を小さくしてください。実行できるようになったら、徐々に増やします。
- 使用可能なパラメータ：`lerobot-train --help`

**評価**

評価段階では、ファインチューニング済みのモデルを読み込み、ロボットにタスクを実行させ、評価過程を新しいデータセットとして記録します（動画の確認や結果の分析に使用します）。

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.id=bi_follower \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --dataset.single_task="Grasp a lego block and put it in the bin." \
  --dataset.repo_id=${HF_USER}/eval_DATASET_NAME_test \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=${HF_USER}/FINETUNE_MODEL_NAME
```

パラメータの入力方法：

- `--robot.left_arm_config.port` と `--robot.right_arm_config.port`：左右の RS フォロワーの CAN インターフェースを使用します。このガイドでは `can0` と `can1` です。
- `--robot.id`：ロボット ID（キャリブレーションや記録時に使用したものと一致する必要があります）。
- `--robot.cameras`：実際のカメラの `index_or_path` に変更し、カメラキー（例：`top`、`left_wrist`、`right_wrist`）がデータセットの記録時に使用したものと完全に一致していることを確認してください。
- `--dataset.single_task`：データセットの記録時に使用したタスクの説明と一致させる必要があります。
- `--dataset.repo_id`：評価結果のデータセット名です。Hugging Face にログインしている場合は、自分のアカウントに作成・アップロードされます。
- `--policy.path`：
  - モデルがローカルにある場合：学習出力ディレクトリ内の重みのパスを入力します（例：`outputs/train/my_smolvla/checkpoints/last/pretrained_model`）
  - モデルが Hub にある場合：`${HF_USER}/FINETUNE_MODEL_NAME` を入力します

任意：評価エピソードの間に「手動で遠隔操作して調整」したい場合は、遠隔操作を追加できます（デバイスと設定に応じて入力してください）：

```bash
--teleop.type=bi_seeed_102_leader \
--teleop.left_arm_config.port=/dev/ttyUSB0 \
--teleop.right_arm_config.port=/dev/ttyUSB1 \
--teleop.id=bi_leader
```

</TabItem>

<TabItem value="pi0" label="Pi0">

公式チュートリアル [Pi0](https://huggingface.co/docs/lerobot/pi0) を参照してください。

π₀（Pi0）は、より「汎用的な」ロボット制御のために Physical Intelligence が提案した**視覚・言語・行動**モデルです。カメラ画像を見て自然言語の指示を理解し、ロボットアームを制御する動作を出力できるモデルと考えることができます。

LeRobot での使用は簡単です。学習時にポリシーの種類を `--policy.type=pi0` に設定するだけです（ACT のセクションで説明した一般的な学習・評価の概念を繰り返す必要はありません）。

```bash
pip install -e ".[pi]"
```

:::tip
古いバージョンの LeRobot（例：0.4.0）を使用している場合は、GitHub のソースから `pi` の依存関係をインストールする必要がある場合があります（公式ドキュメントでは後続のパッチで修正される予定です）：

```bash
pip install "lerobot[pi]@git+https://github.com/huggingface/lerobot.git"
```

:::

**学習**

```bash
lerobot-train \
  --policy.type=pi0 \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --job_name=pi0_training \
  --output_dir=outputs/pi0_training \
  --policy.pretrained_path=lerobot/pi0_base \
  --policy.repo_id=${HF_USER}/my_pi0_policy \
  --policy.compile_model=true \
  --policy.gradient_checkpointing=true \
  --policy.dtype=bfloat16 \
  --policy.freeze_vision_encoder=false \
  --policy.train_expert_only=false \
  --steps=3000 \
  --policy.device=cuda \
  --batch_size=32 \
  --wandb.enable=false
```

主なパラメータ（Pi0 固有のもの、または最も頻繁に調整するもののみ）：

- `--policy.pretrained_path=lerobot/pi0_base`：ベースモデルです。公式では `lerobot/pi0_libero`（Libero データセット向けのバージョン）も提供されており、タスクに応じて切り替えることができます。
- `--policy.compile_model=true`：コンパイルによる最適化を有効にし、学習が速くなる場合があります（初回のコンパイルは時間がかかります）。
- `--policy.gradient_checkpointing=true`：VRAM を大幅に節約でき、VRAM に余裕がない場合に適しています。
- `--policy.dtype=bfloat16`：混合精度を使用し、速度と VRAM の面で有利です（ハードウェアが対応している場合に推奨）。
- `--policy.train_expert_only=true`（VRAM 節約の工夫）：大規模モデル（VLM）部分を固定し、「行動エキスパート」と射影層のみを学習します。VRAM をさらに節約できますが、学習可能な容量はより制限されるため、最初の導入や少量のデータを使った簡単な実験に適しています。

**評価**

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=false \
  --dataset.repo_id=${HF_USER}/eval_my_pi0_test \
  --dataset.single_task="Put lego brick into the transparent box" \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model
```

</TabItem>

<TabItem value="pi05" label="Pi0.5">

公式チュートリアルの [Pi0.5](https://huggingface.co/docs/lerobot/pi05) を参照してください。

π₀.₅（Pi0.5）も Physical Intelligence が提案した**視覚・言語・行動**モデルで、π₀ の「アップグレード版」と捉えることができます。**オープンワールドでの汎化**能力の強化に重点を置いており、学習時に見た固定的なシナリオで優れた性能を発揮するだけでなく、新しい部屋や物体、配置でも、より確実にタスクを完了できます。

このモデルが対象とする「汎化」は、大きく3つのレベルに分けられます（理解のための例）：

- **物理レベル**：見慣れないスプーンや皿でも、持ち方（柄や縁）を理解してつかみ、物が散らかった環境で作業します。
- **意味レベル**：「物をどこに置くか／どの道具を使うか」を理解します。例えば、靴は靴箱に、衣服は洗濯かごに入れます。
- **環境レベル**：家庭、オフィス、病院など、より現実的な「散らかった」環境に適応します。

LeRobot で使用するには、ポリシーの種類を `--policy.type=pi05` に設定するだけです。

```bash
pip install -e ".[pi]"
```

:::tip
古いバージョンの LeRobot（0.4.0 など）を使用している場合は、GitHub のソースから `pi` の依存パッケージをインストールする必要がある場合があります（公式ドキュメントでは後続のパッチで修正される予定です）：

```bash
pip install "lerobot[pi]@git+https://github.com/huggingface/lerobot.git"
```

:::

**学習**

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=pi05 \
  --output_dir=outputs/pi05_training \
  --job_name=pi05_training \
  --policy.repo_id=${HF_USER}/my_pi05_policy \
  --policy.pretrained_path=lerobot/pi05_base \
  --policy.compile_model=true \
  --policy.gradient_checkpointing=true \
  --policy.dtype=bfloat16 \
  --policy.freeze_vision_encoder=false \
  --policy.train_expert_only=false \
  --steps=3000 \
  --policy.device=cuda \
  --batch_size=32 \
  --wandb.enable=false
```

主なパラメータ（Pi0.5 関連）：

- `--policy.pretrained_path=lerobot/pi05_base`：ベースモデル。公式では `lerobot/pi05_libero` も提供しています。
- `--policy.train_expert_only=true`（VRAM 節約のための設定）：大規模モデル（VLM）部分を凍結し、「行動エキスパート」と射影層のみを学習します。
- `--policy.normalization_mapping=...`：データセットの正規化統計が一致しない場合や欠けている場合に、このマッピングを使って正規化方法を強制的に指定できます。

データセットに分位点の統計情報がない場合（一部のバージョンや形式では必要）、公式では変換スクリプトを使う方法も提供しています。学習前にデータセットの統計情報を補完・変換してください（詳細は公式ドキュメントを参照）。

**評価**

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=false \
  --dataset.repo_id=${HF_USER}/eval_my_pi05_test \
  --dataset.single_task="Put lego brick into the transparent box" \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model
```

</TabItem>

<TabItem value="groot-n15" label="GR00T N1.5">

公式チュートリアルの [GR00T N1.5](https://huggingface.co/docs/lerobot/groot) を参照してください。

GR00T N1.5 は、より汎用的なロボットの推論とスキル学習のために NVIDIA が提供するオープンな基盤モデルです。**異なる身体形態に対応する**モデルであり、**言語**や**画像**などのマルチモーダル入力を受け取り、さまざまな環境で操作タスクを実行できます。

LeRobot で使用する際のポイントは、ポリシーの種類を `--policy.type=groot` に設定することです。注意：GR00T N1.5 は現在、環境要件がより厳しくなっています（FlashAttention に依存し、CUDA 対応 GPU が必要です）。GR00T を試す前に、まず ACT / Pi0 を動作させることをお勧めします。

**インストール（重要）**

公式ドキュメントによると、GR00T N1.5 の動作には **flash-attn** が必要で、**CUDA 対応デバイス**でのみ使用できます。

推奨手順（順番に実行）：

1. インストールガイドに従って、まず基本環境（Python、CUDA、ドライバーなど）をセットアップします。**この手順では `lerobot` をインストールしないでください**。
2. PyTorch をインストールします（バージョンの範囲は公式要件に従ってください）：

```bash
pip install "torch>=2.2.1,<2.8.0" "torchvision>=0.21.0,<0.23.0"
```

:::tip
RTX 50 シリーズを使用する場合は、Python=3.10、CUDA=12.8、Torch=2.7.1 が必要です。

```bash
pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128
```

:::

3. flash-attn の依存パッケージと flash-attn 本体をインストールします：

```bash
pip install ninja "packaging>=24.2,<26.0"
pip install "flash-attn>=2.5.9,<3.0.0" --no-build-isolation
python -c "import flash_attn; print(f'Flash Attention {flash_attn.__version__} imported successfully')"
```

:::tip
RTX 50 シリーズを使用する場合は、flash_attn=2.8.0 が必要です。

```bash
pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation
```

:::

4. LeRobot の groot 依存パッケージをインストールします：

```bash
pip install "lerobot[groot]"
```

:::tip
flash-attn のインストールに失敗する場合、通常は（1）PyTorch と CUDA のバージョンの不一致、（2）ビルド依存パッケージの不足、または（3）環境が新しすぎるか古すぎることが原因です。この場合は、まず公式の GR00T ドキュメントと PyTorch インストールガイドを参照してください。
:::

**学習（ファインチューニング）**

公式ではマルチ GPU 学習の例（`accelerate launch --multi_gpu ...`）を提供しています。GPU が1つしかない場合は、まずシングルプロセスモードでの実行も試せます（対応状況やパラメータの詳細は公式ドキュメントに従ってください）。

マルチ GPU（変数を置き換える必要があります）：

```bash
accelerate launch \
  --multi_gpu \
  --num_processes=$NUM_GPUS \
  $(which lerobot-train) \
  --output_dir=$OUTPUT_DIR \
  --save_checkpoint=true \
  --batch_size=$BATCH_SIZE \
  --steps=$NUM_STEPS \
  --save_freq=$SAVE_FREQ \
  --log_freq=$LOG_FREQ \
  --policy.push_to_hub=true \
  --policy.type=groot \
  --policy.repo_id=$REPO_ID \
  --policy.tune_diffusion_model=false \
  --dataset.repo_id=$DATASET_ID \
  --wandb.enable=true \
  --wandb.disable_artifact=true \
  --job_name=$JOB_NAME
```

パラメータの説明（特によく変更するもの）：

- `--dataset.repo_id`：学習用データセット（Hub 上の `username/dataset_name` またはローカルキャッシュに対応する `repo_id`）。
- `--output_dir`：学習結果の出力ディレクトリ（重みやチェックポイントがここに保存されます）。
- `--steps`、`--batch_size`：学習ステップ数とバッチサイズ。大規模モデルは VRAM の容量に左右されるため、動作しない場合はまず `batch_size` を小さくしてください。
- `--policy.repo_id`：モデルを Hub にプッシュする場合は、作成するモデルリポジトリの名前を入力します。

**評価（ロボット上での実行）**

学習後は、他のポリシーと同様に `lerobot-record` を使って評価・記録できます。reBot B601-RS の双腕モデルを使用する場合は、次のコマンドを参照してください：

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=true \
  --dataset.repo_id=${HF_USER}/eval_groot_rebot \
  --dataset.num_episodes=10 \
  --dataset.single_task="Grab the black cube and put it in the box" \
  --policy.path=${HF_USER}/groot-rebot \
  --dataset.episode_time_s=30 \
  --dataset.reset_time_s=10
```

ライセンス：このモデルは Apache 2.0 ライセンスに従います（元の GR00T リポジトリと同じです）。

</TabItem>

<TabItem value="peft" label="PEFT（任意）">

PEFT（パラメータ効率の高いファインチューニング）は、**モデルのすべてのパラメータを更新せずに**、大規模な事前学習済みモデルを新しいタスクに適応させるための「パラメータ効率の高い適応」手法とツールの総称です。LeRobot の事前学習済みポリシー（SmolVLA、π₀ など）では、通常、少数の「アダプター」パラメータ（LoRA など）だけを学習することで、VRAM の使用量と学習コストを抑えながら、全パラメータのファインチューニングに近い結果を得られます。

**インストール**

PEFT 関連のパラメータを使用するには、LeRobot のオプション依存パッケージ `peft` をインストールします：

```bash
# Method 1: Source installation (in the lerobot root directory)
pip install -e ".[peft]"
```

```bash
# Method 2: pip installation
pip install "lerobot[peft]"
```

その他の適応手法や概念の説明については、公式ドキュメントを参照してください：
[🤗 PEFT ドキュメント](https://huggingface.co/docs/peft/index)

**例：LoRA を使用した SmolVLA のファインチューニング（Libero の libero_spatial サブタスク）**

次の例では、`HuggingFaceVLA/libero` データセットを使用して `lerobot/smolvla_base` の LoRA ファインチューニングを行う方法を示します。パラメータ名は現在の LeRobot バージョンに基づいています。`lerobot-train --help` も参照してください。

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --policy.repo_id=${HF_USER}/my_libero_smolvla_peft \
  --dataset.repo_id=HuggingFaceVLA/libero \
  --env.type=libero \
  --env.task=libero_spatial \
  --output_dir=outputs/train/my_libero_smolvla_peft \
  --job_name=my_libero_smolvla_peft \
  --policy.device=cuda \
  --steps=10000 \
  --batch_size=32 \
  --optimizer.lr=1e-3 \
  --peft.method_type=LORA \
  --peft.r=64
```

**主な PEFT パラメータ**

- `--peft.method_type`：PEFT 手法を選択します。LoRA（低ランクアダプタ）は、最もよく使用される手法の一つです。
- `--peft.r`：LoRA のランクです。一般に、ランクが高いほど表現能力が高くなりますが、パラメータ数と VRAM 使用量も増加します。

**LoRA を適用する層の指定（オプション）**

デフォルトでは、PEFT は通常、モデルの最も重要な射影層（アテンションの `q_proj`、`v_proj` など）に LoRA を適用し、状態やアクションに関連する射影層も対象に含める場合があります。別の層を対象にする必要がある場合は、`--peft.target_modules` を使用して対象の層を指定します。

一般的な指定方法は次のとおりです：

1) モジュール名の接尾辞のリストで指定する場合（例）：

```bash
--peft.target_modules="['q_proj', 'v_proj']"
```

2) 正規表現を使用する場合（例。実際のモジュール名に合わせて調整してください）：

```bash
--peft.target_modules='(model\\.vlm_with_expert\\.lm_expert\\..*\\.(down|gate|up)_proj|.*\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'
```

**完全に学習する特定の層の指定（オプション）**

特定のモジュールを（LoRA を適用するだけでなく）「完全に学習」させたい場合は、`--peft.full_training_modules` を使用して指定します。例えば、`state_proj` のみを完全に学習する場合：

```bash
--peft.full_training_modules="['state_proj']"
```

**推奨学習率（経験値）**

LoRA の学習率は通常、完全なファインチューニングよりも一桁大きくできます（一般的な経験値：約10倍）。例えば、完全なファインチューニングでは一般に `1e-4` を使用しますが、LoRA では `1e-3` から始められます。学習率の減衰（スケジューラ）を有効にしている場合、最終的な学習率も目安として `1e-4` 前後に設定するのが一般的です。

</TabItem>

<TabItem value="multi-gpu" label="マルチ GPU（オプション）">

**1. 学習手順**

**方法1：コマンドライン引数によるマルチ GPU 学習**

まず、lerobot 環境に学習高速化システムをインストールします：

```bash
pip install accelerate
```

次に、以下のコマンドを実行してマルチ GPU 学習を開始します：

```bash
accelerate launch \
  --multi_gpu \
  --num_processes=2 \
  $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --wandb.enable=true
```

主な accelerate パラメータの説明：

- `--multi_gpu`：マルチ GPU 学習を有効にします
- `--num_processes=2`：使用する GPU の数（通常は GPU の台数と同じ）
- `--mixed_precision=fp16`：fp16 混合精度を使用します（ハードウェアが対応している場合は bf16 も使用可能）

**bf16 にはハードウェアの対応が必要**であり、すべての GPU で使用できるわけではありません。

| 精度の種類 | ハードウェアの対応状況 |
| -- | -- |
| fp16 | ほぼすべての NVIDIA GPU で対応 |
| bf16 | 新しい GPU（Ampere アーキテクチャ以降）でのみ対応 |

GPU が bf16 に対応していない場合は、accelerate の設定で fp16 を選択するか、コマンドラインで fp16 を明示的に指定してください。

**方法2：Accelerate 設定ファイルの使用（オプション）**

マルチ GPU 学習を頻繁に行う場合は、上記の学習設定を保存することで、コマンドラインでの繰り返し入力を避けられます。

> **ヒント**：このセクションが理解できない場合や、すぐに始めたい場合は、
> **このセクションをスキップして方法1（コマンドライン引数）を使用できます。**

`accelerate config` の目的は次のとおりです：

**ハードウェア環境（GPU の数、混合精度など）を設定ファイルとして保存し、
今後 `accelerate launch` を実行する際に、これらのパラメータを繰り返し入力する必要をなくします。**

LeRobot の学習ロジックは変更されず、パラメータの繰り返し入力が減るだけです。

**マルチ GPU を時々しか使用しない**場合や、初めて試す場合は、**使用しなくてもまったく問題ありません**。

---

次を実行します：

```bash
accelerate config
```

対話形式の設定では、一般的な単一マシンでのマルチ GPU 環境の場合、次のように選択できます：

- 計算環境：このマシン
- マシンの数：1
- プロセス数：使用する GPU の数（通常は GPU の台数と同じ）
- 使用する GPU の ID：そのまま Enter キーを押します（すべての GPU を使用）
- 混合精度：
  - fp16 を推奨
  - GPU が bf16 に対応していることを確認できた場合は、bf16 も選択可能

設定後、次のコマンドで学習できます：

```bash
accelerate launch $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --wandb.enable=true
```

**マルチ GPU 学習が学習パラメータに与える影響と調整方法**

LeRobot は、ユーザーの知らないうちに学習動作が変わることを避けるため、GPU の数に基づいて学習率や学習ステップ数を自動調整しません。これは、一般的に使用される他の分散学習フレームワークとは異なります。

**マルチ GPU 学習用にハイパーパラメータを調整**する場合は、以下の手順に従って手動で行う必要があります。

**ステップ数への影響と調整方法**

マルチ GPU では実効バッチサイズ（バッチサイズ × GPU 数）が大きくなるため：

（直感的に理解するために、学習を歩行に例えると、GPU が1台の場合は1歩で1メートル、2台の場合は1歩で2メートル進みます。同じ距離（モデルが学習するデータの総量）に到達するには、GPU 2台での学習ではステップ数を半分にする必要があります。同様に、GPU が n 台の場合は 1/n になります。）

したがって、複数の GPU で学習する場合は、学習ステップ数を適切に減らす必要があります。

単一 GPU での学習：

- バッチサイズ = 8
- ステップ数 = 100000

GPU 2台での学習（実効バッチサイズは16になる）：

- バッチサイズを引き続き8に設定した場合
- ステップ数を50000に減らせます

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --batch_size=8 \
  --steps=50000 \
  --dataset.repo_id=lerobot/pusht \
  --policy=act
```

**学習率への影響と調整方法**

複数の GPU を使用する場合、各ステップの更新でより多くのサンプルが使用されます。

モデルの「学習速度」を単一 GPU の場合と同程度に保ちたい場合は、
通常、GPU の数に比例して学習率を上げる必要があります。

- 新しい学習率 = 単一 GPU の学習率 × GPU の数

例えば：

単一 GPU の学習率（optimizer.lr）が 1e-4 の場合、
GPU を2台使用するときは 2e-4 に変更できます：

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --optimizer.lr=2e-4 \
  --dataset.repo_id=lerobot/pusht \
  --policy=act
```

注意：

これらは必須のルールではなく、一般的な推奨事項です。

調整方法がわからない場合は、次のようにすることもできます：

- 学習率を変更しない
- 学習ステップ数を変更しない

学習プロセスが安定していれば、結果は引き続き使用できます。

より高度な設定やトラブルシューティングについては、[Accelerate](https://huggingface.co/docs/accelerate/index) のドキュメントを参照してください。多数の GPU を使用した学習について詳しく知りたい場合は、優れたガイドである [Ultrascale Playbook](https://github.com/huggingface/ultrascale-playbook) をご覧ください。
</TabItem>

<TabItem value="async-inference" label="非同期推論（オプション）">

非同期推論を使用しない場合、LeRobot の制御フローは従来の逐次的な同期推論として理解できます。ポリシーがアクションチャンクを予測して実行し、次の予測を待ちます。大規模なモデルでは、ロボットが新しいアクションチャンクを待つ間に目立つ停止が生じることがあります。非同期推論の目的は、ロボットが現在のアクションチャンクを実行している間に次のチャンクを事前に計算し、待機時間を減らして応答性を向上させることです。非同期推論は、ACT、OpenVLA、Pi0、SmolVLA など、アクションチャンクを出力する LeRobot 対応のポリシーに適用できます。推論と実際の制御が分離されているため、非同期推論では、より高性能なマシンを遠隔でロボットの推論に使用することもできます。

非同期推論について詳しくは、Hugging Face の[ブログ記事](https://huggingface.co/blog/async-robot-inference)をご覧ください。

基本的な概念をいくつか紹介します：

- **クライアント**：ロボットアームとカメラに接続し、観測データ（画像、ロボットの姿勢など）を収集してサーバーに送信します。また、サーバーからアクションチャンクを受信し、順番に実行します。
- **サーバー**：計算能力を提供するデバイスです。カメラとロボットのデータを受信し、アクションチャンクを推論（計算）してクライアントに返します。ロボットとカメラに接続された同じデバイス、同じ LAN 上の別のコンピュータ、またはクラウドサーバーを使用できます。
- **アクションチャンク**：サーバー側の推論を通じてポリシーが生成する、一連のロボットアームの動作コマンドです。
- **同期推論**：1つのチャンクを予測して実行します。ロボットには、次のチャンクの推論を待つ待機時間が生じます。モデルが大きく計算能力が不足している場合、推論による待ち時間が長くなり、アームは動いてから停止し（推論）、再び動きます。
- **非同期推論**：同期推論とは異なり、ロボットが現在のチャンクを実行している間に、サーバーは次のチャンクをすでに計算しています。重複する部分を統合することで、より応答性の高い制御を実現します。

**非同期推論の3つのデプロイシナリオ**

**1. 単一マシンへのデプロイ**

ロボット、カメラ、クライアント、サーバーがすべて同じデバイス上にあります。
これは最もシンプルなケースです。サーバーは127.0.0.1で待ち受け、クライアントも127.0.0.1:ポートに接続します。公式ドキュメントのコマンド例はこのシナリオに従っています。

**2. LANへのデプロイ**

ロボットとカメラを軽量なデバイスに接続し、ポリシーサーバーを同じLAN上の別の高い計算能力を持つデバイスで実行します。
この場合、サーバーは他のマシンからアクセス可能なアドレスで待ち受ける必要があり、クライアントは127.0.0.1ではなくサーバーのLAN IPアドレスに接続する必要があります。

**3. ネットワーク間 / クラウドへのデプロイ**

ポリシーサーバーを外部からアクセス可能なクラウドホストで実行し、クライアントはパブリックネットワーク経由で接続します。
この方法では、クラウドホストのより高性能なGPUを活用できます。ネットワークの状態が良好であれば、往復時間（ネットワーク遅延）は推論時間に比べて比較的小さくなる可能性がありますが、実際のネットワーク環境によって異なります。

> セキュリティに関する注意：LeRobotの非同期推論パイプラインには、認証されていないgRPCとpickleのデシリアライズに関するリスクがあります。サーバーが重要な情報やサービスをホストしている場合、パブリックネットワークへのデプロイ時にサービスをインターネットに直接公開することは推奨されません。より安全な方法として、VPNやSSHトンネリングを使用するか、少なくともセキュリティグループの送信元IPをクライアントのパブリックIPに制限してください。

**非同期推論のデプロイを開始する**

**ステップ1：環境設定**

まず、非同期推論に必要な追加の依存関係をpipでインストールします。クライアントとサーバーの両方に、追加の依存関係を含めてlerobotをインストールする必要があります：

```bash
pip install -e ".[async]"
```

**ステップ2：ネットワークの設定と確認**

**1. プロキシの問題**

ターミナルにプロキシの環境変数が設定されていて接続に問題が発生する場合は、一時的に解除できます：

```bash
unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY
```

注：上記のコマンドは現在のターミナルセッションにのみ影響します。新しいターミナルウィンドウを開いた場合は、再度実行する必要があります。

**2. ファイアウォール / セキュリティグループでポートを許可する**

- 単一マシンへのデプロイ：通常は省略できます。
- LANへのデプロイ：サーバー側で待ち受けポートを許可する必要があります。
  LANで待ち受けポートを許可する例（サーバー上で実行）：

```bash
sudo ufw allow 8080/tcp
```

- クラウドへのデプロイ：クラウドサーバーのセキュリティグループでポートを許可する必要があります。また、送信元IPを制限することが望ましいです。

クラウドサーバーで実行する場合：
サーバー管理ページのセキュリティグループでポート8080を許可するか、すでに許可されている別のポートを使用します。方法はクラウドプロバイダーによって異なります。

**3. IPアドレスの確認**

単一マシンへのデプロイでは、このステップを省略できます（IPは常に127.0.0.1です）。

**4. 接続テスト**

- 単一マシンへのデプロイ：このステップを省略します。
- LAN / クラウドへのデプロイ：クライアントがサーバーのポートにアクセスできるかテストすることを推奨します：

```bash
nc -vz <LAN_IP_address> 8080
```

```bash
nc -vz <server_public_IP> 8080
```

**ステップ3：サービスの起動**

**シナリオA：単一マシンへのデプロイ**

1つのターミナルでローカルサービスを起動します：

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=127.0.0.1:8080
```

正常に起動したら、このターミナルを開いたままにし、別のコマンドを実行するために新しいターミナルを開く必要があります。

**シナリオB：LANへのデプロイ**

サーバー上で実行します：

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=0.0.0.0:8080
```

クライアントが接続する際、`--server_address`にはサーバーのLAN IPアドレスを使用します：`<LAN_IP_address>:8080`。

**シナリオC：クラウドサーバーへのデプロイ**

サーバー上で実行します：

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=0.0.0.0:8080
```

クライアントが接続する際、`--server_address`にはサーバーのパブリックIPアドレスを使用します：`<server_public_IP>:8080`。

**ステップ4：推論パラメーターの選択**

クライアント上で実行します：

```bash
python -m lerobot.async_inference.robot_client \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --server_address=127.0.0.1:8080 \
  --actions_per_chunk=50 \
  --chunk_size_threshold=0.5 \
  --fixed_update_fps=30 \
  --visualize_action_queue=false
```

主なパラメーターの説明：

- `--server_address`：サーバーアドレス。単一マシンでは`127.0.0.1:port`を使用し、LAN / クラウドではサーバーのIPを使用します。
- `--actions_per_chunk`：各アクションチャンクのサイズ（アクション数）。値を大きくすると推論頻度は低くなりますが、各推論の結果はより安定します。値を小さくすると動作はより滑らかになりますが、サーバーの推論負荷が高くなります。
- `--chunk_size_threshold`：古いアクションチャンクと新しいアクションチャンクをブレンドするしきい値。古いチャンクがこの割合まで実行されると、新しいチャンクとのブレンドが始まります。
- `--fixed_update_fps`：制御コマンドの送信頻度。ロボットアームの動作の滑らかさに対応します。
- `--visualize_action_queue`：実行時にアクションキューのサイズを可視化するかどうか。有効にすると、キューが頻繁に底をついていないかを直感的に確認でき、チャンクあたりのアクション数とチャンクサイズのしきい値の調整に役立ちます。

**ステップ5：ロボットの動作に基づくパラメーターの調整**

非同期推論には、同期推論にはない、調整が必要な追加パラメーターが2つあります：

- `--actions_per_chunk`：各アクションチャンクのサイズ。ロボットの動作が途切れたりぎくしゃくしたりする場合はこの値を大きくし、ロボットの応答に目立つ遅延がある場合は小さくします。
- `--chunk_size_threshold`：古いアクションチャンクと新しいアクションチャンクをブレンドするしきい値。通常は`0.5`から試し始めます。

非同期推論ではバランスが必要です。サーバーのアクションチャンク生成速度は、クライアントの消費速度以上でなければなりません。そうでない場合、アクションキューが空になり、ロボットの動作が途切れ始めます（キューの可視化グラフが底に達することで確認できます）。

</TabItem>
</Tabs>
