---
title: "6.1 ROS 2 Nav2 のセットアップと設定"
description: "移動ロボットのフルスタックコース：6.1 ROS 2 Nav2 のセットアップと設定"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_nav_setup_configuration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 6.1 ROS 2 Nav2 のセットアップと設定

[M6 の概要](M06-Localization-Navigation-and-Path-Planning_index.md) | [次へ：経路計画](6.2_Global_and_Local_Path_Planning.md)

M3 ではセンサー、座標変換、連続的なオドメトリを確立し、M5 では SLAM を確立しました。このレッスンでは、それらの成果をナビゲーションにつなげます。レーザー観測データを取得し、地図を作成して保存し、再起動後に AMCL で自己位置を再推定してから、Nav2 で経路を計画し、シャーシを制御します。

シミュレーションプログラムと記録済みの結果が提供されています。実機実験はまだ開始されておらず、その記録表は未実施であることが明記されています。

## 学習目標と前提条件

- SLAM、自己位置推定、グローバル経路計画、ローカル制御を区別する。
- 各 TF エッジの唯一のパブリッシャーを特定し、時刻や座標変換のエラーを診断する。
- 地図作成、保存、再起動、自己位置の再推定、ナビゲーションを完了する。
- Nav2 のライフサイクルの有効化とビヘイビアツリーによる復旧を説明する。
- 実測地図とフィクスチャ地図の目標座標を区別する。

| 前提条件 | 再利用する機能 |
| --- | --- |
| [M3.1 LiDAR の統合](../M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md) | 点の形式、測定範囲、外部パラメーター |
| [M3.4 EKF](../M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md) | 車輪と IMU の融合、連続的なオドメトリ |
| [M5.1 運動推定](../M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md) | VO/VIO/LIO、Fast-LIO2 の入力要件、連続的なオドメトリ |
| [M5.2 完全な SLAM](../M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md) | ループ閉じ込み、ポーズグラフ、グローバル地図の最適化 |
| [M5.5 地図管理とナビゲーションインターフェース](../M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md) | 引き継ぎ用に確保された章で、レッスン本文は未作成。このレッスンでは実行可能な 2D ワークフローを提供 |

準備済みの授業 1 時間で、アーキテクチャ、地図作成とナビゲーションの実行、振り返りを扱います。依存関係のダウンロードや繰り返しの調整は、授業前または事後学習で行います。

## パート A. 状態推定とナビゲーション

### 6.1.1 アーキテクチャ

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/navigation_architecture.png" alt="Sensors, localization, costmaps, and Nav2" /></div>

*図 6.1-1：コースのアーキテクチャ。SLAM と AMCL は別々のフェーズで実行され、`map → odom` を担当するのは常にどちらか一方だけです。*

| コンポーネント | 役割 | 実装 |
| --- | --- | --- |
| ローカル推定 | 連続的な姿勢・速度 | `robot_localization` EKF → `/odom` |
| SLAM | スキャンとオドメトリ → 観測地図 | SLAM Toolbox、地図作成のみ |
| Map Server | 保存済みの占有情報 → `/map` | `.yaml + .pgm` |
| AMCL | 地図・スキャン・オドメトリ → グローバルな自己位置推定 | `map → odom` をパブリッシュ |
| Planner Server | 開始位置・目標位置・グローバルコストマップ → 経路 | A*、Dijkstra、Theta* |
| Controller Server | 経路・状態・ローカルコストマップ → 速度 | デフォルトは MPPI、DWB と RPP も利用可能 |
| BT Navigator | 経路計画、追従、復旧を統括 | `NavigateToPose` とビヘイビアツリー |
| Lifecycle Manager | 設定・有効化・健全性 | 自己位置推定の確認後にナビゲーションを有効化 |

Nav2 はナビゲーションフレームワークであり、Gazebo は物理シミュレーションを提供します。ロボットの記述、センサー、ブリッジの統合は別途必要です。J501 はコンピューティングプラットフォームであり、このコースでは特定の差動駆動シャーシをモデル化します。

### 6.1.2 座標フレームと時刻

```text
map -- SLAM/AMCL --> odom -- EKF --> base_footprint -- URDF --> base_link --> laser_link
```

${}^{A}T_B$ を B から A への座標変換とすると：

```math
{}^{map}T_{base}={}^{map}T_{odom}\,{}^{odom}T_{base}.
```

オドメトリは局所的に連続性を保ちますが、地図上の自己位置推定では蓄積したドリフトが補正されることがあります。SLAM/AMCL は短期的なオドメトリフレームを再定義せずに `map → odom` を調整します。

センサーの点には、キャリブレーション済みの外部パラメーターが必要です：

```math
{}^{base}\mathbf p={}^{base}R_{laser}\,{}^{laser}\mathbf p+{}^{base}\mathbf t_{laser}.
```

座標変換が正しくないと、すべての観測に偏りが生じます。タイムスタンプが一致しないと、移動中のスキャンにずれが生じます。壁が歪んで見える場合に SLAM を調整する前に、両方を確認してください。

### 6.1.3 車輪・IMU の EKF

差動駆動の場合：

```math
x_{k+1}=x_k+v_k\cos\theta_k\Delta t,\quad
y_{k+1}=y_k+v_k\sin\theta_k\Delta t,\quad
\theta_{k+1}=\theta_k+\omega_k\Delta t.
```

方位角の誤差は蓄積して位置誤差になります。シミュレーション上のキャスターや車輪のスリップも、エンコーダーだけによる方位角の推定を狂わせることがあります。

[EKF 設定](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/ekf.yaml)では、車輪の前進速度、ゼロの横方向速度、IMU の Z 軸角速度を融合します。車輪の積分による位置・ヨー角と IMU の絶対姿勢は除外し、同じ情報源の重複利用とシミュレーターのワールド座標系における方位角の初期化を回避します。

```math
P_k^-=F_kP_{k-1}F_k^T+Q_k,\qquad
K_k=P_k^-H_k^T(H_kP_k^-H_k^T+R_k)^{-1}.
```

デフォルトの `odometry_source:=ekf` では、EKF が `odom → base_footprint` の唯一のパブリッシャーになります。生の車輪 TF はブリッジされない `/wheel/tf` に留まります。`odometry_source:=wheel` は明示的な比較モードです。

### 6.1.4 AMCL による自己位置の再推定

AMCL はパーティクルを使って姿勢の確率を近似します。オドメトリによってサンプルを伝播させ、スキャンと地図の一致度によって重みを変更します：

```math
\overline{x}_k^{(i)}\sim p(x_k\mid x_{k-1}^{(i)},u_k),\qquad
w_k^{(i)}\propto p(z_k\mid\overline{x}_k^{(i)},m)w_{k-1}^{(i)}.
```

正規化してリサンプリングします。**2D Pose Estimate** はおおよその初期値を与えるものであり、自己位置推定の成功を証明するものではありません。

このコースのモニターでは、位置の標準偏差が 0.20 m 未満、ヨー角の標準偏差が 0.30 rad 未満、スキャン終点と占有セルの一致率が 55% 以上であることに加え、新しい観測データと、条件を満たす異なる AMCL 更新が 5 回必要です。TF はスキャン取得時刻で照会されます。これらを満たして初めてナビゲーションが有効になります。

これらの教育用しきい値では、対称的な環境において共分散が小さい誤った解を排除できません。チェックを回避するのではなく、特徴的な形状と観測データを確認してください。

### 6.1.5 ビヘイビアツリーとライフサイクル

ビヘイビアツリーのノードは `SUCCESS`、`FAILURE`、`RUNNING` のいずれかを返します。シーケンスは子ノードを順に進め、フォールバックは代替手段を選択し、復旧ノードは再試行を管理します。

[コースのツリー](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/behavior_trees/navigate.xml)は、プランナーとコントローラーを選択し、定期的に経路を計算して追従します。その `RateController hz="0.5"` はグローバルな経路の再計画を 0.5 Hz に制限し、15 Hz のコントローラーとは異なります。起動時に、XML テンプレートのデフォルトコントローラーが指定されたものに置き換えられます。復旧にはコストマップのクリア、待機、回転、後退が含まれますが、復旧機能が利用可能でも成功は保証されません。

ライフサイクルの状態には `unconfigured`、`inactive`、`active` があります。地図作成時には Nav2 のナビゲーションノードは起動しません。ナビゲーションモードでは、未設定のノードが意図的に自己位置の再推定を待っている場合があります。

## パート B. シミュレーションプラットフォーム

### 6.1.6 環境とセンサーの制約

| 項目 | 基準構成 |
| --- | --- |
| OS / ROS | Ubuntu 22.04 / ROS 2 Humble |
| シミュレーター / ナビゲーション | 記録済みの実行では Fortress 6.16.0 / Nav2 1.1.20 |
| シャーシ | STEP 由来の差動駆動。安全側に設定したフットプリントは約 0.49 × 0.49 m |
| LiDAR | Fortress の `gpu_lidar`、720 × 32 本の規則的な光線、10 Hz |
| 視野角 | 水平 360°、垂直 −7°～52° |
| 測定範囲 | センサーの最大距離は 12 m、処理対象領域は 10 m |
| 地図作成 | 3D 点群の高さスライス → LaserScan → SLAM Toolbox |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/gazboo.png" alt="Actual Gazebo course world" /></div>

*図 6.1-2：壁、出入り口、棚があるため、開始位置から目標位置まで迂回する必要があります。*

この Gazebo インターフェースを開いたままにしてシャーシの物理的な動きを観察し、同時に RViz2 でスキャン、地図、経路を確認します。エンティティツリーを使って壁や棚を特定してください。地図作成中は、シャーシが出入り口を通過するにつれて地図が広がる様子を観察し、ナビゲーション中は、計画された通路に沿って進むことを確認します。Gazebo を一時停止するとシミュレーション時刻が止まるため、シミュレーションは実行したままにしてください。

これは完全な MID-360 シミュレーターではありません。提供されている [Livox プラグイン](https://github.com/Livox-SDK/livox_laser_simulation/tree/main)は ROS Melodic / Gazebo 9 を対象としており、Fortress に直接読み込むことはできません。このコースでは視野角を近似していますが、ネイティブの非反復走査、点ごとのタイミング、歪み補正、現実的なノイズは再現していません。`/livox/lidar` は `PointCloud2` であり、`CustomMsg` ではありません。

このレッスンでは、M5.1 のオドメトリとタイミングの概念、および M5.2 の地図作成とループ閉じ込みの原理を再利用し、Fortress の SLAM Toolbox を使って実行可能な 2D ワークフローを実装します。M5.1 の Fast-LIO2 を移行するには、さらに検証済みの点の型とタイミング、IMU の同期、外部パラメーターが必要です。

### 6.1.7 ファイルとフェーズ

`docs/M06-Localization-Navigation-and-Path-Planning/modules/` には、ビルドとセットアップの補助ツール、地図作成とナビゲーションの起動補助ツール、シャーシの記述、ナビゲーションパッケージが含まれています。このパッケージには、設定、アルゴリズムクライアント、ビヘイビアツリー、可視化、検証記録が格納されています。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/mapping_workflow.png" alt="Mapping and relocalization phase flow" /></div>

*図 6.1-3：地図を保存しても、実行中の起動モードは変わりません。自己位置推定の前に地図作成を停止してください。*

## パート C. 実行可能なワークフロー

既存の生センサーデータの bag がある場合は、[bag 実習のセクション 0](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)に従ってください。`ros2 bag play "$BAG"` に bag ディレクトリを渡し、`replay.launch.py mode:=mapping` を実行してオフラインで地図を作成します。Gazebo や `survey` は不要です。以下のセクション 6.1.8～6.1.10 では新たなオンライン取得を扱い、bag 実習のセクション 5 ではオフラインで地図を保存するコマンドを紹介します。その後、保存した地図を読み込み、実行中のシミュレーションまたは実機でナビゲーションを検証します。

### 6.1.8 ビルドとマッピングの開始

同じドメインで実行中の以前のシミュレーションを停止します。ターミナル A：

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_mapping.sh
```

不足している依存関係は、システムのインストール環境を変更せずに `build/m06_nav2_deps/` にダウンロード・展開されます。初回のダウンロードにはネットワーク接続が必要です。サーバーのみで実行する場合は `headless:=true rviz:=false` を追加します。

マッピング用のワールドにはコーンがありません。ナビゲーション時には、保存されたマップに存在しない障害物としてコーンが再配置されます。

ターミナル B：

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 topic info /livox/lidar
ros2 topic info /wheel/odometry
ros2 topic info /imu/data
ros2 topic info /odom
ros2 topic info /scan
ros2 run tf2_ros tf2_echo odom base_footprint
```

確認後、連続実行中の `tf2_echo` コマンドを Ctrl+C で停止します。コマンドを実行するすべてのターミナルでワークスペースを読み込んでください。

### 走査前にマッピングのバッグを記録する

入力と QoS の確認については、[記録の実習](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)に従ってください。別のターミナル C で次を実行します：

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/mapping_sim_01/bag"
```

B で `survey` を実行する前に、必要な入力のサブスクリプションを確認します。実機では、このシミュレーション用ランチャーではなく、M3 ドライバーとともに `real` を選択します。

### 6.1.9 走査とループ閉じ込み

```bash
ros2 run j501_navigation survey --output build/m06_results/survey.json
```

手動で選択した14個のウェイポイントからなる経路は、出入口を通過し、目標領域を網羅して、開始地点へ戻ります。制御には、事前に作成されたマップやシミュレーターの真値ではなく、オンライン SLAM の姿勢とリアルタイムのスキャンを使用します。これは学習用の走査であり、自律探索ではありません。

マップの拡張、壁の連続性、ループ閉じ込みを確認します。灰色の未知領域は、遮蔽されているか、物体の内部にある可能性があります。見栄えのために自由空間として埋めないでください。マッチングパラメーターを変更する前に、IMU、オドメトリ、TF、取得時刻を診断します。

### 6.1.10 占有マップと姿勢グラフの保存

A を実行したままロボットを停止します。B で次を実行します：

```bash
ros2 run j501_navigation save_map --output build/m06_maps/office
```

| 出力 | 用途 |
| --- | --- |
| `office.pgm`, `office.yaml` | Map Server、AMCL、Nav2 用の観測された占有情報 |
| `office_posegraph.posegraph`, `.data` | シリアライズされた SLAM の状態 |
| `office.metadata.json` | シミュレーションの座標フレーム間の関係。評価専用 |

このツールはリアルタイムの `/map` を保存し、SLAM のシリアライズを要求します。マッピングの代わりにシーンの YAML をラスタライズすることはありません。共有する場合は、`build/m06_maps/` の出力を任意の永続ディレクトリにコピーしてください。SLAM を停止する前に保存します。

保存後、C で Ctrl+C を押して記録プロセスの終了を待ち、`ros2 bag info build/m06_sessions/mapping_sim_01/bag` を実行します。オドメトリ、IMU、LiDAR、静的 TF の入力件数がゼロでないことと、走査全体が記録されていることを確認します。シミュレーションを再起動する前に、パラメーター、マップ、姿勢グラフを保管します。

### 6.1.11 再起動と自己位置の再推定

ターミナル A で Ctrl+C を押し、次を実行します：

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh
```

デフォルトでは `build/m06_maps/office.yaml` を読み込みます。マップが存在しない場合に、通知なく別のマップに置き換えることはありません。別の既存の実測マップを使用するには、次を実行します：

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh map:="$PWD/build/m06_maps/ekf/office.yaml"
```

このパスは、EKF マップが保存されたマシンにのみ存在します。新しくクローンした環境では、このレッスンのマッピング手順を実行してください。

C で新しいナビゲーション用バッグの記録を開始し、入力を確認してから B で自己位置を再推定します：

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/navigation_sim_01/bag"
```

B で次を実行します：

```bash
ros2 run j501_navigation relocalize --pose 0 0 0 \
  --output build/m06_results/relocalization.json
```

`"succeeded": true` が表示されるまで待ちます。代わりに RViz の **2D Pose Estimate** を使用し、ゆっくり回転させる方法もあります。`relocalize --global` はグローバル初期化を要求しますが、収束は保証されません。

```bash
ros2 topic echo /localization/metrics --once
ros2 topic echo /localization_ready --once
ros2 lifecycle get /bt_navigator
```

ナビゲーションは `active` になるはずです。自己位置推定の失敗を回避するために手動で有効化しないでください。

### 6.1.12 ナビゲーションと図の出力

```bash
ros2 run j501_navigation global_plan --planner astar --goal 9 5.7 0
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 9 5.7 0 --output build/m06_results/mapped_navigation.json
```

最初のスキャンを基準とするマップ上の目標はおよそ `(9,5.7)` で、フィクスチャ上では `(4.5,2.7)` です。両者の関係は次のとおりです：

```math
\mathbf p_{world}=R(\theta_0)\mathbf p_{map}+\mathbf t_0.
```

走査はワールド座標の平行移動 `(-4.5,-3)` 付近から始まります。最初のスキャン時の位置や向きが変わった場合は、RViz で目標を選び直す必要があります。

デフォルトのアルゴリズム表示には、緑色の初期参照、青色の自己位置推定軌跡、LiDAR の点群とボックスが表示されます。ナビゲーション後も A を実行したままにします：

```bash
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

出力は `build/m06_results/algorithm_view.png` と `.json` です。軌跡は推定された自己位置を示し、点群とボックスはタイムスタンプ付きの1つの検出フレームを示します。

ナビゲーション後、動作を停止して図を保存し、C の `navigation_sim_01/bag` の記録を終了して内容を確認します。両方のバッグ情報レポートと設定を提出してください。共通実習の `replay.launch.py` は、Gazebo を使用せずに、生のマッピング入力から EKF、検出、SLAM を再計算します。

## パート D. 結果とトラブルシューティング

### 6.1.13 検証結果の読み取り

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/mapping_drift_comparison.png" alt="Encoder-only and EKF measured maps" /></div>

*図 6.1-4：別々の実測走行。EKF により旋回時の事前推定が改善され、壁の傾きや重複が減少しました。*

[EKF マッピングの記録](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/environment.json)によると、占有セルから既知のシーン表面までの距離の95パーセンタイル値は、約 0.400 m から 0.075 m に減少しました。このオフラインの片方向指標は、未知領域の網羅性や全時間にわたる姿勢精度を測定するものではありません。シーンの形状情報が SLAM や EKF に入力されることはありません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/lidar_workflow.png" alt="Recorded mapping-to-navigation workflow" /></div>

*図 6.1-5：以前に記録されたパイプラインの実行結果。マップや設定のバージョンが異なる場合は、それぞれの測定結果を保持する必要があります。*

[EKF による自己位置の再推定](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/relocalization.json)と[ナビゲーション](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/navigation.json)の記録には、状態、誤差、サンプリングされた障害物との距離が示されています。接触サンプルがゼロであっても、継続的な安全性の証明や実機の受け入れを意味するものではありません。

### 6.1.14 トラブルシューティング

| 症状 | 最初に確認すること | 対応 |
| --- | --- | --- |
| ナビゲーターがなく、SLAM は存在する | まだマッピングモードになっていないか | 保存し、マッピングを停止して、ナビゲーションを開始する |
| ナビゲーターが未設定 | AMCL の初期値と確認項目 | 自己位置を再推定し、指標を確認する |
| `actual_trajectory_map: null` | 評価用メタデータとモード | 有効な自己位置推定の証拠にはならない |
| 壁が傾く、または重複する | IMU、オドメトリ、TF、タイムスタンプ | EKF の基準設定を復元し、再マッピングする |
| 目標がマップの外にある | フィクスチャと実測の座標が混在していないか | 現在のマップで目標を選択する |
| 新しいマップが読み込まれない | マップの絶対パスと保存時刻 | `map:=` を明示して再起動する |
| 青い軌跡が表示されない | 新しい起動、自己位置推定、動作 | `/lab/estimated_path` を確認する |

### 6.1.15 演習と未実施の実機作業

各パブリッシャーが一意になるように TF ツリーを描き、自己位置推定前のプランナーの状態を確認し、独自のマップと設定を保存し、2つの初期値を比較し、到達可能な3つの目標を試して実測結果または「未実施」を記録してください。各誤差指標の座標フレームと限界を説明してください。

| 実機の記録項目 | 状態 |
| --- | --- |
| シャーシドライバー、LiDAR、外部パラメーター | キャリブレーション待ち |
| 車輪と IMU の共分散および EKF | データ取得待ち |
| 現地マップと自己位置の再推定 | マッピング待ち |
| 軌跡、停止、終点誤差 | 低速試験待ち |
| 写真、動画、失敗事例 | 実験後に追加 |

実機では、シミュレーション時刻を無効にし、M3 の入力を再利用し、TF の重複を避け、ナビゲーション前にフットプリント、速度、制動距離、コマンドのタイムアウトを調整してください。

## 参考資料

- [Nav2 の概念](https://docs.nav2.org/rolling/getting_started/navigation_concepts/)：Humble との互換性を確認してください。
- [Nav2 Humble の起動](https://github.com/ros-navigation/navigation2/tree/humble/nav2_bringup)
- [SLAM Toolbox](https://github.com/SteveMacenski/slam_toolbox)
- [robot_localization](https://docs.ros.org/en/humble/p/robot_localization/)
- [Livox シミュレーションの要件](https://github.com/Livox-SDK/livox_laser_simulation/tree/main)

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
