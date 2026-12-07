---
description: この Wiki では、reBot Arm B601-DM を使用して LeRobot フレームワーク内でデータ収集と学習を行うための完全なガイドを提供します。
title: B601-DM と LeRobot
keywords:
  - Lerobot
  - Huggingface
  - ロボットアーム
  - rebot arm
  - ロボット
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/b601dm_zeroposition.jpg
slug: /rebot_arm_b601_dm_lerobot
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-04-15
  author: LiuJunjie
translation:
  skip: [zh-CN]
createdAt: '2026-04-09'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_dm_lerobot/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# LeRobot で reBot Arm B601-DM を使用する

<div className="sensecraft-banner">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ ノーコード · 環境構築不要</span>
    <p className="sensecraft-banner__title">セットアップを省略して、1 つのアプリで reBot Arm と LeRobot を実行</p>
    <p className="sensecraft-banner__lead">SenseCraft Robotics は、SO-ARM101、reBot Arm 102 + B601-RS、B601-DM に対応した Seeed のノーコードプラットフォームです。ガイド付きインターフェースからアームの接続、キャリブレーション、デモンストレーションの収集、学習、推論を実行できます。Python 環境やターミナルは不要です。</p>
    <ul className="sensecraft-banner__points">
      <li>✅ 6 ステップのガイド付きワークフロー</li>
      <li>✅ クラウド学習 — ローカル GPU 不要</li>
      <li>✅ Windows / macOS クライアント</li>
      <li>✅ SO-ARM101 · B601-RS · B601-DM</li>
    </ul>
  </div>
  <div className="sensecraft-banner__actions">
    <a className="sensecraft-banner__cta" href="https://sensecraft.seeed.cc/en/download?utm_source=rebot_wiki&utm_medium=wiki&utm_campaign=sensecraft_banner" target="_blank" rel="noopener noreferrer">SenseCraft Robotics へ ↗</a>
    <a className="sensecraft-banner__link" href="/ja/sensecraft_robotics/">ソフトウェアガイド</a>
  </div>
</div>

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
    <a href="./LICENSE">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
    </a>
    <img src="https://img.shields.io/badge/Python-3.12+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>6 自由度ロボットアーム · 複数モーター対応 · 運動学ソルバー · 軌道計画 · 完全オープンソース</strong>
</p>

[reBot Arm B601-DM](https://wiki.seeedstudio.com/ja/rebot_b601_dm_getting_started/) は、身体性知能の学習のハードルを下げることを目的として Seeed が立ち上げたオープンソースのロボットアームプロジェクトです。すべての構造設計とコードを惜しみなく公開し、誰もがロボット技術を利用できるようにしています。

[LeRobot](https://github.com/huggingface/lerobot/tree/main) は、PyTorch を使用した実世界のロボティクス向けに、モデル、データセット、ツールを提供することに取り組んでいます。ロボティクスへの参入障壁を下げ、誰もがデータセットや事前学習済みモデルの共有に貢献し、その恩恵を受けられるようにすることを目指しています。LeRobot は、模倣学習と強化学習を中心に、実世界での応用が検証された最先端の手法を統合しています。事前学習済みモデル、人間が収集したデモンストレーションを含むデータセット、シミュレーション環境を提供しており、ロボットを組み立てることなく始められます。

<GitHubStarButton owner="Seeed-Projects" repo="lerobot" />

この Wiki では、reBot-DevArm のデバッグチュートリアルを提供し、LeRobot フレームワーク内でデータ収集と学習を行います。

:::caution
Seeed Studio のチュートリアルは、公式ドキュメントに厳密に従って更新されています。解決できないソフトウェアや環境の問題が発生した場合は、まず記事末尾の FAQ を確認するか、カスタマーサービスに連絡して SeeedStudio LeRobot ディスカッショングループに参加してください。こちらでも質問できます：[LeRobot GitHub](https://github.com/huggingface/lerobot) または [Discord チャンネル](https://discord.gg/8TnwDdjFGU)。
:::

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/PoMv3mw8SGk" title="youtube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## 初期システム環境

<Tabs groupId="lerobot-platform">
<TabItem value="ubuntu-x86" label="Ubuntu x86">

- Ubuntu 22.04/Ubuntu 24.04
- CUDA 12 以降に対応した NVIDIA GPU（オプション、GPU による学習と推論の高速化用）
- Python 3.12
- Torch 2.6（CPU ビルドでは基本的なワークフローを実行できます。GPU による高速化には CUDA ビルドが必要です）

</TabItem>
<TabItem value="jetson-orin" label="Jetson Orin">

- Jetson JetPack 6.0 および 6.1。6.2 はサポートされていません
- Python 3.12
- Torch 2.3 以降

</TabItem>
</Tabs>

## LeRobot のインストール

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/mWrWeqAPDSY" title="youtube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

LeRobot は CPU のみのマシンにもインストールでき、基本的なワークフローを実行できます。GPU による学習や推論の高速化が必要な場合は、コンピューターに NVIDIA GPU が搭載されていることを確認し、CUDA のバージョンに合った PyTorch と Torchvision をインストールしてください。

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      #### 1. Miniforge のインストール

```bash
cd ~
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh

~/miniforge3/bin/conda init bash
source ~/.bashrc
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      #### 2. LeRobot リポジトリのクローン

```bash
mkdir ~/rebot_lerobot
cd ~/rebot_lerobot
git clone https://github.com/Seeed-Projects/lerobot.git
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      #### 3. Conda 環境の作成と LeRobot のインストール

:::tip
機能パッケージの詳細な機能については、以下を参照してください：

- [lerobot-teleoperator-rebot-arm-102](https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102)
- [lerobot-robot-seeed-b601](https://github.com/Seeed-Projects/lerobot-robot-seeed-b601)

:::

lerobot リポジトリには、すでに pyproject.toml が含まれています。conda 環境を作成し、すべての依存関係をインストールします。

```bash
cd ~/rebot_lerobot

# Create conda environment (Python 3.12)
conda create -y -n lerobot python=3.12

# Activate environment
conda activate lerobot

# Install lerobot main project (editable mode)
pip install -e ./lerobot

# Add dependency packages
pip install lerobot-teleoperator-rebot-arm-102
pip install lerobot-robot-seeed-b601
pip install motorbridge
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      #### 4. 動画関連の依存関係のインストール

ffmpeg は動画のデコードに必要な依存パッケージです。conda でインストールします：

```bash
conda install ffmpeg -c conda-forge
```

:::tip
**バージョンに関する注意事項**：

- デフォルトでは ffmpeg 7.X がインストールされます（libsvtav1 エンコーダーに対応）
- バージョンの互換性に問題が発生した場合は、ffmpeg 7.1.1 を指定できます：

  ```bash
  conda install ffmpeg=7.1.1 -c conda-forge
  ```

- `ffmpeg -encoders | grep svtav1` で libsvtav1 エンコーダーがサポートされているか確認できます

:::

<Tabs groupId="lerobot-platform" className="rebot-linked-platform-content">
<TabItem value="ubuntu-x86" label="Ubuntu x86">

Ubuntu x86 では、動画関連の依存関係について他の設定は必要ありません。ステップ 5 に進んでください。

</TabItem>
<TabItem value="jetson-orin" label="Jetson Orin">

:::note Jetson JetPack 6.0 以降のデバイス

Jetson JetPack 6.0 以降のデバイスでは、以下のコマンドを実行する前に、[このチュートリアル](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch)のステップ 5 に従って GPU 対応の PyTorch と Torchvision をインストールしたことを確認してください。

```bash
conda install -y -c conda-forge "opencv>=4.10.0.84"  # Install OpenCV and other dependencies via conda, for Jetson JetPack 6.0+ only
conda remove opencv   # Uninstall OpenCV
pip3 install opencv-python==4.10.0.84  # Install specific OpenCV version using pip3
conda uninstall numpy
pip3 install numpy==1.26.0  # This version must be compatible with torchvision
```

:::

</TabItem>
</Tabs>

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      #### 5. PyTorch と Torchvision の確認

pip で LeRobot 環境をインストールすると、元の PyTorch と Torchvision が CPU ビルドに置き換わる場合があるため、Python で結果を確認してください。

```bash
python3
```

```python
import torch
print(torch.cuda.is_available())
exit()
```

出力が `False` の場合、現在の環境では CPU 版の PyTorch が使用されています。NVIDIA GPU を搭載していないコンピューターでは想定どおりの結果であり、学習は大幅に遅くなりますが、CPU を使用した基本的なワークフローを続行できます。コンピューターに NVIDIA GPU が搭載されており、GPU による高速化が必要な場合は、[PyTorch の公式ガイド](https://pytorch.org/index.html)から CUDA のバージョンに合った PyTorch と Torchvision をインストールしてください。その場合、最終確認では `True` が返されるはずです。

:::tip
Jetson デバイスを使用している場合は、[このチュートリアル](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.3-Pytorch-and-Tensorflow/README.md#installing-pytorch-on-recomputer-nvidia-jetson)に従って、GPU 対応の PyTorch と Torchvision をインストールしてください。

NVIDIA RTX 50 シリーズの GPU には、CUDA 12.8 以降に対応した PyTorch のプレビュー版が必要です：

```bash
pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/cu128
```

:::

</div>
</section>
</div>

## アームを接続する

:::warning
**安全上の注意：**
JST、XT30、その他のケーブルを接続または取り外す前に、電源を切ってください。すべてのケーブルが正しく接続されていることを確認してから、電源を入れてください。
B601 RS と B601 DM は外観が似ています。間違えないように注意してください。
:::


### reBot Arm 102（リーダーアーム）を取り付けて接続する



<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>reBot Arm 102 を取り付ける</h4>
      <p className="rebot-step-label">ステップ 1</p>

木工用クランプを使用して、reBot Arm 102 を平らなテーブルに固定します。ベースを軽く押して、動かないことを確認してください。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>ケーブルを接続する</h4>
      <p className="rebot-step-label">ステップ 2</p>

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>


接続は次の 2 系統で構成されます：

* **信号経路（アーム -> USB-C ケーブル -> コンピューター）**
  1. アームをコンピューターに接続するための USB-C ケーブルを用意します（**まだコンピューターには接続せず、シリアルポートの割り当てとデバイスのスキャンの手順で接続してください**）。

* **電源経路（アーム -> 12 V 2 A 電源アダプター -> 電源タップ -> 電源オン）**
  1. **12 V 2 A 電源アダプター**をアームの電源コネクターに接続します。
  2. アダプターを電源タップに接続して、アームの電源を入れます。

</div>
</section>

</div>

### B601 DM（フォロワーアーム）を取り付けて接続する

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-follower-wiring-overview-dm-en.png" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      <h4>B601 DM を取り付ける</h4>
      <p className="rebot-step-label">ステップ 3</p>

G クランプを使用して、B601 DM を安定した平らなテーブルに固定します。固定後、アームを左右にゆっくり回して、ベースが動かないことを確認してください。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>ケーブルを接続する</h4>
      <p className="rebot-step-label">ステップ 4</p>

作業を始める前に、電源が切断されていることを確認してください。接続は次の 2 系統で構成されます：

* **信号経路（アーム -> 信号・電源分離ボード -> USB-CAN ドライバーボード -> コンピューター）**
  1. XT30 2+2 ケーブルを使用して、最下部の第 1 モーターを信号・電源分離ボードに接続します。
  2. 2 ピン JST ケーブルを使用して、信号・電源分離ボードを USB-CAN ドライバーボードに接続します。
  3. 3 ピン JST ケーブルを使用して、最下部の第 1 モーターを USB-CAN ドライバーボードに接続します（これはデバッグ用ケーブルであり、接続しなくてもかまいません）。
  4. USB-CAN ドライバーボードをコンピューターに接続するための USB-C データケーブルを用意します（**まだコンピューターには接続せず、シリアルポートの割り当てとデバイスのスキャンの手順で接続してください**）。

* **電源経路（アーム -> 信号・電源分離ボード -> 24 V 電源アダプター -> コンセント -> 電源オン）**
  1. XT30 2+2 ケーブルを使用して、最下部の第 1 モーターを信号・電源分離ボードに接続します。
  2. 信号・電源分離ボードを **24 V 電源アダプター**に接続します。
  3. 電源アダプターをコンセントに接続します。アームが固定され、ケーブルが正しく接続され、周囲に障害物がないことを確認してから、電源を入れます。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-connect-follower-dm-en.webp" />
</div>

</div>
</section>

</div>

## ロボットアームをキャリブレーションする

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/v8Ek1Ad1VWo" title="youtube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

次に、reBot B601-DM ロボットに電源とデータケーブルを接続してキャリブレーションを行い、リーダーアームとフォロワーアームが物理的に同じ位置にあるときに、同じ位置値を持つようにする必要があります。このキャリブレーションにより、ある reBot B601-DM ロボットで学習したニューラルネットワークを別のロボットでも使用できるため、不可欠です。ロボットアームを再キャリブレーションする必要がある場合は、`~/.cache/huggingface/lerobot/calibration/robots` または `~/.cache/huggingface/lerobot/calibration/teleoperators` 内のファイルを完全に削除してから、再キャリブレーションしてください。削除しない場合は、エラーが表示されます。ロボットアームのキャリブレーション情報は、このディレクトリ内の JSON ファイルに保存されます。

まず、次のコマンドを実行してインターフェースの権限を付与します：

```bash
sudo chmod 666 /dev/ttyUSB*  # Leader arm
sudo chmod 666 /dev/ttyACM*  # Follower arm (serial bridge)
```

<Tabs>
<TabItem value="follower-arm" label="フォロワーアーム">

B601-DM のキャリブレーションは、組み立て後に一度だけ行う必要があります。以下がキャリブレーションコマンドです。ゼロ位置（グリッパーを完全に閉じた状態）については図を参照してください。

```bash
sudo chmod 666 /dev/ttyACM*  # follower arm (serial bridge)

lerobot-calibrate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao
```

  <div align="center">
      <img width={800}
      src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/b601dm_zeroposition.jpg" />
  </div>

</TabItem>
<TabItem value="leader-arm" label="リーダーアーム">

キャリブレーションの手順は非常に重要であり、ロボットアームが正常に動作するかどうかに直接影響します。手順を厳守してください。

:::tip
**reBot 102 リーダーのキャリブレーションに関する注意事項**：

- キャリブレーションが始まると、reBot Arm 102 の各サーボの現在位置が**ゼロにリセットされます**
- `joint_ranges`（関節の可動範囲）は、キャリブレーションデータではなく、設定ファイル `config_rebot_arm_102_leader.py` から取得されます
- 関節が常に可動範囲の端付近で動かなくなる場合は、まず `joint_ranges` の設定を確認してください
- 関節の方向は設定ファイルで定義されています。方向が一致しない場合は、再キャリブレーションするのではなく、設定を変更してください
- reBot 102 リーダーは USB-UART モジュールを使用し、通常は `/dev/ttyUSB*` に割り当てられます
- `ls /dev/ttyUSB*` を使用して、実際のポート番号を確認してください

初めて接続する場合、`/dev/ttyACM0` が見つからないというエラーが発生することがあります。これは brltty がシリアルポートを占有しているためです。次の手順を実行してください：

```bash
sudo dmesg | grep ttyUSB #Check the last line shows "disconnected"
sudo apt remove brltty #Remove brltty
```

:::

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/102_zeroposition.jpg" />
</div>

表示される指示に従って、リーダーアームを上図のゼロ位置に移動します。

```bash
sudo chmod 666 /dev/ttyUSB0

lerobot-calibrate \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```

アームを動かさずに保ち、キャリブレーションが完了するまで Enter キーを押してください。

</TabItem>
</Tabs>

:::danger
遠隔操作中にマスター・スレーブ式ロボットアームの電源切断、電源の接触不良、または信号線の脱落が発生した場合は、まずプログラムを停止し、ロボットアームを原点のゼロ位置に戻してください。その後、電源を再接続してプログラムを再起動してください。これにより、データの乱れによるロボットアームの暴走や安全上の危険を防ぎます。
:::

## 遠隔操作する

:::danger
遠隔操作中にマスター・スレーブ式ロボットアームの電源切断、電源の接触不良、または信号線の脱落が発生した場合は、まずプログラムを停止し、ロボットアームを原点のゼロ位置に戻してください。その後、電源を再接続してプログラムを再起動してください。これにより、データの乱れによるロボットアームの暴走や安全上の危険を防ぎます。
:::

まず、シリアルポートの権限を付与します：

```bash
sudo chmod 666 /dev/ttyUSB*  # Leader arm
sudo chmod 666 /dev/ttyACM*  # Follower arm (serial bridge)
```

遠隔操作を実行します：

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/6_hXd_QXO2A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## カメラを追加する

:::danger
遠隔操作中にマスター・スレーブ式ロボットアームの電源切断、電源の接触不良、または信号線の脱落が発生した場合は、まずプログラムを停止し、ロボットアームを原点のゼロ位置に戻してください。その後、電源を再接続してプログラムを再起動してください。これにより、データの乱れによるロボットアームの暴走や安全上の危険を防ぎます。
:::

<Tabs>
<TabItem value="realsense" label="RealSense D435i / D405">

RealSense 深度カメラは、LeRobot に RGB-D 認識機能を提供し、物体認識、点群再構成、卓上での物体操作などのタスクに適しています。ここでは **RealSense D405** と **RealSense D435i** を推奨します。

**RealSense D405**

<div align="center">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD405/D405.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html" target="_blank" rel="noopener noreferrer" aria-label="Buy RealSense D405">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

RealSense D405 は、卓上でのロボットによる物体操作など、高精度な近距離タスク向けに設計された短距離ステレオ深度カメラで、一般的な動作範囲は **7 cm～50 cm** です。

**RealSense D435i**

<div align="center">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD435i/D435i_1.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html" target="_blank" rel="noopener noreferrer" aria-label="Buy RealSense D435i">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

RealSense D435i は、深度センシング、RGB 撮影、IMU を組み合わせており、3D 再構成、SLAM、ロボットの環境認識など、中距離から近距離の用途に適しています。

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>カメラ用ブランチに切り替える</h4>
    <p className="rebot-step-label">ステップ 1</p>

現在、カメラのサポートは `DepthCameraSupport` ブランチで利用できます：

```bash
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

現在のブランチを確認します：

```bash
git branch --show-current
```

出力例：

```bash
DepthCameraSupport
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>LeRobot を編集可能モードでインストールする</h4>
    <p className="rebot-step-label">ステップ 2</p>

RealSense のみを使用する場合：

```bash
pip install -e ".[realsense]"
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>権限を付与する</h4>
    <p className="rebot-step-label">ステップ 3</p>

```bash
sudo chmod a+rw /dev/bus/usb/*/*
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>カメラを検出する</h4>
    <p className="rebot-step-label">ステップ 4</p>

```bash
lerobot-find-cameras realsense
```

このステップでは、次の情報が出力されます：

- カメラのモデル
- シリアル番号
- USB 情報
- デフォルトのストリーム設定

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>RealSense の例</h4>
    <p className="rebot-step-label">ステップ 5</p>

RealSense 2台のテスト：

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
  --robot.cameras='{
    d435i_color: {
      type: realsense_d435i_color,
      serial_number_or_name: "419522072950",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      color_stream_format: rgb8,
      rotation: 0,
      warmup_s: 1
    },
    d435i_depth: {
      type: realsense_d435i_depth,
      serial_number_or_name: "419522072950",
      width: 640,
      height: 480,
      fps: 30,
      max_depth_m: 2.0,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    },
    d405_color: {
      type: realsense_d405_color,
      serial_number_or_name: "409122273421",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      color_stream_format: rgb8,
      rotation: 0,
      warmup_s: 1
    },
    d405_depth: {
      type: realsense_d405_depth,
      serial_number_or_name: "409122273421",
      width: 640,
      height: 480,
      fps: 30,
      depth_alpha: 0.03,
      rotation: 0,
      warmup_s: 5
    }
  }' \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>パラメータに関する注意事項</h4>
    <p className="rebot-step-label">ステップ 6</p>

- `depth_alpha` は深度画像のスケーリング係数を制御し、表示結果や対象の距離範囲に応じて調整できます。
- 3台以上の深度カメラを接続する場合は、全体の安定性を高めるために `fps` を `15` に下げることを推奨します。
- 安定性とリアルタイム性能のバランスを取るため、解像度は `640x480` に保つことを推奨します。

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="orbbec-gemini2" label="Orbbec Gemini2">

<div align="center">
    <img width={800}
    src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/0/-/0-101090144--orbbec-gemini-2-3d-camera.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

同期された RGB ストリームと深度ストリームを提供し、深度画像とカラー画像を正確に位置合わせします。ステレオ深度センシングと内蔵の6軸 IMU を組み合わせることで、物体検出、3D 認識、マッピング、ナビゲーションなどのロボットタスクに適しています。コンパクトな設計と Orbbec SDK の完全なサポートにより、研究と実環境への導入の両方に適しています。

<div align="center">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/Orbbec_Gemini_336/orbbec336.webp" />
</div>

Gemini 336 は Gemini 330 シリーズの新製品です。Gemini 335 の優れた深度性能を継承し、反射のある屋内、高ダイナミックレンジのシーンにおける暗い領域、明るい屋外環境での深度画像の品質をさらに向上させています。ロボット用途では、認識、自己位置推定、物体操作などのタスクに、より安定した高品質の深度データを提供できます。

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>カメラ用ブランチに切り替える</h4>
    <p className="rebot-step-label">ステップ 1</p>

現在、カメラのサポートは `DepthCameraSupport` ブランチで利用できます：

```bash
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

現在のブランチを確認します：

```bash
git branch --show-current
```

出力例：

```bash
DepthCameraSupport
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>LeRobot を編集可能モードでインストールする</h4>
    <p className="rebot-step-label">ステップ 2</p>

Orbbec のみを使用する場合：

```bash
pip install -e ".[orbbec]"
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>権限を付与する</h4>
    <p className="rebot-step-label">ステップ 3</p>

```bash
sudo chmod a+rw /dev/bus/usb/*/*
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>カメラを検出する</h4>
    <p className="rebot-step-label">ステップ 4</p>

```bash
lerobot-find-cameras orbbec
```

このステップでは、次の情報が出力されます：

- カメラのモデル
- シリアル番号
- USB 情報
- デフォルトのストリーム設定

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Orbbec の例</h4>
    <p className="rebot-step-label">ステップ 5</p>

Orbbec 1台のテスト：

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --robot.cameras="{
    orbbec_color: {
      type: orbbec_color,
      serial_number_or_name: "CP9JA530003A",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      rotation: 0,
      warmup_s: 1
    },
    orbbec_depth: {
      type: orbbec_depth,
      serial_number_or_name: "CP9JA530003A",
      width: 640,
      height: 400,
      fps: 30,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    }
  }" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>パラメータに関する注意事項</h4>
    <p className="rebot-step-label">ステップ 6</p>

- `depth_alpha` は深度画像のスケーリング係数を制御します。まず `0.2` に設定し、表示結果に応じて微調整してください。
- 深度カメラを3台以上接続する場合は、安定性を高めるために `fps` を `15` に下げることを推奨します。
- 表示とデータ転送をより安定させるため、解像度は `640x480` に維持することを推奨します。

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">7</span>
  <div className="rebot-step-content">
    <h4>よくある問題</h4>
    <p className="rebot-step-label">ステップ 7</p>

次のエラーが表示された場合：

```bash
No Orbbec camera found for 'XXXX'
```

通常、設定内のシリアル番号が現在接続されているデバイスと一致していないことを意味します。次を実行してください：

```bash
lerobot-find-cameras orbbec
```

次に、実際の `serial` を確認し、コマンド内の `serial_number_or_name` を更新してください。

**💡 著者と貢献**

- 著者：Zhang Jiaquan、Wang Wenzhao - 華南師範大学

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="generic-camera" label="汎用カメラ">

カメラのインスタンスを作成するには、カメラ識別子が必要です。この識別子は、コンピュータの再起動やカメラの再接続によって変わる場合があります。この動作は主にオペレーティングシステムに依存します。

システムに接続されているカメラのインデックスを確認するには、次のスクリプトを実行します：

```bash
lerobot-find-cameras opencv # or realsense for Intel Realsense cameras
```

ターミナルに関連するカメラ情報が表示されます。

```markdown
--- Detected Cameras ---
Camera #0:
  Name: OpenCV Camera @ 0
  Type: OpenCV
  Id: 0
  Backend api: AVFOUNDATION
  Default stream profile:
    Format: 16.0
    Width: 1920
    Height: 1080
    Fps: 15.0
--------------------
(more cameras ...)
```

各カメラで撮影した画像は、`~/lerobot/outputs/captured_images` ディレクトリにあります。

:::warning
**macOS** で Intel RealSense カメラを使用すると、**「RealSense カメラの検出エラー：電源状態の設定に失敗しました」**というエラーが発生する場合があります。同じコマンドを `sudo` 権限で実行すると解決できます。**macOS** での RealSense カメラの使用は不安定であることに注意してください。
:::

その後、次のコードを実行すると、遠隔操作中にコンピュータ上でカメラ映像を表示できます。これは、最初のデータセットを記録する前に環境を準備する際に役立ちます。

:::danger
遠隔操作中にマスター・スレーブ式ロボットアームの電源切断、電源の接触不良、または信号線の脱落が発生した場合は、まずプログラムを停止し、ロボットアームを原点位置に戻してください。その後、電源を再接続してプログラムを再起動してください。これにより、データの乱れによるロボットアームの暴走や安全上の危険を防ぎます。
:::

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

:::tip
`fourcc: "MJPG"` 形式の画像は圧縮されています。より高い解像度を試すことができ、`YUYV` 形式も使用できます。ただし、後者では画像の解像度と FPS が低下し、ロボットアームの動作に遅延が生じます。現在、`MJPG` 形式では、`1920*1080` の解像度で3台のカメラを使用しながら `30FPS` を維持できます。ただし、2台のカメラを同じ USB ハブ経由でコンピュータに接続することは推奨されません。
:::

カメラがさらにある場合は、`--robot.cameras` パラメータを変更して追加できます。`index_or_path` の形式に注意してください。これは `python -m lerobot.find_cameras opencv` が出力するカメラ ID の末尾の数字によって決まります。

例えば、カメラを追加する場合：

:::danger
遠隔操作中にマスター・スレーブ式ロボットアームの電源切断、電源の接触不良、または信号線の脱落が発生した場合は、まずプログラムを停止し、ロボットアームを原点位置に戻してください。その後、電源を再接続してプログラムを再起動してください。これにより、データの乱れによるロボットアームの暴走や安全上の危険を防ぎます。
:::

<!-- TODO: reBot multi-camera configuration command -->
```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

</TabItem>

<TabItem value="camera-mount" label="カメラマウント">

**カメラマウントの取り付け**

カメラの位置を固定して、鮮明なデータを収集します。真上からの視点と手首の視点、または真上からの視点と側面の視点など、複数の角度を自由に調整できます。一般的な USB カメラや、D435i、D405、Gemini 2 などの深度カメラに対応しています。SO-ARM101 および reBot ロボットアームと互換性があります。データ収集用実験ボックスと併用でき、ダウンロードしたデータセットやモデルをそのまま再利用できます。

<div class="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/2r3tvA7oJ_c" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10&reBot-B601-p-7003.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ購入</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</TabItem>
</Tabs>

## データセットの収集

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/PLACEHOLDER" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

:::danger
遠隔操作中にマスター・スレーブ式ロボットアームの電源切断、電源の接触不良、または信号線の脱落が発生した場合は、まずプログラムを停止し、ロボットアームを原点位置に戻してください。その後、電源を再接続してプログラムを再起動してください。これにより、データの乱れによるロボットアームの暴走や安全上の危険を防ぎます。
:::

<Tabs>
<TabItem value="local-dataset" label="ローカルに保存">

<!-- TODO: reBot local data collection command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true \
    --dataset.repo_id=seeed_rebot_b601_dm/test \
    --dataset.num_episodes=5 \
    --dataset.single_task="Grab the black cube" \
    --dataset.push_to_hub=false \
    --dataset.episode_time_s=30 \
    --dataset.reset_time_s=30 
```

このうち、`repo_id` は任意に変更でき、`push_to_hub=false` とします。最終的に、データセットはホームフォルダ内の `~/.cache/huggingface/lerobot` ディレクトリに保存され、そこに前述の `seeed_rebot_b601_dm/test` フォルダが作成されます。

</TabItem>

<TabItem value="hugging-face-hub" label="Hugging Face Hub にアップロード">

- データセットのアップロードに Hugging Face Hub の機能を使用する場合、まだログインしていなければ、[Hugging Face の設定](https://huggingface.co/settings/tokens)で生成できる書き込み権限付きトークンを使用してログインしてください：

```bash
huggingface-cli login --token ${HUGGINGFACE_TOKEN} --add-to-git-credential
```

これらのコマンドを実行するために、Hugging Face のリポジトリ名を変数に保存します：

```bash
HF_USER=$(huggingface-cli whoami | head -n 1)
echo $HF_USER
```

5つのエピソードを記録し、データセットを Hub にアップロードします：

<!-- TODO: reBot data collection and upload to Hugging Face command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true \
    --dataset.repo_id=${HF_USER}/record-test \
    --dataset.num_episodes=5 \
    --dataset.single_task="Grab the black cube" \
    --dataset.push_to_hub=true \
    --dataset.episode_time_s=30 \
    --dataset.reset_time_s=30 
```

次のような行が多数表示されます：

```bash
INFO 2024-08-10 15:02:58 ol_robot.py:219 dt:33.34 (30.0hz) dtRlead: 5.06 (197.5hz) dtWfoll: 0.25 (3963.7hz) dtRfoll: 6.22 (160.7hz) dtRlaptop: 32.57 (30.7hz) dtRphone: 33.84 (29.5hz)
```

</TabItem>
</Tabs>

**記録機能**

**記録**機能は、ロボットの動作中にデータを取得・管理するためのツール群を提供します。

**1. データの保存**

- データは `LeRobotDataset` 形式で、記録中にディスクへ保存されます。
- デフォルトでは、記録後にデータセットが Hugging Face のページにプッシュされます。
- アップロードを無効にするには、`--dataset.push_to_hub=False` を使用します。

**2. チェックポイントと再開**

- 記録中にチェックポイントが自動的に作成されます。
- 中断後に再開するには、同じコマンドに `--resume=true` を付けて再実行します。

⚠️ **重要な注意**：再開時は、`--dataset.num_episodes` に追加で記録するエピソード数を設定してください（データセットの目標総エピソード数ではありません）。

- 最初から記録を開始するには、データセットのディレクトリを**手動で削除**してください。

**3. 記録パラメータ**

コマンドライン引数を使用して、データ記録の流れを設定します：

| パラメータ | 説明 | デフォルト |
| ------ | ------ | -------- |
| --dataset.episode_time_s | データの各エピソードの長さ（秒） | 60 |
| --dataset.reset_time_s | 各エピソード後の環境リセット時間（秒） | 60 |
| --dataset.num_episodes | 記録するエピソードの総数 | 50 |

**4. 記録中のキーボード操作**

キーボードショートカットを使用して、データ記録の流れを制御します：

| キー | 操作 |
| ---- | ------ |
| →（右矢印） | 現在のエピソードまたはリセットを早期終了し、次に進みます。 |
| ←（左矢印） | 現在のエピソードをキャンセルし、再記録します。 |
| ESC | セッションを直ちに停止し、動画をエンコードしてデータセットをアップロードします。 |

:::tip
キーボードの操作に反応しない場合は、pynput のバージョンを下げる必要があるかもしれません。例えば、バージョン 1.6.8 をインストールしてください。

```bash
pip install pynput==1.6.8
```

:::

**データ収集のヒント**

- **タスクの提案**：異なる位置にある物体をつかみ、容器に入れます。
- **規模**：50 エピソード以上を記録します（各位置につき 10 エピソード）。
- **一貫性**：
  - カメラを固定したままにします。
  - つかむ動作を同じに保ちます。
  - 操作する物体がカメラ映像に映っていることを確認します。
- **段階的な進行**：
  - バリエーション（新しい位置、つかみ方、カメラの調整）を追加する前に、確実につかめるようにします。
  - 失敗を防ぐため、急激に複雑さを増やさないようにします。

💡 **目安**：画面上のカメラ映像だけを見て、自分でタスクを実行できるようにしてください。

この重要なトピックをさらに詳しく知りたい場合は、良いデータセットの条件について執筆した[ブログ記事](https://huggingface.co/blog/lerobot-datasets#what-makes-a-good-dataset)をご覧ください。

**トラブルシューティング**

Linux 固有の問題：
記録中に右矢印、左矢印、ESC キーが反応しない場合：

- `$DISPLAY` 環境変数が設定されていることを確認してください（[pynput の制限事項](https://pynput.readthedocs.io/en/latest/limitations.html)を参照）。

## データセットの可視化

```bash
echo ${HF_USER}/rebot_test  
```

データをアップロードした場合は、次のコマンドでローカルでも可視化できます：

```bash
lerobot-dataset-viz \
  --repo-id ${HF_USER}/rebot_test \
  --episode-index 0 \
  --display-compressed-images=false
```

`--dataset.push_to_hub=false` を使用してデータをアップロードしなかった場合も、次のコマンドでローカルで可視化できます：

```bash
lerobot-dataset-viz \
  --repo-id seeed_rebot_b601_dm/test \
  --episode-index 0 \
  --display-compressed-images=false
```

ここで、`seeed_rebot_b601_dm/test` はデータ収集時に定義したカスタムの `repo_id` 名です。

## エピソードの再生

:::tip
動作が不安定なため、スキップするか試してみてください。
:::

それでは、最初のデータセットをロボットで再生してみましょう：

<!-- TODO: reBot dataset replay command -->
```bash
lerobot-replay \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.can_adapter=damiao \
    --robot.id=follower1 \
    --dataset.repo_id=seeed_rebot_b601_dm/test \
    --dataset.episode=0
```

この時点で、ロボットは記録中に遠隔操作したときと同じ動作を行うはずです。

## 学習と評価

<Tabs>
<TabItem value="act" label="ACT">

公式チュートリアルの [ACT](https://huggingface.co/docs/lerobot/act) を参照してください。

**学習**

ロボットを制御するポリシーを学習するには、`python -m lerobot.scripts.train` スクリプトを使用します。いくつかのパラメータが必要です。コマンドの例を以下に示します：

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

**ローカルのデータセットで学習する場合は、`repo_id` がデータ収集時に使用した名前と一致していることを確認し、`--policy.push_to_hub=false` を追加してください。**

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_dm/test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --policy.push_to_hub=false \
  --steps=300000 
```

:::tip

RTX 50 シリーズの GPU を使用している場合は、プレビュー版の torchvision に不足している API を回避するために `--dataset.video_backend=pyav` を追加する必要があります。学習コマンドは次のようになります：

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_dm/test \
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
- **学習ステップ数**：`--steps=300000` を使用して学習ステップ数を変更します。アルゴリズムのデフォルトは 800000 ステップです。タスクの難易度に応じて調整してください。学習中にチェックポイントが生成され、任意のチェックポイントから評価を再開できるため、迷った場合は多めに設定できます。
- **ポリシーの種類**：`policy.type=act` でポリシーを指定します。同様に、[`act`, `diffusion`, `pi0`, `pi0fast`, `sac`, `smolvla`] などのポリシーを切り替えることができます。これにより `configuration_act.py` から設定が読み込まれます。重要な点として、ロボットのモーターの状態、モーターの動作、カメラの数はデータセットに保存されているため、このポリシーはそれらに自動的に適応します。
- **デバイスの選択**：Nvidia GPU で学習するため `policy.device=cuda` を指定していますが、Apple Silicon で学習する場合は `policy.device=mps` を使用できます。
- **可視化ツール**：[Weights and Biases](https://docs.wandb.ai/quickstart) を使用して学習グラフを可視化するために `wandb.enable=true` を指定します。これは任意ですが、使用する場合は `wandb login` を実行してログインしていることを確認してください。

**評価**

[`lerobot/record.py`](https://github.com/huggingface/lerobot/blob/main/lerobot/record.py) の `record` 関数に、ポリシーのチェックポイントを入力として渡して使用できます。例えば、次のコマンドを実行すると、評価用のエピソードを 10 件記録できます：

<!-- TODO: reBot ACT evaluation command -->
```bash
lerobot-record \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --robot.id=follower1 \
  --display_data=false \
  --dataset.repo_id=seeed/eval_test123 \
  --dataset.single_task="Put lego brick into the transparent box" \
  --policy.path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model
```

1. `--policy.path` パラメータは、ポリシーの学習結果の重みファイルへのパスを示します（例：`outputs/train/act_rebot_test/checkpoints/last/pretrained_model`）。モデルの学習結果の重みファイルを Hub にアップロードした場合は、モデルリポジトリ（例：`${HF_USER}/act_rebot_test`）も使用できます。
2. データセット名 `dataset.repo_id` は `eval_` で始まります。この操作では評価中の動画とデータが別途記録され、`seeed/eval_test123` のような `eval_` で始まるフォルダに保存されます。
3. 評価中に `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` が表示された場合は、まず `eval_` で始まるフォルダを削除してから、プログラムを再実行してください。
4. `mean is infinity. You should either initialize with stats as an argument or use a pretrained model` が表示された場合は、`--robot.cameras` パラメータ内の `front` や `side` などのキーワードが、データセットの収集時に使用したものと完全に一致している必要があることに注意してください。

</TabItem>

<TabItem value="smolvla" label="SmolVLA">

公式チュートリアルの [SmolVLA](https://huggingface.co/docs/lerobot/smolvla) を参照してください。

SmolVLA は、Hugging Face が提供する**軽量なロボット基盤モデル**です。自分で記録した LeRobot データセットを使って**素早くファインチューニング**し、実際のロボットで成果を得られるように設計されています。

簡単に言うと、入力と出力は次のとおりです：

- 入力：複数のカメラ映像 + ロボットの現在の状態（センサーや関節など） + 自然言語によるタスクの指示
- 出力：ロボットアームを動かしてタスクを実行するための連続した動作のまとまり

```bash
pip install -e ".[smolvla]"
```

**データセットの収集（推奨）**

SmolVLA は「基盤モデル」です。お使いの卓上環境、カメラ、グリッパー、物体で十分な性能を発揮させるには、通常、独自のデータでファインチューニングする必要があります。

- 約 50 エピソードから始めます（少なすぎると学習や汎化が不十分になる可能性があります）。
- タスクに「変数」（例えば、テーブル上の立方体の位置の違い）がある場合は、各バリエーションに十分な実演データがあることを確認してください：
  - 例：5 つの位置 × 各 10 エピソード = 50 エピソード
- 経験上、25 エピソードだけの記録では不十分なことが多いです。データの質と量の両方が重要です。

**学習**

`smolvla_base`（事前学習済みの 4 億 5000 万パラメータモデル）を出発点として、独自のデータセットでファインチューニングします。公式の例では 2 万ステップの学習を行い、A100 1 台で約 4 時間かかります（参考値であり、実際の時間はハードウェアによって異なります）。

GPU を利用できない場合は、Colab ノートブックでの学習を検討してください（公式チュートリアルを参照）。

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

- メモリが不足した場合は、まず `--batch_size` を小さくしてください。実行できるようになったら、徐々に増やしてください。
- 利用可能なパラメータ：`lerobot-train --help`

**評価**

評価段階では、ファインチューニング済みモデルを読み込み、ロボットにタスクを実行させ、評価過程を新しいデータセットとして記録します（動画の確認や結果の分析に使用します）。

```bash
lerobot-record \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --dataset.single_task="Grasp a lego block and put it in the bin." \
  --dataset.repo_id=${HF_USER}/eval_DATASET_NAME_test \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=${HF_USER}/FINETUNE_MODEL_NAME
```

パラメータの設定方法：

- `--robot.port`：お使いのマシンで認識されたシリアルポートに変更します（通常は `/dev/ttyACM0` または `/dev/ttyUSB0`）。
- `--robot.id`：ロボット ID（キャリブレーションや記録時に使用したものと一致させる必要があります）。
- `--robot.cameras`：実際のカメラの `index_or_path` に変更し、カメラキー（`front`、`side` など）がデータセットの記録時に使用したものと完全に一致するようにしてください。
- `--dataset.single_task`：データセットの記録時に使用したタスクの説明と一致させてください。
- `--dataset.repo_id`：評価結果の出力先データセット名です。Hugging Face にログインしている場合は、アカウント内に作成され、アップロードされます。
- `--policy.path`：
  - モデルがローカルにある場合：学習出力ディレクトリ内の重みのパスを入力します（例：`outputs/train/my_smolvla/checkpoints/last/pretrained_model`）
  - モデルが Hub 上にある場合：`${HF_USER}/FINETUNE_MODEL_NAME` を入力します

任意：評価エピソードの間に「手動で遠隔操作して調整」したい場合は、遠隔操作を追加できます（デバイスと設定に応じて入力してください）。

```bash
--teleop.type=rebot_arm_102_leader \
--teleop.port=/dev/ttyUSB0 \
--teleop.id=rebot_arm_102_leader
```

</TabItem>

<TabItem value="pi0" label="Pi0">

公式チュートリアル [Pi0](https://huggingface.co/docs/lerobot/pi0) を参照してください。

π₀（Pi0）は、より「汎用的な」ロボット制御のために Physical Intelligence が提案した**視覚・言語・行動**モデルです。カメラ画像を見て自然言語の指示を理解し、ロボットアームを制御するための動作を出力するモデルと考えることができます。

LeRobot での使用は簡単です。学習時にポリシーの種類を `--policy.type=pi0` に設定するだけです（ACT のセクションで説明した一般的な学習・評価の概念を繰り返す必要はありません）。

```bash
pip install -e ".[pi]"
```

:::tip
古いバージョンの LeRobot（例：0.4.0）を使用している場合は、GitHub のソースから `pi` の依存パッケージをインストールする必要がある場合があります（公式ドキュメントでは後続のパッチで修正される予定です）。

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

主なパラメータ（Pi0 固有のもの、または特によく調整するもの）：

- `--policy.pretrained_path=lerobot/pi0_base`：ベースモデルです。公式では `lerobot/pi0_libero`（Libero データセット向けのバージョン）も提供されており、タスクに応じて切り替えることができます。
- `--policy.compile_model=true`：コンパイルによる最適化を有効にし、学習が速くなる場合があります（初回のコンパイルには時間がかかります）。
- `--policy.gradient_checkpointing=true`：VRAM を大幅に節約でき、VRAM に余裕がない場合に適しています。
- `--policy.dtype=bfloat16`：混合精度を使用し、速度と VRAM の使用量を改善します（ハードウェアが対応している場合に推奨）。
- `--policy.train_expert_only=true`（VRAM 節約のコツ）：大規模モデル（VLM）部分を固定し、「行動エキスパート」と射影層のみを学習します。VRAM をさらに節約できますが、学習可能な容量はより制限されるため、最初の導入や少量のデータを使った簡単な実験に適しています。

**評価**

```bash
lerobot-record \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --robot.id=follower1 \
  --display_data=false \
  --dataset.repo_id=${HF_USER}/eval_my_pi0_test \
  --dataset.single_task="Put lego brick into the transparent box" \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model
```

</TabItem>

<TabItem value="pi05" label="Pi0.5">

公式チュートリアル [Pi0.5](https://huggingface.co/docs/lerobot/pi05) を参照してください。

π₀.₅（Pi0.5）も Physical Intelligence が提案した**視覚・言語・行動**モデルで、**オープンワールドでの汎化**能力の強化に重点を置いた π₀ の「アップグレード版」と考えることができます。

LeRobot で使用するには、ポリシーの種類を `--policy.type=pi05` に設定するだけです。

```bash
pip install -e ".[pi]"
```

:::tip
古いバージョンの LeRobot（例：0.4.0）を使用している場合は、GitHub のソースから `pi` の依存パッケージをインストールする必要がある場合があります（公式ドキュメントでは後続のパッチで修正される予定です）。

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

- `--policy.pretrained_path=lerobot/pi05_base`：ベースモデルです。公式では `lerobot/pi05_libero` も提供されています。
- `--policy.train_expert_only=true`（VRAM 節約のコツ）：大規模モデル（VLM）部分を固定し、「行動エキスパート」と射影層のみを学習します。
- `--policy.normalization_mapping=...`：データセットの正規化統計が一致しない場合や欠けている場合は、このマッピングを使用して正規化方法を強制的に指定できます。

**評価**

```bash
lerobot-record \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --robot.id=follower1 \
  --display_data=false \
  --dataset.repo_id=${HF_USER}/eval_my_pi05_test \
  --dataset.single_task="Put lego brick into the transparent box" \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model
```

</TabItem>

<TabItem value="groot-n15" label="GR00T N1.5">

公式チュートリアル [GR00T N1.5](https://huggingface.co/docs/lerobot/groot) を参照してください。

GR00T N1.5 は NVIDIA が提供するオープンな基盤モデルです。LeRobot で使用する際のポイントは、ポリシーの種類を `--policy.type=groot` に設定することです。注意：GR00T N1.5 は現在、環境要件がより厳しくなっています（FlashAttention に依存し、CUDA 対応 GPU が必要です）。GR00T を試す前に、まず ACT / Pi0 を動作させることをお勧めします。

**インストール（重要）**

公式ドキュメントによると、GR00T N1.5 の動作には **flash-attn** が必要で、**CUDA 対応デバイス**でのみ使用できます。

推奨手順（順番に実行してください）：

1. まずインストールガイドに従って基本環境（Python、CUDA、ドライバーなど）をセットアップします。**この手順では `lerobot` をインストールしないでください**。
2. PyTorch をインストールします（バージョン範囲は公式の要件に従ってください）。

```bash
pip install "torch>=2.2.1,<2.8.0" "torchvision>=0.21.0,<0.23.0"
```

:::tip
RTX 50 シリーズを使用している場合は、Python=3.10、CUDA=12.8、Torch=2.7.1 が必要です。

```bash
pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128
```

:::

3. flash-attn の依存パッケージと flash-attn 本体をインストールします。

```bash
pip install ninja "packaging>=24.2,<26.0"
pip install "flash-attn>=2.5.9,<3.0.0" --no-build-isolation
python -c "import flash_attn; print(f'Flash Attention {flash_attn.__version__} imported successfully')"
```

:::tip
RTX 50 シリーズを使用している場合は、flash_attn=2.8.0 が必要です。

```bash
pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation
```

:::

4. LeRobot の groot 依存パッケージをインストールします。

```bash
pip install "lerobot[groot]"
```

:::tip
flash-attn のインストールに失敗する場合、通常は（1）PyTorch と CUDA のバージョンの不一致、（2）ビルド依存パッケージの不足、または（3）環境が新しすぎるか古すぎることが原因です。この場合は、まず公式の GR00T ドキュメントと PyTorch インストールガイドを参照してください。
:::

**学習（ファインチューニング）**

公式では複数 GPU を使用した学習例（`accelerate launch --multi_gpu ...`）が提供されています。GPU が 1 つしかない場合は、まずシングルプロセスモードでの実行も試せます（対応状況やパラメータの詳細は公式ドキュメントを参照してください）。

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

- `--dataset.repo_id`：トレーニングデータセット（Hub 上の `username/dataset_name`、またはローカルキャッシュに対応する `repo_id`）。
- `--output_dir`：トレーニングの出力ディレクトリ（重みやチェックポイントがここに保存されます）。
- `--steps`、`--batch_size`：トレーニングのステップ数とバッチサイズ。大規模モデルは VRAM の容量に左右されるため、実行できない場合はまず `batch_size` を減らしてください。
- `--policy.repo_id`：モデルを Hub にプッシュする場合は、作成するモデルリポジトリの名前を入力します。

**評価（ロボット上での実行）**

トレーニング後は、他のポリシーと同様に `lerobot-record` を使用して評価や記録を行えます。reBot B601-DM のシングルアームを使用する場合は、次のコマンドを参照してください：

```bash
lerobot-record \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30} }' \
  --robot.id=follower1 \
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

<TabItem value="peft" label="PEFT（オプション）">

PEFT（パラメータ効率の高いファインチューニング）は、**モデルのすべてのパラメータを更新せずに**、事前学習済みの大規模モデルを新しいタスクに適応させるための「パラメータ効率の高い適応」手法とツールの総称です。LeRobot の事前学習済みポリシー（SmolVLA、π₀ など）では、通常、少数の「アダプター」パラメータ（LoRA など）だけをトレーニングすることで、VRAM の使用量とトレーニングコストを削減しながら、全パラメータのファインチューニングに近い結果を得られます。

**インストール**

PEFT 関連のパラメータを使用するには、LeRobot のオプション依存パッケージ `peft` をインストールします：

```bash
pip install -e ".[peft]"
```

```bash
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

- `--peft.method_type`：PEFT の手法を選択します。LoRA（低ランクアダプター）は、最もよく使用される手法の一つです。
- `--peft.r`：LoRA のランク。一般に、ランクが高いほど表現能力が高くなりますが、パラメータ数と VRAM 使用量も増加します。

**LoRA を挿入するレイヤーの指定（オプション）**

デフォルトでは、PEFT は通常、モデルの最も重要な射影レイヤー（アテンションの `q_proj`、`v_proj` など）に LoRA を挿入し、状態やアクションに関連する射影レイヤーも対象に含める場合があります。別のレイヤーを対象にする必要がある場合は、`--peft.target_modules` を使用して対象レイヤーを指定します。

一般的な指定方法は次のとおりです：

1) モジュール名の接尾辞のリストによる指定（例）：

```bash
--peft.target_modules="['q_proj', 'v_proj']"
```

2) 正規表現による指定（例。実際のモジュール名に合わせて調整してください）：

```bash
--peft.target_modules='(model\\.vlm_with_expert\\.lm_expert\\..*\\.(down|gate|up)_proj|.*\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'
```

**特定のレイヤーを全パラメータでトレーニングする指定（オプション）**

特定のモジュールを（LoRA を挿入するだけでなく）「全パラメータでトレーニング」する場合は、`--peft.full_training_modules` を使用して指定します。例えば、`state_proj` のみを全パラメータでトレーニングするには：

```bash
--peft.full_training_modules="['state_proj']"
```

**推奨学習率（経験値）**

LoRA の学習率は通常、全パラメータのファインチューニングよりも一桁大きくできます（一般的な経験則では約 10 倍）。例えば、全パラメータのファインチューニングでは一般に `1e-4` を使用しますが、LoRA では `1e-3` から始められます。学習率の減衰（スケジューラ）を有効にしている場合、最終的な学習率も目安として `1e-4` 前後に設定することが一般的です。

</TabItem>

<TabItem value="multi-gpu" label="マルチ GPU（オプション）">

**1. トレーニング手順**

**方法 1：コマンドライン引数によるマルチ GPU トレーニング**

まず、lerobot 環境にトレーニング高速化システムをインストールします：

```bash
pip install accelerate
```

次に、以下のコマンドを実行してマルチ GPU トレーニングを開始します：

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

- `--multi_gpu`：マルチ GPU トレーニングを有効にします
- `--num_processes=2`：使用する GPU の数（通常は GPU の台数と同じ）
- `--mixed_precision=fp16`：fp16 の混合精度を使用します（ハードウェアが対応している場合は bf16 も使用可能）

**bf16 にはハードウェアの対応が必要**であり、すべての GPU で使用できるわけではありません。

| 精度の種類 | ハードウェアの対応状況 |
| -- | -- |
| fp16 | ほぼすべての NVIDIA GPU で対応 |
| bf16 | 新しい GPU のみで対応（Ampere アーキテクチャ以降） |

GPU が bf16 に対応していない場合は、accelerate の設定で fp16 を選択するか、コマンドラインで fp16 を明示的に指定してください。

**方法 2：Accelerate 設定ファイルの使用（オプション）**

マルチ GPU トレーニングを頻繁に行う場合は、上記のトレーニング設定を保存して、コマンドラインでの繰り返し入力を省けます。

> **ヒント**：このセクションがわからない場合や、すぐに始めたい場合は、
> **このセクションを飛ばして方法 1（コマンドライン引数）を使用できます。**

`accelerate config` の目的は次のとおりです：

**ハードウェア環境（GPU の台数、混合精度など）を設定ファイルとして保存し、
今後 `accelerate launch` を実行する際に、これらのパラメータを繰り返し入力する必要をなくします。**

LeRobot のトレーニングロジックは変更されず、パラメータの繰り返し入力が減るだけです。

**マルチ GPU をたまにしか使用しない**場合や、初めて試す場合は、**使用しなくてもまったく問題ありません**。

---

次を実行します：

```bash
accelerate config
```

対話形式の設定では、一般的な単一マシンでのマルチ GPU 環境の場合、次のように選択できます：

- 計算環境：このマシン
- マシンの数：1
- プロセス数：使用する GPU の数（通常は GPU の台数と同じ）
- 使用する GPU の ID：そのまま Enter キーを押します（すべての GPU を使用することを意味します）
- 混合精度：
  - fp16 を推奨
  - GPU が bf16 に対応していることを確認できた場合は、bf16 も選択できます

設定後は、次のコマンドでトレーニングできます：

```bash
accelerate launch $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --wandb.enable=true
```

**マルチ GPU トレーニングがトレーニングパラメータに与える影響と調整方法**

LeRobot は、ユーザーの知らないうちにトレーニングの動作が変わることを避けるため、GPU の数に基づいて学習率やトレーニングステップ数を自動調整しません。これは、一般的に使用される他の分散トレーニングフレームワークとは異なります。

**マルチ GPU トレーニング用にハイパーパラメータを調整**する場合は、次の手順に従って手動で行う必要があります。

**ステップ数への影響と調整方法**

マルチ GPU では実効バッチサイズ（バッチサイズ × GPU 数）が増加するため：

（直感的に理解するために、トレーニングを歩行に例えると、GPU が 1 台の場合は 1 歩で 1 メートル、2 台の場合は 1 歩で 2 メートル進みます。同じ距離（モデルが学習するデータの総量）に到達するには、GPU 2 台でのトレーニングではステップ数を半分にする必要があります。同様に、GPU が n 台の場合は 1/n になります。）

したがって、複数の GPU でトレーニングする場合は、トレーニングステップ数を適切に減らす必要があります。

単一 GPU でのトレーニング：

- バッチサイズ = 8
- ステップ数 = 100000

GPU 2 台でのトレーニング（実効バッチサイズは 16 になります）：

- バッチサイズを 8 のままにした場合
- ステップ数を 50000 に減らせます

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --batch_size=8 \
  --steps=50000 \
  --dataset.repo_id=lerobot/pusht \
  --policy=act
```

**学習率への影響と調整方法**

複数の GPU を使用する場合、各ステップの更新でより多くのサンプルが使用されます。

モデルの「学習速度」を単一 GPU の場合と同程度に保つには、
通常、GPU の数に比例して学習率を上げる必要があります。

- 新しい学習率 = 単一 GPU の学習率 × GPU の数

例えば：

単一 GPU の学習率（オプティマイザの学習率）が 1e-4 の場合、
GPU を 2 台使用するときは 2e-4 に変更できます：

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --optimizer.lr=2e-4 \
  --dataset.repo_id=lerobot/pusht \
  --policy=act
```

注意：

これらは必須のルールではなく、一般的なベストプラクティスです。

調整方法がわからない場合は、次のようにすることもできます：

- 学習率を変更しない
- 学習ステップ数を変更しない

学習プロセスが安定していれば、結果は引き続き使用できます。

より高度な設定とトラブルシューティングについては、[Accelerate](https://huggingface.co/docs/accelerate/index) のドキュメントを参照してください。多数の GPU を使用した学習について詳しく知りたい場合は、こちらの優れたガイドをご覧ください：[Ultrascale Playbook](https://github.com/huggingface/ultrascale-playbook)。
</TabItem>

<TabItem value="async-inference" label="非同期推論（オプション）">

非同期推論を使用しない場合、LeRobot の制御フローは従来の逐次的な同期推論として理解できます。ポリシーがアクションチャンクを予測して実行し、次の予測を待ちます。大規模なモデルでは、ロボットが新しいアクションチャンクを待つ間に目立つ停止が発生することがあります。非同期推論の目的は、ロボットが現在のアクションチャンクを実行している間に次のチャンクを事前に計算し、待機時間を減らして応答性を向上させることです。非同期推論は、ACT、OpenVLA、Pi0、SmolVLA など、アクションチャンクを出力する LeRobot 対応ポリシーに適用できます。推論と実際の制御が分離されているため、非同期推論では、より高性能なマシンをリモートでロボットの推論に使用することもできます。

非同期推論について詳しくは、Hugging Face の[ブログ記事](https://huggingface.co/blog/async-robot-inference)をご覧ください。

基本的な概念をいくつか紹介します：

- **クライアント**：ロボットアームとカメラに接続し、観測データ（画像、ロボットの姿勢など）を収集してサーバーに送信します。また、サーバーからアクションチャンクを受信し、順番に実行します。
- **サーバー**：計算能力を提供するデバイスです。カメラとロボットのデータを受信し、アクションチャンクを推論（計算）してクライアントに送り返します。ロボットとカメラに接続された同じデバイス、同じ LAN 上の別のコンピューター、またはクラウドサーバーを使用できます。
- **アクションチャンク**：サーバー側の推論を通じてポリシーが生成する、一連のロボットアームの動作コマンドです。
- **同期推論**：1 つのチャンクを予測して実行します。ロボットは次のチャンクの推論を待つ間、待機状態になります。モデルが大きく計算能力が不足している場合、推論による待機時間が長くなり、アームは動いてから停止し（推論）、再び動きます。
- **非同期推論**：同期推論とは異なり、ロボットが現在のチャンクを実行している間に、サーバーは次のチャンクを計算します。重複する部分を統合することで、より応答性の高い制御を実現します。

**非同期推論の 3 つのデプロイシナリオ**

**1. 単一マシンへのデプロイ**

ロボット、カメラ、クライアント、サーバーがすべて同じデバイス上にあります。
これは最もシンプルなケースです。サーバーは 127.0.0.1 で待ち受け、クライアントも 127.0.0.1:ポートに接続します。公式ドキュメントのコマンド例はこのシナリオに従っています。

**2. LAN へのデプロイ**

ロボットとカメラを軽量なデバイスに接続し、ポリシーサーバーを同じ LAN 上の別の高性能なデバイスで実行します。
この場合、サーバーは他のマシンからアクセス可能なアドレスで待ち受ける必要があり、クライアントは 127.0.0.1 ではなくサーバーの LAN IP アドレスに接続する必要があります。

**3. ネットワーク間／クラウドへのデプロイ**

ポリシーサーバーを外部からアクセス可能なクラウドホストで実行し、クライアントはパブリックネットワーク経由で接続します。
この方法では、クラウドホストのより高性能な GPU を活用できます。ネットワークの状態が良好であれば、往復時間（ネットワーク遅延）は推論時間に比べて比較的短くなる可能性がありますが、実際のネットワーク環境によって異なります。

> セキュリティに関する注意：LeRobot の非同期推論パイプラインには、認証されていない gRPC と pickle のデシリアライズに関するリスクがあります。サーバーに重要な情報やサービスがある場合、パブリックネットワークへのデプロイ時にサービスをインターネットへ直接公開することは推奨されません。より安全な方法として、VPN、SSH トンネリング、または少なくともセキュリティグループの送信元 IP をクライアントのパブリック IP に制限してください。

**非同期推論のデプロイを開始する**

**ステップ 1：環境設定**

まず、pip を使用して非同期推論に必要な追加の依存関係をインストールします。クライアントとサーバーの両方に、追加の依存関係を含めて lerobot をインストールする必要があります：

```bash
pip install -e ".[async]"
```

**ステップ 2：ネットワークの設定と確認**

**1. プロキシの問題**

ターミナルにプロキシの環境変数が設定されていて接続の問題が発生する場合は、一時的に解除できます：

```bash
unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY
```

注意：上記のコマンドは現在のターミナルセッションにのみ影響します。新しいターミナルウィンドウを開いた場合は、再度実行する必要があります。

**2. ファイアウォール／セキュリティグループでポートを許可する**

- 単一マシンへのデプロイ：通常は省略できます。
- LAN へのデプロイ：サーバー側で待ち受けポートを許可する必要があります。
  LAN 上で待ち受けポートを許可する例（サーバー上で実行）：

```bash
sudo ufw allow 8080/tcp
```

- クラウドへのデプロイ：クラウドサーバーのセキュリティグループでポートを許可する必要があります。また、送信元 IP を制限することが望まれます。

クラウドサーバーで実行する場合：
サーバー管理ページのセキュリティグループでポート 8080 を許可するか、すでに許可されている別のポートを使用します。方法はクラウドプロバイダーによって異なります。

**3. IP アドレスの確認**

単一マシンへのデプロイでは、このステップを省略できます（IP は常に 127.0.0.1 です）。

**4. 接続テスト**

- 単一マシンへのデプロイ：このステップを省略します。
- LAN／クラウドへのデプロイ：クライアントがサーバーのポートにアクセスできるかテストすることを推奨します：

```bash
nc -vz <LAN_IP_address> 8080
```

```bash
nc -vz <server_public_IP> 8080
```

**ステップ 3：サービスの起動**

**シナリオ A：単一マシンへのデプロイ**

1 つのターミナルでローカルサービスを起動します：

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=127.0.0.1:8080
```

正常に起動したら、このターミナルを開いたままにし、新しいターミナルを開いて他のコマンドを実行する必要があります。

**シナリオ B：LAN へのデプロイ**

サーバー上で実行します：

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=0.0.0.0:8080
```

クライアントが接続する際、`--server_address` にはサーバーの LAN IP アドレスを使用します：`<LAN_IP_address>:8080`。

**シナリオ C：クラウドサーバーへのデプロイ**

サーバー上で実行します：

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=0.0.0.0:8080
```

クライアントが接続する際、`--server_address` にはサーバーのパブリック IP アドレスを使用します：`<server_public_IP>:8080`。

**ステップ 4：推論パラメーターの選択**

クライアント上で実行します：

```bash
python -m lerobot.async_inference.robot_client \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --robot.id=follower1 \
  --server_address=127.0.0.1:8080 \
  --actions_per_chunk=50 \
  --chunk_size_threshold=0.5 \
  --fixed_update_fps=30 \
  --visualize_action_queue=false
```

主なパラメーターの説明：

- `--server_address`：サーバーアドレス。単一マシンの場合は `127.0.0.1:port`、LAN／クラウドの場合はサーバーの IP を使用します。
- `--actions_per_chunk`：各アクションチャンクのサイズ（アクション数）。値を大きくすると推論頻度は低くなりますが、各推論の結果はより安定します。値を小さくすると動作は滑らかになりますが、サーバーの推論負荷が高くなります。
- `--chunk_size_threshold`：古いアクションチャンクと新しいアクションチャンクをブレンドするしきい値。古いチャンクがこの割合まで実行されると、新しいチャンクとのブレンドが始まります。
- `--fixed_update_fps`：制御コマンドの送信頻度。ロボットアームの動作の滑らかさに対応します。
- `--visualize_action_queue`：実行時にアクションキューのサイズを可視化するかどうか。有効にすると、キューが頻繁に空になっていないかを直感的に確認でき、actions_per_chunk と chunk_size_threshold の調整に役立ちます。

**ステップ 5：ロボットの動作に基づくパラメーターの調整**

非同期推論には、同期推論にはない調整が必要な追加パラメーターが 2 つあります：

- `--actions_per_chunk`：各アクションチャンクのサイズ。ロボットの動作が途切れたりぎこちなかったりする場合は値を大きくし、ロボットの応答に目立つ遅延がある場合は値を小さくします。
- `--chunk_size_threshold`：古いアクションチャンクと新しいアクションチャンクをブレンドするしきい値。通常は `0.5` から試し始めます。

非同期推論ではバランスが必要です。サーバーのアクションチャンク生成速度は、クライアントの消費速度以上でなければなりません。そうでない場合、アクションキューが空になり、ロボットの動作が途切れ始めます（キューの可視化曲線が底に達することで確認できます）。

</TabItem>
</Tabs>

チェックポイントから学習を再開するには、次のコマンド例を使用して `act_rebot_test` ポリシーの `last` チェックポイントから再開します：

```bash
lerobot-train \
  --config_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model/train_config.json \
  --resume=true
```

## よくある質問

- このドキュメントのチュートリアルに従う場合は、推奨される GitHub リポジトリ `https://github.com/Seeed-Projects/lerobot.git` を git clone してください。このドキュメントで推奨するリポジトリは検証済みの安定版です。公式の LeRobot リポジトリは常に最新版に更新されるため、データセットのバージョンやコマンドの違いなど、予期しない問題が発生する可能性があります。

- 次のエラーが発生した場合：

  ```bash
  Could not connect on port "/dev/ttyUSB0" or "/dev/ttyACM0"
  ```

  そして、`ls /dev/ttyUSB*` または `ls /dev/ttyACM*` を実行したときにデバイスの存在を確認できる場合は、シリアルポートの権限を付与し忘れています。ターミナルで `sudo chmod 666 /dev/ttyUSB* /dev/ttyACM*` を入力して修正してください。

- 次のエラーが発生した場合：

  ```bash
  No valid stream found in input file. Is -1 of the desired media type?
  ```

  `conda install ffmpeg=7.1.1 -c conda-forge` を使用して ffmpeg 7.1.1 をインストールしてください。

- 50セットのデータで ACT を学習させるには、RTX 3060（8GB）搭載のノートパソコンで約6時間、RTX 4090 または A100 GPU 搭載のコンピューターで約2～3時間かかります。

- データ収集時は、カメラの位置、角度、周囲の照明を安定させてください。カメラに映る変化しやすい背景や歩行者を減らしてください。運用環境の変化が大きすぎると、ロボットアームが正常に把持できなくなる可能性があります。

- データ収集コマンドでは、十分なデータを収集できるように `num-episodes` パラメーターを設定してください。学習に必要なデータの平均と分散はデータ収集の完了後にのみ計算されるため、途中で手動停止しないでください。

- プログラムが USB カメラから画像データを読み取れないと表示した場合は、USB カメラがハブ経由で接続されていないことを確認してください。高速な画像転送を確保するため、USB カメラはデバイスに直接接続する必要があります。

:::tip
解決できないソフトウェアの問題や環境の依存関係に関する問題が発生した場合は、このチュートリアルの末尾にある FAQ セクションを確認するとともに、[LeRobot プラットフォーム](https://github.com/huggingface/lerobot)または [LeRobot Discord チャンネル](https://discord.gg/8TnwDdjFGU)に速やかに問題を報告してください。
:::

## 参考資料

Seeed Studio 英語版 Wiki：[Lerobot で SO100Arm ロボットアームを使用する方法](https://wiki.seeedstudio.com/ja/lerobot_so100m/)

TheRobotStudio プロジェクト：[SO-ARM10x](https://github.com/TheRobotStudio/SO-ARM100)

Huggingface プロジェクト：[LeRobot](https://github.com/huggingface/lerobot/tree/main)

Dnsty：[Jetson Containers](https://github.com/dusty-nv/jetson-containers/tree/master/packages/robots/lerobot)

[Jetson AI Lab](https://www.jetson-ai-lab.com/lerobot.html)

[Diffusion Policy](https://diffusion-policy.cs.columbia.edu/)

[ACT または ALOHA](https://tonyzhaozh.github.io/aloha/)

[TDMPC](https://www.nicklashansen.com/td-mpc/)

[VQ-BeT](https://sjlee.cc/vq-bet/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
