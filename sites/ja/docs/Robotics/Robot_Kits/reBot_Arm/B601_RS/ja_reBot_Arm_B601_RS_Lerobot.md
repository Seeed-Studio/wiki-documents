---
description: この Wiki では、reBot Arm B601-RS を使用して LeRobot フレームワーク内でデータ収集と学習を行うための完全なガイドを提供します。
title: B601-RS と LeRobot
keywords:
  - Lerobot
  - Huggingface
  - ロボットアーム
  - rebot arm
  - ロボット
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_arm_b601_rs_lerobot
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-04-15
  author: LiuJunjie
translation:
  skip: [zh-CN]
createdAt: '2026-06-17'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_rs_lerobot/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# LeRobot での reBot Arm B601-RS

<div className="sensecraft-banner">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ ノーコード · 環境構築不要</span>
    <p className="sensecraft-banner__title">セットアップを省略 — 1つのアプリで reBot Arm と LeRobot を実行</p>
    <p className="sensecraft-banner__lead">SenseCraft Robotics は、SO-ARM101、reBot Arm 102 + B601-RS、B601-DM に対応した Seeed のノーコードプラットフォームです。ガイド付きインターフェースからアームの接続、キャリブレーション、デモンストレーションの収集、学習、推論を実行できます。Python 環境もターミナルも不要です。</p>
    <ul className="sensecraft-banner__points">
      <li>✅ 6ステップのガイド付きワークフロー</li>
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
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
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
  <strong>6自由度ロボットアーム · 複数モーター対応 · 運動学ソルバー · 軌道計画 · 完全オープンソース</strong>
</p>

[reBot Arm B601-RS](https://wiki.seeedstudio.com/ja/rebot_b601_rs_getting_started/) は、身体性知能の学習のハードルを下げることを目的として Seeed が立ち上げたオープンソースのロボットアームプロジェクトです。すべての構造設計とコードを惜しみなく公開し、誰もがロボット技術を利用できるようにしています。

[LeRobot](https://github.com/huggingface/lerobot/tree/main) は、PyTorch を使用した実世界のロボティクス向けに、モデル、データセット、ツールを提供することに取り組んでいます。ロボティクスへの参入障壁を下げ、誰もがデータセットや事前学習済みモデルの共有に貢献し、その恩恵を受けられるようにすることを目指しています。LeRobot は、模倣学習と強化学習を中心に、実世界での応用が検証された最先端の手法を統合しています。事前学習済みモデル、人間が収集したデモンストレーションを含むデータセット、シミュレーション環境を提供しており、ロボットを組み立てなくても始められます。

<GitHubStarButton owner="Seeed-Projects" repo="lerobot" />

この Wiki では、reBot-DevArm のデバッグチュートリアルを提供し、LeRobot フレームワーク内でデータ収集と学習を行います。

:::caution
Seeed Studio のチュートリアルは、公式ドキュメントに厳密に従って更新されています。解決できないソフトウェアや環境の問題が発生した場合は、まず記事末尾の FAQ を確認するか、カスタマーサービスに連絡して SeeedStudio LeRobot のディスカッショングループに参加してください。[LeRobot GitHub](https://github.com/huggingface/lerobot) または [Discord チャンネル](https://discord.gg/8TnwDdjFGU)でも質問できます。
:::

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1mFo7BiEwX&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

## 初期システム環境

<Tabs groupId="lerobot-platform">
<TabItem value="ubuntu-x86" label="Ubuntu x86">

- Ubuntu 22.04/Ubuntu 24.04
- CUDA 12 以降に対応した NVIDIA GPU（オプション、GPU による高速化を利用した学習と推論用）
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

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV12Fo7BvE7G&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

LeRobot は CPU のみのマシンにもインストールでき、基本的なワークフローを実行できます。GPU による高速化を利用した学習や推論が必要な場合は、コンピューターに NVIDIA GPU が搭載されていることを確認し、CUDA のバージョンに合った PyTorch と Torchvision をインストールしてください。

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
機能パッケージの詳細については、以下を参照してください：

- [lerobot-teleoperator-rebot-arm-102](https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102)
- [lerobot-robot-seeed-b601](https://github.com/Seeed-Projects/lerobot-robot-seeed-b601)

:::

LeRobot リポジトリには `pyproject.toml` が含まれています。Conda 環境を作成し、すべての依存関係をインストールします。

```bash
cd ~/rebot_lerobot

# Create the conda environment (Python 3.12)
conda create -y -n lerobot python=3.12

# Activate the environment
conda activate lerobot

# Install the main LeRobot project in editable mode
pip install -e ./lerobot

# Add the dependency packages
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

ffmpeg は動画のデコードに必要な依存パッケージです。Conda でインストールします：

```bash
conda install ffmpeg -c conda-forge
```

:::tip
**バージョンに関する注意事項**：

- デフォルトでは、`libsvtav1` エンコーダーをサポートする ffmpeg 7.X がインストールされます。
- バージョンの互換性に問題が発生した場合は、ffmpeg 7.1.1 をインストールしてください：

  ```bash
  conda install ffmpeg=7.1.1 -c conda-forge
  ```

- `ffmpeg -encoders | grep svtav1` で `libsvtav1` エンコーダーがサポートされているか確認します。

:::

<Tabs groupId="lerobot-platform" className="rebot-linked-platform-content">
<TabItem value="ubuntu-x86" label="Ubuntu x86">

Ubuntu x86 では、動画関連の依存関係について他の設定は必要ありません。ステップ5に進んでください。

</TabItem>
<TabItem value="jetson-orin" label="Jetson Orin">

:::note Jetson JetPack 6.0 以降のデバイス

Jetson JetPack 6.0 以降のデバイスでは、以下のコマンドを実行する前に、[このチュートリアル](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch)のステップ5に従って、GPU 対応の PyTorch と Torchvision をインストールしてください。

```bash
conda install -y -c conda-forge "opencv>=4.10.0.84"  # Install OpenCV and other dependencies via conda, for Jetson JetPack 6.0+ only
conda remove opencv   # Uninstall OpenCV
pip3 install opencv-python==4.10.0.84  # Install the specified OpenCV version with pip3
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

出力が `False` の場合、現在の環境では CPU 版の PyTorch が使用されています。NVIDIA GPU を搭載していないコンピューターでは正常な結果であり、学習は大幅に遅くなりますが、CPU を使用した基本的な作業を続行できます。コンピューターに NVIDIA GPU が搭載されており、GPU アクセラレーションが必要な場合は、[PyTorch の公式ガイド](https://pytorch.org/index.html)に従って、CUDA のバージョンに対応する PyTorch と Torchvision をインストールしてください。その場合、最後の確認では `True` が返されるはずです。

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


### reBot Arm 102（リーダーアーム）の取り付けと接続

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>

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

接続は次の 2 つの経路で構成されます：

* **信号経路（アーム -> USB-C ケーブル -> コンピューター）**
  1. アームをコンピューターに接続するための USB-C ケーブルを用意します（**まだコンピューターには接続せず、シリアルポートの割り当ての段階で接続してデバイスをスキャンしてください**）。

* **電源経路（アーム -> 12 V 2 A 電源 -> 電源タップ）**
  1. **12 V 2 A 電源アダプター**をアームの電源コネクターに接続します。
  2. アダプターを電源タップに接続して、アームの電源を入れます。



---

</div>
</section>

</div>

### B601 RS（フォロワーアーム）の取り付けと接続
<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-follower-wiring-overview-rs-en.png" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>B601 RS を取り付ける</h4>
      <p className="rebot-step-label">ステップ 4</p>

G クランプを使用して、B601 RS を平らなテーブルに固定します。アームを左右にゆっくり回し、ベースが動かないことを確認してください。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>ケーブルを接続する</h4>
      <p className="rebot-step-label">ステップ 5</p>

作業を始める前に、電源が切断されていることを確認してください。接続は次の 2 つの経路で構成されます：

* **信号経路（アーム -> 信号分離ボード -> USB-CAN -> コンピューター）**
  1. XT30 2+2 ケーブルを使用して、アームのベースを信号分離モジュールに接続します。
  2. 2 ピンケーブルを切断します。一方の端を信号分離モジュールに接続し、もう一方の端の赤い線を USB-CAN の H に、黒い線を L に接続します。
  3. USB 延長ケーブルを介して USB-CAN の一端をコンピューターに接続します（**まだコンピューターには接続せず、シリアルポートの割り当ての準備ができたら接続してデバイスをスキャンしてください**）。

* **電源経路（アーム -> 信号分離ボード -> 48 V 12.5 A 電源 -> コンセント）**
  1. XT30 2+2 ケーブルを使用して、アームのベースを信号分離モジュールに接続します。
  2. 電源用 XT30 ケーブルを使用して、信号分離モジュールを 48 V 12.5 A 電源に接続します。
  3. 電源をコンセントに接続します。アームが固定され、ケーブルが正しく接続され、周囲に障害物がないことを確認してから、電源を入れます。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-connect-follower-rs-en.webp" />
</div>


---

</div>
</section>

</div>

## ロボットアームをキャリブレーションする

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1KFo7BiE1h&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

次に、reBot B601-RS ロボットに電源とデータケーブルを接続してキャリブレーションを行い、リーダーアームとフォロワーアームが物理的に同じ位置にあるときに、同じ位置値を持つようにする必要があります。このキャリブレーションにより、ある reBot B601-RS ロボットで学習したニューラルネットワークを別のロボットでも使用できるため、不可欠です。ロボットアームを再キャリブレーションする必要がある場合は、`~/.cache/huggingface/lerobot/calibration/robots` または `~/.cache/huggingface/lerobot/calibration/teleoperators` 内のファイルを完全に削除してから、再キャリブレーションしてください。削除しない場合は、エラーが表示されます。ロボットアームのキャリブレーション情報は、このディレクトリ内の JSON ファイルに保存されます。

<Tabs>
<TabItem value="follower-arm" label="フォロワーアーム">

:::tip
フォロワーに接続できない場合は、入門ガイドの Wiki を参照し、motorbridge が提供するインターフェースを使用してロボットアームが正常に動作するか確認してください。
:::

B601-RS のキャリブレーションは、組み立て後に一度だけ行う必要があります。以下がキャリブレーションコマンドです。ゼロ位置（グリッパーを完全に閉じた状態）については図を参照してください。

```bash

# follower
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up

lerobot-calibrate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan
```

  <div align="center">
      <img width={800}
      src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_0pos.jpg" />
  </div>

Jetson（Jetpack 6.x）を使用している場合は、以下の手順で Jetson に対応する CAN ポート番号を確認してください。

```bash
for i in /sys/class/net/can*; do
    [ "$(basename "$(readlink -f "$i/device/driver" 2>/dev/null)")" = "pcan" ] && basename "$i"
done
```

出力：

```
cam2  # also maybe can0,can1,can x
```

以降のすべてのフォロワーコマンドで使用するポート番号は、ここでの出力と一致している必要があります。

Jetson に PCAN ドライバーがない場合、通信は常に失敗します。[クイックスタート](https://wiki.seeedstudio.com/ja/rebot_b601_rs_getting_started/#3pcan-usb)の Jetson PCAN ドライバーインストールガイドを参照してください。

</TabItem>
<TabItem value="leader-arm" label="リーダーアーム">

キャリブレーションの手順は非常に重要であり、ロボットアームが正常に動作するかどうかに直接影響します。手順を厳守してください。

:::tip
**reBot 102 リーダーのキャリブレーションに関する注意事項**：

- キャリブレーションが開始されると、reBot Arm 102 の各サーボの現在位置が**ゼロにリセットされます**
- `joint_ranges`（関節の可動範囲）は、キャリブレーションデータではなく、設定ファイル `config_rebot_arm_102_leader.py` から取得されます
- 関節が常に可動範囲の端付近で動かなくなる場合は、まず `joint_ranges` の設定を確認してください
- 関節の方向は設定ファイルで定義されています。方向が一致しない場合は、再キャリブレーションするのではなく、設定を変更してください
- reBot 102 リーダーは USB-UART モジュールを使用し、通常は `/dev/ttyUSB*` に割り当てられます
- `ls /dev/ttyUSB*` を使用して、実際のポート番号を確認してください

初めて接続する場合、`/dev/ttyACM0` が見つからないというエラーが発生することがあります。これは brltty がシリアルポートを占有しているためです。以下の手順を実行してください：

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

アームを動かさずに保持し、キャリブレーションが完了するまで Enter キーを押してください。
キャリブレーション後、以下のコマンドを入力してリーダーアームをテストします。

```bash
python ./lerobot-teleoperator-rebot-arm-102/examples/read_raw_angles.py \
      --port /dev/ttyUSB0

#If you observe terminal output similar to the following printing continuously, and when at the zero position shown above, all joint output values are 0, then leader calibration is complete.
#shoulder_pan=    0.00  shoulder_lift=    0.00  elbow_flex=    0.00  wrist_flex=    0.00  wrist_yaw=    0.00  wrist_roll=    0.00  gripper=    0.00
```

</TabItem>
</Tabs>

## 遠隔操作

:::danger
**ロボットアームを動かすすべての場面で、同じ注意が必要です！**

遠隔操作中にマスター・スレーブ式ロボットアームの電源切断、電源の接触不良、または信号線の脱落が発生した場合は、まずプログラムを停止し、ロボットアームを原点のゼロ位置に戻してください。その後、電源を再接続してプログラムを再起動してください。これにより、データの乱れによるロボットアームの暴走や、安全上の危険を防止できます。

:::

まず、シリアルポートへのアクセス権限を付与します：

```bash
# leader
sudo chmod 666 /dev/ttyUSB*
# follower
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

遠隔操作を実行します：

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```
<!-- <div class="video-container">
    <iframe
        width="900"
        height="600"
        src="https://player.bilibili.com/player.html?bvid=BV1A6JM62EeK&page=1&high_quality=1&danmaku=0&autoplay=0&muted=1"
        scrolling="no"
        border="0"
        frameborder="no"
        framespacing="0"
        allowfullscreen="true">
    </iframe>
</div> -->

## カメラを追加する

<Tabs>
<TabItem value="realsense" label="RealSense D435i / D405">

RealSense 深度カメラは LeRobot に RGB-D 認識機能を提供し、物体認識、点群再構成、卓上でのマニピュレーションなどのタスクに適しています。ここでは **RealSense D405** と **RealSense D435i** を推奨します。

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

RealSense D405 は、卓上でのロボットマニピュレーションなど、高精度な近距離タスク向けに設計された短距離ステレオ深度カメラで、一般的な動作範囲は **7 cm～50 cm** です。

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

RealSense D435i は深度センシング、RGB 撮影、IMU を組み合わせており、3D 再構成、SLAM、ロボットの環境認識など、中距離から近距離の用途に適しています。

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

期待される出力：

```bash
DepthCameraSupport
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>RealSense をインストールする</h4>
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
    <h4>USB デバイスへのアクセス権限を付与する</h4>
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

このステップでは次の情報が出力されます：

- カメラのモデル
- シリアル番号
- USB 情報
- デフォルトのストリーム設定

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>RealSense のサンプルを実行する</h4>
    <p className="rebot-step-label">ステップ 5</p>

2 台の RealSense を使用したテスト：

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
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
    <h4>パラメータ設定を確認する</h4>
    <p className="rebot-step-label">ステップ 6</p>

- `depth_alpha` は深度画像のスケーリング係数を制御し、表示結果や対象の距離範囲に応じて調整できます。
- 3 台以上の深度カメラを接続する場合は、全体の安定性を高めるために `fps` を `15` に下げることを推奨します。
- 安定性とリアルタイム性能のバランスを高めるため、解像度は `640x480` に維持することを推奨します。

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="orbbec-gemini2" label="Orbbec Gemini 2 / 305 / 336">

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

同期された RGB ストリームと深度ストリームを提供し、深度画像とカラー画像を正確に位置合わせします。ステレオ深度センシングと内蔵の 6 軸 IMU を組み合わせることで、物体検出、3D 認識、マッピング、ナビゲーションなどのロボットタスクに適しています。コンパクトな設計と Orbbec SDK の完全なサポートにより、研究と実環境への導入の両方に適しています。

<div align="center">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/Orbbec_Gemini_336/orbbec336.webp" />
</div>

Gemini 336 は Gemini 330 シリーズの新しい製品です。Gemini 335 の優れた深度性能を継承し、反射のある屋内、明暗差の大きいシーンの暗い領域、明るい屋外環境での深度画像の品質をさらに向上させています。ロボット用途では、認識、自己位置推定、マニピュレーションなどのタスクに、より安定した高品質の深度データを提供できます。

以下の Orbbec ワークフローは Gemini 305 でも試すことができます。Orbbec Python SDK はこのモデルをサポートしていますが、このチュートリアルでは Gemini 305 と LeRobot の組み合わせについてハードウェア検証を行っていません。遠隔操作やデータ収集の前に、カメラを検出し、カラーおよび深度ストリームのプロファイルを確認してください。

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>カメラ用ブランチに切り替える</h4>
    <p className="rebot-step-label">ステップ 1</p>

現在、カメラのサポートは `DepthCameraSupport` ブランチで利用できます：

```bash
cd ~/rebot_lerobot/lerobot
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

現在のブランチを確認します：

```bash
git branch --show-current
```

期待される出力：

```bash
DepthCameraSupport
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Orbbec をインストールする</h4>
    <p className="rebot-step-label">ステップ 2</p>

```bash
pip install -e ".[orbbec]"
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>USB デバイスへのアクセス権限を付与する</h4>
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
    <h4>Orbbec のサンプルを実行する</h4>
    <p className="rebot-step-label">ステップ 5</p>

Orbbec カメラ 1 台でのテスト：2 か所の `YOUR_CAMERA_SERIAL` を、検出された同じカメラのシリアル番号に置き換えます。以下の解像度とフレームレートは例であり、検証済みの Gemini 305 の設定ではありません。カメラがサポートするプロファイルに変更し、両方のストリームで同じフレームレートを使用してください。

後述のデータ収集と推論の例では、デフォルトで OpenCV カメラを使用します。Gemini 305 の場合は、それらの `--robot.cameras` の値を検証済みの Orbbec 設定に置き換え、収集時と推論時でカメラのキーを一致させてください。

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras='{
    orbbec_color: {
      type: orbbec_color,
      serial_number_or_name: "YOUR_CAMERA_SERIAL",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      rotation: 0,
      warmup_s: 1
    },
    orbbec_depth: {
      type: orbbec_depth,
      serial_number_or_name: "YOUR_CAMERA_SERIAL",
      width: 640,
      height: 400,
      fps: 30,
      depth_alpha: 0.2,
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
    <h4>パラメータ設定を確認する</h4>
    <p className="rebot-step-label">ステップ 6</p>

- `depth_alpha` は深度画像のスケーリング係数を制御します。まず `0.2` に設定し、表示結果に応じて微調整することをお勧めします。
- 深度カメラを 3 台以上接続する場合は、安定性を高めるために `fps` を `15` に下げることをお勧めします。
- カラーと深度には異なる解像度を使用できますが、それぞれの解像度、フレームレート、フォーマットはカメラでサポートされている必要があります。ドライバーはカラーに `RGB`、深度に `Y16` を要求します。検出コマンドはデフォルトのプロファイルを表示しますが、全リストは表示しません。サポートされているプロファイルの確認方法については、[Orbbec Python SDK](https://github.com/orbbec/pyorbbecsdk) を参照してください。

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">7</span>
  <div className="rebot-step-content">
    <h4>よくある問題のトラブルシューティング</h4>
    <p className="rebot-step-label">ステップ 7</p>

次のエラーが表示された場合：

```bash
No Orbbec camera found for 'XXXX'
```

通常、設定内のシリアル番号が現在接続されているデバイスと一致していないことを意味します。次を実行してください：

```bash
lerobot-find-cameras orbbec
```

次に、実際の `serial` を確認し、コマンド内の `serial_number_or_name` を更新します。

**💡 著者と貢献**

- 著者：Zhang Jiaquan、Wang Wenzhao - 華南師範大学

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="generic-camera" label="汎用カメラ">

カメラのインスタンスを作成するには、カメラ識別子が必要です。この識別子は、コンピューターの再起動やカメラの再接続によって変わる場合があります。この動作は主にオペレーティングシステムに依存します。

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
**macOS** で Intel RealSense カメラを使用すると、**「RealSense カメラの検出エラー：電源状態の設定に失敗しました」**というエラーが発生する場合があります。これは、同じコマンドを `sudo` 権限で実行することで解決できます。**macOS** での RealSense カメラの使用は不安定であることに注意してください。
:::

その後、次のコードを実行すると、遠隔操作中にコンピューター上でカメラの映像を表示できます。これは、最初のデータセットを記録する前に環境を準備する際に役立ちます。

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

:::tip
`fourcc: "MJPG"` 形式の画像は圧縮されています。より高い解像度を試すことも、`YUYV` 形式を試すこともできます。ただし、後者では画像の解像度と FPS が低下し、ロボットアームの動作に遅延が生じます。現在、`MJPG` 形式では、`1920*1080` の解像度で `30FPS` を維持しながら 3 台のカメラを使用できます。ただし、同じ USB ハブを介して 2 台のカメラをコンピューターに接続することは推奨されません。
:::

カメラがさらにある場合は、`--robot.cameras` パラメータを変更して追加できます。`index_or_path` の形式に注意してください。これは `lerobot-find-cameras opencv` が出力するカメラ ID の末尾の数字によって決まります。

例えば、カメラを追加する場合：

<!-- TODO: reBot multi-camera configuration command -->
```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

</TabItem>

<TabItem value="camera-mount" label="カメラマウント">

**カメラマウントの取り付け**

カメラの位置を固定して、安定したデータを収集します。真上と手首、真上と側面など、複数の角度を自由に調整できます。一般的な USB カメラや、D435i、D405、Gemini 2 などの深度カメラに対応しています。SO-ARM101 および reBot ロボットアームと互換性があります。データ収集用実験ボックスと併用でき、ダウンロードしたデータセットやモデルをそのまま再利用できます。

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

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1W3okBNEAJ&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

<Tabs>
<TabItem value="local-dataset" label="ローカルに保存">

<!-- TODO: reBot local data collection command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true \
    --dataset.repo_id=seeed_rebot_b601_rs/test \
    --dataset.num_episodes=5 \
    --dataset.single_task="Grab the black cube" \
    --dataset.push_to_hub=false \
    --dataset.episode_time_s=30 \
    --dataset.reset_time_s=30
```

このうち、`repo_id` は任意に変更でき、`push_to_hub=false` とします。最終的に、データセットはホームフォルダー内の `~/.cache/huggingface/lerobot` ディレクトリに保存され、そこに前述の `seeed_rebot_b601_rs/test` フォルダーが作成されます。

</TabItem>

<TabItem value="hugging-face-hub" label="Hugging Face Hub にアップロード">

- Hugging Face Hub の機能を使ってデータセットをアップロードする場合、まだログインしていなければ、書き込み権限のあるトークンを使用してログインしてください。トークンは [Hugging Face の設定](https://huggingface.co/settings/tokens)から生成できます：

```bash
hf auth login --token ${HUGGINGFACE_TOKEN} --add-to-git-credential
```

これらのコマンドを実行するために、Hugging Face のリポジトリ名を変数に保存します：

```bash
HF_USER=$(hf auth whoami --quiet)
echo $HF_USER
```

5 エピソードを記録し、データセットを Hub にアップロードします：

<!-- TODO: reBot data collection and upload to Hugging Face command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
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

**記録**機能は、ロボットの動作中にデータを取得・管理するための一連のツールを提供します。

**1. データの保存**

- データは `LeRobotDataset` 形式で、記録中にディスクへ保存されます。
- デフォルトでは、記録後にデータセットが Hugging Face のページにプッシュされます。
- アップロードを無効にするには、`--dataset.push_to_hub=False` を使用します。

**2. チェックポイントと再開**

- 記録中にチェックポイントが自動的に作成されます。
- 中断後に再開するには、同じコマンドに `--resume=true` を付けて再実行します。

⚠️ **重要な注意事項**：再開時は、`--dataset.num_episodes` に追加で記録するエピソード数を設定してください（データセットの目標総エピソード数ではありません）。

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
キーボードの入力が反応しない場合は、pynput のバージョンをダウングレードする必要があるかもしれません。例えば、バージョン 1.6.8 をインストールしてください。

```bash
pip install pynput==1.6.8
```

:::

**データ収集のヒント**

- **タスクの提案**：さまざまな位置にある物体をつかみ、容器に入れます。
- **規模**：50 エピソード以上を記録します（各位置につき 10 エピソード）。
- **一貫性**：
  - カメラを固定したままにします。
  - つかむ動作を同じに保ちます。
  - 操作する物体がカメラ映像に映っていることを確認します。
- **段階的な進行**：
  - バリエーション（新しい位置、つかみ方、カメラの調整）を追加する前に、確実につかめるようにします。
  - 失敗を防ぐため、複雑さを急激に増やさないようにします。

💡 **目安**：画面上のカメラ映像だけを見て、自分でタスクを実行できるようにしてください。

この重要なトピックをさらに深く知りたい場合は、良いデータセットの条件について執筆した[ブログ記事](https://huggingface.co/blog/lerobot-datasets#what-makes-a-good-dataset)をご覧ください。

**トラブルシューティング**

Linux 固有の問題：
記録中に右矢印、左矢印、ESC キーが反応しない場合：

- 環境変数 `$DISPLAY` が設定されていることを確認してください（[pynput の制限事項](https://pynput.readthedocs.io/en/latest/limitations.html)を参照）。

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

`--dataset.push_to_hub=false` を使用してデータをアップロードしなかった場合も、次のコマンドでローカルに可視化できます：

```bash
lerobot-dataset-viz \
  --repo-id seeed_rebot_b601_rs/test \
  --episode-index 0 \
  --display-compressed-images=false
```

ここで、`seeed_rebot_b601_rs/test` はデータ収集時に定義したカスタムの `repo_id` 名です。

## エピソードの再生

:::tip
動作が不安定なため、スキップすることも試すこともできます。
:::

それでは、最初のデータセットをロボットで再生してみましょう：

<!-- TODO: reBot dataset replay command -->
```bash
lerobot-replay \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.can_adapter=socketcan \
    --robot.id=follower1 \
    --dataset.repo_id=seeed_rebot_b601_rs/test \
    --dataset.episode=0
```

この時点で、ロボットは記録中に遠隔操作したときと同じ動作を行うはずです。

## 学習と評価

<Tabs>
<TabItem value="act" label="ACT">

公式チュートリアルの [ACT](https://huggingface.co/docs/lerobot/act) を参照してください。

**学習**

ロボットを制御するポリシーを学習させるには、`lerobot-train` コマンドを使用します。いくつかのパラメータが必要です。コマンドの例を次に示します：

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/rebot_test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --steps=300000
```

**ローカルのデータセットで学習する場合は、`repo_id` がデータ収集時に使用した名前と一致していることを確認し、`--policy.push_to_hub=false` を追加してください。**

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::tip

RTX 50 シリーズの GPU を使用している場合は、プレビュー版の torchvision で不足している API を回避するために、`--dataset.video_backend=pyav` を追加する必要があります。学習コマンドは次のようになります：

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --dataset.video_backend=pyav \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::

コマンドの説明

- **データセットの指定**：パラメータ `--dataset.repo_id=${HF_USER}/rebot_test` でデータセットを指定します。
- **学習ステップ数**：`--steps=300000` を使用して学習ステップ数を変更します。アルゴリズムのデフォルトは 800000 ステップです。タスクの難易度に応じて調整してください。学習中にチェックポイントが生成され、任意のチェックポイントから評価を再開できるため、迷った場合は多めに設定できます。
- **ポリシーの種類**：`--policy.type=act` でポリシーを指定します。同様に、[`act`, `diffusion`, `pi0`, `pi0fast`, `sac`, `smolvla`] などのポリシーを切り替えることができます。これにより、`configuration_act.py` から設定が読み込まれます。重要な点として、ロボットのモーターの状態、モーターの動作、カメラの数に関する情報はすでにデータセットに保存されているため、このポリシーはそれらに自動的に適応します。
- **デバイスの選択**：Nvidia GPU で学習するため `--policy.device=cuda` を指定していますが、Apple Silicon で学習する場合は `--policy.device=mps` を使用できます。
- **可視化ツール**：LeRobot v0.7.0 では、Weights & Biases が **Trackio** に置き換えられています（`--wandb.*` フラグは削除されました）。`--trackio.enable=true` でログ記録を有効にし（`trackio show --project lerobot` でローカル表示）、必要に応じて `--trackio.space_id=${HF_USER}/my_trackio_space` を指定すると、実行結果を Hugging Face Space に同期できます。

**評価**

LeRobot v0.7.0 では、ポリシーのデプロイと評価が `lerobot-rollout` コマンドに統合されています。例えば、次のコマンドを実行すると、学習済みのチェックポイントを読み込み、実機のロボットで自律評価を行えます：

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

1. `--policy.path` パラメータは、ポリシーの学習結果の重みファイルへのパスを示します（例：`outputs/train/act_rebot_test/checkpoints/last/pretrained_model`）。モデルの重みを Hub にアップロードした場合は、モデルリポジトリ（例：`${HF_USER}/act_rebot_test`）も使用できます。
2. `--strategy.type=base` は、データを記録せずに自律的なポリシー推論を実行します。評価動画と軌跡をデータセットとして記録する場合は、`--strategy.type=sentry` を使用し、`--dataset.repo_id=seeed/eval_test123` と `--dataset.single_task="..."` を追加してください。
3. 評価データセットの記録時に `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` が表示された場合は、まず該当する `eval_` フォルダを削除してからコマンドを再実行してください。
4. `mean is infinity. You should either initialize with stats as an argument or use a pretrained model` が表示された場合は、`--robot.cameras` 内の `front` や `side` などのカメラキーが、データセットの収集時に使用したものと完全に一致している必要があることに注意してください。

</TabItem>

<TabItem value="smolvla" label="SmolVLA">

公式チュートリアルの [SmolVLA](https://huggingface.co/docs/lerobot/smolvla) を参照してください。

SmolVLA は Hugging Face が提供する**軽量なロボット基盤モデル**です。自分で記録した LeRobot データセットを使って**素早くファインチューニング**し、実機のロボットで成果を得られるように設計されています。

簡単に言うと、入力と出力は次のとおりです：

- 入力：複数のカメラ映像 + ロボットの現在の状態（センサーや関節など）+ 自然言語によるタスク指示
- 出力：ロボットアームを動かしてタスクを実行するための連続した動作チャンク

```bash
pip install -e ".[smolvla]"
```

**データセットの収集（推奨）**

SmolVLA は「基盤モデル」です。お使いの卓上環境、カメラ、グリッパー、物体で十分な性能を発揮させるには、通常、独自のデータでファインチューニングする必要があります。

- 約50エピソードから始めます（少なすぎると学習や汎化が不十分になる可能性があります）。
- タスクに「変数」（テーブル上のキューブの位置の違いなど）がある場合は、それぞれのバリエーションに十分なデモンストレーションを用意してください：
  - 例：5つの位置 × 各10エピソード = 50エピソード
- 経験上、25エピソードだけの記録では不十分なことが多いです。データの質と量の両方が重要です。

**学習**

`smolvla_base`（事前学習済みの4億5000万パラメータモデル）を出発点として、独自のデータセットでファインチューニングします。公式の例では2万ステップ学習し、A100 1基で約4時間かかります（参考値であり、実際の時間はハードウェアによって異なります）。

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
  --trackio.enable=true
```

ヒント：

- メモリが不足した場合は、まず `--batch_size` を小さくしてください。実行できるようになったら、徐々に増やします。
- 利用可能なパラメータ：`lerobot-train --help`

**評価**

評価段階では、`lerobot-rollout` を使ってファインチューニング済みモデルを読み込み、ロボットでタスクを実行します。評価エピソードを記録するには、`--strategy.type=base` を `--strategy.type=sentry` に変更し、`--dataset.repo_id` を指定します。

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=${HF_USER}/FINETUNE_MODEL_NAME \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Grasp a lego block and put it in the bin." \
  --display_data=false \
  --duration=60
```

パラメータの設定方法：

- `--robot.port`：お使いのマシンで認識されているポートに変更します（通常は `can0` または `/dev/ttyACM0`）。
- `--robot.id`：ロボットの ID（キャリブレーションや記録時に使用したものと一致させる必要があります）。
- `--robot.cameras`：実際のカメラの `index_or_path` に変更し、カメラのキー（`front`、`side` など）がデータセットの記録時に使用したものと完全に一致するようにします。
- `--task`：データセットの記録時に使用したタスクの説明と一致させます。`--interactive=true` を追加すると、CLI からサブタスクを対話的に指示することもできます。
- `--policy.path`：
  - モデルがローカルにある場合：学習出力ディレクトリ内の重みのパスを入力します（例：`outputs/train/my_smolvla/checkpoints/last/pretrained_model`）
  - モデルが Hub 上にある場合：`${HF_USER}/FINETUNE_MODEL_NAME` を入力します

任意：評価中に人間が遠隔操作で介入する場合（DAgger モード）は、`--strategy.type=dagger` を設定し、遠隔操作のパラメータを追加します（お使いのデバイスに合わせて設定）：

```bash
--strategy.type=dagger \
--teleop.type=rebot_arm_102_leader \
--teleop.port=/dev/ttyUSB0 \
--teleop.id=rebot_arm_102_leader
```

</TabItem>

<TabItem value="pi0" label="Pi0">

公式チュートリアルの [Pi0](https://huggingface.co/docs/lerobot/pi0) を参照してください。

π₀（Pi0）は、より「汎用的な」ロボット制御のために Physical Intelligence が提案した**視覚・言語・行動**モデルです。カメラ画像を見て自然言語の指示を理解し、ロボットアームを制御する動作を出力するものと考えることができます。

LeRobot での使用は簡単です。学習時にポリシーの種類を `--policy.type=pi0` に設定するだけです（ACT のセクションで説明した一般的な学習・評価の概念を繰り返す必要はありません）。

```bash
pip install -e ".[pi]"
```

:::tip
古いバージョンの LeRobot（0.4.0 など）を使用している場合は、GitHub のソースから依存パッケージ `pi` をインストールする必要がある場合があります（公式ドキュメントでは後続のパッチで修正される予定です）：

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
  --trackio.enable=false
```

主なパラメータ（Pi0 固有のもの、または特によく調整するもののみ）：

- `--policy.pretrained_path=lerobot/pi0_base`：ベースモデル。公式では `lerobot/pi0_libero`（Libero データセット向けのバージョン）も提供しており、タスクに応じて切り替えることができます。
- `--policy.compile_model=true`：コンパイルによる最適化を有効にし、学習が速くなる場合があります（初回のコンパイルには時間がかかります）。
- `--policy.gradient_checkpointing=true`：VRAM を大幅に節約でき、VRAM に余裕がない場合に適しています。
- `--policy.dtype=bfloat16`：混合精度を使用し、速度と VRAM の面で有利です（ハードウェアが対応している場合に推奨）。
- `--policy.train_expert_only=true`（VRAM 節約の工夫）：大規模モデル（VLM）部分を固定し、「アクションエキスパート」と射影層のみを学習します。VRAM をさらに節約できますが、学習可能な容量はより制限されるため、最初の導入や少量のデータを使った簡単な実験に適しています。

**評価**

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

</TabItem>

<TabItem value="pi05" label="Pi0.5">

公式チュートリアルの [Pi0.5](https://huggingface.co/docs/lerobot/pi05) を参照してください。

π₀.₅（Pi0.5）も Physical Intelligence が提案した**視覚・言語・行動**モデルで、π₀ の「アップグレード版」と考えることができます。**オープンワールドでの汎化**能力の強化に重点を置いており、学習時に見た固定的なシナリオで優れた性能を発揮するだけでなく、新しい部屋、新しい物体、新しい配置でも、より確実にタスクを完了できます。

このモデルが対象とする「汎化」は、大まかに3つのレベルに分けられます（理解のための例）：

- **物理的なレベル**：見慣れないスプーンや皿の持ち方（柄や縁）を理解してつかみ、物が散らかった環境で作業します。
- **意味的なレベル**：「物をどこに置くか、どの道具を使うか」を理解します。例えば、靴は靴箱に、衣服は洗濯かごに入れます。
- **環境的なレベル**：家庭、オフィス、病院など、より現実的な「散らかった」環境に適応します。

LeRobot で使用するには、ポリシーの種類を `--policy.type=pi05` に設定するだけです。

```bash
pip install -e ".[pi]"
```

:::tip
古いバージョンの LeRobot（0.4.0 など）を使用している場合は、GitHub のソースから依存パッケージ `pi` をインストールする必要がある場合があります（公式ドキュメントでは後続のパッチで修正される予定です）：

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
  --trackio.enable=false
```

主なパラメータ（Pi0.5 関連）：

- `--policy.pretrained_path=lerobot/pi05_base`：ベースモデル。公式では `lerobot/pi05_libero` も提供しています。
- `--policy.train_expert_only=true`（VRAM 節約の工夫）：大規模モデル（VLM）部分を固定し、「アクションエキスパート」と射影層のみを学習します。
- `--policy.normalization_mapping=...`：データセットの正規化統計が一致しない場合や欠けている場合に、このマッピングを使って正規化方法を強制的に指定できます。

データセットに分位点の統計がない場合（一部のバージョンや形式で必要）、公式では変換スクリプトを使う方法も提供しています。学習前にデータセットの統計を補完・変換してください（詳細は公式ドキュメントを参照）。

**評価**

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

</TabItem>

<TabItem value="groot-n15" label="GR00T N1.5">

公式チュートリアルの [GR00T N1.5](https://huggingface.co/docs/lerobot/groot) を参照してください。

GR00T N1.5 は、より汎用的なロボットの推論とスキル学習のために NVIDIA が提供するオープンな基盤モデルです。**異なる身体形態に対応する**モデルであり、**言語**や**画像**などのマルチモーダル入力を受け取り、さまざまな環境で操作タスクを実行できます。

LeRobot で使用する際のポイントは、ポリシーの種類を `--policy.type=groot` に設定することです。注意：GR00T N1.5 は現在、より高い環境要件があります（FlashAttention に依存し、CUDA 対応 GPU が必要です）。GR00T を試す前に、まず ACT / Pi0 を動作させることを推奨します。

**インストール（重要）**

公式ドキュメントによると、GR00T N1.5 の動作には **flash-attn** が必要で、**CUDA 対応デバイス**でのみ使用できます。

推奨手順（順番に実行してください）：

1. まず、インストールガイドに従って基本環境（Python、CUDA、ドライバーなど）をセットアップします。**この手順では `lerobot` をインストールしないでください**。
2. PyTorch をインストールします（バージョン範囲は公式の要件に従ってください）：

```bash
pip install "torch>=2.2.1,<2.8.0" "torchvision>=0.21.0,<0.23.0"
```

:::tip
RTX 50 シリーズを使用している場合は、Python=3.10、CUDA=12.8、Torch=2.7.1 が必要です。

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
RTX 50 シリーズを使用している場合は、flash_attn=2.8.0 が必要です。

```bash
pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation
```

:::

4. LeRobot の groot 依存パッケージをインストールします：

```bash
pip install "lerobot[groot]"
```

:::tip
flash-attn のインストールに失敗する場合、通常は（1）PyTorch と CUDA のバージョンの不一致、（2）ビルド依存パッケージの不足、または（3）環境が新しすぎるか古すぎることが原因です。この場合は、まず GR00T の公式ドキュメントと PyTorch のインストールガイドを参照してください。
:::

**学習（ファインチューニング）**

公式ではマルチ GPU 学習の例（`accelerate launch --multi_gpu ...`）が提供されています。GPU が 1 つしかない場合は、まずシングルプロセスモードでの実行も試せます（対応状況やパラメーターの詳細は公式ドキュメントを参照してください）。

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
  --trackio.enable=true \
  --job_name=$JOB_NAME
```

パラメーターの説明（特によく変更するもの）：

- `--dataset.repo_id`：学習用データセット（Hub 上の `username/dataset_name` またはローカルキャッシュに対応する `repo_id`）。
- `--output_dir`：学習結果の出力ディレクトリ（重みやチェックポイントがここに保存されます）。
- `--steps`、`--batch_size`：学習ステップ数とバッチサイズ。大規模モデルは VRAM の容量に左右されるため、動作しない場合はまず `batch_size` を減らしてください。
- `--policy.repo_id`：モデルを Hub にプッシュする場合は、作成するモデルリポジトリの名前を入力します。

**評価（ロボット上での実行）**

学習後は、他のポリシーと同様に `lerobot-rollout` を使用してロボット上で評価できます。reBot B601-RS のシングルアームを使用している場合は、次のコマンドを参照してください：

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=${HF_USER}/groot-rebot \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30} }' \
  --task="Grab the black cube and put it in the box" \
  --display_data=true \
  --duration=60
```

ライセンス：このモデルは Apache 2.0 ライセンスに従います（元の GR00T リポジトリと同じです）。

</TabItem>

<TabItem value="peft" label="PEFT（オプション）">

PEFT（パラメーター効率の高いファインチューニング）は、**モデルのすべてのパラメーターを更新せずに**、大規模な事前学習済みモデルを新しいタスクに適応させるための「パラメーター効率の高い適応」手法とツールの集合です。LeRobot の事前学習済みポリシー（SmolVLA、π₀ など）では、通常、少数の「アダプター」パラメーター（LoRA など）だけを学習することで、VRAM の使用量と学習コストを削減しながら、フルファインチューニングに近い結果を得られます。

**インストール**

PEFT 関連のパラメーターを使用するには、LeRobot のオプションの依存パッケージ `peft` をインストールします：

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

次の例では、`HuggingFaceVLA/libero` データセットを使用して `lerobot/smolvla_base` の LoRA ファインチューニングを行う方法を示します。パラメーター名は現在の LeRobot バージョンに基づいています。`lerobot-train --help` も参照してください。

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --policy.repo_id=${HF_USER}/my_libero_smolvla_peft \
  --policy.use_peft=true \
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
  --peft.r=64 \
  --peft.lora_alpha=64
```

**主な PEFT パラメーター**

- `--policy.use_peft=true`：LeRobot v0.7.0 で LoRA / PEFT 学習を明示的に有効にします（通知なしにフルファインチューニングに切り替わることを防ぎます）。
- `--peft.method_type`：PEFT の手法を選択します。LoRA（低ランクアダプター）は最もよく使われる手法の一つです。
- `--peft.r`：LoRA のランク。一般に、ランクが高いほど表現力が高くなりますが、パラメーター数と VRAM 使用量も増えます。
- `--peft.lora_alpha`：LoRA のスケーリング係数（通常は `r` と同じ値に設定します。例：`64`）。

**LoRA を挿入するレイヤーの指定（オプション）**

デフォルトでは、PEFT は通常、モデルの最も重要な射影レイヤー（アテンションの `q_proj`、`v_proj` など）に LoRA を挿入し、状態やアクションに関連する射影レイヤーも対象にする場合があります。別のレイヤーを対象にする必要がある場合は、`--peft.target_modules` を使用して対象レイヤーを指定します。

一般的な指定方法は次のとおりです：

1) モジュール名の接尾辞のリストによる指定（例）：

```bash
--peft.target_modules="['q_proj', 'v_proj']"
```

2) 正規表現による指定（例。実際のモジュール名に合わせて調整してください）：

```bash
--peft.target_modules='(model\\.vlm_with_expert\\.lm_expert\\..*\\.(down|gate|up)_proj|.*\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'
```

**特定のレイヤーをフル学習するための指定（オプション）**

特定のモジュールを（LoRA を挿入するだけでなく）「フル学習」したい場合は、`--peft.full_training_modules` を使用して指定します。例えば、`state_proj` のみをフル学習する場合：

```bash
--peft.full_training_modules="['state_proj']"
```

**推奨学習率（経験値）**

LoRA の学習率は通常、フルファインチューニングより 1 桁大きくできます（一般的な経験則では約 10 倍）。例えば、フルファインチューニングでは通常 `1e-4` を使用しますが、LoRA では `1e-3` から始められます。学習率の減衰（スケジューラー）を有効にしている場合、最終的な学習率も目安として `1e-4` 程度に設定するのが一般的です。

</TabItem>

<TabItem value="multi-gpu" label="マルチ GPU（オプション）">

**1. 学習手順**

**方法 1：コマンドライン引数によるマルチ GPU 学習**

まず、lerobot 環境に学習アクセラレーションシステムをインストールします：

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
  --trackio.enable=true
```

主なパラメーターの説明：

- `--multi_gpu`：マルチ GPU 学習を有効にします
- `--num_processes=2`：使用する GPU の数（通常は GPU の台数と同じ）
- `--accelerator.mixed_precision=fp16`：`lerobot-train` で混合精度を設定します（`fp16` または `bf16`）。大規模モデルの分散学習では、`--parallelism.dp_shard` と `--parallelism.dp_replicate` による FSDP2/HSDP もサポートされます

**bf16 にはハードウェアのサポートが必要**であり、すべての GPU で使用できるわけではないことに注意してください。

| 精度の種類 | ハードウェアのサポート |
| -- | -- |
| fp16 | ほぼすべての NVIDIA GPU でサポート |
| bf16 | 新しい GPU（Ampere アーキテクチャ以降）でのみサポート |

GPU が bf16 をサポートしていない場合は、accelerate の設定で fp16 を選択するか、コマンドラインで fp16 を明示的に指定してください。

**方法 2：Accelerate 設定ファイルの使用（オプション）**

マルチ GPU 学習を頻繁に行う場合は、上記の学習設定を保存することで、コマンドラインへの繰り返しの入力を避けられます。

> **ヒント**：このセクションがわからない場合や、すぐに始めたい場合は、
> **このセクションを飛ばして方法 1（コマンドライン引数）を使用できます。**

`accelerate config` の目的は次のとおりです：

**ハードウェア環境（GPU の数、混合精度など）を設定ファイルとして保存し、
今後 `accelerate launch` を実行する際に、これらのパラメーターを繰り返し入力する必要をなくします。**

LeRobot の学習ロジックは変更されず、パラメーターの繰り返し入力が減るだけです。

**マルチ GPU をたまにしか使用しない**場合や、初めて試す場合は、**使用しなくてもまったく問題ありません**。

---

次を実行します：

```bash
accelerate config
```

対話形式の設定では、一般的な単一マシンでのマルチ GPU の場合、次のように選択できます：

- 計算環境：このマシン
- マシンの数：1
- プロセス数：使用する GPU の数（通常は GPU の台数と同じ）
- 使用する GPU の ID：そのまま Enter キーを押します（すべての GPU を使用することを意味します）
- 混合精度：
  - fp16 を推奨
  - GPU が bf16 をサポートしていることを確認できた場合は、bf16 も選択できます

設定後、次のコマンドで学習できます：

```bash
accelerate launch $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --trackio.enable=true
```

**マルチ GPU 学習が学習パラメータに与える影響と調整方法**

LeRobot は、ユーザーの知らないうちに学習動作が変わることを避けるため、GPU の数に応じて学習率や学習ステップ数を自動調整しません。これは、一般的に使用される他の分散学習フレームワークとは異なります。

**マルチ GPU 学習用にハイパーパラメータを調整**する場合は、以下の手順に従って手動で行う必要があります。

**ステップ数への影響と調整方法**

マルチ GPU では実効バッチサイズ（バッチサイズ × GPU 数）が増加します：

（直感的に理解するために、学習を歩行に例えると、GPU が 1 基の場合は 1 歩で 1 メートル、2 基の場合は 1 歩で 2 メートル進みます。同じ距離（モデルが学習するデータの総量）に到達するには、GPU 2 基での学習ではステップ数を半分にする必要があります。同様に、GPU が n 基の場合は 1/n になります。）

そのため、複数の GPU で学習する場合は、学習ステップ数を適切に減らす必要があります。

単一 GPU での学習：

- バッチサイズ = 8
- ステップ数 = 100000

GPU 2 基での学習（実効バッチサイズは 16 になります）：

- バッチサイズを 8 のままにした場合
- ステップ数を 50000 に減らせます

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --batch_size=8 \
  --steps=50000 \
  --dataset.repo_id=lerobot/pusht \
  --policy.type=act
```

**学習率への影響と調整方法**

複数の GPU を使用すると、各ステップの更新でより多くのサンプルが使用されます。

モデルの「学習速度」を単一 GPU の場合と同程度に保つには、
通常、GPU の数に比例して学習率を上げる必要があります。

- 新しい学習率 = 単一 GPU の学習率 × GPU の数

例えば：

単一 GPU の学習率（オプティマイザの学習率）が 1e-4 の場合、
GPU を 2 基使用するときは 2e-4 に変更できます：

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --optimizer.lr=2e-4 \
  --dataset.repo_id=lerobot/pusht \
  --policy.type=act
```

注意：

これらは必須のルールではなく、一般的な推奨方法です。

調整方法がわからない場合は、次のようにすることもできます：

- 学習率を変更しない
- 学習ステップ数を変更しない

学習プロセスが安定していれば、結果は引き続き使用できます。

より高度な設定やトラブルシューティングについては、[Accelerate](https://huggingface.co/docs/accelerate/index) のドキュメントを参照してください。多数の GPU を使用した学習について詳しく知りたい場合は、優れたガイドである [Ultrascale Playbook](https://github.com/huggingface/ultrascale-playbook) をご覧ください。
</TabItem>

<TabItem value="async-inference" label="リモート推論（オプション）">

リモート推論を使用しない場合、LeRobot はローカルで同期推論を実行します。ポリシーがアクションチャンクを予測して実行し、次の予測を待ちます。より大きなモデル（VLA やワールドアクションモデルなど）では、新しいチャンクを待つ間に目立つ停止が発生します。LeRobot v0.7.0 では、従来の `lerobot.async_inference` モジュールと `lerobot[async]` 追加パッケージが削除され、**Zenoh** ベースのリモート推論アーキテクチャ（`lerobot[remote]` + `lerobot-policy-server` + `lerobot-rollout --inference.type=remote`）に置き換えられました。これにより、軽量なロボット用コンピュータがモーターとカメラを制御する一方、高い計算能力を持つ GPU サーバーがアクションチャンクを非同期に計算できます。

基本概念：

- **クライアント（`lerobot-rollout --inference.type=remote`）**：ロボットアームとカメラに接続し、観測データ（画像、ロボットの状態など）をポリシーサーバーに送信して、返されたアクションチャンクを滑らかに実行します。
- **サーバー（`lerobot-policy-server`）**：GPU を搭載したマシン（ローカルワークステーション、LAN サーバー、クラウド GPU ホスト）で動作し、ポリシーのチェックポイントを読み込んで、予測したアクションチャンクをクライアントにストリーミングで返します。
- **アクションチャンク**：ポリシーサーバーが予測したロボットの動作コマンドの列です。

**リモート推論の 3 つのデプロイシナリオ**

**1. 単一マシンへのデプロイ**

ロボット、カメラ、クライアント、サーバーをすべて同じマシンで動作させ、デフォルトのローカルエンドポイント `tcp/127.0.0.1:7447` を使用します。

**2. LAN へのデプロイ**

ロボットとカメラを軽量なマシンに接続し、同じ LAN 上の GPU ワークステーションで `lerobot-policy-server` を実行します。`server.yaml` でサーバーの待ち受けアドレスを設定し、クライアントの接続先を `--inference.endpoint=tcp/<LAN_IP_address>:7447` に指定します。

**3. ネットワークをまたぐデプロイ / クラウドへのデプロイ**

ポリシーサーバーをクラウド GPU ホストで実行し、クライアントは `tcp/<server_public_IP>:7447` 経由で接続します（VPN または SSH トンネルの使用を推奨）。

> セキュリティに関する注意：推論用ポートをインターネットに直接公開しないでください。VPN や SSH トンネルを使用するか、セキュリティグループのルールをクライアントの IP に制限してください。

**リモート推論のデプロイを開始する**

**ステップ 1：環境設定**

クライアントとサーバーの両方にオプションの追加パッケージ `remote` をインストールします（サーバーには `pi` や `smolvla` など、モデル固有の追加パッケージもインストールします）：

```bash
pip install -e ".[remote]"
```

**ステップ 2：ネットワークの設定と確認**

**1. プロキシの問題**

ターミナルにプロキシの環境変数が設定されていて接続に問題が発生する場合は、一時的に設定を解除します：

```bash
unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY
```

注意：このコマンドは現在のターミナルセッションにのみ影響します。

**2. ファイアウォール / セキュリティグループでポートを許可する**

- 単一マシンへのデプロイ：通常は省略できます。
- LAN へのデプロイ：サーバーで Zenoh の待ち受けポート（デフォルトは `7447`）を許可します：

```bash
sudo ufw allow 7447/tcp
```

- クラウドへのデプロイ：クラウドのセキュリティグループでポート `7447`（または `server.yaml` で設定したカスタムポート）を許可し、送信元 IP を制限します。

**3. 接続テスト**

- 単一マシンへのデプロイ：このステップを省略します。
- LAN / クラウドへのデプロイ：クライアントからサーバーのポートへの接続をテストします：

```bash
nc -vz <LAN_IP_address> 7447
```

```bash
nc -vz <server_public_IP> 7447
```

**ステップ 3：ポリシーサーバーを起動する（`lerobot-policy-server`）**

公式の設定テンプレート `server.yaml` をコピーし、必要に応じてモデルのパス、デバイス、アクション FPS、Zenoh の待ち受けエンドポイントを調整します（LAN / クラウドへのデプロイでは、待ち受けアドレスをアクセス可能な IP または `0.0.0.0` に設定します）：

```bash
cp examples/remote_inference/server.yaml server.yaml
```

ポリシーサーバーを起動します（すべての YAML フィールドは、ネストされた CLI による上書きに対応しています）：

```bash
lerobot-policy-server \
  --config_path=server.yaml \
  --model.repo_or_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --model.device=cuda \
  --execution.idle_timeout_s=10
```

このターミナルを開いたままにし、ロボットクライアント用に新しいターミナルを開きます。

**ステップ 4：ロボットクライアントを起動する（`lerobot-rollout --inference.type=remote`）**

ロボット用コンピュータで実行します（単一マシンの場合は `tcp/127.0.0.1:7447`、LAN / クラウドの場合は `tcp/<server_IP>:7447` を使用し、リモート推論を使用する場合は `--policy.path` を省略します）：

```bash
lerobot-rollout \
  --inference.type=remote \
  --inference.endpoint=tcp/127.0.0.1:7447 \
  --inference.mode=chunk \
  --inference.chunk_merge=aligned \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --fps=30 \
  --task="Put lego brick into the transparent box" \
  --display_data=false
```

主なパラメータの説明：

- `--inference.type=remote`：`lerobot-policy-server` を使用したリモート推論を有効にします。
- `--inference.endpoint`：ポリシーサーバーの Zenoh エンドポイント（ローカルでは `tcp/127.0.0.1:7447`、LAN / クラウドでは `tcp/<server_IP>:7447`）。
- `--inference.mode=chunk`：サーバーからアクションチャンクを受信して実行します。
- `--inference.chunk_merge=aligned`：重複するアクションチャンクの位置を合わせ、滑らかにブレンドします。
- `--fps`：クライアントの制御ループの周波数（データセットの FPS および `server.yaml` の `execution.action_fps` と一致させる必要があります）。

**ステップ 5：ロボットの動作に基づいてパラメータを調整する**

リモート推論では、サーバーがクライアントの消費速度以上の速さでアクションチャンクを生成できるようにすることが重要です。動作が途切れる場合は、ネットワークの遅延を確認し、サーバー側の推論を最適化するか（GPU / `bfloat16` の使用など）、`--inference.chunk_merge` と `--fps` を調整してください。

</TabItem>
</Tabs>

## よくある質問

- このドキュメントのチュートリアルに従う場合は、推奨される GitHub リポジトリ `https://github.com/Seeed-Projects/lerobot.git` を git clone してください。このドキュメントで推奨するリポジトリは検証済みの安定版です。公式の LeRobot リポジトリは常に最新版に更新されるため、データセットのバージョンやコマンドの違いなど、予期しない問題が発生する可能性があります。

- 次のエラーが発生した場合：

  ```bash
  Could not connect on port "/dev/ttyUSB0" or "/dev/ttyACM0"
  ```

  `ls /dev/ttyUSB*` または `ls /dev/ttyACM*` を実行してデバイスの存在を確認できる場合は、シリアルポートの権限を付与し忘れています。ターミナルで `sudo chmod 666 /dev/ttyUSB* /dev/ttyACM*` を入力して修正してください。

- 次のエラーが発生した場合：

  ```bash
  No valid stream found in input file. Is -1 of the desired media type?
  ```

  `conda install ffmpeg=7.1.1 -c conda-forge` を使用して ffmpeg 7.1.1 をインストールしてください。

- 50 セットのデータで ACT を学習するには、RTX 3060（8GB）を搭載したノートパソコンで約 6 時間、RTX 4090 または A100 GPU を搭載したコンピュータで約 2～3 時間かかります。

- データ収集中は、カメラの位置、角度、周囲の照明を安定させてください。カメラに映る変化の多い背景や歩行者を減らしてください。運用環境の変化が大きすぎると、ロボットアームが正しく把持できなくなる可能性があります。

- データ収集コマンドでは、十分なデータを収集できるように `num-episodes` パラメータを設定してください。データの平均と分散は収集完了後にのみ計算され、トレーニングに必要となるため、途中で手動停止しないでください。

- プログラムが USB カメラから画像データを読み取れないと表示する場合は、USB カメラがハブを介して接続されていないことを確認してください。高速な画像転送を確保するため、USB カメラはデバイスに直接接続する必要があります。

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

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
