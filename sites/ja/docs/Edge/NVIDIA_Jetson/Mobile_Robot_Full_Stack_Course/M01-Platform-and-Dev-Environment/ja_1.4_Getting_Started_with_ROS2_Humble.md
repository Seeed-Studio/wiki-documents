---
title: "モバイルロボット向け Jetson ROS 2 Humble クイックスタート"
description: "移動ロボットのフルスタックコース：1.4 ROS 2 Humble 入門"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_getting_started_ros_humble
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 1.4 ロボティクスソフトウェアミドルウェア：ROS 2 Humble クイックスタート

> **実機環境**：reComputer Robotics J501（AGX Orin 32GB）、L4T 36.4.4 / JetPack 6.2.1
>
> **ホスト PC**：Ubuntu 22.04.5 LTS、x86\_64

ROS 2（Robot Operating System 2）は、ロボティクス分野の標準的なソフトウェアミドルウェアです。ノード間通信、ハードウェア抽象化、パッケージ管理などの機能を提供し、以降のすべてのロボティクスモジュール（ナビゲーション、SLAM、ロボットアーム制御）の基盤となります。このセクションでは、J501 とホスト PC の両方に ROS 2 Humble をインストールし、パブリッシャーとサブスクライバーのノードを作成して、マシン間通信を実装します。この章では、「ROS 2 のインストール → 最初のデモの実行 → ワークスペースの設定」という流れに沿って、J501 とホスト PC の両方に ROS 2 開発環境を準備します。

> **なぜ ROS 2 Humble を選ぶのですか？** Humble Hawksbill は ROS 2 の LTS（長期サポート）リリースで、2027 年 5 月までサポートされ、Ubuntu 22.04 + JetPack 6.2 と完全に適合します。
>
> **環境に関する注意**：この章では、J501 に搭載された Ubuntu 22.04 システムと、Ubuntu 22.04（x86）を実行するホスト PC を例に説明します。両方に FishROS のワンクリックスクリプトを使用して ROS 2 をインストールします（詳細は 1.4.2 (2) を参照）。ソースからのビルドなど、他のインストール方法も同様に適用できます。

### 1.4.1 ROS 2 アーキテクチャの概要

このセクションでは、ROS 2 と DDS の概要と、それらがどのように連携するかを紹介します。詳しい背景については[公式ドキュメント](https://docs.ros.org/en/humble/index.html)を参照してください。

#### (1) 基本概念

| 概念          | 説明                                                             | たとえ                 |
| ---------------- | ----------------------------------------------------------------------- | ----------------------- |
| **ノード**         | 最小の実行単位。各ノードは 1 つの機能モジュールを担当する | プログラム内の関数 |
| **トピック**        | 非同期のパブリッシュ／サブスクライブ通信。センサーデータのストリームに適している | ラジオ局         |
| **サービス**      | 同期的なリクエスト／レスポンス通信。単発のコマンドに適している | 関数呼び出し         |
| **アクション**       | 長時間実行されるタスク（フィードバックとキャンセルに対応）。ナビゲーションなどに適している | 非同期タスク    |
| **パラメーター**    | ノードの実行時設定                                         | コマンドライン引数  |
| **DDS**          | データ転送を担当する基盤ミドルウェア               | TCP/IP                  |

#### (2) DDS ミドルウェア

ROS 2 は、デフォルトで DDS（Data Distribution Service）を基盤となる通信ミドルウェアとして使用します。Jetson プラットフォームでは、デフォルトで CycloneDDS が使用されます（標準の FastDDS よりも高い性能を発揮します）。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.1_dds_architecture.png" alt="ROS 2 + DDS communication architecture diagram" /></div>

#### (3) 通信モデルの比較

| 特徴              | トピック           | サービス      | アクション                              |
| -------------------- | --------------- | ------------ | ----------------------------------- |
| 通信方式   | パブリッシュ／サブスクライブ | リクエスト／レスポンス | ゴール／フィードバック／結果            |
| 同期性        | 非同期    | 同期  | 非同期                        |
| 用途            | センサーデータのストリーム | 単発のコマンド | ナビゲーションや把持などの長時間タスク |
| 例              | `/camera/image` | `/set_speed` | `/navigate_to_pose`                 |

### 1.4.2 ROS 2 Humble のインストール

ROS 2 Humble は J501 にプリインストールされていないため、手動でインストールする必要があります。このセクションでは、2 つのインストール方法を紹介します。

#### (1) 方法 1：FishROS によるワンクリックインストール（推奨）

FishROS（コミュニティによる ROS ワンクリックインストーラー）は、中国の ROS コミュニティが保守するワンクリックインストールツールです。中国国内のミラーソースを自動的に設定するため、中国のネットワーク環境に適しています。

```bash
# [J501 local terminal] Install ROS 2 with one click using FishROS
wget http://fishros.com/install -O fishros && . fishros
```

インストール中の主な選択項目：

1. `1` を選択します（ROS/ROS2 のワンクリックインストール）
2. `2` を選択します（ROS 2 Humble）
3. `1` を選択します（desktop-full。rviz や rqt などの可視化ツールを含む）
4. インストールが完了するまで待ちます（ネットワークに応じて約 10～20 分）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_step1.png" alt="FishROS installation - Step 1" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_step2.png" alt="FishROS installation - Step 2" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_step3.png" alt="FishROS installation - Step 3" /></div>

```bash
# [J501 local terminal] Verify the installation
source /opt/ros/humble/setup.bash
ros2 --version 2>/dev/null || ros2 doctor --report | grep "distribution"
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_done.png" alt="Installation complete and verified" /></div>

**実際の出力：**

```
distribution: humble
```

#### (2) 方法 2：公式 apt インストール

FishROS によるインストールが失敗した場合は、公式ソースから手動でインストールできます：

```bash
# [J501 local terminal] Add the official ROS 2 apt source
sudo apt update && sudo apt install -y software-properties-common
sudo add-apt-repository universe

# Add the ROS 2 GPG key
sudo apt update && sudo apt install -y curl gnupg lsb-release
sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key \
    -o /usr/share/keyrings/ros-archive-keyring.gpg

# Add the ROS 2 source
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] \
http://packages.ros.org/ros2/ubuntu $(. /etc/os-release && echo $UBUNTU_CODENAME) main" | \
    sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

# Install ROS 2 Humble desktop-full
sudo apt update
sudo apt install -y ros-humble-desktop ros-dev-tools
```

> **注意**：公式ソースへのアクセスは中国からでは遅いため、FishROS を使用する方法を推奨します。`ros-dev-tools` には、`colcon` や `rosdep` などの開発ツールが含まれています。

#### (3) 環境変数の設定

> **注意**：FishROS（方法 1）でインストールした場合、スクリプトによって `source /opt/ros/humble/setup.bash` が `~/.bashrc` に自動的に書き込まれています。追加手順を省略して、直接確認できます。

まず、環境変数がすでに設定されているか確認します：

```bash
# [J501 local terminal] Check whether the ROS environment variables are already in bashrc
grep "setup.bash" ~/.bashrc
```

- 出力に `source /opt/ros/humble/setup.bash` が含まれている場合は、すでに設定されています。次の手順を省略してください。
- 出力がない場合は、次のコマンドを実行して手動で追加します：

```bash
# [J501 local terminal] Add the ROS 2 environment variables to bashrc
echo 'source /opt/ros/humble/setup.bash' >> ~/.bashrc
source ~/.bashrc
```

```bash
# [J501 local terminal] Verify the environment variables
echo $ROS_DISTRO
echo $AMENT_PREFIX_PATH | tr ":" "\n" | head -3
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_verify_env.png" alt="Verifying the ROS 2 environment variables" /></div>

**実際の出力：**

```
humble
/opt/ros/humble
```

```bash
# [Host PC -> J501 SSH] Verify the environment variables (non-interactive SSH requires manual sourcing)
ssh J501 'source /opt/ros/humble/setup.bash && echo $ROS_DISTRO && echo "$AMENT_PREFIX_PATH" | tr ":" "\n" | head -3'
```

**実際の出力：**

```
humble
/opt/ros/humble
```

#### (4) ホスト PC への ROS 2 のインストール

マシン間通信には、ホスト PC にも ROS 2 Humble が必要です。インストール方法は J501 と同じです：

```bash
# [Host PC terminal] FishROS one-click installation
wget http://fishros.com/install -O fishros && . fishros
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_hostpc_ros2_installed.png" alt="ROS 2 successfully installed on the Host PC" /></div>

```bash
# Configure the environment variables
echo 'source /opt/ros/humble/setup.bash' >> ~/.bashrc
source ~/.bashrc
```

```bash
# [Host PC terminal] Verify the installation
ros2 --version 2>/dev/null || echo $ROS_DISTRO
```

**実際の出力：**

```
humble
```

### 1.4.3 colcon ビルドシステムとワークスペース管理

`colcon` は ROS 2 の公式ビルドシステムで、ワークスペース内の複数のパッケージをビルドするために使用します。

#### (1) ワークスペースの作成

```bash
# [J501 local terminal] Create a ROS 2 workspace
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws
colcon build --symlink-install
```

**実際の出力：**

```
Summary: 0 packages finished
```

> **注**：`--symlink-install` 引数を使用すると、再ビルドせずに Python スクリプトの変更を反映できるため、開発中の使用を推奨します。初回のビルド時にビルドされたパッケージが 0 個になるのは、`src` ディレクトリがまだ空であるため正常です。

```bash
# [J501 local terminal] Source the workspace environment variables
echo 'source ~/ros2_ws/install/setup.bash' >> ~/.bashrc
source ~/.bashrc
```

#### (2) よく使う colcon コマンド

| コマンド                                  | 説明                                  |
| ---------------------------------------- | -------------------------------------------- |
| `colcon build`                           | ワークスペース内のすべてのパッケージをビルドする          |
| `colcon build --packages-select <pkg>`   | 指定したパッケージのみをビルドする             |
| `colcon build --symlink-install`         | シンボリックリンクによるインストール（開発モード）      |
| `colcon list`                            | ワークスペース内のすべてのパッケージを一覧表示する           |
| `colcon graph`                           | パッケージの依存関係グラフを表示する            |

### 1.4.4 パブリッシャー／サブスクライバーノードの作成

このセクションでは、**ロボットコマンダーデモ**を作成します。J501 がロボット側として動作し、システムの状態（CPU 温度、メモリ、ディスク）を定期的にパブリッシュするとともに、ホスト PC からの制御コマンド（ステータス LED のオン／オフ、挨拶の送信）を受信します。このデモは、実際のロボットに見られる「状態報告＋コマンドのダウンリンク」という双方向通信パターンをシミュレートします。

#### (1) Python パッケージの作成

```bash
# [J501 local terminal] Create a ROS 2 Python package
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_python j501_robot \
    --license MIT \
    --description "J501 robot status publisher and command console" \
    --dependencies rclpy std_msgs
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.4_create_pkg.png" alt="Creating a ROS 2 Python package" /></div>

**実際の出力：**

```
going to create a new package
package name: j501_robot
destination directory: /home/seeed/ros2_ws/src
package format: 3
version: 0.0.0
description: J501 robot status publisher and command console
maintainer: ['seeed <seeed@todo.todo>']
licenses: ['MIT']
build type: ament_python
dependencies: ['rclpy', 'std_msgs']
creating folder ./j501_robot
creating ./j501_robot/package.xml
creating source folder
creating folder ./j501_robot/j501_robot
creating ./j501_robot/setup.py
creating ./j501_robot/setup.cfg
creating folder ./j501_robot/resource
creating ./j501_robot/resource/j501_robot
creating ./j501_robot/j501_robot/__init__.py
creating folder ./j501_robot/test
creating ./j501_robot/test/test_copyright.py
creating ./j501_robot/test/test_flake8.py
creating ./j501_robot/test/test_pep257.py
```

> **注**：`--license MIT` および `--description` 引数を指定すると、`WARNING: Unknown license` という警告を回避できます。サポートされているライセンスには、`Apache-2.0`、`MIT`、`BSD-3-Clause`、`GPL-3.0-only` などがあります。

#### (2) ロボット状態パブリッシャー（J501 で実行）

このノードは、ロボットが自身の状態（CPU 温度、メモリ使用率、ディスク使用率、「ハートビート」カウンター）を定期的に報告する動作をシミュレートします。また、制御コマンドのトピックを監視し、挨拶を受信すると応答し、LED コマンドを受信すると LED のオン／オフをシミュレートします。

```bash
# [J501 local terminal] Create the robot status publisher
cat > ~/ros2_ws/src/j501_robot/j501_robot/robot_status.py << 'PYEOF'
"""
J501 robot status publisher (runs on the J501)

Features:
  1. Periodically (every 2 seconds) publishes system status to the /robot/status topic
     - CPU temperature (read from thermal_zone0)
     - Memory usage (read from /proc/meminfo)
     - Disk usage (via df -h /)
     - Heartbeat counter (used to detect whether the node is alive)
  2. Listens on the /robot/cmd topic to receive control commands
     - LED:ON / LED:OFF  -> Simulates turning the LED on/off
     - SAY:<text>        -> Receives a greeting and replies
     - STATUS            -> Triggers an immediate status report

Communication model:
  /robot/status  <- publishes (String)  -> subscribed by the Host PC
  /robot/cmd     <- subscribes (String) <- published by the Host PC
"""

import os
import subprocess
import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class RobotStatusNode(Node):
    """J501 robot status node - the robot side of the bidirectional communication"""

    def __init__(self):
        # Call the parent class constructor and set the node name to 'robot_status'
        super().__init__('robot_status')

        # Create a publisher: publishes String messages on the /robot/status topic
        # The argument 10 is the QoS (Quality of Service) depth, i.e. the buffer queue length
        self.status_pub = self.create_publisher(String, '/robot/status', 10)

        # Create a subscriber: listens for String messages on the /robot/cmd topic
        # The self.cmd_callback callback is invoked automatically when a message arrives
        self.cmd_sub = self.create_subscription(
            String, '/robot/cmd', self.cmd_callback, 10
        )

        # Heartbeat counter: incremented by 1 on every status publication,
        # used to detect whether the node is alive
        self.heartbeat = 0

        # Create a timer: calls self.publish_status every 2.0 seconds
        # This is the standard way to implement periodic tasks in ROS 2
        self.timer = self.create_timer(2.0, self.publish_status)

        # Print startup information so it is easy to confirm the node is running properly
        self.get_logger().info('🤖 J501 机器人状态节点已启动')
        self.get_logger().info('   发布话题: /robot/status')
        self.get_logger().info('   订阅话题: /robot/cmd')

    def publish_status(self):
        """Timer callback: collects system status and publishes it to /robot/status"""
        self.heartbeat += 1

        # Collect the three system metrics
        cpu_temp = self._get_cpu_temp()      # CPU temperature
        mem_usage = self._get_mem_usage()    # memory usage
        disk_usage = self._get_disk_usage()  # disk usage

        # Assemble the status string, example format: [#1] CPU=42.0°C | MEM=7898/32676MB(24%) | DISK=45G/116G(41%)
        msg = String()
        msg.data = (
            f'[#{self.heartbeat}] '
            f'CPU={cpu_temp}°C | '
            f'MEM={mem_usage} | '
            f'DISK={disk_usage}'
        )

        # Publish the message to the topic
        self.status_pub.publish(msg)
        self.get_logger().info(f'📤 上报: {msg.data}')

    def cmd_callback(self, msg):
        """
        Command callback: called when a /robot/cmd message is received

        Supported command formats:
          LED:ON     -> turn the LED on (simulated)
          LED:OFF    -> turn the LED off (simulated)
          SAY:<text> -> receive a greeting and reply
          STATUS     -> report the status immediately
        """
        cmd = msg.data.strip()  # strip leading/trailing whitespace

        # Command parsing: dispatch to different handling logic based on the prefix
        if cmd.startswith('LED:'):
            # LED command: format is LED:ON or LED:OFF
            led_state = cmd.split(':')[1]
            if led_state.upper() == 'ON':
                self.get_logger().info('💡 收到指令: 点亮 LED（模拟）')
                # In a real project you could call GPIO pin control functions here
            elif led_state.upper() == 'OFF':
                self.get_logger().info('💡 收到指令: 熄灭 LED（模拟）')
            else:
                self.get_logger().warn(f'⚠️ 未知 LED 指令: {led_state}')

        elif cmd.startswith('SAY:'):
            # Greeting command: format is SAY:<any text>
            # split(':', 1) splits only on the first colon,
            # avoiding issues when the text itself contains colons
            text = cmd.split(':', 1)[1]
            self.get_logger().info(f'💬 收到问候: "{text}" -> 回复: 你好！我是 J501 机器人')

        elif cmd == 'STATUS':
            # Query command: trigger an immediate status report (without waiting for the timer)
            self.get_logger().info('📋 收到查询指令，立即上报状态')
            self.publish_status()

        else:
            # Unknown command: print a warning for easier debugging
            self.get_logger().warn(f'⚠️ 未知指令: "{cmd}"')

    def _get_cpu_temp(self):
        """Read the CPU temperature (°C) via the sysfs thermal_zone0 interface"""
        try:
            # On Jetson, the CPU temperature is exposed at /sys/class/thermal/thermal_zone0/temp
            # The value is in milli-degrees Celsius; divide by 1000 to convert to °C
            with open('/sys/class/thermal/thermal_zone0/temp', 'r') as f:
                return f'{int(f.read().strip()) / 1000:.1f}'
        except Exception:
            return 'N/A'

    def _get_mem_usage(self):
        """Read memory usage via the /proc/meminfo interface"""
        try:
            with open('/proc/meminfo', 'r') as f:
                lines = f.readlines()
            # /proc/meminfo format:
            #   line 0: MemTotal:  33489000 kB
            #   line 2: MemAvailable: 25400000 kB
            total = int(lines[0].split()[1])       # total memory (kB)
            avail = int(lines[2].split()[1])        # available memory (kB)
            used = (total - avail) / 1024           # used (MB)
            total_mb = total / 1024                 # total (MB)
            pct = (total - avail) / total * 100     # usage (%)
            return f'{used:.0f}/{total_mb:.0f}MB({pct:.0f}%)'
        except Exception:
            return 'N/A'

    def _get_disk_usage(self):
        """Read the disk usage of the root partition via the df command"""
        try:
            # Run df -h / to get the root partition usage
            result = subprocess.run(
                ['df', '-h', '/'],
                capture_output=True, text=True, timeout=2
            )
            # Output format:
            #   Filesystem      Size  Used Avail Use% Mounted on
            #   /dev/nvme0n1p1  116G   45G   65G  41% /
            # parts[2]=used, parts[1]=total, parts[4]=usage
            parts = result.stdout.strip().split('\n')[1].split()
            return f'{parts[2]}/{parts[1]}({parts[4]})'
        except Exception:
            return 'N/A'


def main(args=None):
    """Node entry function"""
    # Initialize the ROS 2 Python client library
    rclpy.init(args=args)

    # Create the node instance
    node = RobotStatusNode()

    try:
        # spin() blocks the current thread and keeps processing callbacks
        # (timers, subscribers, etc.) until Ctrl+C is received or the node is shut down
        rclpy.spin(node)
    except KeyboardInterrupt:
        node.get_logger().info('🤖 机器人状态节点已停止')

    # Clean up resources: destroy the node and shut down rclpy
    node.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
PYEOF
```

#### (3) コマンドコンソール（ホスト PC で実行）

このノードはホスト PC で実行されます。J501 のステータスをサブスクライブするとともに、ユーザーがコマンドラインから制御コマンドを送信できるようにします。コードも J501 上で作成し、後で `scp` を使ってホスト PC に同期します。

```bash
# [J501 local terminal] Create the command console node (to be synced to the Host PC later)
cat > ~/ros2_ws/src/j501_robot/j501_robot/command_console.py << 'PYEOF'
"""
Host PC command console (runs on the Host PC)

Features:
  1. Subscribes to the /robot/status topic and displays the system status reported by the J501 in real time
  2. Provides an interactive command line; the user can send control commands to the J501 by entering a number
  3. Uses a multi-threaded executor to handle subscription callbacks and user input simultaneously

Numeric command mapping:
  1 -> LED:ON      turn the robot LED on
  2 -> LED:OFF     turn the robot LED off
  3 -> SAY:你好     send a greeting
  4 -> STATUS      request an immediate status report
  0 -> quit        exit the console

Communication model:
  /robot/status  <- subscribes (String) <- published by the J501
  /robot/cmd     <- publishes (String)  -> subscribed by the J501
"""

import sys
import threading
import rclpy
from rclpy.node import Node
from rclpy.executors import MultiThreadedExecutor
from std_msgs.msg import String

# Numeric command mapping: user enters a number -> the corresponding command string
# This way the user only needs to enter a number instead of memorizing the full command format
CMD_MAP = {
    '1': 'LED:ON',       # turn the LED on
    '2': 'LED:OFF',      # turn the LED off
    '3': 'SAY:你好J501，我是Host PC',  # send a greeting
    '4': 'STATUS',       # request an immediate status report
    '0': 'quit',         # exit the console
}


class CommandConsoleNode(Node):
    """Host PC command console node - the Host PC side of the bidirectional communication"""

    def __init__(self):
        # Call the parent class constructor and set the node name to 'command_console'
        super().__init__('command_console')

        # Create a subscriber: listens to the /robot/status topic published by the J501
        # The self.status_callback callback is invoked automatically when a message arrives
        self.status_sub = self.create_subscription(
            String, '/robot/status', self.status_callback, 10
        )

        # Create a publisher: sends control commands to the J501 on the /robot/cmd topic
        self.cmd_pub = self.create_publisher(String, '/robot/cmd', 10)

        # Print startup information and the command menu
        self.get_logger().info('🖥️  Host PC 指令控制台已启动')
        self.get_logger().info('   订阅话题: /robot/status')
        self.get_logger().info('   发布话题: /robot/cmd')
        self.get_logger().info('')
        self.get_logger().info('可用指令（输入数字即可）:')
        self.get_logger().info('  1 - 点亮机器人 LED')
        self.get_logger().info('  2 - 熄灭机器人 LED')
        self.get_logger().info('  3 - 发送问候语')
        self.get_logger().info('  4 - 请求立即上报状态')
        self.get_logger().info('  0 - 退出控制台')
        self.get_logger().info('')

    def status_callback(self, msg):
        """Status callback: called when a J501 status message is received"""
        self.get_logger().info(f'📥 收到机器人状态: {msg.data}')

    def send_cmd(self, cmd_text):
        """Send a control command to the /robot/cmd topic"""
        msg = String()
        msg.data = cmd_text
        self.cmd_pub.publish(msg)
        self.get_logger().info(f'📤 发送指令: {cmd_text}')


def main(args=None):
    """Node entry function"""
    # Initialize the ROS 2 Python client library
    rclpy.init(args=args)
    node = CommandConsoleNode()

    # Use a multi-threaded executor (MultiThreadedExecutor)
    # Reason: the default single-threaded executor cannot process subscription callbacks
    # while input() is blocking. The multi-threaded executor can process callbacks in one
    # thread and handle user input in another thread
    executor = MultiThreadedExecutor()
    executor.add_node(node)

    def input_loop():
        """
        User input loop (runs in a separate thread)

        Reads the number entered by the user, maps it to the full command via CMD_MAP,
        and sends it. Enter 0 or press Ctrl+C to exit
        """
        while rclpy.ok():
            try:
                # input() blocks the current thread waiting for user input
                user_input = input().strip()

                # Look up the command corresponding to the number
                cmd = CMD_MAP.get(user_input)
                if cmd is None:
                    # The user entered something not in the mapping table;
                    # send it as a raw command directly
                    cmd = user_input

                if cmd.lower() == 'quit':
                    break

                # Send the command to the J501
                node.send_cmd(cmd)

            except EOFError:
                # Non-interactive environments (e.g. piped input) trigger EOFError
                break

    # Start the input thread (daemon=True means it terminates automatically
    # when the main program exits)
    thread = threading.Thread(target=input_loop, daemon=True)
    thread.start()

    try:
        # spin() blocks the main thread and keeps processing subscription callbacks
        executor.spin()
    except KeyboardInterrupt:
        pass

    node.get_logger().info('🖥️  控制台已退出')
    node.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
PYEOF
```

#### (4) エントリーポイントの設定

```bash
# [J501 local terminal] Edit setup.py
cat > ~/ros2_ws/src/j501_robot/setup.py << 'EOF'
from setuptools import setup

package_name = 'j501_robot'

setup(
    name=package_name,
    version='0.1.0',
    packages=[package_name],
    data_files=[
        ('share/ament_index/resource_index/packages',
            ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='seeed',
    maintainer_email='seeed@todo.todo',
    description='J501 robot status publisher and command console',
    license='MIT',
    tests_require=['pytest'],
    entry_points={
        'console_scripts': [
            'robot_status = j501_robot.robot_status:main',
            'console = j501_robot.command_console:main',
        ],
    },
)
EOF
```

#### (5) ビルド

```bash
# [J501 local terminal] Build the package
cd ~/ros2_ws
colcon build --packages-select j501_robot --symlink-install
```

**実際の出力：**

```
--- stderr: j501_robot
---
Finished <<< j501_robot [2.45s]

Summary: 1 package finished [2.45s]
```

```bash
# [J501 local terminal - terminal 1] Run the robot status node
source ~/ros2_ws/install/setup.bash
ros2 run j501_robot robot_status
```

**実際の出力（ロボットのステータス）：**

```
[INFO] [robot_status]: 🤖 J501 机器人状态节点已启动
[INFO] [robot_status]:    发布话题: /robot/status
[INFO] [robot_status]:    订阅话题: /robot/cmd
[INFO] [robot_status]: 📤 上报: [#1] CPU=42.0°C | MEM=7898/32676MB(24%) | DISK=45G/116G(41%)
[INFO] [robot_status]: 📤 上报: [#2] CPU=42.1°C | MEM=7900/32676MB(24%) | DISK=45G/116G(41%)
```

```bash
# [J501 local terminal - terminal 2] Send a command for testing
source /opt/ros/humble/setup.bash
ros2 topic pub --once /robot/cmd std_msgs/String "data: 'LED:ON'"
```

**実際の出力（ターミナル 1 がコマンドを受信）：**

```
[INFO] [robot_status]: 💡 收到指令: 点亮 LED（模拟）
```

```bash
# [J501 local terminal - terminal 2] Send a greeting (same as command 3 in the console's CMD_MAP)
ros2 topic pub --once /robot/cmd std_msgs/String "data: 'SAY:你好J501，我是Host PC'"
```

**実際の出力（ターミナル 1 がコマンドを受信）：**

```
[INFO] [robot_status]: 💡 收到问候: "你好J501，我是Host PC" -> 回复: 你好！我是 J501 机器人
```

> **確認**：単一マシン上での双方向通信は正常に動作し、ステータスのパブリッシュとコマンドへの応答の両方が機能します。

### 1.4.5 マシン間通信のデモ：J501 ロボットの遠隔操作

ROS 2 の分散通信は DDS に基づいています。異なるホスト上のノードはマルチキャストを介して互いを自動的に検出し、ポイントツーポイント通信を確立します（2 台のマシン間にルーターがない場合は、`ROS_DOMAIN_ID` を手動で設定できます）。

#### (1) ネットワークトポロジー

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.5_network_topology.png" alt="ROS 2 cross-machine communication topology diagram" /></div>

#### (2) コードをホスト PC に同期する

マシン間で実行するには、ホスト PC にも同じパッケージが必要です。J501 から `scp` を使って同期します：

```bash
# [Host PC terminal] Sync the j501_robot package from the J501
mkdir -p ~/ros2_ws/src
scp -r J501:~/ros2_ws/src/j501_robot ~/ros2_ws/src/

# Build on the Host PC
cd ~/ros2_ws
colcon build --packages-select j501_robot --symlink-install
```

#### (3) マシン間通信デモの開始

**ステップ 1：J501 でロボットのステータスノードを実行する**

```bash
# [J501 local terminal] Start the robot status publisher
source ~/ros2_ws/install/setup.bash
ros2 run j501_robot robot_status
```

**実際の出力（J501）：**

```
[INFO] [robot_status]: 🤖 J501 机器人状态节点已启动
[INFO] [robot_status]:    发布话题: /robot/status
[INFO] [robot_status]:    订阅话题: /robot/cmd
[INFO] [robot_status]: 📤 上报: [#1] CPU=42.0°C | MEM=7898/32676MB(24%) | DISK=45G/116G(41%)
[INFO] [robot_status]: 📤 上报: [#2] CPU=42.1°C | MEM=7900/32676MB(24%) | DISK=45G/116G(41%)
```

**ステップ 2：ホスト PC でコマンドコンソールを起動する**

```bash
# [Host PC terminal] Start the command console
source ~/ros2_ws/install/setup.bash
ros2 run j501_robot console
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.5_hostpc_console.png" alt="Host PC command console started" /></div>

**実際の出力（ホスト PC が J501 のステータスを自動的に受信）：**

```
[INFO] [command_console]: 🖥️  Host PC 指令控制台已启动
[INFO] [command_console]:    订阅话题: /robot/status
[INFO] [command_console]:    发布话题: /robot/cmd
[INFO] [command_console]:
[INFO] [command_console]: 可用指令（输入数字即可）:
[INFO] [command_console]:   1 - 点亮机器人 LED
[INFO] [command_console]:   2 - 熄灭机器人 LED
[INFO] [command_console]:   3 - 发送问候语
[INFO] [command_console]:   4 - 请求立即上报状态
[INFO] [command_console]:   0 - 退出控制台
[INFO] [command_console]:
[INFO] [command_console]: 📥 收到机器人状态: [#1] CPU=42.0°C | MEM=7898/32676MB(24%) | DISK=45G/116G(41%)
[INFO] [command_console]: 📥 收到机器人状态: [#2] CPU=42.1°C | MEM=7900/32676MB(24%) | DISK=45G/116G(41%)
```

**ステップ 3：ホスト PC から制御コマンドを送信する**

コンソールに数字を入力して、対応するコマンドを送信します：

[🎬 マシン間通信のデモ動画（クリックして再生）](https://files.seeedstudio.com/1.4.5.3_cross_machine_demo.mp4)

`1` を入力します（LED を点灯）：

```
1
```

**実際の出力（ホスト PC）：**

```
[INFO] [command_console]: 📤 发送指令: LED:ON
```

**実際の出力（J501 が同時に受信）：**

```
[INFO] [robot_status]: 💡 收到指令: 点亮 LED（模拟）
```

`3` を入力します（挨拶を送信）：

```
3
```

**実際の出力（J501）：**

```
[INFO] [robot_status]: 💡 收到问候: "你好J501，我是Host PC" -> 回复: 你好！我是 J501 机器人
```

`4` を入力します（ステータスレポートの即時送信を要求）：

```
4
```

**実際の出力（J501 からの即時レポート）：**

```
[INFO] [robot_status]: 📋 收到查询指令，立即上报状态
[INFO] [robot_status]: 📤 上报: [#15] CPU=42.3°C | MEM=7905/32676MB(24%) | DISK=45G/116G(41%)
```

**実際の出力（ホスト PC が受信）：**

```
[INFO] [command_console]: 📥 收到机器人状态: [#15] CPU=42.3°C | MEM=7905/32676MB(24%) | DISK=45G/116G(41%)
```

`0` を入力してコンソールを終了します：

```
0
```

> **確認**：ホスト PC は J501 からのステータスレポートを正常にサブスクライブし、J501 はホスト PC からの制御コマンドを正常に受信しています。マシン間の双方向通信は正常に動作しています！

#### (4) リモートトピックの確認

```bash
# [Host PC terminal] List the topics published on the J501
ros2 topic list
```

**実際の出力：**

```
/parameter_events
/robot/cmd
/robot/status
/rosout
```

```bash
# [Host PC terminal] Inspect the /robot/status topic
ros2 topic info /robot/status
ros2 topic hz /robot/status
ros2 topic echo /robot/status --once
```

**実際の出力：**

```
Type: std_msgs/msg/String
Publisher count: 1
Subscriber count: 1
---
average rate: 0.5 Hz
---
data: '[#3] CPU=42.1°C | MEM=7900/32676MB(24%) | DISK=45G/116G(41%)'
---
```

```bash
# [Host PC terminal] List the remote nodes
ros2 node list
```

**実際の出力：**

```
/command_console
/robot_status
```

> **確認**：`/robot_status` ノードは J501 上で、`/command_console` ノードはホスト PC 上で動作しています。DDS はマシン間でノードを自動的に検出しました。

#### (5) CycloneDDS の設定（任意の最適化）

デフォルトの DDS 検出が不安定な場合は、CycloneDDS に切り替えることができます：

```bash
# [J501 local terminal] Install CycloneDDS
sudo apt install -y ros-humble-rmw-cyclonedds-cpp

# Configure the default DDS implementation
echo 'export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp' >> ~/.bashrc
source ~/.bashrc
```

```bash
# [Host PC terminal] Configure CycloneDDS the same way
sudo apt install -y ros-humble-rmw-cyclonedds-cpp
echo 'export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp' >> ~/.bashrc
source ~/.bashrc
```

```bash
# [Host PC -> J501 SSH] Verify the DDS implementation
ssh J501 'echo $RMW_IMPLEMENTATION'
```

**実際の出力：**

```
rmw_cyclonedds_cpp
```

#### (6) ROS\_DOMAIN\_ID による分離（任意）

ネットワーク上に複数の ROS 2 デバイスグループがある場合は、`ROS_DOMAIN_ID` を使用して通信ドメインを分離できます：

```bash
# [J501 local terminal] Set DOMAIN_ID to 42
echo 'export ROS_DOMAIN_ID=42' >> ~/.bashrc
source ~/.bashrc
```

```bash
# [Host PC terminal] Set the same DOMAIN_ID
echo 'export ROS_DOMAIN_ID=42' >> ~/.bashrc
source ~/.bashrc
```

> **注**：同じ `ROS_DOMAIN_ID` を持つノード同士のみが互いを検出できます。有効な値は 0～101 です（デフォルトグループとの競合を防ぐため、0 と 1 は避けることを推奨します）。

### 1.4.6 Isaac ROS の紹介と image\_pipeline の検証

Isaac ROS は、NVIDIA が提供するハードウェアアクセラレーション対応の ROS 2 パッケージ群です。Jetson の GPU、DLA、PVA などのアクセラレータを活用して、高性能な認識処理を実現します。このセクションでは、まず Isaac ROS のエコシステムを紹介し、次に `isaac_ros_image_pipeline` のサンプルを実行して GPU アクセラレーションによる画像処理を検証します。

> **参考資料**：
>
> - Isaac ROS 公式ドキュメント：[NVIDIA Isaac ROS 3.2](https://nvidia-isaac-ros.github.io/v/release-3.2/)
> - Image Pipeline リポジトリ：[isaac_ros_image_pipeline](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_image_pipeline)

#### (1) Isaac ROS の主要パッケージ

| パッケージ                       | 機能                                                        | アクセラレータ |
| ----------------------------- | --------------------------------------------------------------- | ----------- |
| `isaac_ros_image_pipeline`    | 画像形式の変換、歪み補正、切り抜き、拡大縮小    | GPU + PVA   |
| `isaac_ros_apriltag`          | AprilTag ビジュアルタグの検出                                   | GPU + DLA   |
| `isaac_ros_stereo_image_proc` | ステレオビジョンによる深度推定                                  | GPU         |
| `isaac_ros_nitros`            | NITROS アクセラレーション推論パイプライン                           | GPU + DLA   |
| `isaac_ros_dnn_inference`     | ディープラーニング推論（TensorRT）                              | GPU + DLA   |

> **Isaac ROS と従来の image\_pipeline の比較**：従来の `image_pipeline` は CPU 上で各ピクセルを約 3 回処理します（歪み補正、拡大縮小、色変換）。一方、`isaac_ros_image_pipeline` は GPU と専用ハードウェアエンジンを使用して同じ処理を実行し、CPU 使用率をほぼゼロに抑えます。

#### (2) システム要件と前提条件

| 項目                     | 要件                                      | J501 の状態   |
| ------------------------ | ------------------------------------------------ | -------------------- |
| ハードウェア                 | Jetson Orin（Nano 4GB は非推奨）           | AGX Orin 32GB        |
| JetPack                  | 6.1 または 6.2                                       | 6.2.1（L4T 36.4.4）   |
| ROS 2                    | Humble                                           | インストール済み            |
| Docker                   | 27.2.0 以降（Isaac ROS 3.2 に必要）              | 29.6.2               |
| NVIDIA Container Toolkit | GPU パススルーの設定済み                       | 設定済み           |
| VPI                      | 3.x（PVA アクセラレーションに必要）              | 3.2.4                |
| ディスク容量               | 30GB 以上（コンテナイメージ + データ）                  | 65GB 利用可能       |

```bash
# [Host PC -> J501 SSH] Verify the Isaac ROS prerequisites
ssh J501 'echo "=== JetPack ==="; cat /etc/nv_tegra_release 2>/dev/null | head -1; echo "=== Docker ==="; docker --version; echo "=== ROS2 ==="; source /opt/ros/humble/setup.bash && echo "ROS_DISTRO=$ROS_DISTRO"; echo "=== VPI ==="; dpkg -l | grep -i "nvidia-vpi " | awk "{print \$2, \$3}"; echo "=== 磁盘 ==="; df -h / | tail -1'
```

**実際の出力：**

```
=== JetPack ===
# R36 (release), REVISION: 4.4, GCID: 34842085, BOARD: t186ref, EABI: aarch64
=== Docker ===
Docker version 29.6.2, build dfc4efb
=== ROS2 ===
ROS_DISTRO=humble
=== VPI ===
nvidia-vpi 6.2.1+b38
=== 磁盘 ===
/dev/nvme0n1p1  116G   46G   65G  42% /
```

> **重要な確認事項**：JetPack R36.4.4 は Isaac ROS 3.2 に対応し、Docker 29.6.2 は 27.2.0 以上の要件を満たし、VPI 3.2.4 は PVA アクセラレーションをサポートしています。また、65GB のディスク容量を利用できます。

#### (3) Isaac ROS 開発環境のセットアップ（Docker を使用）

NVIDIA は、開発に Isaac ROS Dev Docker イメージを使用することを強く推奨しています。このイメージは、適切なバージョンの依存関係と Isaac Apt リポジトリを自動的に設定します。

**ステップ 1：isaac\_ros\_common リポジトリをクローンする**

```bash
# [J501 local terminal] Clone the Isaac ROS common utilities repository
mkdir -p ~/isaac_ros_ws/src
cd ~/isaac_ros_ws
git clone https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common.git ~/isaac_ros_ws/src/isaac_ros_common
```

**ステップ 2：Isaac ROS Dev コンテナを起動する**

```bash
# [J501 local terminal] Start the development container (the image is pulled automatically on first run, about 15-20 minutes)
cd ~/isaac_ros_ws/src/isaac_ros_common/scripts
./run_dev.sh
```

> **注**：`run_dev.sh` は JetPack のバージョンに一致する Isaac ROS Dev イメージを自動的に取得し、ワークスペースと GPU デバイスをマウントしてから、コンテナ内の対話型ターミナルを起動します。初回に取得するイメージは約 5～8GB あるため、ネットワーク接続が良好であることを確認してください。

**ステップ 3：コンテナ内の環境を確認する**

```bash
# [Inside the Isaac ROS Dev container] Verify the environment inside the container
ros2 topic list
echo "ROS_DISTRO=$ROS_DISTRO"
nvidia-smi
```

> **期待される出力**：コンテナ内で `ROS_DISTRO=humble` が設定され、`nvidia-smi` に Orin GPU が表示されます。これは GPU パススルーが機能していることを示します。

#### (4) isaac\_ros\_image\_pipeline のサンプルを実行する

**ステップ 1：image\_pipeline リポジトリをクローンする**

```bash
# [Inside the Isaac ROS Dev container] Clone the image_pipeline repository
cd /workspaces/isaac_ros_ws/src
git clone https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_image_pipeline.git
```

**ステップ 2：依存関係をインストールしてビルドする**

```bash
# [Inside the Isaac ROS Dev container] Install ROS 2 dependencies
cd /workspaces/isaac_ros_ws
sudo apt-get update
rosdep install --from-paths src --ignore-src -y --rosdistro humble

# Build the image_pipeline packages
colcon build --packages-select isaac_ros_image_proc isaac_ros_image_pipeline
```

**ステップ 3：画像処理のサンプルを実行する**

```bash
# [Inside the Isaac ROS Dev container - terminal 1] Start the isaac_ros_image_proc undistortion node
source /workspaces/isaac_ros_ws/install/setup.bash
ros2 launch isaac_ros_image_proc isaac_ros_image_proc.launch.py
```

```bash
# [Inside the Isaac ROS Dev container - terminal 2] List the topics
source /workspaces/isaac_ros_ws/install/setup.bash
ros2 topic list
ros2 topic info /image_rect_color
```

> **期待される出力**：
>
> ```
> /image_rect_color
> /image_raw
> /parameter_events
> /rosout
> ```
>
> `/image_raw` は入力画像、`/image_rect_color` は GPU による歪み補正後の出力画像です。

**ステップ 4：CPU と GPU のパフォーマンスを比較する（任意）**

```bash
# [Inside the Isaac ROS Dev container] Watch GPU utilization
watch -n 1 nvidia-smi
```

> **確認ポイント**：`isaac_ros_image_proc` の実行中は、CPU 使用率が低いまま、GPU 使用率が明らかに上昇するはずです。従来の `image_proc`（CPU 版）と比較すると、CPU 使用率が大幅に低下します。

#### (5) 後続で使用するインターフェース

> **後続コースとの関連**：
>
> - **M2.2** では `isaac_ros_image_pipeline` を使用して、カメラ画像の歪み補正と形式変換を GPU で高速化します
> - **M2.4** では `isaac_ros_apriltag` を使用して、ビジュアルタグによる自己位置推定を実装します
> - **M4.2** では `isaac_ros_dnn_inference` を使用して、物体検出の推論を実装します

> **注**：Isaac ROS の完全なインストールと詳細な実習は、M2 の知覚層コースで扱います。このセクションでは、Docker + GPU パススルー + ROS 2 Humble が連携して動作することを確認し、基本環境の利用可能性のみを検証します。

### 1.4.7 よくある質問

| 問題                          | 原因                                  | 解決策                                                  |
| -------------------------------- | -------------------------------------- | --------------------------------------------------------- |
| `ros2: command not found`        | 環境変数が読み込まれていない      | `source /opt/ros/humble/setup.bash`                       |
| `colcon: command not found`      | colcon がインストールされていない                   | `sudo apt install python3-colcon-common-extensions`       |
| 他のマシンのトピックが表示されない | 同じサブネット上にないか、ファイアウォールによってブロックされている | `ping` で接続を確認し、`sudo ufw allow` でポートを開く |
| `RMW_IMPLEMENTATION` が設定されていない     | デフォルトで FastDDS が使用される             | `export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp`            |
| `rosdep` コマンドが見つからない       | rosdep がインストールされていない                   | `sudo apt install python3-rosdep`                         |
| Python ノードへの変更が反映されない | `--symlink-install` が使用されていない | `colcon build --symlink-install --packages-select <pkg>`  |
| `entry_points` エラー             | setup.py で console\_scripts が設定されていない | `entry_points` のノード名を確認する               |
| talker は動作するが listener が何も受信しない | DDS の検出に失敗した       | CycloneDDS への切り替え、または `ROS_DOMAIN_ID` の設定を試す |
| `Could not find package`         | apt のソースが更新されていない                | `sudo apt update && sudo apt install ros-humble-<pkg>`    |
| 中国語のトピック名が文字化けする  | ロケールが UTF-8 に設定されていない                | `sudo locale-gen en_US en_US.UTF-8 && sudo update-locale` |

<br />

***

> **M1 モジュールのまとめ**
>
> セクション 1.1～1.4 を通じて、以下を完了しました：
>
> - **1.1** ハードウェアプラットフォームの分析 — J501 のインターフェース、仕様、ハードウェアの検証方法を学習
> - **1.2** システムの書き込みと設定 — JetPack 6.2 の書き込み、電源モードの切り替え、不足しているソフトウェアのインストール
> - **1.3** コンテナ化された開発環境 — Docker + NVIDIA Runtime + VS Code Remote + Jupyter Lab
> - **1.4** ROS 2 Humble — インストール、colcon ワークスペース、ノードの作成、マシン間通信
>
> **次のステップ**：M2 知覚層 — 「見る」ことから始め、複数の GMSL2 カメラと深度カメラを接続し、GPU を活用して画像処理を高速化します。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
