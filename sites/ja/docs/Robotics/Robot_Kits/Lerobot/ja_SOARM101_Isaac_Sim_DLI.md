---
title: SO-ARM101 Isaac Sim DLI シミュレーションとデータ収集
description: Isaac Sim 6.1 で SO-ARM101 のバイアル仕分けシーンを実行し、ロボットを遠隔操作して、実機のフォロワーを連携させ、LeRobot データを収集します。
keywords:
  - SO-ARM101
  - Isaac Sim
  - NVIDIA DLI
  - LeRobot
slug: /soarm101_isaac_sim_dli
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/isaac%20sim/isaac_sim_dli.gif
last_update:
  date: 11/16/2026
  author: ZhuYuan
url: https://wiki.seeedstudio.com/ja/soarm101_isaac_sim_dli/
createdAt: '2026-11-16'
updatedAt: '2026-11-24'
---

import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Isaac Sim 6.1 を使用した SO-ARM101 のデータ収集

<div className="rebot-page soarm-guide">

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/isaac%20sim/isaac_sim_dli.gif" width={800} height={500} style={{height: 'auto'}} alt="SO-ARM101 data collection demo in Isaac Sim" />
</div>

Isaac Sim 6.1 を使用して SO-ARM101 でバイアルを仕分け、LeRobot 形式でデータを記録し、ACT の学習を検証します。キーボードを使用するか、実機のリーダーを接続するか、実機のフォロワーをシミュレーションと連携させることができます。

## 推奨学習手順

<div className="rebot-step-flow soarm-learning-path">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4><a href="#2-install-isaac-sim-61">環境をセットアップする</a></h4>
    <p>Isaac Sim をインストールし、シーンのアセットをダウンロードして、LeRobot をセットアップします。</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4><a href="#5-connect-and-calibrate-the-so-arm101">アームをキャリブレーションする</a></h4>
    <p>シリアルポートを確認し、使用する実機のアームをキャリブレーションします。</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4><a href="#6-start-teleoperation-and-collect-data">遠隔操作して記録する</a></h4>
    <p>制御モードを選択し、バイアル仕分けタスクを記録します。</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">
    <h4><a href="#7-inspect-visualize-and-replay-the-dataset">確認して再生する</a></h4>
    <p>両方のカメラ映像を動作と照らし合わせて確認し、エピソードを再生します。</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">
    <h4><a href="#9-train-an-act-policy">ACT を学習させる</a></h4>
    <p>記録したデータを使って学習ワークフローを検証します。</p>
  </div>
</section>

</div>

## 1. 要件

:::warning
**GPU の要件。** RTX 3080 12 GB や RTX 4070 Ti SUPER 16 GB など、VRAM が 12 GB 以上の NVIDIA RTX GPU と、最新のドライバーを使用してください。

ロボット、3 つのカメラビュー、物理シミュレーションが同時に実行されます。VRAM が 8 GB の場合、デフォルトのレンダラーによってデスクトップコンポジターが数分以内に過負荷になることがあります。画面がフリーズしてマウスやキーボードに反応しなくなり、強制再起動が必要になる場合があります。Isaac Sim 自体は実行を続け、ログを書き込んでいる可能性があります。開発中、組み込みの負荷軽減策と `--single-viewport` を有効にしていても、VRAM 8 GB のノートパソコンが 2 回フリーズしました。安定して動作させるには、VRAM が 12 GB 以上の GPU を使用してください。

GPU の VRAM が 8 GB の場合は、レンダリング負荷を軽減する方法についてセクション 10 を参照してください。それでもシステムがフリーズする可能性があります。
:::

| 項目 | 要件 |
| --- | --- |
| オペレーティングシステム | Ubuntu 22.04。Isaac Sim 6.1 は Ubuntu 24.04 にも対応しています。 |
| GPU とドライバー | VRAM が 12 GB 以上の NVIDIA RTX と、最新の NVIDIA ドライバー。 |
| シミュレーションソフトウェア | Isaac Sim 6.1 スタンドアロンパッケージ。 |
| Python 環境 | Python 3.12 の仮想環境を作成するために [uv](https://docs.astral.sh/uv/getting-started/installation/) をインストールします。 |
| 実機のアーム | 実機で遠隔操作するには、SO-ARM101 リーダーアームを USB で接続します。実機フォロワーモードでは、フォロワーアームも接続します。 |

以下のディレクトリ構成を使用します。

```text
~
├── isaacsim/                 # Isaac Sim 6.1 installation directory
└── rebot_lerobot/
    └── .venv/bin/python      # LeRobot virtual environment
```

## 2. Isaac Sim 6.1 をインストールする

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>展開してインストールする</h4>

[NVIDIA のダウンロードページ](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/download.html)から `isaac-sim-standalone-6.1.0-linux-x86_64.zip`（約 12.4 GB）をダウンロードします。`~/isaacsim` に展開し、インストール後のスクリプトを実行します。

```bash
unzip isaac-sim-standalone-6.1.0-linux-x86_64.zip -d ~/isaacsim
cd ~/isaacsim
./post_install.sh
```

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>互換性を確認する</h4>

互換性チェッカーを実行し、システムが要件を満たしていることを確認します。

```bash
./isaac-sim.compatibility_check.sh     # Expected output: System checking result: PASSED
```

  </div>
</section>

</div>

- `./isaac-sim.sh` で初めて起動する際は、シェーダーのコンパイルに数分かかる場合があります。
- Isaac Sim を別の場所にインストールした場合は、シミュレーションを起動する前に `ISAACSIM_ROOT` をインストールディレクトリに設定してください。セクション 6 を参照してください。
- 起動ログに表示される IOMMU、DLSS-RR、PCIe リンク幅の警告は、チュートリアルの実行を妨げません。

## 3. コードを取得する（Git LFS が必要）

:::warning
ロボット、カメラマウント、作業台、バイアル、バイアルラックには、Git LFS に保存された USD アセットが使用されています。Isaac Sim が完全なアセットを読み込めるように、クローンする前に `git-lfs` をインストールしてください。
:::

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>リポジトリをクローンしてアセットをダウンロードする</h4>

```bash
sudo apt update
sudo apt install -y git-lfs

cd ~
git clone https://github.com/Seeed-Projects/rebot-arm-dli-isaacsim.git
cd rebot-arm-dli-isaacsim
git lfs install
git lfs pull
```

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>USD ファイルを確認する</h4>

アセットが正しくダウンロードされたことを確認します。

```bash
du -sh assets/
# Expected size: about 157 MB

head -c 8 assets/so101/SO-ARM101-USD-NO-CAMERA.usd
# Expected output: PXR-USDC. If you see version, run git lfs pull again.
```

  </div>
</section>

</div>

## 4. LeRobot 環境をセットアップする

```bash
mkdir ~/rebot_lerobot
cd ~/rebot_lerobot
sudo apt update
sudo apt install -y ffmpeg

# Clone the repository
git clone https://github.com/Seeed-Projects/lerobot.git

# Create a virtual environment with Python 3.12
uv venv --python 3.12 .venv
source .venv/bin/activate

# Install LeRobot with the dataset and visualization extras
uv pip install -e "./lerobot[core_scripts,feetech,training]"

# Install the SO-ARM101 servo dependency
uv pip install feetech-servo-sdk
```

> `[dataset,viz]` の追加オプションにより、`datasets`、`Pillow`、`av`、`rerun` などの依存パッケージがインストールされます。これらの依存パッケージがない場合、エピソードの変換に失敗し、ターミナルに `[dataset-error]` が表示されます。

## 5. SO-ARM101 を接続してキャリブレーションする

実機のリーダーアームを電源に接続し、USB データケーブルを接続します。`lerobot-find-port` を実行して、リーダーとフォロワーのポートを特定します。例ではリーダーに `/dev/ttyACM1`、フォロワーに `/dev/ttyACM0` を使用しています。実際のポートパスに置き換えてください。プロジェクトのデフォルトのデバイス ID に合わせて、キャリブレーションを `so101_leader` と `so101_follower` の名前で保存します。

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### リーダーアームをキャリブレーションする

```bash
source ~/rebot_lerobot/.venv/bin/activate

lerobot-calibrate \
  --teleop.type=so101_leader \
  --teleop.port=/dev/ttyACM1 \
  --teleop.id=so101_leader
```

指示が表示されたら、各関節を可動範囲の中間位置に動かし、Enter キーを押します。次に、各関節を可動範囲全体にわたって動かし、もう一度 Enter キーを押して保存します。[LeRobot SO-101 のキャリブレーションデモ](https://huggingface.co/docs/lerobot/so101#calibrate)を参照してください。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### フォロワーアームをキャリブレーションする

フォロワーをシミュレーションと連携させる前にキャリブレーションします。同じ手順で中間位置と可動範囲全体を設定し、コマンドがキャリブレーションを保存して終了するまで待ちます。

```bash
source ~/rebot_lerobot/.venv/bin/activate

lerobot-calibrate \
  --robot.type=so101_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.id=so101_follower
```

  </div>
</section>

</div>

## 6. 遠隔操作を開始してデータを収集する

プロジェクトディレクトリを開きます。Isaac Sim が別の場所にインストールされている場合は、現在のターミナルで `export ISAACSIM_ROOT=/path/to/isaacsim` を実行します。

```bash
cd ~/rebot-arm-dli-isaacsim
```

### 遠隔操作モードを選択する

<Tabs>
<TabItem value="leader" label="実機リーダー">

実機のリーダーを使用してシミュレーション内のアームを制御します。ステータス `src=LEADER` は、シミュレーションがリーダーに追従していることを示します。

```bash
./run_so101.sh --leader-port /dev/ttyACM1 --no-follower
```

</TabItem>
<TabItem value="follower" label="実機フォロワー">

実機のフォロワーを連携させるには、まず両方の実機アームを似た姿勢にしてから、以下のコマンドを実行します。ステータス `src=FOLLOWER` は、シミュレーションがフォロワーの測定された関節位置に追従していることを示します。

```bash
./run_so101.sh --leader-port /dev/ttyACM1 --follower-port /dev/ttyACM0
```

</TabItem>
<TabItem value="keyboard" label="キーボード">

実機のリーダーを使わずにシミュレーション内のアームを制御するには、シミュレーションを開始し、3D ビューポートをクリックして、`Y` を押してキーボードモードに入ります。

```bash
./run_so101.sh --no-start-bridge
```

| キー | キーボードモードでの操作 |
| --- | --- |
| `W` / `S` / `A` / `D` | エンドエフェクターを前後左右に移動する |
| `↑` / `↓` | エンドエフェクターを上下に移動する |
| `Q` / `E` | 手首を回転させる |
| `Z` / `C` | エンドエフェクターのピッチを調整する |
| `G` | グリッパーの開閉を切り替える |
| `B` | 移動幅を 5 mm と 15 mm の間で切り替える |

</TabItem>
</Tabs>

### バイアル仕分けタスクを記録する

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>シーンをリセットする</h4>

シミュレーションのビューポートをクリックし、`R` を押して3本のバイアルをリセットし、シーンを再びランダム化します。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>記録を開始する</h4>

リーダーモードでは `S`、キーボードモードでは `T` を押して記録を開始します。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>バイアルを仕分ける</h4>

3本のバイアルを1本ずつラックに立てて置きます。グリッパーがバイアルに近づくと、ガイドラインを使って把持距離を判断できます。ターミナルには `[GRASP]` と `[RELEASE]` が表示されます。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">
    <h4>エピソードを保存する</h4>

記録キーをもう一度押してエピソードを保存します。リーダーモードでは、`C` を押して破棄することもできます。

  </div>
</section>

</div>

データセットは `~/rebot-arm-dli-isaacsim/datasets/so101_vials_front_side` に書き込まれ、ID は `local/so101_vials_front_side`、タスクテキストは `Put the three vials into the vial rack` です。各記録には、SO-ARM101 の関節とグリッパーのデータ、および手首カメラと俯瞰カメラの30 FPSの映像が含まれます。

### カメラ映像

| ![正面](https://media.githubusercontent.com/media/Seeed-Projects/rebot-arm-dli-isaacsim/6235773b9475f56b434d30be47105e8d34f9c4ac/media/so101_camera_previews/so101_front.png) | ![側面](https://media.githubusercontent.com/media/Seeed-Projects/rebot-arm-dli-isaacsim/6235773b9475f56b434d30be47105e8d34f9c4ac/media/so101_camera_previews/so101_side.png) | ![外部](https://media.githubusercontent.com/media/Seeed-Projects/rebot-arm-dli-isaacsim/6235773b9475f56b434d30be47105e8d34f9c4ac/media/so101_camera_previews/so101_external.png) |
| --- | --- | --- |
| 手首カメラ `front`（記録対象） | 側面カメラ `side`（表示用） | 俯瞰カメラ `external`（記録対象） |

## 7. データセットの確認、可視化、再生

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### 映像と動作の同期を確認する

```bash
source ~/rebot_lerobot/.venv/bin/activate

lerobot-dataset-viz \
  --repo-id local/so101_vials_front_side \
  --root ~/rebot-arm-dli-isaacsim/datasets/so101_vials_front_side \
  --mode local \
  --episode-index 0
```

両方の映像が動作と状態に同期していることを確認します。黒いフレーム、フリーズしたフレーム、視界を遮る物体がないか確認します。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Isaac Sim で動作を再生する

最初のターミナルでシミュレーション受信プログラムを起動します。

```bash
cd ~/rebot-arm-dli-isaacsim
./run_so101.sh --no-start-bridge --no-recording --no-dr
```

2つ目のターミナルでエピソード0を再生します。連続再生するには `--loop` を追加します。

```bash
source ~/rebot_lerobot/.venv/bin/activate
cd ~/rebot-arm-dli-isaacsim
PYTHONPATH=scripts python scripts/replay_episode_so101.py --episode 0
```

  </div>
</section>

</div>

## 8. ハードウェアなしで検証する

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>関節の追従と記録を確認する</h4>

次のコマンドは、シミュレーションされたリーダーを使用して関節の追従を確認します。2つ目のコマンドでは、両方のカメラ、H.264 エンコーディング、LeRobot データセットの出力も確認します。

```bash
cd ~/rebot-arm-dli-isaacsim
./run_so101.sh --headless --test
./run_so101.sh --headless --test --test-recording
```

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>別のテスト用データセットを生成する</h4>

シミュレーションによる記録を2件生成するには、次のコマンドを実行します。この例では、通常の記録とは別のディレクトリに検証データを書き込みます。

```bash
./run_so101.sh --headless --auto-record 2 \
  --dataset-root datasets/so101_vials_smoke_test \
  --repo-id local/so101_vials_smoke_test
```

  </div>
</section>

</div>

## 9. ACT ポリシーを学習する

学習ワークフローを検証するため、通常の記録ディレクトリにあるデータを使って ACT の学習を60ステップ実行します。学習済みモデルと関連ファイルは、出力ディレクトリ内の `checkpoints/last/pretrained_model/` に保存されます。

```bash
source ~/rebot_lerobot/.venv/bin/activate
lerobot-train \
  --policy.type=act \
  --policy.push_to_hub=false \
  --dataset.repo_id=local/so101_vials_front_side \
  --dataset.root=~/rebot-arm-dli-isaacsim/datasets/so101_vials_front_side \
  --output_dir=~/rebot_lerobot/outputs/train/act_so101 \
  --steps=60 --batch_size=4 --num_workers=2
```

## 10. 既知の問題

SO-ARM101 のシーンでは、デフォルトでパストレーシングが使用されます。レンダリング負荷が高すぎる場合は、`--single-viewport` を使用すると、両方のカメラを記録しながらメインのビューポートのみを表示できます。`--realtime-renderer` を使用すると、リアルタイムレンダリングに切り替わります。リアルタイム映像にはノイズが多くなる場合があります。

```bash
cd ~/rebot-arm-dli-isaacsim
./run_so101.sh --no-start-bridge --no-recording --single-viewport --realtime-renderer
```

## 11. トラブルシューティング

<details className="rebot-demo-details">
<summary>シリアルポートにアクセスできない</summary>

デバイスのポートとデータケーブルを確認します。アカウントにシリアルポートへのアクセス権限がない場合は、`sudo usermod -aG dialout "$USER"` を実行し、サインアウトしてから再度サインインして、もう一度試してください。

</details>

<details className="rebot-demo-details">
<summary>シミュレーションと実機のアームの姿勢が異なる</summary>

両方のアームのシリアルポートとキャリブレーション ID を確認します。各関節のキャリブレーションの中点と可動範囲を再確認します。

</details>

<details className="rebot-demo-details">
<summary>Isaac Sim の Python が見つからない</summary>

インストールディレクトリに `python.sh` が含まれていることを確認し、`ISAACSIM_ROOT` にそのディレクトリを設定します。

</details>

<details className="rebot-demo-details">
<summary>シーンのアセットが見つからない</summary>

プロジェクトディレクトリで `git lfs pull` を実行し、セクション3の説明に従ってアセットを確認します。

</details>

<details className="rebot-demo-details">
<summary>記録時に <code>[dataset-error]</code> が表示される</summary>

セクション4の LeRobot 仮想環境と追加依存関係 `[dataset,viz]` を確認します。

</details>

<details className="rebot-demo-details">
<summary>ターミナルに <code>[watchdog] リーダーデータがタイムアウトしました</code> と表示される</summary>

リーダーの USB 接続とシリアルブリッジプロセスを確認します。通信が中断されている間、シミュレーションは最後の目標値を保持します。

</details>

<details className="rebot-demo-details">
<summary>上流の MIT ライセンス</summary>

MIT ライセンス

著作権 (c) 2026 reBot Arm DLI Isaac Sim 貢献者

本ソフトウェアおよび関連文書ファイル（以下「本ソフトウェア」）の複製を取得するすべての人に対し、以下の条件に従うことを条件として、本ソフトウェアを無制限に扱うことを無償で許可します。これには、本ソフトウェアの複製を使用、複製、変更、結合、公開、頒布、サブライセンス、および／または販売する権利、ならびに本ソフトウェアを提供された人に同様の行為を許可する権利が含まれますが、これらに限定されません。

上記の著作権表示および本許諾表示は、本ソフトウェアのすべての複製または重要な部分に含めるものとします。

本ソフトウェアは「現状のまま」提供され、商品性、特定目的への適合性および権利非侵害の保証を含むがこれらに限定されない、明示または黙示のいかなる保証もありません。著作者または著作権者は、契約、不法行為その他の行為に基づくか否かを問わず、本ソフトウェアまたはその使用その他の取り扱いから生じる、またはそれらに起因もしくは関連するいかなる請求、損害その他の責任についても、一切責任を負いません。

</details>

</div>
