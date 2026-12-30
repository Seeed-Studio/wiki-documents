---
title: "Jetson Isaac ROS FoundationPose：RGB-D から 6D 姿勢へ"
description: "移動ロボットのフルスタックコース：4.4 Isaac ROS FoundationPose：RGB-D から 6D 姿勢へ"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_isaac_ros_foundationpose_acceleration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 4.4 Isaac ROS FoundationPose：RGB-D から 6D 姿勢へ

## この章の目標

### コースコードの開始場所

クローンしたコースのソースにある M4 の `code/` ディレクトリから始めます。Isaac ROS コンテナとモデルアセットは別途設定されており、コースのスクリプトはこのディレクトリから実行します：

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
export ISAAC_ROS_CONTAINER=m4-isaacros-foundationpose
export ISAAC_ROS_HOST_ASSET_ROOT="$HOME/isaac_ros_assets"
export HOST_MODEL_ROOT="$ISAAC_ROS_HOST_ASSET_ROOT/models/foundationpose"
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
```

2D 検出は「画像内のどこに物体があるか」に答え、セマンティックセグメンテーションは「各ピクセルがどのクラスに属するか」に答えます。ロボットによる把持、回避、空間的な位置合わせには、物体の 3D 位置と向きも必要です。この章では NVIDIA Isaac ROS 3.2 の FoundationPose を使って、その流れを説明します：

```text
RGB-D + CameraInfo + target instance mask
    -> pose hypothesis generation
    -> iterative refine network
    -> score network comparison and ranking
    -> vision_msgs/Detection3DArray
```

この章では、論文で説明されている一般的なアルゴリズム、公式 Isaac ROS 実装のエンジニアリングインターフェース、このコースの Jetson ですでに検証された実行結果という、3 種類の根拠を区別します。現在の M4.4 の状態は**部分的**です。公式の FP32/252 Mustard 単一フレームグラフと、別途用意された FP32/42 の適応版はいずれも有効な姿勢を出力しましたが、Orbbec Gemini 2 が接続されていないため、実カメラによる連続追跡、フレームレート、精度は受け入れ基準を満たしたとは認められていません。

### この章を終えると

- 6D 姿勢、カメラ座標、クォータニオン、TF を説明できます。
- 1 つの物体に対する検出ボックス、セマンティックマスク、インスタンスマスクを区別できます。
- FoundationPose のモデルベースとモデルフリーの構成、姿勢の精緻化、候補のスコアリングを説明できます。
- Isaac ROS FoundationPose の入力トピック、出力メッセージ、TensorRT エンジンの設定を読み取れます。
- Jetson で公式の Mustard rosbag を実行し、`valid_pose` が何を証明するのかを正確に説明できます。

### 前提条件とプラットフォーム

- Jetson：Seeed reComputer Robotics J501、AGX Orin 32 GB、JetPack 6.2.1 / L4T R36.4.4。
- ソフトウェア：CUDA 12.6、TensorRT 10.3、ROS 2 Humble、Isaac ROS 3.2。
- 別途用意された `m4-isaacros-foundationpose` コンテナ、NGC Mustard アセット、FoundationPose ONNX モデルが配置済みであること。
- クイックスタートでは記録済みデータを使用するため、カメラは不要です。実際の RGB-D 統合には別の受け入れ基準があります。
- ユニファイドメモリの競合を避けるため、実行前に M4.1、M4.3、または共有 Hub の GPU 推論を停止してください。

## 1. 6D 姿勢によって何が加わるか

### 1.1 検出ボックスから剛体変換へ

剛体の 6D 姿勢は、3D 並進と 3D 回転で構成されます：

```text
t = (x, y, z)       position, normally in metres
R                   orientation of the object frame relative to the camera frame
T_camera_object     the combined 4 x 4 homogeneous transform
```

ROS 2 メッセージでは、回転をクォータニオン `x, y, z, w` として格納するのが一般的です。格納される値は 4 つですが、長さが 1 という制約により、回転の自由度は 3 つになります。姿勢を読み取る際は、次のすべてを確認してください：

1. `header.frame_id` はどの座標フレームを示していますか？
2. 並進の値は有限で、単位はメートルですか？また、`z` はカメラの前方を示していますか？
3. クォータニオンのノルムは 1 に近いですか？

カメラフレームでの位置を、ロボットベースの目標として直接使用することはできません。キャリブレーション済みのカメラ外部パラメータが TF を通じて配信されている場合、把持のためには次の計算も必要です：

```text
T_base_object = T_base_camera * T_camera_object
```

### 1.2 3 種類のマスクを混同しない

| 入力            | 何を示すか                                                | FoundationPose のターゲットマスクとして直接使用できるか？   |
| ---------------- | -------------------------------------------------------------- | ---------------------------------------------------- |
| 2D 検出ボックス | 物体が含まれている可能性のある画像内の矩形             | いいえ。背景や他の物体が含まれる可能性があります      |
| セマンティックマスク    | 各ピクセルが道路や建物などのクラスに属するかどうか | いいえ。同じクラスのインスタンスを区別できません |
| インスタンスマスク    | この 1 つの対象物体に属するピクセル                  | はい。対象の深度と外観を選択します          |

4.3 の道路・シーンのセマンティックマスクは、この章のインスタンスマスクの代わりにはなりません。公式クイックスタートでは、まず物体検出を使用し、対象のボックスを二値の物体マスクに変換します。本番システムでは、より信頼性の高いインスタンスセグメンテーションまたは物体追跡の結果を使用すべきです。

### 1.3 RGB、深度、CameraInfo の役割

- **RGB** は色、テクスチャ、外観の手がかりを提供します。
- **深度**は各有効ピクセルからカメラまでの距離を提供し、3D 並進と形状の復元に役立ちます。
- **CameraInfo** は `fx, fy, cx, cy` などの内部パラメータを提供し、ピクセルとカメラの視線を対応付けます。
- **インスタンスマスク**は深度ピクセルを対象に限定し、背景や近くの物体が位置合わせに混入するのを防ぎます。

したがって、RGB の検出ボックスだけでは、物体の実際の距離と向きを特定できません。カラー画像と深度画像の位置ずれ、深度の単位の誤り、内部パラメータの不一致は、姿勢に系統的なずれを生じさせます。

## 2. FoundationPose の手法

### 2.1 モデルベースとモデルフリー

FoundationPose の論文では、テスト時に 2 種類の物体の事前情報を使用できる、1 つの統合フレームワークが提示されています：

- **モデルベース**：対象のテクスチャ付き CAD メッシュを用意します。Isaac ROS の Mustard の例では、この方法を使用します。
- **モデルフリー**：CAD が利用できない場合、少数の参照ビューを用意し、未知の視点からの RGB-D レンダリングのためにニューラル陰的表現を構築します。

どちらの構成でも、後段の姿勢精緻化モジュールと候補スコアリングモジュールは同じものを使用します。論文における大規模な合成データ、言語を活用したテクスチャ拡張、ニューラル物体フィールドは、モデルが未知の物体に汎化できる理由を説明するものです。この Jetson で学習パイプラインを実行したことを意味するものではありません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/foundationpose_paper_pipeline.png" alt="FoundationPose paper Figure 2: the complete pipeline from data generation and object modeling to pose hypotheses, refinement, and scoring" /></div>

出典：Wen ほか、*FoundationPose：未知の物体に対する統合的な 6D 姿勢推定と追跡*、arXiv:2312.08344、図 2。論文全文：[arXiv HTML](https://arxiv.org/html/2312.08344)。

### 2.2 姿勢仮説の生成

FoundationPose は、1 枚の画像から唯一の姿勢を直接回帰するわけではありません。まず、複数の大域的な姿勢候補を生成します：

1. 検出ボックス内の深度の中央値から並進を初期化します。
2. 物体を中心とする正二十面体球上で視線方向を均一にサンプリングします。
3. 各視線方向に複数の面内回転を加え、姿勢候補を形成します。
4. 各姿勢候補の下でメッシュから比較可能な RGB-D 観測をレンダリングします。

候補を増やすと通常、初期の向きのカバー範囲が広がりますが、スコアエンジンのバッチ形状、メモリ使用量、初回推定時間も増大します。公式グラフは最大 252 個の候補をサポートしており、このプロジェクトには 42 候補の適応版もあります。それぞれに対応するエンジンと設定を使用する必要があります。

### 2.3 精緻化：各候補を反復的に位置合わせする

精緻化モデルは次の両方を観測します：

- 現在の姿勢候補からレンダリングされた対象の RGB-D。
- その姿勢候補に基づいて実際のカメラ画像から切り出された局所領域。

ネットワークは、カメラフレームにおける並進の更新量 `Delta t` と回転の更新量 `Delta R` を予測します。論文ではこの 2 つを分離しています。並進は直接加算し、回転は回転空間で合成することで、「先に回転し、次に並進する」ことによる結合を回避します。更新された姿勢を再びレンダリングして精緻化モデルに入力することで、位置合わせを反復的に改善できます。

### 2.4 スコアリング：1 つの候補を選択する

精緻化された複数の姿勢は、それでも似て見える場合があります。スコアモデルはまず各候補のレンダリング結果を実画像の切り出し領域と比較し、次に候補集合全体に対して階層的な自己注意を適用し、最後に各候補のスコアを出力します。最もスコアの高い候補が最終的な姿勢になります。

そのため、空でない `Detection3DArray` が 1 つ得られても、メッセージ経路が結果を出力したことしか示しません。それだけでは姿勢誤差が小さいことは証明されません。精度評価には、正解データ付きのシーケンスと、ADD/ADD-S や BOP 指標などの評価指標が必要です。

### 2.5 初回フレームの推定と追跡

- **姿勢推定**は、大域的な仮説、精緻化、スコアリングを使用して、初期姿勢が不明な物体を見つけます。
- **追跡**は前回の姿勢から開始し、毎フレーム大域的なグリッド全体を列挙する代わりに、主に精緻化を使用して現在の姿勢を更新します。

そのため、初回フレームの推定は通常、数秒単位または低頻度の処理となる一方、追跡はカメラのフレームレートに近づけることができます。Isaac ROS 3.2 のドキュメントには、追跡が初回検出よりもはるかに高速であることが明記されています。また、公式 README では、Jetson Orin の追跡性能の目安として 120 FPS を超える数値が示されています。これらは公式ベンチマークの条件下での数値であり、この実カメラでの測定値ではありません。

## 3. Isaac ROS のエンジニアリング実装

### 3.1 公式グラフの読み方

Isaac ROS Pose Estimation リポジトリには、FoundationPose、DOPE、CenterPose のパッケージが含まれています。FoundationPose は、GPU で高速化された DNN 推論、TensorRT エンジン、組み合わせ可能な ROS 2 ノードに依存しています。そのグラフは、画像が高速化ノードに入力され、推論結果が後段の処理に渡されるというエンジニアリングパターンを示しています。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/foundationpose_isaac_ros_graph.svg" alt="Isaac ROS FoundationPose input, inference, and output data flow" /></div>

出典：NVIDIA Isaac ROS 3.2 FoundationPose の起動・API 仕様に基づいて描き直したものです。公式資料は [Isaac ROS FoundationPose ドキュメント](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_pose_estimation/isaac_ros_foundationpose/index.html)と[姿勢推定リポジトリ](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation/tree/release-3.2)です。入力、`refine/score`、追跡、`/output` のリマッピングに重点を置いており、実行時のスクリーンショットではありません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/isaac_ros_foundationpose_pipeline.png" alt="Official Isaac ROS FoundationPose pipeline" /></div>

出典：NVIDIA Isaac ROS FoundationPose の公式資料画像。学習とモデリングのセクションでは論文とモデルの背景を説明しています。このデプロイでは公開済みの ONNX モデル、メッシュ、テクスチャ、TensorRT エンジンのみを使用し、Jetson 上で再学習は行いません。

クイックスタートは次のように簡略化できます：

```text
RGB + depth + CameraInfo
        + object detections
        -> bbox-to-mask / instance mask
        -> FoundationPose refine + score
        -> Detection3DArray / pose matrix / TF
```

### 3.2 ROS トピックとメッセージ仕様

FoundationPose ノードの一般的な入出力は次のとおりです：

| 方向 | トピック（ノード内部名）           | 型                                          | 用途                             |
| --------- | ------------------------------------ | --------------------------------------------- | ----------------------------------- |
| 入力     | `pose_estimation/image`              | `sensor_msgs/Image`                           | 補正済みカラー画像               |
| 入力     | `pose_estimation/depth_image`        | `sensor_msgs/Image`                           | 深度画像                         |
| 入力     | `pose_estimation/camera_info`        | `sensor_msgs/CameraInfo`                      | カメラ内部パラメータ                   |
| 入力     | `pose_estimation/segmentation`       | `sensor_msgs/Image`                           | 対象インスタンスのマスク                |
| 出力    | `pose_estimation/output`             | `vision_msgs/Detection3DArray`                | 物体の3D姿勢                      |
| 出力    | `pose_estimation/pose_matrix_output` | `isaac_ros_tensor_list_interfaces/TensorList` | 次フレームの追跡用姿勢行列 |

このプロジェクトの起動ファイルは、これらの内部ポートを `rgb/image_rect_color`、`depth_image`、`rgb/camera_info`、`segmentation`、`output` にリマッピングします。そのため、検証時に確認される絶対トピック名は **`/output`** であり、ドキュメントの例に示されたフルパスではありません。検証プログラムは `/output` を購読し、フレーム ID、検出結果が空でないこと、並進成分が有限であること、深度が正であること、クォータニオンが単位長であることを確認します。

### 3.3 ComposableNode、TensorRT、NITROS

- **ComposableNode**：複数の ROS 2 ノードを1つのコンポーネントコンテナに読み込み、プロセス境界とコピーのオーバーヘッドを削減します。
- **TensorRT エンジン**：ONNX モデルを Jetson で読み込み可能な推論プランに変換します。姿勢の精緻化とスコアリングには別々のエンジンを使用します。
- **NITROS**：GPU やアクセラレータを利用した効率的なメッセージ転送のための Isaac ROS の型とアダプタです。データ移動を削減しますが、誤ったマスク、キャリブレーション、エンジンの形状を修正することはできません。
- **コンテナ**：Isaac ROS、ROS 2、TensorRT、ドライバの依存関係を分離します。コンテナが存在するだけでは、推論の成功は証明されません。

トラブルシューティングではこれらの層を分けて考え、まず入力とフレーム、次にエンジンのビルドとデシリアライズ、最後に解釈可能な ROS 出力を検証してください。

## 4. Jetson へのデプロイと2つのエンジンプロファイル

### 4.1 公式アセットとモデル

Isaac ROS 3.2 のクイックスタートでは、NGC の Mustard アセット、`refine_model.onnx`、`score_model.onnx` をダウンロードし、TensorRT エンジンを生成します。メッシュの原点は物体の中心に置き、カラー画像と深度画像を位置合わせする必要があります。

公式ドキュメントによると、FoundationPose エンジンは FP16 で精度が低下するため、TensorRT 10.3 以降では FP32 で動作します。モデルの変換には少なくとも約 7.5 GB の空き GPU メモリが必要です。他の検出モデルやセグメンテーションモデルが FP16 を使用しているからといって、FoundationPose を自動的に FP16 や INT8 に切り替えないでください。

### 4.2 公式の252候補プロファイル

公式のスコアリングエンジンは動的形状プロファイル `1/1/252` を使用します。これは候補バッチサイズの最小値・最適値・最大値を意味します。この Jetson では、アイドル状態のコンテナ内でのビルドが、ある実行方式に 2190 MB が必要だったのに対し 1405 MB しか利用できず、一度失敗しました。その後、同じ FP32/252 プロファイルをホスト上の TensorRT 10.3 で正常にビルドし、コンテナで最大形状 252 としてデシリアライズできました。

これらの確認により、次のことが証明されます：

- 対象プロファイルでエンジンをビルドできること
- 実行時コンテナが最大候補数のエンジンを読み込めること
- ROS グラフには、別途有効な姿勢の確認が必要であること

### 4.3 42候補への適応

この適応版では、独立した `score_trt_engine_42_fp32.plan`、`foundationpose_42.yaml`、`m4_4_foundationpose_42.launch.py` を使用し、`max_hypothesis: 42` と `fixed_axis_angles: ['z_0']` を設定します。`max_hypothesis` は上限にすぎません。面内角度を制限することで、サンプリングされたグリッドが42候補に収まります。

42候補にするとメモリ使用量と計算量が減りますが、初期姿勢の探索範囲も狭くなります。42候補用エンジンをデフォルトの252候補グラフに接続したり、その合格を公式の252候補構成の合格として報告したりしないでください。

## 5. Jetson で Mustard の例を実行する

### 5.1 公式の単一フレーム受け入れ検証

Jetson 上で `$M4_CODE_ROOT` から次を実行します：

```bash
M44_MODE=official ./scripts/m4/run_m4_4_isaacros_quickstart.sh
```

実行スクリプトはコンテナ、モデル、エンジン、Mustard の rosbag を確認します。公式の252候補エンジンがない場合は、ホストの TensorRT を使ったビルドを試みます。その後、Isaac ROS グラフを起動し、RGB、深度、CameraInfo を各1フレーム含むバッグを繰り返し再生して、`/output` に有効な `Detection3DArray` が出力されるのを待ちます。

### 5.2 42候補適応版のデモ

リソースを制限したプロファイルを比較する場合にのみ、これを実行してください：

```bash
M44_MODE=adapted ./scripts/m4/run_m4_4_isaacros_quickstart.sh
```

エンジン、設定、起動ファイルは1セットとして使用する必要があります。これは独立した適応版のデモであり、公式の252候補の受け入れ検証結果を変更するものではありません。

### 5.3 RViz による可視化

Jetson デスクトップのグラフィカル端末から次を実行します：

```bash
M44_MODE=official ./scripts/m4/run_m4_4_isaacros_visual.sh
```

`valid_pose` の後も、スクリプトはグラフと rosbag を実行し続けます。左側の RViz の Camera パネルには Mustard の RGB 画像が表示され、中央の3Dビューには検出結果が表示されます。このビューは単一フレームのバッグを繰り返し再生しており、ライブカメラではありません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/c32b14ff43a82a78a4aeeffba3451ee29f87111f.gif" alt="FoundationPose input and pose visualization in RViz" /></div>

## 6. 応用事例と技術的な前提条件

| 事例                     | 姿勢の利用方法                                                                                | 追加の前提条件                                              |
| ------------------------ | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| ロボットによる把持         | `T_camera_object` を TF でベースまたはエンドエフェクタのフレームに変換し、把持目標を生成する | 物体メッシュ、インスタンスマスク、カメラ外部パラメータ、グリッパーのキャリブレーション |
| 移動ロボット             | カメラに対する物体の距離と方向を回避、接近、インタラクションに利用する    | 連続した RGB-D、安定した追跡、時刻同期           |
| AR/MR オーバーレイ            | 実物体の3D姿勢に仮想モデルを配置する                                                  | 低遅延、一貫したカメラ内部・外部パラメータとフレーム    |
| 在庫管理と検査 | 物体の位置、向き、姿勢の変化を比較する                                               | 再現性のある視点、遮蔽への対応、品質指標             |

これらの事例には共通の役割分担があります。FoundationPose は物体の姿勢を推定または追跡し、検出、インスタンスマスクの生成、カメラのキャリブレーション、TF、タスクの判断は別のシステムモジュールが担当します。論文でも、外部検出の誤りや欠落が一般的なボトルネックであると指摘されています。

## 7. 受け入れ検証の範囲とトラブルシューティング

| 確認項目                               | 現時点の結論 | 根拠または制限                                                         |
| ----------------------------------- | ------------------ | ------------------------------------------------------------------------------ |
| 公式 FP32/252 スコアリングエンジン      | 合格             | ホストの TensorRT 10.3 でビルドし、コンテナで最大形状 252 としてデシリアライズ  |
| 公式 Mustard 単一フレームグラフ | 合格             | `/output` に空でない `Detection3DArray` が出力され、検証プログラムが `valid_pose` を返した       |
| FP32/42 適応版グラフ            | 別途合格  | 独立したエンジン、設定、起動ファイルを使用し、有効な姿勢を確認                      |
| 公式 AGX Orin ベンチマーク         | 約 1.54 FPS     | 公式 Isaac ROS 3.2 release-3.2 の 720p ベンチマークであり、新たなローカル測定ではない |
| 実カメラによる連続追跡 | 未検証       | Orbbec Gemini 2 は接続されておらず、現在のバッグには1フレームしかない                |
| 実環境での精度                   | 未検証       | 正解データ付きの実環境 RGB-D シーケンスがないため、ADD/ADD-S は報告しない          |

よくある問題：

- **出力がない場合：** バッグの再生、入力パブリッシャー、マスクと CameraInfo の同期、エンジンと設定の組み合わせを確認してください。
- **メモリ不足によるビルド失敗：** コンテナービルダーの失敗と、ホストプロファイルのビルド成功を区別してください。42候補のエンジンを252候補のエンジンに改名してはいけません。
- **姿勢のずれ：** メッシュの原点、深度の単位、RGB-Dの位置合わせ、CameraInfo、TFの外部パラメーターを確認してください。
- **RVizにグリッドしか表示されない：** 可視化ランナーを使用し、`valid_pose`の後に確認してください。グラフィカルなDISPLAYのない通常のSSHセッションではウィンドウを開けません。
- **GPUが使用中：** ランナーのガードを回避するのではなく、GPUを使用しているM4.1、M4.3、またはHubのタスクを停止してください。

### 理解度の確認

1. 検出ボックスもセマンティックマスクも、なぜインスタンスマスクの代わりにならないのでしょうか？
2. 42候補のエンジンをデフォルトの252候補のグラフに接続できないのはなぜですか？
3. 単一フレームの`valid_pose`では、ライブカメラのフレームレートを証明できないのはなぜですか？
4. 把持の際に、カメラ座標系の姿勢をロボットのベース座標系に変換する必要があるのはなぜですか？

回答：(1) どちらも、この1つの物体に対応するピクセルの集合を確実に特定できないためです。(2) エンジンの動的形状の最大値がグラフの候補数と一致せず、42候補への適応では角度のカバー範囲も制限されるためです。(3) 単一フレームのbagには連続した時系列データがなく、実際のカメラによる取得コストも含まれないためです。(4) ロボットの制御には、カメラ座標系で表された数値ではなく、ベース座標系またはエンドエフェクター座標系の目標が必要なためです。

### 参考資料と画像の出典

- [FoundationPose論文（arXiv:2312.08344）](https://arxiv.org/html/2312.08344)
- [NVIDIA Isaac ROS 3.2 FoundationPoseドキュメント](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_pose_estimation/isaac_ros_foundationpose/index.html)
- [NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation release-3.2](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation/tree/release-3.2)
- [NVlabs/FoundationPose](https://github.com/NVlabs/FoundationPose)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
