---
description: ROS 2 を公式サポートする6自由度ロボットアーム、reBot Arm B601-RS をセットアップします。SocketCAN を設定し、RViz でアームを可視化して、MoveIt 2 で動作を計画します。
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
title: reBot Arm B601-RS の ROS 2 統合
keywords:
  - reBot Arm
  - B601-RS
  - ROS 2
  - Humble
  - Jazzy
  - SocketCAN
  - RViz
  - MoveIt 2
  - ロボットアーム
  - ロボティクス
slug: /rebot_arm_b601_rs_ros2_integration
last_update:
  date: 2026-06-10
  author: YinHaizhou
translation:
  skip: [zh-CN]
createdAt: '2026-06-10'
updatedAt: '2026-11-19'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_rs_ros2_integration/
---
import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import TabItem from '@theme/TabItem';
import Ros2GuideTabs from '@site/src/components/robotics/Ros2GuideTabs';


<div className="rebot-page">

<p className="eyebrow">reBot Arm / 制御と動作計画</p>

# reBot Arm B601-RS の ROS 2 統合

<figure className="image-frame">
  <img width={5507} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
</figure>

<div className="text--center margin-vert--md">

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>
</div>

<p className="text--center">
    <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2/blob/main/src/rebotarmcontroller/package.xml">
        <img src="https://img.shields.io/badge/rebotarmcontroller-Apache%202.0-blue.svg" alt="rebotarmcontroller package license: Apache-2.0" />
    </a>
    <img src="https://img.shields.io/badge/ROS2-Humble | Jazzy-blue.svg" alt="ROS2 Humble | Jazzy" />
    <img src="https://img.shields.io/badge/Python-3.10%2B-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Version-v0.3.0-brightgreen.svg" alt="Version v0.3.0" />
    <img src="https://img.shields.io/badge/Platform-Ubuntu%2022.04+-orange.svg" alt="Platform" />
</p>

<p className="text--center">
  <strong>ROS 2 制御 · SocketCAN · RViz による可視化 · MoveIt 2 サポート · 重力補償</strong>
</p>

reBot Arm B601-RS は、定格可搬重量 2.5 kg、繰り返し精度 ±0.1 mm、リーチ 754 mm のオープンソース6自由度ロボットアームです。Seeed Studio の公式 ROS 2 パッケージにより、すぐに使える ROS 2 インターフェース、Pinocchio ベースの運動学、重力補償、MoveIt 2 統合が提供されます。これによりセットアップ時間が短縮され、シミュレーションから把持や軌道計画などの実環境での作業へ移行しやすくなります。

このガイドでは、SocketCAN を介したアームの接続、RViz での可視化、シミュレーションおよび実機での MoveIt 2 を使った動作計画を順に説明します。

:::note
このチュートリアルでは、`Ubuntu 24.04 + ROS2 Jazzy` を主な参照環境として使用します。ROS2 Humble / Ubuntu 22.04 でも同じ手順に従うことができます。
:::

<nav className="rebot-step-flow soarm-learning-path" aria-label="From hardware setup to motion planning">
<div className="soarm-pino-step-header">ハードウェアのセットアップから動作計画まで</div>

<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4><a href="#specifications">アームの仕様を確認する</a></h4>
    <p className="rebot-step-label">準備</p>
    <p>B601-RS の可搬重量、リーチ、部品リストを確認します。</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4><a href="#wiring">アームを接続する</a></h4>
    <p className="rebot-step-label">ハードウェア</p>
    <p>配線図に従って電源と CAN 通信を接続します。</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4><a href="#installation-steps">ROS 2 ワークスペースをビルドする</a></h4>
    <p className="rebot-step-label">環境</p>
    <p>依存関係をインストールし、ROS 2 パッケージをクローンして、ワークスペースをビルドします。</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4><a href="#quick-start">ROS 2 ノードを起動する</a></h4>
    <p className="rebot-step-label">起動</p>
    <p>システム全体、RViz による可視化、または制御ノードのみを選択します。</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4><a href="#basic-control-examples">アームとグリッパーを制御する</a></h4>
    <p className="rebot-step-label">制御</p>
    <p>アームの状態を読み取り、関節の目標値を送信し、グリッパーを開閉します。</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4><a href="#moveit-2">MoveIt 2 で動作を計画する</a></h4>
    <p className="rebot-step-label">動作計画</p>
    <p>RViz で軌道を計画し、アームで実行する前にシミュレーションで試します。</p>
  </div>
</section>

</nav>

<figure className="image-frame">
  <img width={848} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/ros2/MoveIt2_RS.gif" alt="reBot Arm B601-RS MoveIt 2 demo" />
  <figcaption>MoveIt 2 · RViz での動作計画と実機アームでの実行</figcaption>
</figure>

## プロジェクトの特徴

- **アームとグリッパー向けの ROS 2 インターフェース**

  Seeed Studio の ROS 2 ワークスペースは reBot Arm Python SDK をラップし、ROS 2 のトピック、サービス、アクションを通じて関節状態、アームの状態、軌道実行、グリッパー制御を提供します。利用可能なインターフェースについては、[共通 API](#共通-API) を参照してください。
- **運動学と重力補償**

  ワークスペースをビルドすると、ROS 2 統合により、reBot Arm SDK を通じて順運動学、逆運動学、軌道計画、重力補償が提供されます。
- **MoveIt 2 統合**

  まず [MoveIt 2 シミュレーション](#シミュレーションで-MoveIt-を使用する)で RViz の動作計画を試します。実機アームを接続したら、[ハードウェアのセットアップ](#reBotArm-ハードウェアで-MoveIt-を使用する)を使用して、ROS 2 ハードウェア制御ノードを通じて軌道を実行します。

## 仕様

reBot Arm B601-RS は、アームに6自由度（6 DoF）を備え、グリッパーは個別に制御されます。[公式 ROS 2 ワークスペース](https://github.com/Seeed-Projects/reBotArmController_ROS2)には、B601-RS のロボットモデル（URDF/Xacro）、ハードウェア制御ノード、MoveIt 2 の設定が含まれています。実機アームを制御するには、対応する Ubuntu ホストでワークスペースをビルドし、SocketCAN 経由で接続します。

[reBot Arm B601-RS 組み立て済みキットを見る](https://www.seeedstudio.com/reBot-Arm-B601-RS-Assembled-Kit-with-Gripper-p-6865.html)

| 項目 | 仕様 |
|---|---|
| ロボットアームのモデル | reBot Arm B601-RS |
| 自由度 | 6自由度 + 独立したグリッパー |
| ROS 2 サポート | ハードウェア制御、URDF/Xacro、RViz、MoveIt 2 向けの公式 ROS 2 パッケージ |
| 定格可搬重量 | 2.5 kg |
| 繰り返し精度 | ±0.1 mm |
| 最大リーチ | 754 mm |
| 通信 | CAN |
| デフォルトの CAN チャンネル | `can0` |
| デフォルトのアーム制御モード | `mit` |
| 推奨システム | Ubuntu 24.04 + ROS2 Jazzy + Python 3.12 |
| 参照システム | Ubuntu 22.04 + ROS2 Humble + Python 3.10 |

## 部品表（BOM）

| 機器 | 数量 | 入手方法 |
|---|---|---|
| グリッパー付き reBot Arm B601-RS | 1 | B601-RS 組み立て済みキットに付属。 |
| CAN アダプター | 1 | 選択したキットの部品リストでアダプターを確認してください。 |
| 通信ケーブル | 1 | 使用する CAN アダプターのケーブル要件を確認してください。 |
| 48 V、12.5 A 電源 | 1 | 組み立て済みキットとは別売りです。選択したセットに含まれているか確認してください。 |
| G クランプ | 1 | 組み立て済みキットとは別売りです。選択したセットに含まれているか確認してください。 |
| Ubuntu ホスト PC | 1 | ユーザーが用意。 |

この表は、チュートリアルで使用する機器の一覧です。アームに付属する品目はキットによって異なります。パッケージの内容と必要なアクセサリーについては、[製品ページ](https://www.seeedstudio.com/reBot-Arm-B601-RS-Assembled-Kit-with-Gripper-p-6865.html)を確認してください。

## 配線

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

CAN アダプターをロボットアームの CAN バスに接続します。

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

グリッパーのモーターを同じ CAN バスに接続します。

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

ロボットアームの電源を入れ、CAN アダプターをホストに接続します。

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

ホストが CAN インターフェースを認識していることを確認します：

```bash
ip -br link
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
<div className="rebot-step-content">

CAN インターフェースを有効にします：

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
ip -details link show can0
```

</div>
</section>

</div>

## 環境要件

| 項目 | 推奨要件 |
|---|---|
| オペレーティングシステム | Ubuntu 24.04。Ubuntu 22.04 も参考環境として使用可能 |
| ROS2 | Jazzy。Humble も参考環境として使用可能 |
| Python | システムの Python。通常、Jazzy は 3.12、Humble は 3.10 を使用 |

## インストール手順

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">0</span>
<div className="rebot-step-content">

### ステップ 0. ロボットアームの基本準備を完了する

ROS2 統合を始める前に、組み立て、モーター ID の設定、ゼロ位置の初期化などの基本準備を含む [reBot Arm B601-RS クイックスタート](https://wiki.seeedstudio.com/ja/rebot_b601_rs_getting_started/)を完了してください。

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

### ステップ 1. Ubuntu システムに対応する ROS2 バージョンをインストールする

Seeed Studio Wiki の ROS2 インストールガイドまたは ROS2 の公式ドキュメントを参照してください：

- [ROS2 Jazzy の Ubuntu へのインストール](https://docs.ros.org/en/jazzy/Installation/Ubuntu-Install-Debs.html)
- [ROS2 Humble の Ubuntu へのインストール](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html)
- [Seeed Studio Wiki の ROS2 Humble インストールガイド](https://wiki.seeedstudio.com/ja/install_ros2_humble/)

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

### ステップ 2. ビルドツールと ROS の依存パッケージをインストールする

colcon、pip、Git、およびこのワークスペースに必要な ROS パッケージをインストールします。以下のコマンドは、現在のターミナルの `ROS_DISTRO` の値を使用します：

```bash
sudo apt update
sudo apt install -y python3-colcon-common-extensions python3-pip git
sudo apt install -y \
  ros-${ROS_DISTRO}-control-msgs \
  ros-${ROS_DISTRO}-trajectory-msgs \
  ros-${ROS_DISTRO}-tf-transformations \
  ros-${ROS_DISTRO}-robot-state-publisher \
  ros-${ROS_DISTRO}-rviz2 \
  ros-${ROS_DISTRO}-pinocchio
```

インストール後に確認します：

```bash
source /opt/ros/${ROS_DISTRO}/setup.bash
python3 -c "import pinocchio; print('pinocchio', pinocchio.__version__)"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

### ステップ 3. コードリポジトリをクローンする

このチュートリアルでは、ワークスペースディレクトリとして `~/rebotarm_ros2` を使用し、公式の Seeed-Projects リポジトリを使用します：

```bash
cd ~
git clone https://github.com/Seeed-Projects/reBotArmController_ROS2.git rebotarm_ros2
cd ~/rebotarm_ros2
```

別のディレクトリにクローンした場合は、以下のすべての `~/rebotarm_ros2` をその絶対パスに置き換えてください。`third_party`、`src`、`install` などの相対パスは、ワークスペースのルートからの相対パスです。

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

### ステップ 4. motorbridge をインストールする

公式の PyPI ソースから `motorbridge` をインストールします：

```bash
python3 -m pip install --user --break-system-packages --index-url https://pypi.org/simple motorbridge
```

Ubuntu 22.04 / ROS2 Humble を使用している場合、通常は `--break-system-packages` を省略できます：

```bash
python3 -m pip install --user --index-url https://pypi.org/simple motorbridge
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
<div className="rebot-step-content">

### ステップ 5. 低レベル SDK を取得する

```bash
cd ~/rebotarm_ros2
mkdir -p third_party
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git third_party/reBotArm_control_py
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">6</span>
<div className="rebot-step-content">

### ステップ 6. ワークスペースをビルドする

:::note コードのバージョン
ここで説明するステータスのハートビート、重力補償の終了検出、および矩形軌跡は、[ROS2 コントローラーの PR #7](https://github.com/Seeed-Projects/reBotArmController_ROS2/pull/7) に対応しています。これらの機能を使用する前に、チェックアウトしたコードにこれらの変更が含まれていることを確認し、制御ノードを再ビルドして再起動してください。
:::

```bash
cd ~/rebotarm_ros2
source /opt/ros/${ROS_DISTRO}/setup.bash
colcon build --symlink-install
source install/setup.bash
```

実行可能なエントリを確認します：

```bash
ros2 pkg executables rebotarmcontroller
```

少なくとも以下のエントリが表示されます：

```text
rebotarmcontroller reBotArmController
rebotarmcontroller GravityCompensation
rebotarmcontroller GripperControl
rebotarmcontroller MoveTo
rebotarmcontroller MoveToPose
```

</div>
</section>

</div>

## クイックスタート

:::caution
ロボットアームを使用する前に、以下の点に注意してください：**ロボットアームのコントローラーは自由度が高くなっています。コントローラーを有効にする前、またはアームの電源を入れる前に、作業範囲内に人や障害物がないことを確認してください。事故を防ぐため、すべての動作コマンドを慎重に確認してください。危険な操作は固く禁じられており、その結果については使用者が責任を負います。**
:::

新しいターミナルを開くたびに、ワークスペースに移動し、ROS2 とワークスペースの両方の環境を source で読み込んでください。以下のコマンドでは `/opt/ros/jazzy/setup.bash` を使用します。ROS2 Humble の場合は、代わりに `/opt/ros/humble/setup.bash` を使用してください。

以下の起動方法から 1 つを選択してください。同じアームに対して起動するドライバーは 1 つだけにしてください。

<Ros2GuideTabs defaultValue="full" anchors={{ full: ['start-the-full-system'], rviz: ['start-rviz-visualization'], driver: ['start-only-the-control-node'] }}>

<TabItem value="full" label="システム全体">

### システム全体を起動する

まず、CAN インターフェースが起動していることを確認します：

```bash
ip -details link show can0
```

システム全体の起動では、以下が起動します：

- `reBotArmController` 制御ノード
- `robot_state_publisher`
- オプションの RViz

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0
```

B601-RS のみを長期間使用する場合は、`src/rebotarm_bringup/config/rebotarm_hardware.yaml` の `default_model` を手動で `rs` に変更できます。その後は `model:=rs` を省略し、実際の CAN チャンネルパラメーターのみを指定できます：

```bash
ros2 launch rebotarm_bringup bringup.launch.py channel:=can0
```

</TabItem>

<TabItem value="rviz" label="RViz を使用">

### RViz による可視化を開始する

```bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0 use_rviz:=true
```

RViz でモデルが小さすぎる場合は、左側の `Views` パネルで表示を調整します：

- `Target Frame` を `base_link` に設定する
- ビューの種類を `Move Camera` に変更する
- `Distance` を調整する（例：`1.0` または `1.5`）
- `Fixed Frame` が `base_link` に設定されていることを確認する

</TabItem>

<TabItem value="driver" label="制御ノードのみ">

### 制御ノードのみを起動する

URDF と RViz が不要な場合：

```bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

起動ファイルが `rebotarm_bringup/config` からハードウェア設定を渡すため、ros launch を使用してノードを起動してください。

</TabItem>

</Ros2GuideTabs>

## ROS2 名前空間

デフォルトの名前空間は次のとおりです：

```text
/rebotarm
```

そのため、すべてのトピック、サービス、アクションには `/rebotarm` が接頭辞として付きます。例：

```text
/rebotarm/joint_states
/rebotarm/enable
/rebotarm/move_to_pose
```

複数のロボットアームが必要な場合は、起動時に名前空間を変更できます：

```bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0 arm_namespace:=right_arm
```

この場合、`/rebotarm/joint_states` は `/right_arm/joint_states` になります。

## 主な API

### ステータストピック

| API | 型 | 説明 |
|---|---|---|
| `/rebotarm/joint_states` | `sensor_msgs/msg/JointState` | RViz 用の表示上のグリッパー関節を含む、6 軸の関節位置、速度、力・トルク |
| `/rebotarm/arm_status` | `rebotarm_msgs/msg/ArmStatus` | 制御モード、有効状態、ステートマシン、エラーコード |
| `/rebotarm/joints/<joint>/state` | `rebotarm_msgs/msg/JointMotorState` | 単一関節のモーター状態 |
| `/rebotarm/gripper/state` | `rebotarm_msgs/msg/JointMotorState` | グリッパーモーターの状態 |

例：

```bash
ros2 topic echo /rebotarm/joint_states --once
ros2 topic echo /rebotarm/arm_status --once
```

`--once` はメッセージを 1 件受信すると終了します。制御ノードは `arm_status` を毎秒、および起動時や状態変更時に配信するため、追加の QoS オプションは不要です。変更したソースを再ビルドした後は、制御ノードを再起動してください。出力が届かない場合は、`Ctrl+C` を押して確認を停止し、ターミナル A の制御ノードが実行中であることを確認してください。

### サービス

| API | 型 | 説明 |
|---|---|---|
| `/rebotarm/enable` | `std_srvs/srv/Trigger` | ロボットアームを有効にする |
| `/rebotarm/disable` | `std_srvs/srv/Trigger` | ロボットアームを無効にする |
| `/rebotarm/safe_home` | `std_srvs/srv/Trigger` | 安全なホーム位置に戻す |
| `/rebotarm/set_zero` | `rebotarm_msgs/srv/SetZero` | すべての関節または単一関節のゼロ位置を設定する |
| `/rebotarm/move_to_pose_ik` | `rebotarm_msgs/srv/MoveToPoseIK` | IK の事前チェックと目標関節解 |
| `/rebotarm/gripper/set` | `rebotarm_msgs/srv/SetGripper` | グリッパーモーターの位置をラジアン単位で設定する |
| `/rebotarm/gripper/open` | `rebotarm_msgs/srv/GripperCommand` | 設定値に従ってグリッパーを開く |
| `/rebotarm/gripper/close` | `rebotarm_msgs/srv/GripperCommand` | 設定値に従ってグリッパーを閉じる |
| `/rebotarm/gravity_compensation/start` | `std_srvs/srv/Trigger` | 重力補償を開始する |
| `/rebotarm/gravity_compensation/stop` | `std_srvs/srv/Trigger` | 重力補償を停止する |

### アクション

| API | 型 | 説明 |
|---|---|---|
| `/rebotarm/move_to_pose` | `rebotarm_msgs/action/MoveToPose` | エンドエフェクターの姿勢への移動 |
| `/rebotarm/follow_joint_trajectory` | `control_msgs/action/FollowJointTrajectory` | 標準の関節軌道に対応するエントリーポイント |
| `/rebotarm/gripper/command` | `control_msgs/action/GripperCommand` | 標準のグリッパーアクション |

## 基本的な制御例

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

### 1. 制御ノードを起動して状態を確認する

**ターミナル A：制御ノードを起動し、実行したままにします。** 制御ノードはトピック、サービス、アクションのリクエストを継続的に処理します。クイックスタートで `bringup.launch.py` または `driver.launch.py` がすでに実行されている場合は、そのターミナルを開いたままにしてください。同じアームに対して 2 つ目のドライバーを起動しないでください。

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

`reBotArmController started` が表示されたら、ターミナル A を実行したままにし、以降のコマンドには別のターミナルを使用します。

**ターミナル B：環境を読み込み、状態メッセージが届くことを確認します。**

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 topic echo /rebotarm/joint_states --once
ros2 topic echo /rebotarm/arm_status --once
```

各 `--once` コマンドは、メッセージを1件受信すると終了します。ターミナル B で手順2～5を続けます。継続的に監視するには、別のターミナルで同じ環境を読み込み、`ros2 topic echo /rebotarm/joint_states` を実行します。コマンドの送信に継続的なトピックの監視は必要ありませんが、ターミナル A のドライバーは実行したままにする必要があります。

制御ノードは接続後、アームを自動的に有効化し、制御ループを開始します。通常、`arm_status` の `enabled` と `control_loop_active` はどちらも `true` なので、手動で `/rebotarm/enable` を呼び出す必要はありません。以前にアームを無効化した場合は、まず軌道実行、原点復帰、重力補償のタスクが動作していないことを確認してから、再度有効化します：

```bash
# Only needed to resume control after the arm was disabled
ros2 service call /rebotarm/enable std_srvs/srv/Trigger "{}"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

### 2. エンドエフェクターの姿勢へ移動

```bash
ros2 action send_goal /rebotarm/move_to_pose rebotarm_msgs/action/MoveToPose \
  "{target_pose: {position: {x: 0.30, y: 0.0, z: 0.30}, orientation: {x: 0.0, y: 0.0, z: 0.0, w: 1.0}}, duration: 2.0}"
```

`move_to_pose` アクションは SDK のエンド姿勢コントローラーによって実行されます。B601-RS のアーム制御モードは、`rebotarm_hardware.yaml` でデフォルトの `mit` に設定されています。

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

### 3. 関節の目標値を送信

```bash
ros2 action send_goal /rebotarm/follow_joint_trajectory \
  control_msgs/action/FollowJointTrajectory \
  "{trajectory: {joint_names: ['joint1','joint2','joint3','joint4','joint5','joint6'],
    points: [{positions: [0.1,0,0,0,0,0], time_from_start: {sec: 5}}]}}"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

### 4. グリッパーを制御

```bash
ros2 service call /rebotarm/gripper/open rebotarm_msgs/srv/GripperCommand "{}"
ros2 service call /rebotarm/gripper/close rebotarm_msgs/srv/GripperCommand "{}"
```

グリッパーモーターの位置を明示的に送信することもできます：

```bash
ros2 service call /rebotarm/gripper/set rebotarm_msgs/srv/SetGripper "{position: 5.0}"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
<div className="rebot-step-content">

### 5. 安全なホーム位置への復帰と無効化

```bash
ros2 service call /rebotarm/safe_home std_srvs/srv/Trigger
ros2 service call /rebotarm/disable std_srvs/srv/Trigger
```

</div>
</section>

</div>

## デモの例

ターミナル A の制御ノードを実行したままにし、以下の例にはターミナル B を使用します。ドライバーがすでに実行中の場合は、起動コマンドを再実行しないでください。新しいターミナルでは、それぞれ最初に環境を読み込みます：

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
```

`MoveTo` と `MoveToPose` は、制御ノードの起動直後に実行できます。`GravityCompensation` と `GripperControl` は内部で `/rebotarm/enable` を呼び出すため、開始前にアームを手動で有効化しないでください。例は一度に1つずつ実行し、終了してから次を開始してください。

### 関節動作の例

6つの関節をすべて同時に制御します。単位はラジアンです：

```bash
ros2 run rebotarmcontroller MoveTo -- \
  0.20 -0.20 -0.20 -0.20 0.10 -0.10 \
  --duration 8.0
```

1つの関節のみを制御します：

```bash
ros2 run rebotarmcontroller MoveTo -- --joint joint3 --position -0.20 --duration 5.0
```

### エンドエフェクターの姿勢の例

```bash
ros2 run rebotarmcontroller MoveToPose -- --x 0.30 --y 0.0 --z 0.30 --qw 1.0 --duration 2.0
```

### 重力補償の例

```bash
ros2 run rebotarmcontroller GravityCompensation
```

スクリプトはまず `/rebotarm/enable` を呼び出し、次に重力補償を開始します。`Ctrl+C` を押すと、`/rebotarm/safe_home`、続いて `/rebotarm/disable` を呼び出します。`safe_home` は、安全なホーム位置へ移動する前に重力補償を終了します。

ターミナル A の制御ノードが終了すると、ターミナル B の重力補償プログラムも自動的に終了します。また、状態のハートビートが約3秒間途絶えた場合も、原点復帰や無効化のリクエストを重複して送信せずに終了します。RS がすでにデフォルトの MIT モードにある場合、重力補償に入っても有効状態は維持されます。DM では、位置・速度モードから MIT に変更する際、従来のモード切り替え手順が維持されます。

代わりにサービスを手動で呼び出すこともできます。この手順をスクリプトと同時に実行しないでください。通常どおり起動した制御ノードには、追加の有効化リクエストは必要ありません。無効化されていた場合は、基本制御の例に従って先に再度有効化してください。

```bash
ros2 service call /rebotarm/gravity_compensation/start std_srvs/srv/Trigger
ros2 service call /rebotarm/gravity_compensation/stop std_srvs/srv/Trigger
ros2 service call /rebotarm/safe_home std_srvs/srv/Trigger
ros2 service call /rebotarm/disable std_srvs/srv/Trigger
```

### 対話型グリッパーの例

```bash
ros2 run rebotarmcontroller GripperControl
```

終了時に、スクリプトはグリッパーを閉じて `/rebotarm/disable` を呼び出します。手動でグリッパーコマンドを追加送信する前に、アームを再度有効化してください。このスクリプトを再実行すると、内部でアームが有効化されます。

起動後、次のように入力します：

```text
o / open    Open the gripper
c / close   Close the gripper
q / quit    Quit
```

## 設定

デフォルトの設定ファイルは次の場所にあります：

```text
src/rebotarm_bringup/config/
```

| ファイル | 説明 |
|---|---|
| `rebotarm_hardware.yaml` | B601-RS の ROS2 上位層のハードウェア選択と SDK パラメーターの上書き設定 |
| `driver_params.yaml` | ROS パラメーターの例 |

`rebotarm_hardware.yaml` の先頭にある `default_model` は、デフォルトで `dm` に設定されている場合があります。B601-RS をデフォルトモデルにするには、次のように変更します：

```yaml
default_model: rs
```

この変更後は、`model:=...` を明示的に指定しない場合、B601-RS が自動的に使用されます。

主な起動パラメーター：

| パラメーター | デフォルト | 説明 |
|---|---|---|
| `hardware_config` | bringup に組み込まれた `rebotarm_hardware.yaml` | ROS2 上位層のハードウェア設定パス |
| `model` | `rs` | このチュートリアルでは、B601-RS の設定を選択するために `rs` を明示的に指定します |
| `channel` | `can0` | SocketCAN チャネル |
| `joint_state_rate` | `100.0` | `/rebotarm/joint_states` の配信レート |
| `cmd_arbitration` | `reject` | 軌道実行中の低レベルのアーム関節コマンドの調停方式。`reject` または `preempt` |
| `arm_namespace` | `rebotarm` | ROS 名前空間のプレフィックス |
| `frame_id` | `base_link` | ロボットアームのベースフレーム |
| `ee_frame_id` | `gripper_end` | エンドエフェクターのフレーム |
| `use_rviz` | `false` | bringup の RViz を起動するかどうか |
| `disable_after_safe_home` | `true` | 安全なホーム位置への復帰完了後にモーターを無効化するかどうかを制御 |

`rebotarm_hardware.yaml` における B601-RS の主なデフォルト設定：

| 項目 | デフォルト |
|---|---|
| 通信チャネル | `can0` |
| アーム制御モード | `mit` |
| グリッパーの開位置 | `5.0` |
| グリッパーの閉位置 | `0.0` |
| 関節2/3の重力補償出力ゲイン | `1.5` |

## 低レベルコマンドトピック

ROS2 ワークスペースには、低レベルのモーターデバッグ用トピックも用意されています：

| API | 型 | 説明 |
|---|---|---|
| `/rebotarm/joints/<joint>/cmd/mit` | `rebotarm_msgs/msg/JointMitCmd` | 単一関節の MIT 生コマンド |
| `/rebotarm/joints/<joint>/cmd/pos_vel` | `rebotarm_msgs/msg/JointPosVelCmd` | 単一関節の位置・速度生コマンド |
| `/rebotarm/gripper/cmd/mit` | `rebotarm_msgs/msg/JointMitCmd` | グリッパーの MIT 生コマンド |
| `/rebotarm/gripper/cmd/pos_vel` | `rebotarm_msgs/msg/JointPosVelCmd` | グリッパーの位置・速度生コマンド |

:::caution
低レベルコマンドトピックは、デバッグと実験を目的としています。IK、軌道計画、URDF の妥当性チェックは行いません。アプリケーションレベルの動作には、`/move_to_pose`、`/follow_joint_trajectory`、`/gripper/set` などのサービスやアクションを使用してください。
:::

## MoveIt 2

MoveIt 2 は、ロボットアームの動作計画フレームワークです。ここでは主に、逆運動学、衝突チェック、軌道計画、軌道実行を担当します。デモパッケージでは、アプリケーションの処理フローを低レベルドライバーから分離しています。詳細は公式の [MoveIt 2 ドキュメント](https://moveit.picknik.ai/main/index.html)を参照してください。

MoveIt 関連の内容は、2つのパッケージに分かれています：

| パッケージ | 用途 |
|---|---|
| `rebotarm_moveit_config` | ロボットモデル、SRDF、運動学、関節制限、コントローラーおよび RViz の設定 |
| `rebotarm_moveit_demos` | MoveIt 2 に基づくアプリケーションデモ |

MoveIt 環境では、`ros2_control` を通じてシミュレーションハードウェアを使用し、`move_group` で計画と実行を行います。RViz でモデル、IK、軌道計画、デモの処理フローを検証するのに適しています。

このリポジトリは実機もサポートしています。実機を接続する前に、アームのゼロ位置設定、関節の方向、関節制限、速度制限、グリッパーの開閉範囲が正しいことを確認するか、リポジトリのデフォルト設定を維持してください。

### MoveIt 環境のセットアップ

まず ROS2 環境が利用可能であることを確認してください。次のコマンドは、現在読み込まれている `ROS_DISTRO` の依存関係をインストールします：

```bash
sudo apt update
sudo apt install -y \
  ros-${ROS_DISTRO}-moveit \
  ros-${ROS_DISTRO}-moveit-configs-utils \
  ros-${ROS_DISTRO}-moveit-kinematics \
  ros-${ROS_DISTRO}-moveit-planners-ompl \
  ros-${ROS_DISTRO}-moveit-simple-controller-manager \
  ros-${ROS_DISTRO}-ros2-control \
  ros-${ROS_DISTRO}-ros2-controllers \
  ros-${ROS_DISTRO}-xacro
```

MoveIt の設定とデモはこのワークスペースに含まれています。依存関係をインストールした後、ワークスペースを再ビルドします：

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
colcon build --symlink-install
source install/setup.bash
```

MoveIt パッケージとデモのエントリーポイントを確認します：

```bash
ros2 pkg list | grep rebotarm_moveit
ros2 pkg executables rebotarm_moveit_demos
```

少なくとも次の項目が表示されます：

```text
rebotarm_moveit_demos draw_square
rebotarm_moveit_demos pick_place
```

### MoveIt を使用する

MoveIt のプランニングは、シミュレーションと実環境の両方で、RViz の GUI またはノードの呼び出しを通じて使用できます。

<Ros2GuideTabs defaultValue="simulation" anchors={{ simulation: ['use-moveit-in-simulation'], hardware: ['use-moveit-with-rebotarm-hardware'] }}>

<TabItem value="simulation" label="シミュレーション">

#### シミュレーションで MoveIt を使用する

MoveIt は RViz シミュレーションに ros2_control の仮想ハードウェアインターフェースを使用します：

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_config demo.launch.py model:=rs
```

デフォルトでは、次のものが起動します：

- `move_group`
- `robot_state_publisher`
- `ros2_control_node`
- `joint_state_broadcaster`
- `rebotarm_controller`
- `gripper_controller`
- MoveIt MotionPlanning プラグインを備えた RViz

RViz が自動的に開き、B601-RS モデルが読み込まれます。左側の GUI パネルから動作を制御できます。

RViz を使用せずに MoveIt 環境を実行するには：

```bash
ros2 launch rebotarm_moveit_config demo.launch.py model:=rs use_rviz:=false
```

</TabItem>

<TabItem value="hardware" label="実機アーム">

#### reBotArm ハードウェアで MoveIt を使用する

実環境では、まずハードウェア制御ノードを起動し、次に実機用の MoveIt 環境を起動します：

```bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

別のターミナルで：

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_config hardware.launch.py model:=rs
```

:::caution
実機でデモを実行する前に、ロボットアームの作業範囲に人や障害物がないことを確認し、まず RViz で計画された経路を確認して、いつでもコントローラーを停止できるようにしてください。
:::

</TabItem>

</Ros2GuideTabs>

#### RViz で目標を設定して実行する

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

`MotionPlanning` → `Planning` で、`Start State` を `<current>` に設定し、現在の関節フィードバックからプランニングします。すでに `<current>` と表示されている場合は、`home` を選択してから `<current>` に戻し、状態が更新されるまで待ちます。

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

`Goal State` を `home` に設定し、`Joints` を開いて目標を調整します。すでに `home` が選択されている場合は、別の項目を選んでから再度 `home` を選択します。**編集する前に、表の見出しが `Group joints of goal state` であることを確認してください。** `Group joints of start state` と表示されている場合は開始状態を編集しています。`Planning` に戻り、`Goal State` を再度選択してください。

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

最初のシミュレーション確認では、目標の `joint1` のみを約 `10°` に設定し、他の関節はゼロのままにします。`Joints` エディターの回転関節の値は度単位ですが、ROS の関節状態と軌道はラジアン単位です。

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

`Plan` をクリックしてプレビューを確認し、`Execute` をクリックします。プランニング後にアームの状態が変わった場合は、現在の状態から再度プランニングします。

</div>
</section>

</div>

ROS2 Humble の RViz プラグインでは、`Joints` は開始状態または目標状態のうち、最後に更新された方を編集します。`Start State` の設定後や実行の完了後は、再度編集する前に `Group joints of goal state` を確認してください。

シアン色の球と赤、緑、青のリングは、手動プランニング用のエンドエフェクター操作コントロールです。左下の `Displays` パネルで、`MotionPlanning` → `Planning Request` を展開します：

- **エンドエフェクターを手動でドラッグする：** `Query Start State` を無効にし、`Query Goal State` を有効にして目標を編集します。
- **長方形またはピック＆プレースのスクリプトを実行する：** `Query Start State` と `Query Goal State` の両方を無効にして、球とリングを非表示にします。手動ドラッグを再開するには、`Query Goal State` を再度有効にします。
- **ロボットと軌跡を表示したままにする：** `PlanningScene` と `RectangleTrace` を有効にしたままにします。`RectangleTrace` のトピックを `/draw_square/markers` に設定します。以前の RViz ウィンドウに軌跡表示がない場合は、`Add` → `By display type` → `MarkerArray` を選択して `Topic` を `/draw_square/markers` に設定するか、MoveIt を再起動して更新された RViz 設定を読み込みます。

実行時に `Invalid Trajectory: start point deviates from current robot state more than 0.05` が表示され、続いて `failed or timeout reached` が表示された場合、軌道の開始点が現在の関節フィードバックと一致していません。このエラーでは、`expected` は軌道の開始点、`current` はフィードバックを示し、最終目標ではありません。開始状態を再設定し、目標を編集していることを確認してから、再度プランニングしてください。実行タイムアウトを延長したり、開始状態の許容範囲を緩めたりしても、この不一致は解消されません。

シミュレーションには `demo.launch.py` を使用し、実機アームにはハードウェアドライバーと `hardware.launch.py` を使用します。両方の MoveIt 環境を同時に実行しないでください。関節状態のパブリッシャーを確認するには、次を実行します：

```bash
ros2 topic info /joint_states --verbose
ros2 topic info /rebotarm/joint_states --verbose
```

### 正方形描画デモを実行する

この例では**モックシミュレーション**を使用します。シミュレートされた `ros2_control` ハードウェアインターフェースが、物理的な接触をシミュレートせずに、ロボットとその動作を RViz に表示します。デモは実行中の MoveIt 環境に接続します。`model:=rs` はロボットモデルを選択するもので、シミュレーションまたは実機を選択するものではありません。

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

**1. ターミナル A：シミュレーションを起動し、実行したままにします。** このシミュレーションがすでに実行中の場合は、再度起動しないでください：

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_config demo.launch.py model:=rs
```

ROS2 Humble の場合は、これらのコマンドと以降のコマンドで `jazzy` を `humble` に置き換えてください。デモが実機アームを動かすのは、上記の説明に従ってハードウェアドライバーと `hardware.launch.py` を起動した場合のみです。両方の環境を同時に実行しないでください。

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

**2. ターミナル B：長方形デモを実行します。** デモコードを変更した後は、ワークスペースで `colcon build --symlink-install --packages-select rebotarm_moveit_demos rebotarm_moveit_config` を実行し、環境を再度読み込んでください。RViz で `Plan` や `Execute` をクリックする必要はありません：

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_demos draw_square.launch.py model:=rs
```

</div>
</section>

</div>

`draw_square` はまずグリッパーを閉じます。成功を確認した後、アームをリセットし、同一平面上の長方形の四隅を通って最初の角に戻ります。グリッパーインターフェースが利用できない場合や、閉じる操作に失敗した場合は、デモが停止します。

RViz では、**細いシアン色の線が基準となる長方形で、黄色の線が TF からサンプリングされた実際の `gripper_tcp` の動きです**。記録は最初の角に到達した後に開始され、リセットと接近の動作は含まれません。デモを再実行すると、前回の軌跡は消去されます。デモは角の間で関節空間プランニングを使用するため、実際の動きが基準となる4本の直線に沿うとは限りません。

デフォルトのパラメーターは次の場所にあります：

```text
src/rebotarm_moveit_demos/config/draw_square_rs.yaml
```

主なパラメーター：

| パラメーター | 説明 |
|---|---|
| `start_point` | デモ開始前の関節リセット位置 |
| `closed_gripper_position` | 閉じたときのシミュレーション上の片側グリッパー関節位置。デフォルトは `0.0` |
| `hardware_closed_gripper_position` | 閉じたときの実機グリッパーモーター位置。デフォルトは `0.0`。使用前にハードウェアの制限を確認してください |
| `rectangle_center` | `base_link` における長方形の中心 |
| `rectangle_width` / `rectangle_height` | 長方形の寸法（メートル単位） |
| `tcp_rpy` | TCP の姿勢。デフォルトではグリッパーが下向き |
| `tcp_yaw_offsets` | joint6 の大きな回転を避けるために使用する代替 IK ヨー値 |

`draw_square` は、MoveIt の IK、軌道プランニング、実行が正しく動作しているかを確認するのに役立ちます。プランニングに失敗した場合は、まず開始時の関節状態、長方形の中心、TCP の姿勢、関節の制限が妥当かどうかを確認してください。

### ピック＆プレースデモを実行する

ターミナル A のモックシミュレーションを実行したままにします。長方形デモが終了したら、ターミナル B で次を実行します。RViz では `Query Goal State` と `Query Start State` の両方を無効にしたままにし、`Plan` や `Execute` をクリックしないでください。

代わりにハードウェアドライバーと `hardware.launch.py` を起動した場合は、同じコマンドで実機アームが動作します。ピック＆プレースデモは、シミュレーション環境やハードウェア環境の起動または切り替えを行いません：

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_demos pick_place.launch.py model:=rs
```

デフォルトのパラメーターは次の場所にあります：

```text
src/rebotarm_moveit_demos/config/pick_place_rs.yaml
```

主なパラメーター：

| パラメーター | 説明 |
|---|---|
| `ready_point` | ピックとプレースの前後に使用する待機関節位置 |
| `pick_position` | `base_link` における物体の底面中心位置 |
| `pick_tcp_rpy` / `place_tcp_rpy` | ピックとプレース時の TCP の姿勢 |
| `object_dimensions` | プランニングシーン内の物体の寸法（メートル単位） |
| `max_gripper_width` | グリッパーの最大開口幅。デフォルトは `0.09m` |
| `open_gripper_position` / `grasp_gripper_position` / `closed_gripper_position` | シミュレーション上の片側グリッパー関節位置 |
| `hardware_open_gripper_position` / `hardware_closed_gripper_position` | 実機グリッパーモーターの開閉位置 |

モックシミュレーションでは、`pick_place` がプランニングシーンに仮想オブジェクトを追加します。シーン内でオブジェクトをアタッチおよびデタッチすることで、オブジェクトがグリッパーに追従します。物理的な接触や把持力はシミュレートされません。

`pick_place` はグリッパーを開き、ピック姿勢に移動してグリッパーを閉じ、プレース姿勢に移動してオブジェクトを放します。シミュレーションのグリッパー関節位置と実機のグリッパーモーター位置は異なるパラメーターです。実機で実行する前に、グリッパーの開閉方向と制限値を確認してください。

### MoveIt 設定ファイル

| ファイル | 説明 |
|---|---|
| `rebotarm_moveit_config/config/rebotarm_rs.urdf.xacro` | グリッパーと `gripper_tcp` を含む、MoveIt で使用する B601-RS ロボットモデル |
| `rebotarm_moveit_config/config/rebotarm_rs.ros2_control.xacro` | シミュレーション用の ros2_control モックハードウェア記述 |
| `rebotarm_moveit_config/config/rebotarm_rs.srdf` | MoveIt のグループ、エンドエフェクター、デフォルト状態、セマンティック設定 |
| `rebotarm_moveit_config/config/kinematics.yaml` | IK ソルバーの設定 |
| `rebotarm_moveit_config/config/joint_limits.yaml` | MoveIt のプランニングで使用する関節制限 |
| `rebotarm_moveit_config/config/ompl_planning.yaml` | OMPL プランナーのパラメーター |
| `rebotarm_moveit_config/config/moveit_controllers.yaml` | シミュレーション用の MoveIt 軌道実行コントローラー設定 |
| `rebotarm_moveit_config/config/moveit_hardware_controllers.yaml` | 実機用の MoveIt 軌道実行コントローラー設定 |
| `rebotarm_moveit_config/config/ros2_controllers.yaml` | シミュレーション用の ros2_control コントローラー設定 |
| `rebotarm_moveit_config/config/initial_positions.yaml` | シミュレーションハードウェアの初期関節位置 |
| `rebotarm_moveit_demos/config/draw_square_rs.yaml` | 正方形描画デモのパラメーター |
| `rebotarm_moveit_demos/config/pick_place_rs.yaml` | ピック＆プレースデモのパラメーター |

## よくある質問

### reBot Arm B601-RS で ROS 2 を使用するには何が必要ですか？

互換性のある Ubuntu ホスト、Seeed Studio の ROS 2 ワークスペース、および実機アーム用の SocketCAN 接続を使用します。このガイドでは、Ubuntu 24.04 上の ROS 2 Jazzy を主な構成とし、Ubuntu 22.04 上の ROS 2 Humble を参考として使用します。

### reBot Arm B601-RS を接続する前に MoveIt 2 を試せますか？

はい。公式ワークスペースには、RViz でプランニングを行うための B601-RS ロボットモデルと MoveIt 2 シミュレーション設定が含まれています。実機アームで軌道を実行する準備ができたら、別途[ハードウェアのセットアップ](#MoveIt-を-rebotarm-ハードウェアで使用する)を行ってください。

[MoveIt 2 シミュレーションのセットアップを見る](#MoveIt-をシミュレーションで使用する)

### 1. 起動時に `socketcan write failed: Network is down` が表示される

これは、CAN インターフェースがまだ有効になっていないことを意味します。まずインターフェースを確認します：

```bash
ip -details link show can0
```

CAN を再起動します：

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

### 2. `can0` が見つからない

まず CAN アダプターが接続されていることを確認し、インターフェース名を確認します：

```bash
ip -br link
```

PCAN-USB を使用する場合：

```bash
sudo modprobe peak_usb
ip -br link
```

インターフェース名が `can0` でない場合は、起動時に `channel` を置き換えます：

```bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can1
```

### 3. RViz にロボットモデルが表示されない

以下を確認してください：

- ワークスペースが読み込まれているか：`source install/setup.bash`
- `Fixed Frame` が `base_link` に設定されているか
- `robot_state_publisher` が正常に起動したか
- URDF メッシュのパスが `package://rebotarm_bringup/description/...` であるか

モデルは表示されているものの見づらい場合は、RViz の `Views` パネルでビューの種類を `Move Camera` に切り替え、`Target Frame` を `base_link` に設定して、`Distance` を調整します。

### 4. MoveIt のプランニングが失敗する

デモに `MoveIt planning failed` と表示された場合は、以下を確認してください：

- `demo.launch.py` または `hardware.launch.py` が起動され、`move_group` が正常に動作していることを確認します。
- 現在の関節状態が古くなっておらず、`/joint_states` または `/rebotarm/joint_states` が正常にパブリッシュされていることを確認します。
- 目標点が到達可能な作業空間内にあり、目標姿勢によって手首やグリッパーがアーム本体に衝突しないことを確認します。
- `joint_limits.yaml` の関節制限と速度制限が現在のロボットアームに合っていることを確認します。
- まず RViz の MotionPlanning プラグインで手動プランニングを行います。経路に衝突がないことを確認してからデモを実行してください。

### 5. FastDDS の SHM ポートに関する警告が表示される

ターミナルに次のような表示が出る場合：

```text
[RTPS_TRANSPORT_SHM Error] Failed init_port fastrtps_port7002: open_and_lock_file failed
```

これは通常、以前の ROS2 プロセスが異常終了した後に FastDDS の共有メモリロックファイルが残っていることが原因です。サービスとアクションが引き続き正常に応答する場合、この警告は通常、制御に影響しません。

クリーンアップするには、まず関連する ROS2 プロセスを停止してから、次を実行します：

```bash
pkill -f ros2
pkill -f reBotArmController
rm -f /dev/shm/fastrtps_port*
```

共有メモリ転送を一時的に回避する場合は、ROS2 を起動する前に次を設定します：

```bash
export FASTDDS_BUILTIN_TRANSPORTS=UDPv4
```

### 6. Humble を使用する場合はどうすればよいですか？

Humble ユーザーは同じ手順に従い、コマンド内の `jazzy` を `humble` に置き換え、Humble の公式ドキュメントに従って対応する依存関係をインストールできます。ROS2 ディストリビューションを切り替えた後は、`colcon build` を再度実行してください。

### 7. `pinocchio` が見つからない

ノードまたは検証コマンドで次のように報告された場合：

```text
ModuleNotFoundError: No module named 'pinocchio'
```

まず、使用している ROS2 ディストリビューション用の Pinocchio パッケージがインストールされていることを確認します：

```bash
sudo apt install -y ros-${ROS_DISTRO}-pinocchio
```

次に、現在のターミナルで ROS2 環境が読み込まれていることを確認します：

```bash
source /opt/ros/${ROS_DISTRO}/setup.bash
python3 -c "import pinocchio; print(pinocchio.__version__)"
```

それでも見つからない場合は、現在の Python 検索パスに ROS2 の Python パッケージパスが含まれているか確認します：

```bash
python3 -c "import sys; print('\n'.join(sys.path))"
```

Jazzy を読み込むと、`/opt/ros/jazzy/lib/python3.12/site-packages` のようなパスが表示されるはずです。Humble を使用する場合は、コマンド内の `jazzy` を `humble` に置き換えてください。

## お問い合わせ

- テクニカルサポート：[Issue を送信](https://github.com/Seeed-Projects/reBotArmController_ROS2/issues)
- プロジェクトリポジトリ：[公式 reBot Arm ROS 2 ワークスペース](https://github.com/Seeed-Projects/reBotArmController_ROS2)
- フォーラム：[Seeed Studio フォーラム](https://forum.seeedstudio.com/)

## 参考資料

- [reBot Arm B601-RS クイックスタート](https://wiki.seeedstudio.com/ja/rebot_b601_rs_getting_started/)
- [ROS2 Humble ドキュメント](https://docs.ros.org/en/humble/)
- [ROS2 Jazzy ドキュメント](https://docs.ros.org/en/jazzy/)
- [reBotArm_control_py](https://github.com/Seeed-Projects/reBotArm_control_py)
- [MoveIt 2 ドキュメント](https://moveit.picknik.ai/main/index.html)

</div>
