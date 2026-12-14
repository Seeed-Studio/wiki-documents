---
description: "Seeed SO-101 を LeRobot でセットアップする方法を、組み立てとキャリブレーションから遠隔操作、データ収集、学習まで解説します。SO-100 にも適用できる手順を紹介します。"
title: "LeRobot で Seeed SO-101 を使い始める"
keywords: ["Seeed SO-101","lerobot SO-101","Lerobot","Huggingface","アーム","ロボティクス"]
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /lerobot_so100m_new
aliases:
  - /lerobot_so100m
sku: 114993666,114993667,114993668,101090144
last_update:
  date: 3/11/2026
  author: ZhangJiaQuan
createdAt: '2025-06-05'
updatedAt: '2026-11-23'
translation:
  skip: [zh-CN]
url: https://wiki.seeedstudio.com/ja/lerobot_so100m_new/
---

import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# LeRobot で Seeed SO-101 を使い始める（SO-100 にも対応）

<div className="sensecraft-banner soarm-sensecraft">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ ノーコード · 環境構築不要</span>
    <p className="sensecraft-banner__title">セットアップを省略 — reBot Arm と LeRobot を一つのアプリで実行</p>
    <p className="sensecraft-banner__lead">SenseCraft Robotics は、SO-ARM101、reBot Arm 102 + B601-RS、B601-DM に対応する Seeed のノーコードプラットフォームです。ガイド付きインターフェースからアームの接続、キャリブレーション、デモンストレーションの収集、学習、推論を実行できます。Python 環境もターミナルも不要です。</p>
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
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp" alt="SO-ARM100 and SO-ARM101 robotic arm kits" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Ubuntu%20%7C%20Jetson-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-LeRobot-yellow.svg" alt="Framework" />
</p>

<p align="center">
  <strong>低コストのオープンソースアーム · LeRobot エコシステム · 模倣学習 · 実機ロボットへのデプロイ</strong>
</p>

この Wiki では、LeRobot における SO-ARM100 / SO-ARM101 の一連のワークフローを解説します。ハードウェアのセットアップ、サーボの設定、アームのキャリブレーション、遠隔操作、カメラの統合、データセットの記録、可視化、再生、ポリシーの学習と評価、デプロイのヒントを紹介します。

<GitHubStarButton owner="Seeed-Projects" repo="lerobot" />

:::caution 安全上の警告 — 動作プログラムを実行する前に作業スペースを片付けてください
ロボットアームを動かす可能性のあるプログラムを実行する前に、作業スペースの周囲 1 メートル以内にある貴重品、壊れやすい物、工具、ケーブル、無関係な物を取り除いてください。デバッグ中や動作中は、アームの可動範囲に人が近づかないようにしてください。

- アームの電源を入れた後は、関節、モーター、リンク、グリッパー、先端工具に触れないでください。
- サーボの設定、キャリブレーション、遠隔操作、データセットの記録、再生、ポリシーの評価を行う前に、アームがしっかり固定されていることを確認してください。
- 少なくとも 1 メートルの安全距離を保ち、近くにいる人がアームの突然の動きについて理解していることを確認してください。
- 異常な動き、騒音、振動、ケーブルの緩み、電源の接触不良、通信の途絶が発生した場合は、直ちにプログラムを停止し、電源を切ってから点検してください。
- サーボケーブル、USB ケーブル、電源コネクタ、モーター制御ボードのケーブルを抜き差しする前に、電源を切ってください。
:::

<div className="rebot-page soarm-guide">

## 推奨学習パス

SO-ARM10x を初めてセットアップする場合は、遠隔操作、カメラ、データセット、学習、評価に進む前に、ハードウェアの準備、環境構築、キャリブレーションを完了してください。

<div className="rebot-step-flow soarm-learning-path">
<div className="soarm-pino-step-header">
  セットアップからデプロイまでの道のり
</div>

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4><a href="#概要">キットを理解する</a></h4>
<p className="rebot-step-label">準備</p>
<p>SO-ARM100 / SO-ARM101 のバージョン、モーターの種類、電圧、部品表を確認します。</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4><a href="#LeRobotをインストール">LeRobot をインストールする</a></h4>
<p className="rebot-step-label">環境</p>
<p>Miniforge、Seeed が検証した LeRobot リポジトリ、ffmpeg、PyTorch、カメラの依存関係をセットアップします。</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4><a href="#モーターのセットアップと組み立て">モーターを設定して組み立てる</a></h4>
<p className="rebot-step-label">ハードウェア</p>
<p>サーボの ID とボーレートを設定し、リーダーアームとフォロワーアームを組み立てます。</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4><a href="#キャリブレーション">キャリブレーションと遠隔操作</a></h4>
<p className="rebot-step-label">制御</p>
<p>両方のアームをキャリブレーションし、リーダーからフォロワーへの制御系が安定していることを確認します。</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4><a href="#カメラ">カメラを追加してデータを記録する</a></h4>
<p className="rebot-step-label">データ</p>
<p>OpenCV、RealSense、Orbbec のカメラを接続し、品質が高く再現性のあるエピソードを記録します。</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4><a href="#学習">ポリシーを学習・評価する</a></h4>
<p className="rebot-step-label">AI</p>
<p>ACT から始め、SmolVLA、Pi0、Pi0.5、GR00T、PEFT、非同期推論を試します。</p>
</div>
</section>
</div>

## 概要

<section id="overview" className="section-card">
  <div className="section-title">
    <span>概要</span>
    <h2>プロジェクトの紹介</h2>
    <p>SO-ARM10x は、オープンソースの低コストロボットアームと LeRobot エコシステムを組み合わせ、データ収集、模倣学習、実機ロボットへのデプロイを実現します。</p>
  </div>

:::tip
このガイドは、Seeed が検証した LeRobot のセットアップに従っています。新しいバージョンを使用する前に、[依存関係の要件](https://github.com/Seeed-Projects/lerobot/blob/main/pyproject.toml)を確認してください。
:::

:::caution
Seeed Studio はキットのハードウェア品質に責任を負います。ソフトウェアのチュートリアルは、LeRobot の公式ドキュメントにできる限り準拠しています。ソフトウェアや依存関係に関する未解決の問題が発生した場合は、このページの末尾にある FAQ を確認し、[LeRobot GitHub リポジトリ](https://github.com/huggingface/lerobot)または [LeRobot Discord チャンネル](https://discord.gg/8TnwDdjFGU)に問題を報告してください。
:::

</section>

## 3D プリントガイド

<section id="3d-printing" className="section-card">
  <div className="section-title">
    <span>3D プリント</span>
    <h2>3D プリントガイド</h2>
    <p>アームのキット版のプリント設定と STL ファイルのダウンロード。</p>
  </div>

<details className="rebot-demo-details">
<summary>プリント設定とダウンロードを表示</summary>

**推奨プリント設定**（一般的な FDM プリンターで検証済み）：

- 材料：PLA+
- ノズル / 積層ピッチ：0.4mm ノズルで積層ピッチ 0.2mm、または 0.6mm ノズルで積層ピッチ 0.4mm
- インフィル：15%
- サポート：45° より急な傾斜を除くすべての箇所に配置し、水平なネジ穴には配置しない

**ダウンロードとプリント：**

リーダーとフォロワーのすべての部品は一つの STL ファイルにまとめられており、サポートを最小限に抑える向きに配置されています。ダウンロードしてプリントするだけです：

[SO-ARM101 のプリントファイルをダウンロード（soarm101.stl）](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/soarm101.stl)

**オプション：** ソフトグリッパー（TPU 製の指）またはカメラマウント用インサートをプリントできます。ファイルは [soarm_soft_gripper](https://github.com/xiehuangbao888/soarm_soft_gripper.git) リポジトリにあります。

</details>

</section>

## 初期システム環境

<section id="environment" className="section-card">
  <div className="section-title">
    <span>環境</span>
    <h2>初期システム環境</h2>
    <p>インストール前に、Ubuntu、Jetson、CUDA、Python、PyTorch、Torchvision の要件を確認してください。</p>
  </div>

**Ubuntu x86 の場合：**

- Ubuntu 22.04
- CUDA 12+
- Python 3.12
- Torch 2.6+

**Jetson Orin の場合：**

- Jetson JetPack 6.0 および 6.1。JetPack 6.2 はまだサポートされていません
- Python 3.12
- Torch 2.3+

</section>

## LeRobot のインストール

<section id="install-lerobot" className="section-card">
  <div className="section-title">
    <span>ステップ 1</span>
    <h2>LeRobot のインストール</h2>
    <p>Miniforge、Seeed が検証した LeRobot リポジトリ、ffmpeg、PyTorch、ハードウェア固有の依存関係をインストールします。</p>
  </div>

pytorch や torchvision などの環境は、使用する CUDA に合わせてインストールする必要があります。

<Tabs defaultValue="Jetson">

<TabItem value="Jetson" label="Jetson">
<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Miniforge のインストール</h4>
<p className="rebot-step-label">ステップ 1</p>

<CodeBlock language="bash">
{`wget https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-Linux-aarch64.sh
chmod +x Miniforge3-Linux-aarch64.sh
./Miniforge3-Linux-aarch64.sh
# Follow the prompts by entering 'yes' or pressing Enter. Once the installation is complete:
source ~/.bashrc`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>conda 環境を作成して有効化する</h4>
<p className="rebot-step-label">ステップ 2</p>

<CodeBlock language="bash">
{`conda create -y -n lerobot python=3.12 && conda activate lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>LeRobot リポジトリをクローンする</h4>
<p className="rebot-step-label">ステップ 3</p>

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>ffmpeg をインストールする</h4>
<p className="rebot-step-label">ステップ 4</p>

<CodeBlock language="bash">
{`conda install ffmpeg -c conda-forge`}
</CodeBlock>

:::tip
通常、このコマンドは libsvtav1 エンコーダーを使用してコンパイルされた、お使いのプラットフォーム向けの ffmpeg 7.X をインストールします。libsvtav1 がサポートされていない場合（対応するエンコーダーは `ffmpeg -encoders` で確認できます）、次の方法を使用できます：

- ［すべてのプラットフォーム］次のコマンドで ffmpeg 7.X を明示的にインストールします：

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

- ［Linux のみ］ffmpeg のビルド依存関係をインストールし、libsvtav1 を使用してソースから ffmpeg をコンパイルします。`which ffmpeg` で、インストールしたものに対応する ffmpeg バイナリが使用されていることを確認してください。

このようなエラーが発生した場合も、このコマンドを使用できます。

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

:::

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>LeRobot とモーターの依存関係をインストールする</h4>
<p className="rebot-step-label">ステップ 5</p>

<CodeBlock language="bash">
{`cd ~/lerobot && python -m pip install -e ".[feetech,core_scripts,training]"`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>Jetson の依存関係をインストールする</h4>
<p className="rebot-step-label">ステップ 6</p>

Jetson JetPack 6.0 および 6.1 デバイスの場合（このステップを実行する前に、ステップ 5 で [Pytorch-gpu と Torchvision](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch) を必ずインストールしてください）：

<CodeBlock language="bash">
{`conda install -y -c conda-forge "opencv>=4.10.0.84"  # Install OpenCV and other dependencies through conda, this step is only for Jetson JetPack 6.0 and 6.1
conda remove opencv   # Uninstall OpenCV
pip3 install opencv-python==4.10.0.84  # Then install opencv-python via pip3
conda install -y -c conda-forge ffmpeg
conda uninstall numpy
pip3 install numpy==1.26.0  # This should match torchvision`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">7</span>
<div className="rebot-step-content">
<h4>PyTorch と Torchvision を確認する</h4>
<p className="rebot-step-label">ステップ 7</p>

pip で lerobot 環境をインストールすると、元の Pytorch と Torchvision がアンインストールされ、CPU 版の Pytorch と Torchvision がインストールされるため、Python で確認する必要があります。

<CodeBlock language="python">
{`python   # Command to start Python in the terminal
import torch
print(torch.cuda.is_available())
exit()   # Exit Python`}
</CodeBlock>

出力結果が `False` の場合、現在の環境では CPU 版の PyTorch が使用されています。Jetson で GPU 対応の PyTorch と Torchvision が必要な場合は、[こちらのチュートリアル](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.3-Pytorch-and-Tensorflow/README.md#installing-pytorch-on-recomputer-nvidia-jetson)に従ってインストールしてください。GPU による学習や推論が必要な環境では、最終的な確認結果が `True` になる必要があります。

</div>
</section>
</div>

</TabItem>

<TabItem value="X86" label="X86 Ubuntu 22.04">
<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Miniforge をインストールする</h4>
<p className="rebot-step-label">ステップ 1</p>

<CodeBlock language="bash">
{`wget https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-Linux-x86_64.sh
chmod +x Miniforge3-Linux-x86_64.sh
./Miniforge3-Linux-x86_64.sh
# Once the installation is complete:
source ~/.bashrc
# Initialize all shells
conda init --all`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>conda 環境を作成して有効化する</h4>
<p className="rebot-step-label">ステップ 2</p>

<CodeBlock language="bash">
{`conda create -y -n lerobot python=3.12 && conda activate lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>LeRobot リポジトリをクローンする</h4>
<p className="rebot-step-label">ステップ 3</p>

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>ffmpeg をインストールする</h4>
<p className="rebot-step-label">ステップ 4</p>

<CodeBlock language="bash">
{`conda install ffmpeg -c conda-forge`}
</CodeBlock>

:::tip
通常、このコマンドは libsvtav1 エンコーダーを使用してコンパイルされた、お使いのプラットフォーム向けの ffmpeg 7.X をインストールします。libsvtav1 がサポートされていない場合（対応するエンコーダーは `ffmpeg -encoders` で確認できます）、次の方法を使用できます：

- ［すべてのプラットフォーム］次のコマンドで ffmpeg 7.X を明示的にインストールします：

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

- ［Linux のみ］ffmpeg のビルド依存関係をインストールし、libsvtav1 を使用してソースから ffmpeg をコンパイルします。`which ffmpeg` で、インストールしたものに対応する ffmpeg バイナリが使用されていることを確認してください。

このようなエラーが発生した場合も、このコマンドを使用できます。

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

:::

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>LeRobot とモーターの依存関係をインストールする</h4>
<p className="rebot-step-label">ステップ 5</p>

:::tip
新しく構成した Ubuntu 22.04 の仮想マシン、特に最小構成でインストールした場合は、`gcc` やその他の C ビルドツールがデフォルトでインストールされていないことがあります。その場合、`evdev` Python パッケージをビルドできないため、feetech の依存関係を含む LeRobot のインストールが失敗することがあります。

まず基本的なビルドツールをインストールします：

<CodeBlock language="bash">
{`sudo apt update
sudo apt install build-essential`}
</CodeBlock>

インストール後、LeRobot のインストールコマンドを再実行してください。
:::

<CodeBlock language="bash">
{`cd ~/lerobot && python -m pip install -e ".[feetech,core_scripts,training]"`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>PyTorch と Torchvision を確認する</h4>
<p className="rebot-step-label">ステップ 6</p>

pip で lerobot 環境をインストールすると、元の Pytorch と Torchvision がアンインストールされ、CPU 版の Pytorch と Torchvision がインストールされるため、Python で確認する必要があります。

<CodeBlock language="python">
{`python   # Command to start Python in the terminal
import torch
print(torch.cuda.is_available())
exit()   # Exit Python`}
</CodeBlock>

出力結果が `False` の場合、現在の環境では CPU 版の PyTorch が使用されています。GPU による学習や推論が必要な場合は、[PyTorch の公式ガイド](https://pytorch.org/index.html)に従って、お使いの CUDA バージョンに対応する Pytorch と Torchvision をインストールしてください。NVIDIA GPU を搭載し、GPU アクセラレーションが必要な環境では、最終的な確認結果が `True` になる必要があります。

:::tip

注：NVIDIA RTX 50 シリーズの GPU には、CUDA 12.8 以降のプレビュー版が必要です。

ダウンロードコマンドは次のとおりです：

<CodeBlock language="bash">
{`pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/cu128`}
</CodeBlock>

:::

</div>
</section>
</div>

</TabItem>

</Tabs>

</section>

## モーターを設定してアームを組み立てる

<section id="setup-motors-assembly" className="section-card">
  <div className="section-title">
    <span>ステップ 2</span>
    <h2>モーターを設定してアームを組み立てる</h2>
    <p>サーボの ID とボーレートを設定し、配線と電源を確認してから、リーダーアームとフォロワーアームを組み立てます。</p>
  </div>

:::tip
組み立て済みの SO-ARM101 をお使いですか？モーターの組み立てを省略し、[アームのキャリブレーションセクション](#キャリブレーション)に直接進んでください。
:::
<details className="rebot-demo-details">

<summary> キット版の場合は、以下の手順に従ってください </summary>

SO-ARM101 のサーボのキャリブレーションと初期化の手順は、方法とコードの両方において SO-ARM100 と同じです。ただし、SO-ARM101 のリーダーアームの最初の 3 つの関節のギア比は SO-ARM100 と異なるため、区別して慎重にキャリブレーションすることが重要です。

モーターを設定するには、バスサーボアダプター1台とモーター6個をリーダーアーム用に割り当て、同様にもう1台のバスサーボアダプターとモーター6個をフォロワーアーム用に割り当てます。各モーターにフォロワー用の F またはリーダー用の L と、1～6の ID を書いてラベルを付けておくと便利です。**F1～F6** は**フォロワーアーム**の関節1～6を、**L1～L6** は**リーダーアーム**の関節1～6を表します。対応するサーボモデル、関節の割り当て、ギア比の詳細は次のとおりです：

<div className="wiki-responsive-table" role="group" aria-label="Servo Model, Gear Ratio, Corresponding Joints" tabIndex={0}>

| サーボモデル                            | ギア比 | 対応する関節         |
|----------------------------------------|------------|------------------------------|
| ST-3215-C044(7.4V)                            | 1:191      | L1                           |
| ST-3215-C001(7.4V)                       | 1:345      | L2                           |
| ST-3215-C044(7.4V)                           | 1:191      | L3                           |
| ST-3215-C046(7.4V)                           | 1:147      | L4–L6                        |
| ST-3215-C001(7.4V) / C018(12V) / C047(12V)             | 1:345      | F1–F6                        |

</div>

:::danger
DAMO Academy 版の SO-ARM では、リーダーアームとフォロワーアームの両方に**5 V 電源**を使用します。
:::

:::danger
モーターバスに 5V または 12V の電源を接続します。STS3215 7.4V モーターには 5V、STS3215 12V モーターには 12V を使用します。リーダーアームには常に 7.4V モーターを使用するため、12V と 7.4V のモーターがある場合は、正しい電源を接続するよう注意してください。誤った電源を接続すると、モーターが焼損するおそれがあります。次に、モーターバスを USB でコンピューターに接続します。USB からは電力が供給されないため、電源と USB の両方を接続する必要があります。
:::

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/all_motos.png" alt="SO-ARM101 leader and follower servos labeled L1 to L6 and F1 to F6 with gear ratios" />
</div>

***以下はコードによるキャリブレーションの手順です。上の画像のサーボ配線を参考にしてキャリブレーションを行ってください***

各アームに対応する USB ポートを確認する
各アームの正しいポートを確認するには、ユーティリティスクリプトを2回実行します：

<CodeBlock language="bash">
{`lerobot-find-port`}
</CodeBlock>

出力例：

<CodeBlock language="bash">
{`Finding all available ports for the MotorBus.
['/dev/ttyACM0', '/dev/ttyACM1']
Remove the usb cable from your MotorsBus and press Enter when done.

[...Disconnect corresponding leader or follower arm and press Enter...]

The port of this MotorsBus is /dev/ttyACM1
Reconnect the USB cable.`}
</CodeBlock>

:::tip
USB ケーブルを必ず取り外してください。取り外さないとインターフェースが検出されません。
:::

フォロワーアームのポートを確認する際の出力例（Mac では `/dev/tty.usbmodem575E0031751`、Linux では `/dev/ttyACM0` など）：

リーダーアームのポートを確認する際の出力例（`/dev/tty.usbmodem575E0032081`、Linux では `/dev/ttyACM1` など）：

次のコマンドを実行して、USB ポートへのアクセス権を付与する必要がある場合があります：

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM0
sudo chmod 666 /dev/ttyACM1`}
</CodeBlock>

:::tip

アームを接続すると、最初に接続したデバイスが ttyACM0（スレーブ／フォロワーアーム）に割り当てられ、2番目に接続したデバイスが ttyACM1（マスター／リーダーアーム）に割り当てられます。

:::

**モーターを設定する**

**リーダーサーボのキャリブレーション参考画像**

<div className="wiki-responsive-table" role="group" aria-label="Leader Arm Joint 6 Calibration, Leader Arm Joint 5 Calibration, Leader Arm Joint 4 Calibration, Leader Arm Joint 3 Calibration, Leader Arm Joint 2 Calibration, Leader Arm Joint 1 Calibration" tabIndex={0}>

| **リーダーアーム関節6のキャリブレーション** | **リーダーアーム関節5のキャリブレーション** | **リーダーアーム関節4のキャリブレーション** | **リーダーアーム関節3のキャリブレーション** | **リーダーアーム関節2のキャリブレーション** | **リーダーアーム関節1のキャリブレーション** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![モーターバスアダプターに接続された SO-ARM101 リーダーアームのサーボ L6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L6.jpg) | ![モーターバスアダプターに接続された SO-ARM101 リーダーアームのサーボ L5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L5.jpg) | ![モーターバスアダプターに接続された SO-ARM101 リーダーアームのサーボ L4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L4.jpg) |![モーターバスアダプターに接続された SO-ARM101 リーダーアームのサーボ L3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L3.jpg) |![モーターバスアダプターに接続された SO-ARM101 リーダーアームのサーボ L2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L2.jpg) |![モーターバスアダプターに接続された SO-ARM101 リーダーアームのサーボ L1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L1.jpg) |

</div>

**フォロワーサーボのキャリブレーション参考画像**

<div className="wiki-responsive-table" role="group" aria-label="Follower Arm Joint 6 Calibration, Follower Arm Joint 5 Calibration, Follower Arm Joint 4 Calibration, Follower Arm Joint 3 Calibration, Follower Arm Joint 2 Calibration, Follower Arm Joint 1 Calibration" tabIndex={0}>

| **フォロワーアーム関節6のキャリブレーション** | **フォロワーアーム関節5のキャリブレーション** | **フォロワーアーム関節4のキャリブレーション** | **フォロワーアーム関節3のキャリブレーション** | **フォロワーアーム関節2のキャリブレーション** | **フォロワーアーム関節1のキャリブレーション** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![モーターバスアダプターに接続された SO-ARM101 フォロワーアームのサーボ F6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F6.jpg) | ![モーターバスアダプターに接続された SO-ARM101 フォロワーアームのサーボ F5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F5.jpg) | ![モーターバスアダプターに接続された SO-ARM101 フォロワーアームのサーボ F4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F4.jpg) |![モーターバスアダプターに接続された SO-ARM101 フォロワーアームのサーボ F3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F3.jpg) |![モーターバスアダプターに接続された SO-ARM101 フォロワーアームのサーボ F2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F2.jpg) |![モーターバスアダプターに接続された SO-ARM101 フォロワーアームのサーボ F1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F1.jpg) |

</div>

:::tip
サーボの関節 ID とギア比が SO-ARM101 の仕様と正確に一致していることを、改めて確認してください。
:::

**フォロワーアームのサーボをキャリブレーションする**

コンピューターからの USB ケーブルと電源をフォロワーアームのコントローラーボードに接続します。次に、以下のコマンドを実行します。

<CodeBlock language="bash">
{`lerobot-setup-motors \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0  # <- paste here the port found at previous step`}
</CodeBlock>

次の指示が表示されます。

<CodeBlock language="bash">
{`Connect the controller board to the 'gripper' motor only and press enter.`}
</CodeBlock>

指示に従って、グリッパーのモーターを接続します。ボードに接続されているモーターがこれだけであり、モーター自体がまだ他のモーターにデイジーチェーン接続されていないことを確認してください。[Enter] を押すと、スクリプトがそのモーターの ID とボーレートを自動的に設定します。

続いて、次のメッセージが表示されます：

<CodeBlock language="bash">
{`'gripper' motor id set to 6`}
</CodeBlock>

その後、次の指示が表示されます：

<CodeBlock language="bash">
{`Connect the controller board to the 'wrist_roll' motor only and press enter.`}
</CodeBlock>

3ピンケーブルをコントローラーボードから取り外します。反対側はすでに正しい位置にあるため、グリッパーモーターに接続したままにしておけます。次に、別の3ピンケーブルを手首のロールモーターに接続し、コントローラーボードにつなぎます。前のモーターと同様に、ボードに接続されているモーターがこれだけであり、モーター自体が他のモーターに接続されていないことを確認してください。

:::caution
指示に従って、各モーターに対して同じ操作を繰り返します。
:::

:::tip
各手順で Enter を押す前に配線を確認してください。例えば、ボードを操作している間に電源ケーブルが外れることがあります。
:::

すべて完了するとスクリプトが終了し、モーターを使用できるようになります。各モーターの3ピンケーブルを次のモーターに接続し、最初のモーター（ID が1の「ショルダーパン」）のケーブルをコントローラーボードに接続します。コントローラーボードはアームのベースに取り付けることができます。

**リーダーアームのサーボをキャリブレーションする**

リーダーアームにも同じ手順を実行します。

<CodeBlock language="bash">
{`lerobot-setup-motors \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM0  # <- paste here the port found at previous step`}
</CodeBlock>

**組み立て**

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/hbW6eFYkHTg?si=jKdpTyI8wRC-iHxO" title="youtube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

:::tip

- SO-ARM101 の両アームの組み立て手順は SO-ARM100 と同じです。違いは、SO-ARM101 にケーブルクリップが追加されていることと、リーダーアームの関節サーボのギア比が異なることだけです。そのため、SO100 と SO101 のどちらも以下の内容を参考に組み立てることができます。
- 組み立てる前に、モーターのモデル、ギア比、電源電圧をもう一度確認してください。SO101 を購入した場合は、上記のサーボモデルと関節の対応表を参照して、F1～F6 と L1～L6 を区別してください。

:::

**リーダーアームを組み立てる**

<div className="wiki-responsive-table" role="group" aria-label="Step 1, Step 2, Step 3, Step 4, Step 5, Step 6" tabIndex={0}>

| **ステップ 1** | **ステップ 2** | **ステップ 3** | **ステップ 4** | **ステップ 5** | **ステップ 6** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![3Dプリントされたブラケットにサーボを取り付けるSO-ARM101リーダーアームの組み立てステップ1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L1.jpg) | ![ブラケットにサーボケーブルを通すSO-ARM101リーダーアームの組み立てステップ2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L2.jpg) | ![図3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L3.jpg) |![図4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L4.jpg) |![図5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L5.jpg) |![図6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L6.jpg) |
| **ステップ 7** | **ステップ 8** | **ステップ 9** | **ステップ 10** | **ステップ 11** | **ステップ 12** |
| ![図1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L7.jpg) | ![図2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L8.jpg) | ![図3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L9.jpg) |![図4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L10.jpg) |![図5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L11.jpg) |![図6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L12.jpg) |
| **ステップ 13** | **ステップ 14** | **ステップ 15** | **ステップ 16** | **ステップ 17** | **ステップ 18** |
| ![図1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L13.jpg) | ![図2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L14.jpg) | ![図3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L15.jpg) |![図4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L16.jpg) |![図5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L18.jpg) |![図6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L21.jpg) |
| **ステップ 19** | **ステップ 20** |
| ![図1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L22.jpg) | ![図2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L23.jpg) |

</div>

**フォロワーアームの組み立て**

:::tip

- フォロワーアームの組み立て手順は、基本的にリーダーアームと同じです。唯一の違いは、ステップ12以降のエンドエフェクター（グリッパーとハンドル）の取り付け方法です。

:::

<div className="wiki-responsive-table" role="group" aria-label="Step 1, Step 2, Step 3, Step 4, Step 5, Step 6" tabIndex={0}>

| **ステップ 1** | **ステップ 2** | **ステップ 3** | **ステップ 4** | **ステップ 5** | **ステップ 6** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![図1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F1.jpg) | ![図2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F2.jpg) | ![図3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F3.jpg) |![図4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F3.5.jpg) |![図5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F4.jpg) |![図6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F5.jpg) |
| **ステップ 7** | **ステップ 8** | **ステップ 9** | **ステップ 10** | **ステップ 11** | **ステップ 12** |
| ![図1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F6.jpg) | ![図2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F7.jpg) | ![図3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F8.jpg) |![図4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F9.jpg) |![図5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F11.jpg) |![図6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F12.jpg) |
| **ステップ 13** | **ステップ 14** | **ステップ 15** | **ステップ 16** | **ステップ 17** |
| ![図1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F13.jpg) | ![図2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F14.jpg) | ![図3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F15.jpg) |![図4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F16.jpg) |![図5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F17.jpg) |

</div>

</details>

</section>

## ロボットアームのキャリブレーション

<section id="calibration" className="section-card">
  <div className="section-title">
    <span>ステップ 3</span>
    <h2>ロボットアームのキャリブレーション</h2>
    <p>フォロワーアームとリーダーアームをキャリブレーションし、物理的な位置をソフトウェア上の状態と一致させます。</p>
  </div>

**実行前：** 作業範囲の1メートル以内から貴重品を移動し、関係者以外を遠ざけてください。アームがしっかりと固定され、電源とケーブルが正しく接続されていることを確認してください。

SO100とSO101のコードには互換性があり、SO100のユーザーはSO101のパラメーターとコードを使用できます。キャリブレーションにより、同じ物理的位置におけるリーダーとフォロワーの位置値が一致し、学習済みポリシーを同じモデルのロボット間で移行できるようになります。

:::danger
**SO101 Arm Kit Standard Edition**をご購入の場合、すべての電源は5Vです。**SO101 Arm Kit Pro Edition**をご購入の場合、リーダーアームはすべての手順で5V電源を使用してキャリブレーションおよび操作し、フォロワーアームはすべての手順で12V電源を使用してキャリブレーションおよび操作してください。
:::

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

<h3>アームを接続してポートを確認する</h3>

<p className="rebot-step-label">ステップ 1</p>

6個のサーボをそれぞれの3ピンインターフェースで接続し、ベースのサーボをドライバーボードに接続してから、アームの電源ケーブルとデータケーブルを接続します。

Linux PCとJetsonデバイスでは通常、最初と2番目に接続されたUSBデバイスがそれぞれ`ttyACM0`と`ttyACM1`に割り当てられます。コマンドを実行する前に、リーダーとフォロワーの実際のポートを確認してください。

シリアルポートへのアクセス権限を付与します：

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

### フォロワーアームのキャリブレーション

<p className="rebot-step-label">ステップ 2</p>

次のコマンドを実行して、フォロワーアームをキャリブレーションします：

<CodeBlock language="bash">
{`lerobot-calibrate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 # <- The port of your robot
    --robot.id=my_awesome_follower_arm  # <- Give the robot a unique name`}
</CodeBlock>

すべての関節を可動範囲の中央に移動します。Enterキーを押した後、各関節を可動範囲全体にわたって動かします。

LeRobotリポジトリの更新により、リーダーとフォロワーのキャリブレーション中にターミナルがサーボ5からの信号を受信しない場合があります。このガイドでは、これは正常な動作とされています。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

### リーダーアームのキャリブレーション

<p className="rebot-step-label">ステップ 3</p>

次のコマンドを使用して、リーダーアームでも同じ手順を繰り返します：

<CodeBlock language="bash">
{`lerobot-calibrate \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 # <- The port of your robot
    --teleop.id=my_awesome_leader_arm  # <- Give the robot a unique name`}
</CodeBlock>

シリアル接続に失敗した場合は、ポートの割り当てと権限を確認してください。トラブルシューティングについてはFAQを参照してください。

</div>
</section>

</div>

### ロボットアームの再キャリブレーション

<details className="rebot-demo-details">
<summary>再キャリブレーションの方法を見る</summary>

ロボットアームを再キャリブレーションする必要がある場合は、2つの方法があります：

**方法1：ローカルのキャリブレーションファイルを削除する**

再キャリブレーションの前に、`~/.cache/huggingface/lerobot/calibration/robots`または`~/.cache/huggingface/lerobot/calibration/teleoperators`内のファイルを完全に削除してください。以前のキャリブレーションデータがこれらのディレクトリ内のJSONファイルに保存されているため、削除しないとエラーが表示される場合があります。

**方法2：キャリブレーションコマンドで再キャリブレーションを選択する**

ターミナルでキャリブレーションコマンドを直接実行します。アームが以前にキャリブレーションされている場合は、次のプロンプトが表示されます：

<CodeBlock language="bash">
{`Press ENTER to use provided calibration file associated with the id my_awesome_leader_arm, or type 'c' and press ENTER to run calibration:`}
</CodeBlock>

`c`を入力して**Enter**キーを押すと、再キャリブレーションが開始されます。そのまま**Enter**キーを押すと、既存のキャリブレーションデータを保持して使用します。

</details>

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/22n6f5xH9Dk?si=2QTzn1CDbsSv6Y_H" title="youtube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

### （オプション）Seeed Studio SoARMクイックツールによる中央位置のキャリブレーション

ロボットのキャリブレーション中または動作中に、次のようなエラーが表示される場合：

`Magnitude 30841 exceeds 2047 (max for sign_bit_index=11)`

これは通常、サーボの現在位置またはゼロオフセットに異常があり、読み取られた角度が想定範囲を超えていることを意味します。その場合は、Seeed StudioのSoARMツールを使用して**中央位置のキャリブレーション**を行い（現在位置を中央の値**2048**として書き込み）、その後アーム全体のキャリブレーションをやり直すことができます。

#### 1) GitHubからツールをクローンし、依存関係をインストールする

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/Seeed_RoboController.git
cd Seeed_RoboController
pip install -r requirements.txt`}
</CodeBlock>

#### 2) 中央位置のキャリブレーションと検証

スクリプトの場所：

- `src/tools/servo_middle_calibration.py`：中央位置のキャリブレーション（現在位置を **2048** として書き込む）
- `src/tools/servo_disable.py`：サーボのトルクを無効化（関節を手で回しやすくする）
- `src/tools/servo_center_test.py`：**2048** に移動してキャリブレーション結果を検証

順番に実行します（各コマンドでポートの選択を求められます）：

1. （任意）トルクを無効にして関節を手動で調整します：

<CodeBlock language="bash">
{`python -m src.tools.servo_disable`}
</CodeBlock>

2. 中央位置のキャリブレーションを行います（現在位置を 2048 に設定）：

<CodeBlock language="bash">
{`python -m src.tools.servo_middle_calibration`}
</CodeBlock>

3. 検証：サーボを 2048 に移動し、想定した中央位置に戻るか確認します：

<CodeBlock language="bash">
{`python -m src.tools.servo_center_test`}
</CodeBlock>

中央位置のキャリブレーション後、上記の `lerobot-calibrate` の手順に戻り、アーム全体のキャリブレーションをやり直してください。

上記のエラーが発生した場合は、サーボデバッグツールを使用してデバッグできます。Windows、Ubuntu、Mac に対応しています。

<div className="rebot-buy-button-group soarm-tool-button">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="/ja/lerobot_steering_gear_debugging_tool">
    <span>サーボデバッグツールのチュートリアルを開く</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>
</section>

## 遠隔操作

<section id="teleoperation" className="section-card">
  <div className="section-title">
    <span>ステップ 4</span>
    <h2>遠隔操作</h2>
    <p>カメラの追加やデータ収集の前に、リーダーからフォロワーへの遠隔操作テストを実行します。</p>
  </div>

  <div className="safety-alert compact">
    <div className="safety-alert-icon">⚠️</div>
    <div className="safety-alert-content">
      <strong>実行前の安全確認</strong>
      <p>
        ロボットアームの作業範囲から 1 メートル以内にある貴重品を片付け、関係者以外を近づけないでください。
        このセクションを実行する前に、アームがしっかり固定され、電源とケーブルが正しく接続されていることを確認してください。
      </p>
    </div>
  </div>

**簡単な遠隔操作**
これでロボットを遠隔操作する準備が整いました！この簡単なスクリプトを実行してください（カメラへの接続や映像の表示は行いません）：

ロボットに関連付けられた ID は、キャリブレーションファイルの保存に使用されます。同じ構成で遠隔操作、記録、評価を行う際は、同じ ID を使用することが重要です。

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm`}
</CodeBlock>

遠隔操作コマンドは自動的に次の処理を行います：

1. 未実施のキャリブレーションを検出し、キャリブレーション手順を開始します。
2. ロボットと遠隔操作デバイスを接続し、遠隔操作を開始します。

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/hnRwfcyX1ZI?si=RuzYjP_FUTK16lfs" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</section>

## カメラの追加

<section id="camera" className="section-card">
  <div className="section-title">
    <span>ステップ 5</span>
    <h2>カメラの追加</h2>
    <p>OpenCV、RealSense、または Orbbec のカメラを追加し、データセットを記録する前に映像ストリームを確認します。</p>
  </div>

<details className="rebot-demo-details">
<summary> RealSense D435i/D405 を使用する場合 </summary>

RealSense 深度カメラは LeRobot に RGB-D 認識機能を提供し、物体認識、点群再構成、卓上での物体操作などのタスクに適しています。ここでは **RealSense D405** と **RealSense D435i** を推奨します。

**RealSense D405**

<div className="image-frame">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD405/D405.jpg" alt="Intel RealSense D405 close-range depth camera" />
</div>

RealSense D405 は、卓上でのロボットによる物体操作など、高精度な近距離タスク向けに設計された短距離ステレオ深度カメラで、標準的な動作範囲は **7 cm～50 cm** です。

**RealSense D435i**

<div className="image-frame">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD435i/D435i_1.jpg" alt="" />
</div>

RealSense D435i は深度センシング、RGB 撮影、IMU を組み合わせており、3D 再構成、SLAM、ロボットの環境認識など、中距離から近距離の用途に適しています。

**1. カメラ用ブランチに切り替える**

現在、カメラのサポートは `DepthCameraSupport` ブランチで利用できます：

<CodeBlock language="bash">
{`if ! conda run -n lerobot-depth python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-depth python=3.12
fi
conda activate lerobot-depth
if [ ! -d "$HOME/lerobot-depth/.git" ]; then
  git clone --single-branch --branch DepthCameraSupport https://github.com/Seeed-Projects/lerobot.git "$HOME/lerobot-depth"
fi
cd "$HOME/lerobot-depth" && git pull --ff-only`}
</CodeBlock>

現在のブランチを確認します：

<CodeBlock language="bash">
{`git branch --show-current`}
</CodeBlock>

期待される出力：

<CodeBlock language="bash">
{`DepthCameraSupport`}
</CodeBlock>

**2. RealSense を編集可能モードでインストールする**

RealSense のみを使用する場合：

<CodeBlock language="bash">
{`pip install -e ".[realsense,feetech]"`}
</CodeBlock>

**3. カメラのアクセス権限を付与する**

<CodeBlock language="bash">
{`chmod a+rw /dev/bus/usb/*/*`}
</CodeBlock>

**4. カメラを検出する**

<CodeBlock language="bash">
{`lerobot-find-cameras realsense`}
</CodeBlock>

この手順では次の情報が出力されます：

- カメラのモデル
- シリアル番号
- USB 情報
- デフォルトのストリーム設定

取得した `Serial number` を、以下のカメラコマンドの `serial_number_or_name` パラメータに入力します。

**5. RealSense の使用例**

RealSense 2 台のテスト：

<CodeBlock language="bash">
{`lerobot-teleoperate \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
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
  }' \\
  --teleop.type=so101_leader \\
  --teleop.port=/dev/ttyACM1 \\
  --teleop.id=my_awesome_leader_arm \\
  --display_data=true`}
</CodeBlock>

**6. パラメータに関する注意事項**

- `depth_alpha` は深度画像のスケーリング係数を制御し、表示結果や対象の距離範囲に応じて調整できます。
- 深度カメラを 3 台以上接続する場合は、全体の安定性を高めるために `fps` を `15` に下げることを推奨します。
- 安定性とリアルタイム性能のバランスを取るため、解像度は `640x480` に維持することを推奨します。

</details>

<details className="rebot-demo-details">
<summary> Orbbec Gemini2/Gemini336 カメラを使用する場合 </summary>


<div className="image-frame">
    <img width={800}
    src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/0/-/0-101090144--orbbec-gemini-2-3d-camera.jpg" alt="" />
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

Orbbec Gemini 2 はロボット用途向けの高性能 RGB-D カメラで、同期された RGB ストリームと深度ストリームを提供し、深度画像とカラー画像を正確に位置合わせします。ステレオ深度センシングと内蔵の 6 軸 IMU を組み合わせることで、物体検出、3D 認識、マッピング、ナビゲーションなどのロボットタスクに適しています。コンパクトな設計と Orbbec SDK の完全なサポートにより、研究と実環境への導入の両方に適しています。

<div className="image-frame">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/Orbbec_Gemini_336/orbbec336.webp" alt="" />
</div>

Gemini 336 は Gemini 330 シリーズの新製品です。Gemini 335 の優れた深度性能を継承し、反射のある屋内領域、明暗差の大きいシーンの暗い領域、明るい屋外環境での深度画像の品質をさらに向上させています。ロボット用途では、認識、自己位置推定、マニピュレーションなどのタスクに、より安定した高品質の深度データを提供できます。

**1. カメラ用ブランチに切り替える**

現在、カメラのサポートは `DepthCameraSupport` ブランチで提供されています：

<CodeBlock language="bash">
{`if ! conda run -n lerobot-depth python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-depth python=3.12
fi
conda activate lerobot-depth
if [ ! -d "$HOME/lerobot-depth/.git" ]; then
  git clone --single-branch --branch DepthCameraSupport https://github.com/Seeed-Projects/lerobot.git "$HOME/lerobot-depth"
fi
cd "$HOME/lerobot-depth" && git pull --ff-only`}
</CodeBlock>

現在のブランチを確認します：

<CodeBlock language="bash">
{`git branch --show-current`}
</CodeBlock>

期待される出力：

<CodeBlock language="bash">
{`DepthCameraSupport`}
</CodeBlock>

**2. LeRobot を編集可能モードでインストールする**

Orbbec のみを使用する場合：

<CodeBlock language="bash">
{`pip install -e ".[orbbec,feetech]"`}
</CodeBlock>

**3. カメラへのアクセス権限を付与する**

<CodeBlock language="bash">
{`chmod a+rw /dev/bus/usb/*/*`}
</CodeBlock>

**4. USBFS キャッシュサイズの設定**

デフォルトの USBFS キャッシュサイズは 16 MB です。この値は、高解像度画像、複数のデータストリーム、複数デバイスを使用する場合には不十分です。キャッシュサイズは最大 128 MB まで増やせます。

USBFS キャッシュサイズを確認する
<CodeBlock language="bash">
{`cat /sys/module/usbcore/parameters/usbfs_memory_mb`}
</CodeBlock>

USBFS キャッシュサイズを一時的に増やす
<CodeBlock language="bash">
{`sudo sh -c 'echo 128> /sys/module/usbcore/parameters/usbfs_memory_mb'`}
</CodeBlock>

:::tip

それでも `timeout error TimeoutError: Timed out waiting for frame from <lerobot.cameras.orbbec.camera_orbbec.OrbbecDepthCamera object at 0x7ba4ba130910.........>` が発生する場合は、カメラを再接続してください。

:::

**5. カメラを検出する**

<CodeBlock language="bash">
{`conda run --no-capture-output -n lerobot-depth lerobot-find-cameras orbbec`}
</CodeBlock>

この手順では、以下の情報が出力されます：

- カメラモデル（名前）
- シリアル番号（シリアル番号）
- USB 情報
- デフォルトのストリーム設定

取得した `Serial Number` を、以下のカメラコマンドの `serial_number_or_name` パラメータに入力します。

**6. Orbbec の使用例**

Orbbec カメラ単体のテスト：

<CodeBlock language="bash">
{`lerobot-teleoperate \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
  --robot.cameras='{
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
  }' \\
  --teleop.type=so101_leader \\
  --teleop.port=/dev/ttyACM1 \\
  --teleop.id=my_awesome_leader_arm \\
  --display_data=true`}
</CodeBlock>

Orbbec カメラ単体と通常のカメラのテスト：

<CodeBlock language="bash">
{`  lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras='{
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
      },
      side: {
      type: opencv,
      index_or_path: 8,
      width: 640,
      height: 480,
      fps: 30,
      fourcc: "MJPG"}
    }' \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

:::tip
Orbbec カメラを通常のカメラと併用する場合は、Orbbec カメラを先に接続し、その後に通常のカメラを接続することをお勧めします。

カメラ ID を検出するために lerobot-find-cameras opencv コマンドを実行すると、Orbbec カメラが連続する 3 つのカメラ番号を占有していることがわかります。そのため、通常のカメラを最後に接続し、その番号が末尾に割り当てられるようにすることをお勧めします。
:::

**7. パラメータに関する注意事項**

- `depth_alpha` は深度画像のスケーリング係数を制御します。まず `0.2` に設定し、表示結果に応じて微調整してください。
- 深度カメラを 3 台以上接続する場合は、安定性を高めるために `fps` を `15` に下げることをお勧めします。
- 表示とデータ転送をより安定させるため、解像度は `640x480` に保つことをお勧めします。

カメラ関連のエラーについては、このページの末尾にある FAQ セクションを参照してください。

</details>

<details className="rebot-demo-details">

<summary> 通常のカメラを使用する場合 </summary>


:::tip
SO100 と SO101 のコードには互換性があります。SO100 のユーザーは、SO101 のパラメータとコードをそのまま使用して操作できます。
:::

カメラのインスタンスを作成するには、カメラ識別子が必要です。この識別子は、コンピュータの再起動やカメラの再接続によって変わる場合があり、その動作は主にオペレーティングシステムに依存します。

システムに接続されているカメラのインデックスを確認するには、次のスクリプトを実行します：

<CodeBlock language="python">
{`lerobot-find-cameras opencv # or realsense for Intel Realsense cameras`}
</CodeBlock>

ターミナルに次の情報が出力されます。

<CodeBlock language="text">
{`--- Detected Cameras ---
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
(more cameras ...)`}
</CodeBlock>

各カメラで撮影した画像は `outputs/captured_images` ディレクトリにあります。

:::warning
macOS で Intel RealSense カメラを使用すると、RealSense カメラの検出時に電源状態の設定に失敗するエラーが発生する場合があります。同じコマンドを sudo で権限を付けて実行すると解決できます。macOS での RealSense カメラの使用は不安定であることに注意してください。
:::

次のコードを実行すると、遠隔操作中にコンピュータ上でカメラの映像を表示できます。これは、最初のデータセットを記録する前に環境を準備する際に役立ちます。

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

カメラがさらにある場合は、`--robot.cameras` を変更して追加できます。index_or_path の形式に注意してください。これは `lerobot-find-cameras opencv` が出力するカメラ ID の末尾の数字によって決まります。

:::tip
`fourcc: "MJPG"` 形式の画像は圧縮されています。より高い解像度を試すことも、`YUYV` 形式を試すこともできます。ただし、後者では画像の解像度と FPS が低下し、ロボットアームの動作に遅延が生じます。現在、`MJPG` 形式では、`1920*1080` の解像度で `30FPS` を維持しながら 3 台のカメラを使用できます。ただし、同じ USB ハブを介して 2 台のカメラをコンピュータに接続することは、引き続き推奨されません。
:::

例えば、側面カメラを追加する場合：

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

:::tip
`fourcc: "MJPG"` 形式の画像は圧縮されています。より高い解像度を試すことも、`YUYV` 形式を試すこともできます。ただし、後者では画像の解像度と FPS が低下し、ロボットアームの動作に遅延が生じます。現在、`MJPG` 形式では、`1920*1080` の解像度で `30FPS` を維持しながら 3 台のカメラを使用できます。ただし、同じ USB ハブを介して 2 台のカメラをコンピュータに接続することは、引き続き推奨されません。
:::

:::tip
次のような不具合が発生した場合：

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/starai/rerun-version.png" alt="" />
</div>

rerun のバージョンをダウングレードすると、問題を解決できます。

<CodeBlock language="bash">
{`pip3 install rerun-sdk==0.23`}
</CodeBlock>

:::

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/EUcXlLlOjGE?si=6ncQ7o5ZFLR4PGTU" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</details>

<details className="rebot-demo-details">

<summary>カメラマウントの取り付けと使用方法</summary>

**カメラマウントの取り付け**

カメラの位置を固定して、安定したデータ収集を行います。真上からの視点と手首の視点、または真上からの視点と側面の視点を組み合わせるなど、複数の角度に自由に調整できます。通常の USB カメラや、D435i、D405、Gemini 2 などの深度カメラに対応しています。SO-ARM101 および reBot ロボットアームと互換性があります。データ収集用実験ボックスと併用でき、ダウンロードしたデータセットやモデルをそのまま再利用できます。

<div class="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/2r3tvA7oJ_c" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10&reBot-B601-p-7003.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</details>

</section>

## データセットの記録

<section id="record-dataset" className="section-card">
  <div className="section-title">
    <span>ステップ 6</span>
    <h2>データセットの記録</h2>
    <p>データセットをローカルに記録するか、Hugging Face Hub にアップロードし、データセットをクリーンで一貫した状態に保ちます。</p>
  </div>

  - データセットをローカルに保存する場合は、次のコマンドを直接実行できます：

<CodeBlock language="bash">
{`conda activate lerobot
lerobot-record \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true \\
    --dataset.no_stamp=true \\
    --dataset.repo_id=seeedstudio123/test \\
    --dataset.num_episodes=5 \\
    --dataset.single_task="Grab the black cube" \\
    --dataset.push_to_hub=false \\
    --dataset.episode_time_s=30 \\
    --dataset.reset_time_s=30`}
</CodeBlock>

ここで、`repo_id` は任意に変更でき、`push_to_hub=false` に設定します。データセットはホームフォルダー内の `~/.cache/huggingface/lerobot` ディレクトリに保存され、その中に上記の `seeedstudio123/test` フォルダーが作成されます。

- Hugging Face Hub の機能を使ってデータセットをアップロードする場合、まだログインしていなければ、[Hugging Face の設定](https://huggingface.co/settings/tokens)で生成できる書き込み権限付きトークンを使ってログインしてください：

<CodeBlock language="bash">
{`hf auth login --token \${HUGGINGFACE_TOKEN} --add-to-git-credential`}
</CodeBlock>

次のコマンドを実行して、Hugging Face のリポジトリ名を変数に保存します：

<CodeBlock language="bash">
{`HF_USER=$(python -c "from huggingface_hub import whoami; print(whoami()['name'])")
echo $HF_USER`}
</CodeBlock>

5 エピソードを記録し、データセットを Hub にアップロードします：

<CodeBlock language="bash">
{`conda activate lerobot
lerobot-record \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true \\
    --dataset.no_stamp=true \\
    --dataset.repo_id=\${HF_USER}/record-test \\
    --dataset.num_episodes=5 \\
    --dataset.single_task="Grab the black cube" \\
    --dataset.push_to_hub=true \\
    --dataset.episode_time_s=30 \\
    --dataset.reset_time_s=30`}
</CodeBlock>

次のような行が多数表示されます：

<CodeBlock language="bash">
{`INFO 2024-08-10 15:02:58 ol_robot.py:219 dt:33.34 (30.0hz) dtRlead: 5.06 (197.5hz) dtWfoll: 0.25 (3963.7hz) dtRfoll: 6.22 (160.7hz) dtRlaptop: 32.57 (30.7hz) dtRphone: 33.84 (29.5hz)`}
</CodeBlock>

**記録機能**

**記録**機能は、ロボットの動作中にデータを取得・管理するための一連のツールを提供します。

**1. データの保存**

- データは `LeRobotDataset` 形式で、記録中にディスクへ保存されます。
- デフォルトでは、記録後にデータセットが Hugging Face のページにアップロードされます。
- アップロードを無効にするには、次を使用します：`--dataset.push_to_hub=False`

**2. チェックポイントと再開**

- 記録中にチェックポイントが自動的に作成されます。
- 中断後に再開するには、次を付けて同じコマンドを再実行します：`--resume=true`

⚠️ 重要な注意：再開時は、`--dataset.num_episodes` に追加で記録するエピソード数を設定してください（データセットの目標総エピソード数ではありません）。

- 最初から記録を開始するには、データセットのディレクトリを**手動で削除**してください。

**3. 記録パラメーター**

コマンドライン引数を使ってデータ記録の流れを設定します：

<div className="wiki-responsive-table" role="group" aria-label="Parameter, Description, Default" tabIndex={0}>

| パラメーター | 説明 | デフォルト |
|-----------|-------------|---------|
| --dataset.episode_time_s | データの各エピソードの長さ（秒） | 60 |
| --dataset.reset_time_s | 各エピソード後の環境リセット時間（秒） | 60 |
| --dataset.num_episodes | 記録するエピソードの総数 | 50 |

</div>

**4. 記録中のキーボード操作**

キーボードショートカットを使ってデータ記録の流れを制御します：

<div className="wiki-responsive-table" role="group" aria-label="Key, Action" tabIndex={0}>

| キー | 操作 |
|-----|--------|
| →（右矢印） | 現在のエピソードまたはリセットを早期終了し、次に進みます。 |
| ←（左矢印） | 現在のエピソードをキャンセルし、再記録します。 |
| ESC | セッションを直ちに停止し、動画をエンコードしてデータセットをアップロードします。 |

</div>

:::tip

キーボードが動作しない場合は、別のバージョンの pynput をインストールする必要があるかもしれません。

<CodeBlock language="bash">
{`pip install pynput==1.6.8`}
</CodeBlock>

:::

**データ収集のヒント**

- タスクの提案：さまざまな位置にある物体をつかみ、容器に入れます。
- 規模：50 エピソード以上を記録します（各位置につき 10 エピソード）。
- 一貫性：
  - カメラを固定したままにします。
  - つかむ動作を同じに保ちます。
  - 操作する物体がカメラ映像に映っていることを確認します。
- 段階的な進行：
  - バリエーション（新しい位置、手法、カメラの調整）を追加する前に、確実につかめるようにします。
  - 失敗を防ぐため、急激に複雑さを増やさないようにします。

💡 目安：カメラの映像だけを見て、自分でタスクを実行できるようにしてください。

この重要なトピックをさらに詳しく知りたい場合は、良いデータセットの条件について書いた[ブログ記事](https://huggingface.co/blog/lerobot-datasets#what-makes-a-good-dataset)をご覧ください。

記録中のキーボードショートカットに関する問題については、このページの末尾にある FAQ セクションを参照してください。
<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/wc-qh7UFkuQ?si=-eDB73KgUksyJXa-" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</section>

## データセットの可視化

<section id="visualize-dataset" className="section-card">
  <div className="section-title">
    <span>データセット</span>
    <h2>データセットの可視化</h2>
    <p>学習前に、記録された画像、動作、エピソードを確認します。</p>
  </div>

:::tip
SO100 と SO101 のコードには互換性があります。SO100 のユーザーは、SO101 のパラメーターとコードをそのまま使用して操作できます。
:::

`--control.push_to_hub=true` を指定してデータセットを Hub にアップロードした場合は、次のコマンドで表示されるリポジトリ ID をコピーして貼り付けることで、[データセットをオンラインで可視化](https://huggingface.co/spaces/lerobot/visualize_dataset)できます：

<CodeBlock language="bash">
{`echo \${HF_USER}/so101_test`}
</CodeBlock>

`--dataset.push_to_hub=false` を指定してアップロードしなかった場合は、次のコマンドでローカルでも可視化できます：

<CodeBlock language="bash">
{`lerobot-dataset-viz \\
  --repo-id \${HF_USER}/so101_test`}
</CodeBlock>

`--dataset.push_to_hub=false` を指定してアップロードする場合も、次のコマンドでローカルで可視化できます：

<CodeBlock language="bash">
{`lerobot-dataset-viz \\
  --repo-id seeed_123/so101_test`}
</CodeBlock>

**ここで、`seeed_123` はデータ収集時に定義した任意の `repo_id` 名です。**

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/visualize_datasets.png" alt="LeRobot dataset viewer showing camera recordings and robot joint state and action plots" />
</div>

</section>

## データセットの再生

<section id="replay-dataset" className="section-card">
  <div className="section-title">
    <span>データセット</span>
    <h2>データセットの再生</h2>
    <p>記録したエピソードを実機のアームで再生し、動作の一貫性を確認します。</p>
  </div>

  :::tip
SO100 と SO101 のコードには互換性があります。SO100 のユーザーは、SO101 のパラメーターとコードをそのまま使用して操作できます。
:::

便利な機能として `replay` があり、記録した任意のエピソードや、他のデータセットに含まれるエピソードを再生できます。この機能は、ロボットの動作の再現性をテストし、同じモデルのロボット間での転用可能性を評価するのに役立ちます。

以下のコマンドまたは API の例を使って、最初のエピソードをロボットで再生できます：

<CodeBlock language="bash">
{`lerobot-replay \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --dataset.repo_id=seeedstudio123 \\
    --dataset.root=~/.cache/huggingface/lerobot/seeedstudio123 \\
    --dataset.episode=0 \\`}
</CodeBlock>

ロボットは、記録した動きと同様の動作を再現するはずです。

このコマンドでは、`dataset.root` はデータセットの物理パスを指定し、dataset.`repo_id` はデータ収集時に定義したカスタム名です。

</section>

## 学習と評価

<section id="training" className="section-card">
  <div className="section-title">
    <span>ステップ 7</span>
    <h2>学習と評価</h2>
    <p>ACT、SmolVLA、Pi0、Pi0.5、GR00T、PEFT などのポリシーの学習と評価、および非同期推論を行います。</p>
  </div>

  <details className="rebot-demo-details">

<summary>[ACT](https://huggingface.co/docs/lerobot/act) </summary>

[ACT](https://huggingface.co/docs/lerobot/act) を参照してください。

ロボットを制御するポリシーを学習するには、[lerobot-train](https://github.com/huggingface/lerobot/blob/main/src/lerobot/scripts/train.py) スクリプトを使用します。

**学習**

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=\${HF_USER}/so101_test \\
  --policy.type=act \\
  --output_dir=outputs/train/act_so101_test \\
  --job_name=act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --steps=300000`}
</CodeBlock>


**ローカルデータセットで学習する場合は、`repo_id` がデータ収集時に使用したものと一致していることを確認し、`--policy.push_to_hub=False` を追加してください。**

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=seeedstudio123/test \\
  --policy.type=act \\
  --output_dir=outputs/train/act_so101_test \\
  --job_name=act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --policy.push_to_hub=false\\
  --steps=300000`}
</CodeBlock>

:::tip

RTX 50 シリーズの GPU を使用している場合は、学習コマンドに --dataset.video_backend=pyav を追加する必要があります。これにより、プレビュー版の torchvision に存在しない API を回避できます。完全な学習コマンドは次のようになります。

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=seeedstudio123/test \\
  --dataset.video_backend=pyav \\
  --policy.type=act \\
  --output_dir=outputs/train/act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --policy.push_to_hub=false \\
  --steps=300000 \\`}
</CodeBlock>

:::

各項目を説明します。

<div className="wiki-responsive-table" role="group" aria-label="Item, Description" tabIndex={0}>

| 項目 | 説明 |
| --- | --- |
| データセットの指定 | パラメータ `--dataset.repo_id=\${HF_USER}/so101_test` でデータセットを指定します。 |
| 学習ステップ数 | `--steps=300000` で学習ステップ数を変更します。アルゴリズムのデフォルトは 800000 ステップで、タスクの難易度や学習中の損失を確認しながら調整できます。 |
| ポリシーの種類 | `policy.type=act` でポリシーを指定します。同様に、[`act`, `diffusion`, `pi0`, `pi0fast`, `pi0fast`, `sac`, `smolvla`] などのポリシーを切り替えることができ、`configuration_act.py` から設定が読み込まれます。重要な点として、この情報はすでにデータセットに保存されているため、ポリシーはロボット（例：`laptop` や `phone`）のモーターの状態、モーターの動作、カメラの数に自動的に適応します。 |
| デバイスの選択 | Nvidia GPU で学習するため `policy.device=cuda` を指定していますが、Apple Silicon で学習する場合は `policy.device=mps` を使用できます。 |
| 可視化ツール | `wandb.enable=true` を指定すると、[Weights and Biases](https://docs.wandb.ai/quickstart) を使用して学習グラフを可視化できます。これは任意ですが、使用する場合は `wandb login` を実行してログインしていることを確認してください。 |

</div>

**評価**

:::tip
SO100 と SO101 のコードには互換性があります。SO100 のユーザーは、SO101 のパラメータとコードをそのまま使用して操作できます。
:::

[`lerobot/record.py`](https://github.com/huggingface/lerobot/blob/main/lerobot/record.py) の `record` 関数に、ポリシーのチェックポイントを入力として渡すことができます。例えば、次のコマンドを実行すると、評価用のエピソードを 10 件記録できます。

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so100_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ up: {type: opencv, index_or_path: /dev/video10, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: intelrealsense, serial_number_or_name: 233522074606, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=\${HF_USER}/eval_so100 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=\${HF_USER}/my_policy`}
</CodeBlock>

例えば、次のようになります。

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/eval_test123 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=outputs/train/act_so101_test/checkpoints/last/pretrained_model`}
</CodeBlock>

1. `--policy.path` パラメータは、ポリシーの学習結果の重みファイルへのパスを示します（例：`outputs/train/act_so101_test/checkpoints/last/pretrained_model`）。モデルの学習結果の重みファイルを Hub にアップロードした場合は、モデルリポジトリ（例：`\${HF_USER}/act_so100_test`）も使用できます。

2. データセット名 `dataset.repo_id` は `eval_` で始まります。この操作では、評価中の動画とデータが別途記録され、`seeed/eval_test123` のような `eval_` で始まるフォルダに保存されます。

3. 評価中に `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` が表示された場合は、まず `eval_` で始まるフォルダを削除してから、プログラムを再実行してください。

4. `mean is infinity. You should either initialize with stats as an argument or use a pretrained model` が表示された場合は、`--robot.cameras` パラメータ内の前面や側面などのキーワードが、データセットの収集時に使用したものと完全に一致している必要があることに注意してください。

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/wc-qh7UFkuQ?si=Y2SXU9T0DSmtz4ll" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</details>

<details className="rebot-demo-details">
<summary> SmolVLA </summary>

[SmolVLA](https://huggingface.co/docs/lerobot/smolvla) は、Hugging Face のロボティクス向け軽量基盤モデルです。LeRobot データセットで簡単にファインチューニングできるように設計されており、開発の加速に役立ちます。

**環境のセットアップ**

次のコマンドを実行して、SmolVLA の依存関係をインストールします。

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,smolvla]"`}
</CodeBlock>

**自分のデータで SmolVLA をファインチューニングする**

事前学習済みの 4 億 5000 万パラメータモデル [smolvla_base](https://hf.co/lerobot/smolvla_base) を使用し、自分のデータでファインチューニングします。モデルを 2 万ステップ学習するには、A100 GPU 1 台でおよそ 4 時間かかります。性能と用途に応じてステップ数を調整してください。

GPU デバイスがない場合は、[Google Colab](https://colab.research.google.com/github/huggingface/notebooks/blob/main/lerobot/training-smolvla.ipynb) のノートブックを使用して学習できます。

`--dataset.repo_id` を使用して、データセットを学習スクリプトに渡します。インストールをテストする場合は、[SmolVLA の論文](https://huggingface.co/papers/2506.01844)のために収集したデータセットの 1 つを使用する次のコマンドを実行してください。

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.path=lerobot/smolvla_base \\
  --dataset.repo_id=\${HF_USER}/mydataset \\
  --batch_size=64 \\
  --steps=20000 \\
  --output_dir=outputs/train/my_smolvla \\
  --job_name=my_smolvla_training \\
  --policy.device=cuda \\
  --trackio.enable=true`}
</CodeBlock>

:::tip
小さなバッチサイズから始め、読み込み時間が短いままであれば、GPU の許す範囲で段階的に増やすことができます。
:::

ファインチューニングには工夫が必要です。ファインチューニングのオプションの全体像を確認するには、次を実行します。

<CodeBlock language="bash">
{`lerobot-train --help`}
</CodeBlock>

**ファインチューニングしたモデルを評価し、リアルタイムで実行する**

エピソードを記録する場合と同様に、HuggingFace Hub にログインしておくことをお勧めします。対応する手順は、[データセットの記録](https://huggingface.co/docs/lerobot/il_robots)を参照してください。ログイン後、次のコマンドを実行して、お使いの環境で推論を行えます。

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --policy.path=\${HF_USER}/act_policy \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 8, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
  --display_data=true \\
  --dataset.single_task="Your task description" \\
  --dataset.repo_id=\${HF_USER}/eval_so101 \\
  --dataset.num_episodes=10 \\
  --dataset.episode_time_s=60`}
</CodeBlock>


評価環境に応じて、評価用に記録するエピソードの長さと数を設定できます。

</details>

<details className="rebot-demo-details">
<summary> LIBERO </summary>

[LIBERO](https://huggingface.co/docs/lerobot/libero) は、ロボットの生涯学習を研究するために設計されたベンチマークです。ロボットは工場で一度だけ事前学習されるのではなく、時間の経過とともに人間のユーザーと一緒に学習と適応を続ける必要があるという考えに基づいています。この継続的な適応は、意思決定における生涯学習（LLDM）と呼ばれ、真にパーソナライズされた支援者となるロボットを構築するための重要なステップです。

- 📄 [LIBERO の論文](https://arxiv.org/abs/2306.03310)
- 💻 [LIBERO の元のリポジトリ](https://github.com/Lifelong-Robot-Learning/LIBERO)

**LIBERO による評価**

**LeRobot** では、LIBERO をフレームワークに移植し、主に軽量な視覚・言語・行動モデルである [SmolVLA](https://huggingface.co/docs/lerobot/en/smolvla) の**評価**に使用しました。

LIBERO は現在、**複数評価に対応したシミュレーション**の一部となっており、フラグを指定するだけで、**単一のタスクスイート**または**複数のスイートを同時に**対象としてポリシーのベンチマークを実行できます。

LIBERO をインストールするには、LeRobot の公式手順に従った後、次を実行します：`pip install -e ".[libero]"`

***単一スイートでの評価***

1 つの LIBERO スイートでポリシーを評価します：

<CodeBlock language="bash">
{`lerobot-eval \\
  --policy.path="your-policy-id" \\
  --env.type=libero \\
  --env.task=libero_object \\
  --eval.batch_size=2 \\
  --eval.n_episodes=3`}
</CodeBlock>

<div className="wiki-responsive-table" role="group" aria-label="Option or field, Description" tabIndex={0}>

| オプションまたはフィールド | 説明 |
| --- | --- |
| `--env.task` | スイート（`libero_object`、`libero_spatial` など）を選択します。 |
| `--eval.batch_size` | 並列実行する環境の数を制御します。 |
| `--eval.n_episodes` | 実行するエピソードの総数を設定します。 |

</div>

***複数スイートでの評価***

複数のスイートでポリシーのベンチマークを同時に実行します：

<CodeBlock language="bash">
{`lerobot-eval \\
  --policy.path="your-policy-id" \\
  --env.type=libero \\
  --env.task=libero_object,libero_spatial \\
  --eval.batch_size=1 \\
  --eval.n_episodes=2`}
</CodeBlock>

- 複数スイートで評価するには、`--env.task` にカンマ区切りのリストを渡します。

**学習コマンドの例**

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.type=smolvla \\
  --policy.repo_id=\${HF_USER}/libero-test \\
  --dataset.repo_id=HuggingFaceVLA/libero \\
  --env.type=libero \\
  --env.task=libero_10 \\
  --output_dir=./outputs/ \\
  --steps=100000 \\
  --batch_size=4 \\
  --eval.batch_size=1 \\
  --eval.n_episodes=1 \\
  --eval_freq=1000 \\`}
</CodeBlock>

-----

**レンダリングに関する注意**

LeRobot はシミュレーションに MuJoCo を使用します。学習または評価の前に、レンダリングバックエンドを設定する必要があります：

- `export MUJOCO_GL=egl` → ヘッドレスサーバー向け（HPC、クラウドなど）

</details>

<details className="rebot-demo-details">
<summary>[Pi0](https://huggingface.co/docs/lerobot/pi0) </summary>

[Pi0](https://huggingface.co/docs/lerobot/pi0) を参照してください。

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,pi]"`}
</CodeBlock>

**学習**

<CodeBlock language="bash">
{`lerobot-train \\
    --dataset.repo_id=your_dataset \\
    --policy.type=pi0 \\
    --output_dir=./outputs/pi0_training \\
    --job_name=pi0_training \\
    --policy.pretrained_path=lerobot/pi0_base \\
    --policy.repo_id=your_repo_id \\
    --policy.compile_model=true \\
    --policy.gradient_checkpointing=true \\
    --policy.dtype=bfloat16 \\
    --policy.freeze_vision_encoder=false \\
    --policy.train_expert_only=false \\
    --steps=3000 \\
    --policy.device=cuda \\
    --batch_size=32`}
</CodeBlock>

**評価**

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30,fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/eval_test123 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>[Pi0.5](https://huggingface.co/docs/lerobot/pi05) </summary>

[Pi0.5](https://huggingface.co/docs/lerobot/pi05) を参照してください。

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,pi]"`}
</CodeBlock>

**学習**

<CodeBlock language="bash">
{`lerobot-train \\
    --dataset.repo_id=seeed/eval_test123 \\
    --policy.type=pi05 \\
    --output_dir=./outputs/pi05_training \\
    --job_name=pi05_training \\
    --policy.repo_id=your_repo_id \\
    --policy.pretrained_path=lerobot/pi05_base \\
    --policy.compile_model=true \\
    --policy.gradient_checkpointing=true \\
    --trackio.enable=true \\
    --policy.dtype=bfloat16 \\
    --policy.freeze_vision_encoder=false \\
    --policy.train_expert_only=false \\
    --steps=3000 \\
    --policy.device=cuda \\
    --batch_size=32`}
</CodeBlock>

**評価**

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30,fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/eval_test123 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>[GR00T N1.5](https://huggingface.co/docs/lerobot/groot) </summary>

公式ドキュメントを参照してください：[GR00T N1.5](https://huggingface.co/docs/lerobot/groot)。

GR00T N1.5 は、より汎用的なロボットの推論とスキル学習のために NVIDIA が提供するオープンな基盤モデルです。これは**異なるロボット形態に対応する**モデルで、**言語**や**画像**などのマルチモーダル入力を受け取り、さまざまな環境で操作タスクを実行できます。

LeRobot では、ポリシーの種類を `--policy.type=groot` に設定することが重要です。GR00T N1.5 は環境要件が高いことに注意してください（FlashAttention に依存し、CUDA 対応 GPU が必要です）。まず ACT / Pi0 を一通り動作させてから、GR00T を試すことをお勧めします。

**インストール（重要）**

現在の公式ドキュメントによると、GR00T N1.5 には `flash-attn` が必要で、CUDA 対応ハードウェアでのみ使用できます。

推奨される手順：

1. まず基本環境（Python、CUDA、ドライバーなど）を準備します。`lerobot` はまだインストール**しないでください**。
2. 使用する CUDA のバージョンに対応した PyTorch をインストールします（CUDA のバージョンによって異なる `--index-url` が必要になる場合があります。PyTorch のインストールページに従ってください）。

<CodeBlock language="bash">
{`if ! conda run -n lerobot-groot-n15 python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-groot-n15 python=3.12
fi
conda activate lerobot-groot-n15
pip install torch==2.7.1 torchvision==0.22.1`}
</CodeBlock>

:::tip

RTX 50 シリーズの GPU を使用する場合は、次の要件を満たす必要があります：Python=3.10、CUDA=12.8、Torch=2.7.1

ダウンロードコマンドは次のとおりです：
<CodeBlock language="bash">
{`if ! conda run -n lerobot-groot-n15 python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-groot-n15 python=3.12
fi
conda activate lerobot-groot-n15
pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128`}
</CodeBlock>
:::

3. `flash-attn` のビルド依存関係をインストールしてから、`flash-attn` 本体をインストールします。

<CodeBlock language="bash">
{`pip install ninja "packaging>=24.2,<26.0"
pip install "flash-attn>=2.5.9,<3.0.0" --no-build-isolation
python -c "import flash_attn; print(f'Flash Attention {flash_attn.__version__} imported successfully')"`}
</CodeBlock>

:::tip

RTX 50 シリーズの GPU を使用する場合は、次の要件を満たす必要があります：flash_attn=2.8.0

ダウンロードコマンドは次のとおりです：
<CodeBlock language="bash">
{`pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation`}
</CodeBlock>
:::

4. `groot` のオプション依存関係を含めて LeRobot をインストールします（`lerobot[groot]`）。

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
python -m pip install "lerobot[groot,feetech]==0.5.1"`}
</CodeBlock>

:::tip
`flash-attn` のインストールに失敗する場合、通常は（1）PyTorch と CUDA の不一致、（2）ビルド依存関係の不足、または（3）環境が新しすぎるか古すぎることが原因です。まず GR00T の公式ドキュメントと PyTorch のインストール手順を照らし合わせて確認してください。
:::

**学習（ファインチューニング）**

公式ドキュメントには、`accelerate launch --multi_gpu ...` を使用した複数 GPU の例が掲載されています。GPU が 1 つしかない場合でも、まず単一プロセスでの実行を試すことができます（具体的な対応状況や引数は公式ドキュメントを参照してください）。

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
accelerate launch \\
  --multi_gpu \\
  --num_processes=$NUM_GPUS \\
  $(which lerobot-train) \\
  --output_dir=$OUTPUT_DIR \\
  --save_checkpoint=true \\
  --batch_size=$BATCH_SIZE \\
  --steps=$NUM_STEPS \\
  --save_freq=$SAVE_FREQ \\
  --log_freq=$LOG_FREQ \\
  --policy.push_to_hub=true \\
  --policy.type=groot \\
  --policy.repo_id=$REPO_ID \\
  --policy.tune_diffusion_model=false \\
  --dataset.repo_id=$DATASET_ID \\
  --wandb.enable=true \\
  --wandb.disable_artifact=true \\
  --job_name=$JOB_NAME`}
</CodeBlock>

**実機での検証（評価）**

学習後は、他のポリシーと同様に `lerobot-record` を使用して評価とリプレイの記録ができます。公式ドキュメントには両腕の例が掲載されていますが、SO101 の単腕ユーザーは `left_arm_port/right_arm_port` のような引数を指定する必要はありません。

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
lerobot-record \\
  --robot.type=bi_so_follower \\
  --robot.left_arm_config.port=/dev/ttyACM1 \\
  --robot.right_arm_config.port=/dev/ttyACM0 \\
  --robot.id=bimanual_follower \\
  --robot.cameras='{ right: {"type": "opencv", "index_or_path": 0, "width": 640, "height": 480, "fps": 30}, left: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}, top: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30} }' \\
  --display_data=true \\
  --dataset.repo_id=\${HF_USER}/eval_groot_bimanual \\
  --dataset.num_episodes=10 \\
  --dataset.single_task="Grab and handover the red cube to the other arm" \\
  --policy.path=\${HF_USER}/groot-bimanual \\
  --dataset.episode_time_s=30 \\
  --dataset.reset_time_s=10`}
</CodeBlock>

ライセンス：Apache 2.0（元の GR00T リポジトリと同じ）。

</details>

<details className="rebot-demo-details">
<summary>（オプション）パラメータ効率の高いファインチューニング（PEFT）</summary>

PEFT（パラメータ効率の高いファインチューニング）は、大規模な事前学習済みモデルを**すべてのパラメータを更新せずに**新しいタスクに適応させるための手法とツールの総称です。事前学習済みの LeRobot ポリシー（SmolVLA、Pi0 など）では、多くの場合、少数の「アダプター」パラメータ（LoRA など）だけを学習することで、VRAM の使用量と学習コストを削減しながら、フルファインチューニングに近い性能を実現できます。

**インストール**

オプションの `peft` 依存関係を含めて LeRobot をインストールすると、学習時に PEFT 関連の引数を使用できます。

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,peft]"`}
</CodeBlock>

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install "lerobot[feetech,core_scripts,training,peft] @ git+https://github.com/Seeed-Projects/lerobot.git@d490e472a5d1a207cfe0255caaaf74b6d66e4656"`}
</CodeBlock>

その他の概念と手法：[🤗 PEFT ドキュメント](https://huggingface.co/docs/peft/index)。

**例：LoRA を使用した SmolVLA のファインチューニング（LIBERO の `libero_spatial` サブタスク）**

この例では、`HuggingFaceVLA/libero` データセットを使用して、`lerobot/smolvla_base` を LoRA でファインチューニングします。引数名は LeRobot のバージョンによって異なるため、`lerobot-train --help` も確認することをお勧めします。

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.path=lerobot/smolvla_base \\
  --policy.repo_id=\${HF_USER}/my_libero_smolvla_peft \\
  --dataset.repo_id=HuggingFaceVLA/libero \\
  --env.type=libero \\
  --env.task=libero_spatial \\
  --output_dir=outputs/train/my_libero_smolvla_peft \\
  --job_name=my_libero_smolvla_peft \\
  --policy.device=cuda \\
  --steps=10000 \\
  --batch_size=32 \\
  --optimizer.lr=1e-3 \\
  --peft.method_type=LORA \\
  --peft.r=64`}
</CodeBlock>

**主な PEFT 引数**

<div className="wiki-responsive-table" role="group" aria-label="Option or field, Description" tabIndex={0}>

| オプションまたはフィールド | 説明 |
| --- | --- |
| `--peft.method_type` | PEFT の手法を選択します。LoRA（低ランクアダプター）は最も一般的な選択肢の一つです。 |
| `--peft.r` | LoRA のランク。ランクを高くすると通常は表現能力が向上しますが、パラメータ数と VRAM 使用量も増加します。 |

</div>

**LoRA を適用するレイヤーやモジュールの選択（オプション）**

デフォルトでは、PEFT は通常、最も重要な射影レイヤー（アテンションの `q_proj`、`v_proj` など）に LoRA を適用し、状態やアクションの射影も対象にする場合があります。カスタマイズするには、`--peft.target_modules` を使用します。

一般的な指定方法：

1) モジュール名の接尾辞のリストを指定します（例）：

<CodeBlock language="bash">
{`--peft.target_modules="['q_proj', 'v_proj']"`}
</CodeBlock>

2) 正規表現を指定します（例。モデル内の実際のモジュール名に合わせて調整してください）：

<CodeBlock language="bash">
{`--peft.target_modules='(model\\\\.vlm_with_expert\\\\.lm_expert\\\\..*\\\\.(down|gate|up)_proj|.*\\\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'`}
</CodeBlock>

**一部のモジュールを完全に学習する（オプション）**

LoRA を適用するだけでなく、一部のモジュールを完全に学習したい場合は、`--peft.full_training_modules` を使用します。例えば、`state_proj` のみを完全に学習するには、次のように指定します：

<CodeBlock language="bash">
{`--peft.full_training_modules="['state_proj']"`}
</CodeBlock>

**推奨学習率（目安）**

LoRA の学習率は、フルファインチューニングの約10倍に設定されることがよくあります。例えば、フルファインチューニングで一般的に `1e-4` を使用する場合、LoRA では `1e-3` から始められます。学習率スケジューラーを使用する場合、最終的な学習率は参考値として `1e-4` 程度になることがよくあります。

</details>

<details className="rebot-demo-details">
<summary>（オプション）Accelerate を使用したマルチ GPU 学習</summary>

**学習手順**

方法1：CLI フラグを使用します。

1. `lerobot` 環境に `accelerate` をインストールします。

<CodeBlock language="bash">
{`pip install accelerate`}
</CodeBlock>

2. `accelerate launch` と `--multi_gpu` および `--num_processes` フラグを使用して、マルチ GPU 学習を開始します。

<CodeBlock language="bash">
{`accelerate launch \\
--num_processes=2 \\
$(which lerobot-train) \\
--dataset.repo_id=\${HF_USER}/my_dataset \\
--policy.type=act \\
--policy.repo_id=\${HF_USER}/my_trained_policy \\
--output_dir=outputs/train/act_multi_gpu \\
--job_name=act_multi_gpu \\
--trackio.enable=true`}
</CodeBlock>

主な `accelerate` フラグ：

- `--multi_gpu`：マルチ GPU 学習を有効にします。
- `--num_processes`：使用する GPU の数（通常はマシンで利用可能な GPU の数と同じ）。
- `--mixed_precision=fp16`：fp16 混合精度を使用します（ハードウェアが対応している場合は bf16 も使用できます）。

注意：**bf16 にはハードウェアの対応が必要**であり、すべての GPU で利用できるわけではありません。

<div className="wiki-responsive-table" role="group" aria-label="Precision, Hardware support" tabIndex={0}>

| 精度 | ハードウェアの対応状況 |
|--|--|
| fp16 | ほぼすべての NVIDIA GPU で対応 |
| bf16 | 一部の新しい GPU（Ampere 以降）でのみ対応 |

</div>

GPU が bf16 に対応していない場合は、Accelerate の設定で fp16 を選択するか、fp16 を明示的に指定してください。

方法2：`accelerate` の設定ファイルを使用します（オプション）。

複数の GPU で頻繁に学習する場合は、設定を保存することで、同じフラグを繰り返し入力せずに済みます。

`accelerate config` はハードウェア構成（GPU の数、混合精度など）を設定ファイルに保存するため、後で `accelerate launch` を実行する際にそれらのオプションを再入力する必要がありません。LeRobot の学習ロジックは変更されず、CLI への繰り返し入力が減るだけです。

マルチ GPU をたまにしか使用しない場合や、今回が初めての場合は、この手順を省略しても問題ありません。

対話形式の設定では、一般的な「単一マシン＋複数 GPU」の場合、通常は次のように選択します：

- 計算環境：このマシン
- マシンの数：1
- プロセス数：使用する GPU の数
- 使用する GPU の ID：Enter キーを押す（すべての GPU を使用）
- 混合精度：fp16 を推奨。GPU が対応していることが分かっている場合のみ bf16 を選択

<CodeBlock language="bash">
{`accelerate config`}
</CodeBlock>

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--dataset.repo_id=\${HF_USER}/my_dataset \\
--policy.type=act \\
--policy.repo_id=\${HF_USER}/my_trained_policy \\
--output_dir=outputs/train/act_multi_gpu \\
--job_name=act_multi_gpu \\
--trackio.enable=true`}
</CodeBlock>

**マルチ GPU がハイパーパラメータに与える影響と調整方法**

LeRobot は、学習動作が意図せず変わることを避けるため、GPU の数に基づいて学習率や学習ステップ数を自動調整しません。これは一部の他の分散学習フレームワークとは異なります。

マルチ GPU 用にハイパーパラメータを調整する場合、一般的な方法は次のとおりです：

- **ステップ数**：実効バッチサイズが増加するため（batch_size × num_gpus）、処理するサンプルの総数を同程度に保つには、ステップ数をおおむね `1 / num_gpus` に比例して減らすことができます。

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--batch_size=8 \\
--steps=50000 \\
--dataset.repo_id=lerobot/pusht \\
--policy.type=act`}
</CodeBlock>

- **学習率**：各ステップでより多くのサンプルを使用するため、多くの場合、GPU の数に比例して学習率を調整できます：
  new_lr = single_gpu_lr × num_gpus

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--optimizer.lr=2e-4 \\
--dataset.repo_id=lerobot/pusht \\
--policy.type=act`}
</CodeBlock>

これらは厳密なルールではなく、一般的な経験則です。判断に迷う場合は、学習が安定している限り、学習率とステップ数を変更せずに使用することもできます。

高度な設定とトラブルシューティングについては、Accelerate のドキュメントを参照してください：[Accelerate](https://huggingface.co/docs/accelerate/index)。

</details>

<details className="rebot-demo-details">

<summary>（オプション）非同期推論</summary>

非同期推論が有効でない場合、LeRobot の制御フローは**従来の逐次推論／同期推論**として理解できます。ポリシーはまず一連のアクションを予測し、その一連のアクションを実行してから、次の予測を待ちます。

大規模なモデルでは、次のアクションチャンクを待つ間にロボットが目に見えて停止することがあります。

非同期推論の目的は、ロボットが現在のアクションチャンクを実行している間に次のチャンクを事前に計算し、待機時間を短縮して応答性を向上させることです。

非同期推論は、**ACT、OpenVLA、Pi0、SmolVLA** などの**チャンクベースのアクションポリシー**を含む、LeRobot がサポートするポリシーに適用できます。

推論は実際の制御から切り離されているため、非同期推論を使用すると、より高い計算能力を持つマシンを活用してロボットの推論を実行することもできます。

非同期推論の詳細は、[Hugging Face のブログ](https://huggingface.co/blog/async-robot-inference)をご覧ください。

まず、基本的な概念をいくつか紹介します：

<div className="wiki-responsive-table" role="group" aria-label="Item, Description" tabIndex={0}>

| 項目 | 説明 |
| --- | --- |
| クライアント | ロボットアームとカメラに接続し、観測データ（画像やロボットの姿勢など）を収集してサーバーに送信します。また、サーバーから返されたアクションチャンクを受信し、順番に実行します。 |
| サーバー | 計算リソースを提供するデバイスです。カメラとロボットアームのデータを受信し、推論（計算）を実行してアクションチャンクを生成し、クライアントに送り返します。ロボットアームとカメラに接続された同じデバイス、同じローカルネットワーク上の別のコンピューター、またはインターネット上のレンタルクラウドサーバーを使用できます。 |
| アクションチャンク | サーバー側でのポリシー推論によって得られる、一連のロボットアームのアクションコマンドです。 |

</div>

非同期推論の3つのデプロイシナリオ

1. 単一マシンへのデプロイ

ロボット、カメラ、クライアント、サーバーがすべて同じデバイス上にあります。

これは最も単純なケースです。サーバーは 127.0.0.1 で待ち受け、クライアントも 127.0.0.1:ポート番号に接続できます。公式ドキュメントのコマンド例はこのシナリオ向けです。

2. LAN へのデプロイ

ロボットとカメラは軽量なデバイスに接続され、ポリシーサーバーは同じローカルネットワーク内の別の高性能なマシンで動作します。

この場合、サーバーは他のマシンからアクセス可能なアドレスで待ち受ける必要があり、クライアントも 127.0.0.1 ではなく、サーバーの LAN IP アドレスに接続する必要があります。

3. ネットワーク間 / クラウドへのデプロイ

ポリシーサーバーは外部からアクセス可能なクラウドホストで動作し、クライアントはインターネット経由で接続します。

この方法では、クラウドホストのより高性能な GPU を使用できます。ネットワークの状態が良好な場合、ネットワークの往復時間（ネットワーク遅延）が推論時間に比べて比較的小さくなることもありますが、実際のネットワーク環境によって異なります。

セキュリティ上の注意：LeRobot の非同期推論パイプラインには、認証されていない gRPC と pickle のデシリアライズに関連するリスクがあります。サーバーに重要な情報やサービスがある場合、公開環境でサービスをインターネットに直接公開することは推奨されません。より安全な方法は VPN または SSH トンネリングを使用することです。少なくとも、セキュリティグループで許可する送信元 IP を自分のクライアントのパブリック IP に制限してください。

**非同期推論のデプロイを始める**

**ステップ 1：環境のセットアップ**

まず、pip を使用して非同期推論に必要な追加の依存関係をインストールします。クライアントとサーバーの両方に、lerobot と追加の依存関係をインストールする必要があります：

<CodeBlock language="bash">
{`python -m venv "$HOME/.venvs/lerobot-async"
"$HOME/.venvs/lerobot-async/bin/python" -m pip install "lerobot[async,core_scripts,feetech,smolvla]==0.6.1"`}
</CodeBlock>

**ステップ 2：ネットワークの設定と確認**

1. **プロキシの問題**

現在のターミナルでプロキシを使用するように設定されており、接続に異常がある場合は、プロキシの環境変数を一時的に解除できます：

<CodeBlock language="bash">
{`unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY`}
</CodeBlock>

注意：上記のコマンドは現在のターミナルセッションにのみ影響します。別のターミナルウィンドウを開いた場合は、再度実行する必要があります。

2. **ファイアウォール / セキュリティグループでポートを開く**

単一マシンへのデプロイ：通常は省略できます。

LAN へのデプロイ：サーバー側で待ち受けポートを開く必要があります。

LAN 環境で待ち受けポートを開く例（サーバー側で実行）：

<CodeBlock language="bash">
{`sudo ufw allow 8080/tcp`}
</CodeBlock>

クラウドへのデプロイ：クラウドサーバーのセキュリティグループでこのポートを開く必要があります。また、送信元 IP をできる限り制限することを推奨します。

クラウドサーバーで実行する場合：

サーバー管理コンソールのセキュリティグループでポート 8080 を開くか、すでに開いている別のポートを使用します。操作方法はクラウドサービスのプラットフォームによって異なるため、クラウドプロバイダーのドキュメントを参照してください。

3. **IP アドレスの確認**

単一マシンへのデプロイでは、このステップを省略できます（単一マシンの IP アドレスは常に 127.0.0.1 です）。

LAN へのデプロイの場合：

サーバー側の LAN IP アドレスを確認し、控えておく必要があります。クライアントの接続時には、クライアント自身の IP ではなく、policy_server を実行しているマシンの LAN IP を入力します。

Linux / Jetson / Raspberry Pi：

<CodeBlock language="bash">
{`hostname -I`}
</CodeBlock>

複数のアドレスが表示された場合は、通常、現在の LAN ネットワークインターフェースに対応するものを選択します。例えば 192.168.x.x です。

次のコマンドも使用できます：

<CodeBlock language="bash">
{`ip addr`}
</CodeBlock>

現在接続されているネットワークインターフェースの inet フィールドを確認します。

Windows：

<CodeBlock language="shell">
{`ipconfig`}
</CodeBlock>

IPv4 アドレス . . . . . . . . . . . : 192.168.14.140 のようなフィールドを探します。これがそのマシンの LAN IP アドレスです。

macOS：

<CodeBlock language="bash">
{`ifconfig`}
</CodeBlock>

現在接続されているネットワークインターフェースに対応する inet フィールドを探します。これが LAN IP アドレスです。

サーバー側の LAN IP アドレスを控えておきます。以降はこれを `<LAN IP address>` と表記します。

クラウドサーバーへのデプロイの場合：

サーバーのコントロールパネルでパブリック IP を探します。通常、次のいずれかの名前で表示されます：

Public IPv4

External IP

Public IP address

EIP

Public IP

パブリック IP アドレスを控えておきます。以降はこれを `<server public IP>` と表記します。

4. **接続テスト**

単一マシンへのデプロイ：このステップは省略できます

LAN / クラウドへのデプロイ：クライアント側からサーバーのポートに接続できるかテストすることを推奨します。テスト例は次のとおりです：

LAN の例：クライアント側で実行

<CodeBlock language="bash">
{`nc -vz "YOUR_SERVER_IP" 8080`}
</CodeBlock>

クラウドの例：クライアント側で実行

<CodeBlock language="bash">
{`nc -vz "YOUR_SERVER_IP" 8080`}
</CodeBlock>

**ステップ 3：サービスの起動**

**シナリオ A：単一マシンへのデプロイ**

1 つのターミナルでローカルサービスを起動します：

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=127.0.0.1 \\
--port=8080`}
</CodeBlock>

正常に起動したら、このターミナルを開いたままにしておく必要があります。他のコマンドを実行するには、新しいターミナルを開いてください。

**シナリオ B：LAN へのデプロイ**

サーバー側で実行します：

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=0.0.0.0 \\
--port=8080`}
</CodeBlock>

この場合、クライアントの接続時には、`--server_address` に `<LAN IP address>:8080` のようにサーバー側の LAN IP アドレスを指定します。

**シナリオ C：クラウドサーバーへのデプロイ**

サーバー側で実行します：

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=0.0.0.0 \\
--port=8080`}
</CodeBlock>

この場合、クライアントの接続時には、`--server_address` に `<server public IP>:8080` のようにサーバーのパブリック IP アドレスを指定します。

**ステップ 4：推論パラメーターの選択**

クライアント側で実行します：

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.robot_client \\
--server_address="YOUR_SERVER_IP:8080" \\
--robot.type=so100_follower \\
--robot.port=/dev/tty.usbmodem585A0076841 \\
--robot.id=follower_so100 \\
--robot.cameras="{ laptop: {type: opencv, index_or_path: 0, width: 1920, height: 1080, fps: 30}, phone: {type: opencv, index_or_path: 0, width: 1920, height: 1080, fps: 30}}" \\
--task="dummy" \\
--policy_type=your_policy_type \\
--pretrained_name_or_path=user/model \\
--policy_device=cuda \\
--actions_per_chunk=50 \\
--chunk_size_threshold=0.5 \\
--aggregate_fn_name=weighted_average \\
--debug_visualize_queue_size=True`}
</CodeBlock>

パラメーターの説明：

- `--server_address`

ポリシーサーバーのアドレスとポートを指定します。`<ip address>` は、127.0.0.1（ローカルマシン）、`<LAN IP address>`（LAN）、または `<server public IP>`（クラウドサーバー）に置き換えてください。

- `--robot.type, --robot.port, --robot.id, --robot.cameras`

ハードウェアデバイスのパラメーターです。データセットの収集時に使用したパラメーターと一致させる必要があります。

- `--task`

タスクの説明です。SmolVLA のような視覚言語ポリシーは、タスクのテキストに基づいて動作対象を判断できます。

- `--policy_type`

具体的なポリシー名に置き換えます。例えば：

- smolvla

- act

- `--pretrained_name_or_path`

この値は、サーバー側のモデルパス、または Hugging Face 上のモデルパスに置き換えてください。

- `--policy_device`

サーバー側で使用する推論デバイスを指定します。

cuda、mps、または cpu を指定できます。

- `--actions_per_chunk=50`

各推論で出力するアクションの数を指定します。

この値を大きくすると：

利点：アクションバッファーに余裕ができ、枯渇しにくくなります
欠点：予測期間が長くなるため、制御誤差の蓄積がより顕著になる可能性があります

- `--chunk_size_threshold=0.5`

サーバーに次のアクションチャンクを要求するタイミングを指定します。

これはしきい値で、通常は 0 から 1 の範囲です。

現在のアクションキューの残りの割合がこのしきい値を下回ると、クライアントは新しい観測データを事前に送信し、次のアクションチャンクを要求します。

ここで 0.5 に設定すると、次のようになります：

現在のアクションチャンクが約半分消費されると

クライアントが次のアクションチャンクの要求を開始します

この値が大きいほど要求の送信頻度が高くなり、システムの応答性が向上しますが、サーバーの負荷も増加します。

この値が小さいほど、動作は同期推論に近づきます。

- `--aggregate_fn_name=weighted_average`

重複するアクション区間の集約方法を指定します。

非同期推論では、古いアクションチャンクがまだ完全に実行されていないうちに、新しいアクションチャンクが到着することがあります。

その場合、2 つのチャンクは時間区間の一部で重複するため、最終的に実行するアクションにまとめる集約関数が必要です。

weighted_average の意味は次のとおりです：

加重平均を使用して重複部分を統合します。

これにより通常、アクションの切り替えがより滑らかになり、急激な変化が抑えられます。

- `--debug_visualize_queue_size=True`

実行時にアクションキューのサイズを可視化するかどうかを指定します。

有効にすると、キューが頻繁に空になるかどうかをより直接的に確認でき、actions_per_chunk と chunk_size_threshold の調整に役立ちます。

**ステップ 5：ロボットの動作に基づくパラメーターの調整**

非同期推論には、同期推論にはない、調整が必要な追加のパラメーターが 2 つあります：

パラメーター 推奨初期値 説明

actions_per_chunk 50 ポリシーが一度に出力するアクションの数。一般的な値：10～50。

chunk_size_threshold 0.5 アクションキューの残りの割合が ≤ chunk_size_threshold になると、クライアントは新しいアクションチャンクの要求を送信します。値の範囲は [0, 1] です。

--debug_visualize_queue_size=True の場合、実行時にアクションキューのサイズの変化がグラフに表示されます。

非同期推論では、サーバーがアクションチャンクを生成する速度が、クライアントがアクションチャンクを消費する速度以上になるようにバランスを取る必要があります。そうでない場合、アクションキューが空になり、ロボットの動作が再び途切れ始めます（キューの可視化では、曲線が底に達することで確認できます）。

サーバーがアクションチャンクを生成する速度は、モデルサイズ、デバイスの種類、VRAM / メモリ、GPU の演算能力などの要因に影響されます。

クライアントがアクションチャンクを消費する速度は、設定された実行 fps に影響されます。

キューが頻繁に空になる場合は、actions_per_chunk を増やすか、chunk_size_threshold を増やすか、fps を下げる必要があります。

キューの曲線が頻繁に変動していても、キュー内の残りのアクションが常に十分である場合は、chunk_size_threshold を適宜下げることができます。

一般的に：

actions_per_chunk の経験的な範囲は 10～50 です

chunk_size_threshold の経験的な範囲は 0.5～0.7 です。調整する際は、0.5 から始めて徐々に増やすことを推奨します

</details>

次のエラーが発生した場合：

<CodeBlock language="bash">
{`TypeError: stack(): argument 'tensors' (position 1) must be tuple of Tensors, not Column`}
</CodeBlock>

次のコマンドを実行して解決を試みてください：

<CodeBlock language="bash">
{`python -m pip install "datasets>=4.8,<6"`}
</CodeBlock>

学習には数時間かかります。チェックポイントは `outputs/train/act_so100_test/checkpoints` に保存されます。

チェックポイントから学習を再開するには、次のコマンド例のように、`act_so101_test` ポリシーの `last` チェックポイントから再開します：

<CodeBlock language="bash">
{`lerobot-train \\
  --config_path=outputs/train/act_so101_test/checkpoints/last/pretrained_model/train_config.json \\
  --resume=true`}
</CodeBlock>

**ポリシーのチェックポイントをアップロードする**

学習が完了したら、次のコマンドで最新のチェックポイントをアップロードします：

<CodeBlock language="bash">
{`hf upload \${HF_USER}/act_so101_test \\
  outputs/train/act_so101_test/checkpoints/last/pretrained_model`}
</CodeBlock>

中間チェックポイントも次のコマンドでアップロードできます：

<CodeBlock language="bash">
{`CKPT=010000
hf upload \${HF_USER}/act_so101_test\${CKPT} \\
  outputs/train/act_so101_test/checkpoints/\${CKPT}/pretrained_model`}
</CodeBlock>

</section>

## よくある質問

<section id="faq" className="section-card">
  <div className="section-title">
    <span>よくある質問</span>
    <h2>よくある質問</h2>
    <p>ポート、サーボ ID、ffmpeg、カメラ、データセット、評価、学習に関するトラブルシューティングをまとめています。</p>
  </div>

<details className="rebot-demo-details">
<summary>どの LeRobot リポジトリを使用すればよいですか？</summary>

この Wiki で推奨されているリポジトリを使用してください：

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

このバージョンは SO-ARM10x で動作確認済みです。上流の LeRobot リポジトリは更新が速いため、コマンド引数、データセット形式、依存関係がこのチュートリアルと異なる場合があります。

</details>

<details className="rebot-demo-details">
<summary>サーボ ID の設定中に `Motor 'gripper' was not found` が表示される</summary>

次のエラーが表示された場合：

<CodeBlock language="text">
{`Motor 'gripper' was not found, Make sure it is connected`}
</CodeBlock>

通信ケーブルが正しく接続されているか、サーボバスに正しい電圧で電源が供給されているかを確認してください。

</details>

<details className="rebot-demo-details">
<summary>`Could not connect on port "/dev/ttyACM0"`</summary>

`/dev/ttyACM0` が存在するにもかかわらず LeRobot が接続できない場合、通常はシリアルポートの権限が不足しています。次を実行してください：

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

リーダーアームとフォロワーアームが想定どおりのポートに割り当てられているかも確認してください。

</details>

<details className="rebot-demo-details">
<summary>`No valid stream found in input file`</summary>

次のエラーが表示された場合：

<CodeBlock language="text">
{`No valid stream found in input file. Is -1 of the desired media type?`}
</CodeBlock>

ffmpeg 7.1.1 をインストールしてください：

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

</details>

<details className="rebot-demo-details">
<summary>`Present_Position` の同期読み取りに失敗する</summary>

次のエラーが表示された場合：

<CodeBlock language="text">
{`ConnectionError: Failed to sync read 'Present_Position' on ids=[1,2,3,4,5,6] after 1 tries. [TxRxResult] There is no status packet!`}
</CodeBlock>

該当するアームの電源が入っているか、バスサーボのデータケーブルが緩んだり外れたりしていないかを確認してください。サーボの LED が消灯している場合、そのサーボの手前のケーブルが緩んでいる可能性があります。

</details>

<details className="rebot-demo-details">
<summary>キャリブレーション中に `Magnitude 30841 exceeds 2047` が表示される</summary>

次のエラーが表示された場合：

<CodeBlock language="text">
{`Magnitude 30841 exceeds 2047 (max for sign_bit_index=11)`}
</CodeBlock>

アームの電源を切って再起動し、再度キャリブレーションしてください。問題が解決しない場合は、Seeed Studio SoARM クイックキャリブレーションツールを使用して中間位置のキャリブレーションとサーボ ID の確認を行い、その後アーム全体のキャリブレーションをやり直してください。

</details>

<details className="rebot-demo-details">
<summary>修理や部品交換後に再キャリブレーションするにはどうすればよいですか？</summary>

古いキャリブレーションファイルを削除し、再キャリブレーションしてください：

<CodeBlock language="bash">
{`rm -rf ~/.cache/huggingface/lerobot/calibration/robots
rm -rf ~/.cache/huggingface/lerobot/calibration/teleoperators`}
</CodeBlock>

キャリブレーション情報は、これらのディレクトリに JSON ファイルとして保存されます。ハードウェアを変更しても古いキャリブレーションファイルが残っている場合、LeRobot が古いオフセットを再利用する可能性があります。

</details>

<details className="rebot-demo-details">
<summary>記録中にキーボードショートカットが機能しない</summary>

データセットの記録中に右矢印キー、左矢印キー、または ESC キーが反応しない場合は、まず `$DISPLAY` 環境変数が設定されていることを確認してください。`pynput` のダウングレードも試すことができます：

<CodeBlock language="bash">
{`pip install pynput==1.6.8`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>記録中に失敗したエピソードはどうすればよいですか？</summary>

物体が落下した場合、グリッパーがつかみ損ねた場合、またはエピソードの品質が低い場合は、アームを安全な待機姿勢に戻し、左矢印キーを押してエピソードを破棄し、再記録してください。タスクが早く終了してロボットが待機姿勢に戻った場合は、右矢印キーを押すと、残り時間をすべて待たずに次のエピソードに進めます。

</details>

<details className="rebot-demo-details">
<summary>データセットの収集時に何に注意すればよいですか？</summary>

カメラの位置、角度、周囲の照明を一定に保ってください。記録環境と運用環境の違いが大きいとポリシーが失敗する可能性があるため、カメラの視野内に変化しやすい背景や歩行者が入らないようにしてください。

開始前に `--dataset.num_episodes` を十分に大きく設定してください。平均や分散などのデータセット統計は収集完了後に計算され、学習に必要となるため、必要な場合を除き、記録を途中で手動停止しないでください。

</details>

<details className="rebot-demo-details">
<summary>記録したデータセットを削除または変更するにはどうすればよいですか？</summary>

記録したデータセットの削除や編集については、データセットツールのチュートリアルを参照してください：

[データセットツール](/ja/lerobot_dataset_tool)

</details>

<details className="rebot-demo-details">
<summary>USB カメラの画像データを読み取れない</summary>

USB カメラを USB ハブ経由で接続しないでください。画像転送に十分な帯域幅を確保するため、デバイスに直接接続し、できれば USB 3.0 ポートを使用してください。

</details>

<details className="rebot-demo-details">
<summary>Orbbec カメラのタイムアウトまたはシリアル番号の不一致</summary>

フレームの待機中にタイムアウトが発生した場合は、カメラを取り外して再接続してください。次のエラーが表示された場合：

<CodeBlock language="text">
{`No Orbbec camera found for 'XXXX'`}
</CodeBlock>

カメラ検出コマンドを実行し、`serial_number_or_name` を実際のシリアル番号に更新してください：

<CodeBlock language="bash">
{`conda run --no-capture-output -n lerobot-depth lerobot-find-cameras orbbec`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>評価中に `File exists` が表示される</summary>

評価時に `eval_` ディレクトリがすでに存在すると報告された場合は、既存の評価フォルダーを削除してからプログラムを再実行してください。

<CodeBlock language="text">
{`File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>評価中に `mean is infinity` が表示される</summary>

次のエラーが表示された場合：

<CodeBlock language="text">
{`mean is infinity. You should either initialize with stats as an argument or use a pretrained model`}
</CodeBlock>

`--robot.cameras` 内の `front` や `side` などのカメラキーが、データセットの記録時に使用したキーと完全に一致していることを確認してください。

</details>

<details className="rebot-demo-details">
<summary>`TypeError: stack(): argument 'tensors' must be tuple of Tensors`</summary>

次のエラーが表示された場合：

<CodeBlock language="text">
{`TypeError: stack(): argument 'tensors' (position 1) must be tuple of Tensors, not Column`}
</CodeBlock>

互換性のあるバージョンの datasets をインストールしてみてください：

<CodeBlock language="bash">
{`python -m pip install "datasets>=4.8,<6"`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>`rerun` に属性 `scalar` がない</summary>

次のエラーが表示された場合：

<CodeBlock language="text">
{`AttributeError: module 'rerun' has no attribute 'scalar'. Did you mean: 'scalars'?`}
</CodeBlock>

rerun SDK をダウングレードしてください：

<CodeBlock language="bash">
{`pip3 install rerun-sdk==0.23`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>ACT の学習には通常どのくらい時間がかかりますか？</summary>

おおよその目安として、50 エピソードで ACT を学習する場合、ノートパソコンの RTX 3060 8GB では約 6 時間、RTX 4090 または A100 では約 2～3 時間かかります。実際の時間は、データセットのサイズ、画像解像度、バッチサイズ、ハードウェアによって異なります。

</details>

:::tip
この FAQ を確認してもソフトウェアや依存関係の問題が解決しない場合は、[LeRobot の GitHub リポジトリ](https://github.com/huggingface/lerobot)または [LeRobot の Discord チャンネル](https://discord.gg/8TnwDdjFGU)に報告してください。
:::

</section>


## 引用

<section id="references" className="section-card">
  <div className="section-title">
    <span>参考資料</span>
    <h2>引用</h2>
    <p>関連するドキュメント、プロジェクト、論文、外部リソース。</p>
  </div>

[中国語ドキュメント](https://wiki.seeedstudio.com/cn/lerobot_so100m_new/)

TheRobotStudio プロジェクト：[SO-ARM10x](https://github.com/TheRobotStudio/SO-ARM100)

Huggingface プロジェクト：[Lerobot](https://github.com/huggingface/lerobot/tree/main)

Dnsty：[Jetson Containers](https://github.com/dusty-nv/jetson-containers/tree/master/packages/robots/lerobot)

[Jetson AI Lab](https://www.jetson-ai-lab.com/lerobot.html)

[Diffusion Policy](https://diffusion-policy.cs.columbia.edu/)

[ACT または ALOHA](https://tonyzhaozh.github.io/aloha/)

[TDMPC](https://www.nicklashansen.com/td-mpc/)

[VQ-BeT](https://sjlee.cc/vq-bet/)

</section>

## 技術サポートと製品に関するディスカッション

<section id="support" className="section-card">
  <div className="section-title">
    <span>サポート</span>
    <h2>技術サポートと製品に関するディスカッション</h2>
    <p>製品に関するご質問は、Seeed Studio にお問い合わせいただくか、コミュニティのディスカッションにご参加ください。</p>
  </div>

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡手段をご用意しています。


<div className="path-grid">
  <a className="path-card" href="https://forum.seeedstudio.com/" target="_blank" rel="noopener noreferrer"><strong>フォーラム</strong><span>Seeed フォーラムで製品や技術に関する質問をしましょう。</span></a>
  <a className="path-card" href="https://www.seeedstudio.com/contacts" target="_blank" rel="noopener noreferrer"><strong>メールサポート</strong><span>Seeed Studio のサポートに直接お問い合わせください。</span></a>
  <a className="path-card" href="https://discord.gg/eWkprNDMU7" target="_blank" rel="noopener noreferrer"><strong>Discord</strong><span>Discord の Seeed コミュニティに参加しましょう。</span></a>
  <a className="path-card" href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" target="_blank" rel="noopener noreferrer"><strong>GitHub ディスカッション</strong><span>Wiki の内容やドキュメントの問題について話し合いましょう。</span></a>
</div>


</section>

</div>
