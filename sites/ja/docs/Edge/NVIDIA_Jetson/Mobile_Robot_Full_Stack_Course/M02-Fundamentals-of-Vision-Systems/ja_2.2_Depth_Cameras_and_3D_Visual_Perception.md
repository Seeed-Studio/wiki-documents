---
title: "Jetson の深度カメラと 3D 視覚認識の基礎"
description: "移動ロボットのフルスタックコース：2.2 深度カメラと3D視覚認識"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_depth_cameras_d_visual_perception
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 2.2 深度カメラと3D視覚認識

### コースの目標

このセクションを修了すると、深度カメラを3D認識の入力として活用できるようになります。まず、どの深度計測技術がどのような場面に適しているかを判断し、公式の ROS 2 ドライバーを起動して位置合わせ済みの RGB-D データとカラー点群を取得します。次に、座標変換によって深度ピクセルが3D点になる仕組みを理解し、RViz2 で結果を確認します。必須項目を終えた後は、同期機能を備えた点群ノードの自作、Open3D による可視化、深度フィルタリングにも挑戦できます。

| 段階 | 作業内容 | 確認できる結果 |
| --- | --- | --- |
| 接続 | 公式の ROS 2 ドライバーで Gemini 2 を起動する | RGB、深度、CameraInfo のトピックが表示される |
| 位置合わせ | 深度画像とカラー画像の位置合わせを有効にする | 深度画像のエッジがカラー画像と一致する |
| 点群 | 公式のカラー点群を有効にし、RViz2 で確認する | 点群の座標フレーム、色、形状が正しい |
| 応用 | 逆投影、同期、フィルタリングを理解する | 自作の点群ノードを説明し、変更できる |

### ハードウェア一覧

| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/X4rubDsSdogV0hxOxH0cUOpCnif.png" alt="Orbbec Gemini 2" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/WDPJbqqEAo80bExmNa1cx4gXnyb.png" alt="reComputer Robotics J5012" /> |
| --- | --- |
| [Orbbec Gemini 2](https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html) | [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) |

- 深度カメラ：Orbbec Gemini 2（USB3 インターフェース、アクティブステレオ IR 深度計測技術、6軸 IMU 内蔵、ハードウェアによる RGB-D 同期と深度画像の位置合わせに対応）。
- コンピューティングプラットフォーム：reComputer Robotics J5012（NVIDIA Jetson AGX Orin、または ROS 2 Humble 以降の要件を満たす同等の x86/ARM コンピューティングプラットフォーム）。
- ケーブル：USB3.0 データケーブル（Gemini 2 をコンピューティングプラットフォームに接続するため）。

公式ドキュメント：[OrbbecSDK_ROS2 Wrapper v2 ドキュメント](https://orbbec.github.io/OrbbecSDK_ROS2/)。ドライバーのパラメーターとトピックはバージョンによって変わります。実習中は、使用するマシンでの `ros2 topic list -t` の出力と最新の公式ドキュメントを参照してください。

### 前提知識

- ROS 2 の基礎：ノード、トピック、メッセージ型、および `ros2 launch` による起動方法を理解していること。
- 線形代数の基礎：同次座標、および回転行列と並進ベクトルの合成。

---

### 理論の要点

#### 1. 深度計測技術の比較

現在主流の民生用・産業用深度カメラには、主に3つの技術方式があり、それぞれ精度、測距距離、光干渉への耐性、コスト、消費電力にトレードオフがあります。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/JxILbxDM8oIEgBxeFgqcrAMYnDd.jpg" alt="Comparison of three depth technologies" /></div>

| 技術方式 | 基本原理 | 利点 | 制約 |
| --- | --- | --- | --- |
| 構造化光 | 既知の符号化された赤外線スペックル／縞パターンを投影し、物体表面でのパターンの変形から視差を計算して、三角測量により深度を求める。 | 近距離での精度が高い。テクスチャの少ない表面に適している。消費電力が比較的低い。 | 強い光の影響を受けやすい。複数のデバイスを同時に使用するとパターンのクロストークが発生する。測距距離は通常3 m以下。 |
| ステレオビジョン | 左右の赤外線または可視光カメラで人間の両眼視差を模倣する。ステレオマッチングアルゴリズム（SGBM、BM など）で視差マップを計算し、基線長と焦点距離から深度を求める。 | アクティブ IR テクスチャによりテクスチャの少ない領域での性能が向上する。測距範囲が広い。通常、屋内や半屋外で良好に動作する。 | テクスチャのない領域ではマッチングが難しい。計算量が多い。距離が長くなると精度が低下する。 |
| ToF（飛行時間法） | 変調した赤外光をシーンに照射し、光パルスの往復による位相差または飛行時間から各ピクセルの距離を直接計算する。 | ステレオマッチングが不要。テクスチャの影響を受けにくい。小型モジュールで高いフレームレートを実現できる。 | マルチパス干渉（MPI）の影響を受けやすい。近距離での精度は中程度。直射日光下では SNR が低下する。 |

> このセクションで使用する Orbbec Gemini 2 は、アクティブステレオ IR 方式を採用しています。2台の赤外線カメラが視差の三角測量によって深度を求め、アクティブ IR テクスチャがテクスチャの少ない表面のマッチングを補助します。6軸 IMU を内蔵し、ハードウェアによる RGB-D 同期と D2C 位置合わせに対応しています。ただし、強い日光、反射面、遮蔽、長距離は依然として深度データの品質を低下させます。

#### 2. 深度画像とカラー画像の外部パラメーターによる位置合わせ

深度カメラには通常、深度センサー（IR/ToF）とカラーセンサー（RGB）という2つの独立した撮像ユニットが搭載されています。両者の光学中心は一致せず、固定された外部パラメーターの関係（回転 `R` と並進 `t`）があります。深度画像とカラー画像を単純に重ねるとピクセルがずれるため、深度画像の位置合わせが必要です。

位置合わせの目標：深度画像の各ピクセルをカラーカメラの座標フレームに対応付け、深度値と RGB ピクセルを1対1で対応させることで、位置合わせ済みの RGB-D データを生成します。

基本的な変換手順：

1. 深度画像の各ピクセル `(u_d, v_d)` について、深度値 `Z` と深度カメラの内部パラメーター `K_d` を組み合わせ、深度カメラの座標フレーム内の3D点 `P_d = (X_d, Y_d, Z_d)` に逆投影します。
2. 深度からカラーへの外部パラメーター `(R_{d2c}, t_{d2c})` を使って、点をカラーカメラの座標フレームに変換します：`P_c = R_{d2c} · P_d + t_{d2c}`。
3. カラーカメラの内部パラメーター `K_c` を使って `P_c` をカラー画像平面に投影し、対応するピクセル座標 `(u_c, v_c)` を求めます。
4. 位置合わせ済み深度画像の位置 `(u_c, v_c)` に深度値 `Z_c = P_c.z` を書き込みます。値が書き込まれなかったピクセルは無効（0 または NaN）としてマークします。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Uu6vbimB2oTW8AxixW1cKnnbnWd.jpg" alt="Depth alignment D2C" /></div>

> 外部パラメーターのキャリブレーション精度は、位置合わせの品質に直接影響します。通常は工場出荷時のキャリブレーションで十分ですが、レンズを交換した場合や機械構造が変形した場合は、Kalibr または MATLAB Stereo Camera Calibrator で再キャリブレーションしてください。

#### 3. 点群の生成：RGB-D → PointCloud2

点群は3D空間内の離散的な点の集合です。各点には少なくとも3D座標 `(x, y, z)` が含まれ、色、法線、強度などの追加属性を持つこともあります。RGB-D データから点群への変換は、基本的に深度画像のピクセルごとの逆投影です。

逆投影の式（ピンホールモデル）：位置合わせ済み深度画像のピクセル `(u, v)` の深度値を `Z`、カメラの内部パラメーターを `K = [[f_x, 0, c_x], [0, f_y, c_y], [0, 0, 1]]` とすると、3D座標は次のようになります。

`X = (u - c_x) · Z / f_x`
`Y = (v - c_y) · Z / f_y`
`Z = Z`（深度値。通常はメートル単位）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Npa9berNHonc9txRidOcFjaTnJe.jpg" alt="Back-projection produces a point cloud" /></div>

ROS 2 の `PointCloud2` メッセージ構造の要点：

- `header.frame_id`：点群の基準フレーム。通常はカメラの光学フレーム（例：`camera_color_optical_frame`）。
- `height` / `width`：点群の配置。構造化点群は画像の2次元構造を保持し、`height` は画像の行数を表します。非構造化点群では `height=1` です。
- `fields`：フィールドの記述。一般的な組み合わせは `x, y, z`（FLOAT32）+ `rgb`（FLOAT32、パックされた RGB バイト列）、または `r, g, b`（UINT8）です。
- `point_step` / `row_step`：それぞれ1点および1行のバイト単位のストライド。`data` は生のバイト配列です。

よく使用されるライブラリ：

- PCL（Point Cloud Library）：点群処理で最も一般的な C++ ライブラリ。`pcl::PointCloud<pcl::PointXYZRGB>` と ROS 2 メッセージ間の変換機能（`pcl_conversions`）を提供します。
- Open3D：Python と C++ の両方に対応し、使いやすい API を備えているため、迅速なプロトタイピングと可視化に適しています。
- depth_image_proc（ROS 2 パッケージ）：コードを自作することなく、起動設定によって深度画像を点群に変換します。

---

### 演習

> この実習で使用するコンピューティングプラットフォームは reComputer Robotics J5012（NVIDIA Jetson AGX Orin）、カメラは Orbbec Gemini 2、ソフトウェアシステムは JetPack 6.2.1 です。まず、お使いの環境が一致しているか確認してください。バージョンが異なる場合は、以下のインストールコマンドや起動コマンドを適宜調整する必要があります。

#### タスク1：深度カメラを接続して ROS 2 の PointCloud2 トピックを配信する

目標：深度カメラのハードウェアを接続し、公式の ROS 2 ドライバーを起動して、位置合わせ済みの RGB-D データを取得し、`sensor_msgs/PointCloud2` トピックとして配信します。

ステップ A：ハードウェアの接続とドライバーのインストール

Orbbec Gemini 2（USB3）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/XQj0bCCHXotbQgxEjJgcHjcsnoc.png" alt="Gemini 2 USB3 connection" /></div>

1. USB3.0ケーブルを使用してGemini 2をJ5012のUSB3.0ポートに接続します（USB2.0とUSB3.0の違いに注意してください。USB2.0の帯域幅では、深度ストリームとカラーストリームを同時に転送するには不十分です）。
2. Orbbec ROS 2ドライバーをソースからビルドしてインストールします（リポジトリのクローン、依存関係のインストール、udevルールのインストール、ビルド、デバイス認識の確認を行います）。

```bash
mkdir -p ~/ros2_ws/src && cd ~/ros2_ws/src && git clone https://github.com/orbbec/OrbbecSDK_ROS2.git && sudo apt install libgflags-dev nlohmann-json3-dev ros-$ROS_DISTRO-image-transport ros-${ROS_DISTRO}-image-transport-plugins ros-${ROS_DISTRO}-compressed-image-transport ros-$ROS_DISTRO-image-publisher ros-${ROS_DISTRO}-camera-info-manager ros-$ROS_DISTRO-diagnostic-updater ros-$ROS_DISTRO-diagnostic-msgs ros-$ROS_DISTRO-statistics-msgs ros-${ROS_DISTRO}-backward-ros libdw-dev && cd ~/ros2_ws/src/OrbbecSDK_ROS2/orbbec_camera/scripts && sudo bash install_udev_rules.sh && sudo udevadm control --reload-rules && sudo udevadm trigger && cd ~/ros2_ws/ && colcon build --packages-select orbbec_camera --cmake-args -DCMAKE_BUILD_TYPE=Release -DOpenCV_DIR=/usr/lib/cmake/opencv4 && source ./install/setup.bash && ls /dev/video*
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/B0O9bezNToWUmZxDsbIctK52ncR.png" alt="Orbbec ROS2 build output" /></div>
<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/RuWrbanQdo4uh6xDqpRc9pGynpd.png" alt="Video device list" /></div>

ステップB：カメラドライバーノードを起動する

Gemini 2カメラノードを起動し、深度の位置合わせとカラー点群の配信を有効にします。

```bash
ros2 launch orbbec_camera gemini2.launch.py \
  depth_registration:=true \
  enable_point_cloud:=true \
  enable_colored_point_cloud:=true
```

起動後、次のコマンドでトピックを確認します。

```bash
ros2 topic list | grep camera
# 检查彩色图、深度图与点云话题
ros2 topic hz /camera/depth_registered/points
ros2 topic info /camera/depth_registered/points
ros2 topic echo /camera/color/camera_info --once
```

> `depth_registration:=true`は深度画像をカラーカメラの座標系に位置合わせするため、`/camera/depth_registered/points`で配信されるカラー点群の各点がRGBピクセルに直接対応します。位置合わせが無効な場合、点群は深度カメラの座標系で表され、色を付けるには追加の参照マッピングが必要です。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Xhvgb0LbHoy1wOxdOVPcO1FenWe.png" alt="Camera topic list" /></div>

ステップC（上級）：独自の点群ノードを作成する

得られる結果：`pointcloud_utils`はRGB画像、D2Cで位置合わせされた深度画像、カラーカメラの`CameraInfo`を購読し、`/camera/points`でカラー点群をリアルタイムに配信します。

なぜ`depth_image_proc`を使わずに自分で作成するのでしょうか？`depth_image_proc`はコードを書かずに深度画像を点群に変換できますが、このセクションでは、逆投影と時刻同期という2つの重要なステップを理解するために、あえてノードを自作します。これらは、後でパラメーターの調整、フィルターの追加、複数フレームの融合を行う際に変更する箇所です。

> 開始する前に、ステップAとBを完了し、公式の`/camera/depth_registered/points`が正常に配信されることを確認してください。自作ノードはカメラドライバーの代わりではなく、位置合わせ済みのRGB-Dデータを変更可能なPointCloud2に変換します。
>
> 注：現在、元のリポジトリには`rgbd_to_pointcloud`と`open3d_viewer`の2つのノードしかありません。起動ファイルも、ワンクリックで実行できる`start_orbbec_rviz.sh`スクリプトもありません。カメラノード、自作ノード、RViz2は、それぞれ別の3つのターミナルで手動起動する必要があります。

ステップC1：コードをクローンしてビルドする

```bash
mkdir -p ~/ros2_ws/src

# 方式 A：拷贝本课程仓库随附的代码（已整理为 pointcloud_utils 单包，与上游 GitHub 同源）
cp -r docs/M02-Fundamentals-of-Vision-Systems/code/2.2_depth_camera/pointcloud_utils ~/ros2_ws/src/

# 方式 B：从上游 GitHub 克隆（规范源；仓库内还含其他包，只取 pointcloud_utils 子目录）
# git clone https://github.com/zibochen6/Mobile_Robot_Code.git
# cp -r Mobile_Robot_Code/pointcloud_utils ~/ros2_ws/src/

sudo apt update
sudo apt install -y ros-$ROS_DISTRO-cv-bridge ros-$ROS_DISTRO-vision-opencv ros-$ROS_DISTRO-sensor-msgs-py ros-$ROS_DISTRO-message-filters python3-numpy

cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
colcon build --packages-select pointcloud_utils
source install/setup.bash
```

`~/ros2_ws/src/pointcloud_utils`がすでに存在する場合は、まず古いディレクトリを削除するか、このコースに同梱されているバージョンで上書きしてから、`colcon build --packages-select pointcloud_utils`を実行します。

ステップC2：自作ノードを実行して確認する

```bash
cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
source install/setup.bash

ros2 run pointcloud_utils rgbd_to_pointcloud
```

`rgbd_to_pointcloud`のパラメーターとそのデフォルト値：

```bash
# registered_depth_topic := /camera/depth/image_raw   # D2C 对齐后的深度
# color_topic            := /camera/color/image_raw
# color_camera_info_topic:= /camera/color/camera_info
# output_topic           := /camera/points
# pixel_stride           := 2      # 采样步长，1 表示全分辨率
# sync_slop_sec          := 0.03   # 深度/彩色近似同步窗口（秒）
# depth_unit_m           := 0.001  # 16UC1 深度图每单位 = 1 mm

# 想要更密的点云，把 pixel_stride 降到 1：
ros2 run pointcloud_utils rgbd_to_pointcloud --ros-args -p pixel_stride:=1
```

RViz2の手動設定（リポジトリにはワンクリック起動機能も組み込みの`.rviz`設定もありません）：

```bash
ros2 run rviz2 rviz2
# Fixed Frame 设为 camera_color_optical_frame；
# Add → By topic → /camera/points → PointCloud2，Color Transformer 选 RGB8。
```

確認時の出力：

```bash
ros2 topic hz /camera/points --window 30
ros2 topic echo /camera/points --once --field header.frame_id
ros2 topic echo /camera/points --once --field fields
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/VITxb9RmPotDxUxQKbqcbsx4npg.png" alt="RViz colored point cloud" /></div>

成功の基準：`/camera/points`が一定のレートで継続的に出力され、`header.frame_id`が`camera_color_optical_frame`であり、`fields`に`x`、`y`、`z`、`rgb`が含まれ、シーンの深度範囲をカバーするカラー点群がRViz2に表示されること。

#### 自分で実装する：2つの重要な要素

1. RGBと深度はペアで受信する必要があります。ノードは「画像を1枚受信したこと」を1回の処理とはみなしません。Gemini 2のD2Cストリームでは、リポジトリの実装は`message_filters.ApproximateTimeSynchronizer`（許容差=0.03秒）を使用して、タイムスタンプに基づきフレームをおおよそペアにします。以下のコールバックは、同じ考え方を簡略化したものです。

```python
self.depth_sub = self.create_subscription(
    Image, depth_topic, self.depth_callback, qos_profile_sensor_data)
self.color_sub = self.create_subscription(
    Image, color_topic, self.color_callback, qos_profile_sensor_data)

# Orbbec Gemini 2 的 RGB/Depth stamp 可能有固定偏移；
# 对已 D2C 对齐的流，仓库默认用近似时间同步把最新帧配对。

def depth_callback(self, msg):
    self.latest_depth = msg
    self.maybe_publish()

def color_callback(self, msg):
    self.latest_color = msg
    self.maybe_publish()
```

2. 内部パラメーターを使用してピクセルを3D点に逆投影します。有効な深度`Z`ごとに、ピクセル座標`(u, v)`をカラーカメラの内部パラメーターを使って`X=(u-cx)×Z/fx`、`Y=(v-cy)×Z/fy`に変換します。ノードはまずRGB、深度、CameraInfoの解像度が一致するかを確認し、一致しない場合は、位置のずれた点群が生成されないよう配信を停止します。

```python
sampled_z = z[::stride, ::stride]
valid = np.isfinite(sampled_z) & (sampled_z > 0)
v, u = np.mgrid[0:z.shape[0]:stride, 0:z.shape[1]:stride]

points['x'] = (u[valid] - cx) * sampled_z[valid] / fx
points['y'] = (v[valid] - cy) * sampled_z[valid] / fy
points['z'] = sampled_z[valid]
points['rgb'] = (r << 16) | (g << 8) | b
```

ノードのデフォルトは`pixel_stride=2`で、`/camera/points`を配信します。より密な点群には`-p pixel_stride:=1`を使用し、CPUの負荷が高い場合は`4`に上げてください。点群がカメラの近くに張り付いた小さな塊にしか見えない場合は、穴埋めを急いで有効にするのではなく、まず深度画像の実際の有効範囲を確認してください。

#### タスク2：Open3Dで点群ストリームを可視化する

このステップは上級者向けの任意項目です。このセクションで必要な検証にはRViz2で十分です。Open3Dは、Pythonでダウンサンプリング、セグメンテーション、融合を続けたい場合にのみ必要です。Open3Dをインストールできるかどうかは、Python、Ubuntu、CPUアーキテクチャの組み合わせによって異なります。インストールできなくても、確認結果には影響しません。

実装の要点：

- `open3d.geometry.PointCloud`を使用して点と色を格納します。
- ROS 2のコールバックで点群のフレーム全体を解析し、可視化のメインスレッドでジオメトリを更新します。rgbフィールドが固定のバイトオフセットにあると決めつけないでください。
- スレッドセーフティ：ロックまたは`copy.deepcopy`を使用して、ROS 2のコールバックと可視化のメインスレッドを分離します。

```python
import threading
import numpy as np

import rclpy
from rclpy.node import Node
from rclpy.qos import qos_profile_sensor_data
from sensor_msgs.msg import PointCloud2
from sensor_msgs_py import point_cloud2


class PointCloudViewer(Node):
    def __init__(self):
        import open3d as o3d
        super().__init__('open3d_viewer')
        self.declare_parameter('pointcloud_topic', '/camera/depth_registered/points')
        topic = self.get_parameter('pointcloud_topic').value
        self.sub = self.create_subscription(PointCloud2, topic, self.pc_callback, qos_profile_sensor_data)
        self.lock = threading.Lock()
        self.latest_xyz = None
        self.latest_colors = None
        self.vis = o3d.visualization.Visualizer()
        self.vis.create_window(window_name='RGB-D PointCloud', width=960, height=720)
        self.geometry = o3d.geometry.PointCloud()
        self.vis.add_geometry(self.geometry)

    def pc_callback(self, msg):
        names = {field.name for field in msg.fields}
        if not {'x', 'y', 'z'} <= names:
            self.get_logger().error('点云缺少 x/y/z 字段', throttle_duration_sec=2.0)
            return
        data = point_cloud2.read_points(msg, skip_nans=True)
        if data.size == 0:
            return
        xyz = np.column_stack((data['x'], data['y'], data['z'])).astype(np.float64)
        valid = np.isfinite(xyz).all(axis=1) & (xyz[:, 2] > 0)
        xyz = xyz[valid]
        if xyz.size == 0:
            return

        colors = None
        if 'rgb' in names:
            raw = np.asarray(data['rgb'][valid])
            packed = raw.view(np.uint32) if np.issubdtype(raw.dtype, np.floating) else raw.astype(np.uint32)
            colors = np.column_stack(((packed >> 16) & 255, (packed >> 8) & 255, packed & 255)) / 255.0
        elif {'r', 'g', 'b'} <= names:
            colors = np.column_stack((data['r'][valid], data['g'][valid], data['b'][valid])) / 255.0

        with self.lock:
            self.latest_xyz = xyz
            self.latest_colors = colors

    def run(self):
        while rclpy.ok():
            rclpy.spin_once(self, timeout_sec=0.01)
            with self.lock:
                if self.latest_xyz is not None:
                    self.geometry.points = o3d.utility.Vector3dVector(self.latest_xyz)
                    if self.latest_colors is not None:
                        self.geometry.colors = o3d.utility.Vector3dVector(self.latest_colors)
                    self.vis.update_geometry(self.geometry)
            self.vis.poll_events()
            self.vis.update_renderer()
        self.vis.destroy_window()


def main(args=None):
    rclpy.init(args=args)
    viewer = PointCloudViewer()
    try:
        viewer.run()
    finally:
        viewer.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

ファイルの配置と実行方法：

このコードはリポジトリ内の `pointcloud_utils/pointcloud_utils/scripts/open3d_pointcloud_viewer.py` ファイルであり、そのエントリーポイントは `setup.py` に登録済みです：

```python
entry_points={
    "console_scripts": [
        "rgbd_to_pointcloud = pointcloud_utils.scripts.rgbd_to_pointcloud:main",
        "open3d_viewer = pointcloud_utils.scripts.open3d_pointcloud_viewer:main",
    ],
},
```

Open3D をインストールして実行します（現在のプラットフォームで使用可能な wheel が存在する場合のみ）：

```bash
# 隔离环境；--system-site-packages 让它复用 ROS 2 Python 包。
sudo apt install -y python3-venv
cd ~/ros2_ws
python3 -m venv --system-site-packages .venv-open3d
source .venv-open3d/bin/activate
python -m pip install --only-binary=:all: open3d
python -c "import open3d as o3d; print(o3d.__version__)"
```

Jetson での実測結果：PyPI の Open3D 0.19.0 は Linux x86_64 用の wheel のみを提供しており、ARM64 用の wheel はありません。また、このマシンから PyPI にリクエストした際には TLS EOF も発生しました。そのため、これを必須の主要手順とせず、Jetson 上で無理にソースからビルドしないでください。インストールできない場合は、RViz2 またはこのセクションですでに検証済みのリアルタイム描画画像を受け入れ確認に使用してください。

実行前に、点群トピックが配信されていることを確認します：

```bash
ros2 topic list | grep points

# 官方彩色点云：/camera/depth_registered/points
# 手写节点输出：/camera/points
```

登録済みの `open3d_viewer` を実行します（グラフィカルデスクトップ、ディスプレイ、または X11 フォワーディングが必要です）：

```bash
cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
source install/setup.bash
source .venv-open3d/bin/activate

# 默认订阅官方点云：
ros2 run pointcloud_utils open3d_viewer

# 切换到手写节点输出：
ros2 run pointcloud_utils open3d_viewer --ros-args -p pointcloud_topic:=/camera/points
```

スクリプトを直接実行することもできます（`ros2 run` を使用しません）：

```bash
source .venv-open3d/bin/activate
python ~/ros2_ws/src/pointcloud_utils/pointcloud_utils/scripts/open3d_pointcloud_viewer.py \
  --ros-args -p pointcloud_topic:=/camera/depth_registered/points
```

> Open3D の可視化ウィンドウにはグラフィカルインターフェースが必要です。J5012 のようなヘッドレスデバイスでは、スクリプトを起動する前に `ssh -X user@<device-IP>`（X11 フォワーディング）を使用するか、ディスプレイまたは VNC を接続してください。そうしないと、表示関連のエラーが発生します。

> 点群の品質をすばやく確認するには、RViz2 を直接使用してください（タスク 1 を参照）。Open3D の利点は、点群処理の結果（ダウンサンプリング、平面セグメンテーション、クラスタリング）を単一のウィンドウに重ねて表示できることで、アルゴリズムのデバッグに役立ちます。

#### タスク 3：深度フィルタリングと穴埋め

> フィルターを選ぶ前に目的を決めてください。障害物回避や可視化では、連続的で滑らかな出力を優先できます。一方、計測、把持、マッピングでは、生の深度データと有効ピクセルのマスクを必ず保持してください。穴埋めの結果はあくまで推定値であり、実測値として扱ってはいけません。

目標：生の深度画像にノイズや穴が生じる原因を理解し、バイラテラルフィルタリングと時間フィルタリングの原理と実装を学び、より滑らかで欠損の少ない深度画像を得ます。

背景：生の深度画像には一般的に次の問題があります：

- ノイズ：深度値のランダムな揺らぎで、特にテクスチャの少ない領域や遠距離の領域で目立ちます。
- 穴／欠損データ：深度が 0 または NaN のピクセルで、赤外線の吸収（黒い物体）、鏡面反射、測距範囲の超過、またはステレオマッチングの失敗（遮蔽領域）によって生じます。
- フライングピクセル：物体のエッジにおける深度値の急変によって生じる孤立した外れ値です。

方法 1：バイラテラルフィルター — エッジを保持する空間領域のノイズ除去

バイラテラルフィルターは、ピクセルの空間的な近さ（ガウス空間カーネル）と深度値の近さ（ガウス値域カーネル）を同時に考慮します。その結果、物体のエッジを保持しながら、平坦な領域のノイズを平滑化できます。Open3D と OpenCV はどちらも実装済みの機能を提供しています。

```python
import cv2
import numpy as np

def bilateral_filter_depth(depth_uint16, d=9, sigma_color=50, sigma_space=50):
    """
    对 uint16 深度图执行双边滤波。
    输入先转换为 float32；sigma 参数必须与深度单位和量级匹配。
    """
    # 转换为 float32 以获得更稳定的滤波效果
    depth_f = depth_uint16.astype(np.float32)
    # 仅对有效深度区域滤波，无效区域保持 0
    mask = depth_uint16 > 0
    filtered = cv2.bilateralFilter(depth_f, d, sigma_color, sigma_space)
    result = np.where(mask, filtered, 0).astype(np.uint16)
    return result

# 使用示例
# depth_raw = cv2.imread('depth_raw.png', cv2.IMREAD_UNCHANGED)
# depth_filtered = bilateral_filter_depth(depth_raw, d=9, sigma_color=80, sigma_space=80)
```

この例には注意点があります。最初に無効なピクセルを 0 に戻しますが、バイラテラルフィルター自体は「0 は無効を意味する」ことを認識しません。そのため、大きな穴がない場合の局所的な可視化の平滑化にのみ適しています。穴が多い場合は、カメラ側の空間フィルタリングまたはマスクを明示的に考慮するアルゴリズムを優先し、生の深度データも併せて保持してください。

方法 2：時間フィルター — 時間方向の平滑化による揺らぎの抑制

時間フィルタリングは、隣接するフレーム間の深度の一貫性を利用し、同じピクセルに対して時間方向に指数移動平均（EMA）またはメディアンフィルタリングを適用することで、フレーム間の揺らぎを抑制します。静止したシーンやゆっくり動くシーンで最も効果的です。

```python
import numpy as np

class TemporalFilter:
    def __init__(self, alpha=0.3, max_diff=50):
        """
        alpha: 平滑系数，越小越平滑但延迟越大（0~1）。
        max_diff: 单帧深度变化阈值（mm），超过则认为是运动物体，不参与平滑。
        """
        self.alpha = alpha
        self.max_diff = max_diff
        self.accumulated = None

    def apply(self, depth_uint16):
        if self.accumulated is None:
            self.accumulated = depth_uint16.astype(np.float32).copy()
            return depth_uint16.copy()

        current = depth_uint16.astype(np.float32)
        valid = depth_uint16 > 0
        # 计算与历史值的差异
        diff = np.abs(current - self.accumulated)
        # 仅对变化在阈值内的像素做 EMA（避免运动模糊）
        stable = valid & (diff < self.max_diff)
        self.accumulated[stable] = (
            self.alpha * current[stable] +
            (1 - self.alpha) * self.accumulated[stable]
        )
        # 新出现的有效像素直接赋值
        new_valid = valid & ~stable
        self.accumulated[new_valid] = current[new_valid]
        # 无效像素保持历史值（简单空洞填充）
        result = self.accumulated.copy()
        result[~valid] = self.accumulated[~valid]  # 保留历史填充
        return result.astype(np.uint16)

# 使用示例
# temporal_filter = TemporalFilter(alpha=0.3, max_diff=50)
# for frame in depth_stream:
#     smoothed = temporal_filter.apply(frame)
```

時間フィルタリングは遅延を生じさせ、現在の無効なピクセルを過去の深度で埋めると「ゴースト」が残ることがあります。移動物体の処理、把持、または高速な障害物回避では、履歴ウィンドウを短くするか、現在のフレームの有効マスクのみを使用してください。

方法 3：穴埋め

深度画像の無効なピクセル（0 / NaN）を埋めるには、次の方法を使用できます：

- 最近傍補間（インペインティング）：正規化した可視化画像を cv2.inpaint() に渡して表示できますが、その出力を正確な深度の実測値として直接扱わないでください。
- モルフォロジーのクロージング：膨張処理の後に収縮処理を行い、小さな穴を埋めてエッジを滑らかにします。
- 複数フレームの蓄積：時間フィルタリングと組み合わせ、過去のフレームにおける同じ位置の有効な深度を使って現在の穴を埋めます。

```python
import cv2
import numpy as np

def fill_small_holes_for_visualization(depth_uint16, max_hole_area=9):
    """仅填补很小的 0 深度连通域，返回填充结果和原始有效掩码。
    不要将 filled 用于尺寸测量、抓取位姿或高精度建图。
    """
    valid_mask = depth_uint16 > 0
    holes = (~valid_mask).astype(np.uint8)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(holes, connectivity=8)
    dilated = cv2.dilate(depth_uint16, np.ones((3, 3), np.uint8))
    filled = depth_uint16.copy()

    for label in range(1, count):
        area = stats[label, cv2.CC_STAT_AREA]
        if area <= max_hole_area:
            filled[labels == label] = dilated[labels == label]
    return filled, valid_mask

# depth_visual, original_valid_mask = fill_small_holes_for_visualization(depth_raw)
```

穴埋めでは推定値が導入されるため、3D 再構成やロボットアームによる把持など、高精度が求められる場面では慎重に使用してください。生の深度画像と穴埋め後の深度画像をそれぞれ保持し、異なる後段のモジュールに渡してください。

---

### 成果物

このセクションの演習を完了したら、次の成果物を提出してください：

1. 公式のカラー点群の検証（必須）：Gemini 2 の起動パラメーター、実際の点群トピック名、RViz2 のスクリーンショット、および点群の frame_id と CameraInfo の確認結果を提出してください。発展課題の成果物には、起動コマンド `ros2 run pointcloud_utils rgbd_to_pointcloud` と、自作の点群 `/camera/points` を表示した RViz2 のスクリーンショットも含めてください。
2. RViz2 の可視化設定ファイル：Fixed Frame の設定（点群の header.frame_id の実際の値を使用）、PointCloud2 表示プラグイン（点群トピックを購読し、Color Transformer を RGB8 に設定）、および Grid と TF 軸の表示を含む `.rviz` 設定ファイルです。`rviz2 -d config.rviz` で読み込めるファイルとして保存してください。
3. 深度フィルタリングの実験レポート：生の深度、バイラテラルフィルター適用後、時間フィルター適用後、穴埋め後の 4 グループの可視化結果（深度画像の疑似カラー表示と対応する点群のスクリーンショット）を比較し、各フィルターパラメーターが結果に与える影響を簡潔に説明してください。

---

### 質問と発展課題

1. 構造化光方式やアクティブステレオ方式のカメラでは、なぜ太陽光の下で深度の品質が低下するのでしょうか？赤外線プロジェクターの出力と周囲の赤外線ノイズの観点から分析してください。
2. 点群の `frame_id` を `camera_color_optical_frame` から `base_link` に変更するには、どのような TF 変換が必要ですか？TF ツリーを描いてください。
3. バイラテラルフィルターの `sigma_color` と `sigma_space` をそれぞれ大きくすると、深度画像の平滑化とエッジの保持にどのような影響がありますか？
4. PCL の `VoxelGrid` を使って点群をダウンサンプリングし、前後の点数と可視化結果を比較してください。
5. 発展学習：NVIDIA Isaac ROS の `nvblox` または Open3D の `TSDFVolume` について学び、単一フレームの RGB-D 点群を統合してグローバルな 3D 再構成マップを作成する方法を考えてください。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
