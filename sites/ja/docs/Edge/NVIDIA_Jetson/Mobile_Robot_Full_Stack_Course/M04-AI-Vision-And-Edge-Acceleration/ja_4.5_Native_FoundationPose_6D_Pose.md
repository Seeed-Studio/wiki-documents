---
title: "Jetson ネイティブ NVlabs FoundationPose：RGB-D から 6D 姿勢推定へ"
description: "移動ロボットのフルスタックコース：4.5 ネイティブ NVlabs FoundationPose：RGB-D から 6D 姿勢へ"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_native_foundationpose_d_pose
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 4.5 ネイティブ NVlabs FoundationPose：RGB-D から 6D 姿勢へ

## この章の目標

### コースコードの実行方法

クローンしたコースのソースからこの章を実行します。外部の FoundationPose チェックアウト先には、ご自身のパスを指定してください：

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
export FOUNDATIONPOSE_DIR="$HOME/third_party/FoundationPose"
export PYTHON=python3
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
```

この章では、NVlabs/PyTorch FoundationPose を直接使用し、RGB-D 画像、カメラ内部パラメータ、インスタンスマスク、既知の物体の CAD メッシュから、カメラ座標系における物体の 6D 姿勢を求めます。このコースでは `bev_pose` ROS 2 ラッパーを維持するとともに、再現しやすいスタンドアロン MVP も提供しているため、ROS トピックを接続する前にアルゴリズムを理解できます。

この章を終えると、次のことができるようになります：

- 並進、回転、同次行列、クォータニオンを使って 6D 姿勢を説明する。
- RGB、深度、CameraInfo、インスタンスマスク、CAD メッシュの役割を説明する。
- FoundationPose の最初のフレームにおける `register` による初期化と、その後の `track_one` による追跡を区別する。
- Jetson 上で NVlabs のチェックアウト、重み、CUDA 拡張機能、Mustard のサンプルデータを準備する。
- 最小構成の MVP を実行し、`report.json` と最初および最後のフレームの姿勢画像を確認する。
- `bev_pose` がモデルの結果を `PoseStamped`、`Detection3DArray`、TF としてパブリッシュする仕組みを理解する。

## 1. 6D 姿勢の基礎

剛体の 6D 姿勢は、3 次元の並進と 3 次元の回転で構成されます：

```text
t = (x, y, z)
R = 3×3 rotation matrix
T_cam_obj = [[R, t], [0, 0, 0, 1]]
```

物体座標系の点 `p_obj` は、姿勢変換によってカメラ座標系における位置に変換されます：

```text
p_cam = R · p_obj + t
```

ROS 2 では通常、姿勢を `geometry_msgs/Pose` で表し、回転は `x,y,z,w` の順序のクォータニオンとして格納されます。クォータニオンは有限値で正規化されている必要があり、`q` と `-q` は同じ回転を表します。姿勢メッセージの `header.frame_id` も同様に重要です。カメラ座標系の位置をロボットベースやマニピュレータの計画に使用するには、TF とキャリブレーション済みのカメラ外部パラメータを用いて変換する必要があります。

### バウンディングボックス、セマンティックマスク、インスタンスマスク

| 入力 | 表すもの | FoundationPose における役割 |
| --- | --- | --- |
| バウンディングボックス | 画像内の対象を囲む矩形領域 | 探索領域または初期化の手がかりを提供する |
| セマンティックマスク | 各ピクセルのクラス | 道路、壁、テーブルなどのカテゴリを表す |
| インスタンスマスク | 特定の 1 つの物体に属するピクセル | 対象の深度を抽出し、`register` の `ob_mask` となる |

第 4.3 章の道路のセマンティックマスクを、ルーターやボトルのインスタンスマスクとして直接使用することはできません。対象のインスタンスマスクは 1 つの物体のみを覆い、RGB および深度と同じ解像度と位置合わせを持つ必要があります。

### RGB、深度、CameraInfo の役割

- RGB は、観測画像とレンダリングされたモデルを比較するためのテクスチャと外観を提供します。
- 深度はピクセルごとの距離を提供し、2D 領域を 3D 点として再構成できるようにします。
- `CameraInfo.K` は焦点距離と主点を提供し、ピクセルをカメラ座標系に逆投影する方法を定義します。
- CAD メッシュは物体の形状、表面法線、物理的なスケール、レンダリング可能なモデルを提供します。

深度がなければ、1 つの 2D 領域からスケールと距離を決定することは困難です。内部パラメータがなければ、深度ピクセルをカメラ座標系に正しく変換できません。インスタンスマスクがなければ、背景や隣接する物体が位置合わせを妨げます。

## 2. FoundationPose アルゴリズム

FoundationPose は、幾何学的手法と学習ベースの手法を組み合わせたパイプラインで、物体モデルと現在の観測を統合します。論文ではモデルベースとモデルフリーの両方の入力を扱っています。モデルベースの動作では既知の CAD/メッシュを使用し、モデルフリーの動作では参照画像から物体表現を構築できます。このコースの MVP はモデルベースの方法を採用し、用意された `textured_simple.obj` メッシュを使用します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/foundationpose_paper_pipeline.png" alt="FoundationPose paper Figure 2: pose hypotheses, refinement, scoring, and tracking" /></div>

*図：FoundationPose の統合された推定・追跡パイプライン。出典：[FoundationPose 論文、arXiv 2312.08344](https://arxiv.org/abs/2312.08344) の図 2。最初のフレームは大域的な姿勢候補から開始し、以降のフレームは前の姿勢から開始します。*

### 最初のフレームの `register`

`register` は次の入力を受け取ります：

```text
RGB + aligned depth + camera K + object instance mask + mesh
```

主な手順は次のとおりです：

1. インスタンスマスクと深度から、対象のおおよその 3D 中心を推定します。
2. 正二十面体球上でサンプリングした視点と面内回転に基づいて、姿勢仮説を生成します。
3. 精緻化ネットワークを使用して、レンダリングされたモデルと実際の RGB-D 観測を比較し、並進と回転を反復的に更新します。
4. スコアリングネットワークを使用して姿勢候補を順位付けし、現在のフレームの結果を選択します。

したがって、バウンディングボックスは単なる 2D の手がかりであり、最終出力はメートル単位の距離、スケール、向きを含む `T_cam_obj` です。

### 以降の `track_one`

追跡では、大域的な姿勢グリッド全体から開始することはありません。前のフレームの姿勢を初期値として使用し、局所的な更新に集中します。最初のフレームの位置合わせでは通常、より多くの候補をより多くの精緻化反復で評価しますが、以降の追跡に必要な計算量は少なくなります。コースのスクリプトは `register_ms` と `track_ms` を別々に記録するため、2 つの段階が 1 つのフレームレート値に混在することはありません。

公式インターフェースは [NVlabs の `estimater.py`](https://github.com/NVlabs/FoundationPose/blob/main/estimater.py) と[公式の `run_demo.py`](https://github.com/NVlabs/FoundationPose/blob/main/run_demo.py) で確認できます：

```python
pose = est.register(K=K, rgb=rgb, depth=depth, ob_mask=mask, iteration=5)
pose = est.track_one(rgb=rgb, depth=depth, K=K, iteration=2)
```

### よくある誤差の原因

- 対称な物体は、複数の回転角度で似た外観になることがあります。
- 遮蔽や背景を含むマスクによって、候補の順位付けの信頼性が低下します。
- RGB と深度の位置ずれ、深度の単位の誤り、CameraInfo の不一致は、系統的な 3D オフセットを生じさせます。
- CAD メッシュの単位や向きが実物と一致しない場合、姿勢の向きは妥当に見えても、距離とスケールは全体的に誤ったままになることがあります。

## 3. Jetson MVP 環境

このコースの対象環境は、Jetson AGX Orin 32 GB、JetPack 6.2.1 / L4T R36.4.4、CUDA 12.6、Python 3.10 を搭載した Seeed reComputer Robotics J501 です。NVlabs のチェックアウトは、コースで検証済みのコミットに固定されています：

```text
a1b694b83e633c2cb6115b9063d940a687759392
```

MVP は次の構成を使用します：

```text
$FOUNDATIONPOSE_DIR/
├── demo_data/mustard0/
├── weights/2023-10-28-18-33-37/model_best.pth
├── weights/2024-01-11-20-02-45/model_best.pth
└── mycpp/build/mycpp*.so
```

精緻化モデルとスコアリングモデルは、それぞれの `config.yml` ファイルと `model_best.pth` ファイルを読み込みます。`mycpp` は姿勢候補をクラスタリングし、`nvdiffrast` は GPU ラスタライズを実行し、PyTorch はネットワークとテンソル計算を実行します。

## 4. 最小構成の MVP を実行する

コースのスクリプトは `code/scripts/m4/` にあります。Jetson 上の M4 モジュールのルートから次を実行します：

```bash
cd "$M4_CODE_ROOT"

# Compatibility entry point; forwards to the MVP runner
bash scripts/m4/phase0_foundationpose_verify.sh --frames 8

# Recommended entry point
bash scripts/m4/run_m4_5_native_mvp.sh --frames 8
```

このスクリプトは、デフォルトで NVlabs 公式の記録済み Mustard シーケンスを使用します。`register` を 1 回実行した後、`track_one` を数回呼び出します。出力ディレクトリは次のとおりです：

```text
output/m4/m45_native_mvp/
├── report.json
├── pose_0000.txt
├── pose_0001.txt
├── ...
├── frame_0000_pose.png
├── frame_0007_pose.png
└── debug/
```

`report.json` の重要なフィールドは次のとおりです：

| フィールド | 意味 |
| --- | --- |
| `register_ms` | 最初のフレームにおける大域的な姿勢の初期化時間 |
| `track_ms` | フレームごとの追跡遅延時間 |
| `track_fps` | 平均追跡遅延時間のみから算出した参考レート |
| `first_pose` / `last_pose` | 最初と最後のフレームにおけるカメラから物体への 4×4 変換行列 |

MVP は、アルゴリズムの処理の流れとその結果を、再現可能な一連の手順にまとめています。まず位置合わせで候補がどのように選択されるかを確認し、次に追跡で前の結果がどのように引き継がれるかを確認します。

### Jetson での Mustard 実行結果

JetPack 6.2.1 と CUDA 12.6 を搭載した J501 / AGX Orin 32 GB で、公式の `mustard0` RGB-D シーケンスを 8 フレーム実行した結果は次のとおりです：

| 項目 | 測定結果 |
| --- | --- |
| 最初のフレームの `register` | 11050.90 ms |
| 以降の `track_one` | 89.37～237.11 ms/フレーム、平均約 120.43 ms/フレーム |
| 追跡の参考換算値 | 8.30 FPS。この追跡段階の平均遅延時間のみを表す |
| 出力 | 有限値からなる 8 個の 4×4 姿勢行列、`report.json`、注釈付きの最初と最後のフレーム画像 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose/images/m45_native_mustard_register.png" alt="Mustard first-frame register result" /></div>

*図：公式 Mustard シーケンスの最初のフレームにおける位置合わせ結果。出典：NVlabs FoundationPose の `demo_data/mustard0`。Jetson 上でコースのスクリプトにより生成。*

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose/images/m45_native_mustard_tracking.png" alt="Mustard subsequent tracking result" /></div>

*図：同じシーケンスのフレーム8における追跡結果。初回フレームの位置合わせと後続の追跡のレイテンシは別々に確認してください。8.30 FPSをRGB-Dカメラの処理全体におけるリアルタイムフレームレートと解釈してはいけません。*

このスクリプトは、ユーザーサイトのNumPyがconda環境を上書きしないよう、デフォルトで`PYTHONNOUSERSITE=1`をエクスポートします。JetPack 6.2.1では、CUDA 12.6と現在のPyTorchホイールで利用可能な3×3逆行列のシンボルが異なるため、ランナーはFoundationPoseが使用するカメラおよびクロップ用の3×3行列に対して、ローカルの解析的な逆行列による互換処理を使用します。上流のFoundationPoseチェックアウトは変更されません。

## 5. CADメッシュとスケール

このコースの実際の対象モデルは、GL.iNet GL-SFT1200 OpalのCADモデルに基づいています。元のSTEPファイルの単位はミリメートルです。前処理スクリプトはメッシュをメートル単位にスケーリングし、その出典と寸法を`object.yaml`に記録します。実行時にCADカーネルは不要で、三角形分割済みのOBJまたは`.npz`ファイルを読み込みます。

```bash
python3 scripts/m4/step_to_foundationpose_mesh.py models/m4/pose
bash scripts/m4/preprocess_mesh.sh
```

少なくとも次の項目を確認してください：

1. 頂点配列と法線配列の形状が`(N,3)`であること。
2. 面のインデックスが頂点配列の範囲内に収まっていること。
3. バウンディングボックスの寸法が実物の大きさの桁と一致していること。
4. メッシュのアンテナ、ポート、筐体の軸が実物の座標系と一致していること。

## 6. `bev_pose` ROS 2ラッパー

スタンドアロンのMVPは、ネイティブのFoundationPoseがRGB-Dを入力として受け取り、姿勢を返せるかどうかを検証します。ROS 2ラッパーは、それを移動ロボットの認識グラフにどのように組み込むかを扱います。主なノードの関係は次のとおりです：

```text
RGB ───────────────┐
aligned depth ─────┼─> foundationpose_node ─> PoseStamped
CameraInfo ────────┤                         ├─> Detection3DArray
object instance mask┘                         └─> camera_front → object TF
```

### トピックの仕様

| 方向 | トピック | 型 |
| --- | --- | --- |
| 入力 | `/perception/cameras/front/image` | `sensor_msgs/Image` |
| 入力 | `/perception/cameras/front/depth` | `sensor_msgs/Image`、メートル単位の深度 |
| 入力 | `/perception/cameras/front/camera_info` | `sensor_msgs/CameraInfo` |
| 入力 | `/perception/object_mask` | `sensor_msgs/Image`、単一物体のバイナリマスク |
| 出力 | `/perception/object_pose` | `geometry_msgs/PoseStamped` |
| 出力 | `/perception/object_poses_3d` | `vision_msgs/Detection3DArray` |
| 出力 | `/tf` | `camera_front → object` |

`foundationpose_engine.py`はライフサイクルを`load_object_model`、`register`、`track`に分離します。`foundationpose_node.py`はメッセージの同期、画像変換、内部パラメータの抽出、姿勢の配信を処理します。これにより、すべての処理を1つのコールバックにまとめるのではなく、アルゴリズム、入力検証、ROS通信を個別にテストできます。

## 7. 応用例

| シナリオ | 必要な入力 | 姿勢の役割 |
| --- | --- | --- |
| ロボットによる把持 | RGB-D、対象インスタンスのマスク、CADメッシュ、ハンドアイキャリブレーション | `T_cam_obj`を`T_base_obj`に変換し、把持姿勢を生成する |
| 移動ロボット | 位置合わせ済みの深度、CameraInfo、対象メッシュ | 対象までの距離、向き、ベースとの空間的な関係を特定する |
| AR/MRオーバーレイ | RGB、カメラの内部パラメータ、対象メッシュ | 実物に座標軸や仮想モデルを重ねて表示する |
| 在庫管理と検査 | 対象インスタンスのマスク、参照メッシュ、継続的な追跡 | 存在の有無、姿勢の変化、視点のカバー範囲を検出する |

これら4つの応用例はすべて、正しいRGB-D、信頼できるインスタンスマスク、正しくスケーリングされたモデル、座標キャリブレーションという同じ一連の要素に依存しています。カメラ座標系の姿勢をTFによる変換を省いてロボットのベースで直接使用することはできません。

## 8. 質問と参考資料

1. 後続の追跡では前回の結果を使用できるのに、なぜ初回フレームでは正二十面体球に基づく姿勢仮説が必要なのでしょうか？
2. メートル単位の深度を誤ってミリメートル単位と解釈すると、並進ベクトルはどうなりますか？
3. なぜセマンティックセグメンテーションマップで単一物体のインスタンスマスクを直接置き換えることはできないのでしょうか？
4. `T_base_obj = T_base_cam · T_cam_obj`において、どちらの変換がキャリブレーションから得られ、どちらがFoundationPoseから得られますか？

参考資料：

- [FoundationPose論文、arXiv 2312.08344](https://arxiv.org/abs/2312.08344)
- [NVlabs FoundationPose](https://github.com/NVlabs/FoundationPose)
- [Isaac ROS FoundationPose](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation)
- [FoundationPose公式の`run_demo.py`](https://github.com/NVlabs/FoundationPose/blob/main/run_demo.py)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のコミュニケーションチャネルをご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
