---
title: reBot Arm T701 HT ROS 2 SDK
sidebar_label: ROS 2 SDK
toc_max_heading_level: 2
description: Ubuntu 22.04 と ROS 2 Humble に T701 HT ROS 2 SDK をインストールし、RViz2 でシミュレーションされた左アームを動かした後、ロボットを接続してフィードバックを読み取り、関節とグリッパーを制御します。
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
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-27'
url: https://wiki.seeedstudio.com/ja/rebot_t701_ht_ros2/
updatedAt: '2026-12-22'
---

import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT ROS 2 SDK

[T701 ROS 2 SDK](https://github.com/Welt-liu/T701_ROS2_SDK) を使用すると、RViz2 でロボットを可視化し、ROS 2 を通じて片方または両方のアームを制御できます。まず、シミュレーションされた左アームの第1関節（J1）を動かします。次に、ロボットを接続し、モーターのフィードバックを読み取って、グリッパーを制御します。

<GitHubStarButton
  owner="Welt-liu"
  repo="T701_ROS2_SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT ROS 2 SDK on GitHub"
/>

| モード | ハードウェア | 起動時の動作 | デフォルトの ROS ドメイン |
| --- | --- | --- | --- |
| `sim` | コンピューターのみ | 有効 | `20` |
| `real` | ロボット、通信ボード、電源 | 有効にするまで無効 | `21` |

## SDK をインストールする

**Ubuntu 22.04、ROS 2 Humble、システムの Python 3.10** を使用します。[ROS 2 Humble インストールガイド](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html)に従ってパッケージリポジトリを設定します。Conda を無効にした状態で Bash ターミナルを開き、依存パッケージをインストールします。

```bash
sudo apt update
sudo apt install git python3-venv python3-pip python3-pytest \
  python3-colcon-common-extensions python3-numpy python3-scipy python3-yaml \
  python3-jinja2 python3-joblib \
  ros-humble-desktop ros-humble-control-msgs ros-humble-diagnostic-msgs \
  ros-humble-pinocchio ros-humble-hpp-fcl
```

リポジトリをクローンし、両方の ROS 2 パッケージをビルドします。`--system-site-packages` オプションにより、仮想環境から ROS 2、Pinocchio、FCL にアクセスできるようになります。

```bash
git clone https://github.com/Welt-liu/T701_ROS2_SDK.git
cd T701_ROS2_SDK
python3.10 -m venv --system-site-packages .venv
.venv/bin/python -m pip install \
  'numpy>=1.23,<2' 'scipy>=1.9,<2' 'PyYAML>=6,<7' 'osqp>=1,<2' pytest
./build.sh
```

`Build complete` と表示されたら、`start.sh` を含むディレクトリで2つのターミナルを開きます。**ターミナル A でドライバーを実行し、ターミナル B からコマンドを送信します。** スクリプトが ROS 2 ワークスペースを自動的に読み込みます。

## RViz2 で左アームを動かす

ロボットやモーターライブラリがなくてもシミュレーションを実行できます。**ターミナル A** で V2 可動フィンガーを備えた左アームを起動し、そのまま実行しておきます。

```bash
./start.sh sim arms:=left gripper_model:=true
```

ターミナルに `SIMULATION` が表示されていることを確認します。RViz2 で **Fixed Frame** を `base_link` に設定します。画面のないコンピューターでは、起動コマンドに `rviz:=false` を追加し、ターミナルで関節位置を確認します。

![RViz2 の T701 HT モデルと座標フレーム](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png)

**ターミナル B** で、左アームの7つの関節角度を読み取ります。次に、J1 を `0.05 rad`（約3°）動かし、開始位置に戻します。

```bash
./start.sh sim demo --mode state --duration 3
./start.sh sim demo --mode joint --duration 5 --amplitude 0.05
```

`Measured peaks` に `left_joint1=0.0500` に近い値が表示されることを確認します。単位はラジアンです。原点復帰が完了すると、デモに `Home reached` と表示されます。ドライバーは原点復帰後に動作を無効にします。

シミュレーションを続ける場合は、ターミナル A を実行したままにして、[その他の動作例](#その他の動作例)に進んでください。シミュレーションでは関節位置が更新されますが、接触、把持力、重力による落下はモデル化されません。

## ロボットを接続する

ターミナル A で `Ctrl+C` を押してシミュレーションを終了します。[入門ガイド](https://wiki.seeedstudio.com/ja/rebot_t701_ht_getting_started/)に従ってロボットを組み立て、配線し、ゼロ位置を確認します。通信ボードのファームウェアはバージョン 6.0.0 以降を使用してください。ボードを使用している他のプログラムはすべて終了します。

:::warning[電源を入れる前に]

ベースを固定し、搭載物を取り外して、グリッパーを空にします。ロボットの可動範囲外に留まり、ハードウェアの非常停止装置に手が届くようにしてください。動作中や原点復帰中、および保持トルクが失われて落下する場合を通じて、テーブル、ケーブル、もう一方のアームとの間に十分な空間があることを確認します。

**グリッパーのデモであっても、正常に終了すると、選択したアームのすべての関節とグリッパーが原点復帰します。** ロボットが[ゼロ姿勢](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/model_zero_pose.png)から離れた位置で開始した場合、原点復帰によってデモ自体よりもはるかに大きく動くことがあります。十分な空間があるか不確かな場合は、フィードバックの読み取りのみに留めてください。

:::

### モーターライブラリをインストールする

`uname -m` を実行してコンピューターのアーキテクチャを確認します。`x86_64` の場合は、SDK に含まれる修正済みの HighTorque 6.1.1 パッケージをインストールします。

```bash
.venv/bin/python -m pip install --no-index --no-deps hardware_wheels/hightorque_robot-6.1.1+ros2.1-cp310-cp310-linux_x86_64.whl
.venv/bin/python -I -c 'from importlib.metadata import version; import hightorque_robot as h; print(h.__version__, version("hightorque-robot"))'
```

`6.1.1 6.1.1+ros2.1` と表示されることを確認します。2つ目の番号は、シリアル通信の終了処理に関する修正を含むビルドを示します。

`aarch64` の場合は、[ARM64 の手順](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/hardware_wheels/README.md)に従ってライブラリを再ビルドし、通信と終了処理を確認します。同梱の ARM64 wheel にはこの修正が含まれておらず、実機での検証も行われていません。

### 通信ボードを識別する

[配線図](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/board_wiring.png)と照らし合わせて CAN 接続を確認し、ボードを USB でコンピューターに接続します。

| アーム | ボードのコネクター | USB インターフェース | 起動オプション |
| --- | --- | --- | --- |
| 左 | CAN1 | `00` | `arms:=left` |
| 右 | CAN2 | `02` | `arms:=right` |

```bash
for port in /dev/ttyACM* /dev/ttyUSB*; do
  [ -c "$port" ] || continue
  udevadm info -q property -n "$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
id -nG
```

`ID_VENDOR_ID=caf1` と `ID_MODEL_ID=ffff` を持つデバイスを探します。`ID_USB_INTERFACE_NUM` を使ってアームを対応付けます。ボードを再接続すると、デバイス名が変わることがあります。

ボードの `ID_SERIAL_SHORT` を `src/t701_ht_description/config/serial_binding.yaml` の `board_serial` フィールドにコピーします。引用符を残したままファイルを保存し、再ビルドします。

```bash
./build.sh
```

`id -nG` の出力に `dialout` が含まれていない場合は、`sudo usermod -aG dialout "$USER"` を実行し、ログアウトしてから再度ログインします。

## 左アームを制御する

### モーターのフィードバックを読み取る

**ターミナル A** で左アームのドライバーを起動します。`HARDWARE` と `left` が表示されることを確認します。`V6 ports` に表示されるボードのシリアル番号、インターフェース、デバイスパスを前の手順と照合します。

```bash
./start.sh real arms:=left
```

**ターミナル B** で関節の読み取り値とドライバーの状態を確認します。

```bash
./start.sh real demo --mode state --duration 3
./start.sh real topic echo /diagnostics --once
```

7つすべての関節の読み取り値が更新され、実際のアームと一致していることを確認します。モーター ID 8 はグリッパーを個別に制御します。起動時の角度はゼロとは限りません。原点復帰を行ってもキャリブレーションは変更されません。

`/diagnostics` で、`backend=real`、`enabled=False`、`collision_blocked=False` であり、`last_error` が空であることを確認します。動作が無効な間は `WARN` が表示されることがあります。フィードバックのみが必要な場合は、ターミナル A で `Ctrl+C` を押してここで終了します。

### 動作を停止する

**人に危険が及ぶ場合は、直ちにハードウェアの非常停止装置を使用してください。** `Ctrl+C` を押すと原点復帰が開始されることがあります。通常の操作では、別のターミナルで次のコマンドを使用すると、原点復帰せずに停止できます。

```bash
./start.sh real demo --mode stop
```

`stop` コマンドには通信が必要です。このコマンドは動作を無効にし、減衰を要求します。`brake_requested` 状態は、ドライバーが要求を送信したことのみを示します。関節は重力によって動く可能性があります。

### 第1関節を動かす

:::warning[テストを中止するタイミング]

動きが目標に達しない場合、原点復帰がタイムアウトした場合、終了後も関節が動き続ける場合、または `Excursion unconfirmed`、`ik_hold`、`fault` が表示された場合は、テストを中止してください。最初のエラーを保存します。振幅を大きくしたり、コマンドを繰り返したりしないでください。

:::

フィードバックが正常で、動作経路と原点復帰経路に障害物がないことを確認したら、ターミナル B で左アームを有効にします。

```bash
./start.sh real demo --mode enable
```

関節を少し動かす前に、アームが現在の姿勢を安定して保持していることを確認します。

```bash
./start.sh real demo --mode joint --duration 5 --amplitude 0.05
```

ドライバーは J1 を5秒かけて往復させる動作を要求し、その後、左アーム全体とグリッパーを原点復帰させます。`Measured peaks` を確認し、`Home reached` が表示されるまで待ちます。`/diagnostics` を再度読み取り、`home_phase=complete`、`enabled=False`、`mode=brake_requested` を確認します。アームの可動範囲外から観察し、静止したままであることを確認します。

## その他の動作例

ターミナル A は実行したままにします。ターミナル B で、ドライバーに合ったモードを選択します。動作を有効にしてから、例を1つ選びます。ゼロ位置に戻るたびに、動作を再度有効にしてください。

<Tabs defaultValue="sim">
<TabItem value="sim" label="シミュレーション">

```bash
./start.sh sim demo --mode enable
```

**多点軌道**

J1 は開始位置から両方向にそれぞれ `0.05 rad` 動き、元に戻ります。

```bash
./start.sh sim demo --mode trajectory --duration 8 --amplitude 0.05
```

**逆運動学（IK）**

近くのツール目標位置に対する解を求め、RViz2 で左手首が動く様子を確認します。

```bash
./start.sh sim demo --mode ik --side left
```

**グリッパー**

モーターの目標値を `0.4 rad` に設定し、RViz2 でフィンガーが動く様子を確認します。

```bash
./start.sh sim demo --mode gripper --side left --gripper 0.4
```

**アームを原点復帰させる**

```bash
./start.sh sim demo --mode home
```

</TabItem>
<TabItem value="real" label="ハードウェア">

片腕の確認に合格してから先に進んでください。有効化コマンドを実行する前に毎回、診断情報と原点復帰経路を確認します。アームが安定して姿勢を保持するまで待ち、以下の例を1つ選びます。

```bash
./start.sh real demo --mode enable
```

**多点軌道**

両方向に十分な空間があることを確認し、J1 の両方のピーク実測値を確認します。

```bash
./start.sh real demo --mode trajectory --duration 8 --amplitude 0.05
```

**逆運動学（IK）**

ドライバーは近くのツール目標位置に対する解を求め、実測フィードバックで到達を確認します。

```bash
./start.sh real demo --mode ik --side left
```

**負荷のないグリッパー**

値 `0.4` はモーター角度をラジアンで表したものです。RViz2 はフィンガーの開き具合を推定します。デモの終了後、アームとグリッパー全体がゼロ位置に戻ります。

```bash
./start.sh real demo --mode gripper --side left --gripper 0.4
```

**アームを原点復帰させる**

原点復帰の前に、選択したアームとグリッパーの戻り経路全体を確認してください。

```bash
./start.sh real demo --mode home
```

</TabItem>
</Tabs>

### ドライバーを終了する、またはアームを切り替える

デモが終了してロボットが安定したら、ターミナル A で `Ctrl+C` を押して終了します。`arms:=left` の代わりに `arms:=right` または `arms:=dual` を指定してドライバーを再起動します。[デュアルアームの実機テスト](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/VALIDATION.md)では、J1 の移動量不足と開始姿勢への復帰時のタイムアウトが確認されました。両方のアームを使用する前に、それぞれのフィードバック、動作、原点復帰を個別に確認してください。

- `arms:=dual` では、14 個の関節の読み取り値が得られます。関節と軌道のデモでは、右側の J1 の符号を反転させて両方のアームを同時に動かします。
- `--side right` は、IK またはグリッパーのコマンドの対象として右アームを選択します。**デュアルアームモードでは、両方のアームと両方のグリッパーがゼロ位置に戻ります。**
- シングルアームモードでは、もう一方のアームを確認できません。デュアルアームの衝突チェックは両方のアームを対象としますが、可動フィンガー、ケーブル、外部の障害物は対象外です。

## ROS 2 経由で関節の目標値を送信する

この例では**左アームのシミュレーションのみ**を使用します。他のドライバーをすべて終了し、ターミナル A で `./start.sh sim arms:=left gripper_model:=true` を実行します。ターミナル B から 7 関節すべての目標値をパブリッシュします。

```bash
./start.sh sim demo --mode enable
./start.sh sim topic pub --once /t701_ht/joint_command sensor_msgs/msg/JointState \
  '{name: [left_joint1, left_joint2, left_joint3, left_joint4, left_joint5, left_joint6, left_joint7], position: [0.05, 0, 0, 0, 0, 0, 0]}'
```

直接コマンドは最終位置を保持します。約 2 秒待ち、`position` の最初の値が `0.05` に近いことを確認してから、原点復帰を要求します。

```bash
./start.sh sim topic echo /t701_ht/motor_states --once
./start.sh sim demo --mode home
```

`/t701_ht/motor_states` のモーターフィードバックと関節コマンドは、モーター座標（`left_joint1` から `left_joint7`）を使用します。RViz2 は `/joint_states` から V2 モデル座標（`l_joint1` から `l_joint7`）を読み取ります。一部の関節の方向が異なるため、モデルの位置をモーターコマンドとして直接送信しないでください。

デュアルアームの目標値、`FollowJointTrajectory`、ツール姿勢、グリッパー制御については、[SDK リファレンス](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README_EN.md)を参照してください。

## トラブルシューティング

### ターミナル B にフィードバックが表示されない

ターミナル A でドライバーが引き続き実行されていることを確認してください。両方のターミナルで同じ SDK ディレクトリと、同じ `sim` または `real` プレフィックスを使用してください。`T701_HT_SIM_DOMAIN_ID` または `T701_HT_REAL_DOMAIN_ID` を設定した場合は、両方のターミナルで同じ設定が使用されていることを確認してください。

### 通信ボードが見つからない

`dialout` の権限、ボードのシリアル番号、USB インターフェース番号を確認してください。`serial_binding.yaml` を編集した後は再ビルドし、USB を再接続した後はドライバーを再起動してください。

### 最初のデモの後に動作が無効になる

原点復帰を行うと動作が無効になります。対応するモードで `demo --mode enable` を実行する前に、フィードバックと周囲の空間を確認してください。まず `last_error` に表示されているエラーを解消してください。

### RViz2 でフィンガーが動かない

シングルアームのシミュレーションでは、デフォルトで固定フィンガーが使用されます。ドライバーを停止し、`gripper_model:=true` を指定して再起動してください。デュアルアームのシミュレーションと実機では、デフォルトで可動フィンガーが使用されます。
