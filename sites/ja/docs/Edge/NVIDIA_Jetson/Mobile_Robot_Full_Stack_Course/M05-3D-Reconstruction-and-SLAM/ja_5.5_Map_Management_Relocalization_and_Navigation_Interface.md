---
title: "5.5 地図管理、再ローカライゼーション、ナビゲーション地図インターフェース"
description: "移動ロボットのフルスタックコース：5.5 地図管理、再ローカライゼーション、ナビゲーション地図インターフェース"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_map_management_relocalization_navigation_interface
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 5.5 地図管理、再ローカライゼーション、ナビゲーション地図インターフェース

これまでのレッスンでは、RTAB-Map を使って RGB-D SLAM を実装し、Nvblox で3D幾何地図を構築し、さらに AI による認識を組み合わせて空間セマンティックマップを構築する方法を学びました。しかし、実際のロボットアプリケーションでは、通常、地図の作成は一度だけで済む一方、ロボットは既存の地図を繰り返し使用する必要があります。例えば、ロボットは再起動後、地図上の自分の位置をどのように把握するのでしょうか。また、SLAM 地図を保存し、ナビゲーションシステムで利用できるようにするにはどうすればよいのでしょうか。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-rtabmap-interface-overview.png" alt="RTAB-Map software interface: loop-closure image at top-left, odometry video stream at bottom-left, and the 3D map at top-right, showing how a robot explores the environment to build and optimize a map" /></div>

このレッスンでは、地図の保存、読み込み、再ローカライゼーション、ナビゲーションインターフェースに焦点を当てます。RTAB-Map と ROS 2 Nav2 を使用し、Jetson 上で SLAM による地図作成からナビゲーション地図の準備までの一連の処理を完成させます。

---

## 1. 地図の構築から利用へ

これまでのレッスンでは主にロボットが環境情報を取得する方法に焦点を当ててきましたが、このレッスンでは、その情報を長期保存して再利用する方法を扱います。

実際の移動ロボットは通常、次の2つの段階で動作します：

- **地図作成**：ロボットが環境を探索し、自身の動きを推定して、地図を構築・最適化します。
- **自己位置推定**：ロボットが既存の地図を読み込み、リアルタイムのセンサーデータを使って地図上の位置を特定します。

主な違いは、地図作成では地図を継続的に拡張・更新する必要があるのに対し、自己位置推定では主に既存の地図を使って現在の姿勢を計算することです。

ROS 2 では、地図の種類によって解決する課題が異なります：

| 地図の種類 | 主な内容 | 代表的な用途 |
| - | - | - |
| SLAM データベース | キーフレーム、特徴量、姿勢グラフ、制約 | ループ閉じ込みと再ローカライゼーション |
| 3D幾何地図 | 点群、ボクセル、TSDF、ESDF | 3Dシーンの理解と障害物回避 |
| セマンティックマップ | 物体のカテゴリ、位置、空間的関係 | セマンティック検索と目標へのナビゲーション |
| 2D占有グリッド | 空き領域、占有領域、未知領域 | Nav2 の経路計画 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-types-comparison.png" alt="Comparison of four map types — SLAM database, 3D geometric map, semantic map and 2D occupancy grid — and their roles in robot applications" /></div>

これらの地図は互いに排他的なものではありません。例えば、RTAB-Map データベースは視覚的な再ローカライゼーションに使用され、2D占有グリッドは通行可能な領域を Nav2 に伝えます。

---

## 2. SLAM 地図からナビゲーションシステムへ

これまでのレッスンでは、RTAB-Map を使って環境地図を構築しました。しかし、地図があるだけでは自律ナビゲーションは実現できません。

例えば、オフィスの入り口から会議室へ移動するには、ロボットは次の2つの情報を必要とします：

- **環境地図**：どこを通行でき、どこに障害物があるか。
- **ロボットの位置**：現在、地図上のどこにいるか。

ナビゲーションシステムは、この2つの情報を組み合わせて移動経路を計画する必要があります。

### 2.1 2D占有グリッドマップ

これまでに紹介した SLAM 地図には、移動軌跡、キーフレーム、3D空間情報が含まれています。しかし、平坦な地面を移動するロボットの場合、経路計画には通常、2D環境情報だけで十分です。そのため、ROS 2 のナビゲーションシステムでは通常、占有グリッドを使って環境を表現します。占有グリッドは環境を規則的なセルに分割し、各セルが対応する領域の占有状態を表します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-occupancy-grid-map.png" alt="ROS 2 navigation Occupancy Grid map: white is free space, dark gray is occupied, light gray is unknown, and the blue circle marks the robot position" /></div>

ROS 2 では、占有グリッドに `nav_msgs/msg/OccupancyGrid` メッセージ型を使用します。主な占有状態は、`0` = 空き、`100` = 占有、`-1` = 未知です。

地図には、解像度、寸法、原点も含まれます。例えば、解像度が `0.05 m/cell` の場合、各セルは実世界の 5 cm × 5 cm の領域に対応します。RTAB-Map は地図作成の結果を2D占有グリッドに変換し、後で Nav2 のナビゲーションに利用できます。占有グリッドは「どこを通行できるか」を示しますが、ロボットは地図上の自分の位置も把握する必要があります。

### 2.2 地図フレーム、オドメトリフレーム、ロボットフレーム

ナビゲーションシステムは、ロボットのリアルタイムの位置を地図に関連付ける必要があります。ROS 2 は TF2 を使って、異なる座標フレーム間の変換を管理します。

ナビゲーションシステムで最も重要な3つのフレームは次のとおりです：

- `map`：グローバルな地図フレームで、構築された地図上のロボットの位置を表します。
- `odom`：ローカルなオドメトリフレームで、連続的な移動推定を提供しますが、徐々にドリフトする可能性があります。
- `base_link`：ロボット本体のフレームで、通常はシャーシ上に定義されます。

地図上のロボットの姿勢は、次の変換によって求められます：

$$T_{\mathrm{map}}^{\mathrm{base}} = T_{\mathrm{map}}^{\mathrm{odom}} \, T_{\mathrm{odom}}^{\mathrm{base}}$$

ここで：

- $T_{\mathrm{map}}^{\mathrm{odom}}$ はグローバルな自己位置推定によって提供され、蓄積されたオドメトリのドリフトを補正します。
- $T_{\mathrm{odom}}^{\mathrm{base}}$ はオドメトリシステムによって提供され、ロボットの連続的な動きを反映します。

ロボットは再起動後、既存の RTAB-Map データベースを読み込み、現在のカメラ画像を過去のキーフレームと照合することで、地図上の位置を復元できます。この処理を**再ローカライゼーション**と呼びます。

### 2.3 地図と自己位置推定は Nav2 でどのように使われるか

占有グリッドと地図上のロボットの姿勢があれば、Nav2 は目標位置を組み合わせて経路を計画できます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-nav2-pipeline.png" alt="Nav2 navigation pipeline: three inputs — Occupancy Grid, TF2 robot pose and Goal Pose — feed the Nav2 Path Planning module, whose output feeds Path Following and Motion Control" /></div>

ここで地図と自己位置推定の関係が明確になります。占有グリッドはロボットに「どこを通行できるか」を伝え、TF2 と再ローカライゼーションは「どこにいるか」を伝え、Nav2 は「どのように移動するか」を計画します。

次に、Jetson 上で以前保存した RTAB-Map データベースを読み込み、再ローカライゼーションを検証し、Nav2 がサポートする2Dナビゲーション地図として地図をエクスポートします。

---

## 3. Jetson での実習：地図の読み込みと再ローカライゼーション

M5.2 では、Orbbec Gemini 2 と RTAB-Map を使って RGB-D SLAM を実行し、地図作成の結果をデータベースとして保存しました。

このレッスンでは既存の地図を使い、次の3つの作業を行います：

1. **地図の読み込み**：以前構築した環境情報を復元します。
2. **再ローカライゼーション**：リアルタイムのカメラ画像を使って、地図上のロボットの位置を復元します。
3. **ナビゲーション地図のエクスポート**：SLAM 地図を Nav2 がサポートする2D形式に変換します。

### 3.1 準備

この実験では、M5.2 のソフトウェアおよびハードウェア環境を再利用します。M5.2 の基本環境に地図管理コンポーネントをインストールします：

```bash
sudo apt update
sudo apt install -y ros-humble-nav2-map-server ros-humble-rviz2
```

M5.2 で保存したデータベースを確認します：

```bash
ls -lh ~/slam_maps/m5_2_gemini2.db
```

元のデータを保持するため、実験用のコピーを作成します：

```bash
mkdir -p ~/slam_maps/m5_5
cp ~/slam_maps/m5_2_gemini2.db ~/slam_maps/m5_5/localization.db
```

### 3.2 RGB-D カメラの起動

ターミナル1で Gemini 2 を起動します：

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

カメラが正常にデータを配信していることを確認します：

```bash
ros2 topic hz /camera/color/image_raw
ros2 topic hz /camera/depth/image_raw
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-camera-topic-hz.png" alt="Terminal output checking the publish rates of the Gemini 2 color and depth topics" /></div>

### 3.3 地図の読み込みと再ローカライゼーションの開始

ターミナル2で RTAB-Map を自己位置推定モードで起動します：

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch rtabmap_launch rtabmap.launch.py \
  localization:=true \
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
  database_path:=$HOME/slam_maps/m5_5/localization.db \
  rtabmap_viz:=true \
  rviz:=false
```

M5.2 のマッピングコマンドと比較した主な変更点は、`localization:=true` です。このパラメータにより RTAB-Map は自己位置推定モードになり、通常の逐次マッピングを続ける代わりに、既存のマップとの照合を行います。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-rtabmap-localization-mode.png" alt="RTAB-Map running in localization mode: it loads the existing database and waits for the current image to match a historical keyframe" /></div>

### 3.4 再自己位置推定の確認

RTAB-Map の起動後、カメラを M5.2 でデータを収集した場所に移動し、視点をゆっくりと変えます。

現在の画像が過去のキーフレームと正常に一致すると、RTAB-Map はマップ上のカメラの姿勢を復元します。

ターミナル 3 で TF を確認します：

```bash
ros2 run tf2_ros tf2_echo map camera_link
```

特に次の点を確認することをお勧めします：

- 既存のマップが正常に読み込まれているか。
- 現在の画像を過去の環境と照合できるか。
- `map → camera_link` を問い合わせて、位置が実際の環境と一致する有効な座標変換を取得できるか。

> 注意：TF の問い合わせが成功しても、再自己位置推定の成功は保証されません。RTAB-Map の照合状態とマップの位置合わせ結果も確認する必要があります。上記の確認に合格すれば、ロボットが過去のマップを使って自身の位置を復元できることが実証されます。

---

## 4. 2D ナビゲーションマップのエクスポート

RTAB-Map のデータベースはキーフレームや SLAM 情報の保存に適していますが、Nav2 では通常、静的なナビゲーションマップとして 2D 占有グリッドが必要です。

次に、RTAB-Map が生成した 2D グリッドマップを標準形式のファイルとして保存します。

### 4.1 占有グリッドのエクスポート

RTAB-Map を実行したまま、2D マップのトピックを確認します：

```bash
ros2 topic list -t | grep OccupancyGrid
```

このチュートリアルの RTAB-Map のデフォルト設定では、マップのトピックは通常 `/rtabmap/map` です。実際の出力を確認してください。

マップデータを確認します：

```bash
ros2 topic echo /rtabmap/map --once --field info
```

マップが配信されていることを確認したら、次を実行します：

```bash
mkdir -p ~/slam_maps/m5_5/nav2

ros2 run nav2_map_server map_saver_cli \
  -t /rtabmap/map \
  -f $HOME/slam_maps/m5_5/nav2/office_map
```

実際のマップトピックが `/map` の場合は、`-t` の値を `/map` に変更します。

### 4.2 エクスポート結果の確認

正常に保存されると、ディレクトリ構造は次のようになります：

```text
~/slam_maps/m5_5/nav2/
├── office_map.pgm
└── office_map.yaml
```

2 つのファイルの用途は異なります：

| ファイル | 用途 |
| - | - |
| `office_map.pgm` | 2D 占有グリッドの画像を保存 |
| `office_map.yaml` | マップの解像度、原点、占有しきい値を記述 |

YAML 設定を表示します：

```bash
cat ~/slam_maps/m5_5/nav2/office_map.yaml
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-yaml-config.png" alt="Example office_map.yaml configuration: fields such as resolution, origin and image" /></div>

最も重要なフィールドは次のとおりです：

- `resolution`：各ピクセルが表す実際の距離。
- `origin`：`map` フレームにおけるマップ原点の姿勢。
- `image`：マップの画像ファイル。

これで、SLAM のマッピング結果を Nav2 が読み込めるマップファイルに変換できました。

> 2D グリッドが正常に生成されない場合は、RTAB-Map で占有グリッドの生成が有効になっているか、また過去のデータベースに必要なマップデータが含まれているかを確認してください。

---

## 5. Nav2 によるマップの読み込みと確認

2D ナビゲーションマップを取得したら、Nav2 のマップサーバーを通じて読み込み、RViz2 で結果を確認できます。

このレッスンではマップのインターフェースのみを確認し、本格的な経路計画や車体制御は開始しません。

### 5.1 マップサーバーの起動

まず、2 つのノードが同時に `/map` を配信しないように、前のセクションの RTAB-Map ノードを停止します。

ターミナル 1：

```bash
source /opt/ros/humble/setup.bash

ros2 run nav2_map_server map_server \
  --ros-args \
  -p yaml_filename:=$HOME/slam_maps/m5_5/nav2/office_map.yaml
```

マップサーバーは ROS 2 のライフサイクルノードであり、起動後にアクティブ化する必要があります。

ターミナル 2 で次を実行します：

```bash
ros2 lifecycle set /map_server configure
ros2 lifecycle set /map_server activate
```

ノードの状態を確認します：

```bash
ros2 lifecycle get /map_server
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-server-lifecycle.png" alt="Nav2 Map Server lifecycle node: output of the configure / activate state query" /></div>

アクティブ化されると、マップサーバーは `/map` トピックでマップデータを配信します。

### 5.2 RViz2 でマップを表示

RViz2 を起動します：

```bash
rviz2
```

次の設定を行います：

1. `Fixed Frame` を `map` に設定します。
2. Add → Map をクリックします。
3. Topic を `/map` に設定します。

RViz2 でマップの輪郭、壁、通行可能な空間が表示されれば、マップサーバーはマップを正常に読み込んでいます。

---

## 6. まとめ

このレッスンでは、マップ管理と再自己位置推定の基本原理を紹介し、RTAB-Map と Nav2 を使ってマップの読み込み、ロボットの再自己位置推定、2D ナビゲーションマップのエクスポートと確認を行いました。M5 を通じて、動きの推定、SLAM マッピング、3D シーンの再構築から、マップの保存と再利用までの一連の流れを習得しました。これでロボットは、環境のマップを作成するだけでなく、既存のマップを使って自身の位置を特定できるようになりました。

---

## 参考資料

1. [RTAB-Map ドキュメント：自己位置推定モード](https://rtabmap.readthedocs.io/en/latest/localization.html)
2. [ROS 2 nav2_map_server](https://docs.nav2.org/configuration/packages/configuring-map-server.html)
3. [ROS 2 nav_msgs/OccupancyGrid メッセージ定義](https://docs.ros.org/en/humble/p/nav_msgs/interfaces/msg/OccupancyGrid.html)
4. [ROS 2 TF2 座標変換](https://docs.ros.org/en/humble/concepts/intermediate/tf2.html)
5. [OrbbecSDK_ROS2 ドライバー](https://github.com/orbbec/OrbbecSDK_ROS2)
6. [Nav2 ドキュメント](https://docs.nav2.org/)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
