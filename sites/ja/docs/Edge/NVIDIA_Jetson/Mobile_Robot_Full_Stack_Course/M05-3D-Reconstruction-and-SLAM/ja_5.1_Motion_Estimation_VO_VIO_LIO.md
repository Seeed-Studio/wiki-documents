---
title: "Jetson ロボットの運動推定：視覚オドメトリと LiDAR 慣性オドメトリ"
description: "移動ロボットのフルスタック講座：5.1 ロボットの動きの推定：ビジュアルオドメトリとLiDAR慣性オドメトリ"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_motion_estimation_vo_vio_lio
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHubリポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 5.1 ロボットの動きの推定：ビジュアルオドメトリとLiDAR慣性オドメトリ

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rtabmap-motion-estimation-ui.png" alt="RTAB-Map software interface: 3D trajectory visualization for robot motion estimation" /></div>

*画像出典：https://limo-agx.github.io/navigation_rtabmap.html*

前のレッスンでは、カメラ、LiDAR、IMUをJetsonに接続し、画像、点群、慣性計測データを取得する方法を学びました。しかし、ロボットが動き始めると、センサーデータを取得するだけでは不十分です。ロボットは、たった今どれだけ移動したのか、どの方向に移動したのか、現在の位置と向きはどうなっているのか、という基本的な問いにも答える必要があります。

このレッスンでは、この問いを出発点として、ロボットの動きの推定の基礎を紹介します。学習目標は次のとおりです：

1. **6自由度の位置姿勢を理解する**：ロボットが位置と回転をどのように表現するかを学ぶ。
2. **オドメトリの原理を習得する**：VO、VIO、LIOの仕組みを学ぶ。
3. **代表的なアルゴリズムを知る**：RTAB-Map、ORB-SLAM3、FAST-LIO2を学ぶ。
4. **ROS 2の実習を完了する**：オドメトリをリアルタイムで出力し、動きを観察する。

## 1. ロボットの動きの推定

ロボットが実環境で自律的に移動するには、まず基本的な問題を解決する必要があります。**ロボットは、自分がどれだけ移動し、現在どの方向を向いているかをどのように知るのでしょうか？** 人間は視覚や身体感覚などを通じて自分の動きを判断できますが、ロボットにはそのような生まれつきの能力はありません。カメラ、IMU、車輪エンコーダーなどのセンサーを使って、自身の運動状態を継続的に推定する必要があります。このプロセスを**ロボットの動きの推定**と呼びます。動きの推定は、ロボットの自己位置推定、地図作成、経路計画、自律ナビゲーションの重要な基盤です。以下では、RGB-Dカメラを例に、ロボットがセンサーデータから自身の動きをどのように推定するかを見ていきます。

### 1.1 環境の変化からロボットの動きを推定する

ロボットにRGB-Dカメラを取り付けたとします。時刻 $t_0$ にカメラがテーブルを捉え、ロボットが右に一定距離移動した後、時刻 $t_1$ に同じテーブルを再び捉えます。世界座標系におけるテーブルの位置は変わっていませんが、カメラ画像内での位置は変化しています。この視覚的な変化を分析することで、カメラ自身の動きを推定できます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-motion-estimation-static-scene.png" alt="Static scene example for motion estimation: the robot's position relative to the same table at times t₀ and t₁" /></div>

ここに、視覚による動きの推定の基本的な考え方が表れています。**静止した環境がカメラに対してどのように変化するかを観察し、カメラ自身の動きを推定します。**

一般的な動きの推定プロセスは、次の3つのステップで構成されます：

1. **シーンに共通する特徴を見つける**：`t₀` と `t₁` の2つのフレームで、テーブルの角や物体のエッジなど、繰り返し観測できる特徴点を特定し、対応付けます。
2. **空間的な幾何拘束を構築する**：カメラの内部パラメータと深度情報を組み合わせ、対応付けられた画像の特徴を3次元空間内の点に変換し、2つのカメラ座標系における位置関係を分析します。
3. **相対的な位置姿勢の変換を計算する**：これらの空間的な対応関係を最もよく説明する回転と並進を求め、`t₀` から `t₁` までのカメラの相対的な動きを得ます。

最後に、相対的な位置姿勢の変換 ΔT を使って、この動きを記述します。

ここでは、ロボットが世界における絶対位置を直接測定しているわけではないことに注意してください。代わりに、2つの観測の幾何学的な関係を通じて、**前の時刻からどれだけ移動し、回転したか**を推定します。これがビジュアルオドメトリ（VO）の基本的な考え方です。

### 1.2 相対的な動きから6自由度の位置姿勢へ

連続する2つのフレームを比較することで、カメラがどのように動いたかを推定できます。しかし、この動きを数学的にどのように記述すればよいのでしょうか？ 3次元空間を移動するロボットの場合、移動距離を知るだけでは不十分です。位置と向きの両方を記述する必要があります。そのため、3次元剛体の完全な位置姿勢は通常、6つの自由度（6DoF）を持ちます。

3つの並進自由度は、3つの座標軸に沿った位置の変化を表します。すなわち、X軸、Y軸、Z軸に沿った並進です。3つの回転自由度は、各軸周りの向きの変化を表します。すなわち、ロール、ピッチ、ヨーです。

したがって、**6自由度 = 3つの並進自由度 + 3つの回転自由度**です。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-6dof-pose.png" alt="6DoF pose composition: 3 translational and 3 rotational degrees of freedom" /></div>

SLAMやロボティクスでは、3次元剛体の位置と向きを統一的に記述するために、一般的に4×4の同次変換行列が使われます：

$$T = \begin{bmatrix}R & t \\0_{1 \times 3} & 1\end{bmatrix}$$

ここで：

- **R** は、3次元空間内の向きを表す3×3の回転行列です。
- **t** は、位置を表す3×1の並進ベクトルです。
- **T** は、特殊ユークリッド群 SE(3) に属し、3次元剛体の完全な変換を表します。

位置とオイラー角を別々に保存する場合と比べ、同次変換行列を使うと、座標変換や連続する動きの合成が容易になります。

RGB-Dカメラの例に戻りましょう。ロボットの起動時にカメラが初期位置 `t₀` にあり、この位置を基準座標系の原点と仮定して、初期位置姿勢を $T_0 = I_{4 \times 4}$ とします。ロボットが `t₁` に移動すると、視覚による動きの推定アルゴリズムが `t₀` から `t₁` への相対的な位置姿勢の変換 ΔT₀ を計算します。このとき、基準座標系におけるカメラの新しい位置姿勢は $T_1 = T_0 \Delta T_0$ と表せます。ロボットがさらに `t₂` に移動すると、$T_2 = T_1 \Delta T_1$ となります。この関係は、任意の連続する2時刻に一般化できます。

位置姿勢の更新は右からの行列の乗算によって行います。連続する時刻間の動きを継続的に推定し、順に合成することで、初期位置に対するロボットの連続的な位置姿勢と軌跡が得られます。これが**オドメトリ**の基本的な仕組みです。連続する2つのフレーム間の時間間隔も分かれば、位置姿勢の変化からロボットの平均並進速度と平均角速度を推定できます。

> ビジュアルオドメトリが直接推定するのはカメラの動きであることを強調しておきます。ロボットの車体自体の位置姿勢を得るには、カメラと車体の間の固定された取り付け変換も考慮する必要があります。

### 1.3 なぜ動きの推定にはドリフトが生じるのか？

上の式から、ロボットの現在の位置姿勢は、それまでのすべての時刻における動きの推定結果に依存します。しかし、実環境では、個々の動きの推定に誤差が含まれる可能性があります。相対的な動きの誤差が継続的に蓄積し、推定軌跡が実際の軌跡から徐々にずれていく現象を**オドメトリドリフト**と呼びます。誤差には、例えば次のような多くの原因があります：

- 画像のぼけやテクスチャの不足により、特徴の対応付けが不正確になる。
- 深度カメラの測定ノイズにより、3次元点の位置の精度が低下する。
- シーン内の移動物体が、静止した環境の幾何学的な推定を妨げる。
- カメラの急速な回転や振動により、連続するフレーム間の対応付けが難しくなる。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-odometry-drift.png" alt="Odometry drift illustration: the true trajectory (green) and the estimated trajectory (orange) gradually separate over motion" /></div>

これは、動きの推定だけに頼ることの重要な限界も示しています。**動きの推定によって、ロボットは「前の時刻からどれだけ移動したか」を知ることができますが、局所的に蓄積した動きだけでは長期的な位置精度を保証できません。**

そのため、実用的なSLAMシステムでは通常、蓄積した位置姿勢の誤差を抑制・補正するために、地図内の安定した特徴、過去の観測、ループ閉じ込み検出、全体最適化などの追加の仕組みが必要です。まずは基本的な理解を整理しましょう。**動きの推定は連続する時刻間の相対的な動きを求め、オドメトリはそれらの推定結果を順に合成して軌跡を得ます。さらにSLAMは、環境地図と複数時刻の観測を活用して、長期的な自己位置推定と地図作成の整合性を高めます。**

## 2. VO、VIO、LIOの違い

ロボットはさまざまなセンサーを使って自身の動きを推定できますが、これらの手法はそれぞれ異なります。

<table>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-vo-feature-matching.png" alt="Visual Odometry: ORB feature extraction and brute-force matching diagram" />
    </td>
    <td>
      <strong>VO — ビジュアルオドメトリ</strong><br/>
      連続する画像内の特徴点の位置、測光情報、シーンの幾何形状からカメラの動きを推定します。<br/>
      RGB-D、ステレオ、または十分な視覚的テクスチャがある環境に適しています。
    </td>
  </tr>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-vio-sensor-rig.png" alt="Visual-Inertial Odometry: sensor rig combining a camera and an IMU" />
    </td>
    <td>
      <strong>VIO — 視覚慣性オドメトリ</strong><br/>
      カメラと IMU を使用します。視覚情報が環境に関する制約を提供し、IMU が高頻度の慣性予測を提供します。<br/>
      高速で移動するロボットや、滑らかな姿勢推定が必要な場面に適しています。
    </td>
  </tr>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-lio-livox-mid360.png" alt="LiDAR-Inertial Odometry: Livox MID-360 point cloud and motion pose visualization" />
    </td>
    <td>
      <strong>LIO — LiDAR 慣性オドメトリ</strong><br/>
      LiDAR と IMU を使用し、3D 点群の幾何学的マッチングと慣性制約によって動きを推定します。<br/>
      周囲の照明に依存しませんが、幾何形状が均一な環境では性能が低下する場合があります。
    </td>
  </tr>
</table>

**代表的なアルゴリズムの比較：**

| アルゴリズム | 技術的アプローチ | 主な特徴 | このレッスンでの役割 |
|-|-|-|-|
| ORB-SLAM3 | 特徴点ベースの SLAM、IMU を融合可能 | ループ閉じ込み、再位置推定、マルチマップ | 概念の理解 |
| OpenVINS | MSCKF フィルターベースの VIO | リアルタイムの視覚慣性推定 | 発展学習 |
| RTAB-Map Odometry | RGB-D / ステレオオドメトリ | 完備された ROS 2 インターフェース、実験が容易 | 中心となる実習 |
| FAST-LIO2 | LiDAR と IMU の密結合 | 反復 EKF と ikd-Tree | 発展実験 |
| LIO-SAM | LiDAR と IMU の因子グラフ | オドメトリとグラフ最適化 | 概念の理解 |

このレッスンでは、動き推定アルゴリズムとして Fast-LIO2 を選択します。Livox MID-360 の点群と IMU データを使用して、リアルタイムの LiDAR 慣性オドメトリ（LIO）を実現します。この実験では、ロボットの姿勢、軌跡、蓄積されたドリフトの観察に重点を置き、完全な SLAM のループ閉じ込み最適化は扱いません。

## 3. ROS 2 はロボットの動きをどのように表現するか

ここまで紹介した内容はすべて理論です。実際の開発では、動き推定アルゴリズムごとに実装が異なりますが、マッピング、ナビゲーション、経路計画などのロボットシステムの各モジュールは、いずれもこれらのアルゴリズムが出力する動きの情報を必要とします。異なるアルゴリズムの結果を、他のモジュールで統一的に利用するにはどうすればよいでしょうか。また、カメラ、LiDAR、ロボット本体の位置関係をどのように表せばよいでしょうか。

これらの問題を解決するために、ROS 2 は標準化されたデータ通信と座標変換の仕組みを提供しています。次の2つの重要な概念を理解する必要があります：

- オドメトリ（オドメトリメッセージ）：ロボットの現在の位置、向き、移動速度を表します。
- TF2（座標変換システム）：ロボットのさまざまな座標フレーム間の位置と向きの関係を管理します。

### 3.1 オドメトリ：ロボットの運動状態の統一表現

動き推定を RTAB-Map、FAST-LIO2、車輪エンコーダーのどれで行う場合でも、最終的には結果を ROS 2 に提供する必要があります。ROS 2 はオドメトリ情報用の標準メッセージ型 `nav_msgs/msg/Odometry` を定義しており、主に次のデータが含まれます：

| データ | 意味 | 例 |
|-|-|-|
| 位置 | ロボットの現在位置 | X=2m, Y=1m |
| 向き | ロボットの現在の向き | 90°の方向 |
| 並進速度 | 並進速度 | 0.5 m/s |
| 角速度 | 角速度 | 0.2 rad/s |
| 共分散 | 推定値の不確かさ | 姿勢と速度の共分散 |

例えば、ロボットが前進すると、動き推定アルゴリズムはこのデータを継続的に更新し、ROS 2 トピックを通じて配信します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-odom-architecture.png" alt="ROS 2 odometry architecture: the motion estimation algorithm publishes standard Odometry messages on the /odom topic to RViz2, state estimation and navigation modules" /></div>

このように、他のモジュールは動き推定アルゴリズムの内部実装を意識する必要がありません。対応するトピックを購読するだけでロボットの運動状態を取得でき、機能間の疎結合が実現します。

### 3.2 TF2：ロボットの各部の座標フレームを統一する

オドメトリは、運動データをどのように伝達するかという問題を解決します。しかし、実際のロボットには別の問題があります。異なるセンサーのデータは通常、異なる座標フレームで表されます。例えば、カメラがカメラの1メートル前方にある物体を検出しても、ロボットのナビゲーションシステムはシャーシを基準とした物体の位置を知る必要があります。カメラとシャーシは異なる位置に取り付けられているため、座標変換が必要です。ROS 2 では、TF2 がこれらの座標関係を管理します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-tf-coordinate-frames.png" alt="Coordinate frames of a mobile robot: map, odom, base_link and camera_link / lidar_link" /></div>

上の図は、移動ロボットで一般的に使用される座標フレームを示しています。ここでの重要な点は、オドメトリがロボットの動きを示す一方、TF2 はそれらの動きやセンサーの観測結果がどの座標フレームを基準に表されているかを示すことです。

### 3.3 ROS 2 で運動情報を確認する

Jetson で動き推定アルゴリズムを起動した後、いくつかの簡単なコマンドで結果を確認できます。

1. **オドメトリメッセージとその更新頻度を確認する：**

```bash
ros2 topic echo /odom --once
ros2 topic hz /odom
```

2. **座標変換を確認する**

システムがすでに `odom → base_link` を配信しているとします：

```bash
ros2 run tf2_ros tf2_echo odom base_link
```

このコマンドは、オドメトリ座標フレームを基準としたロボットの並進と回転を継続的に出力します。

3. **RViz2 で可視化する**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rviz2-odometry.jpg" alt="Visualizing the robot motion state in RViz2: Odometry and TF displays" /></div>

RViz2 で `Fixed Frame` を `odom` に設定し、Odometry と TF の表示コンポーネントを追加すると、ロボットの運動状態と座標関係を直感的に観察できます。オドメトリアルゴリズムによってトピック名や座標フレームの設定が異なる場合があるため、必ず実行時の実際の出力を確認してください。

## 4. Jetson での実習

ここまで、ロボットの動き推定の基礎と、ROS 2 がオドメトリと TF2 を使ってロボットの動きを表現する方法を紹介しました。次に、Jetson と Livox MID-360 LiDAR を使用して Fast-LIO2 を導入し、点群と IMU データからロボットの位置と向きをリアルタイムで推定して、RViz2 で軌跡を観察します。

この実験では、次の3つの疑問に焦点を当てます：

1. Fast-LIO2 は LiDAR と IMU のデータをどのように受信するか？
2. ROS 2 を通じてリアルタイムの位置、向き、軌跡をどのように確認するか？
3. ロボットの移動中にオドメトリはどのように更新され、なぜドリフトが発生するか？

### 4.1 Livox-SDK2 のインストール

Livox-SDK2 は、Livox LiDAR を接続するための低レベルのソフトウェア開発キットです。まず、SDK をダウンロードします：

```bash
cd ~
git clone https://github.com/Livox-SDK/Livox-SDK2.git
```

ディレクトリに移動し、ビルドしてインストールします：

```bash
cd ~/Livox-SDK2
mkdir build && cd build

cmake ..
make -j
sudo make install
```

インストール後、SDK に付属するサンプルプログラムを使用して、正常に起動するか確認できます：

```bash
cd ~/Livox-SDK2/build/samples/livox_lidar_quick_start
./livox_lidar_quick_start /home/$USER/Livox-SDK2/samples/livox_lidar_quick_start/mid360_config.json
```

SDK が正常に起動すれば、低レベルソフトウェアのインストールは基本的に完了です。LiDAR が接続されていない場合は、デバイス接続に関するメッセージが表示されることがあります。

### 4.2 Livox ROS 2 ドライバーのインストール

SDK のインストール後、MID-360 が点群と IMU データを配信できるように ROS 2 ドライバーを設定します。

1. **ドライバーをダウンロードする**

```bash
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
git clone https://github.com/Livox-SDK/livox_ros_driver2.git
```

2. **ドライバーをビルドする**

```bash
cd ~/ros2_ws
colcon build --packages-select livox_ros_driver2 --cmake-args -DROS_EDITION=ROS2 -DDISTRO_ROS=humble
source install/setup.bash
```

### 4.3 MID-360 のネットワーク設定とセンサーデータの確認

MID-360 は Ethernet を介して Jetson と通信します。ドライバーを実行する前に、Jetson の有線ネットワークインターフェースを LiDAR と同じサブネットに設定します。この実験では、次のネットワーク設定を使用します：

| 項目 | 設定値の例 |
|-|-|
| Jetson の有線 IP | 192.168.1.5（固定） |
| サブネットマスク | 255.255.255.0 |
| ゲートウェイ | 192.168.1.1 |
| MID-360 の IP | デフォルト |

LiDAR の設定ファイルも変更する必要があります：

```bash
...
"lidar_configs" : [
  {
    "ip" : "192.168.1.3",
    ...
  }
]
...
```

設定後、MID-360 ドライバーを起動します：

```bash
cd ~/ros2_ws
source /opt/ros/humble/setup.bash
source install/setup.bash
ros2 launch livox_ros_driver2 rviz_MID360_launch.py
```

正常に動作していれば、RViz2 でリアルタイムに更新される3D 点群を確認できます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rviz2-livox-pointcloud.png" alt="Real-time updating 3D point cloud in RViz2" /></div>

センサーデータがパブリッシュされていることをさらに確認するには、新しいターミナルを開きます：

```bash
source ~/ros2_ws/install/setup.bash
ros2 topic list
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-topic-list-livox.png" alt="Running ros2 topic list in a terminal to view published topics" /></div>

点群と IMU のトピックを確認します：

```bash
ros2 topic hz /livox/lidar
ros2 topic hz /livox/imu
```

IMU メッセージを表示します：

```bash
ros2 topic echo /livox/imu --once
```

正常な状態では、IMU メッセージに角速度 `angular_velocity`、線形加速度 `linear_acceleration`、タイムスタンプ `header.stamp` が含まれます。点群と IMU の両方が安定してパブリッシュされていることを確認してから、Fast-LIO2 の導入を続けてください。

### 4.4 Fast-LIO2 のインストールと設定

Fast-LIO2 は、LiDAR と慣性センサーを密結合した状態推定手法を使用し、IMU による高頻度の動き予測と点群の幾何学的マッチングを組み合わせて、センサーの位置と姿勢を継続的に計算します。

1. **依存関係をインストールする**

```bash
sudo apt install -y libeigen3-dev libpcl-dev
sudo apt install -y ros-humble-pcl-conversions ros-humble-pcl-ros
```

2. **Fast-LIO2 の ROS 2 版をダウンロードする**

```bash
cd ~/ros2_ws/src
git clone --recursive https://github.com/Ericsii/FAST_LIO_ROS2.git
```

3. **Fast-LIO2 をビルドする**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash
colcon build --packages-select fast_lio --symlink-install --cmake-args -DCMAKE_BUILD_TYPE=Release
source install/setup.bash
```

4. **MID-360 のパラメーターを設定する**

Fast-LIO2 の設定ファイルを開きます：

```bash
vim ~/ros2_ws/src/FAST_LIO_ROS2/config/mid360.yaml
```

点群と IMU のトピックを確認します：

```yaml
common:
    lid_topic: "/livox/lidar"
    imu_topic: "/livox/imu"
```

LiDAR と IMU の外部パラメーター設定も確認してください。MID-360 内蔵 IMU の設定は、デバイスとドライバーの実際の座標関係に従う必要があります。他のセンサーの外部パラメーターを安易に使用しないでください。

初めて導入する場合は、オンライン外部パラメーター推定を無効にできます：

```yaml
extrinsic_est_en: false
```

その場合、アルゴリズムは設定ファイルの固定外部パラメーターを使用します。

### 4.6 Fast-LIO2 の起動

設定後、2 つのターミナルでドライバーとアルゴリズムを起動します。

**ターミナル A：Livox ドライバーを起動する**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash

ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-livox-driver-log.png" alt="Livox driver startup terminal log" /></div>

**ターミナル B：Fast-LIO2 を起動する**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash

ros2 launch fast_lio mapping.launch.py \
  config_file:=mid360.yaml \
  rviz:=true
```

起動後、システムが初期状態の推定を完了できるよう、まず MID-360 を約 5～10 秒間静止させます。その後、LiDAR をゆっくり動かし、RViz2 でリアルタイムに更新される点群と軌跡を観察します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-fastlio2-rviz2-trajectory.png" alt="Fast-LIO2 real-time updating point cloud and trajectory in RViz2" /></div>

### 4.7 リアルタイムのオドメトリデータの表示

セクション 3 では、ROS 2 が `nav_msgs/msg/Odometry` を使用してロボットの運動状態を表す方法を紹介しました。ここでは、Fast-LIO2 の実際の出力を使ってこの仕組みを確認します。

3 つ目のターミナルを開きます：

```bash
source ~/ros2_ws/install/setup.bash
ros2 topic list
```

Fast-LIO2 がパブリッシュする `/Odometry` トピックを探します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-topic-list-odometry.png" alt="Locating the /Odometry topic in the ros2 topic list output" /></div>

まず、メッセージ型を確認します：

```bash
ros2 topic info /Odometry
```

次に、リアルタイムのメッセージを 1 件表示します：

```bash
ros2 topic echo /Odometry --once
```

正常な状態では、現在の位置と姿勢を含む `pose` などのオドメトリフィールドを確認できます。

1. **位置の変化を観察する**

```bash
ros2 topic echo /Odometry \
  --field pose.pose.position
```

LiDAR を静止させ、初期位置を記録します。次に LiDAR を直線に沿ってゆっくり動かし、X、Y、Z 座標の変化を観察します。これらの座標は基準座標系に対するセンサーの位置を表しており、ロボットのシャーシの前後左右の方向に必ずしも直接対応するわけではないことに注意してください。

2. **姿勢の変化を観察する**

```bash
ros2 topic echo /Odometry \
  --field pose.pose.orientation
```

LiDAR をゆっくり回転させ、クォータニオンのデータが変化するか確認します。これは、先ほど紹介した 6DoF 姿勢の 3 つの回転自由度に対応します。

3. **オドメトリの更新レートを確認する**

```bash
ros2 topic hz /Odometry
```

レート情報が継続的に出力されていれば、Fast-LIO2 はオドメトリデータをパブリッシュしています。

### 4.8 RViz2 で軌跡を観察する

データを確認したら、RViz2 で動きの推定結果をより直感的に観察できます。Fast-LIO2 を実行したまま、RViz2 で点群と軌跡の表示を確認し、実際にパブリッシュされているトピックに合わせて Odometry、Path、TF の表示コンポーネントを設定します。最初の実験では、壁、ドア枠、柱、廊下など、明確な幾何学的構造を持つ屋内環境を選んでください。

正常な状態では、デバイスの移動に伴い、Fast-LIO2 がセンサーの位置と姿勢を継続的に更新します。移動中に軌跡が飛ぶ、点群が引き伸ばされる、または明らかなゴーストが現れる場合は、IMU データ、タイムスタンプ、LiDAR と IMU の外部パラメーター、および急速な回転や強い振動が発生していないかを確認してください。

## 5. まとめ

このレッスンでは、ロボットの動き推定の基礎、VO、VIO、LIO、ROS 2 オドメトリの仕組みを紹介し、Fast-LIO2 を使ってリアルタイムの位置・姿勢推定と軌跡の可視化を実装しました。

**動き推定はロボットの運動状態を継続的に追跡できますが、長期的な誤差の蓄積を避けることは困難です。** 次のレッスンでは、環境地図を構築し、グローバル最適化を行うための SLAM 技術を学びます。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
