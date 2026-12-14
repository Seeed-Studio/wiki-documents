---
title: "M6 意思決定層：自己位置推定、ナビゲーション、経路計画"
description: "移動ロボットのフルスタックコース：M6 意思決定層：自己位置推定、ナビゲーション、経路計画（授業4時間）"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_localization_navigation_and_path_planning_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M6 意思決定層：自己位置推定、ナビゲーション、経路計画

M3 はセンサーと連続的なオドメトリを提供し、M5 は地図を作成します。M6 はそれらをナビゲーションの意思決定に使用します。コースのシャーシシミュレーションで、**入力ソースの起動 → rosbag の記録 → LiDAR マッピング → 保存 → 再位置推定 → グローバル経路計画 → 障害物検出・局所回避 → マルチロボットの基礎**の順に進め、その後の J501 実機作業に備えます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/navigation_architecture.png" alt="Navigation architecture" /></div>

*図 M6-1：センシング、推定、自己位置推定、経路計画、制御には、それぞれ異なるインターフェースと受け入れ基準があります。*

## レッスンと目標

| レッスン | 原理 | 実習・成果物 |
| --- | --- | --- |
| [6.1 Nav2 のセットアップ](6.1_Nav2_Setup_and_Configuration.md) | TF、EKF、AMCL、ライフサイクル、ビヘイビアツリー | リアルタイムマッピング、保存・再読み込み、再位置推定を前提としたナビゲーション |
| [6.2 経路計画アルゴリズム](6.2_Global_and_Local_Path_Planning.md) | Dijkstra/A*/Theta*、DWB/MPPI/RPP、コストマップ | 固定シーンでの比較、局所制御の単独検証、失敗事例 |
| [6.3 障害物と予測](6.3_Dynamic_Obstacle_Avoidance_and_Pedestrian_Prediction.md) | 地面の RANSAC、クラスタリング、追跡・予測の理論 | 検出点・ボックスと軌跡の可視化、予測機能の拡張 |
| [6.4 マルチロボットの基礎](6.4_Multi-Robot_Collaboration_and_Formation_Navigation.md) | DDS、名前空間・TF、リーダー・フォロワー、障害処理 | 通信とオフラインでの目標位置の幾何計算、2台のロボットの統合は未完了 |

各レッスンは事前準備を済ませたうえで1時間です。ダウンロード、繰り返しの調整、予測の完全な評価、実機作業は授業の前後に行います。4つのレッスン本文には、原理、数式、図、手順、評価基準が含まれており、計画中の統合を測定済みの結果として扱っていません。

## 前提知識と環境

- [M1.4 ROS 2](../M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md)：ノード・トピック・アクション・起動。
- [M3.1 LiDAR](../M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md)：点群形式・外部パラメータ。
- [M3.4 EKF](../M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md)：車輪・IMU の融合。
- [M5.1 運動推定](../M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md)：VO/VIO/LIO、Fast-LIO2、オドメトリ。ここでは Fast-LIO2 は動作しません。
- [M5.2 完全な SLAM](../M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md)：ループ閉じ込み、姿勢グラフ、グローバル最適化。
- [M5.5 地図管理とナビゲーションインターフェース](../M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md)：コースの引き継ぎ用に予定された章で、レッスン本文は未完成です。このモジュールでは実行可能な2Dワークフローを提供します。
- [M4.2 追跡](../M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking.md)：任意の視覚・複数物体への拡張。

| 項目 | コースの基準環境 |
| --- | --- |
| OS/ROS | Ubuntu 22.04 / Humble |
| シミュレーション | Fortress 6.16.0 / STEP から作成した差動駆動シャーシ |
| ナビゲーション | 記録済みの Nav2 1.1.20 環境、AMCL + MPPI を基準とする |
| オドメトリ | `robot_localization`、エンコーダーによる前進速度と IMU のヨーレート |
| LiDAR | MID-360 の視野角に近似した規則的な光線を用いる3Dセンサー。Livox 本来のスキャン方式ではない |
| 地図 | リアルタイム SLAM の観測結果。事前作成済みの固定地図は明示的な比較にのみ使用 |
| ハードウェア | シミュレーション用の開発 PC。後に J501・シャーシ・LiDAR を使用し、隊列走行には2セット必要 |

ROS 2 は物理シミュレーターではありません。このコースでは Fortress と `ros_gz_bridge` を使用します。Classic のサンプルコマンドをそのまま代用することはできません。実機の Livox CustomMsg・点ごとのタイミング・Fast-LIO には別途対応が必要です。

## シミュレーション画面と観察ポイント

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/gazboo.png" alt="J501 chassis, multi-room Gazebo world, and entity tree" /></div>

*図 M6-2：実際の Gazebo 画面。3D ビューポートにはシャーシ、壁、出入り口、棚が表示され、Entity Tree にはシーン内のエンティティが一覧表示されます。このスクリーンショットはナビゲーション用ワールドを使用しています。マッピングでは同じ静的レイアウトを使用しますが、後の回避実験用に追加されるコーンはありません。*

以下のワークフローを開始したら、これらの画面を併用します：

| 画面 | 観察ポイント | 実験 |
| --- | --- | --- |
| 上図の Gazebo | シャーシの物理的な動き、出入り口、障害物、接触。エンティティツリーで壁と棚を確認 | 6.1 マッピング調査、6.2 部屋を迂回する経路、6.3 コーンの回避 |
| RViz2 | `/map`、スキャン、TF、グローバル経路、ローカルコストマップ、クラスターボックス | センシングと経路計画の出力を物理シーンと照合 |
| エクスポートしたアルゴリズムの図 | 初期参照経路、推定軌跡、タイムスタンプ付きの検出フレーム1枚 | 比較結果を保存し、失敗事例を調査 |

Gazebo シミュレーションは実行したままにしてください。一時停止すると `/clock` が停止し、マッピングやナビゲーションが正常に進まなくなります。見えている物体に対して、RViz のスキャンとコストマップにも期待どおりの反応が現れることを確認してください。3D ワールド自体は SLAM の地図ではありません。

## 共通の前提条件：最初に記録する

シミュレーションと実機の入力については、[rosbag 実習](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)に従い、入力ソースを確認し、移動前に記録を開始し、停止後に確認してから再生します。マッピング用とナビゲーション用のバッグは分けてください。実習ではクロック・QoS の設定と、生入力および記録済み出力それぞれの再生コマンドを提供しています。過去の図と検証用 JSON には元のバッグが含まれていないため、今後の記録ではバッグも保存してください。

**記録済みのバッグがある場合**は、[セクション0の2つのターミナルで実行するコマンド](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)に従ってください。A で `replay.launch.py` を起動し、B で `BAG="/your/data/path/bag"` を設定してから、`ros2 bag info "$BAG"` と `ros2 bag play "$BAG"` を入力の許可リストとともに実行します。`metadata.yaml` とすべてのデータセグメントを含むディレクトリを指定してください。`replay.launch.py` に `bag:=` 引数はありません。オフラインのマッピング・検出では既存の入力を直接使用でき、リアルタイムナビゲーションではその結果保存された地図を使用します。

## メインワークフロー

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/mapping_workflow.png" alt="Mapping-to-navigation phases" /></div>

*図 M6-3：保存しても SLAM は自動的に停止せず、AMCL も自動的には起動しません。*

ターミナル A：

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_mapping.sh
```

まず別のターミナル C で記録を開始し、入力の購読が開始されるのを待ってから B で調査を行います：

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/mapping_sim_01/bag"
```

ターミナル B：

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 run j501_navigation survey --output build/m06_results/survey.json
ros2 run j501_navigation save_map --output build/m06_maps/office
```

まず C で Ctrl+C を押してマッピング用バッグを閉じて確認し、次に A を停止してナビゲーションを開始します：

```bash
# C
ros2 bag info build/m06_sessions/mapping_sim_01/bag
# A: Ctrl+C, then
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh
```

ナビゲーションの開始後、C で新しいバッグへの記録を開始し、入力を確認してから B で再位置推定・ナビゲーションを行います：

```bash
# C
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/navigation_sim_01/bag"
```

B で実行します：

```bash
ros2 run j501_navigation relocalize --pose 0 0 0
# Wait for succeeded=true before navigation
ros2 run j501_navigation navigate --planner astar --controller MPPI --goal 9 5.7 0
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

確認事項、フレーム、トラブルシューティングについては 6.1 を参照してください。`build/m06_maps/` はローカル出力先です。新しくクローンした場合は調査が必要です。既存のローカル EKF 地図は `map:="$PWD/build/m06_maps/ekf/office.yaml"` で選択できます。固定地図の目標位置 `(4.5,2.7)` は、実測地図の目標位置 `(9,5.7)` とは異なります。

ナビゲーション後、移動を停止して結果をエクスポートし、C で Ctrl+C を押してから `ros2 bag info build/m06_sessions/navigation_sim_01/bag` を実行します。

## 共通インターフェース

| インターフェース | 担当 |
| --- | --- |
| `/wheel/odometry`, `/imu/data` | シミュレーション入力。M3 の実機ドライバーに置き換え |
| `/odom`, `odom → base_footprint` | EKF、唯一の TF パブリッシャー |
| `/livox/lidar` | PointCloud2。この名前は MID-360 本来のシミュレーションを意味しない |
| `/scan` | SLAM・AMCL・障害物情報の消去用の高さ方向の投影 |
| `/perception/obstacles` | ローカルコストマップに障害物として記録される地面以外の点 |
| `/perception/boxes`, `/perception/detections` | 幾何情報であり、永続的な ID や意味クラスではない |
| `/map`, `map → odom` | マッピング中は SLAM、その後は Map Server・AMCL |
| `/cmd_vel` | この Humble 基準環境におけるコントローラーから駆動系への Twist |
| `/clock` | シミュレーション時刻。実機ではシステム時刻を使用 |

## 検証結果と残作業

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view.png" alt="Measured trajectory and LiDAR cluster output" /></div>

*図 M6-4：推定軌跡とタイムスタンプ付きの検出フレーム1枚、および3Dクラスタの正投影図。*

プログラム、設定、独立した記録は、[ナビゲーションパッケージ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/README.md)と[検証ディレクトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation)にあります。異なるシナリオや設定バージョンは個別に評価し、単一の汎用的な性能ランキングにまとめないでください。

未実施：MID-360/Fast-LIOへのネイティブ対応、複数フレームにわたる追跡、2秒先の予測、予測制御、複数ロボットのオンライン協調、および実機実験。レッスン6.3/6.4では理論、インターフェース、演習を提供していますが、結果は未確定です。

ハードウェアの表には、実測したモデル、外部パラメータ、共分散、現場、速度、軌跡、写真、動画、失敗事例の記入が必要です。シミュレーションの質量、摩擦、サスペンションは引き続き推定値です。地図やグラフ、バージョンと設定、自己位置推定、計画と制御の記録、検出器の図、および失敗分析を提出してください。未実施のハードウェア作業はその旨を明記してください。

[画像ディレクトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/images/README.md)には、編集可能な draw.io ソース、SVG/PNG イラスト、および再生成用コードが含まれています。実測結果のスクリーンショットは付属パッケージにあります。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできる限り快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
