---
title: "Jetson のマルチセンサー時刻同期と空間アライメント"
description: "移動ロボットのフルスタックコース：3.3 マルチセンサーの時刻同期と空間位置合わせ"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_sensor_time_synchronization_spatial
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 3.3 マルチセンサーの時刻同期と空間位置合わせ

センサーフュージョンには、すべてのトピックがデータを配信しているだけでは不十分です。各測定値について、いつ取得されたか、ロボットのどこでどの方向に測定されたか、という2つの問いに答える必要があります。前者が時刻同期、後者が空間位置合わせです。どちらかに誤差があると、ロボットの移動中に静止した環境が動いているように見えることがあります。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.3_Multi-Sensor_Time_Synchronization_and_Spatial_Alignment/images/time_and_spatial_alignment.png" alt="Multi-sensor time pulse synchronization and coordinate-frame alignment" /></div>

> 図3.3：左側は、異なるセンサーのタイムスタンプを共通のクロックに合わせたものです。右側は、外部パラメータを使ってセンサーの座標フレームをロボットのボディフレームに変換したものです。

## 学習目標

- サンプリング時刻、デバイス時刻、ホスト受信時刻、ROS 時刻を区別する
- chrony または PTP を使ってホストレベルの共通クロックを確立する
- 正しい `map → odom → base_link → sensor_link` TF ツリーを設計する
- 内部パラメータ、外部パラメータ、座標系の規約を理解する
- 再現可能な方法で時刻オフセットと外部パラメータの誤差を検証する

## 3.3.1 タイミングが重要な理由

ロボットが $1\,m/s$ で移動するとします。LiDAR と車輪速度のデータに $100\,ms$ のずれがあると、対応する位置に $0.1\,m$ の差が生じる可能性があります。回転中は、わずか数ミリ秒の誤差でも点群のエッジが二重になることがあります。

センサーメッセージには、次の時刻が関係することがあります：

- **サンプリング時刻**：物理量が実際に測定された時刻
- **デバイス時刻**：センサーの内部クロックによって記録されたタイムスタンプ
- **受信時刻**：データが J501 のドライバーに到着した時刻
- **ROS 時刻**：メッセージの `header.stamp` で使用される時間領域
- **処理時刻**：アルゴリズムが処理を完了し、結果を配信した時刻

可能な限り、ドライバーは `header.stamp` にコールバックの開始時刻やメッセージの配信時刻ではなく、サンプリング時刻を設定する必要があります。ネットワーク伝送やパケットの一括処理によって、受信時刻にジッターが生じることがあります。

## 3.3.2 同期方式の選択

| 方式 | 適用条件 | 特徴 |
| --- | --- | --- |
| ハードウェアトリガー／同期線 | デバイスがトリガー、PPS、または同期に対応 | 最高の精度で、実際のサンプリング時点を一致させる |
| PTP（IEEE 1588） | デバイスと NIC がハードウェアタイムスタンプに対応 | Ethernet 接続の LiDAR、カメラ、複数コンピューターのシステムに適している |
| GNSS PPS + 時刻メッセージ | GNSS 受信機を利用可能 | PPS が秒の境界を示し、メッセージが絶対時刻を提供する |
| NTP/chrony | 一般的なネットワークデバイス | ホストクロックの同期に導入しやすいが、精度はネットワークに依存する |
| ソフトウェアによる近似同期 | タイムスタンプ付きメッセージがすでに存在する | 時刻の近いメッセージを組み合わせるだけで、誤ったタイムスタンプは修正できない |

通常の優先順位は、共有ハードウェアクロックまたはハードウェアトリガー > PTP/PPS > chrony > ソフトウェアのみのメッセージペアリングです。

## 3.3.3 ホストクロックの同期

### chrony

chrony は、J501 と開発用ホストが同じ LAN 上にあり、デバイスがハードウェア PTP に対応していない場合に適しています：

```bash
sudo apt install -y chrony
chronyc tracking
chronyc sources -v
```

`System time`、`Last offset`、および時刻ソースの状態を確認します。ホストクロックを一致させるだけでは不十分であり、ドライバーがセンサーのデバイス時刻を正しく変換する必要があります。

### PTP

まず、NIC のタイムスタンプ機能を確認します：

```bash
ethtool -T eth1
ls -l /dev/ptp*
```

PTP スレーブのデバッグに使用する一般的なコマンドを以下に示します。実際のインターフェース、設定、マスター／スレーブの役割はネットワーク設計によって異なります：

```bash
sudo apt install -y linuxptp
sudo ptp4l -i eth1 -m -s
sudo phc2sys -s eth1 -c CLOCK_REALTIME -m
```

本番環境への導入では、systemd サービスと明示的な設定ファイルを使用します。chrony と `phc2sys` がシステムクロックの制御を競合しないようにしてください。PTP オフセットの安定範囲を記録し、クロックが同期するのを待ってからセンサーフュージョンを開始します。

## 3.3.4 ROS 2 タイムスタンプの診断

```bash
ros2 topic echo /points_raw --once --field header
ros2 topic echo /imu/data --once --field header
ros2 topic echo /wheel/odometry --once --field header
```

次の項目を確認します：

- タイムスタンプはゼロでなく、単調増加していること
- デバイスの再起動や時刻ソースの切り替えによって、時刻が気付かないうちに逆行しないこと
- 1つの rosbag 内のすべてのメッセージが同じ時間領域を使用していること
- バッグの再生時には、`/clock` と `use_sim_time=true` を一貫して使用すること
- レイテンシー、ジッター、パケット損失を個別に測定すること。平均レイテンシーが低くても、ジッターが小さいとは限りません。

近似同期は、タイムスタンプの差がしきい値以内にあるメッセージを組み合わせるだけです。しきい値が小さすぎるとペアが頻繁に破棄され、大きすぎると異なる時点の測定値が組み合わされます。キューの長さと許容差を設定する前に、タイムスタンプの差の分布を測定してください。

```python
from message_filters import Subscriber, ApproximateTimeSynchronizer
from sensor_msgs.msg import Imu, PointCloud2

cloud_sub = Subscriber(node, PointCloud2, '/points_raw')
imu_sub = Subscriber(node, Imu, '/imu/data')
sync = ApproximateTimeSynchronizer(
    [cloud_sub, imu_sub], queue_size=30, slop=0.02)
sync.registerCallback(synchronized_callback)
```

`slop=0.02` はメッセージの時刻差を約20 msまで許容するだけであり、クロックの同期方式ではありません。LiDAR の動きによる歪みの補正には、通常、スキャン全体に対する各点の時刻オフセットも必要です。

## 3.3.5 統一された TF ツリーの構築

推奨される基本構造：

```text
map                 Global continuity is not guaranteed; corrected by localization
└── odom            Locally continuous and jump-free, but drifts over time
    └── base_link   Robot body reference frame
        ├── lidar_link
        ├── imu_link
        └── gps_link
```

- `map → odom` は通常、グローバル自己位置推定または SLAM によって配信されます
- `odom → base_link` は通常、オドメトリーまたはローカルフュージョンノードによって配信されます
- `base_link → sensor_link` は、測定またはキャリブレーションによって得られる静的な外部パラメータ変換です
- 親子フレームの各ペアには、パブリッシャーが必ず1つだけ存在する必要があります

REP-103 によると、一般的なボディフレームの規約では、`x` が前方、`y` が左、`z` が上です。センサー固有の軸が異なる場合は、ドライバーまたは固定変換によって明示的に変換する必要があります。`frame_id` の名前を変更するだけではデータは変換されません。

## 3.3.6 外部パラメータの測定と配信

外部パラメータ変換は、並進 $t$ と回転 $R$ で構成されます：

$$
p_{base}=R_{base}^{sensor}p_{sensor}+t_{base}^{sensor}
$$

巻尺、ノギス、角度測定器を使って初期推定値を求め、平面、壁の角、またはキャリブレーションターゲットを使って精度を高めます。単位、回転順序、親子フレーム、キャリブレーション日を記録してください。

次の例では、センサーを `base_link` の前方0.20 m、左方0 m、上方0.35 mに、回転なしで配置します：

```bash
ros2 run tf2_ros static_transform_publisher \
  --x 0.20 --y 0.00 --z 0.35 \
  --roll 0.0 --pitch 0.0 --yaw 0.0 \
  --frame-id base_link --child-frame-id lidar_link
```

これらの例の値は実測値に置き換えてください。実際のロボットにそのままコピーしないでください。

TF を確認します：

```bash
ros2 run tf2_ros tf2_echo base_link lidar_link
ros2 run tf2_tools view_frames
ros2 topic echo /tf_static --once
```

`view_frames` は座標ツリーのレポートを生成します。TF の検索に失敗した場合は、フレーム名のスペル、配信方向、タイムスタンプ、切断されたサブツリー、重複するパブリッシャーを確認してください。

## 3.3.7 時間と空間の統合検証

### 静的検証

1. 垂直な壁の近くの水平な床にロボットを静止させます
2. 点群を `base_link` に変換します
3. 床がおおむね水平に、壁が垂直に表示されることを確認します
4. キャリブレーションボードをセンサーの周囲で動かし、前方、左、上の方向が RViz2 と一致することを確認します

### 動的検証

1. 固定された壁の角のそばを通るように、ロボットをゆっくり直進させます
2. 次に、その場でゆっくり1回転させます
3. 点群、IMU、車輪速度、TF、クロックの状態を同時に記録します
4. 静止中はデータが一致するものの、移動中にエッジの二重化や湾曲が生じる場合は、まず時刻オフセットを疑います
5. 静止中と移動中の両方で一定の方向ずれが現れる場合は、まず外部パラメータ変換を疑います

時刻オフセットやヨー角の外部パラメータを制御しながら少しずつ変更すると、誤差が一定の傾向で減少するかどうかを判断できます。ただし、最終的なパラメータは目視だけで調整するのではなく、データに基づいて決定する必要があります。

## 実習と合格基準

1. chrony または PTP の同期状態を出力します
2. LiDAR、IMU、車輪速度データのメッセージレートと隣接するタイムスタンプの差を測定します
3. 3つのセンサーすべてについて静的な外部パラメータを配信し、完全な TF ツリーを生成します
4. 静止状態での壁のテスト、直進テスト、その場での回転テストを実施します
5. rosbag、TF レポート、最終的な外部パラメータを保存します

合格基準：すべてのメッセージが同じ時間領域を使用し、タイムスタンプが逆行しないこと。ホストの同期誤差が選択したアルゴリズムの要件を満たすこと。TF ツリーに循環、切断されたフレーム、重複するパブリッシャーがないこと。点群が `base_link` 内で正しい向きになっていること。移動中のシーンに時刻オフセットによる明らかなゴーストが見られないこと。

## トラブルシューティング

| 症状 | 考えられる原因 | 対処方法 |
| --- | --- | --- |
| TF が「未来への外挿」を報告する | センサーのクロックが進んでいるか、シミュレーション時刻と実時刻が混在している | クロックと `use_sim_time` の設定を統一する |
| 静止中はデータが一致するが、移動中にゴーストが発生する | メッセージの時刻オフセット、または各点の時刻情報の誤り | サンプリング時刻、通信路のレイテンシー、歪み補正を確認する |
| すべての点が一定の角度だけ回転している | 外部パラメータの回転方向または RPY の順序が誤っている | 親子フレームと右手系の規則を確認する |
| メッセージがたまにしかペアにならず、データが頻繁に破棄される | 同期の許容差が小さすぎるか、レートにジッターがある | 差を測定してから、キューサイズと許容差を調整する |
| TF ツリーが急に変化する | 複数のノードが同じ変換を配信している | 重複するパブリッシャーを特定して停止する |

## まとめ

このレッスンでは、共通クロック、適切に構成された TF ツリー、および静的・動的検証を組み合わせた手法を確立しました。次のレッスンでは、この信頼できる時空間基盤を使用して EKF で車輪速度と IMU データを融合し、GNSS がグローバルな状態推定にどのように組み込まれるかを説明します。

## 参考資料

- [ROS 2 Humble：message_filters](https://docs.ros.org/en/humble/p/message_filters/)
- [ROS 2 Humble：tf2](https://docs.ros.org/en/humble/Concepts/Intermediate/About-Tf2.html)
- [ROS REP-105：移動プラットフォームの座標フレーム](https://www.ros.org/reps/rep-0105.html)
- [linuxptp ドキュメント](https://www.linuxptp.org/documentation/)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
