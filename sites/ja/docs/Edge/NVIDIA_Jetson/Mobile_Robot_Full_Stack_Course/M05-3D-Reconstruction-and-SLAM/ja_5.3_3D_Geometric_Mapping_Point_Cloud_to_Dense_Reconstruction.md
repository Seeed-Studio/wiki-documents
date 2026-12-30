---
title: "Jetson の 3D 幾何マッピング：点群から密な再構成へ"
description: "移動ロボットのフルスタックコース：5.3 3D幾何マッピング：点群から高密度再構成まで"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_d_geometric_mapping_point_cloud
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHubリポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 5.3 3D幾何マッピング：点群から高密度再構成まで

前のレッスンでは、RTAB-Mapを使用してRGB-D SLAMを実装し、ロボットの動きの推定、ループ閉じ込み、グローバルマップの最適化を行いました。しかし、自律ナビゲーションやロボットアームによる操作には、自分の位置を知るだけでは不十分です。ロボットは、**どの空間が障害物によって占有されているか、障害物までの距離はどれくらいか、そしてこの情報を動作計画にどう活用するか**も理解する必要があります。そのためには、RGB-Dカメラで取得した深度データとSLAMが提供する姿勢情報を組み合わせ、環境の幾何構造と障害物までの距離を表す3Dマップを構築する必要があります。

このレッスンでは、3D点群から始めて、**ボクセル、TSDF、ESDF、メッシュ**の基礎を順に紹介し、**Isaac ROS Nvblox**を使用してJetson上でGPUによる高速化を活用した3Dマッピングを実装します。

---

## 1. SLAMマップから3D幾何マップへ

**SLAMマップ：** 最適化された軌跡を含むRTAB-Mapのマップの例です。ロボットの姿勢とマップのグローバルな整合性に重点を置いています。

**3D幾何マップ：** RVizでNvbloxの3D表面と距離場を可視化した例です。環境の形状と障害物までの距離に重点を置いています。

先に学んだSLAMシステムは主に自己位置推定とマップの整合性の問題を解決します。一方、このレッスンの幾何マッピングでは、環境内の物体の形状と空間分布をさらに記述します。両者の関係は次のようにまとめられます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-rgbd-to-3d-map-pipeline.png" alt="The complete pipeline from an RGB-D camera to a 3D geometric map: SLAM pose + depth fusion → TSDF → Mesh / ESDF" /></div>

このパイプラインでは、RTAB-Mapが空間内の姿勢を提供し、Nvbloxが深度データと姿勢から幾何マップを構築します。両者は互いに代替するものではなく、それぞれ異なる役割を担います。

---

## 2. 3D空間マップの主要な表現方法

### 2.1 疎な点群と密な点群

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-sparse-vs-dense-pointcloud.png" alt="Comparison of sparse and dense point clouds: differences in density, coverage and geometric detail" /></div>

点群は最も直感的な3D幾何表現です。各点には通常XYZ座標が含まれ、RGB色情報が含まれる場合もあります。

| | 疎な点群 | 密な点群 |
|-|-|-|
| データソース | 画像の特徴点 | 多数の有効な深度ピクセル |
| 点の密度 | 低い | 高い |
| 主な用途 | SLAMの自己位置推定と特徴点マッチング | 3D空間の再構成 |
| 幾何学的な詳細 | 不完全 | 比較的豊富 |

例えば、640×480の深度画像には307,200ピクセルが含まれます。すべてのピクセルに有効な深度がある場合、理論上は最大約30万7千個の3D点を逆投影できます。しかし、点群自体は離散的な座標の集合にすぎません。ロボットが効率的に衝突判定や障害物までの距離計算を行うには、より構造化された空間表現が必要です。

### 2.2 ボクセル：3D空間を小さな立方体に分割する

> 図：3D空間のボクセル化の例。空間は多数の小さな立方体に離散化され、各ボクセルに局所的なマップ情報を保持できます。

ボクセルはピクセルの3D版と考えることができます。2D画像がピクセルで構成されるのに対し、3Dボクセルマップは体積を持つ小さな立方体で構成されます。各ボクセルには、占有状態、距離、色、または意味情報を記録できます。ボクセルの解像度は、マップの幾何学的な詳細とリソース消費量の両方を決定します。ボクセルの解像度が高くなると、理論上のデータ量は急速に増加します。そのため、マップの精度とJetson GPUの計算リソースのバランスを取る必要があります。

### 2.3 3つの主要なマップ：占有、TSDF、ESDF

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-occupancy-tsdf-esdf.png" alt="Comparison of three map representations: Occupancy, TSDF and ESDF" /></div>

**占有グリッド：障害物はどこにあるか？**

各グリッドセルまたはボクセルに、空き、占有、未知のいずれかの状態を記録します。空間を通行できるかどうかの判断に適しています。

**TSDF：物体の表面はどこにあるか？**

TSDF（切り詰め符号付き距離場）は、主に物体表面付近の符号付き距離を記述し、複数の深度観測を統合します。上図では、黒い破線が物体の表面を表し、周囲のグリッドセルは符号付き距離値を使って表面の両側の空間を表現しています。

**ESDF：障害物までの距離はどれくらいか？**

ESDF（ユークリッド符号付き距離場）は、空間内のある位置から最も近い障害物の表面までのユークリッド距離を記述します。

TSDFとESDFの主な違い：TSDFの距離は主に物体表面周辺の有限の切り詰め領域内で表現されるため、表面の再構成に適しています。一方、ESDFは空間内の位置から最も近い障害物までの距離に重点を置くため、安全距離の照会や動作計画に適しています。

### 2.4 メッシュ：3D空間を連続した表面として復元する

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-mesh-reconstruction.png" alt="Nvblox 3D space reconstruction result: the Mesh surface extracted from TSDF" /></div>

*画像出典：https://forums.developer.nvidia.com/t/isaac-ros-nvblox-2-1-with-live-realsense-camera/346703*

上で紹介したTSDFとESDFは、どちらもボクセルベースの距離場表現です。しかし、部屋全体を3Dで画面に表示したい場合、ボクセルを表示するだけでは通常、最も直感的な方法とはいえません。そこで、TSDFからさらにメッシュ（三角形メッシュ）を抽出できます。

一般的な表面抽出アルゴリズムにマーチングキューブ法があります。周囲のボクセルの距離値から表面のゼロ交差位置を求め、三角形を構築します。これにより、ロボットはより直感的な3D幾何表面モデルを取得できます。

---

## 3. Isaac ROS Nvblox：Jetson上でのGPUによる高速3Dマッピング

前のセクションでは、点群、ボクセル、TSDF、ESDF、メッシュなどの3Dマップ表現について学びました。このうち、TSDFは深度観測を統合して物体の表面を再構成でき、ESDFはさらにロボットと障害物の間の距離情報を提供できます。では、これらの理論を実際のロボットシステムにどのように適用するのでしょうか？

M5.2では、RTAB-Mapを使ってリアルタイムのカメラ姿勢を取得しました。次に、RGB-Dカメラで取得した深度画像を組み合わせることで、異なる視点からの空間観測を1つの3Dマップに統合できます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-core-workflow.png" alt="Isaac ROS Nvblox core workflow: perception → SLAM/localization → GPU 3D geometric mapping → outputs" /></div>

このプロセスを実装するために、このレッスンではNVIDIA Isaac ROS Nvbloxを使用します。Jetson GPUを活用して深度データの統合、TSDFマップの更新、メッシュの再構成、ESDFの計算を高速化し、ロボットの軌跡推定からリアルタイムの3D空間マッピングまでを実現できます。

### 3.1 Nvbloxの主要なワークフロー

Isaac ROS Nvbloxは、NVIDIAが提供する3D再構成とロボットの空間マップ計算のためのコンポーネントです。深度画像、カメラの内部パラメータ、姿勢情報を受け取り、GPUで3Dマップを更新し、メッシュの可視化とESDF距離マップの両方を提供します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-warehouse-mapping.png" alt="Nvblox 3D mapping result: warehouse environment reconstruction, color image and depth mask image" /></div>

前のレッスンのRTAB-Mapとの関係：RTAB-Mapはループ閉じ込みによって過去の軌跡を修正できますが、Nvbloxがリアルタイムで逐次統合を行う際、修正後の過去の姿勢から統合済みのTSDFマップを自動的に再構築することはありません。そのため、以下の実験では、まず連続した`odom`座標フレームをNvbloxのマッピングフレームとして使用し、リアルタイムの局所的な3D再構成を検証します。大規模なグローバルマップの再統合と長期的な維持管理は、今後の研究課題とします。

---

## 4. 実践：Nvbloxによるリアルタイム3Dメッシュ再構成

### 4.1 基本環境の確認

まず、JetsonホストでROS 2とRTAB-Mapが利用可能であることを確認します。

```bash
source /opt/ros/humble/setup.bash

echo $ROS_DISTRO
ros2 pkg prefix rtabmap_launch
ros2 pkg prefix rtabmap_odom
ros2 pkg prefix orbbec_camera
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-ros2-env-check.png" alt="Checking the ROS 2 and RTAB-Map package paths in a terminal" /></div>

すべてのパッケージが見つかれば、環境は後続の実験の要件を満たしています。見つからない場合は、前述の内容を参照してソフトウェアの実行環境を設定してください。

### 4.2 Isaac ROS Nvblox のインストール

Jetson デバイス上にワークスペースを準備します：

```bash
mkdir -p ~/workspaces/isaac_ros-dev/src
cd ~/workspaces/isaac_ros-dev/src

git clone -b release-3.2 https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common.git
cd ~/workspaces/isaac_ros-dev
./src/isaac_ros_common/scripts/run_dev.sh
```

> Jetson デバイスに Docker がインストールされていない場合は、[初心者向けガイド](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.7-Docker/README.md)を参照して Docker をインストールしてください。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-isaac-ros-container.png" alt="Isaac ROS development container creation: image pull and container startup logs" /></div>

コンテナ内に Nvblox をインストールします：

```bash
source /opt/ros/humble/setup.bash
sudo apt update
sudo apt install -y ros-humble-isaac-ros-nvblox
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-pkg-prefix.png" alt="Querying the Nvblox package path inside the container" /></div>

### 4.3 カメラと SLAM の起動

この段階では、4 つのターミナルを使用して次の実行構成を作ります：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-four-terminal-architecture.png" alt="Four-terminal runtime structure: the Gemini 2 camera and RTAB-Map SLAM feed the Nvblox container, which outputs RViz / Mesh / ESDF" /></div>

**ターミナル 1：Orbbec Gemini 2 を起動**

Jetson ホスト上で実行します：

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch orbbec_camera gemini2.launch.py \
    enable_color:=true \
    enable_depth:=true \
    depth_registration:=true \
    align_mode:=HW \
    enable_frame_sync:=true \
    depth_colorizer_mode:=none \
    enable_point_cloud:=false \
    enable_ir:=false
```

カメラデータを確認します：

```bash
ros2 topic list | grep camera
ros2 topic hz /camera/depth/image_raw
ros2 topic echo /camera/depth/image_raw --once --field header
ros2 topic echo /camera/depth/image_raw --once --field encoding
```

Nvblox は、メートル単位の浮動小数点深度データと、ミリメートル単位の OpenNI 形式の 16 ビット深度画像に対応しています。ただし、対応する CameraInfo には正しいカメラ内部パラメータが含まれている必要があります。

**ターミナル 2：RTAB-Map を起動**

M5.2 の SLAM 設定に従い、可視化ウィンドウを無効にします：

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch rtabmap_launch rtabmap.launch.py \
    visual_odometry:=true \
    depth:=true \
    frame_id:=camera_link \
    vo_frame_id:=odom \
    odom_topic:=/odom \
    rgb_topic:=/camera/color/image_raw \
    depth_topic:=/camera/depth/image_raw \
    camera_info_topic:=/camera/color/camera_info \
    approx_sync:=true \
    qos:=2 \
    publish_tf_odom:=true \
    publish_tf_map:=true \
    database_path:=$HOME/slam_maps/m5_3_gemini2.db \
    rtabmap_viz:=false \
    rviz:=false
```

TF を確認します：

```bash
ros2 run tf2_ros tf2_echo \
  odom camera_link
```

また、深度画像の `header.frame_id` に対応する光学座標フレームを、TF を介して `odom` に変換できることを確認する必要があります。

### 4.4 Gemini 2 と Nvblox 間のインターフェースの設定

NVIDIA は RealSense や Isaac Sim などの公式サンプルを提供していますが、このレッスンでは Gemini 2 を使用するため、カスタムのトピックマッピングを設定する必要があります。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-gemini2-nvblox-interface.png" alt="Gemini 2 and Nvblox interface configuration: depth image, CameraInfo and TF/pose feed into Nvblox" /></div>

まず、起動用ディレクトリを作成します：

```bash
mkdir -p ~/workspaces/isaac_ros-dev/m5_3_launch
```

次に、以下の設定例を使用して `gemini2_nvblox.launch.py` を作成します：

```python
from launch import LaunchDescription
from launch_ros.actions import ComposableNodeContainer
from launch_ros.descriptions import ComposableNode


def generate_launch_description():

    nvblox = ComposableNode(
        package='nvblox_ros',
        plugin='nvblox::NvbloxNode',
        name='nvblox_node',

        remappings=[
            ('camera_0/depth/image',
             '/camera/depth/image_raw'),

            ('camera_0/depth/camera_info',
             '/camera/depth/camera_info'),

            ('camera_0/color/image',
             '/camera/color/image_raw'),

            ('camera_0/color/camera_info',
             '/camera/color/camera_info'),
        ],

        parameters=[{
            'global_frame': 'odom',
            'num_cameras': 1,
            'voxel_size': 0.05,
            'mapping_type': 'static_tsdf',
            'esdf_mode': '2d',

            'use_depth': True,
            'use_color': True,
            'use_lidar': False,

            'use_tf_transforms': True,
            'use_topic_transforms': False,
            'input_qos': 'SENSOR_DATA',

            'map_clearing_frame_id': 'camera_link',
            'map_clearing_radius_m': 0.0,

            'esdf_slice_bounds_visualization_attachment_frame_id':
                'camera_link',

            'static_mapper.esdf_slice_min_height': 0.0,
            'static_mapper.esdf_slice_max_height': 1.2,
            'static_mapper.esdf_slice_height': 0.5,
        }]
    )

    container = ComposableNodeContainer(
        name='nvblox_container',
        namespace='',
        package='rclcpp_components',
        executable='component_container_mt',
        composable_node_descriptions=[nvblox],
        output='screen'
    )

    return LaunchDescription([container])
```

このうち、主要なパラメータは次のとおりです：

| パラメータ | 意味 |
|-|-|
| `global_frame` | 3D マップの座標フレーム |
| `voxel_size` | ボクセルの辺の長さ。この例では 5 cm |
| `mapping_type` | 静的 TSDF マッピング |
| `esdf_mode` | 2D ESDF 距離スライス |
| `use_tf_transforms` | TF を介して姿勢を取得 |
| `map_clearing_radius_m` | 0 で半径に基づくマップの消去を無効化 |

パラメータ名とその意味は、NVIDIA 公式の [Nvblox ROS パラメータ](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/isaac_ros_nvblox/api/parameters.html)で確認できます。

実際のテストで検証する必要がある点が 2 つあります。

まず、Gemini 2 の位置合わせ済み深度画像は、Nvblox に提供する CameraInfo と一致している必要があります。ドライバが配信する深度画像が RGB 座標フレームに位置合わせされている場合は、実際の画像サイズ、内部パラメータ、フレーム ID に照らして CameraInfo を検証してください。元の深度画像の内部パラメータをそのまま流用しないでください。

次に、2D ESDF はデフォルトでマップ座標フレームの高さ軸に沿ってスライスされます。`odom` の Z 軸が実際の鉛直方向と正しく一致していない場合、距離スライスが実際の水平な地面と一致しない可能性があります。実際の障害物回避に使用する前に、カメラの向きと座標の定義を確認する必要があります。

> このカスタム起動設定は、公式インターフェースを基に作成した Gemini 2 向けの適用例であり、実際の J501 + Gemini 2 環境ではまだ検証されていません。

### 4.5 Nvblox の起動

**ターミナル 3：Jetson ホスト上の Isaac ROS コンテナに入る**

```bash
cd ~/workspaces/isaac_ros-dev

./src/isaac_ros_common/scripts/run_dev.sh
```

コンテナ内で次を実行します：

```bash
source /opt/ros/humble/setup.bash

ros2 launch /workspaces/isaac_ros-dev/m5_3_launch/gemini2_nvblox.launch.py
```

ノードが正常に起動したら、RGB-D データをサブスクライブできるか確認します：

```bash
ros2 node list
ros2 topic info /camera/depth/image_raw -v
ros2 topic list | grep nvblox
```

正常な場合、Nvblox に関連するメッシュと ESDF のトピックが表示されます。

注：カメラと RTAB-Map はホスト上で動作し、Nvblox は Docker コンテナ内で動作するため、両者が ROS 2 DDS を介して通信できる必要があります。コンテナがカメラのトピックを検出できない場合は、ROS_DOMAIN_ID、ネットワークモード、DDS の設定を確認してください。

### 4.6 RViz での 3D 再構成の確認

**ターミナル 4：Jetson 上で RViz2 を起動**

```bash
source /opt/ros/jazzy/setup.bash
rviz2
```

次に、RViz ウィンドウで可視化する内容を設定します。

**Global Options → Fixed Frame: `odom`**

**Add → By display type → nvblox_rviz_plugin → NvbloxMesh**

**Topic: `/nvblox_node/mesh`**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-mesh-rviz-config.png" alt="Configuring the NvbloxMesh display in RViz: Fixed Frame and Topic settings" /></div>

正常な場合、Nvblox が深度画像と有効なカメラ姿勢を受信すると、環境の 3D 表面が RViz に表示されます。以下は、Jetson AGX Thor 上で実行して得られた結果です：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-rviz-mesh-result.png" alt="Real-time Nvblox 3D Mesh reconstruction result on the Jetson AGX Thor" /></div>

ここまで、メッシュを通じて物体の3D形状を確認しました。次に、ESDFをさらに観察し、3D幾何マップが障害物までの距離情報を提供できるかを確認します。

RVizに戻り、メッシュが追加された状態で、`Add`をクリックして`PointCloud2`ディスプレイを追加します。トピックを次のように設定します：

```bash
/nvblox_node/static_esdf_pointcloud
```

2つのマップを区別できるように、`NvbloxMesh`を一時的にオフにして、ESDFのみを表示することをお勧めします。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-esdf-rviz.png" alt="Mesh and ESDF overlaid in RViz: comparison of surface and distance information" /></div>

ここでは、メッシュが障害物の表面を表し、ESDFがロボットから障害物までの距離を表していることがわかります。

---

## 5. まとめ

このレッスンでは、RGB-D深度データを出発点として、点群、ボクセル、占有グリッド、TSDF、ESDF、メッシュなどの3Dマップ表現を紹介し、Isaac ROS Nvbloxを使用してJetson上でリアルタイムの3D幾何再構成を実装しました。

この実験では、Jetson AGX Thor上でNvbloxを実行し、RVizでリアルタイムの3Dメッシュを観察することに成功しました。次に、カメラの動きとマップの連動、ESDFの距離検証、マップのエクスポートを確認することで、3Dマッピングパイプラインの完成度と出力をさらに調べることができます。マップ表現の観点では、TSDFは主に深度データの融合と表面再構成に使用され、メッシュは環境の3D形状を直感的に表現し、ESDFはさらに最も近い障害物までの距離を提供することで、障害物回避と動作計画の基盤となります。これにより、ロボットは自身の動きを推定するだけでなく、周囲の3D空間構造も表現できるようになります。

---

## 参考資料

1. [NVIDIA Isaac ROS Nvblox ドキュメント](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/index.html)
2. [OrbbecSDK_ROS2](https://github.com/orbbec/OrbbecSDK_ROS2)
3. [Robbyant/lingbot-map](https://github.com/Robbyant/lingbot-map)
4. [Seeed Wiki: deploy_nvblox_jetson_agx_orin](https://wiki.seeedstudio.com/ja/deploy_nvblox_jetson_agx_orin)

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
