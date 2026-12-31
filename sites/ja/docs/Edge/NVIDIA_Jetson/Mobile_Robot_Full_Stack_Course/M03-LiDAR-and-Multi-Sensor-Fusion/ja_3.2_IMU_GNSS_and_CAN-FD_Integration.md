---
title: "Jetson の IMU、GPS、CAN-FD センサー統合"
description: "移動ロボットのフルスタックコース：3.2 IMU、GPS、CAN-FD センサーの統合"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_imu_gnss_can_fd_integration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 3.2 IMU、GPS、CAN-FD センサーの統合

LiDAR だけでもロボットは周囲の形状を観測できますが、姿勢、短期的な動き、またはグローバル位置を確実に把握することはできません。このレッスンでは、相互に補完する3つの情報源を追加します。IMU は高頻度の角速度と加速度を提供し、GNSS/GPS は低頻度の絶対位置を提供し、CAN-FD はシャーシの車輪速度、操舵情報、デバイスの状態をコンピューティングプラットフォームに伝えます。

## 学習目標

- IMU、GNSS、車輪速度データの長所と限界を理解する
- `Imu`、`NavSatFix`、`Odometry` メッセージを検証する
- Linux SocketCAN で CAN-FD を有効化してテストする
- CAN 信号から共分散を含む車輪オドメトリを生成する
- 次のレッスンで行う時刻同期と座標合わせに向けて、適切な形式のデータを準備する

## 3.2.1 3種類のセンサーが互いを補完する仕組み

| 情報源 | 一般的な周波数 | 長所 | 主な誤差 |
| --- | ---: | --- | --- |
| IMU | 100～1000 Hz | 応答が速く、回転と短期的な加速度を測定 | バイアスと温度ドリフト、積分によるドリフト |
| GNSS/GPS | 1～20 Hz | 長期的なドリフトを蓄積せずに絶対的なグローバル位置を提供 | 遮蔽、マルチパス、位置の飛び、遅延 |
| 車輪速度／シャーシ CAN | 20～200 Hz | 安定した平面速度と制御ループへの直接接続 | スリップ、車輪半径の誤差、機械的なバックラッシュ |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_gnss_canfd_integration.png" alt="IMU, GNSS, and CAN-FD data integrated into the mobile robot computing platform" /></div>

> IMU は急激な姿勢変化を捉え、GNSS はグローバル位置を提供し、CAN-FD はシャーシの動きを報告します。3つのデータストリームはすべて車載コンピューティングプラットフォームに入力されます。

センサーフュージョンは単純な平均化ではありません。測定の不確かさを利用し、各センサーが最も性能を発揮する時間スケールで寄与するようにします。

## 3.2.2 IMU の統合と検証

### 座標系の規約

可能な限り右手系の機体座標系を使用します。`x` は前方、`y` は左、`z` は上です。IMU メーカーは NED（北、東、下）やその他の軸の規約を使用することがよくあります。ドライバーはこれらを ROS で一般的に使用される ENU／機体座標系の規約に変換する必要があります。

標準の `sensor_msgs/msg/Imu` メッセージには次の内容が含まれます。

- `orientation`：クォータニオンによる姿勢
- `angular_velocity`：`rad/s` 単位の角速度
- `linear_acceleration`：`m/s²` 単位の並進加速度
- 3つの `3×3` 共分散行列

デバイスが特定の推定値を提供しない場合は、メッセージ仕様に従って利用不可としてマークします。共分散をすべてゼロにして、完全に正確であるかのように扱わないでください。

メーカーのドライバーを起動した後、次を実行します。

```bash
ros2 topic info /imu/data --verbose
ros2 topic hz /imu/data
ros2 topic echo /imu/data --once
```

静止テストには次の項目を含めます。

1. ユニットを60秒間静止させます。角速度の平均値はゼロに近くなるはずです。
2. ユニットが水平なとき、加速度の大きさは重力加速度に近くなるはずです。ただし、該当する軸や重力が除去されているかどうかはドライバーによって異なります。
3. `z` 軸を中心に反時計回りに回転させます。右手の法則に従い、`angular_velocity.z` は正の値になるはずです。
4. 姿勢クォータニオンのノルムが1に近いことを確認します。
5. コールドスタート後、温度に伴うバイアスの変化を記録します。

> 磁力計はモーター、電源ケーブル、鉄骨構造物の影響を受けやすいものです。磁気キャリブレーションを完了し、設置環境を検証するまでは、絶対方位を盲信しないでください。

### 実例：Livox MID-360 内蔵 IMU

次の例では、Livox MID-360 の内蔵 IMU を使用し、トピックの存在確認にとどまらず、周波数、タイムスタンプ、静止時のバイアス、単位、姿勢、共分散を検証します。

#### 1. テスト環境

| 項目 | テストした構成 |
| --- | --- |
| コンピューティングプラットフォーム | reComputer Robotics J5011 |
| オペレーティングシステム | Ubuntu 22.04.5 LTS、aarch64 |
| ROS 2 | Humble |
| センサー | Livox MID-360 内蔵 IMU |
| ROS ドライバー | Livox ROS Driver2 1.2.7 |
| Jetson の有線 IP | `192.168.1.5` |
| MID-360 の IP | `192.168.1.3` |
| IMU トピック | `/livox/imu` |
| メッセージ型 | `sensor_msgs/msg/Imu` |
| 座標フレーム | `livox_frame` |

Livox-SDK2 のインストール、ドライバーのコンパイル、MID-360 のネットワーク設定については、セクション 3.1.4 を参照してください。このセクションでは、LiDAR が正常に接続されている状態から始めます。

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/launch_mid360.jpg" alt="Starting the Livox driver" /></div>

#### 2. トピック、パブリッシャー、QoS の確認

2つ目のターミナルで次を実行します。

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 topic list -t
ros2 topic info /livox/imu --verbose
```

参考結果：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_topic.jpg" alt="IMU topic" /></div>

これにより、メッセージ型、パブリッシャーが1つであること、QoS を確認できますが、数値の単位や姿勢フィールドが正しいことまでは確認できません。

#### 3. 実際のメッセージを1件確認する

```bash
ros2 topic echo /livox/imu --once
```

静止中に取得した参考メッセージを以下に示します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_data.jpg" alt="IMU data" /></div>

1件のメッセージから分かるのは形式だけで、安定性は分かりません。少なくとも数秒間のデータを収集し、平均値、標準偏差、時間間隔、遅延を計算します。

#### 4. 配信周波数、タイムスタンプ、遅延

```bash
ros2 topic hz /livox/imu
```

コマンドラインでの測定結果：

```text
average rate: 199.99 Hz
min: 0.004 s
max: 0.006 s
```

連続する2,000件のメッセージの統計：

| 指標 | 測定結果 |
| --- | ---: |
| メッセージ数 | 2000 |
| 取得時間 | 9.998 s |
| 受信時刻から計算した周波数 | 200.030 Hz |
| メッセージのタイムスタンプから計算した周波数 | 199.984 Hz |
| タイムスタンプ間隔の平均 | 4.999808 ms |
| タイムスタンプ間隔の標準偏差 | 0.746762 ms |
| 最小／最大間隔 | 3.803991 / 6.085605 ms |
| 増加していないタイムスタンプ | 0 |
| 7.5 ms を超える間隔 | 0 |
| メッセージ遅延の平均 | 0.700 ms |
| 最小／最大遅延 | 0.360 / 1.387 ms |

このテストでは、`/livox/imu` は約200 Hz で安定し、タイムスタンプは常に増加しており、明らかな異常間隔は観測されませんでした。それでも実運用システムでは、これらの指標を継続的に監視する必要があります。1回のテストですべてのネットワーク条件や負荷条件における性能が保証されるわけではありません。

## 3.2.3 GNSS/GPS の統合と検証

GNSS は衛星測位システムの総称であり、GPS はその1つです。受信機は一般に、UART、USB、Ethernet を介して NMEA、UBX、またはメーカー独自のバイナリプロトコルでデータを出力します。ドライバーはデータを `sensor_msgs/msg/NavSatFix` に変換する必要があります。

reComputer Robotics J5011 には、拡張用の M.2 Key B インターフェースが搭載されています。ここに GPS 測位機能を備えた 4G/5G モジュールを取り付けることができます。詳細は次を参照してください。
https://wiki.seeedstudio.com/ja/ai_robotics_recomputer_j501_robotics_getting_started/#m2-key-b-4g5g-module

受信機を開けた場所に5～10分間静止させ、位置のばらつき、状態、衛星数、共分散を記録します。RTK を使用する場合は、固定解、フロート解、単独測位の状態をそれぞれ記録します。固定解が1回観測されただけでは、テスト全体を通して受信機が固定解を維持していたことにはなりません。

## 3.2.4 CAN-FD の統合

従来の CAN と比較して、CAN-FD はデータフェーズでより高いビットレートを使用でき、1フレームあたり最大64バイトのデータを運べます。バスの両端には適切な終端抵抗を設置する必要があります。電源を切った状態では、CAN-H と CAN-L の間は一般に約60 Ω と測定されますが、実際のハードウェア設計によって異なります。

ツールをインストールし、インターフェースを確認します。

```bash
sudo apt update
sudo apt install -y can-utils
ip -details link show can0
```

次の例では、アービトレーションレートに 500 kbit/s、データレートに 2 Mbit/s を使用します。これらのパラメーターはバス上のすべてのノードで一致している必要があります。

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000 dbitrate 2000000 fd on restart-ms 100
sudo ip link set can0 up
ip -details -statistics link show can0
```

バスを監視します。

```bash
candump -tz can0
```

テストフレームを送信する前に、デバイスが選択した ID を許可していることを確認し、実機の車輪を浮かせ、非常停止を使用可能にするか、同等の安全対策を講じてください。CAN-FD フレームの例：

```bash
cansend can0 123##1DEADBEEF
```

`##` という表記は CAN-FD を示し、その直後の最初の16進文字に FD フラグが含まれます。プロトコルが不明な実運用中のシャーシに、任意のフレームを送信しないでください。

### 仮想 CAN を使用したオフラインテスト

ハードウェアがない場合は、`vcan` を使用してツールの操作に慣れましょう。

```bash
sudo modprobe vcan
sudo ip link add dev vcan0 type vcan
sudo ip link set vcan0 up

# Terminal A
candump vcan0
# Terminal B
cansend vcan0 123#11223344
```

`vcan` で検証できるのはソフトウェアの送受信経路のみです。ビットレート、終端、トランシーバー、物理層は検証できません。

### 実例：reComputer Robotics J5011 デュアルモーターシャーシのデバッグ

この例では、2台の DM-H65 モーターを搭載したシャーシに接続された reComputer Robotics J5011 を検証します。J5011 の `CAN0` は共有モーターバスに接続されています。左モーターの ID は `0x01`、右モーターの ID は `0x02` です。

> **まず CAN と CAN-FD を区別してください：** この例の DM-H65 モーターは **1 Mbit/s の Classical CAN** を使用します。`ip -details link show can0` では MTU が 16 と表示され、設定には `fd on` も `dbitrate` も含まれていません。前述の CAN-FD 設定をこれらのモーターに適用すると、通信に失敗します。

#### 1. 電源投入前の確認

1. 車輪が回転しても人や物に接触しないよう、シャーシを持ち上げて固定します。非常停止装置またはシャーシの電源遮断装置を手の届く場所に置きます。
2. J5011、モータードライバー、モーター電源システムが確実に共通接地され、CAN-H と CAN-L が逆接続されていないことを確認します。
3. 電源を切った状態で、バスの両端の終端を点検します。
4. このセクションの確認は読み取り専用であり、動作コマンドは送信しません。最初の動作テストには、別途現場での安全確認が必要です。

#### 2. システムサービスと CAN0 の確認

このプロジェクトには、CAN の初期化、J5011 の終端設定、シャーシ WebUI のためのサービスが用意されています。まず、それらの状態を確認します。

```bash
systemctl status dm-h65-can.service \
  dm-h65-can-termination.service \
  dm-h65-webui.service --no-pager

ip -details -statistics link show can0
```

サービスが設定されていない場合は、インターフェースを 1 Mbit/s の Classical CAN として手動で起動します。

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 1000000 berr-reporting on restart-ms 100
sudo ip link set can0 txqueuelen 1000
sudo ip link set can0 up
```

`dm-h65-can.service` がすでに稼働している場合は、手動設定を繰り返さないでください。測定されたインターフェースの状態は次のとおりです。

| 確認項目 | 測定結果 | 解釈 |
| --- | --- | --- |
| リンク状態 | `UP, LOWER_UP` | インターフェースは有効 |
| フレーム形式 | MTU 16、Classical CAN | DM-H65 と一致 |
| アービトレーションレート | `1000000 bit/s` | 両方のモーターと一致 |
| コントローラーの状態 | `ERROR-ACTIVE` | コントローラーは現在バス通信に参加可能 |
| 現在のエラーカウンター | `tx 0, rx 0` | コントローラーは現在エラー警告状態ではない |
| 自動再起動 | `restart-ms 100` | バスオフの 100 ms 後に再起動 |

#### 3. 読み取り専用キャプチャで両モーターの応答を確認

シャーシ WebUI はモーターの状態を定期的に読み取るため、`candump` を使用してテストフレームを送信せずに通信を受動的に観測できます。

```bash
timeout 4s candump -L can0
```

テストでは、次のような要求と応答の組が継続的に表示されました。

```text
can0  7FF   [4]  01 00 33 3C
can0  000   [8]  01 00 33 3C ...
can0  7FF   [4]  02 00 33 3C
can0  000   [8]  02 00 33 3C ...
```

ここでは、CAN アービトレーション ID `0x7FF` が読み取り要求を、`0x000` が応答を運びます。ペイロードの最初のバイト `01` または `02` はモーター ID です。ドライバーは次のレジスターをポーリングします。

| レジスター | 意味 |
| --- | --- |
| `0x3C` | バス電圧 |
| `0x3D` | ドライバー基板温度 |
| `0x3E` | モーター温度 |
| `0x50` | モーター位置 |

両方のモーター ID に対する要求と応答が継続的に現れ、CAN0、配線ハーネス、両ノード間の双方向通信が確認されました。応答のアービトレーション ID `0x000` をモーター ID と取り違えないでください。また、プロトコルを理解せずに `cansend` で制御フレームを推測して送信しないでください。

#### 4. デコードされたリアルタイム状態の読み取り

ブラウザーで `http://192.168.3.201:8765` を開き、シャーシのデバッグコンソールにアクセスします。データを書き込まずに、J5011 上でローカルに API を照会することもできます。

```bash
curl -s http://127.0.0.1:8765/api/state | python3 -m json.tool
```

2026年9月11日に実施した、静止状態でのハードウェアテストの結果：

| 項目 | 左車輪 `0x01` | 右車輪 `0x02` |
| --- | ---: | ---: |
| オンライン状態 | オンライン | オンライン |
| 速度 | 0.0 rad/s | 0.0 rad/s |
| バス電圧 | 50.23 V | 50.45 V |
| モーター温度 | 24.0 °C | 24.0 °C |
| ドライバー基板温度 | 49.79 °C | 50.86 °C |

インターフェースはハードウェアモードで動作していました。両方のモーターはオンラインかつ静止状態で、電圧と温度の値は整合性をもってデコードされました。これにより、車輪を回転させずに通信ループの検証が完了しました。

ドライバー、テストスクリプト、および安全に関する完全なガイダンスについては、[`hardware/robot_drivers`](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README.md) を参照してください。

## 3.2.5 CAN の車輪速度をオドメトリーに変換

差動駆動シャーシについて、左右の車輪の並進速度をそれぞれ $v_l$ と $v_r$、トレッド幅を $b$ とします。

$$
v = \frac{v_r+v_l}{2}, \qquad \omega = \frac{v_r-v_l}{b}
$$

離散積分により、平面上の位置と姿勢が得られます。

$$
\theta_{k+1}=\theta_k+\omega\Delta t
$$

$$
x_{k+1}=x_k+v\cos\theta\Delta t, \qquad
y_{k+1}=y_k+v\sin\theta\Delta t
$$

CAN デコーダーノードでは、次の処理を行います。

1. プロトコルに従って、フレーム ID、長さ、エンディアン、符号ビット、スケーリングを検証します。
2. 受信時刻またはコントローラーが提供するハードウェアタイムスタンプを使用します。
3. カウンターの停止、タイムアウト、異常な急変を検出します。
4. `frame_id=odom` と `child_frame_id=base_link` を指定して `nav_msgs/msg/Odometry` をパブリッシュします。
5. 速度と位置・姿勢の共分散に妥当な値を設定します。
6. TF の競合を防ぐため、`odom → base_link` をパブリッシュするノードが1つだけであることを確認します。

シャーシ SDK がすでに左右の車輪の状態を提供している場合は、そのプロトコル解析と安全機構を再利用します。ROS 2 アダプターレイヤーは、メッセージ形式の標準化にのみ使用します。

## トラブルシューティング

| 症状 | 考えられる原因 | 対処方法 |
| --- | --- | --- |
| 静止中に IMU が継続的な回転を報告する | バイアス、温度ドリフト、単位の誤り、または軸の誤り | IMU をウォームアップしてキャリブレーションし、`rad/s` と座標の規約を確認する |
| GNSS は座標を提供するが、軌跡が飛ぶ | マルチパス、無効な測位、または共分散の誤り | 開けた場所に移動し、測位状態と共分散を確認する |
| CAN インターフェースがバスオフになる | ビットレート、終端、配線、または基準グラウンドの誤り | 送信を停止し、物理層とエラーカウンターを点検する |
| CAN の値の桁が合わない | エンディアン、符号ビット、またはスケール係数の誤り | プロトコルと既知の動作条件に照らして各フィールドを検証する |
| オドメトリーの旋回方向が逆になる | 左右の車輪の対応付け、または正方向の規約が誤っている | 車輪を持ち上げて低速でテストし、符号を統一する |

## まとめ

このレッスンでは、IMU、GNSS、シャーシ CAN-FD のデータ経路を構築し、「データが存在する」ことの確認にとどまらず、単位、座標、タイムスタンプ、不確かさの信頼性まで検証しました。次のレッスンでは、これらのセンサーのクロックと座標フレームを整合させます。

## 参考資料

- [ROS 2 Humble：Imu メッセージ](https://docs.ros.org/en/humble/p/sensor_msgs/msg/Imu.html)
- [ROS 2 Humble：NavSatFix メッセージ](https://docs.ros.org/en/humble/p/sensor_msgs/msg/NavSatFix.html)
- [Linux カーネル：SocketCAN](https://docs.kernel.org/networking/can.html)
- [ROS REP-103：座標と単位の規約](https://www.ros.org/reps/rep-0103.html)
- [Livox MID-360 イーサネット通信プロトコル](https://github.com/Livox-SDK/livox_wiki_en/blob/master/source/tutorials/new_product/mid360/livox_eth_protocol_mid360.md)
- [Livox ROS Driver2](https://github.com/Livox-SDK/livox_ros_driver2)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
