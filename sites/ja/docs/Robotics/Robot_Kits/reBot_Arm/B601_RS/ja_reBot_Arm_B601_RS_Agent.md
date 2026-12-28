---
description: reBot Arm B601-RS で wrc_demo をセットアップし、Mock モードで検証し、視覚モデルとタスクモデルを設定し、オーバーヘッドカメラをキャリブレーションして、ピックアンドプレースのデモを実行します。
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.png
title: B601-RS Agent Claw
keywords:
  - wrc_demo
  - reBot Arm B601-RS
  - ビジュアル把持
  - ビジョン言語モデル
  - Qwen3-VL
  - YOLOE
  - ハンドアイキャリブレーション
  - conda
  - チュートリアル
slug: /wrc_demo_tutorial
last_update:
  date: 2026-11-11
  author: Seeed Studio
translation:
  skip: [zh-CN]
createdAt: '2026-06-15'
updatedAt: '2026-11-11'
url: https://wiki.seeedstudio.com/ja/wrc_demo_tutorial/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm B601-RS エンボディドエージェント設計フレームワーク

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.png" alt="reBot Arm B601-RS" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ購入</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
  <a href="https://github.com/TheMoonAstronaut/wrc/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
  </a>
  <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python version" />
  <img src="https://img.shields.io/badge/Platform-Ubuntu%2022.04+-orange.svg" alt="Supported platform" />
  <img src="https://img.shields.io/badge/Camera-RGB--D-green.svg" alt="RGB-D camera" />
  <img src="https://img.shields.io/badge/Brain-VLM-purple.svg" alt="Vision-language model" />
</p>

<p align="center">
  <strong>自然言語コマンド · ビジュアル把持 · ハンドアイキャリブレーション · ローカルおよびクラウドモデル · MCP 拡張</strong>
</p>

このガイドでは、reBot Arm B601-RS 上で [wrc_demo](https://github.com/TheMoonAstronaut/wrc) を実行する方法を説明します。プロジェクトは自然言語コマンドをロボットスキルに変換し、深度カメラで物体を位置特定し、Pinocchio でアーム姿勢を解きます。キャリブレーションとピックアンドプレースのためにアームを接続する前に、Mock モードでソフトウェアを検証してください。

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent3.PNG" alt="wrc_demo visual grasping demonstration on the reBot Arm B601-RS" />
</p>

## プロジェクトの特徴

- よく使うコマンドは Reflex テンプレートを使います。過去の経験に一致するコマンドは Habit を使います。残りのタスクは設定済みモデルが計画します。
- YOLOE がオープンボキャブラリ検出とインスタンスセグメンテーションを提供します。深度データとハンドアイ外部パラメータにより、アームのベース座標系で物体を位置特定します。
- `SafetyHarness` がストリームされたウェイポイントを検査します。実行ディレクトリにはスキル呼び出しとキーフレームが保存され、検出、計画、実行のトラブルシューティングに使えます。
- スキルランタイム、MCP ゲートウェイ、Mock バックエンドにより、ハードウェアを接続する前にタスクオーケストレーションをテストできます。

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent2.PNG" alt="reBot Arm B601-RS embodied agent demonstration" />
</p>

## 仕様

| 項目 | 構成 |
| --- | --- |
| アーム | reBot Arm B601-RS、6 自由度 + グリッパ、RobStride バス |
| 通信 | SocketCAN、デフォルトインターフェース `can0`、1 Mbps |
| オーバーヘッドカメラ | Orbbec Gemini 2、RealSense D435i、または RealSense D405。固定の eye-to-hand 取り付け |
| 検出器 | デフォルトは YOLOE-26s-seg、MobileCLIP2-B テキストエンコーダを使用 |
| モデルバックエンド | ローカル Qwen3-VL、Anthropic、OpenAI 互換 API、MiniMax、Mock |
| 推奨環境 | Ubuntu 22.04、Python 3.10、`wrc-demo` Conda 環境 |
| ホストリソース | RAM 16 GB 以上、空きディスク 10 GB 以上を推奨。ローカル Qwen3-VL の例では VRAM 8 GB を参考値とします。実際の要件はモデルと推論構成によって異なります。 |

## 材料リスト

| 部品 | 数量 | 用途 |
| --- | --- | --- |
| グリッパ付き reBot Arm B601-RS | 1 | 物体のピックアンドプレース |
| CAN アダプタとケーブル | 1 セット | アームをホストに接続 |
| 48 V 電源アダプタ | 1 | アームへの給電 |
| Orbbec Gemini 2、RealSense D435i、または RealSense D405。USB 3.0 ケーブルと固定マウント付き | 1 セット | オーバーヘッド RGB-D データの取得 |
| ArUco キャリブレーションボード | 1 | ハンドアイキャリブレーションサンプルの収集 |
| Ubuntu ホスト | 1 | 検出、計画、制御の実行 |

Mock 検証にはホストと Conda が必要です。実機を操作する前に、[B601-RS Getting Started ガイド](https://wiki.seeedstudio.com/ja/rebot_b601_rs_getting_started/)に従ってアームを組み立て、モーター ID を設定し、ゼロ位置を設定してください。アームに電源を接続し、その後 CAN アダプタとカメラをホストに接続します。

## 推論パスを選ぶ

推論パスは、タスク計画モデルがどこで動作するかを決めます。どちらのパスでも、YOLOE の実行、深度データの読み取り、アーム制御はホスト上で行います。

| パス | ホスト要件 | デバイス上の物体検出 | タスク計画 |
| --- | --- | --- | --- |
| 1. ローカル推論 | 対応する NVIDIA GPU とドライバ | `detector.device: cuda:0` を使う CUDA 版 PyTorch | Qwen3-VL を実行するローカル vLLM サーバー |
| 2. クラウド推論 | Intel CPU とクラウド API へのアクセス | `detector.device: cpu` を使う CPU 版 PyTorch | 選択したモデルをクラウド API 経由で利用 |

PyTorch のインストール、タスクモデルの設定、デモの起動では同じタブを使ってください。両方のパスは、カメラ SDK、YOLOE の重み、ハンドアイキャリブレーション手順を共有します。

## 環境をセットアップする

### インストールと検証

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### ステップ 1. リポジトリをクローンし、Conda 環境を作成する

Git と [Miniforge](https://conda-forge.org/miniforge/) または別の Conda ディストリビューションをインストールします。クローン後は、残りのコマンドを `wrc` リポジトリのルートから実行してください。新しいターミナルを開いたら、このディレクトリに戻り、環境を有効化します。

```bash
git clone https://github.com/TheMoonAstronaut/wrc.git
cd wrc
conda env create -f environment.yml
conda activate wrc-demo
python --version
command -v wrc-demo
```

Python がバージョン 3.10 を報告し、`wrc-demo` がアクティブな Conda 環境内で解決されることを確認してください。リポジトリの `environment.yml` がプロジェクトとその依存関係をインストールします。次に、推論パスに合わせて PyTorch ビルドをインストールし、検証します。

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### ステップ 2. 推論パスに合わせて PyTorch をインストールする

`wrc-demo` 環境を有効にした状態で、下のタブを選択します。コマンドはビジュアル把持チュートリアルのバージョンを使用しており、同じバージョンの別ビルドを置き換えることができます。

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. ローカル推論（NVIDIA GPU）">

`nvidia-smi` を実行し、ドライバが GPU を認識していることを確認します。この例では CUDA 12.8 ビルドを使います。GPU とドライバに互換性のあるバージョンを選んでください。[PyTorch のリリースバージョン](https://pytorch.org/get-started/previous-versions/)

```bash
nvidia-smi
PYTHONNOUSERSITE=1 python -m pip install \
  'torch==2.9.1+cu128' 'torchvision==0.24.1+cu128' 'torchaudio==2.9.1+cu128' \
  --index-url https://download.pytorch.org/whl/cu128
python -c "import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available()); print(torch.rand(2, 3, device='cuda'))"
```

バージョンが `+cu128` で終わり、CUDA の利用可否が `True` で、コマンドが CUDA テンソルを出力することを確認してください。`configs/demo.yaml` では、既存の `detector` セクション配下の `device` を `cuda:0` に設定します。これにより、YOLOE が使う PyTorch のインストールを検証できます。タスク計画用の vLLM は、後のモデル設定ステップでセットアップします。

:::tip CUDA ライブラリの読み込みに失敗する場合
PyTorch の import で `libcudart.so` が見つからないと報告された場合は、ドライバが wheel と一致しているか確認してください。必要なら、リポジトリの Conda アクティベーションフックをインストールします。

```bash
bash scripts/install_nvidia_libs_hook.sh
conda deactivate
conda activate wrc-demo
python -c "import torch; print(torch.cuda.is_available())"
```
:::

</TabItem>
<TabItem value="cloud" label="2. クラウド推論（CPU + API）">

Intel CPU のみのホストでは、CPU wheel インデックスから PyTorch をインストールします。この構成では YOLOE は CPU 上で動作します。

```bash
PYTHONNOUSERSITE=1 python -m pip install \
  'torch==2.9.1+cpu' 'torchvision==0.24.1+cpu' 'torchaudio==2.9.1+cpu' \
  --index-url https://download.pytorch.org/whl/cpu
python -c "import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available()); print(torch.rand(2, 3))"
```

バージョンが `+cpu` で終わり、CUDA ビルドが `None`、CUDA の利用可否が `False` で、コマンドが CPU テンソルを出力することを確認してください。`configs/demo.yaml` では、`detector` 配下の `device` を `cpu` に設定します。

</TabItem>
</Tabs>

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

#### ステップ 3. Mock モードで検証する

```bash
wrc-demo --camera mock --arm mock --llm mock \
  --task "go home" --no-view --no-serve
```

タスクレポートに `success: True` が表示されることを確認してください。このコマンドは、シミュレートされたカメラ、アーム、モデルを使ってエントリポイントとタスクフローを検証します。リポジトリのキャリブレーションおよび設定テストも実行できます。

```bash
cd ~/wrc
pytest tests/test_extrinsics_loader.py \
       tests/test_hand_eye_compensation_per_camera.py \
       tests/test_demo_yaml_llm_profile.py -q
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

#### ステップ 4. 実機用のシステム依存関係とカメラ依存関係をインストールする

このステップは `wrc` リポジトリのルートから実行します。接続したカメラのタブを選択してください。

<div className="rebot-step-flow rebot-step-flow--substeps">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4.1</span>
<div className="rebot-step-content">

##### 4.1 共通のシステム依存関係をインストールする

```bash
sudo apt update
sudo apt install -y libusb-1.0-0-dev ffmpeg git can-utils
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4.2</span>
<div className="rebot-step-content">

##### 4.2 SDK をインストールし、カメラを設定する

`configs/demo.yaml` で `camera.profile` を設定します。ハンドアイキャリブレーションと実機デモはこの設定を読み取ります。

```yaml
camera:
  profile: orbbec_overhead
```

| 接続したカメラ | `camera.profile` | カメラ設定ファイル |
| --- | --- | --- |
| Orbbec Gemini 2 | `orbbec_overhead` | `configs/cameras/orbbec_overhead.yaml` |
| RealSense D435i | `d435i` | `configs/cameras/d435i.yaml` |
| RealSense D405 | `d405` | `configs/cameras/d405.yaml` |

<Tabs groupId="rebot-agent-camera-sdk" defaultValue="orbbec">
<TabItem value="orbbec" label="Orbbec Gemini 2">

`wrc-demo` 環境にカメラ SDK を個別にインストールします。その後、[Linux 向け Orbbec SDK の手順](https://github.com/orbbec/pyorbbecsdk)に従って udev ルールを設定します。

```bash
PYTHONNOUSERSITE=1 python -m pip install "pyorbbecsdk2>=2.1.1"
```

ルールを設定したら、カメラを抜き差ししてください。

:::tip Orbbec SDK のインストールに失敗する場合
pip が `resolution-too-deep` を報告する場合は、アクティブな Conda 環境で SDK を個別にインストールしているか確認してください。ソースからインストールする手順は [Orbbec Python SDK](https://github.com/orbbec/pyorbbecsdk) を参照してください。
:::

</TabItem>
<TabItem value="realsense" label="RealSense D435i / D405">

`wrc-demo` 環境に `pyrealsense2` をインストールし、USB 3 でカメラを接続します。[RealSense Python SDK](https://pypi.org/project/pyrealsense2/)

```bash
PYTHONNOUSERSITE=1 python -m pip install pyrealsense2
```

理想的な深度範囲は、D405 が 7–50 cm、D435i が 0.3–3 m です。D405 に切り替える場合は、カメラを取り付けた後、キャリブレーションボードと把持対象が範囲内にあることを確認してください。D405 プロファイルのデフォルトは、848 × 480 のカラーおよび深度ストリーム、15 FPS です。[RealSense カメラ仕様](https://www.realsenseai.com/compare-depth-cameras/)

</TabItem>
</Tabs>

プロファイルを保存し、対応する SDK をインストールしたら、`wrc-calib-top --list` を実行します。ハンドアイキャリブレーションに進む前に、一覧にカメラのシリアル番号が含まれていることを確認してください。

</div>
</section>
</div>

</div>
</section>
</div>

## 視覚モデルを準備する

両方の推論パスは、デバイス上の検出に YOLOE を使います。プロジェクトのデフォルトは `models/yoloe-26s-seg.pt` で、クラス名のエンコードに MobileCLIP2-B を使います。`wrc-demo` 環境を有効にした状態で、リポジトリルートから次のコマンドを実行します。初めてテキストクラスを設定すると、Ultralytics は CLIP トークナイザのインストールと、`mobileclip2_b.ts` のカレントディレクトリへのダウンロードを試みます。[Ultralytics のインストール手順](https://docs.ultralytics.com/models/yoloe#installation-and-requirements)

```bash
PYTHONNOUSERSITE=1 python -c "from ultralytics import YOLOE; model = YOLOE('models/yoloe-26s-seg.pt'); model.set_classes(['cube', 'box']); print('YOLOE weights and text encoder OK')"
```

`YOLOE weights and text encoder OK` が表示されたら続行します。この確認は、カメラやアームを接続しなくても実行できます。

:::tip 自動ダウンロードまたはインストールに失敗する場合
リポジトリルートに `mobileclip2_b.ts` がない場合は、次のコマンドで公式リリースからダウンロードします。

```bash
wget -c https://github.com/ultralytics/assets/releases/download/v8.4.0/mobileclip2_b.ts
```

ファイルがすでに `models/` 配下にある場合は、`ln -sf models/mobileclip2_b.ts mobileclip2_b.ts` でシンボリックリンクを作成します。エラーが `clip` モジュールの欠落を報告する場合は、`PYTHONNOUSERSITE=1 python -m pip install git+https://github.com/ultralytics/CLIP.git` を実行します。その後、検証コマンドを再度実行してください。
:::

## タスク計画モデルを設定する

`configs/demo.yaml` の `llm.profile` を設定して、デフォルトのバックエンドを選択します。`configs/llm/` 内のファイル名から `.yaml` 拡張子を除いた名前を使います。

`local_qwen3_vl` プロファイルは、`base_url` をローカル vLLM サーバー `http://127.0.0.1:8080/v1` に向けます。

デフォルトの `kimi_code` プロファイルは、`base_url` を `https://api.kimi.com/coding/v1` に向けます。

```yaml
llm:
  profile: kimi_code
```

- 1 回の実行だけバックエンドを切り替えるには、`wrc-demo` に `--llm` を渡します。例: `--llm local_qwen3_vl`。CLI フラグは `demo.yaml` の `llm.profile` を上書きします。
- 同じバックエンドで別のモデルを使うには、`configs/llm/` 配下のプロファイルで `model` を更新します。クラウドサービスの場合は、プロバイダのモデル ID を入力します。vLLM の場合は、下の `/v1/models` コマンドが返すモデル名を使います。

バックエンドに対応するタブに従ってください。起動スクリプトはローカルパス用に vLLM を開始できます。クラウドパスでは、`wrc-demo` を実行する前に API キーを設定します。両方のパスは、`configs/demo.yaml` の `detector.device` で選択したデバイス上で YOLOE をローカル実行します。

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. ローカル推論（NVIDIA GPU）">

`wrc-demo` 環境を有効にした状態で、ローカル vLLM サーバー用にリポジトリルートから Qwen3-VL の重みをダウンロードします。

```bash
hf download cyankiwi/Qwen3-VL-2B-Instruct-AWQ-4bit \
  --local-dir models/qwen3-vl-2b-awq-4bit
```

別のターミナルを開き、リポジトリルートに移動します。`uv` をインストールし、vLLM 用の別環境を作成して依存関係をインストールします。環境がすでに存在する場合は再利用できます。

```bash
uv venv ~/cosmos3-venv --python 3.13
source ~/cosmos3-venv/bin/activate
uv pip install --torch-backend=auto "vllm>=0.23.0" "transformers>=5.11.0"
```

重みと環境の準備ができたら、実機起動ステップに進みます。

:::tip vLLM を個別に起動して確認する（任意）
モデルサービスを事前に確認する場合、または `wrc-demo --llm local_qwen3_vl` でデモを直接開始する場合は、次のコマンドを実行します。`--bg` オプションは vLLM をバックグラウンドで起動します。

```bash
bash scripts/start_cosmos3_server.sh --bg
bash scripts/start_cosmos3_server.sh --status
curl --fail --silent --show-error http://127.0.0.1:8080/v1/models
```

最後のコマンドがモデル一覧を返すまで待ってから、デモを実行してください。vLLM が別の場所にインストールされている場合は、`VLLM_VENV_BIN` をその環境の `bin` ディレクトリに設定します。デフォルトのサービスログは `/tmp/vllm_cosmos3.log` です。
:::

</TabItem>
<TabItem value="cloud" label="2. クラウド推論（CPU + API）">

クラウドパスはタスク計画に API を使います。ローカル検出には、前のセクションの YOLOE の重みと MobileCLIP2-B を引き続き使います。このパスでは、ローカルの Qwen3-VL の重みと vLLM は任意です。

1. **プロファイルを選ぶ。** プロバイダを選択し、使用する環境変数を確認します。

   | プロファイル | 設定ファイル | API キーの環境変数 |
   | --- | --- | --- |
   | `anthropic` | `configs/llm/anthropic.yaml` | `ANTHROPIC_API_KEY` |
   | `openai` | `configs/llm/openai.yaml` | `OPENAI_API_KEY` |
   | `minimax` | `configs/llm/minimax.yaml` | `MINIMAX_API_KEY` |
   | `kimi_code`（デフォルト） | `configs/llm/kimi_code.yaml` | `KIMI_CODE_API_KEY` |
   | `kimi`（Kimi Open Platform） | `configs/llm/kimi.yaml` | `MOONSHOT_API_KEY` |

   Kimi Code プロファイルは、中国向けエンドポイント `https://api.kimi.com/coding/v1` と `kimi-for-coding` モデルを使い、ローカルの YOLOE 検出結果からタスクを計画します。Kimi Code コンソールで発行されたキーを使ってください。[Kimi Code API のセットアップ](https://www.kimi.com/code/docs/)

2. **API キーを設定する。** WRC リポジトリルートから次のコマンドを実行します。非表示プロンプトで Kimi Code API キーを入力し、Enter を押します。

   ```bash
   bash scripts/setup_kimi_code_key.sh
   ```

   スクリプトはキーをリポジトリルートの `.kimi-code-api-key` に保存します。Git はこのファイルを無視し、権限モードは `600` です。新しいターミナルから同じチェックアウトを起動すると、WRC は保存済みキーを読み込みます。キーを置き換えるには、同じコマンドを再度実行します。表の他のプロバイダについては、デモを起動するターミナルで対応する環境変数を export してください。

3. **Mock モードで検証する。** `wrc-demo` を有効化し、次のコマンドを実行します。別のプロバイダを使う場合は、`--llm kimi_code` のプロファイルを表の名前に置き換えます。

   ```bash
   wrc-demo --camera mock --arm mock --llm kimi_code \
     --task "Survey the workspace and report the objects you find." --no-view --no-serve
   ```

   タスクレポートに `path: llm` と `success: True` が表示されることを確認してください。`go home` のようなよく使うコマンドは Reflex を使うため、起動フローの検証に使えます。

</TabItem>
</Tabs>

## ハンドアイキャリブレーション

Gemini 2、D435i、D405 は同じキャリブレーション手順を使います。ハンドアイキャリブレーションは、カメラからアームのベース座標系への変換を確立します。カメラを交換または移動した後は再キャリブレーションしてください。`wrc-demo` 環境に SciPy がない場合は、`python -m pip install scipy` でインストールします。

### キャリブレーション手順

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### ステップ 1. キャリブレーションボードを準備し、デバイスを接続する

[100 mm の ArUco キャリブレーションボード](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/aruco100x100.pdf)を実寸で印刷します。辞書は `4x4_50`、マーカー ID は 0 を使います。印刷したマーカーの辺の長さをメートル単位で測定し、`--marker-size` に渡します。

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent4.PNG" alt="ArUco calibration board positioned in the overhead camera's field of view" />
</p>

ホストが CAN インターフェースを認識していることを確認します。キットの PCAN-USB アダプタを認識しない場合は、`sudo modprobe peak_usb` を実行します。インターフェース名が `can1` の場合は、コマンドと `sdk/config/rebotarm_rs.yaml` の `channel` の両方を更新します。

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

カメラのモデルとシリアル番号を一覧表示します。

```bash
wrc-calib-top --list
```

下のプレースホルダーをオーバーヘッドカメラのシリアル番号に置き換えます。bind コマンドは、選択したカメラプロファイルにそれを書き込みます。

```bash
wrc-calib-top --bind top --serial YOUR_CAMERA_SERIAL
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### ステップ 2. サンプルを収集し、キャリブレーションを保存する

デフォルトでは、`wrc-calib-top` は選択したカメラプロファイルの `extrinsics.source` に書き込みます。把持デモも同じパスから読み取ります。デフォルトファイルは、Gemini 2 が `data/calibration/hand_eye_top.local.json`、D435i が `data/calibration/hand_eye_d435i.local.json`、D405 が `data/calibration/hand_eye_d405.local.json` です。既存のキャリブレーションを使う場合は、対応するカメラ YAML ファイルの `extrinsics.source` をそれに向けます。

:::warning アームの動作
自動キャリブレーションはアームを動かします。開始前に、ゼロ位置を確認し、カメラマウントとキャリブレーションボードを固定し、アームの可動範囲を空け、停止できる状態にしてください。手動でサンプリングする前に、アームを安全に誘導できることを確認してください。
:::

<Tabs groupId="rebot-agent-calibration-mode" defaultValue="auto">
<TabItem value="auto" label="自動サンプリング">

あらかじめ設定した姿勢でサンプルを自動収集します。`0.10` を測定したマーカー辺の長さに置き換えてください。

```bash
wrc-calib-top --marker-size 0.10 --n 30
```

</TabItem>
<TabItem value="manual" label="手動サンプリング">

アームを一連の姿勢に動かします。マーカーがはっきり見え、安定しているたびに Enter を押してサンプルを取得します。`0.10` を測定したマーカー辺の長さに置き換えてください。

```bash
wrc-calib-top --marker-size 0.10 --manual --n 30
```

</TabItem>
</Tabs>

</div>
</section>
</div>

## ビジュアル把持デモを実行する

下の動画は、Bilibili 上のビジュアル把持デモです。

<div className="video-container">
  <iframe
    width="900"
    height="600"
    src="https://player.bilibili.com/player.html?bvid=BV1aWtz6MEKf&page=1&autoplay=0"
    title="From VLM inference to real-time control on the reBot Arm B601-RS"
    frameBorder="0"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
</div>

### 起動と操作

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### ステップ 1. 実機デモを起動する

:::warning 実機アームの起動と操作
起動前に、CAN インターフェース、カメラ、キャリブレーション設定を確認してください。作業空間から人や障害物を遠ざけてください。アームを安全な姿勢にした状態で、ピックアンドプレースコマンドを送る前にカメラ映像と物体検出を確認します。
:::

コマンドはリポジトリルートから実行します。どちらの起動方法も、ステップ 4.2 で設定した `camera.profile` を使います。

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. ローカル推論（NVIDIA GPU）">

重みをダウンロードし、vLLM をセットアップしたら、次のコマンドを実行します。`WRC_LLM=local_qwen3_vl` はローカルプロファイルを選択します。スクリプトはポート `8080` のモデル API を確認します。応答するサーバーがあれば再利用し、なければ vLLM をバックグラウンドで起動して API を待ってからデモを起動します。

```bash
conda activate wrc-demo
sudo -v
WRC_LLM=local_qwen3_vl bash scripts/start_all.sh --repl --real
```

</TabItem>
<TabItem value="cloud" label="2. クラウド推論（CPU + API）">

リポジトリルートから `wrc-demo` を実行します。Kimi Code は保存済みのプロジェクトキーを自動で読み込みます。別のプロバイダを使う場合は、起動ターミナルでその API キーを export し、`kimi_code` を Mock モードで検証したプロファイルに置き換えます。

```bash
conda activate wrc-demo
wrc-demo --arm rebot_rs \
  --llm kimi_code --interactive --no-view
```

</TabItem>
</Tabs>

**グリッパの挿入深さを調整する**

ジョーが閉じるときに物体の上面にしか触れない場合は、`configs/demo.yaml` の `grasp` 配下にある `insertion_depth_m` の現在値を `0.005`（5 mm）増やします。たとえば現在値が `0.02` なら、`0.025` を試します。この設定は接近方向に沿って把持点を移動し、単位はメートルです。

ファイルを保存し、デモを再起動します。ジョーが物体に接触する位置と、テーブル上のクリアランスを確認してください。把持がまだ高すぎる場合は、一度に 2–3 mm（`0.002`–`0.003` m）ずつ増やし、変更のたびにテストします。

`insertion_depth_m` は、セグメンテーションマスクと深度画像から計画された把持に適用されます。`pregrasp_offset_m` は、プリグラスプ姿勢とグラスプ姿勢の距離を設定します。実行が oriented bounding box（OBB）フォールバックを使う場合は、`grasp.depth_fraction` を増やして把持点をより深くします。

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### ステップ 2. シーンを観察し、タスクを送る

ターミナルに `task>` プロンプトが表示されたらコマンドを入力します。ターミナルが `LIVESTREAM dashboard` の URL を出力した場合は、ブラウザで開いてカメラ映像とタスク状態を確認します。

| コマンド例 | 動作 |
| --- | --- |
| `look around` | 検出された物体を一覧表示する |
| `open the gripper` | グリッパを開く |
| `pick up X and put in Y` | X を持ち上げて Y に入れる。シーン内で検出器が認識できる名前を使う。 |
| `go home` | アームをホーム姿勢に戻す |

タスクレポートの `success`、`path`、`summary` を確認します。個々のスキル呼び出しと実行フレームを調べるには、対応する `runs/` ディレクトリの `trace.jsonl` とキーフレームを開きます。

</div>
</section>
</div>

## トラブルシューティング

| 症状 | 確認すること |
| --- | --- |
| `wrc-demo` コマンドが見つからない | `wrc-demo` 環境を有効化し、`command -v wrc-demo` を実行します。パスが返らない場合は、環境セットアップ時の pip インストールログを確認します。 |
| カメラが見つからない、またはシリアル番号が一致しない | カメラを再接続し、USB 接続と udev ルールを確認します。`wrc-calib-top --list` を実行し、キャリブレーション結果とカメラプロファイルのシリアル番号を比較します。 |
| ArUco 検出が不安定、または残差が大きい | 印刷サイズ、照明、マーカーの鮮明さを確認します。サンプリング姿勢でマーカーが見えることを確認し、有効なサンプルを追加で収集します。 |
| 検出器は物体を見つけるが、把持点がずれている、または IK が失敗する | ハンドアイ外部パラメータ、カメラマウント、深度画像、物体が到達範囲内にあるかを確認します。マウントを動かした後は再キャリブレーションします。 |
| YOLOE がテキストエンコーダを読み込めない | リポジトリルートから起動し、`mobileclip2_b.ts` ファイルまたはシンボリックリンクがあるか確認します。「視覚モデルを準備する」のテキストクラス確認を繰り返します。 |
| クラウドモデルの初期化に失敗する | プロファイルのモデル、サービス URL、API キーを確認します。Kimi Code の場合は、`bash scripts/setup_kimi_code_key.sh` を再度実行してキーを更新します。別のプロバイダの場合は、起動ターミナルの対応する環境変数を確認します。 |
| ローカル推論中に GPU メモリが不足する | YOLOE の `detector.device` を `cpu` に設定して vLLM 用の VRAM を空け、vLLM のログとコンテキスト設定を確認します。 |
| クラウドワークフローが vLLM 起動エラーを報告する | クラウドタブの `wrc-demo --llm` コマンドを実行し、選択したプロファイルの API キーを設定します。 |

## 設定をカスタマイズする

### モデルプロファイルを追加する

OpenAI Chat Completions 互換の別サービスを使う場合は、`configs/llm/openai.yaml` を新しいファイルにコピーし、`type: openai_compat` を維持します。プロバイダの API URL、モデル ID、API キー環境変数を使って `base_url`、`model`、`env_key` を設定します。ツール呼び出しをサポートするモデルを選んでください。モデルがローカルの YOLOE 検出結果だけを必要とする場合は、`supports_vision` を `false` に設定します。ネイティブの Anthropic プロファイル `configs/llm/anthropic.yaml` は `type: anthropic` を使い、`ANTHROPIC_API_KEY` を読み取ります。

新しいプロファイルは Mock カメラと Mock アームで検証します。`custom` を、拡張子を除いた YAML ファイル名に置き換えます。モデルを必要とするコマンドを使い、タスクレポートの実行パスを確認します。

```bash
wrc-demo --camera mock --arm mock --llm custom \
  --task "Survey the workspace and report the objects you find." --no-view --no-serve
```

### 検出とピックアンドプレースを調整する

- シーン内の物体名を `configs/demo.yaml` の `detect_classes` に追加します。`detector.conf` を調整し、検出漏れと誤検出の両方を確認します。
- `grasp` 配下で、プリグラスプオフセット（`pregrasp_offset_m`）、挿入深さ（`insertion_depth_m`）、またはリリース高さ（`release_height_m`）を調整します。一度に 1 つの値だけ変更し、軌道と配置を確認します。
- キャリブレーションが正しく、一貫した並進オフセットが見える場合は、カメラプロファイルの `extrinsics.hand_eye_compensation_m` にある `x`、`y`、`z` を微調整します。値の単位はメートルです。
- `safety` は TCP 作業空間、テーブルクリアランス、関節マージン、知覚タイムアウトを定義します。関節制限を調整するときは、IK の `limit_margin` を安全チェックの `joint_margin` より大きく保ち、先に Mock モードで変更を検証します。

## プロジェクトを拡張する

### スキルを追加する

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### ステップ 1. スキルメソッドを実装する

`src/wrc_demo/skills/runtime.py` の `SkillRuntime` に `skill_<name>()` を実装します。スキルを実行する前に入力を検証し、安全チェック付きのアームインターフェースにアクセスするには `self.arm` を使います。

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### ステップ 2. ツール仕様を登録する

`TOOL_SPECS` でツール名、説明、パラメータ型、必須パラメータを定義します。トレースは `SkillRuntime.execute()` 経由でディスパッチされた呼び出しを記録します。MCP ゲートウェイは、仕様とそのフィルタ規則に基づいてツールを公開します。

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

#### ステップ 3. アームを動かすスキルを登録する

アームを動かすスキルを `_MOTION_SKILLS` に追加すると、動作中はランタイムがワールドモデルの信念更新を一時停止します。よく使うテキストコマンドを `src/wrc_demo/agent/reflex.py` に登録し、スキルへ直接ディスパッチすることもできます。

</div>
</section>
</div>

### 知覚と把持計画を拡張する

- 検出器を追加するには、`src/wrc_demo/perception/detector.py` のインターフェースを実装し、`Detection` インスタンスのリストを返します。`apps/demo.py` の `_make_detector()` に登録します。
- 把持プランナーを追加するには、`src/wrc_demo/grasping/` 配下で `Grasp` 候補を生成し、`SkillRuntime._plan_grasps()` を通じて既存の候補フィルタ、IK、安全チェックに接続します。

## アーキテクチャ概要

| モジュール | 役割 |
| --- | --- |
| `apps/` | CLI、ライブプレビュー、MCP サーバーのエントリポイント |
| `agent/` | Reflex、Habit、LLM オーケストレーション、トレース |
| `perception/`、`memory/` | カメラストリーム、検出、物体位置特定、シーンメモリ |
| `calibration/` | ArUco、カメラ内部パラメータ、Pinocchio 順運動学を使ったハンドアイ外部パラメータの推定 |
| `grasping/` | 把持候補の生成とフィルタ |
| `skills/`、`control/`、`safety/` | スキルのディスパッチ、運動学の求解、軌道ウェイポイントの検査 |

検出器は最新のカメラフレームを使います。ワールドモデルは深度と外部パラメータを使って物体位置を追跡します。プランナーは、カメラ座標系の画像マスク、またはベース座標系の oriented bounding box から候補を生成できます。GraspGen-X が有効でそのサービスが利用可能な場合、プランナーは学習済み候補も含めます。どのパスも同じ `Grasp` データ型を生成します。候補は実行前に、グリッパ幅フィルタ、IK、安全チェックを通過します。

各ピックアンドプレースタスクは、決定パス、スキル呼び出し、キーフレームを記録します。`runs/` 配下のトレースを使い、失敗が位置特定、候補フィルタ、動作実行のどこで起きたかを特定します。

## 参考資料

- [wrc_demo のソースコードとドキュメント](https://github.com/TheMoonAstronaut/wrc)
- [reBot Arm B601-RS Getting Started](https://wiki.seeedstudio.com/ja/rebot_b601_rs_getting_started/)
- [reBot Arm B601-RS Visual Grasping Demo](https://wiki.seeedstudio.com/ja/rebot_arm_b601_rs_grasping_demo/)
