---
title: "5.2 完全な SLAM：ループ閉じ込みとグローバルマップの最適化"
description: "移動ロボットのフルスタックコース：5.2 完全な SLAM：ループ閉じ込みとグローバルマップの最適化"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_complete_slam_loop_closure_optimization
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 5.2 完全な SLAM：ループ閉じ込みとグローバルマップの最適化

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-optimized-map.png" alt="RTAB-Map map comparison before and after optimization: loop closure and global optimization significantly reduce error accumulation" /></div>

*画像出典：https://learn-udacity.top/udrb552921/Robotics%20Software%20Engineer%20v5.0.0/Part%2006-Module%2001-Lesson%2004_GraphSLAM/18.%20RTAB-Map%20Optimization%20and%20Output.html*

前回のレッスンでは、ロボットの動きの推定の基礎を紹介し、リアルタイムの姿勢推定を実装しました。しかし、問題も見つかりました。動きの推定アルゴリズムはロボットの位置と向きを継続的に計算できますが、誤差の蓄積を完全に避けることはできません。例えば、ロボットがオフィスの廊下を一周して出発点に戻ったとします。実際には元の位置に戻っていても、オドメトリで推定された軌跡は閉じないことがあります。

では、ロボットは以前訪れた場所を認識し、その情報を使って過去の軌跡を修正できるのでしょうか？これは SLAM（自己位置推定と地図作成の同時実行）が解決する中心的な問題の一つであり、このレッスンの焦点です。このレッスンでは、ループ閉じ込みと姿勢グラフの最適化に焦点を当て、Jetson J501 上の RTAB-Map を使って完全な RGB-D SLAM マッピングパイプラインを実装します。

このレッスンの学習目標：

- **完全な SLAM のアーキテクチャを理解する**：フロントエンドのオドメトリとバックエンドの最適化を区別する。
- **ループ閉じ込みを習得する**：ロボットが以前訪れた場所をどのように認識するかを理解する。
- **姿勢グラフの最適化を理解する**：グローバルな軌跡とマップがどのように修正されるかを学ぶ。
- **RTAB-Map の実験を完了する**：ループ閉じ込み、マップの最適化、結果の検証を実施する。

## 1. オドメトリから SLAM へ

VO、VIO、LIO のいずれを使用しても、各推定には誤差が含まれる可能性があります。ロボットが移動し続けると、これらの誤差は徐々に蓄積します。このドリフトは直接的な問題を引き起こします。ロボットが異なる時刻に同じ位置を通過すると、同じ物体をマップ上の異なる場所に誤って記録することがあります。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-loop-closure-path.png" alt="Closed-loop path illustration: the estimated trajectory (orange) and the true starting point (blue) do not precisely coincide" /></div>

この蓄積誤差を減らすため、完全な SLAM システムは通常、直近のフレームの動きの推定だけには依存しません。代わりに、新しいセンサー観測をすでに構築されたマップと比較します。ロボットが以前訪れた位置を再び通過すると、SLAM は現在の位置と過去の位置の関係を発見する機会を得ます。この処理をループ閉じ込みと呼びます。

したがって、主に連続的な動きの推定に重点を置くオドメトリと比べ、完全な SLAM はロボットの動きを推定するだけでなく、過去の観測を使って軌跡を修正し、グローバルな整合性がより高い環境マップを維持します。

## 2. 完全な SLAM システムの主要なワークフロー

一般的な SLAM システムは、フロントエンドのオドメトリによってロボットの動きを推定するだけでなく、過去の観測を記録し、再び通過した場所を認識して、その情報を使ってロボットの軌跡を最適化する必要があります。全体の処理は次のようにまとめられます：

`Motion estimation` → `Pose graph construction` → `Loop closure` → `Global optimization` → `Map update`。

### 2.1 キーフレームと姿勢グラフの構築

ロボットの移動中、フロントエンドのオドメトリは新しい姿勢を継続的に推定します。完全な SLAM システムでは、さらにこれらの姿勢間の関係を記録する必要があります。すべてのセンサーデータを保存する計算負荷を避けるため、多くの SLAM アルゴリズムは代表的な観測を選択して**キーフレーム**またはマップノードを作成します。これらのノードとその関係によって**姿勢グラフ**が構成されます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-pose-graph.png" alt="Pose graph example: nodes T0–T4 connected by odometry constraints" /></div>

姿勢グラフでは：

- ノード：ある時点におけるロボットの姿勢を表します。
- エッジ：2 つの姿勢間の相対的な動きの制約を表します。

当初、これらの制約は主にオドメトリから得られます。しかし、オドメトリには蓄積誤差があるため、隣接するノード間の制約だけではマップ全体のグローバルな整合性を保証できません。そのため、SLAM では過去の観測から追加の制約を構築する必要もあります。

### 2.2 ループ閉じ込みと制約の構築

ロボットがオフィスを出発し、廊下を通って再びオフィスに戻るとします。2 つの時点におけるオドメトリ上の位置は異なる場合がありますが、実際には同じ場所に対応しています。ループ閉じ込みの役割は、過去の位置と現在の位置の間にあるこの関係を発見することです。

RTAB-Map を例に取ると、視覚的特徴と Bag-of-Words モデルを使って現在の画像に似た過去の観測を検索し、幾何学的な整合性の検証によってループが実際に発生したかどうかを確認できます。

全体の処理は主に 3 つのステップで構成されます：

1. **シーン検索**：過去の観測から現在のシーンに似た位置を探します。
2. **幾何学的検証**：特徴点のマッチングと幾何学的な関係を使って誤った対応を除外します。
3. **ループ制約**：現在のノードと過去のノードの間に新しい姿勢制約を構築します。

ループ閉じ込みは、単に 2 枚の画像が似ているかどうかを判断することではありません。例えば、見た目が似ている 2 つの廊下が必ずしも同じ場所とは限りません。ループ制約を誤って構築すると、かえってマップ全体が歪む可能性があります。そのため、信頼性の高い幾何学的検証が非常に重要です。

### 2.3 姿勢グラフの最適化とマップの更新

ループ閉じ込みが成功すると、SLAM システムは既存の姿勢グラフに新しい制約を追加します。この時点で矛盾が生じることがあります。オドメトリはロボットの現在位置がまだ出発点から離れていると推定している一方、ループ閉じ込みはロボットがすでに出発点の近くに戻っていることを発見しています。

姿勢グラフの最適化の役割は、これらの制約を組み合わせ、より整合性の高いロボットの姿勢の集合を再計算することです。

最適化は単に終点を始点に移動するものではありません。代わりに、オドメトリ制約、ループ制約、およびそれぞれの不確実性を考慮しながら、関連するノードの姿勢をまとめて調整します。姿勢が調整されると、それらの姿勢から生成された点群やその他のマップデータも再配置でき、マップの二重写りや壁の位置ずれといった問題が改善されます。ROS 2 では、このグローバルな修正は通常、`map → odom` 座標変換を通じて反映されます。

このようにして、ロボットは連続的な局所の動きの推定を維持しながら、SLAM を使って修正されたグローバルマップ上の位置を取得できます。

## 3. 実践：RTAB-Map による完全な SLAM

完全な SLAM システムの主要なワークフローを学びました。次に、Orbbec Gemini 2 カメラと RTAB-Map を使って、キーフレームによるマッピング、ループ閉じ込み、グローバルマップの最適化を実装します。

この実験と前回のレッスンの最大の違いは、前回はカメラがどのように動くかだけに注目したのに対し、今回はさらに過去の観測を使って軌跡を修正し、グローバルな整合性を持つ環境マップを構築することです。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-gemini2-dataflow.png" alt="Orbbec Gemini 2 and RTAB-Map data flow: RGB-D observations are used by both the odometry and the SLAM back-end" /></div>

### 3.1 ソフトウェア環境の準備

SLAM の実験を始める前に、Jetson に ROS 2、Orbbec カメラドライバー、RTAB-Map、および関連する開発ツールがインストールされていることを確認する必要があります。ソフトウェアがすでにインストールされている場合は、再インストールを避けるため、該当するインストール手順をスキップして次のコンポーネントの確認に進めます。

**ROS 2 Humble の確認**

ROS 2 はこの実験のソフトウェア基盤です。Orbbec カメラドライバーと RTAB-Map はどちらも ROS 2 環境で実行する必要があります。

```bash
ls /opt/ros/
source /opt/ros/humble/setup.bash
echo $ROS_DISTRO
ros2 --help
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-ros2-humble-check.png" alt="Checking the ROS 2 Humble environment in a terminal" /></div>

`humble` が出力され、`ros2 --help` でヘルプ情報が正しく表示されれば、ROS 2 のコマンドライン環境を利用できます。そうでない場合は、[初心者向けガイド](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners)を参照して ROS をインストールしてください。

**ビルドツールと依存関係管理ツールの確認**

Orbbec ROS 2 ドライバーはソースからビルドする必要がある場合があるため、Git、CMake、Colcon、rosdep などのツールが必要です。

```bash
git --version
cmake --version
colcon version-check
rosdep --version
```

すべてのコマンドが正常にバージョン情報を出力する場合、必要なツールが利用可能であり、Orbbec ドライバーの確認に進めます。`command not found` と表示された場合は、不足しているツールをインストールしてください。

**Orbbec Gemini 2 ドライバーの確認**

ROS 2 環境が読み込まれていることを確認してください。以前に `~/ros2_ws` ワークスペースを作成した場合は、その環境も読み込みます：

```bash
source /opt/ros/humble/setup.bash

if [ -f ~/ros2_ws/install/setup.bash ]; then
  source ~/ros2_ws/install/setup.bash
fi

ros2 pkg prefix orbbec_camera
ls /etc/udev/rules.d/99-obsensor-libusb.rules
ros2 run orbbec_camera list_devices_node
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-orbbec-driver-check.png" alt="Checking the Orbbec Gemini 2 driver and device recognition in a terminal" /></div>

プログラムが Gemini 2 を認識してデバイス情報を表示すれば、カメラの接続と SDK へのアクセスは正常です。そうでない場合は、以下のコマンドを実行してドライバーをインストールしてください。

```bash
# Download the source code
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
git clone -b v2-main https://github.com/orbbec/OrbbecSDK_ROS2.git
cd ~/ros2_ws

# Install the driver
sudo rosdep init
rosdep update
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --cmake-args -DCMAKE_BUILD_TYPE=Release
source ~/ros2_ws/install/setup.bash

# Configure permissions
cd ~/ros2_ws/src/OrbbecSDK_ROS2/orbbec_camera/scripts
sudo bash install_udev_rules.sh
sudo udevadm control --reload-rules
sudo udevadm trigger

# Check the environment
ros2 pkg prefix orbbec_camera
ls /etc/udev/rules.d/99-obsensor-libusb.rules
```

**RTAB-Map のインストール**

RTAB-Map は ROS 2 Humble 向けのバイナリパッケージを提供しており、apt で直接インストールできます：

```bash
sudo apt update
sudo apt install -y ros-humble-rtabmap-ros
ros2 pkg list | grep rtabmap
```

出力が空でなければ、可視化環境の設定に進めます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-pkg-list.png" alt="Checking the installed RTAB-Map packages in a terminal" /></div>

**可視化ツールとデバッグツールの確認**

```bash
command -v rviz2
command -v rtabmap-databaseViewer
ros2 pkg prefix tf2_tools
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-tools-check.png" alt="Checking rviz2, rtabmap-databaseViewer and tf2_tools in a terminal" /></div>

3 つのツールがすべて見つかれば、後の実験に必要な可視化ツールはデバイスにインストールされています。そうでない場合は、[初心者向けガイド](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners)を参照してインストールしてください。

### 3.2 RTAB-Map SLAM の起動

#### カメラの起動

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

#### SLAM の起動

```bash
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
  database_path:=$HOME/slam_maps/m5_2_gemini2.db \
  rtabmap_viz:=true \
  rviz:=false
```

これらのパラメーターは、RTAB-Map の公式 ROS 2 起動ファイルで提供されています。特に、`visual_odometry:=true` は RGB-D オドメトリノードを起動するため、`rgbd_odometry` を別途実行する必要はありません。

主なパラメーターは次のとおりです：

| パラメーター | 説明 |
|-|-|
| `visual_odometry:=true` | RGB-D ビジュアルオドメトリを自動的に起動します |
| `frame_id:=camera_link` | カメラ本体を動きの基準として使用します |
| `vo_frame_id:=odom` | ローカルオドメトリの座標フレームを設定します |
| `approx_sync:=true` | 近似時刻同期を使用します |
| `qos:=2` | ベストエフォート QoS でセンサーデータを受信します |
| `publish_tf_odom:=true` | ローカルオドメトリの TF を配信します |
| `publish_tf_map:=true` | グローバルマップ補正の TF を配信します |
| `database_path` | SLAM データベースの保存先 |
| `rtabmap_viz:=true` | RTAB-Map の可視化インターフェースを有効にします |

ヘッドレス環境で SSH 経由で実行する場合は、GUI の初期化エラーを避けるために `rtabmap_viz:=false` を設定してください。

最初の実験では、新しいデータベースファイル名を使用してください。同じ名前のデータベースがすでに存在する場合、RTAB-Map は以前のマップを読み込んで使用し続けることがあります。

### 3.3 リアルタイム SLAM マッピングの観察

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-database-viewer-loop.png" alt="RTAB-Map Database Viewer: 3D map, odometry and loop closure views" /></div>

まず、テーブル、ドア枠、壁のポスターなど、模様がはっきりした場所にカメラを向け、ゆっくりと動かします。正常な状態では、カメラの移動に伴ってマップが徐々に広がり、姿勢グラフに新しいノードが追加され続けます。

**ループ閉じ込みとグラフ最適化を検証するため、この実験ではカメラで以前に訪れた位置を再び観察する必要があります。**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-map-labels.png" alt="RTAB-Map map visualization: Table, Cabinet, Equipment labels and a closed trajectory" /></div>

### 3.4 Database Viewer でマップを表示する

実験後、ターミナルウィンドウで CTRL+C を押して SLAM プログラムを停止し、マップが保存されるまで待ちます。その後、RTAB-Map 専用の Database Viewer ツールを使用して、保存された SLAM マップを確認します。

グラフィカルデスクトップ上のターミナルで実行します：

```bash
rtabmap-databaseViewer ~/slam_maps/m5_2_gemini2.db
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-database-viewer-saved.png" alt="RTAB-Map Database Viewer: inspecting the saved SLAM database" /></div>

データベースを開いたら、過去の姿勢ノード、ループ制約、最適化された軌跡、点群マップが撮影した環境と一致しているか確認することをお勧めします。このレッスンでは、SLAM データベースの保存と確認のみを行います。M5.5 では、マップの読み込み、再位置推定、Nav2 に必要な 2D ナビゲーションマップのエクスポートについてさらに説明します。

## 4. まとめ

このレッスンでは、完全な SLAM システムの中核となる動作原理を学び、Orbbec Gemini 2 と RTAB-Map を使用して Jetson 上で RGB-D SLAM の実験を行いました。

システムの処理の流れを振り返ると：

- ビジュアルオドメトリはカメラの動きを継続的に推定し、ローカルな姿勢情報を提供します。
- 姿勢グラフは過去の姿勢とその制約を管理します。
- ループ閉じ込みは以前に訪れた場所を認識し、過去の位置に対する新たな制約を構築します。
- グローバル最適化はこれらの制約に基づいて関連する姿勢を調整し、軌跡とマップの全体的な整合性を向上させます。

この実験を通じて、リアルタイムマッピングを実装しただけでなく、ループ閉じ込みの結果を確認し、マップの品質を分析し、SLAM データベースを保存・表示する方法も学びました。しかし、SLAM システムが出力する軌跡、姿勢グラフ、点群だけでは、ロボットの空間理解に関するすべての問題を直接解決することはできません。ロボットが障害物の占める空間の大きさ、ロボットアームの先端とテーブル面との距離、経路が障害物から安全な距離を保っているかどうかを判断するには、空間計算により適した 3D 幾何表現が必要です。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
