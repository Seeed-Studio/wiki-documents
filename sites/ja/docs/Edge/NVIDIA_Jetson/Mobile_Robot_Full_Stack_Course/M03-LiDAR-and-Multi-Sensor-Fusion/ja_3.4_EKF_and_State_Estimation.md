---
title: "モバイルロボットの状態推定向け Jetson EKF センサーフュージョン"
description: "移動ロボットのフルスタックコース：3.4 センサーフュージョン：EKFと状態推定の概要"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_ekf_state_estimation
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHubリポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 3.4 センサーフュージョン：EKFと状態推定の概要

移動ロボットには、互いに矛盾するセンサーの読み取り値を集めるだけでは不十分です。制御システムやナビゲーションシステムが利用できる、不確かさが定量化された連続的な状態軌跡が必要です。このレッスンでは、拡張カルマンフィルター（EKF）を紹介し、ROS 2の`robot_localization`を使って車輪オドメトリとIMUデータを融合するとともに、GNSSを用いたグローバル自己位置推定の標準的なアーキテクチャを示します。

## 学習目標

- 状態、予測、観測、共分散、カルマンゲインを理解する
- 二次元移動ロボット用のEKFを設定する
- 融合するメッセージの適切なフィールドを選択し、同じ情報源からの情報の再利用を避ける
- 共分散、タイムスタンプ、座標フレームに起因する融合の問題を特定する
- 連続的なローカル推定とGNSSに基づくグローバル推定を組み合わせた二層アーキテクチャを設計する

## 3.4.1 状態推定はどのような問題を解決するか

二次元ロボットの状態ベクトルの一例を示します：

$$
\mathbf{x}=[x,y,\psi,v_x,v_y,\dot{\psi},a_x,a_y]^T
$$

ここで、$x,y$は位置、$\psi$はヨー角、$v$は速度、$\dot{\psi}$はヨーレート、$a$は加速度です。

EKFのサイクルは2つのステップで構成されます：

1. **予測**：前の状態を運動モデルに従って進め、不確かさを増加させます。
2. **更新**：センサーの観測値を予測値と比較し、それぞれの共分散に応じて状態を補正します。

簡略化した定式化は次のとおりです：

$$
\hat{x}_{k|k-1}=f(\hat{x}_{k-1|k-1},u_k)
$$

$$
K_k=P_{k|k-1}H_k^T(H_kP_{k|k-1}H_k^T+R_k)^{-1}
$$

$$
\hat{x}_{k|k}=\hat{x}_{k|k-1}+K_k(z_k-h(\hat{x}_{k|k-1}))
$$

$P$は状態推定値の共分散、$R$は測定値の共分散、$K$はカルマンゲインです。測定値の共分散が小さいほど、フィルターはその測定値をより信頼します。そのため、共分散を誤ってゼロや非現実的に小さい値に設定すると、ノイズの多いセンサーが推定全体を支配する可能性があります。

## 3.4.2 このレッスンで使用する融合アーキテクチャ

まず、GNSSに依存しないローカル融合パイプラインを構築します：

```text
/wheel/odometry ─┐
                  ├─ EKF local ─→ /odometry/filtered ─→ odom → base_link
/imu/data ────────┘
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation/images/ekf_sensor_fusion.png" alt="Wheel speed, IMU, and GNSS fused by an EKF into a continuous state trajectory" /></div>

> 図3.4：車輪速度、IMU、GNSSの測定値は、それぞれ精度とドリフトの特性が異なります。フィルターは予測と観測を組み合わせ、不確かさの範囲を伴う連続的な軌跡を生成します。

選択の原則：

- 車輪オドメトリはロボットの前進速度`vx`を提供します。
- IMUはヨーレート`vyaw`を提供します。
- 差動駆動シャーシでは`two_d_mode`を有効にして、`z/roll/pitch`を拘束します。
- 初期設定では、検証されていない磁力計ベースの絶対方位を融合しないでください。
- 同じ車輪エンコーダーから得られた位置、速度、方位を独立した測定値として扱わないでください。

## 3.4.3 インストールと入力の確認

```bash
sudo apt update
sudo apt install -y ros-humble-robot-localization

ros2 topic info /wheel/odometry --verbose
ros2 topic info /imu/data --verbose
ros2 topic hz /wheel/odometry
ros2 topic hz /imu/data
```

EKFを起動する前に、以下のすべてを確認してください：

- 両方のメッセージに、同じ時間ドメインの有効なタイムスタンプがあること
- 静的な`base_link → imu_link`変換が存在すること
- 車輪オドメトリとIMUデータの両方が、`x`を前方、`y`を左方、`z`を上方とする規約に従っていること
- 並進速度と角速度の単位がそれぞれ`m/s`と`rad/s`であること
- 共分散がゼロではなく、静止時の測定値の分散とおおむね一致していること
- 他のノードが同時に`odom → base_link`を配信していないこと

## 3.4.4 最小限のEKF設定

`config/ekf_local.yaml`を作成します：

```yaml
ekf_filter_node:
  ros__parameters:
    frequency: 30.0
    sensor_timeout: 0.2
    two_d_mode: true
    publish_tf: true
    print_diagnostics: true

    map_frame: map
    odom_frame: odom
    base_link_frame: base_link
    world_frame: odom

    odom0: /wheel/odometry
    odom0_config: [false, false, false,
                   false, false, false,
                   true,  false, false,
                   false, false, false,
                   false, false, false]
    odom0_queue_size: 10
    odom0_differential: false
    odom0_relative: false

    imu0: /imu/data
    imu0_config: [false, false, false,
                  false, false, false,
                  false, false, false,
                  false, false, true,
                  false, false, false]
    imu0_queue_size: 50
    imu0_differential: false
    imu0_relative: false
    imu0_remove_gravitational_acceleration: false

    process_noise_covariance: [
      0.05, 0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.05, 0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.06, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.03,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.03,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.06,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.025,0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.025,0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.04,0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.02,0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.015]
```

15個の真偽値は、順に`x, y, z, roll, pitch, yaw, vx, vy, vz, vroll, vpitch, vyaw, ax, ay, az`に対応します。この例では、車輪から得られる`vx`とIMUの`vyaw`のみを融合し、診断しやすい基準構成を作成します。

`process_noise_covariance`はあくまで初期設定の例であり、すべてのロボットに共通する解ではありません。実運用時のパラメーターは、運動モデル、制御周期、測定データに応じて調整してください。

フィルターを起動します：

```bash
ros2 run robot_localization ekf_node --ros-args \
  --params-file ~/robot_ws/src/<your_package>/config/ekf_local.yaml
```

## 3.4.5 出力の検証

```bash
ros2 topic hz /odometry/filtered
ros2 topic echo /odometry/filtered --once
ros2 run tf2_ros tf2_echo odom base_link
ros2 topic echo /diagnostics
```

次の順序でテストします：

1. **静止**：位置が急速に変動せず、速度がゼロ付近に保たれることを確認します。
2. **直進**：`x`が正しい方向に増加し、横方向のドリフトが抑えられていることを確認します。
3. **その場旋回**：位置の変化が小さく、ヨー角が連続していることを確認します。
4. **長方形の経路**：最終位置の誤差が、車輪データをそのまま積分した場合より小さいか、少なくとも悪化していないことを確認します。
5. **一方の入力を短時間切断**：フィルターが短時間予測を続け、診断情報を報告することを確認します。復旧時に大きな跳躍が生じてはいけません。

RViz2で車輪オドメトリの生の経路と融合後の経路を一緒に表示します。軌跡が滑らかに見えるかどうかだけでなく、終点誤差、方位誤差、遅延、共分散が妥当に増加するかどうかを比較してください。

## 3.4.6 共分散の調整

測定から始めます：

1. ロボットを静止させた状態で、5～10分間のIMUデータを記録します。
2. 各軸の平均、分散、時間経過に伴うドリフトを計算します。
3. 直進とその場旋回のテストを繰り返し、車輪オドメトリの誤差を推定します。
4. EKF内で感覚だけを頼りに調整するのではなく、測定値の分散をメッセージの共分散に設定します。
5. イノベーションが一方向に偏り続けていないか確認します。偏りがある場合は、まず系統誤差を調査します。

よくある間違い：

- 共分散をゼロに設定し、誤った測定値を事実上無制限に信頼してしまう
- ノイズを抑えるためだけに共分散を極端に大きくする。これはそのデータを融合しないことと同じです
- 同じエンコーダーから得られた姿勢、速度、方位を独立したものとして扱い、融合する
- 誤った単位、軸、タイムスタンプ、外部パラメーターをEKFで修正しようとする

## 3.4.7 グローバル推定へのGNSSの追加

GNSSの緯度と経度を、直交座標としてローカルEKFに直接入力することはできません。`navsat_transform_node`は通常、次のデータを受け取ります：

- `/gps/fix`：`NavSatFix`
- `/imu/data`：地球を基準とする方位を含むIMUデータ
- `/odometry/filtered`：ローカルEKFからの出力

このノードはGNSSの測定値をロボットのワールド座標系の規約に従ったオドメトリに変換し、その結果をグローバルフィルターに送ります。推奨アーキテクチャは次のとおりです：

```text
Wheel odometry + IMU ─→ EKF local (world=odom) ─→ odom → base_link
          │                         │
GNSS ─────┴─→ navsat_transform ─────→ /odometry/gps
                                         │
Wheel odometry + IMU + odometry/gps ─→ EKF global (world=map) ─→ map → odom
```

これにより、GNSSによる補正が`map → odom`に反映される一方、`odom → base_link`はローカルで連続性を保ちます。そのため、GPSの値が跳躍しても、コントローラーのローカル座標が突然変化することを防げます。

使用前に次の点を確認してください：

- IMUの方位基準がENU、磁北、真北のいずれであるかを確認し、磁気偏角と`yaw_offset`を正しく設定すること
- GNSS アンテナの外部パラメータ `base_link → gps_link` が正しいこと；
- `/odometry/gps` を絶対測定値として使用する場合、差分モードに設定されていないこと；
- 屋内や位置が無効な場合に、ゼロ座標や古いデータがグローバルフィルタに継続的に入力されないこと；
- 最初のテストは開けた場所でゆっくりと行うこと。

## 実習と合格基準

1. 車輪オドメトリのみで開始し、基準となる軌跡を保存します；
2. IMU の角速度を追加し、同じ経路を再走行します；
3. 静止時のドリフト、操舵応答、矩形経路のループ閉合誤差を比較します；
4. 意図的に IMU データを停止し、タイムアウト診断と復旧動作を観察します；
5. 信頼できる GNSS と絶対方位が利用可能な場合にのみ、グローバル EKF を構築します；
6. パラメータ、rosbag、TF ツリー、結果のスクリーンショットを保存します。

合格基準：`/odometry/filtered` の出力レートが安定していること、`odom → base_link` を提供するパブリッシャーが一つだけであること、直進および旋回の方向が正しいこと、融合出力に持続的な振動や原因不明の急変がないこと、入力障害時に診断情報が出力されること、有効にしたすべての設定項目の出典と設定根拠を説明できること。

## トラブルシューティング

| 症状 | 考えられる原因 | 対処方法 |
| --- | --- | --- |
| 出力が激しく振動する | 共分散が小さすぎる、クロックが同期していない、またはデータソースが競合している | 時刻と座標フレームを確認し、共分散を再推定する |
| 静止中に方位がドリフトする | ジャイロスコープのバイアス、または絶対方位の制約がない | IMU をキャリブレーションし、必要に応じて検証済みの絶対方位を追加する |
| その場旋回中に位置が円を描く | IMU の並進・回転の外部パラメータまたは車輪モデルが正しくない | TF、トレッド幅、左右の車輪の符号を確認する |
| TF が重複する、またはちらつく | 生のオドメトリと EKF が同じ変換をパブリッシュしている | TF パブリッシャーの一方を無効にする |
| GPS を追加すると軌跡が急変する | マルチパス、方位オフセット、アンテナの外部パラメータ、または共分散の誤り | まず GNSS の状態を確認し、次に変換パラメータを確認する |
| ログにキューまたは古い測定値に関する報告が出る | タイムスタンプが逆行している、遅延が大きすぎる、またはキューが小さすぎる | 時刻ソースを修正し、通信リンクの遅延を調べる |

## まとめ

このレッスンでは、M3 の最小限の状態推定ループを完成させました。車輪速度はシャーシの並進を表し、IMU は素早い回転を表し、EKF は不確かさを利用して連続的な `odom → base_link` 変換を生成します。この基盤をもとに、`navsat_transform_node` とグローバル EKF に GNSS を組み込むことで、局所的な連続性と大域的な精度の両方を実現できます。

## 参考資料

- [robot_localization ドキュメント](https://docs.ros.org/en/rolling/p/robot_localization/)
- [navsat_transform_node のパラメータ](https://docs.ros.org/en/lunar/api/robot_localization/html/navsat_transform_node.html)
- [ROS REP-105：移動プラットフォームの座標フレーム](https://www.ros.org/reps/rep-0105.html)
- [ROS 2 Humble：オドメトリメッセージ](https://docs.ros.org/en/humble/p/nav_msgs/msg/Odometry.html)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
