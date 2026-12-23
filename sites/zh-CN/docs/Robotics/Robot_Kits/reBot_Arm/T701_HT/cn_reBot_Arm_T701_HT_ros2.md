---
title: reBot Arm T701 HT ROS 2 SDK
sidebar_label: ROS 2 SDK
toc_max_heading_level: 2
description: 在 Ubuntu 22.04 和 ROS 2 Humble 上安装 T701 HT ROS 2 SDK，在 RViz2 中移动仿真左臂，再连接真机、读取反馈并控制关节和夹爪。
keywords:
  - reBot
  - T701 HT
  - ROS 2
  - Humble
  - RViz2
  - QP IK
slug: /rebot_t701_ht_ros2
last_update:
  date: 12/22/2026
  author: liujunjie
---

import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT ROS 2 SDK

使用 [T701 ROS 2 SDK](https://github.com/Welt-liu/T701_ROS2_SDK)，你可以在 RViz2 中查看机械臂模型，通过 ROS 2 话题和服务控制单臂或双臂。本教程先让仿真左臂的第一个关节（J1）往返一次，再演示如何连接真机、读取反馈和控制夹爪。

<GitHubStarButton
  owner="Welt-liu"
  repo="T701_ROS2_SDK"
  fallbackCount={0}
  ariaLabel="在 GitHub 上为 T701-HT ROS 2 SDK 点亮 Star"
/>

| 模式 | 硬件要求 | 启动状态 | 默认 ROS 域 |
| --- | --- | --- | --- |
| `sim` | 仅需电脑 | 已使能 | `20` |
| `real` | 机械臂、通信板和电源 | 只读反馈，手动使能 | `21` |

## 安装 SDK

使用 **Ubuntu 22.04、ROS 2 Humble 和系统 Python 3.10**。先按 [ROS 2 Humble 安装指南](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html) 配置软件源，在没有激活 Conda 的 Bash 终端中安装依赖。

```bash
sudo apt update
sudo apt install git python3-venv python3-pip python3-pytest \
  python3-colcon-common-extensions python3-numpy python3-scipy python3-yaml \
  python3-jinja2 python3-joblib \
  ros-humble-desktop ros-humble-control-msgs ros-humble-diagnostic-msgs \
  ros-humble-pinocchio ros-humble-hpp-fcl
```

克隆仓库并构建两个 ROS 2 包。`--system-site-packages` 让虚拟环境能使用上一步安装的 ROS 2、Pinocchio 和 FCL。

```bash
git clone https://github.com/Welt-liu/T701_ROS2_SDK.git
cd T701_ROS2_SDK
python3.10 -m venv --system-site-packages .venv
.venv/bin/python -m pip install \
  'numpy>=1.23,<2' 'scipy>=1.9,<2' 'PyYAML>=6,<7' 'osqp>=1,<2' pytest
./build.sh
```

看到 `Build complete` 后，在包含 `start.sh` 的目录里打开两个终端。**终端 A 运行驱动，终端 B 发送命令**。`start.sh` 会自动加载 ROS 2 工作空间。

## 在 RViz2 中移动左臂

仿真无需连接机械臂或安装电机库。在**终端 A** 启动左臂，启用 V2 可动夹指模型，保持终端运行。

```bash
./start.sh sim arms:=left gripper_model:=true
```

终端显示 `SIMULATION`，RViz2 打开机器人模型。将 **Fixed Frame** 设为 `base_link`。没有图形桌面时，在启动命令末尾加 `rviz:=false`，通过终端查看关节角度。

![RViz2 中的 T701 HT 模型和坐标系](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png)

在**终端 B** 读取左臂的 7 个关节角，再让 J1 转动 `0.05 rad`（约 3°）并返回起点。

```bash
./start.sh sim demo --mode state --duration 3
./start.sh sim demo --mode joint --duration 5 --amplitude 0.05
```

查看 `Measured peaks`，应能看到类似 `left_joint1=0.0500` 的结果，单位为弧度。出现 `Home reached` 表示例程已完成回零。每次回零后，驱动都会禁用运动。

只想使用仿真时，保持终端 A 运行，直接跳到[更多运动例程](#更多运动例程)。仿真只更新关节状态，无法验证真实抓取、接触或重力下落。

## 连接真机

在终端 A 按 `Ctrl+C` 退出仿真。按[快速开始](https://wiki.seeedstudio.com/cn/rebot_t701_ht_getting_started/)完成装配、接线和零点确认。通信板固件需为 6.0.0 或更高版本。关闭其他占用通信板的程序。

:::warning[上电前检查]

固定底座，取下负载并清空夹爪。人员应在工作范围外，能立即操作硬件急停。确认运动、回零及失去保持力后可能下落的范围内没有桌面、线缆或另一条机械臂。

**即使只测试夹爪，例程正常结束时也会让所选机械臂的全部关节和夹爪回零。** 上电姿态可以偏离[零位](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/model_zero_pose.png)，回零行程可能远大于演示动作。无法确认空间时只读取状态。

:::

### 安装电机库

运行 `uname -m` 查看电脑架构。对于 `x86_64`，安装 SDK 随附的 HighTorque 6.1.1 修复版。

```bash
.venv/bin/python -m pip install --no-index --no-deps hardware_wheels/hightorque_robot-6.1.1+ros2.1-cp310-cp310-linux_x86_64.whl
.venv/bin/python -I -c 'from importlib.metadata import version; import hightorque_robot as h; print(h.__version__, version("hightorque-robot"))'
```

应输出 `6.1.1 6.1.1+ros2.1`。第二个版本号表示该构建包含串口退出修复。

在 `aarch64` 上，请按 [ARM64 安装说明](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/hardware_wheels/README.md)构建修复版并检查通信和退出。随附的 ARM64 原厂包缺少这项修复，尚未通过真机验证。

### 识别通信板

按[接线图](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/board_wiring.png)检查左右臂的 CAN 接口，通过 USB 将通信板连接到电脑。

| 机械臂 | 通信板 | USB 接口号 | 启动参数 |
| --- | --- | --- | --- |
| 左臂 | CAN1 | `00` | `arms:=left` |
| 右臂 | CAN2 | `02` | `arms:=right` |

```bash
for port in /dev/ttyACM* /dev/ttyUSB*; do
  [ -c "$port" ] || continue
  udevadm info -q property -n "$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
id -nG
```

找到 `ID_VENDOR_ID=caf1`、`ID_MODEL_ID=ffff` 的设备。按 `ID_USB_INTERFACE_NUM` 区分左右臂，设备名末尾的数字可能随插拔变化。

把通信板的 `ID_SERIAL_SHORT` 填入 `src/t701_ht_description/config/serial_binding.yaml` 的 `board_serial` 字段，保留引号。保存后重新构建。

```bash
./build.sh
```

如果 `id -nG` 中没有 `dialout`，运行 `sudo usermod -aG dialout "$USER"`，注销并重新登录。

## 控制左臂

### 读取反馈

在**终端 A** 启动左臂驱动。检查日志中的 `HARDWARE`、`left` 和 `V6 ports`，确认板号、接口和设备路径与上一步一致。

```bash
./start.sh real arms:=left
```

在**终端 B** 检查关节反馈和驱动状态。

```bash
./start.sh real demo --mode state --duration 3
./start.sh real topic echo /diagnostics --once
```

确认 7 个关节角持续更新，姿态与实物一致。夹爪电机的 ID 为 8，单独控制。上电时关节角可以非零，回零不会改变标定。

在 `/diagnostics` 中确认 `backend=real`、`enabled=False`、`collision_blocked=False`，且 `last_error` 为空。未使能时可能显示 `WARN`。如果只需要查看反馈，现在可以在终端 A 按 `Ctrl+C` 退出。

### 停止运动

**遇到危险时立即使用硬件急停。** `Ctrl+C` 可能触发回零。如果正常操作中需要跳过回零，在另一个终端运行以下命令。

```bash
./start.sh real demo --mode stop
```

`stop` 依赖通信，会禁用运动并请求阻尼。`brake_requested` 只表示已发出请求，关节仍可能在重力作用下移动。

### 移动第一个关节

:::warning[何时停止测试]

如果运动幅度明显不足、回零超时、停机后关节继续转动，或出现 `Excursion unconfirmed`、`ik_hold`、`fault`，停止后续操作并保存首条报错。不要增加幅度或反复重试。

:::

确认反馈正常、运动和回零路径畅通后，在终端 B 使能左臂。

```bash
./start.sh real demo --mode enable
```

观察左臂是否平稳保持当前姿态。确认稳定后，再运行一次小幅往返。

```bash
./start.sh real demo --mode joint --duration 5 --amplitude 0.05
```

这条命令请求 J1 在 5 秒内往返，随后整条左臂和夹爪回零。先查看 `Measured peaks`，再等待 `Home reached`。重新读取 `/diagnostics`，检查 `home_phase=complete`、`enabled=False` 和 `mode=brake_requested`，并在工作范围外观察手臂是否稳定。

## 更多运动例程

保持终端 A 运行。在终端 B 选择与驱动一致的模式。先使能，再从下方选择一个例程。每次回零后都要重新使能。

<Tabs defaultValue="sim">
<TabItem value="sim" label="仿真">

```bash
./start.sh sim demo --mode enable
```

**多点轨迹**

J1 先后向两个方向各转动 `0.05 rad`，最后返回起点。

```bash
./start.sh sim demo --mode trajectory --duration 8 --amplitude 0.05
```

**逆运动学（IK）**

求解当前末端附近的目标，观察 RViz2 中左腕的移动。

```bash
./start.sh sim demo --mode ik --side left
```

**夹爪**

将电机目标设为 `0.4 rad`。在 RViz2 中观察夹指开合。

```bash
./start.sh sim demo --mode gripper --side left --gripper 0.4
```

**单独回零**

```bash
./start.sh sim demo --mode home
```

</TabItem>
<TabItem value="real" label="真机">

仅在单臂测试通过后继续。每次使能前检查诊断和回零路径，使能后确认姿态稳定，再从下方选择一个例程。

```bash
./start.sh real demo --mode enable
```

**多点轨迹**

确认 J1 正反两个方向都有空间，结束时核对两个实测峰值。

```bash
./start.sh real demo --mode trajectory --duration 8 --amplitude 0.05
```

**逆运动学（IK）**

驱动求解附近的末端目标，并用实际反馈检查是否到位。

```bash
./start.sh real demo --mode ik --side left
```

**空载夹爪**

`0.4` 是电机角度，单位为弧度。RViz2 中的夹指间距是估算值。例程结束后整条手臂和夹爪都会回零。

```bash
./start.sh real demo --mode gripper --side left --gripper 0.4
```

**单独回零**

确认所选机械臂及夹爪的回零路径畅通后，再运行以下命令。

```bash
./start.sh real demo --mode home
```

</TabItem>
</Tabs>

### 退出驱动或切换机械臂

等例程结束、确认机械臂稳定后，在终端 A 按 `Ctrl+C` 退出驱动。重新启动时，将 `arms:=left` 改为 `arms:=right` 或 `arms:=dual`。[双臂真机测试](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/VALIDATION.md)中曾出现 J1 幅度不足和返回起点超时。先分别验证左右臂的反馈、运动和回零，两侧都通过后再尝试双臂。

- `arms:=dual` 下可读取 14 个关节角。关节往返和多点轨迹会同时移动两臂，右侧 J1 方向相反。
- `--side right` 只选择 IK 或夹爪演示的操作侧。**双臂模式下，两臂和两个夹爪仍会一起回零。**
- 单臂模式无法检查另一臂的位置。双臂模式可以检查两臂互撞，但不会检测可动夹指、线缆或外部障碍物。

## 通过 ROS 2 话题发送关节目标

这个例子只用于**左臂仿真**。先关闭其他驱动，在终端 A 运行 `./start.sh sim arms:=left gripper_model:=true`。在终端 B 发布一次完整的七轴目标。

```bash
./start.sh sim demo --mode enable
./start.sh sim topic pub --once /t701_ht/joint_command sensor_msgs/msg/JointState \
  '{name: [left_joint1, left_joint2, left_joint3, left_joint4, left_joint5, left_joint6, left_joint7], position: [0.05, 0, 0, 0, 0, 0, 0]}'
```

直接发布的目标会保持在终点。等待约 2 秒，查看 `position` 的第一个值是否接近 `0.05`，再请求回零。

```bash
./start.sh sim topic echo /t701_ht/motor_states --once
./start.sh sim demo --mode home
```

`/t701_ht/motor_states` 和关节命令使用电机坐标（`left_joint1` 到 `left_joint7`）。RViz2 使用的 `/joint_states` 则是 V2 模型坐标（`l_joint1` 到 `l_joint7`）。部分关节方向相反，请勿直接把模型状态当作电机指令。

更多示例见 [SDK 接口文档](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README.md)，包括双臂目标、`FollowJointTrajectory`、末端位姿和夹爪控制。

## 常见问题

### 终端 B 收不到状态

检查终端 A 中的驱动是否仍在运行。两个终端应使用同一个 SDK 目录和相同的 `sim` 或 `real` 前缀。如果自定义了 `T701_HT_SIM_DOMAIN_ID` 或 `T701_HT_REAL_DOMAIN_ID`，检查两端的设置是否一致。

### 找不到通信板

检查 `dialout` 权限、板号和 USB 接口号。修改 `serial_binding.yaml` 后重新构建，重新插拔 USB 后重启驱动。

### 第二次运行时提示未使能

例程回零后会禁用运动。确认反馈正常、路径畅通后，在对应模式下重新运行 `demo --mode enable`。如果 `last_error` 有报错，请先排查原因。

### RViz2 中夹指不动

单臂仿真默认使用固定夹指。关闭驱动后加上 `gripper_model:=true` 重新启动。双臂仿真和真机默认使用可动夹指。
