---
title: reBot Arm T701 HT ROS 2 SDK
sidebar_label: ROS 2 SDK
toc_max_heading_level: 2
description: Ubuntu 22.04とROS 2 HumbleにT701-HT ROS 2 SDKをインストールし、RViz2と運動学シミュレーションまたはハードウェアのサンプルを使用して、トピック、サービス、軌道アクションを通じてアームを制御します。
keywords:
  - reBot
  - T701 HT
  - ROS 2
  - Humble
  - RViz2
  - QP IK
slug: /rebot_t701_ht_ros2
image: https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png
translation:
  skip: [zh-CN]
last_update:
  date: 12/03/2026
  author: liujunjie
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT ROS 2 SDK

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Welt-liu"
  repo="T701_ROS2_SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT ROS 2 SDK on GitHub"
/>

T701-HT ROS 2 SDKは、関節制御、多点軌道、QP逆運動学、グリッパー制御、原点復帰、ダンピングブレーキを提供します。まずロボットを接続せずにRViz2とサンプルを使用し、その後ハードウェアに切り替えて、独自のROS 2ノードからコマンドを送信できます。

[SDKリポジトリ](https://github.com/Welt-liu/T701_ROS2_SDK)には、ソースコード、モデル、依存パッケージのwheelファイル、中国語と英語のREADMEが含まれています。このページのすべてのコマンドは、`start.sh`を含む**`T701_ROS2_SDK`のルートディレクトリ**から実行してください。

:::note[Python SDKとは別にインストール]

この章ではシステムのPython 3.10とSDKの`.venv`を使用します。クイックスタートの`t701-ht` Conda環境を有効にする必要はありません。1つの通信ボードに対して同時に実行するSDKは1つだけにしてください。既存の[Pinocchio](https://wiki.seeedstudio.com/ja/rebot_t701_ht_pinocchio/)と[VR遠隔操作](https://wiki.seeedstudio.com/ja/rebot_t701_ht_vr/)のページでは、Python SDKのサンプルを説明しています。このROS 2パッケージには、VR入力レシーバー、MoveIt、`ros2_control`プラグイン、Gazebo物理シミュレーションは含まれていません。

:::

<section className="section-card">

## インストールとビルド

### システムの依存パッケージをインストールする

| 環境項目 | 要件 |
| --- | --- |
| オペレーティングシステム | Ubuntu 22.04 |
| ROSバージョン | ROS 2 Humble |
| Python | システムのPython 3.10とSDKの`.venv` |
| プロセッサアーキテクチャ | Linux x86_64またはARM64 |
| モデルおよび数値計算ライブラリ | aptからインストールするPinocchioとFCL、およびNumPy 1.x。シミュレーションとハードウェアの両方に必要 |

[ROS 2 Humbleの公式インストール手順](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html)に従ってROSリポジトリを設定し、依存パッケージをインストールします：

```bash
sudo apt update
sudo apt install python3-venv python3-pip python3-pytest \
  python3-colcon-common-extensions python3-numpy python3-scipy python3-yaml \
  python3-jinja2 python3-joblib \
  ros-humble-desktop ros-humble-control-msgs ros-humble-diagnostic-msgs \
  ros-humble-pinocchio ros-humble-hpp-fcl
```

PinocchioとFCLは、運動学、重力計算、メッシュの衝突チェックを提供します。シミュレーションとハードウェアの両方で必要です。Python SDKのConda環境を再利用するのではなく、ここで説明するaptのモデルライブラリとNumPy 1.xを使用してください。

### SDKを入手する

```bash
git clone https://github.com/Welt-liu/T701_ROS2_SDK.git
cd T701_ROS2_SDK
```

### 環境を作成してビルドする

```bash
python3.10 -m venv --system-site-packages .venv
.venv/bin/python -m pip install \
  'numpy>=1.23,<2' 'scipy>=1.9,<2' 'PyYAML>=6,<7' 'osqp>=1,<2' pytest
./build.sh
```

`build.sh`と`start.sh`はROS 2 Humbleとこのワークスペースを読み込みます。初期設定後は、日常の操作に`start.sh`を使用してください。ディレクトリを移動したり別のコンピューターにコピーしたりした場合は、`.venv`を再作成して再ビルドしてください。シミュレーションにはモーターSDKは不要です。インストール方法については、下の**ハードウェアを接続**タブを参照してください。

</section>

<section className="section-card">

## 実行モードを選択する

| 比較項目 | シミュレーション `sim` | ハードウェア `real` |
| --- | --- | --- |
| ロボットの接続 | ロボットや通信ボードは不要 | ロボットの電源を入れ、通信ボードを接続 |
| モーターSDK | 不要 | コンピューターのアーキテクチャに対応するwheelをインストール |
| 起動時の動作 | 自動的に有効 | デフォルトでは無効。有効にする前にフィードバックを確認 |
| デフォルトの通信ドメイン | `20` | `21` |

2つのターミナルを開きます。**ターミナルAでドライバーを実行したままにし、ターミナルBでサンプルを実行します**。両方のターミナルでSDKのルートディレクトリに移動し、同じ`sim`または`real`プレフィックスを使用してください。必要なサンプルを選び、1つずつ実行します。

<Tabs defaultValue="sim" groupId="t701-ros2-mode">
<TabItem value="sim" label="シミュレーションとRViz2">

ロボットの接続は不要です。シミュレーションでは、モデルの表示とROSインターフェースの練習のために、コマンドに基づいて関節状態を更新します。動力学、接触、重力による落下はシミュレートしません。

### ターミナルA：シミュレーションを開始する

```bash
./start.sh sim arms:=dual
```

このターミナルは実行したままにしてください。RViz2のFixed Frameを`base_link`に設定します。サンプルの実行中にモデルが更新されます。片方のアームを使用するには、現在のドライバーを終了し、`arms:=dual`を`arms:=left`または`arms:=right`に置き換えます。

両腕シミュレーションでは、指の動きを表示するためにデフォルトで`T701-HT-gripper.urdf`を使用します。片腕シミュレーションではデフォルトで元のモデルを使用します。可動指を有効にするには、`./start.sh sim arms:=left gripper_model:=true`のように`gripper_model:=true`を追加します。元のモデルを選択するには`gripper_model:=false`を使用します。

### ターミナルB：状態を読み取る

```bash
./start.sh sim demo --mode state --duration 5
```

関節の位置、速度、トルク、および左側のツール姿勢を1回読み取ります：

```bash
./start.sh sim topic echo /t701_ht/motor_states --once
./start.sh sim topic echo /t701_ht/left_tool_pose --once
```

### ターミナルB：動作サンプルを実行する

| サンプル | 期待される動作 | パラメーターとアームの選択 |
| --- | --- | --- |
| 関節動作 | 選択した各アームのJ1が現在位置から往復する | 振幅`0.10 rad`、所要時間`5 s` |
| 多点軌道 | 現在位置から4つの小さな軌道区間を実行する | 動作時間`8 s` |
| QP逆運動学 | 現在の姿勢から近くのツール目標を生成して解き、実測値で到達を確認する | サンプルは左腕を使用。ドライバーで右腕または両腕を選択した場合は`--side right`を使用 |
| グリッパー制御 | グリッパーモーターの目標値を設定し、可動指モデルがRViz2で開閉を表示する | 左側の目標値は`0.4 rad`、デフォルトの観察時間は`5 s`。右側のグリッパーには`--side right`を使用 |

以下の各コマンドブロックは、それぞれ1つのサンプルを実行します。

**関節動作**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode joint --duration 5 --amplitude 0.10
```

**多点軌道**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode trajectory --duration 8 --amplitude 0.10
```

**QP逆運動学**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode ik --side left
```

**グリッパー制御**

:::info[指の可視化とシミュレーションの範囲]

両腕シミュレーションでは、デフォルトでRViz2に指の動きが表示されます。指の関節位置は`/joint_states`でも取得できます。表示では、グリッパーモーターの角度`0–2.2 rad`を各指の移動量`0–50 mm`に線形に対応付けます。全開の表示には`--gripper 2.2`を使用してください。4本の可動指は表示専用で、衝突チェックの対象外です。シミュレーションでは接触や把持をモデル化しないため、実際の把持性能を検証することはできません。

:::

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode gripper --side left --gripper 0.4
```

グリッパーのサンプルは、原点復帰を要求する前にデフォルトで5秒間状態を観察します。観察時間を変更するには`--duration`を使用してください。これらの動作サンプルは、ドライバーで選択した各アームの7つの関節とグリッパーをゼロ位置に戻し、その後ダンピングブレーキをかけます。新しいサンプルを実行するたびに制御を有効にしてください。関節動作と軌道の`--duration`の値には、最後の原点復帰時間は含まれません。

### ターミナルB：原点復帰と停止

個別にゼロ位置への復帰を要求するには：

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode home
```

シミュレーションの動作を直ちに停止し、制御を無効にするには：

```bash
./start.sh sim demo --mode stop
```

</TabItem>
<TabItem value="real" label="ハードウェアを接続">

[クイックスタート](https://wiki.seeedstudio.com/ja/rebot_t701_ht_getting_started/)に従ってロボットを組み立て、電源を入れ、ゼロ位置を確認してください。この章では、別のROS 2 SDKディレクトリと設定を使用します。

:::warning[初めてハードウェアを動作させる場合]

ロボットを固定し、搭載物を取り外して、可動範囲とゼロ位置への復帰経路に障害物がないようにしてください。片方のアームから始め、動作を監視してください。ドライバーの起動後、動作を有効にする前にフィードバックを確認してください。

:::

### モーターSDKをインストールする

コンピューターのアーキテクチャに対応するコマンドを1つ選択してください。インストールは1回だけ行います。

Linux x86_64、Python 3.10：

```bash
.venv/bin/python -m pip install hardware_wheels/hightorque_robot-1.2.0-cp310-cp310-linux_x86_64.whl
```

Linux ARM64、Python 3.10：

```bash
.venv/bin/python -m pip install hardware_wheels/hightorque_robot-1.0.0-cp310-cp310-linux_aarch64.whl
```

### 配線とシリアルポートを確認する

| 接続先 | ポート |
| --- | --- |
| 左腕 | 通信ボードのCAN1 |
| 右腕 | 通信ボードのCAN2 |
| コンピューター | 通信ボードへのUSB接続 |

ボードのUSB識別情報を確認し、`src/t701_ht_description/config/serial_binding.yaml`の`board_serial`に実際のシリアル番号を設定します。ドライバーはボードの識別情報に基づいてポートを特定するため、ACMの列挙順が変わっても手動で設定を変更する必要はありません。

```bash
ls -l /dev/serial/by-id/
ls -l /dev/ttyACM*
id -nG
```

ユーザーが`dialout`グループに所属していない場合は、次のコマンドを実行し、デスクトップからログアウトして再度ログインしてください：

```bash
sudo usermod -aG dialout "$USER"
```

### ターミナルA：ハードウェアドライバーを起動する

初回の実行には左腕を使用します：

```bash
./start.sh real arms:=left
```

右腕には`arms:=right`、両腕には`arms:=dual`を使用します。アームの選択を変更する前に、現在のドライバーを終了してください。起動時はデフォルトで動作を無効にした状態でフィードバックを読み取ります。ターミナルAは実行したままにしてください。

ハードウェアではデフォルトで`T701-HT-gripper.urdf`を使用します。RViz2は、未校正の表示用マッピングを使用してグリッパーモーターのフィードバックから指の移動量を推定します。これは実際の開口幅の測定値ではありません。元のモデルを選択するには、起動コマンドに`gripper_model:=false`を追加してください。

### ターミナル B：フィードバックを確認

```bash
./start.sh real demo --mode state --duration 5
./start.sh real topic echo /t701_ht/motor_states --once
./start.sh real topic echo /diagnostics --once
```

動作例を実行する前に、選択したアームの関節フィードバックと診断情報を確認してください。以下のグリッパーの例を使用して、実機のグリッパーの応答を確認してください。

### ターミナル B：動作例を実行

| 例 | 期待される動作 | パラメーターとアームの選択 |
| --- | --- | --- |
| 関節動作 | 選択した各アームの J1 が現在位置から往復する | `5 s` にわたり振幅 `0.10 rad` |
| 多点軌道 | 現在位置から小さな軌道区間を4つ実行する | 動作時間 `8 s` |
| QP 逆運動学 | 現在の姿勢から近傍のツール目標を生成して解き、実測値で到達を確認する | この例では左アームを使用します。ドライバーで右アームまたは両アームを選択している場合は `--side right` を使用します |
| グリッパー制御 | グリッパーモーターの目標値を設定し、応答を確認する | デフォルトでは左側の目標値は `0.4 rad`、観察時間は `5 s` です。右グリッパーには `--side right` を使用します |

以下の各コマンドブロックは、それぞれ1つの例を実行します。

**関節動作**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode joint --duration 5 --amplitude 0.10
```

**多点軌道**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode trajectory --duration 8 --amplitude 0.10
```

**QP 逆運動学**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode ik --side left
```

**グリッパー制御**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode gripper --side left --gripper 0.4
```

これらの動作例は完了時に、ドライバーで選択されたすべてのアームの関節とグリッパーをゼロ位置に戻し、ダンピングブレーキをかけます。新しい例を実行するたびに、制御を再度有効にしてください。関節動作と軌道動作の時間には原点復帰は含まれません。

### ターミナル B：原点復帰と停止

別途ゼロ位置への復帰を要求するには：

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode home
```

原点復帰経路をたどらずに、モーターのダンピングブレーキを直ちに要求して制御を無効にするには：

```bash
./start.sh real demo --mode stop
```

</TabItem>
</Tabs>

| パラメーター | 用途 | 範囲または動作 |
| --- | --- | --- |
| `arms` | ドライバー起動時に、関節動作、多点軌道、原点復帰に使用するアームを選択 | `left`、`right`、または `dual` |
| `--side` | IK またはグリッパーの側を選択 | `left` または `right`。ドライバーがその側を起動している必要があります |
| `--amplitude` | 関節動作と軌道動作の例の振幅 | `(0, 0.20]` rad |
| `--gripper` | グリッパーモーターの目標角度 | `[-0.2, 2.2]` rad |
| `--duration` | 関節動作と軌道動作の時間、または状態とグリッパーの観察時間 | 関節動作と軌道動作の時間には最後の原点復帰は含まれません。IK はこの時間ではなく到達確認に基づいて終了します |

両腕モードでは、右側の J1 の符号を反転して両アームを同時に動かします。IK の例の実行中、もう一方のアームは現在位置を保持します。

</section>

<section className="section-card">

## RViz2 とヘッドレス操作

<div className="image-frame">

![RViz2 における T701-HT ROS 2 SDK のモデルと座標フレーム](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png)

</div>

| RViz2 の設定 | 値または操作 | 用途 |
| --- | --- | --- |
| Fixed Frame | `base_link` | ロボットのベースを表示の基準フレームとして使用 |
| TF | 有効化 | 座標フレームを表示 |
| RobotModel → Collision Enabled | 有効化 | 衝突メッシュを表示 |

ハードウェアモードでは実測された関節フィードバックを使用し、シミュレーションではシミュレートされた関節状態を使用します。

グラフィカルデスクトップのないコンピューターでは、ターミナル A で RViz2 を使用せずにドライバーを起動します：

```bash
./start.sh sim arms:=dual rviz:=false
```

ハードウェアの場合は `./start.sh real arms:=left rviz:=false` を使用します。ドライバーがすでに実行されている状態で、別のターミナルから RViz2 を個別に起動します：

```bash
./start.sh sim run rviz2 rviz2 -d src/t701_ht_ros2/config/t701_ht.rviz
```

ハードウェアには `real` プレフィックスを使用します。GLX/OpenGL が失敗した場合は、元のドライバーを終了し、`T701_HT_SOFTWARE_RENDERING=1 ./start.sh sim` または対応する `real` コマンドで再起動してください。

ドライバーと RViz2 を別々のコンピューターで実行する場合は、両方で同じ SDK モードと通信ドメインを使用してください。起動前に `export ROS_LOCALHOST_ONLY=0` を設定し、LAN 上の DDS 通信を許可してください。ドライバーは1つだけ起動してください。

</section>

<section className="section-card">

## ROS 2 プログラムを接続する

### 共通インターフェース

| インターフェース | メッセージ型 | 用途 |
| --- | --- | --- |
| `/joint_states` | `sensor_msgs/msg/JointState` | TF と RViz2 用の URDF 座標系での状態 |
| `/t701_ht/motor_states` | `sensor_msgs/msg/JointState` | モーター座標系での関節位置、速度、トルク |
| `/t701_ht/joint_command` | `sensor_msgs/msg/JointState` | 選択したアームの全関節の目標値 |
| `/t701_ht/follow_joint_trajectory` | `control_msgs/action/FollowJointTrajectory` | 多点軌道、フィードバック、結果、キャンセル |
| `/t701_ht/left_tool_pose`, `/t701_ht/right_tool_pose` | `geometry_msgs/msg/PoseStamped` | 実測されたツール姿勢 |
| `/t701_ht/left_target_pose`, `/t701_ht/right_target_pose` | `geometry_msgs/msg/PoseStamped` | QP のツール目標 |
| `/t701_ht/left_gripper`, `/t701_ht/right_gripper` | `std_msgs/msg/Float64` | グリッパーモーターの目標角度 |
| `/t701_ht/home`, `/t701_ht/stop` | `std_srvs/srv/Trigger` | 原点復帰または即時ダンピングブレーキを要求 |
| `/t701_ht/set_enabled` | `std_srvs/srv/SetBool` | 動作を有効または無効にする |
| `/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` | モード、有効状態、実行中の目標、エラー |

片腕モードでは、選択した側のツールとグリッパーのインターフェースのみが作成されます。モーターの位置、速度、トルクにはそれぞれ rad、rad/s、N·m を使用し、ツールの位置にはメートルを使用します。

:::note[モーター座標とモデル座標]

関節コマンドには `left_joint1` から `left_joint7` および `right_joint1` から `right_joint7` を使用します。`/joint_states` では `A_l_joint1_link` などの URDF 名を使用し、軸の符号はすでに変換されています。そのままモーターコマンドとして送信しないでください。各関節コマンドには、ドライバーで選択されたすべての関節を含める必要があります。両腕モードでは14関節です。

:::

### 関節目標を送信する

この例には**左アームのシミュレーションドライバー**が必要です。現在のドライバーを終了し、ターミナル A で次を実行します：

```bash
./start.sh sim arms:=left
```

ターミナル B から7軸の目標値を送信します。デフォルトの滑らかな遷移時間は2秒です：

```bash
./start.sh sim demo --mode enable
./start.sh sim topic pub --once /t701_ht/joint_command sensor_msgs/msg/JointState \
  '{name: [left_joint1, left_joint2, left_joint3, left_joint4, left_joint5, left_joint6, left_joint7], position: [0.10, 0, 0, 0, 0, 0, 0]}'
```

トピックに直接送信した目標と軌道アクションは、完了後も終点を保持します。ゼロ位置に戻すには `./start.sh sim demo --mode home` を実行してください。両腕、軌道アクション、QP 姿勢メッセージの完全な例については、[SDK README の標準 ROS コマンド](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README_EN.md)を参照してください。

姿勢目標は `base_link` で表され、正規化されたクォータニオンは x、y、z、w の順です。同時に実行できる動作タスクは1つだけです。このインターフェースは、高頻度で連続する遠隔操作の目標値を直接受信するためのものではありません。

</section>

<section className="section-card">

## 起動パラメーターとシャットダウン

| パラメーター | デフォルト | 説明 |
| --- | --- | --- |
| `arms` | `dual` | `left`、`right`、または `dual` |
| `gripper_model` | `auto` | ハードウェアと両腕シミュレーションではデフォルトで可動式の指を使用します。`true` で明示的に有効にし、`false` で元のモデルを選択します |
| `gravity_model` | `auto` | ハードウェアの重力フィードフォワードはデフォルトで制御モデルに従います。上書きするには `standard` または `gripper` を明示的に選択します |
| `rviz` | `true` | RViz2 を起動 |
| `state_rate` | `50.0` | 制御と状態の配信レート。5～100 Hz |
| `enable_on_start` | `false` | ハードウェアの起動時に動作を有効化。シミュレーションでは自動的に有効になります |

パラメーターを変更した後はドライバーを再起動してください。引数なしで `./start.sh` を実行するとシミュレーションが起動し、各例はドライバーのモードを確認します。

| モード | デフォルトの通信ドメイン | カスタマイズ用の環境変数 |
| --- | --- | --- |
| シミュレーション | `20` | `T701_HT_SIM_DOMAIN_ID` |
| ハードウェア | `21` | `T701_HT_REAL_DOMAIN_ID` |

複数のロボットを使用する場合は、関連するターミナルで環境変数に一致する値を設定してください。シミュレーションとハードウェアの値は異なる必要があり、0～232 の範囲にしてください。

| トリガー | ドライバーの動作 | 注意事項 |
| --- | --- | --- |
| 関節、軌道、IK、またはグリッパーの例が完了 | 原点に戻り、ダンピングブレーキをかけてから動作を無効化 | 次の動作の前に再度有効化 |
| ターミナル B で最初の Ctrl+C | 現在の動作を終了して原点に戻るよう要求 | シャットダウン処理が完了するまでターミナル A を実行したままにする |
| ターミナル A で Ctrl+C | 条件が許す場合、終了前に原点に戻ってブレーキをかける | 制御が有効で、フィードバックが有効であり、原点復帰経路が確認されている必要があります |
| 2回目の割り込み | ダンピングブレーキを直ちに要求 | 原点復帰の待機を中止 |
| 明示的な停止または無効化 | ダンピングブレーキを直ちに要求 | 原点復帰経路をたどらない |
| 軌道のキャンセル | 元の軌道を終了し、原点復帰を要求 | 実際の状態から原点復帰の完了を確認 |

原点復帰サービスの応答 `success: true` は、要求が受け付けられたことを意味します。`/diagnostics` で対応するタスクの `home_phase=complete` を確認するか、`demo --mode home` を使用して結果を待ってください。明示的な停止でも同じ状態になるため、`mode=braked` だけでは原点復帰の成功を確認できません。

ダンピングブレーキを送信する前に、ドライバーは各アーム関節の位置誤差が最大 `0.040 rad`、速度の絶対値が最大 `0.080 rad/s` であり、グリッパーが目標位置に到達していることを確認します。ブレーキコマンドの送信に成功すると、原点復帰が完了し、動作が無効になります。送信に失敗すると、原点復帰の失敗が報告されます。各関節の目標値、測定角度、誤差、速度は `/diagnostics` で確認できます。ダンピングモードでは、関節が重力によって動く場合があります。

デフォルトの形状チェックでは、選択したアームの自己衝突、胴体との衝突、および両腕モードでのアーム間の衝突を確認します。グリッパーモデルを使用する場合、チェック対象は胴体、アーム、手首のハウジングで、4本の可動フィンガーは除外されます。片腕モードでは、もう一方のアームはチェックされません。ケーブルや外部の障害物もチェック対象外であり、離散的なメッシュチェックは実測された停止距離を表すものではありません。フィードバックが無効な場合、原点復帰経路が拒否された場合、またはゼロ位置に到達できなかった場合は、原点復帰の成功を報告せず、エラーを報告してブレーキを試みます。

</section>

<section className="section-card">

## トラブルシューティング

| 症状 | 対処方法 |
| --- | --- |
| `ros2` または `rclpy` が見つからない | ROS 2 Humble のインストールを確認し、この章のシステム Python 3.10 環境を使用して再ビルドします |
| NumPy または Python 拡張機能のインポートエラー | NumPy 1.x を使用し、Conda を ROS のネイティブライブラリから分離して、SDK のルートに `.venv` を再作成します |
| `control is disabled` | ターミナル B で同じモードを使用して `demo --mode enable` を実行します。原点復帰とブレーキを行う各サンプルの実行後に、再度有効にします |
| ドライバーが見つからない、またはサンプルでモードの不一致が報告される | ターミナル A を実行したままにし、両方のターミナルで `sim` / `real` プレフィックスと通信ドメインを一致させます |
| モーター SDK、シリアルポート、または USB 識別情報のエラー | 使用するアーキテクチャに対応する wheel をインストールし、配線、`board_serial`、および `dialout` の権限を確認します |
| RViz2 にモデルが表示されない、または TF エラーが報告される | `/joint_states` と `/robot_description` を確認し、Fixed Frame に `base_link` を使用します |
| 軌道が拒否される、または QP が収束しない | 関節名、関節の総数、タイミング、制限値、姿勢の座標フレーム、および診断情報を確認します。このページの小規模なサンプルから始めてください |

</section>

</div>
