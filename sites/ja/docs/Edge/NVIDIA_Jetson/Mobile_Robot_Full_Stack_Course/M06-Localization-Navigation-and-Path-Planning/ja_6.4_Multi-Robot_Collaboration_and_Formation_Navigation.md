---
title: "Jetson のマルチロボット協調とフォーメーションナビゲーション"
description: "移動ロボットのフルスタックコース：6.4 マルチロボットの協調と隊形ナビゲーション"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_robot_collaboration_formation_navigation
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 6.4 マルチロボットの協調と隊形ナビゲーション

[前へ：障害物回避](/ja/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction) | [M6 の概要](/ja/jetson_mobile_robot_m_localization_navigation_and_path_planning_overview)

マルチロボットシステムでは、単一ロボットのナビゲーションに通信、共有座標、タスク割り当て、ローカルでの障害処理が加わります。このレッスンでは、リーダー・フォロワーの幾何学を用いてその基礎を築きます。

通信手順とオフラインの隊形目標プログラムを提供します。**2台の J501/Fortress による隊形起動、オンラインコーディネーター、検証済みの2台のロボットによるナビゲーション結果は、まだ提供されていません。** 以下の統合は設計計画であり、実測による証拠ではありません。

## 目標と準備

DDS トピック通信と QoS を検証し、名前空間と TF フレーム ID を区別し、共有マップ内でフォロワーの目標を計算し、隊形方式を比較し、古い状態データとキャンセル時の動作を設計します。

前提条件：6.1 の自己位置推定とナビゲーション。追従機能の拡張には M4.2 を、ローカル回避には 6.3 を再利用します。1コマの授業で原理、通信、幾何学を扱い、2台のロボットの統合は後で行います。

互換性のある ROS 2 環境を備えた2台のコンピューターを使用します。後の実機テストでは、2台の J501 システム、シャーシ、センサーを追加します。1台のホスト上の2つのターミナルではプロセス間通信を実演できますが、マシン間のネットワーク通信は確認できません。

## パート A. 通信とフレーム

### 6.4.1 ディスカバリーとデータ

DDS は参加者を検出し、トピック、型、QoS を照合します。ディスカバリーが成功しても、すべてのデータ経路が機能するとは限りません。ファイアウォール、分離設定、型、信頼性ポリシーによって受信が妨げられる場合があります。

| 設定 | 意味 | 制限 |
| --- | --- | --- |
| `ROS_DOMAIN_ID` | ディスカバリードメインの分割 | マップの位置合わせやネットワークの到達性は確保しない |
| `ROS_LOCALHOST_ONLY` | ホスト内に限定 | マシン間の動作には `0` が必要 |
| RMW | ROS/DDS の実装 | ディスカバリーサーバーの設定は実装に依存する |
| 信頼性／永続性 | 配信／履歴のポリシー | トピック名が同じでも互換性は保証されない |
| 名前空間 | ノード／トピック／アクションの命名 | メッセージの `frame_id` は書き換えない |

小規模なネットワークではマルチキャストから始めます。マルチキャストが制限されている場合や、ディスカバリーの規模を拡大する必要がある場合は、Fast DDS Discovery Server を使用できます。これはすべてのナビゲーション用ユーザーデータを中継したり、時計を同期したりするものではありません。

### 6.4.2 中央でのミッション管理とローカル制御

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/multi_robot.png" alt="Multi-robot architecture design" /></div>

*図 6.4-1：提案する協調方式。各ロボットは自己位置推定、Nav2、ローカルでの障害処理を維持します。これは2台のロボットによる結果のスクリーンショットではありません。*

コーディネーターが目標を割り当て、各ロボットはオドメトリー、センシング、制御、タイムアウト時の停止を担います。姿勢や状態の送信は、点群全体の交換よりも検証しやすいことが多いです。点群を共有する場合は、帯域幅、時間、圧縮、損失を別途評価する必要があります。

### 6.4.3 名前空間では TF は分離されない

ノード名に `/robot1` と `/robot2` を使用していても、共有 TF トピック上の2つの `odom → base_footprint` パブリッシャーは競合します。

| 方法 | 設定 | コーディネーター |
| --- | --- | --- |
| 個別の TF トピック | ロボットごとに `/tf` と `/tf_static` をリマップ | 個別のバッファーを維持 |
| 一意のフレーム | `robot1/odom`、`robot1/base_footprint` などを使用 | 一貫したプレフィックスを持つ共有ツリーを読み取る |

URDF、AMCL、コストマップ、センサーヘッダーはすべて一致している必要があります。現在の単一ロボットシミュレーションでは絶対トピックと固定モデル名を使用しているため、`namespace:=robot2` を追加するだけでは不十分です。

### 6.4.4 共有マップ

```math
{}^{map}T_{base_1}={}^{map}T_{odom_1}\,{}^{odom_1}T_{base_1},\qquad
{}^{map}T_{base_2}={}^{map}T_{odom_2}\,{}^{odom_2}T_{base_2}.
```

各ロボットは独立して自己位置を再推定します。画像、原点、向き、解像度、フレームを確認してください。独立したマップには、マップ間の明示的な変換と不確かさが必要です。2つの `(0,0)` 原点が自動的に同じ場所になるわけではありません。

## パート B. 隊形の幾何学

### 6.4.5 隊形方式

| 方式 | 考え方 | トレードオフ |
| --- | --- | --- |
| リーダー・フォロワー | 相対姿勢を維持 | リーダーの状態の遅延が伝播する |
| 仮想構造 | 隊形を剛体として扱う | 通路では隊形を維持できない場合がある |
| 行動ベース | 追従、分離、回避を組み合わせる | 重み付け、振動、検証が課題 |

ここで実行できるのは、リーダー・フォロワーの目標位置の幾何学計算のみです。

### 6.4.6 オフセットの変換

リーダーの姿勢は共有マップ内の $(x_L,y_L,\theta_L)$ です。目標オフセット $[\Delta x,\Delta y]^T$ はリーダーの機体フレーム内で定義されます：

```math
\begin{bmatrix}
x_{F}^{\star} \\
y_{F}^{\star}
\end{bmatrix}
=
\begin{bmatrix}
x_{L} \\
y_{L}
\end{bmatrix}
+
\begin{bmatrix}
\cos\theta_{L} & -\sin\theta_{L} \\
\sin\theta_{L} & \cos\theta_{L}
\end{bmatrix}
\begin{bmatrix}
\Delta x \\
\Delta y
\end{bmatrix}.
```

後方に距離 $d$ を保って追従する場合は、$\Delta x=-d,\Delta y=0$ です：

```math
x_{F}^{\star}=x_{L}-d\cos\theta_{L},\qquad
y_{F}^{\star}=y_{L}-d\sin\theta_{L}.
```

単純な目標方位は $\theta_{F}^{\star}=\theta_{L}$ です。この計算は速度を制御せず、目標位置に障害物がないかどうかも確認しません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/formation_geometry.png" alt="Formation geometry illustration" /></div>

*図 6.4-2：目標オフセットは、常にマップの X 軸に沿って距離を引くのではなく、リーダーとともに回転します。*

### 6.4.7 誤差と遅延

```math
\mathbf e=R(\theta_L)^T(\mathbf p_F-\mathbf p_L)-\Delta\mathbf p.
```

ロボット間の距離だけでなく、縦方向と横方向の誤差も記録します。遅延 $\tau$ により、おおよそ $`\lVert\mathbf{v}_{L}\rVert_{2}\tau`$ の位置の遅れが生じます。旋回と加速は含みません。

オンラインコーディネーターは、センサーフレームごとにキャンセルと再発行を行うのではなく、変位、角度、時間のしきい値を用いて目標を更新する必要があります。キャンセルの確認応答、到達不能な目標の処理、待機時の動作を定義してください。

### 6.4.8 回避による隊形の変形

旋回中のリーダーの後方にある点が壁の中に位置する場合があります。目標位置の幾何学計算だけでは、マルチロボットの衝突回避は解決しません。各フォロワーはセンシングと制御を維持し、狭い通路では停止または隊形を変更する場合があります。

```mermaid
stateDiagram-v2
  [*] --> WaitForState
  WaitForState --> Following: Localization and leader state valid
  Following --> Hold: Unreachable goal or insufficient separation
  Following --> Lost: Leader state stale
  Hold --> Following: Conditions revalidated
  Lost --> WaitForState: Cancel goal and request stop
```

これは未実装のコーディネーター設計です。他のパブリッシャーやコントローラーが動作している間は、速度ゼロのメッセージを1回送るだけでは停止の継続を保証できません。調停、キャンセル、ドライバーのタイムアウトを組み込んでください。

## パート C. 通信と幾何学の演習

### 6.4.9 基本的なマシン間トピック通信

アドレスの例：A は `192.168.10.10`、B は `192.168.10.11`。実際に到達可能なアドレスに置き換えてください。B から：

```bash
ping -c 3 192.168.10.10
```

ICMP で到達可能でも、DDS の動作は確認できません。各マシンのターミナルで：

```bash
source /opt/ros/humble/setup.bash
export ROS_DOMAIN_ID=42
export ROS_LOCALHOST_ONLY=0
export RMW_IMPLEMENTATION=rmw_fastrtps_cpp
```

両方に `demo_nodes_cpp` と `rmw_fastrtps_cpp` が必要です。`ros2 pkg prefix demo_nodes_cpp` で確認し、存在しない場合は対応する Humble パッケージを用意してください。

送信側を起動する前に、C を両マシンと同じドメイン、RMW、ネットワークに設定し、システム時刻を使用して通信トピックを記録します：

```bash
mkdir -p build/m06_sessions
ros2 bag record -s sqlite3 -o build/m06_sessions/dds_status_01 /robot1/status
```

記録プログラムはトピックの検出を待ちます。以下のパブリッシャーとリスナーを起動し、記録用のサブスクリプションとメッセージの継続的な受信を確認してください。その後、Ctrl+C で記録プログラムを停止し、`ros2 bag info build/m06_sessions/dds_status_01` でメッセージ数を確認します。今後の2台のロボットを使った作業では、名前空間を明示したセンサーと TF、および同期の記録が必要です。単一ロボット用の補助ツールは、これらのインターフェースを自動的に適合させません。[bag 演習](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)を参照してください。オフラインの幾何学計算自体には bag は不要です。

A が配信します：

```bash
ros2 run demo_nodes_cpp talker --ros-args \
  -r __ns:=/robot1 -r chatter:=status
```

B が受信します：

```bash
ros2 run demo_nodes_cpp listener --ros-args \
  -r __ns:=/robot2 -r chatter:=/robot1/status
```

B に A の文字列が継続的に表示されるはずです。これは通信のみのテストであり、TF やナビゲーションのテストではありません。同じ設定の別のターミナルで：

```bash
ros2 topic info /robot1/status --verbose
ros2 node list
```

環境変数を変更した後も CLI のグラフ結果が更新されない場合は、ローカルの `ros2 daemon` を停止して再試行してください。キャッシュされたグラフ情報と実際の受信を区別してください。

### 6.4.10 オプション：Fast DDS Discovery Server

まず基本的なディスカバリーを完了し、送信側と受信側を停止します。`command -v fastdds` で確認し、このオプションの実験の前に互換性のある CLI をインストールして設定してください。

A で：

```bash
fastdds discovery -i 0 -l 192.168.10.10 -p 11811
```

両方の ROS ノードのターミナルで：

```bash
export ROS_DISCOVERY_SERVER=192.168.10.10:11811
```

送信側と受信側の操作を繰り返します。診断用ターミナルには一貫したディスカバリーと RMW の設定が必要です。グラフ全体の可視性とスーパークライアントの設定は Fast DDS のバージョンに依存します。

ここでは2台のマシン間のネットワーク通信記録があるとは主張していません。ディスカバリーにかかった時間、受信の継続性、再接続時の動作、環境を記録してください。

### 6.4.11 オフライン目標プログラム

[formation_goal.py](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation/code/formation_goal.py) は ROS メッセージを配信せず、ロボットも動かしません：

```bash
# Run from your course repository root / 在课程仓库根目录执行
/usr/bin/python3 docs/M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation/code/formation_goal.py \
  --leader 2 3 1.5707963267948966 --offset -1 0
```

マップの +Y 方向を向くリーダーが `(2,3)` にいる場合、目標はおよそ `(2,2)`、ヨー角は `1.5708 rad` です。ヨー角 `0`、`π/2`、`π`、`−π/2` で繰り返し、ROS の x 軸前方・y 軸左方の規約に従って正負の横方向オフセットをテストします。

## パート D. 未完了の統合と受け入れ

### 6.4.12 2 台のロボットによるシミュレーション計画

1. モデル名、コマンド・オドメトリ・センサーのトピック、およびブリッジをパラメータ化します。
2. 完全な TF 分離方式を用いて、独立した EKF、AMCL、Nav2 を実行します。
3. 共通マップ内で各ロボットの自己位置を再推定し、それぞれ独立してテストします。
4. タイムスタンプ付きのリーダーの姿勢・状態をコーディネーターに送信します。
5. フォロワーの `NavigateToPose` の更新、キャンセル、失敗を検証します。
6. 到達可能性の確認、状態の更新停止を監視するウォッチドッグ、ローカル停止の調停を追加します。
7. その後に初めて、直進・旋回・通路・障害物・切断の各ケースをテストします。

Humble の複数 TurtleBot3 の例は名前空間を説明していますが、その Classic の起動構成は Fortress 上の 2 台の J501 向け実装ではありません。この適応の代わりに、固定名を持つ単一ロボット用の起動構成を 2 つ使用しないでください。

### 6.4.13 記録と実機用の記入欄

| 項目 | 証拠 | 状態 |
| --- | --- | --- |
| オフラインでの目標位置の幾何計算 | コマンドと期待値 | プログラム提供済み |
| マシン間の DDS | 環境・IP・受信ログ | 手順あり、測定待ち |
| TF・共通の自己位置推定 | 2 つの TF ツリーとマップ・初期位置の確認 | 統合待ち |
| 隊形・旋回誤差 | 2 つの軌跡、縦方向・横方向の誤差、遅延 | シミュレーション待ち |
| 通信途絶 | タイムアウト・キャンセル・停止までの時間 | 未実施 |
| 2 台の J501 の画像・動画 | ハードウェア・場所・設定 | 未着手 |

通信・TF アーキテクチャ、幾何計算の確認結果、通信の観測結果を提出してください。実機での隊形走行結果は測定するまで空欄にしてください。単一ロボットによるコーンのデモは、2 台のロボットによる実証にはなりません。

## 参考資料

- [ROS 2 Humble の環境](https://docs.ros.org/en/humble/Tutorials/Beginner-CLI-Tools/Configuring-ROS2-Environment.html)
- [Discovery Server チュートリアル](https://docs.ros.org/en/humble/Tutorials/Advanced/Discovery-Server/Discovery-Server.html)
- [Humble の複数ロボット用ソース](https://github.com/ros-navigation/navigation2/blob/humble/nav2_bringup/launch/cloned_multi_tb3_simulation_launch.py)
- [コースのシャーシパッケージ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_chassis_description/README.md)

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
