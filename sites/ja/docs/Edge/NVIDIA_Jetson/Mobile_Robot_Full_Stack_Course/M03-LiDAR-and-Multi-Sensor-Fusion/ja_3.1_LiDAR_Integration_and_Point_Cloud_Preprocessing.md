---
title: "Jetson の LiDAR 統合と点群前処理"
description: "移動ロボットのフルスタック講座：3.1 LiDAR の統合と点群の前処理"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_lidar_integration_point_cloud_preprocessing
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 3.1 LiDAR の統合と点群の前処理

LiDAR は反射したレーザー光を使って物体までの距離を測定します。2D LiDAR は通常、円周上の距離データを一列に出力するのに対し、3D LiDAR は空間的な点群を生成します。このレッスンでは、データを可視化・検証・クリーニングし、自己位置推定、地図作成、障害物回避のための安定した入力を確立します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/lidar_point_cloud_preprocessing.png" alt="LiDAR point cloud processing from raw acquisition through range cropping, robot-body removal, and downsampling" /></div>

> 生の点群に対して、空間的な切り出し、ロボット本体領域の除去、ダウンサンプリングを行います。その結果、後段のアルゴリズムに必要な環境の明瞭な構造が保持されます。

## 学習目標

- `LaserScan` と `PointCloud2` の違いを理解する
- Ethernet または USB 接続の LiDAR を J501 に統合する
- トピックのレート、帯域幅、タイムスタンプ、座標フレーム、QoS を確認する
- 範囲の切り出し、ボクセルダウンサンプリング、外れ値の除去を適用する
- RViz2 と rosbag を使って処理結果を検証する

## 3.1.1 LiDAR のデータモデル

飛行時間法は $d=c\Delta t/2$ で表せます。光は対象物まで往復するため、伝搬距離を 2 で割ります。

| ROS 2 メッセージ | 一般的なデバイス | 内容 | 代表的な用途 |
| --- | --- | --- | --- |
| `sensor_msgs/msg/LaserScan` | 2D LiDAR | 開始角度、角度分解能、距離と強度の配列 | 2D SLAM と平面上の障害物回避 |
| `sensor_msgs/msg/PointCloud2` | 3D LiDAR と深度カメラ | `x/y/z` に加え、任意の強度、リング番号、各点の時刻 | 3D SLAM、検出、地面のセグメンテーション |

`PointCloud2` は構造化されたバイナリメッセージです。デバイスによって提供されるフィールドは異なるため、`intensity`、`ring`、`time` が存在するとは限りません。2D LiDAR の `LaserScan` にも NaN、Inf、または範囲外の値が含まれる場合があります。後段のノードでは、メッセージの `range_min` と `range_max` を使って有効性を判定する必要があります。

## 3.1.2 ハードウェアとネットワークの準備

J501、ROS 2 Humble、ROS 2 ドライバーが対応する LiDAR、必要なデータケーブル、仕様を満たす独立した電源を用意します。高出力の LiDAR に通常の USB ポートから直接給電しないでください。電源を入れる前に、電圧、ピーク電流、極性、接地を確認してください。

### Ethernet 接続の LiDAR

LiDAR のアドレスが `192.168.1.201/24` で、専用インターフェースが `eth1` の場合、ホストを次のように一時的に設定します。

```bash
sudo ip addr flush dev eth1
sudo ip addr add 192.168.1.100/24 dev eth1
sudo ip link set eth1 up
ip -br addr show eth1
ping -c 4 192.168.1.201
```

デバイスのマニュアルに記載された実際のパラメーターを使用してください。複数のインターフェースが同じサブネット上にある場合は、`ip route get 192.168.1.201` を実行し、パケットが正しいインターフェースを使用することを確認します。

### USB またはシリアル接続の LiDAR

```bash
lsusb
ls -l /dev/ttyUSB* /dev/ttyACM* 2>/dev/null
sudo dmesg | grep -Ei 'usb|ttyUSB|ttyACM' | tail -50
```

udev ルールを使って永続的なデバイス名を作成し、センサーを再接続しても `/dev/ttyUSB*` の番号が変わらないようにします。`chmod 777` を恒久的に適用する代わりに、`dialout` グループを通じてシリアルポートへのアクセスを管理します。

### メーカー提供ドライバーの起動

ドライバーパッケージとパラメーターはメーカーによって異なります。まず起動ファイルを確認し、次の一般的な形式で起動します。

```bash
source /opt/ros/humble/setup.bash
source ~/robot_ws/install/setup.bash
ros2 launch <lidar_driver_package> <driver_launch_file> \
  <connection_parameters> frame_id:=lidar_link
```

ドライバーは少なくとも `/scan` または `/points_raw` をパブリッシュする必要があります。メーカー固有のメッセージと標準メッセージの両方をパブリッシュする場合、この講座の以降の内容では、可能な限り標準の ROS 2 メッセージを使用します。

## 3.1.3 RPLIDAR A1 の統合デモ

このセクションでは、SLAMTEC RPLIDAR A1 を使い、2D USB LiDAR のインストールから可視化までの一連の手順を実演します。これは具体例の一つであり、他の 2D および 3D LiDAR でも、上記の一般的な統合方法に従います。

> 続行する前に、[初心者向けチュートリアル](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners)を参照して ROS 2 をインストールしてください。
> 別の LiDAR モデルを使用する場合は、メーカーのマニュアルに従ってください。

### デモ環境

| 項目 | テスト済みの構成 |
| --- | --- |
| コンピューティングデバイス | reComputer Robotics J5011 |
| オペレーティングシステム | Ubuntu 22.04.5 LTS、aarch64 |
| ROS 2 | Humble |
| LiDAR | SLAMTEC RPLIDAR A1 |
| USB-シリアル変換アダプター | Silicon Labs CP210x |
| ROS ドライバー | `rplidar_ros 2.1.4` |
| ドライバーに同梱された SDK | 2.0.0 |

### ドライバーのインストール

```bash
source /opt/ros/humble/setup.bash
sudo apt update
sudo apt install -y ros-humble-rplidar-ros

ros2 pkg prefix rplidar_ros
ros2 pkg executables rplidar_ros
```

ドライバーを変更する必要がある場合は、代わりにソースからビルドできます。APT パッケージまたはソースからのビルドのいずれかを選択してください。ワークスペースのパッケージがシステムパッケージより優先されることによるバージョンの混同を避けてください。

### デバイスの確認

```bash
lsusb
ls -l /dev/rplidar /dev/ttyUSB0
```

正常な状態では、CP210x デバイスと永続的なシリアルポートのシンボリックリンクが次のように表示されます。

```text
ID 10c4:ea60 Silicon Labs CP210x UART Bridge
/dev/rplidar -> ttyUSB0
```

ドライバーパッケージは、udev ルールを次の場所にインストールします。

```text
/lib/udev/rules.d/60-ros-humble-rplidar-ros.rules
```

### ドライバーの起動と正常性の確認

```bash
source /opt/ros/humble/setup.bash
ros2 launch rplidar_ros rplidar_a1_launch.py \
  serial_port:=/dev/rplidar
```

A1 のデフォルトのボーレートは `115200` です。起動に成功すると、次のログが出力されました。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/rplidar_launch.jpg" alt="Starting the LiDAR" /></div>

デバイス情報を読み取ることができ、`health status: OK` が表示された場合にのみ、ドライバーと LiDAR コントローラー間の通信が確立されています。

### `/scan` 出力の表示

```bash
ros2 node list
ros2 topic info /scan --verbose
ros2 topic hz /scan
ros2 topic echo /scan --once
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/check_topic.jpg" alt="Inspecting the topic" /></div>

参考テスト結果：

| データ項目 | 測定結果 |
| --- | ---: |
| メッセージ型 | `sensor_msgs/msg/LaserScan` |
| 座標フレーム | `laser` |
| スキャンあたりのサンプル数 | 1080 |
| 有限の距離値を持つサンプル数 | 862 |
| 有効サンプルの割合 | 79.8% |
| 測定された最短距離 | 約 0.121 m |
| 測定された最長距離 | 約 9.768 m |
| メッセージに設定された距離範囲 | 0.15～12 m |
| スキャン範囲 | ほぼ 360° |
| ROS メッセージの平均レート | 約 7.55 Hz |

ドライバーが報告する目標レートは 10 Hz ですが、測定された ROS メッセージのレートは約 7.55 Hz でした。機械的な回転速度、スキャンモード、角度補正が結果に影響する場合があります。測定値の 0.121 m は宣言された `range_min=0.15 m` より小さいため、アプリケーションはこの点を信頼できる障害物として扱ってはいけません。

ドライバーと RViz2 を同時に起動します。

```bash
ros2 launch rplidar_ros view_rplidar_a1_launch.py \
  serial_port:=/dev/rplidar
```

または、LiDAR ドライバーがすでに実行中の場合は、RViz2 のみを起動します。

```bash
rviz2 -d /opt/ros/humble/share/rplidar_ros/rviz/rplidar_ros.rviz
```

通常の起動ファイルが実行中のときに、表示用の起動ファイルを実行しないでください。表示用の起動ファイルは 2 つ目の `rplidar_node` を起動するため、両方のノードがシリアルポートを取り合うことになります。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/rviz_rplidar.jpg" alt="RPLIDAR data in RViz2" /></div>

## 3.1.4 Livox MID-360 の統合デモ

このセクションでは、Livox MID-360 を使って 3D Ethernet LiDAR を実演します。USB シリアル経由で 2 次元の `LaserScan` をパブリッシュする RPLIDAR A1 とは異なり、MID-360 は有線ネットワーク経由で 3D 点群を送信し、高レートの IMU データもパブリッシュします。

### デモ環境とネットワーク構成

| 項目 | テスト済みの構成 |
| --- | --- |
| コンピューティングデバイス | reComputer Robotics J5011 |
| オペレーティングシステム | Ubuntu 22.04.5 LTS、aarch64 |
| ROS 2 | Humble |
| LiDAR | Livox MID-360 |
| ROS ドライバー | Livox ROS Driver2 1.2.7 |
| Jetson の有線 IP | `192.168.1.5`（固定） |
| MID-360 の IP | `192.168.1.3` |

テストでは 2 つのネットワークアダプターを使用しました。有線インターフェースを LiDAR に直接接続し、Wi-Fi で外部ネットワークへのアクセスを維持しました。各インターフェースは異なるサブネット上にあり、デフォルトルートは引き続き Wi-Fi が提供しました。

```bash
ip -br link
ip -br addr
ip route
```

参考設定：

```text
enP8p1s0   192.168.1.5/24       # Dedicated wired LiDAR interface
wlP1p1s0   192.168.3.188/24     # Wi-Fi external network
```

LiDAR との接続を確認します。

```bash
ping -I enP8p1s0 -c 3 192.168.1.3
ip neigh show dev enP8p1s0
```

参考テストでは 3 つのパケットを送受信し、損失率は 0%、平均遅延は約 1.6 ms でした。LiDAR インターフェースにデフォルトゲートウェイは不要です。追加すると Wi-Fi 接続が中断される可能性があります。

### Livox-SDK2 のインストール

```bash
cd ~
git clone https://github.com/Livox-SDK/Livox-SDK2.git
cd ~/Livox-SDK2
mkdir -p build
cd build
cmake ..
make -j$(nproc)
sudo make install
sudo ldconfig
```

インストール後、SDK の共有ライブラリとヘッダーは通常、`/usr/local/lib` と `/usr/local/include` にあります。次のコマンドで確認します：

```bash
ls -l /usr/local/lib/liblivox_lidar_sdk_shared.so
ls -l /usr/local/include/livox_lidar_api.h
```

### Livox ROS Driver2 のインストールとビルド

```bash
mkdir -p ~/ws_livox/src
cd ~/ws_livox/src
git clone https://github.com/Livox-SDK/livox_ros_driver2.git

cd ~/ws_livox/src/livox_ros_driver2
source /opt/ros/humble/setup.bash
./build.sh humble
```

参照ビルドの結果：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/build_livox_sdk.jpg" alt="Livox driver build output" /></div>

ワークスペースを読み込んで確認します：

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 pkg prefix livox_ros_driver2
ros2 pkg executables livox_ros_driver2
```

### ホストと LiDAR の IP アドレスの設定

ドライバーの設定を編集します：

```bash
nano ~/ws_livox/src/livox_ros_driver2/config/MID360_config.json
```

参照テストの主な設定は次のとおりです：

```json
{
  "MID360": {
    "host_net_info": {
      "cmd_data_ip": "192.168.1.5",
      "push_msg_ip": "192.168.1.5",
      "point_data_ip": "192.168.1.5",
      "imu_data_ip": "192.168.1.5"
    }
  },
  "lidar_configs": [
    {
      "ip": "192.168.1.3",
      "pcl_data_type": 1,
      "pattern_mode": 0
    }
  ]
}
```

すべての `host_*_ip` の値には、Wi-Fi の IP アドレスではなく、MID-360 と同じサブネットにあるホストの有線 IP アドレスを使用する必要があります。参照デバイスでは、制御、プッシュ、点群、IMU、ログ用に `56100–56501` の範囲のポートを使用しました。プロトコルを理解せずに変更しないでください。

ソースディレクトリ内の設定を変更した後、再ビルドします：

```bash
cd ~/ws_livox/src/livox_ros_driver2
./build.sh humble
source ~/ws_livox/install/setup.bash
```

### カスタム点群と IMU 出力の開始

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

ドライバーが正常に接続されると、参照ログには次の内容が表示されます：

```text
Livox Ros Driver2 Version: 1.2.7
Init lds lidar success!
successfully set lidar attitude, ip: 192.168.1.3
successfully change work mode
successfully enable Livox Lidar imu, ip: 192.168.1.3
livox/imu publish use imu format
livox/lidar publish use livox custom format
```

ノードとトピックを確認します：

```bash
ros2 node list
ros2 topic list -t
ros2 topic info /livox/lidar --verbose
ros2 topic info /livox/imu --verbose
```

参照出力：

```text
/livox_lidar_publisher
/livox/lidar [livox_ros_driver2/msg/CustomMsg]
/livox/imu [sensor_msgs/msg/Imu]
```

`CustomMsg` には、フレームの基準時刻、点数、デバイス識別子、点の配列が格納されます。各点には `x/y/z`、反射率、タグ、走査線番号、相対時刻 `offset_time` が含まれます。各点の相対時刻は、動きによる歪みの補正に不可欠です。

### PointCloud2 と RViz2 の起動

標準の `PointCloud2` データを直接表示し、RViz2 を開くには、次を実行します：

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 rviz_MID360_launch.py
```

RViz2 の `Fixed Frame` を `livox_frame` に設定し、ドライバーがパブリッシュする `PointCloud2` トピックを追加します。`msg_MID360_launch.py` は Livox の点ごとのフィールドを必要とするアルゴリズム向けであり、`rviz_MID360_launch.py` は標準的な点群の可視化と、このレッスンの汎用的な前処理パイプラインに適しています。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/pointcloud2_view.jpg" alt="PointCloud2 view" /></div>

### データ性能の測定結果

```bash
ros2 topic echo /livox/lidar --once --field header.frame_id
ros2 topic echo /livox/lidar --once --field point_num
ros2 topic echo /livox/lidar --once --field lidar_id
ros2 topic hz /livox/lidar
ros2 topic hz /livox/imu
ros2 topic bw /livox/lidar
```

参照テストの結果：

| データ項目 | 測定結果 |
| --- | ---: |
| 点群フレーム | `livox_frame` |
| フレームあたりの点数 | 19,968 |
| 点群の平均レート | 10.00 Hz |
| 点群の周期範囲 | 0.092–0.108 秒 |
| IMU の平均レート | 199.99 Hz |
| IMU の周期範囲 | 0.004–0.006 秒 |
| 点群の帯域幅 | 約 3.8 MB/秒 |
| 点群メッセージのサイズ | 約 0.40 MB |

この帯域幅は、生の点群データに安定した有線接続が必要であることを示しています。続いて NIC の統計情報を確認します：

```bash
ip -s link show enP8p1s0
```

特に RX/TX の `errors`、`dropped`、`overrun`、`carrier` に注意してください。参照テストでは、NIC エラー、パケットのドロップ、デバイスの切断、ドライバーのタイムアウトはいずれも観測されませんでした。

テストレポートでは、デバイスの静止中に IMU の Z 軸の線形加速度が約 `0.98` と記録されました。`sensor_msgs/msg/Imu` の線形加速度の標準単位は `m/s²` であるため、この大きさだけでは IMU の値が正しいとは証明できません。ドライバーの単位、座標軸、重力が含まれているかを確認し、加速度の大きさを約 `9.81 m/s²` と比較してください。

## 3.1.5 統合後のチェックリスト

2D LiDAR の場合：

```bash
ros2 topic info /scan --verbose
ros2 topic hz /scan
ros2 topic bw /scan
ros2 topic echo /scan --once --field header
```

3D LiDAR の場合：

```bash
ros2 topic info /points_raw --verbose
ros2 topic hz /points_raw
ros2 topic bw /points_raw
ros2 topic echo /points_raw --once --field header
ros2 topic echo /points_raw --once --field fields
```

次の点を確認します：

- レートが現在のモードにおけるデバイスの安定した実測値に近いこと
- `header.stamp` がゼロではなく、フレームごとに増加すること
- `header.frame_id` が明示的なセンサーフレームを指定していること
- `LaserScan` の距離範囲、角度範囲、周期が妥当であること
- `PointCloud2` に少なくとも `x/y/z` が含まれ、追加で必要なすべてのフィールドが実際に存在すること
- パブリッシャーとサブスクライバーの QoS 設定に互換性があること。高レートのセンサーでは通常、ベストエフォートのセンサーデータ QoS プロファイルを使用します。

## 3.1.6 データ前処理パイプライン

### 2D LaserScan

```text
/scan → Remove NaN/Inf → Filter by range_min/range_max
      → Apply range crop → Optional angle/robot-body mask → /scan_filtered
```

フィルタリング中は、元の `header.stamp`、`frame_id`、角度フィールド、時刻フィールドを保持してください。無効な距離値は通常、後段のアルゴリズムが LiDAR に接触する障害物と解釈しないよう、ゼロではなく正の無限大で表します。

主要な処理の例：

```python
import math

max_keep_range = min(8.0, msg.range_max)
filtered_ranges = [
    value
    if math.isfinite(value) and msg.range_min <= value <= max_keep_range
    else math.inf
    for value in msg.ranges
]
```

`8.0 m` は屋内実験の出発点にすぎません。環境とナビゲーションのコストマップの範囲に合わせて調整してください。ロボット本体のマスクは実際の設置状態から測定し、別のロボットの角度をそのまま使用しないでください。

### 3D PointCloud2

```text
Raw cloud → Remove NaN/Inf → Crop range and robot-body region
          → Voxel downsampling → Outlier removal → Frame transform → Publish
```

範囲の切り出しでは、アルゴリズムに必要な領域のみを残し、ロボット自身のバウンディングボックスを除外します。ボクセルダウンサンプリングでは、空間をセルの一辺の長さが $l$ の格子に分割し、ボクセルごとに代表点を 1 つ残します：

- 詳細な屋内シーンでは `0.03–0.05 m` から始めます。
- 屋外または長距離のシーンでは `0.10–0.20 m` から始めます。
- ボクセルサイズは、保持する必要がある最小の障害物のサイズを超えてはいけません。

統計的外れ値除去は、近傍点までの平均距離に基づいて異常な点を除去します。半径外れ値除去では、指定した半径内に最小数以上の近傍点が必要です。どちらも計算コストが高いため、可視化をきれいに見せるだけの目的で過度にフィルタリングしないでください。

PCL の主要なパイプラインの例：

```cpp
pcl::CropBox<pcl::PointXYZI> crop;
crop.setInputCloud(input);
crop.setMin(Eigen::Vector4f(-10.0f, -10.0f, -0.3f, 1.0f));
crop.setMax(Eigen::Vector4f( 10.0f,  10.0f,  2.0f, 1.0f));
crop.filter(*cropped);

pcl::VoxelGrid<pcl::PointXYZI> voxel;
voxel.setInputCloud(cropped);
voxel.setLeafSize(0.05f, 0.05f, 0.05f);
voxel.filter(*downsampled);

pcl::StatisticalOutlierRemoval<pcl::PointXYZI> sor;
sor.setInputCloud(downsampled);
sor.setMeanK(20);
sor.setStddevMulThresh(1.0);
sor.filter(*output);
```

変換処理全体を通して入力のタイムスタンプと `frame_id` を保持してください。保持しないと、後続の同期と TF の検索が失敗します。

### LaserScan から点群への変換

`laser_geometry` は 2D の `LaserScan` を `PointCloud2` に変換し、統一的な可視化や点群アルゴリズムでの利用を可能にします：

```bash
sudo apt install -y ros-humble-laser-geometry
```

変換には正しい TF が必要です。ロボットが移動している場合、スキャン全体は一瞬で取得されるわけではありません。セクション 3.3 で説明するように、`time_increment`、IMU データ、またはオドメトリを使用して動きによる歪みを補正してください。

## 3.1.7 記録と再生

2D A1 の例：

```bash
mkdir -p ~/bags/m3_rplidar_a1
ros2 bag record -o ~/bags/m3_rplidar_a1/raw \
  /scan /scan_filtered /tf /tf_static
```

3D LiDAR の例：

```bash
mkdir -p ~/bags/m3_lidar
ros2 bag record -o ~/bags/m3_lidar/raw \
  /points_raw /points_filtered /tf /tf_static
```

MID-360 のカスタム点群と IMU の例：

```bash
mkdir -p ~/bags/m3_mid360
ros2 bag record -o ~/bags/m3_mid360/raw \
  /livox/lidar /livox/imu /tf /tf_static
```

次のコマンドで記録を再生します：

```bash
ros2 bag play <bag_directory>/raw/raw_0.db3 --clock
```

処理ノードと RViz2 の `use_sim_time` を `true` に設定します。システム時刻と bag の時刻を混在させると、過去または未来への TF 外挿エラーが発生することがよくあります。

## トラブルシューティング

| 症状 | 考えられる原因 | 診断方法 |
| --- | --- | --- |
| USB LiDAR のシリアルポートが表示されない | データケーブル、ポート、ハブ、電源、または udev の問題 | `lsusb` と `dmesg` を確認し、ケーブルを交換するか別のポートを使用する |
| シリアルポートの操作がタイムアウトする | 重複したノードがポートを競合しているか、LiDAR コントローラーが応答していない | `pgrep`、`fuser`、LiDAR の通信ケーブルを確認する |
| Ethernet LiDAR は ping に応答するがデータを送信しない | 宛先 IP アドレスやポート、ファイアウォール、またはマルチキャストインターフェースの設定が誤っている | 起動パラメーター、ルーティング、ドライバーのログを確認する |
| RViz2 にデータが表示されない | QoS、トピック、または Fixed Frame の不一致 | `topic info --verbose` と TF を確認する |
| 移動中に点群が曲がる | スキャン中に動きが生じ、歪みが補正されていない | セクション 3.3 で時刻を同期し、IMU またはオドメトリで補正する |
| CPU 使用率が高すぎる | 点数が多すぎるか、フィルターの順序が非効率 | 近傍フィルタリングの前に切り出しとダウンサンプリングを行う |
| 近距離に異常な点が現れる | 測定値がセンサーの信頼できる最小距離を下回っている | `range_min` に従ってフィルタリングする |

## まとめ

このレッスンでは、2Dおよび3D LiDARの統合、検査、前処理、再生に関する一般的なワークフローを確立しました。RPLIDAR A1とLivox MID-360のデモでは、USB接続の2D LiDARとEthernet接続の3D LiDARの実際の動作を示しました。次のレッスンでは、IMU、GNSS/GPS、CAN-FDのデータを統合し、センサーフュージョンに必要な姿勢、グローバル位置、車輪速度の情報を提供します。

## 参考資料

- [ROS 2 Humble: sensor_msgs](https://docs.ros.org/en/humble/p/sensor_msgs/)
- [ROS 2 Humble: LaserScan](https://docs.ros.org/en/humble/p/sensor_msgs/msg/LaserScan.html)
- [ROS 2 Humble: laser_geometry](https://docs.ros.org/en/humble/p/laser_geometry/)
- [SLAMTEC rplidar_ros ROS 2ブランチ](https://github.com/Slamtec/rplidar_ros/tree/ros2)
- [RPLIDAR A1 ユーザーマニュアル](https://bucket-download.slamtec.com/af084741a46129dfcf2b516110be558561d55767/LM108_SLAMTEC_rplidarkit_usermanual_A1M8_v2.2_en.pdf)
- [Livox-SDK2](https://github.com/Livox-SDK/Livox-SDK2)
- [Livox ROS Driver2](https://github.com/Livox-SDK/livox_ros_driver2)
- [Point Cloud Library: フィルター](https://pointclouds.org/documentation/group__filters.html)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
