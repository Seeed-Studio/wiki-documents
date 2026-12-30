---
title: "面向移动机器人的 Jetson ROS 2 Humble 快速入门"
description: "移动机器人全栈课程：1.4 ROS 2 Humble 入门"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_getting_started_ros_humble
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 1.4 机器人软件中间件：ROS 2 Humble 快速入门

> **实际硬件环境**：reComputer Robotics J501（AGX Orin 32GB），L4T 36.4.4 / JetPack 6.2.1
>
> **主机**：Ubuntu 22.04.5 LTS，x86\_64

ROS 2（机器人操作系统 2）是机器人领域的标准软件中间件。它提供节点间通信、硬件抽象、功能包管理等能力，是后续所有机器人模块（导航、SLAM、机械臂控制）的基础。本节将在 J501 和主机上安装 ROS 2 Humble，编写发布者和订阅者节点，并实现跨机器通信。本章以“安装 ROS 2 → 运行第一个演示 → 配置工作空间”为主线，在 J501 和主机上准备 ROS 2 开发环境。

> **为什么选择 ROS 2 Humble？** Humble Hawksbill 是 ROS 2 的长期支持（LTS）版本，支持至 2027 年 5 月，与 Ubuntu 22.04 + JetPack 6.2 完美匹配。
>
> **环境说明**：本章以 J501 内置的 Ubuntu 22.04 系统和运行 Ubuntu 22.04（x86）的主机为例。两端均使用 FishROS 一键脚本安装 ROS 2（详见 1.4.2 (2)）；从源码构建等其他安装方法可参照操作。

### 1.4.1 ROS 2 架构概述

本节介绍 ROS 2 和 DDS 的概念及其协作方式；详细背景请参阅[官方文档](https://docs.ros.org/en/humble/index.html)。

#### (1) 核心概念

| 概念          | 描述                                                             | 类比                 |
| ---------------- | ----------------------------------------------------------------------- | ----------------------- |
| **节点**         | 最小执行单元；每个节点负责一个功能模块 | 程序中的函数 |
| **话题**        | 异步发布/订阅通信，适用于传感器数据流 | 广播电台         |
| **服务**      | 同步请求/响应通信，适用于一次性命令 | 函数调用         |
| **动作**       | 长时间运行的任务（支持反馈和取消），适用于导航等场景 | 异步任务    |
| **参数**    | 节点的运行时配置                                         | 命令行参数  |
| **DDS**          | 底层中间件，负责数据传输               | TCP/IP                  |

#### (2) DDS 中间件

ROS 2 默认使用 DDS（数据分发服务）作为底层通信中间件。在 Jetson 平台上，默认使用 CycloneDDS（其性能优于默认的 FastDDS）。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.1_dds_architecture.png" alt="ROS 2 + DDS communication architecture diagram" /></div>

#### (3) 通信模型对比

| 特性              | 话题           | 服务      | 动作                              |
| -------------------- | --------------- | ------------ | ----------------------------------- |
| 通信模式   | 发布/订阅 | 请求/响应 | 目标/反馈/结果            |
| 同步性        | 异步    | 同步  | 异步                        |
| 使用场景            | 传感器数据流 | 一次性命令 | 导航和抓取等长时间任务 |
| 示例              | `/camera/image` | `/set_speed` | `/navigate_to_pose`                 |

### 1.4.2 安装 ROS 2 Humble

J501 未预装 ROS 2 Humble，需要手动安装。本节提供两种安装方法。

#### (1) 方法一：FishROS 一键安装（推荐）

FishROS（社区版 ROS 一键安装程序）是由中国 ROS 社区维护的一键安装工具。它会自动配置国内镜像源，非常适合中国的网络环境。

```bash
# [J501 local terminal] Install ROS 2 with one click using FishROS
wget http://fishros.com/install -O fishros && . fishros
```

安装过程中的关键交互选项：

1. 选择 `1`（一键安装 ROS/ROS2）
2. 选择 `2`（ROS 2 Humble）
3. 选择 `1`（完整桌面版，包含 rviz 和 rqt 等可视化工具）
4. 等待安装完成（约 10-20 分钟，取决于网络状况）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_step1.png" alt="FishROS installation - Step 1" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_step2.png" alt="FishROS installation - Step 2" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_step3.png" alt="FishROS installation - Step 3" /></div>

```bash
# [J501 local terminal] Verify the installation
source /opt/ros/humble/setup.bash
ros2 --version 2>/dev/null || ros2 doctor --report | grep "distribution"
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_done.png" alt="Installation complete and verified" /></div>

**实际输出：**

```
distribution: humble
```

#### (2) 方法二：使用官方 apt 安装

如果 FishROS 安装失败，可以从官方软件源手动安装：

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

> **注意**：在中国访问官方软件源的速度较慢，因此推荐使用 FishROS 方法。`ros-dev-tools` 包含 `colcon` 和 `rosdep` 等开发工具。

#### (3) 配置环境变量

> **注意**：如果使用 FishROS（方法一）安装，脚本已自动将 `source /opt/ros/humble/setup.bash` 写入 `~/.bashrc`。可以跳过添加步骤，直接进行验证。

首先，检查环境变量是否已经配置：

```bash
# [J501 local terminal] Check whether the ROS environment variables are already in bashrc
grep "setup.bash" ~/.bashrc
```

- 如果输出包含 `source /opt/ros/humble/setup.bash`，则说明已经配置，跳过下一步。
- 如果没有输出，请运行以下命令手动添加：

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

**实际输出：**

```
humble
/opt/ros/humble
```

```bash
# [Host PC -> J501 SSH] Verify the environment variables (non-interactive SSH requires manual sourcing)
ssh J501 'source /opt/ros/humble/setup.bash && echo $ROS_DISTRO && echo "$AMENT_PREFIX_PATH" | tr ":" "\n" | head -3'
```

**实际输出：**

```
humble
/opt/ros/humble
```

#### (4) 在主机上安装 ROS 2

跨机器通信也需要在主机上安装 ROS 2 Humble。安装方法与 J501 相同：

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

**实际输出：**

```
humble
```

### 1.4.3 colcon 构建系统与工作空间管理

`colcon` 是 ROS 2 的官方构建系统，用于构建工作空间中的多个功能包。

#### (1) 创建工作空间

```bash
# [J501 local terminal] Create a ROS 2 workspace
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws
colcon build --symlink-install
```

**实际输出：**

```
Summary: 0 packages finished
```

> **注意**：`--symlink-install` 参数可使 Python 脚本的更改无需重新构建即可生效，建议在开发期间使用。首次构建时构建了 0 个软件包是正常的，因为 `src` 目录仍为空。

```bash
# [J501 local terminal] Source the workspace environment variables
echo 'source ~/ros2_ws/install/setup.bash' >> ~/.bashrc
source ~/.bashrc
```

#### (2) 常用 colcon 命令

| 命令                                  | 说明                                  |
| ---------------------------------------- | -------------------------------------------- |
| `colcon build`                           | 构建工作空间中的所有软件包          |
| `colcon build --packages-select <pkg>`   | 仅构建指定的软件包             |
| `colcon build --symlink-install`         | 符号链接安装（开发模式）      |
| `colcon list`                            | 列出工作空间中的所有软件包           |
| `colcon graph`                           | 显示软件包依赖关系图            |

### 1.4.4 编写发布者/订阅者节点

本节将构建一个**机器人指挥演示**：J501 作为机器人端，定期发布系统状态（CPU 温度、内存、磁盘），同时接收来自主机的控制命令（打开或关闭状态 LED、发送问候）。该演示模拟了真实机器人中“状态上报 + 命令下发”的双向通信模式。

#### (1) 创建 Python 软件包

```bash
# [J501 local terminal] Create a ROS 2 Python package
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_python j501_robot \
    --license MIT \
    --description "J501 robot status publisher and command console" \
    --dependencies rclpy std_msgs
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.4_create_pkg.png" alt="Creating a ROS 2 Python package" /></div>

**实际输出：**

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

> **注意**：使用 `--license MIT` 和 `--description` 参数可避免出现 `WARNING: Unknown license` 警告。支持的许可证包括 `Apache-2.0`、`MIT`、`BSD-3-Clause`、`GPL-3.0-only` 等。

#### (2) 机器人状态发布者（在 J501 上运行）

该节点模拟机器人定期上报自身状态：CPU 温度、内存使用率、磁盘使用率和“心跳”计数器。它还会监听控制命令话题，在收到问候时回复，并在收到 LED 命令时模拟打开或关闭 LED。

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

#### (3) 命令控制台（在主机上运行）

此节点在主机上运行。它订阅 J501 的状态，同时允许用户通过命令行发送控制命令。代码也在 J501 上创建，之后通过 `scp` 同步到主机。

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

#### (4) 配置入口点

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

#### (5) 构建

```bash
# [J501 local terminal] Build the package
cd ~/ros2_ws
colcon build --packages-select j501_robot --symlink-install
```

**实际输出：**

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

**实际输出（机器人状态）：**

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

**实际输出（终端 1 收到命令）：**

```
[INFO] [robot_status]: 💡 收到指令: 点亮 LED（模拟）
```

```bash
# [J501 local terminal - terminal 2] Send a greeting (same as command 3 in the console's CMD_MAP)
ros2 topic pub --once /robot/cmd std_msgs/String "data: 'SAY:你好J501，我是Host PC'"
```

**实际输出（终端 1 收到命令）：**

```
[INFO] [robot_status]: 💡 收到问候: "你好J501，我是Host PC" -> 回复: 你好！我是 J501 机器人
```

> **确认**：单机双向通信正常，状态发布和命令响应均正常工作。

### 1.4.5 跨机器通信演示：远程控制 J501 机器人

ROS 2 的分布式通信基于 DDS。不同主机上的节点通过多播自动发现彼此并建立点对点通信（如果两台机器之间没有路由器，可以手动配置 `ROS_DOMAIN_ID`）。

#### (1) 网络拓扑

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.5_network_topology.png" alt="ROS 2 cross-machine communication topology diagram" /></div>

#### (2) 将代码同步到主机

跨机器运行时，主机上也需要有相同的功能包。通过 `scp` 从 J501 同步：

```bash
# [Host PC terminal] Sync the j501_robot package from the J501
mkdir -p ~/ros2_ws/src
scp -r J501:~/ros2_ws/src/j501_robot ~/ros2_ws/src/

# Build on the Host PC
cd ~/ros2_ws
colcon build --packages-select j501_robot --symlink-install
```

#### (3) 启动跨机器演示

**步骤 1：在 J501 上运行机器人状态节点**

```bash
# [J501 local terminal] Start the robot status publisher
source ~/ros2_ws/install/setup.bash
ros2 run j501_robot robot_status
```

**实际输出（J501）：**

```
[INFO] [robot_status]: 🤖 J501 机器人状态节点已启动
[INFO] [robot_status]:    发布话题: /robot/status
[INFO] [robot_status]:    订阅话题: /robot/cmd
[INFO] [robot_status]: 📤 上报: [#1] CPU=42.0°C | MEM=7898/32676MB(24%) | DISK=45G/116G(41%)
[INFO] [robot_status]: 📤 上报: [#2] CPU=42.1°C | MEM=7900/32676MB(24%) | DISK=45G/116G(41%)
```

**步骤 2：在主机上运行命令控制台**

```bash
# [Host PC terminal] Start the command console
source ~/ros2_ws/install/setup.bash
ros2 run j501_robot console
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.5_hostpc_console.png" alt="Host PC command console started" /></div>

**实际输出（主机自动接收 J501 的状态）：**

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

**步骤 3：从主机发送控制命令**

在控制台中输入数字以发送相应的命令：

[🎬 跨机器通信演示视频（点击播放）](https://files.seeedstudio.com/1.4.5.3_cross_machine_demo.mp4)

输入 `1`（打开 LED）：

```
1
```

**实际输出（主机）：**

```
[INFO] [command_console]: 📤 发送指令: LED:ON
```

**实际输出（J501 同时接收）：**

```
[INFO] [robot_status]: 💡 收到指令: 点亮 LED（模拟）
```

输入 `3`（发送问候）：

```
3
```

**实际输出（J501）：**

```
[INFO] [robot_status]: 💡 收到问候: "你好J501，我是Host PC" -> 回复: 你好！我是 J501 机器人
```

输入 `4`（请求立即报告状态）：

```
4
```

**实际输出（J501 立即报告）：**

```
[INFO] [robot_status]: 📋 收到查询指令，立即上报状态
[INFO] [robot_status]: 📤 上报: [#15] CPU=42.3°C | MEM=7905/32676MB(24%) | DISK=45G/116G(41%)
```

**实际输出（主机接收）：**

```
[INFO] [command_console]: 📥 收到机器人状态: [#15] CPU=42.3°C | MEM=7905/32676MB(24%) | DISK=45G/116G(41%)
```

输入 `0` 退出控制台：

```
0
```

> **确认**：主机成功订阅了 J501 的状态报告，J501 也成功接收了主机的控制命令。双向跨机器通信运行正常！

#### (4) 检查远程话题

```bash
# [Host PC terminal] List the topics published on the J501
ros2 topic list
```

**实际输出：**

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

**实际输出：**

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

**实际输出：**

```
/command_console
/robot_status
```

> **确认**：`/robot_status` 节点运行在 J501 上，`/command_console` 节点运行在主机上；DDS 自动发现了跨机器的节点。

#### (5) 配置 CycloneDDS（可选优化）

如果默认的 DDS 发现机制不稳定，可以切换到 CycloneDDS：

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

**实际输出：**

```
rmw_cyclonedds_cpp
```

#### (6) ROS\_DOMAIN\_ID 隔离（可选）

如果网络中有多组 ROS 2 设备，可以使用 `ROS_DOMAIN_ID` 隔离通信域：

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

> **注意**：只有具有相同 `ROS_DOMAIN_ID` 的节点才能相互发现。有效值为 0-101（建议避免使用 0 和 1，以防与默认组冲突）。

### 1.4.6 Isaac ROS 简介与 image\_pipeline 验证

Isaac ROS 是 NVIDIA 提供的一组硬件加速 ROS 2 软件包。它利用 Jetson 的 GPU、DLA、PVA 和其他加速器实现高性能感知。本节首先介绍 Isaac ROS 生态系统，然后运行 `isaac_ros_image_pipeline` 示例以验证 GPU 加速图像处理。

> **参考资料**：
>
> - Isaac ROS 官方文档：[NVIDIA Isaac ROS 3.2](https://nvidia-isaac-ros.github.io/v/release-3.2/)
> - 图像处理流水线仓库：[isaac_ros_image_pipeline](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_image_pipeline)

#### (1) Isaac ROS 核心软件包

| 软件包                       | 功能                                                        | 加速器 |
| ----------------------------- | --------------------------------------------------------------- | ----------- |
| `isaac_ros_image_pipeline`    | 图像格式转换、去畸变、裁剪和缩放    | GPU + PVA   |
| `isaac_ros_apriltag`          | AprilTag 视觉标签检测                                   | GPU + DLA   |
| `isaac_ros_stereo_image_proc` | 立体视觉深度估计                                  | GPU         |
| `isaac_ros_nitros`            | NITROS 加速推理流水线                           | GPU + DLA   |
| `isaac_ros_dnn_inference`     | 深度学习推理（TensorRT）                              | GPU + DLA   |

> **Isaac ROS 与传统 image\_pipeline 的对比**：传统的 `image_pipeline` 在 CPU 上对每个像素处理约 3 次（去畸变、缩放、颜色转换），而 `isaac_ros_image_pipeline` 使用 GPU 和专用硬件引擎执行相同操作，CPU 占用率接近于零。

#### (2) 系统要求和先决条件

| 项目                     | 要求                                      | J501 上的状态   |
| ------------------------ | ------------------------------------------------ | -------------------- |
| 硬件                 | Jetson Orin（不推荐 Nano 4GB）           | AGX Orin 32GB        |
| JetPack                  | 6.1 或 6.2                                       | 6.2.1（L4T 36.4.4）   |
| ROS 2                    | Humble                                           | 已安装            |
| Docker                   | 27.2.0+（Isaac ROS 3.2 要求）              | 29.6.2               |
| NVIDIA Container Toolkit | 已配置 GPU 直通                       | 已配置           |
| VPI                      | 3.x（PVA 加速所需）              | 3.2.4                |
| 磁盘空间               | ≥30GB（容器镜像 + 数据）                  | 可用空间 65GB       |

```bash
# [Host PC -> J501 SSH] Verify the Isaac ROS prerequisites
ssh J501 'echo "=== JetPack ==="; cat /etc/nv_tegra_release 2>/dev/null | head -1; echo "=== Docker ==="; docker --version; echo "=== ROS2 ==="; source /opt/ros/humble/setup.bash && echo "ROS_DISTRO=$ROS_DISTRO"; echo "=== VPI ==="; dpkg -l | grep -i "nvidia-vpi " | awk "{print \$2, \$3}"; echo "=== 磁盘 ==="; df -h / | tail -1'
```

**实际输出：**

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

> **关键确认**：JetPack R36.4.4 对应 Isaac ROS 3.2，Docker 29.6.2 满足 ≥27.2.0 的要求，VPI 3.2.4 支持 PVA 加速，且有 65GB 可用磁盘空间。

#### (3) 搭建 Isaac ROS 开发环境（Docker 方式）

NVIDIA 强烈建议使用 Isaac ROS Dev Docker 镜像进行开发；该镜像会自动配置正确的依赖项版本和 Isaac Apt 软件仓库。

**步骤 1：克隆 isaac\_ros\_common 仓库**

```bash
# [J501 local terminal] Clone the Isaac ROS common utilities repository
mkdir -p ~/isaac_ros_ws/src
cd ~/isaac_ros_ws
git clone https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common.git ~/isaac_ros_ws/src/isaac_ros_common
```

**步骤 2：启动 Isaac ROS Dev 容器**

```bash
# [J501 local terminal] Start the development container (the image is pulled automatically on first run, about 15-20 minutes)
cd ~/isaac_ros_ws/src/isaac_ros_common/scripts
./run_dev.sh
```

> **注意**：`run_dev.sh` 会自动拉取与 JetPack 版本匹配的 Isaac ROS Dev 镜像，挂载工作空间和 GPU 设备，然后进入容器内的交互式终端。首次拉取的镜像约为 5-8GB，请确保网络连接良好。

**步骤 3：验证容器内的环境**

```bash
# [Inside the Isaac ROS Dev container] Verify the environment inside the container
ros2 topic list
echo "ROS_DISTRO=$ROS_DISTRO"
nvidia-smi
```

> **预期输出**：在容器内，`ROS_DISTRO=humble`，且 `nvidia-smi` 显示 Orin GPU，表明 GPU 直通正常工作。

#### (4) 运行 isaac\_ros\_image\_pipeline 示例

**步骤 1：克隆 image\_pipeline 仓库**

```bash
# [Inside the Isaac ROS Dev container] Clone the image_pipeline repository
cd /workspaces/isaac_ros_ws/src
git clone https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_image_pipeline.git
```

**步骤 2：安装依赖并构建**

```bash
# [Inside the Isaac ROS Dev container] Install ROS 2 dependencies
cd /workspaces/isaac_ros_ws
sudo apt-get update
rosdep install --from-paths src --ignore-src -y --rosdistro humble

# Build the image_pipeline packages
colcon build --packages-select isaac_ros_image_proc isaac_ros_image_pipeline
```

**步骤 3：运行图像处理示例**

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

> **预期输出**：
>
> ```
> /image_rect_color
> /image_raw
> /parameter_events
> /rosout
> ```
>
> `/image_raw` 是输入图像，`/image_rect_color` 是经过 GPU 畸变校正后的输出图像。

**步骤 4：比较 CPU 与 GPU 性能（可选）**

```bash
# [Inside the Isaac ROS Dev container] Watch GPU utilization
watch -n 1 nvidia-smi
```

> **验证要点**：运行 `isaac_ros_image_proc` 时，GPU 利用率应明显上升，而 CPU 利用率保持较低。与传统的 `image_proc`（CPU 版本）相比，CPU 使用率显著下降。

#### (5) 预留接口

> **后续课程衔接**：
>
> - **M2.2** 将使用 `isaac_ros_image_pipeline` 实现相机图像的 GPU 加速畸变校正和格式转换
> - **M2.4** 将使用 `isaac_ros_apriltag` 实现视觉标签定位
> - **M4.2** 将使用 `isaac_ros_dnn_inference` 实现目标检测推理

> **注意**：Isaac ROS 的完整安装和深入实践将在 M2 感知层课程中介绍。本节仅验证基础环境的可用性，确保 Docker + GPU 直通 + ROS 2 Humble 能够协同工作。

### 1.4.7 常见问题

| 问题                          | 原因                                  | 解决方案                                                  |
| -------------------------------- | -------------------------------------- | --------------------------------------------------------- |
| `ros2: command not found`        | 未加载环境变量      | `source /opt/ros/humble/setup.bash`                       |
| `colcon: command not found`      | 未安装 colcon                   | `sudo apt install python3-colcon-common-extensions`       |
| 无法看到另一台机器的话题 | 不在同一子网，或被防火墙阻止 | 使用 `ping` 确认连通性；使用 `sudo ufw allow` 开放端口 |
| 未设置 `RMW_IMPLEMENTATION`     | 默认使用 FastDDS             | `export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp`            |
| 找不到 `rosdep` 命令       | 未安装 rosdep                   | `sudo apt install python3-rosdep`                         |
| 对 Python 节点的修改未生效 | 未使用 `--symlink-install` | `colcon build --symlink-install --packages-select <pkg>`  |
| `entry_points` 错误             | 未在 setup.py 中配置 console\_scripts | 检查 `entry_points` 中的节点名称               |
| talker 运行正常，但 listener 未收到任何消息 | DDS 发现失败       | 尝试切换到 CycloneDDS 或配置 `ROS_DOMAIN_ID` |
| `Could not find package`         | 未更新 apt 软件源                | `sudo apt update && sudo apt install ros-humble-<pkg>`    |
| 中文话题名称乱码  | 区域设置未设为 UTF-8                | `sudo locale-gen en_US en_US.UTF-8 && sudo update-locale` |

<br />

***

> **M1 模块总结**
>
> 通过 1.1 至 1.4 四个章节，你已完成：
>
> - **1.1** 硬件平台分析——了解 J501 的接口、规格和硬件验证方法
> - **1.2** 系统烧录与配置——烧录 JetPack 6.2、切换电源模式、安装缺失的软件
> - **1.3** 容器化开发环境——Docker + NVIDIA Runtime + VS Code Remote + Jupyter Lab
> - **1.4** ROS 2 Humble——安装、colcon 工作空间、编写节点、跨机器通信
>
> **下一步**：M2 感知层——从“看见”开始，连接 GMSL2 多摄像头和深度相机，并利用 GPU 加速图像处理。

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
