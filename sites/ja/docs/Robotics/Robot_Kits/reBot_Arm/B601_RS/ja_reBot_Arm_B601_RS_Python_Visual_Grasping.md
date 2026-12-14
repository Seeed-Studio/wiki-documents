---
description: Orbbec Gemini 336 と YOLOE を使用して、reBot Arm B601-RS で卓上の視覚把持を設定します。OBB による把持をプレビューし、ハンドアイキャリブレーションを実行して、必要に応じて AnyGrasp または GraspNet-Baseline バックエンドでアームを動作させます。
title: reBot-RS マルチバックエンド視覚把持
sidebar_label: reBot-RS マルチバックエンド視覚把持
keywords:
  - reBot Arm B601-RS
  - RGB-D
  - YOLOE
  - OBB
  - AnyGrasp
  - GraspNet
  - ハンドアイキャリブレーション
slug: /rebot_arm_b601_rs_python_visual_grasping
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/obb.gif
sku: 100019336
last_update:
  date: 2026-11-24
  author: LiJie
translation:
  skip: [zh-CN]
createdAt: '2026-11-23'
updatedAt: '2026-11-25'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_rs_python_visual_grasping/
---

import '/src/css/rebot-wiki-style.css';
import GraspingTabs from '@site/src/components/robotics/RebotGraspingTabs';
import GraspingDemoVideo from '@site/src/components/robotics/GraspingDemoVideo';
import styles from '@site/src/components/robotics/rebot-grasping-demo.module.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" width={800} height={586} style={{ height: 'auto' }} />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true" />
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
    </svg>
  </a>
</div>

<p className="text--center">
  <img src="https://img.shields.io/badge/Camera-Gemini%20336-teal.svg" alt="Orbbec Gemini 336 RGB-D camera" />{' '}
  <img src="https://img.shields.io/badge/Python-3.10-blue.svg" alt="Python 3.10" />{' '}
  <img src="https://img.shields.io/badge/Version-v0.1.0-brightgreen.svg" alt="Version v0.1.0" />{' '}
  <img src="https://img.shields.io/badge/Platform-Ubuntu%20x86--64-orange.svg" alt="Ubuntu x86-64" />
</p>

<p className="text--center"><strong>AnyGrasp · GraspNet · OBB · ハンドアイキャリブレーション · YOLOE</strong></p>

このチュートリアルでは、reBot Arm B601-RS のエンドエフェクタに取り付けた Orbbec Gemini 336 を使用して、卓上の物体を識別して把持します。YOLOE はテキストラベルを使用して物体をセグメント化します。把持バックエンドは、対象物の輪郭と深度データから把持姿勢を推定します。ハンドアイキャリブレーション後、ソフトウェアは候補をロボットのベース座標系に変換し、作業空間の制限と逆運動学（IK）を確認します。

まず、フィルタリングされた有向バウンディングボックス（OBB）バックエンドで把持候補をプレビューします。次に、カメラをキャリブレーションし、アームで把持を試します。AnyGrasp または GraspNet-Baseline を使用すると、点群から6自由度の把持姿勢を推定できます。ROS 2 のピックアンドプレースのワークフローについては、[B601-RS 視覚把持デモ](https://wiki.seeedstudio.com/ja/rebot_arm_b601_rs_grasping_demo/)の ROS 2 方式を参照してください。

## ハードウェアとホストを準備する

- **ロボットアーム。** reBot Arm B601-RS、グリッパー、適切な電源、設定済みの USB-CAN アダプターを用意します。まず、組み立て、ゼロ位置の設定、基本的な通信確認を完了してください。[B601-RS クイックスタート](https://wiki.seeedstudio.com/ja/rebot_b601_rs_getting_started/)
- **カメラ。** Orbbec Gemini 336、USB 3.0 データケーブル、エンドエフェクタ用カメラマウントを使用します。このプロジェクトでは、Orbbec Gemini 2、RealSense D405、RealSense D435i 用のドライバーも提供しています。カメラまたはマウントを交換した後は、カメラの視野を再確認し、ハンドアイキャリブレーションをやり直してください。[カメラ SDK のセットアップ](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/sdk_setup.md#cameras)
- **ホスト。** グラフィカルデスクトップ、Git、curl を備えた Ubuntu x86-64 マシンを使用します。スクリプトは Python 3.10 を使用する `rebot` という名前の Conda 環境を作成します。AnyGrasp と GraspNet-Baseline には、互換性のある NVIDIA GPU とドライバーが必要です。
- **テスト用の物体とキャリブレーションボード。** バナナまたは設定済みのクラスリストにある別の物体を用意します。ハンドアイキャリブレーション用に、ArUco キャリブレーションボードを作業面に固定します。[100 mm ArUco ボードをダウンロード（PDF）](https://raw.githubusercontent.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/main/examples/hand_eye/boards/aruco_100mm.pdf)

## 1. 環境と SDK をセットアップする

Ubuntu のターミナルからプロジェクトをクローンします。以降のコマンドはリポジトリのルートから実行してください。

```bash
git clone https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping.git
cd Rebot-Arm-B601-Visual-Grasping
```

`config/default.yaml` を開き、デバイスに合わせて `camera.type` を設定します。Gemini 336 のデフォルト設定は `orbbec_gemini336`、640 × 480、30 FPS です。同じモデルのカメラが複数ある場合は `camera.serial` を設定します。対応するドライバーがインストールされるように、セットアップスクリプトを実行する前にモデルを選択してください。

**自動セットアップまたは手動セットアップのいずれかを選択してください。** 自動セットアップでは、CPU での OBB カメラプレビューからすべての把持バックエンドまで、必要なものをインストールできます。依存関係をコンポーネントごとにインストールするには、手動セットアップを選択してください。

<div className={styles.page}>
<GraspingTabs defaultValue="automatic" queryString="grasping-setup">

<TabItem value="automatic" label="自動セットアップ">

<h3 id="option-a--automatic-setup">オプション A — 自動セットアップ</h3>

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>依存関係を確認してインストールする</h4>

以下のコマンドセットを1つ選択します。初期チェック、セットアップスクリプト、インストール後のチェックを順に実行してください。初期チェックで依存関係の不足が報告された場合は、セットアップコマンドに進みます。セットアップ中はカメラとアームを取り外してもかまいません。

**OBB カメラプレビューのみを使用する場合**は、CPU を使用できます。環境をインストールして有効化した後、セクション2に進んでください。

```bash
bash scripts/check_env.sh --backend obb
bash scripts/setup_env.sh --backend obb
bash scripts/check_env.sh --backend obb
```

**アームで OBB 把持を行う場合**は、`--robot` を追加して B601 制御 SDK をインストールし、確認します。OBB は CPU で実行できます。

```bash
bash scripts/check_env.sh --backend obb --robot
bash scripts/setup_env.sh --backend obb --robot
bash scripts/check_env.sh --backend obb --robot
```

**すべてのバックエンドと B601 制御 SDK をインストールする場合**は、互換性のある NVIDIA GPU とドライバーを使用します。これらのコマンドを実行する前に `nvidia-smi -L` を実行し、ホストが GPU を検出していることを確認してください。セットアップスクリプトは必要な CUDA オペレーターをビルドします。

```bash
bash scripts/check_env.sh
bash scripts/setup_env.sh
bash scripts/check_env.sh
```

- **単一の点群バックエンドをインストールする。** セットアップコマンドとチェックコマンドで `--backend anygrasp` または `--backend graspnet` を使用します。アームで把持する予定がある場合は `--robot` を追加します。GraspNet の重みのダウンロードに失敗した場合は、セットアップコマンドに `--checkpoint-file /path/to/checkpoint-rs.tar` を追加し、パスをローカルコピーのパスに置き換えてください。
- **変更内容を確認する。** スクリプトは不足しているコンポーネントをインストールし、既存の Git SDK を再利用します。依存関係のバージョン、Conda ビルド、SDK ブランチを切り替える前に、変更内容を表示して確認を求めます。`y` を入力して確定してください。Enter キーを押す、`n` を入力する、または非対話的に実行すると、これらの変更はスキップされます。`----` の下に適用された変更が表示されます。
- **結果を確認する。** `----` の下にある概要を確認します。終了コード `3` は、`[MANUAL]` 項目のみが残っていることを意味します。AnyGrasp の場合は、以下の説明に従ってライセンスと重みを設定してください。アームで把持する場合は、セクション3でハンドアイ行列を生成します。セットアップに必要なファイルを用意した後、同じオプションでチェックを再実行してください。

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>環境を有効化する</h4>

スクリプトが Miniforge をインストールした場合は、まず現在のターミナルで `source ~/miniforge3/etc/profile.d/conda.sh` を実行します。次に、環境を有効化します。

```bash
conda activate rebot
```

</div>
</div>

</div>

</TabItem>

<TabItem value="manual" label="手動セットアップ">

<h3 id="option-b--manual-setup">オプション B — 手動セットアップ</h3>

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

#### 環境を作成して PyTorch をインストールする

Conda が使用可能なターミナルで以下のコマンドを実行します。`environment.yml` ファイルには、B601 用に Python 3.10、バージョン2未満の NumPy、Pinocchio 3.9.0 が指定されています。すでに `rebot` 環境がある場合は、それを有効化し、環境ファイルと照らし合わせて依存関係を確認してください。

```bash
conda env create -f environment.yml
conda activate rebot
```

<Tabs defaultValue="cuda">

<TabItem value="cuda" label="NVIDIA GPU">

すべてのバックエンドを使用する場合、または AnyGrasp や GraspNet を実行する場合は、PyTorch の GPU ビルドをインストールします。このプロジェクトでは、CUDA 12.1 を使用した PyTorch 2.5.1 の動作を確認しています。チェック結果には `12.1` と `True` が表示されるはずです。

```bash
python -m pip install 'torch==2.5.1+cu121' 'torchvision==0.20.1+cu121' 'torchaudio==2.5.1+cu121' \
  --index-url https://download.pytorch.org/whl/cu121
python -c 'import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available())'
```

</TabItem>

<TabItem value="cpu" label="CPU">

CPU のみのシステムで OBB を使用する場合は、PyTorch の CPU ビルドをインストールします。

```bash
python -m pip install -r requirements-pytorch.txt --index-url https://download.pytorch.org/whl/cpu
```

</TabItem>

</Tabs>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

#### カメラドライバー、YOLOE、B601 SDK をインストールする

Orbbec Gemini 336 の場合は `python -m pip install 'pyorbbecsdk2==2.0.18'` を実行します。RealSense D405 または D435i の場合は `python -m pip install 'pyrealsense2>=2.54'` を実行します。カメラメーカーの指示に従って USB アクセスを設定してください。[カメラ SDK のセットアップ](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/sdk_setup.md#cameras)

```bash
python -m pip install -e '.[obb,yolo,visualization]' scipy
python -m pip install 'git+https://github.com/ultralytics/CLIP.git@7ffa84b3bfa40c42ecc1c77147a855e69cb2dd40'
mkdir -p models
curl -fL --retry 3 -o models/yoloe-26s-seg.pt \
  https://github.com/ultralytics/assets/releases/download/v8.4.0/yoloe-26s-seg.pt
curl -fL --retry 3 -o mobileclip2_b.ts \
  https://github.com/ultralytics/assets/releases/download/v8.4.0/mobileclip2_b.ts
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git sdk/reBotArm_control_py
python -m pip install 'motorbridge==0.6.0' 'meshcat>=0.3.2' 'matplotlib>=3.10'
```

アームで使用するバックエンドが OBB のみの場合は、`bash scripts/check_env.sh --backend obb --robot` を実行して依存関係を確認し、セクション 2 に進みます。ハンドアイ行列はセクション 3 で生成します。

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

#### AnyGrasp と GraspNet 用の CUDA ツールチェーンをセットアップする

有効な `rebot` 環境に、CUDA 12.1 と互換性のあるコンパイラとツールチェーンをインストールします。続行する前に、`nvcc --version` に `release 12.1` と表示されることを確認してください。

```bash
conda install --override-channels -c conda-forge 'gcc_linux-64=12' 'gxx_linux-64=12'
conda install --override-channels -c nvidia/label/cuda-12.1.1 -c conda-forge 'cuda-toolkit=12.1'
conda activate rebot
export CUDA_HOME="$CONDA_PREFIX"
export PATH="$CUDA_HOME/bin:$PATH"
export MAX_JOBS=2
nvcc --version
python -m pip install wheel ninja
python -m pip install 'transforms3d>=0.4.2' \
  'graspnetAPI @ git+https://github.com/graspnet/graspnetAPI.git@eb57dd2092d8dbe05312a29c3d0c22f3226efbfc'
```

**AnyGrasp。** SDK とその PointNet2 拡張機能をインストールし、OpenBLAS を使用して MinkowskiEngine をビルドします。[AnyGrasp のライセンスと重み](#AnyGrasp-のライセンスと重み)に従って、必要なファイルを配置します。

```bash
git clone https://github.com/graspnet/anygrasp_sdk.git sdk/anygrasp_sdk
git clone --branch cuda-12-1 https://github.com/chenxi-wang/MinkowskiEngine.git sdk/MinkowskiEngine-cuda-12-1
conda install --override-channels -c conda-forge 'openblas>=0.3.30,<0.4' 'numpy<2'
python -c 'import ctypes, sys; ctypes.CDLL(sys.prefix + "/lib/libopenblas.so")'
python -m pip install --no-build-isolation --no-deps ./sdk/anygrasp_sdk/pointnet2
(
  cd sdk/MinkowskiEngine-cuda-12-1 &&
  python setup.py bdist_wheel --force_cuda --blas=openblas \
    --blas_include_dirs="$CONDA_PREFIX/include" --blas_library_dirs="$CONDA_PREFIX/lib" &&
  python -m pip install --no-deps dist/*.whl
)
```

**GraspNet-Baseline。** GraspNet-Baseline SDK の別々のサブディレクトリに PointNet2 と kNN の拡張機能をインストールします。これにより、AnyGrasp と GraspNet は同じ `rebot` 環境でそれぞれの PointNet2 ビルドを使用できます。RealSense の事前学習済み重みをダウンロードし、`sdk/graspnet-baseline/checkpoints/checkpoint-rs.tar` に保存します。[公式 GraspNet-Baseline 事前学習済み重み](https://github.com/graspnet/graspnet-baseline#training-and-testing)

```bash
git clone https://github.com/graspnet/graspnet-baseline.git sdk/graspnet-baseline
baseline="$PWD/sdk/graspnet-baseline"
python -m pip install --no-build-isolation --no-deps --upgrade --target "$baseline/pointnet2" "$baseline/pointnet2"
touch "$baseline/pointnet2/pointnet2/__init__.py"
python -m pip install --no-build-isolation --no-deps --upgrade --target "$baseline/knn" "$baseline/knn"
mkdir -p "$baseline/checkpoints"
```

手動セットアップをすべて完了したら、`bash scripts/check_env.sh` を実行します。一部のバックエンドのみをセットアップした場合は、`--backend obb`、`--backend anygrasp`、または `--backend graspnet` を使用して、該当する依存関係を確認します。アームも確認するには `--robot` を追加します。[プロジェクトの手動セットアップガイド](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/README.md#2-manual-environment-and-sdk-setup)

</div>
</div>

</div>

</TabItem>

</GraspingTabs>
</div>

### AnyGrasp のライセンスと重み

AnyGrasp を使用するには、公式ライセンスと検出用の重みを入手し、`bash scripts/anygrasp_license.sh` で設定します。この手順は自動セットアップと手動セットアップの両方に適用されます。引数なしでスクリプトを実行すると、対話型メニューが開きます。

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>マシンの特徴 ID を取得する</h4>

推論を実行するマシンで、運用時に使用するネットワークインターフェースを使用します。`1` を選択して `feature_id` を取得し、それを使用してライセンスと対応する重みを申請します。[公式 AnyGrasp ライセンス登録](https://github.com/graspnet/anygrasp_sdk/tree/main/license_registration)

```bash
bash scripts/anygrasp_license.sh 1
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>ライセンスと重みをインストールする</h4>

公式ライセンスの ZIP ファイルまたは展開済みのライセンスディレクトリを、`checkpoint_detection.tar` と同じ配布ディレクトリに配置します。`2` を選択して両方をインストールします。`/path/to/delivery` を配布ディレクトリのパスに置き換えてください。

```bash
bash scripts/anygrasp_license.sh 2 "/path/to/delivery"
```

スクリプトは公式 SDK を使用してライセンスを検証し、重みを読み取れることを確認します。その後、`config/backends/anygrasp.yaml` に従ってファイルをインストールします。

**デフォルトのファイル配置場所。** ライセンスファイルは `license/`、検出用の重み `checkpoint_detection.tar` は `log/` にあります。

```text
sdk/anygrasp_sdk/grasp_detection/
├── gsnet.so
├── license/
│   ├── licenseCfg.json
│   ├── *.lic
│   ├── *.public_key
│   └── *.signature
└── log/
    └── checkpoint_detection.tar
```

必要に応じて、環境セットアップスクリプトとオプション `2` は、有効な Python 環境と互換性のあるバージョンの `gsnet.so` を `license/` の隣に配置します。

**フィルタリング済みバックエンドが別の SDK または重みのパスを使用する場合**は、以下のコマンドを使用します。スクリプトは `config/backends/anygrasp_filtered.yaml` に従ってファイルをインストールします。

```bash
bash scripts/anygrasp_license.sh --backend anygrasp_filtered 2 "/path/to/delivery"
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>インストールを確認する</h4>

`----` の下に表示されるライセンスと重みの状態を確認します。`[PARTIAL]` と終了コード `3` は、ライセンスの準備ができているものの、検出用の重みがまだないことを意味します。重みを入手したら、`checkpoint_detection.tar` のパスをオプション `2` に直接渡します。スクリプトが `[ERROR]` を報告した場合は、マシン ID の不一致や重みを読み取れないなど、報告された原因を確認します。AnyGrasp の環境チェックを再実行します。

```bash
bash scripts/check_env.sh --backend anygrasp
```

チェックに合格したら、セクション 5 の AnyGrasp カメラプレビューを使用して、モデルの読み込みと推論を確認します。

</div>
</div>

</div>

## 2. カメラフレームと把持候補をプレビューする

サンプルを起動する前に `conda activate rebot` を実行します。サンプルは `scripts/run_python.sh` を使用して、その環境の Python を実行します。デフォルトでは、ランチャーは `rebot` を継承された `PYTHONPATH`、`LD_LIBRARY_PATH`、ユーザーサイトの Python パッケージから分離し、ROS Humble やその他の環境の依存関係が読み込まれないようにします。[Python ランチャー](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/sdk_setup.md#python-launcher)

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>RGB-D フレームを記録する</h4>

カメラを接続してフレームを記録します。コマンドによって `.npz` ファイルが書き出されます。

```bash
bash examples/rgbd_capture/run.sh --output "outputs/rgbd/frame-$(date +%s%N).npz"
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>フィルタリング済み OBB プレビューを開く</h4>

対象物を画像の中央に置き、フィルタリング済み OBB プレビューを開きます。サンプルのデフォルトは `yellow banana` です。`--target-class` を使用して、設定済みリストから別のクラスを選択します。このコマンドはカメラにのみ接続します。

```bash
bash examples/obb_filtered/run.sh
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>把持候補を比較する</h4>

画像ウィンドウで **G** を押してスナップショットを保存し、同じフレームの未処理の候補とフィルタリング済みの候補を比較します。マスクが対象物を覆っていること、およびフィルタリング済みの把持中心とグリッパーの開閉軸が対象物に適していることを確認します。終了するには **Q** または **Esc** を押します。セグメンテーションや点群の品質を確認するには、`bash examples/camera_check/run.sh --target-class "yellow banana"` を実行します。[フィルタリング済み OBB の詳細](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/obb_filtered.md)

</div>
</div>

</div>

## 3. ハンドアイキャリブレーションを実行する

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>キャリブレーションボードを準備する</h4>

`aruco_100mm.pdf` をダウンロードし、倍率 100% で印刷します。黒い正方形の一辺の長さを測定します。`config/default.yaml` で、`calibration.aruco.marker_length_m` にその長さをメートル単位で設定します。デフォルトの長さは `0.100` m、マーカー ID は `0` です。カメラが複数の姿勢からボードを確認できるように、作業面にボードを固定します。[100 mm ArUco ボードをダウンロード（PDF）](https://raw.githubusercontent.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/main/examples/hand_eye/boards/aruco_100mm.pdf)

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>マーカーの検出を確認する</h4>

カメラでマーカーを確認します。ターミナルには、10 フレームのうち設定されたマーカーが検出されたフレーム数が表示されます。検出が安定しない場合は、照明、距離、またはボードの角度を調整します。

```bash
bash examples/hand_eye/run.sh --check-marker
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>アームの接続を確認する</h4>

`sdk/reBotArm_control_py/config/rebotarm.yaml` で、`hardware_yaml: rebotarm_rs.yaml` が設定されていることを確認します。そのハードウェアプロファイルの CAN インターフェースと運動学モデルを確認します。例の `can0` を、設定したインターフェース名に置き換えます。[B601-RS 制御 SDK と CAN の設定](https://wiki.seeedstudio.com/ja/rebot_arm_b601_rs_pinocchio_meshcat/)

```bash
ip -details link show can0
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">
    <h4>自動キャリブレーションを実行する</h4>

:::warning
自動キャリブレーションでは、アームがあらかじめ設定された軌道に沿って動きます。ベースを固定し、動作範囲全体から障害物を取り除き、カメラケーブルに十分なたるみを持たせてください。必要に応じてアクチュエータの電源を切れるようにしておいてください。再キャリブレーションの前に、既存の `hand_eye.npz` をバックアップできます。
:::

自動キャリブレーションを開始します。プログラムは、エンドエフェクタの姿勢とカメラで観測されたマーカーの姿勢を対応付けます。サンプルを収集した後、カメラからエンドエフェクタへの固定変換を求めます。

```bash
bash examples/hand_eye/run.sh
```

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/Cal.gif" alt="reBot Arm B601-RS automatic hand-eye calibration demo" width={1138} height={640} loading="lazy" style={{ height: 'auto' }} />
</div>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">
    <h4>キャリブレーション結果を確認する</h4>

今回の実行について、ターミナルに `[OK] Saved to .../hand_eye.npz` と表示されていることを確認します。スクリプトが有効なサンプル数を15未満と報告した場合は、より多くの姿勢からマーカーが見えるようにボードの位置や照明を調整し、キャリブレーションを再実行します。

Gemini 336 のキャリブレーションファイルは `config/calibration/orbbec_gemini336/hand_eye.npz` です。他のカメラでは、`config/calibration/` 以下の対応するモデルディレクトリに出力されます。`config/default.yaml` で `calibration.hand_eye_path` を確認します。相対パスは `config/` を基準に解決されます。次に、アームの依存関係とキャリブレーションファイルを確認します。

```bash
bash scripts/check_env.sh --backend obb --robot
```

</div>
</div>

</div>

## 4. フィルタリングされた OBB 把持を実行する

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>対象物とアームの設定を確認する</h4>

プレビューで対象物が安定して検出されることを確認します。`robot.ready_pose`、グリッパーの向き、作業空間の制限を確認します。グリッパーを変更した場合は、`planning.T_grasp_tcp` も確認します。

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>把持を実行する</h4>

:::warning
`--execute` はアームを有効にし、起動時に待機姿勢へ移動させます。**G** を押すと把持が始まります。コマンドを実行する前に、動作範囲に人、ケーブル、障害物がないことを確認してください。
:::

```bash
bash examples/obb_filtered/run.sh --execute --target-class "yellow banana"
```

アームが待機姿勢で停止するまで待ちます。画像ウィンドウで **G** を押すと、現在のシーンを撮影し、フィルタリングされた把持候補の中からチェックに合格したものを選択します。対象物または実行可能な候補が見つからない場合、プログラムは把持をスキップします。**Q** または **Esc** を押すとセッションを終了します。

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/obb.gif" alt="reBot Arm B601-RS filtered OBB grasp demo" loading="lazy" style={{ height: 'auto' }} />
</div>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>結果を確認する</h4>

ターミナルに表示された実行ディレクトリを開きます。`result/snapshot-NNN/` ディレクトリには、撮影された `frame.npz`、把持候補と計画を含む `result.json`、フィルタリング前後の結果を示す `comparison.png` と `comparison.json` が含まれます。把持の試行が始まると、プログラムは `execution.json` も書き出します。`object_held` フィールドには、コントローラーが報告した把持状態が記録されます。

</div>
</div>

</div>

## 5. 点群把持バックエンドを試す

<div className={styles.page}>
<GraspingTabs defaultValue="anygrasp" queryString="grasping-backend">

<TabItem value="anygrasp" label="AnyGrasp">

<h3 id="anygrasp">AnyGrasp</h3>

セクション1の環境設定を完了し、[AnyGrasp のライセンスと重み](#AnyGrasp-ライセンスと重み)のファイルを配置したら、カメラプレビューを開始します。

```bash
bash examples/anygrasp_filtered/run.sh --target-class "yellow banana"
```

画像ウィンドウで **G** を押すと、スナップショットが保存されます。左側のパネルには参照用の未処理の点群が、右側のパネルにはフィルタリング後の結果が表示されます。デフォルトのクラス順は `pen`、`orange`、`yellow banana` です。画像ウィンドウで **1**、**2**、**3** を押すとクラスを切り替えられます。候補を確認したら、**Q** または **Esc** を押してプレビューを終了します。

プレビューとハンドアイキャリブレーションを確認したら、アームの依存関係を確認します。

```bash
bash scripts/check_env.sh --backend anygrasp --robot
```

:::warning
把持コマンドはアームを有効にし、起動時に待機姿勢へ移動させます。実行する前に、動作範囲から人、ケーブル、障害物を取り除いてください。
:::

チェックに合格したら、次のコマンドを実行してアームによる把持を開始します。

```bash
bash examples/anygrasp_filtered/run.sh --target-class "yellow banana" --execute
```

アームが待機姿勢で停止するまで待ちます。画像ウィンドウで **G** を押すと、新しいフレームを撮影し、右側のパネルに表示された候補のうち、作業空間と IK のチェックに合格したものを実行します。**Q** または **Esc** を押すとセッションを終了します。[フィルタリングされた AnyGrasp の詳細](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/examples/anygrasp_filtered/README.md)

<div className="rebot-power-gallery">
  <figure className={`rebot-power-gallery-item ${styles.demoFrame}`}>
    <GraspingDemoVideo src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/anygrasp-arm-demo.mp4" poster="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/anygrasp-arm-poster.webp" label="AnyGrasp robotic arm grasping demo" />
  </figure>
  <figure className={`rebot-power-gallery-item ${styles.demoFrame}`}>
    <GraspingDemoVideo src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/anygrasp-software-demo.mp4" poster="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/anygrasp-software-poster.webp" label="AnyGrasp software and point cloud demo" />
  </figure>
</div>

</TabItem>

<TabItem value="graspnet" label="GraspNet-Baseline">

<h3 id="graspnet-baseline">GraspNet-Baseline</h3>

セクション1で GraspNet-Baseline の環境と重みを設定したら、依存関係を確認してカメラプレビューを開きます。

```bash
bash scripts/check_env.sh --backend graspnet
bash examples/graspnet_camera/run.sh
```

カメラウィンドウで **G** または **Space** を押して候補を生成し、点群ウィンドウで確認します。**R** を押すとライブ映像を再開します。候補を確認したら、**Q** または **Esc** を押してプレビューを終了します。

セクション3のハンドアイキャリブレーションとアームの接続確認を完了し、GraspNet による把持の依存関係を確認します。

```bash
bash scripts/check_env.sh --backend graspnet --robot
```

:::warning
把持コマンドは、`--dry-run` を指定した場合でもアームを有効にし、起動時に待機姿勢へ移動させます。実行する前に、動作範囲から人、ケーブル、障害物を取り除いてください。
:::

チェックに合格したら、次のコマンドを実行してアームによる把持を開始します。

```bash
bash examples/graspnet_grasp/run.sh --target-class "yellow banana"
```

アームが待機姿勢で停止するまで待ちます。画像ウィンドウで **G** または **Space** を押すと、推論を実行し、到達可能な把持を実行します。**Q** または **Esc** を押すとセッションを終了し、アームをホームポジションに戻します。[GraspNet アームの使用例](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/examples/graspnet_grasp/README.md)

</TabItem>

</GraspingTabs>
</div>

## トラブルシューティング

- **カメラで撮影できない。** `camera.type`、シリアル番号、USB の権限を確認します。カメラが選択した解像度とフレームレートに対応していることを確認し、セクション2の撮影コマンドを再実行します。
- **G を押してもアームが動かない。**
  - **フィルタリングされた OBB または AnyGrasp。** コマンドに `--execute` が含まれていることを確認します。`result.json` とターミナルのログを確認し、検出器が対象物を検出できなかったか、点群が品質チェックに不合格だったか、候補が作業空間の外にあったか、または IK の解が見つからなかったかを調べます。
  - **GraspNet-Baseline。** `examples/graspnet_grasp/run.sh` を実行していることを確認します。`--dry-run` を指定すると、プログラムは把持動作をスキップします。ターミナルで、ハンドアイキャリブレーションが存在しないか無効であること、または到達可能な候補がないことを示すメッセージを確認します。
- **画像では候補が正しく見えるが、把持位置がずれている。** カメラの取り付け位置が動いていないか、ハンドアイ行列が現在のカメラのものか、`planning.T_grasp_tcp` が現在のグリッパーに合っているかを確認します。接近方向のずれを確認したら、フィルタリングを行うバックエンドで `--insertion-depth-mm` を使用し、その実行における追加の挿入距離をミリメートル単位で上書きします。フィルタリングされた OBB のデフォルトは 0 mm、フィルタリングされた AnyGrasp のデフォルトは 5 mm です。調整するたびに、候補とグリッパーとテーブルの間の隙間を確認します。
- **環境チェックで `[MANUAL]` と表示される。** 終了コード `3` は、AnyGrasp のライセンス、検出用の重み、ハンドアイ行列など、残りの項目を手動で用意する必要があることを意味します。ファイルを追加し、同じ引数でチェックを再実行します。[環境と SDK のトラブルシューティング](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/sdk_setup.md)
- **古いスクリプトが見つからない。** 各サンプルは、そのディレクトリ内の `run.sh` ファイルで起動します。互換性のための起動スクリプトは `scripts/legacy/` 以下にあり、例えば `bash scripts/legacy/anygrasp.sh` で実行できます。`bash scripts/run_python.sh -m rebot_grasp --help` を実行すると、プロジェクトの CLI オプションを確認できます。

エントリーポイントと座標規約の完全な一覧については、[サンプル一覧](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/examples/README.md)と[プロジェクトアーキテクチャ](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/architecture.md)を参照してください。
