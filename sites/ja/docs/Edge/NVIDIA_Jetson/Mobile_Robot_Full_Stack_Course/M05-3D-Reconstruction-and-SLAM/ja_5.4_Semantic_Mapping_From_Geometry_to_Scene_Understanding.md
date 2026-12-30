---
title: "モバイルロボットのシーン理解向け Jetson セマンティックマッピング"
description: "移動ロボットのフルスタックコース：5.4 セマンティックマッピング：幾何空間からシーン理解へ"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_mapping_geometry_scene_understanding
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 5.4 セマンティックマッピング：幾何空間からシーン理解へ

> **ハードウェア環境**：reComputer J501（AGX Orin 32GB）、L4T 36.4.4 / JetPack 6.2.1
> **ソフトウェアスタック**：ROS 2 Humble、OpenCV 4.10（CUDA）、PCL / Open3D、TensorRT 10.x、RViz2

これまでのレッスンでは、どこが占有され、どこを通行でき、どこに障害物があるかを示す幾何マップを取得できました。しかし、ロボットはまだ世界を理解できません。「あの障害物の塊が椅子なのかドアなのか」も分からず、「会議室がどこにあるか」はなおさら分かりません。このレッスンでは、M4 の物体検出とセマンティックセグメンテーションを 3D マップに結び付け、物体のカテゴリと空間位置を持つセマンティックマップを作成します。これにより、ロボットはそこに何かがあることだけでなく、それが何であるか、通行できるか、記憶する価値があるかも分かるようになります。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-semantic-map-dataflow.jpg" alt="Semantic map system data flow: M4's three outputs (detections / tracks / semantic mask) and the depth image feed into the semantic_map node, which outputs three layers: static, drivable and dynamic" /></div>

## 1. このレッスンでできるようになること

- 幾何マップとセマンティックマップの違い、およびセマンティックレイヤーが幾何レイヤーを置き換えるのではなく、その上に重ねられる理由を説明する；
- 2D セマンティックラベル（検出ボックス、セグメンテーションマスク）を深度データと組み合わせて 3D マップ座標に投影する；
- セマンティックマップの 3 つの粒度であるセマンティック点群、物体レベルのマップ、空間セマンティックランドマークと、それぞれが対象とする後続タスクを区別する；
- 静的物体、動的物体、走行可能領域を 3 つの独立したレイヤーで表現し、動的対象による長期マップの汚染を防ぐ；
- AI による認識と 3D マップを融合したセマンティックマップを作成し、RViz2 で重ねて表示する。

## 2. ハードウェアとソフトウェアのチェックリスト

**ハードウェア：** J501（MAXN モード）、RGB-D 深度カメラ（Orbbec Gemini 2、M2.2/5.2/5.3 で接続および D2C アライメント済み）、LiDAR（M3.1）、移動シャーシ。

**ソフトウェア：**

- M4 の出力（3 チャンネル）：`/perception/detections`（YOLO、`vision_msgs/Detection2DArray`）、`/perception/tracks`（ByteTrack、`id` 付き）、`/perception/semantic_mask`（19 クラス、uint8）+ `/perception/drivable_mask`（0/255 の走行可能候補）；
- 3D マップ：5.3 の Nvblox 3D 幾何マップ（メッシュ / ESDF / 占有グリッド）；
- 投影ツール：Open3D / PCL、`tf2`、`cv_bridge`；
- 作業ディレクトリは `/home/seeed/workspace/ros2_bev` とし、セマンティックノードは `ros2_ws/src/semantic_map/` に配置します。

## 3. 前提条件

- M4.1：物体検出パイプラインが動作し、`/perception/detections` が継続的に配信されている；
- M4.2：複数物体追跡が動作し、`/perception/tracks` が継続的に配信され、各ボックスに安定した `id` が付いている；
- M4.3：セマンティックセグメンテーションの両方の出力が動作している。`/perception/semantic_mask`（Cityscapes の 19 クラス、uint8、0～18）と `/perception/drivable_mask`（`drivable_class_ids` から導出された走行可能候補マスク）；
- M2.2：深度カメラとカラー画像が D2C アライメント（位置合わせ）されている。深度画像とカラー画像の解像度が同じで、`camera_info` が一致している。16UC1 の深度はミリメートル単位で読み取られるため、1000 で割る必要がある；
- M3.3：カメラ→LiDAR→シャーシの外部パラメータが既知である；
- 5.3：Nvblox 3D 幾何マップが動作し、TF ツリー（map→odom→base_link→camera_link）が連続している。

---

## 4. はじめに：幾何マップとセマンティックマップの違い

### 4.1 幾何マップは「通れるか？」に答え、セマンティックマップは「何か？」に答える

| 観点 | 幾何マップ（5.3） | セマンティックマップ（このレッスン） |
|-|-|-|
| データ | グリッドの占有確率、点群座標 | 座標 + カテゴリラベル + 信頼度 + （物体の）ID |
| 典型的な質問 | 「ここを通れるか？」 | 「あれはドアか壁か？テーブルはどこか？」 |
| 後続タスク | 経路計画、コストマップ | 物体検索、空間位置の問い合わせ |
| 更新頻度 | 長期的な静的レイヤー、変化は緩やか | 静的レイヤーは緩やかに変化 + 動的レイヤーはリアルタイム |

重要なポイント：**セマンティックマップは別のマップではなく、幾何マップに重ねられたセマンティックレイヤーです。** 幾何レイヤーは通行可能性を、セマンティックレイヤーは「何であるか」を扱います。両レイヤーは同じ座標系を共有し、TF によって位置合わせされます。

### 4.2 2D セマンティックラベルを 3D 空間に配置する仕組み

AI による認識結果は画像座標系で得られます。YOLO はピクセル単位のボックスを、セグメンテーションはピクセル単位のマスクを出力します。マップに取り込むには、3 段階の投影が必要です：

1. **深度を取得する**：マスクまたはボックス内の各ピクセル (u, v) について、深度画像からその点までの距離 d を読み取ります；
2. **カメラ座標系に逆投影する**：カメラの内部パラメータを使ってピクセルを 3D 点に復元します：$X_c = (u - c_x) \cdot d / f_x$。Y と Z も同様です；
3. **TF でマップに変換する**：点を `camera_link → base_link → odom → map` の順にマップ座標系へ変換し、対応するグリッドまたは点群に配置します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-2d-to-3d-projection.jpg" alt="Projection pipeline from 2D pixels to 3D map grids: read depth d → back-project to the camera frame with camera intrinsics → land on the map grid via TF" /></div>

完全な逆投影には 4 つの内部パラメータ（`camera_info` から取得。M2.2 のキャリブレーションで取得済み）が必要です：`fx, fy, cx, cy`。深度画像上の深度値 `d`（メートル単位）を持つ有効な各ピクセル `(u, v)` について：

$$\begin{bmatrix} x_c \\ y_c \\ z_c \end{bmatrix} = \begin{bmatrix} (u - c_x)\,d / f_x \\ (v - c_y)\,d / f_y \\ d \end{bmatrix}$$

次に TF を使ってカメラ座標系の点をマップに変換します：$p_{map} = T_{map}^{camera} \cdot [x_c,\, y_c,\, z_c,\, 1]^\top$。ここで `T` は `tf2` を使って実行時に取得します。実用上のポイントは 3 つあります：

- 深度 `d` はミリメートル単位の 16UC1 の読み取り値であり、まず `d / 1000.0` でメートルに変換する必要があります。そうしないと点がカメラの近くに集中します；
- `d <= 0` のピクセルやカメラの測定範囲外のピクセルはそのままスキップします（Gemini 2 の公称範囲は 0.15～10 m、理想範囲は 0.2～5 m。屋内では保守的な 0.4～10 m の範囲が一般的に使われます）；
- マスクと深度画像は解像度と主点が同じでなければなりません。異なる場合は、まず `cv_bridge` + `image_proc` を使って位置合わせします。

このパイプラインで最も問題になりやすいのは、数学ではなく**位置合わせ**です。マスクと深度画像の解像度が同じか、タイムスタンプが同じフレームのものか、カメラの外部パラメータが最新かを確認します。いずれかの段階で位置がずれると、ラベル全体がずれます。トラブルシューティングを参照してください。

### 4.3 3 つの後続タスクに対応する 3 つのセマンティック粒度

| 粒度 | 内容 | 用途 |
|-|-|-|
| **セマンティック点群** | 各点にカテゴリラベルが付く（地面は緑、障害物は赤、人は黄） | 可視化、走行可能領域の分析 |
| **物体レベルのマップ** | 各物体を 1 件のレコードで表す：ID、カテゴリ、3D 位置／バウンディングボックス、信頼度 | 物体検索、把持位置の特定 |
| **空間セマンティックランドマーク** | 持続的に存在する物体（ドア、テーブル、家電）を名前付きランドマークとして登録 | 名前やカテゴリによる位置の問い合わせ、高レベルのタスク指示の支援 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-semantic-granularity.png" alt="Comparison of three semantic granularities: left is a semantic point cloud (colored by category), middle is an object-level map (3D bounding boxes), right is spatial semantic landmarks (topological nodes)" /></div>

### 4.4 静的物体、動的物体、走行可能領域を 3 つのレイヤーで表現する

- **静的物体**（壁、ドア、テーブル、椅子、家電）：多数のフレームにわたって安定して現れ、長期セマンティックマップに書き込まれます；
- **動的物体**（歩行者、移動中のカート）：リアルタイムレイヤーで扱い、**静的マップには決して書き込みません**。そうしないと、人によってマップが「汚染」され、次回のマッピング時にゴーストが多数発生します；
- **走行可能領域**：M4.3 の `/perception/drivable_mask`（走行可能候補。デフォルトでは道路クラスのみ）を直接使用し、マップのナビゲーション可能レイヤーに投影します。これは「走行可能候補」であり、**衝突しないことを意味しない**点に注意してください。5.3 の幾何障害物レイヤーと重ね合わせて初めて、実際に通行可能かどうかが分かります。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-three-layer-map.png" alt="Three-layer semantic map overlay: the bottom layer is the geometric Occupancy Grid, the middle layer is static semantic objects (table/door/obstacle), the top layer is dynamic pedestrians (yellow dashed outlines)" /></div>

**一言でまとめると：** 幾何レイヤーは「通れるか」を、セマンティックレイヤーは「何か」を扱います。動的対象は常にリアルタイムレイヤーで扱い、静的マップには持続的に存在する物体だけを保持します。

---

## 5. ハンズオン：認識からセマンティックマップへ

近日公開...


## 参考資料

1. [ROS 2 TF2 座標変換ドキュメント](https://index.ros.org/p/tf2/)
2. [ROS 2 cv_bridge：画像と OpenCV の変換](https://index.ros.org/p/cv_bridge/)
3. [ROS 2 message_filters：時刻同期（ApproximateTimeSynchronizer）](https://index.ros.org/p/message_filters/)
4. [vision_msgs：Detection2DArray などのメッセージ定義](https://index.ros.org/p/vision_msgs/)
5. [Orbbec ROS 2 Driver（Gemini 2 のドライバーとトピック）](https://github.com/orbbec/OrbbecSDK_ROS2)
6. [Cityscapes データセット：セマンティックセグメンテーションの 19 クラスのラベル定義](https://www.cityscapes-dataset.com/)
7. [PCL 点群ライブラリ](https://pointclouds.org/) / [Open3D](https://www.open3d.org/)
8. [NVIDIA Isaac ROS Nvblox：5.3 で使用した入力元の 3D 幾何マップ](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/index.html)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
