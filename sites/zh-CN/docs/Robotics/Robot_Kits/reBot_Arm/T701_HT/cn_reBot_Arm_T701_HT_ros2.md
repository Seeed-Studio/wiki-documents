---
title: reBot Arm T701 HT ROS 2 SDK
sidebar_label: ROS 2 SDK
toc_max_heading_level: 2
description: 在 Ubuntu 22.04 和 ROS 2 Humble 上安装 T701-HT ROS 2 SDK，使用 RViz2、运动学仿真和真机例程，并通过话题、服务和轨迹 action 接入机械臂。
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
    alt="reBot Arm T701 HT 双臂机器人"
  />
</div>

<GitHubStarButton
  owner="Welt-liu"
  repo="T701_ROS2_SDK"
  fallbackCount={0}
  ariaLabel="在 GitHub 上为 T701-HT ROS 2 SDK 点亮 Star"
/>

T701-HT ROS 2 SDK 提供关节控制、多点轨迹、QP 逆运动学、夹爪、回零和阻尼刹车。你可以先在不连接机械臂的情况下，通过 RViz2 查看模型和运行例程，再切换到真机，并从自己的 ROS 2 节点发送命令。

本页使用 [T701 ROS 2 SDK](https://github.com/Welt-liu/T701_ROS2_SDK) 的 V2 模型和 HighTorque 6.1.1 接口。第一次使用可以从[新手指南](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/agent.md)开始。下载后，所有终端都进入包含 `start.sh` 的 **T701_ROS2_SDK 根目录**。

:::note[与 Python SDK 分别安装]

本章使用系统 Python 3.10 和 SDK 内的 `.venv`，无需激活快速开始中的 `t701-ht` Conda 环境。同一时间只用一套 SDK 控制同一块通信板。现有的 [Pinocchio](https://wiki.seeedstudio.com/cn/rebot_t701_ht_pinocchio/) 和 [VR 遥操作](https://wiki.seeedstudio.com/cn/rebot_t701_ht_vr/) 页面介绍的是 Python SDK 例程；ROS 2 包尚未包含 VR 输入接收器、MoveIt、`ros2_control` 插件或 Gazebo 物理仿真。

:::

<section className="section-card">

## 安装与构建

### 安装系统依赖

| 环境项 | 要求 |
| --- | --- |
| 操作系统 | Ubuntu 22.04 |
| ROS 版本 | ROS 2 Humble |
| Python | 系统 Python 3.10，使用 SDK 内的 `.venv` |
| 处理器架构 | Linux x86_64 或 ARM64 |
| 模型与数值库 | apt 提供的 Pinocchio、FCL，以及 NumPy 1.x；仿真和真机均需要 |

先按 [ROS 2 Humble 官方安装说明](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html) 配置 ROS 软件源，再安装依赖：

```bash
sudo apt update
sudo apt install python3-venv python3-pip python3-pytest \
  python3-colcon-common-extensions python3-numpy python3-scipy python3-yaml \
  python3-jinja2 python3-joblib \
  ros-humble-desktop ros-humble-control-msgs ros-humble-diagnostic-msgs \
  ros-humble-pinocchio ros-humble-hpp-fcl
```

Pinocchio 和 FCL 用于运动学、重力计算和网格碰撞检查，仿真和真机都需要安装。使用本章的 apt 模型库和 NumPy 1.x，不直接复用原 Python SDK 的 Conda 环境。

### 获取 SDK

```bash
git clone https://github.com/Welt-liu/T701_ROS2_SDK.git
cd T701_ROS2_SDK
```

### 创建环境并构建

```bash
python3.10 -m venv --system-site-packages .venv
.venv/bin/python -m pip install \
  'numpy>=1.23,<2' 'scipy>=1.9,<2' 'PyYAML>=6,<7' 'osqp>=1,<2' pytest
./build.sh
```

`build.sh` 和 `start.sh` 会加载 ROS 2 Humble 与本工作空间。首次安装完成后，日常操作直接使用 `start.sh`。移动目录或换电脑后，在新位置重新创建 `.venv` 并构建。仿真不需要安装电机库；真机模式的安装步骤见下方「连接真机」标签。

</section>

<section className="section-card">

## 选择运行方式

| 对比项 | 仿真 `sim` | 真机 `real` |
| --- | --- | --- |
| 机械臂连接 | 不需要机械臂或通信板 | 需要机械臂供电并连接通信板 |
| 电机库 | 不需要安装 | 安装匹配电脑架构的 wheel |
| 启动后的运动使能 | 自动使能 | 默认禁用，检查反馈后手动使能 |
| 默认通信域 | `20` | `21` |

准备两个终端：**终端 A 持续运行驱动，终端 B 运行例程**。每个终端都位于 SDK 根目录，使用相同的 `sim` 或 `real` 前缀。以下例程按需选择，每次只执行一个。

<Tabs defaultValue="sim" groupId="t701-ros2-mode">
<TabItem value="sim" label="仿真与 RViz2">

不连接机械臂即可运行。仿真按指令更新关节状态，用于模型显示和 ROS 接口练习，不模拟动力学、接触或重力下落。

### 终端 A：启动仿真

```bash
./start.sh sim arms:=dual
```

保持该终端运行。RViz2 的 Fixed Frame 使用 `base_link`，模型应随例程更新。只查看单臂时，关闭当前驱动后，将 `arms:=dual` 改为 `arms:=left` 或 `arms:=right`。

双臂仿真默认使用 V2 可动夹指模型 `T701-HT-gripper.urdf`。单臂仿真默认使用 V2 固定夹指模型 `T701-HT.urdf`。运行 `./start.sh sim arms:=left gripper_model:=true` 可显示左夹指开合。使用 `gripper_model:=false` 可选择固定夹指。

### 终端 B：读取状态

```bash
./start.sh sim demo --mode state --duration 5
```

查看一次关节位置、速度、力矩和左末端位姿：

```bash
./start.sh sim topic echo /t701_ht/motor_states --once
./start.sh sim topic echo /t701_ht/left_tool_pose --once
```

### 终端 B：运行运动例程

| 例程 | 预期行为 | 本例参数与选臂 |
| --- | --- | --- |
| 关节往返 | 所选机械臂 J1 从当前位置往返 | 幅度 `0.10 rad`，运动时间 `5 s` |
| 多点轨迹 | 从当前位置执行四段小幅轨迹 | 运动时间 `8 s` |
| QP 逆运动学 | 根据当前姿态生成附近的末端目标，求解并检查实际到位 | 默认示例为左臂；右臂使用 `--side right`，且驱动需选择右臂或双臂 |
| 夹爪控制 | 设置夹爪电机目标，带可动夹指的模型在 RViz2 中显示开合 | 左侧目标 `0.4 rad`，默认观察 `5 s`；右侧使用 `--side right` |

以下每组命令分别运行一个例程。

**关节往返**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode joint --duration 5 --amplitude 0.10
```

**多点轨迹**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode trajectory --duration 8 --amplitude 0.10
```

**QP 逆运动学**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode ik --side left
```

**夹爪控制**

:::info[夹指显示与仿真范围]

双臂仿真默认可在 RViz2 中观察夹指开合，也可通过 `/joint_states` 查看夹指关节位置。显示将夹爪电机角度 `0～2.2 rad` 线性映射到每指 `0～50 mm` 的行程；使用 `--gripper 2.2` 可演示全开。四个可动夹指只用于显示，不参与碰撞检测；仿真不模拟接触或抓取，不能据此验证真实抓取效果。

:::

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode gripper --side left --gripper 0.4
```

夹爪例程默认观察 5 秒后请求回零，可用 `--duration` 调整观察时间。以上运动例程完成后，会将驱动所选机械臂的七个关节和夹爪回零，再进入阻尼刹车状态；每次运行下一例程前都需要重新使能。关节和轨迹例程的 `--duration` 不包含最终回零时间。

### 终端 B：回零与停止

需要单独回零时执行：

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode home
```

立即停止模拟运动并禁用控制：

```bash
./start.sh sim demo --mode stop
```

</TabItem>
<TabItem value="real" label="连接真机">

先按 [快速开始](https://wiki.seeedstudio.com/cn/rebot_t701_ht_getting_started/) 完成装配、供电和零点确认。本章使用独立的 ROS 2 SDK 目录和配置。

:::warning[首次运行真机]

固定底座，取下负载，清空夹爪。先单臂测试，现场人员应能立即操作硬件急停。确保两臂动作、回零和请求阻尼后的回落范围内没有人员、桌面、线缆或其他障碍物。模型无法检测现场障碍。

上电角度可以非零。启动后先读反馈，使能时驱动尝试保持当前姿态。**即使只运行夹爪例程，结束后也会让所选侧的整条手臂和夹爪回零。** 回零不会改写标定。Ctrl+C 可能触发回零，遇险请用硬件急停。

:::

### 安装电机库

运行 `uname -m`，按架构选择一个安装块。仿真无需安装电机库。

**Linux x86_64 · Python 3.10**。使用修复串口退出问题的本地构建。检查命令应输出 `6.1.1+ros2.1`。原生 API 版本仍为 `6.1.1`。

```bash
.venv/bin/python -m pip install --no-index --no-deps hardware_wheels/hightorque_robot-6.1.1+ros2.1-cp310-cp310-linux_x86_64.whl
.venv/bin/python -I -c 'from importlib.metadata import version; print(version("hightorque-robot"))'
```

**Linux ARM64 · Python 3.10**。原厂包未包含上述修复，尚未在 ARM64 真机验证。以下命令仅安装并检查导入。运动测试前，请按[原生驱动说明](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/hardware_wheels/README.md)构建修复版并核对串口读数与退出过程。

```bash
.venv/bin/python -m pip install --no-index --no-deps hardware_wheels/hightorque_robot-6.1.1-cp310-cp310-linux_aarch64.whl
.venv/bin/python -I -c 'import hightorque_robot as h; print(h.__version__)'
```

### 检查接线与串口

| 连接项 | 接线位置 |
| --- | --- |
| 左臂 | 通信板 CAN1 |
| 右臂 | 通信板 CAN2 |
| 电脑 | 通过 USB 连接通信板 |

通信板固件需为 6.0.0 或更高版本。查找 USB 标识为 `caf1:ffff` 的通信板，左 CAN1 对应接口 `00`，右 CAN2 对应接口 `02`。

```bash
for port in /dev/ttyACM* /dev/ttyUSB*; do
  [ -c "$port" ] || continue
  udevadm info -q property -n "$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
id -nG
```

将实际板卡的 `ID_SERIAL_SHORT` 填入 `src/t701_ht_description/config/serial_binding.yaml` 的 `board_serial`，保留引号。修改后运行 `./build.sh`。重新插拔 USB 后重启驱动，核对启动日志的 `V6 ports`。不要按 ttyACM 后缀推断左右臂。

若当前用户不属于 `dialout` 组，执行下列命令后退出桌面登录并重新登录：

```bash
sudo usermod -aG dialout "$USER"
```

### 终端 A：启动真机驱动

首次运行使用左臂：

```bash
./start.sh real arms:=left
```

右臂使用 `arms:=right`，双臂使用 `arms:=dual`。更换选臂前先关闭当前驱动。启动后只读取反馈，默认不会使能运动；保持终端 A 运行。

真机默认使用 V2 可动夹指模型 `T701-HT-gripper.urdf`。RViz2 根据夹爪电机反馈估算夹指行程，该显示映射未经真机标定，不能作为真实开度测量。需要 V2 固定夹指模型时，在启动命令后加 `gripper_model:=false`。

### 终端 B：检查反馈

```bash
./start.sh real demo --mode state --duration 5
./start.sh real topic echo /t701_ht/motor_states --once
./start.sh real topic echo /diagnostics --once
```

确认单臂有 7 个关节反馈，双臂有 14 个。每侧夹爪为 ID 8，单独控制。检查 `/diagnostics` 中的 `backend=real`、`enabled=False`、`collision_blocked=False` 和空的 `last_error`。未使能时允许出现 WARN。若反馈中断、左右臂映射错误或出现故障，先停止排查。

:::warning[真机实测范围]

在[本次实测](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/VALIDATION.md)中，两侧夹爪空载开合通过。双臂 J1 镜像往返时，右侧幅度不足，左侧返回起点超时。左臂 IK 复测位置误差为 6.04 mm，本次演示人工验收为 OK，驱动仍按 2 mm 门限报告未到位。先确认单臂反馈、运动和回零正常，再考虑双臂动作。若出现 `Excursion unconfirmed`、`ik_hold` 或 `fault`，停止测试并保存首条报错，不要提高幅度或自动重试。

:::

### 终端 B：运行运动例程

| 例程 | 预期行为 | 本例参数与选臂 |
| --- | --- | --- |
| 关节往返 | 所选机械臂 J1 从当前位置往返 | 幅度 `0.05 rad`，运动时间 `5 s` |
| 多点轨迹 | 从当前位置执行四段小幅轨迹 | 运动时间 `8 s` |
| QP 逆运动学 | 根据当前姿态生成附近的末端目标，求解并检查实际到位 | 默认示例为左臂；右臂使用 `--side right`，且驱动需选择右臂或双臂 |
| 夹爪控制 | 设置夹爪电机目标并观察响应 | 左侧目标 `0.4 rad`，默认观察 `5 s`；右侧使用 `--side right` |

每次只选一项，逐条运行。先单独使能，观察机械臂能否保持当前姿态。确认姿态稳定、运动和回零路径畅通后再发第二条命令。

**关节往返**

```bash
./start.sh real demo --mode enable
```

```bash
./start.sh real demo --mode joint --duration 5 --amplitude 0.05
```

**多点轨迹**

```bash
./start.sh real demo --mode enable
```

```bash
./start.sh real demo --mode trajectory --duration 8 --amplitude 0.05
```

**QP 逆运动学**

```bash
./start.sh real demo --mode enable
```

```bash
./start.sh real demo --mode ik --side left
```

**夹爪控制**

```bash
./start.sh real demo --mode enable
```

```bash
./start.sh real demo --mode gripper --side left --gripper 0.4
```

检查 `Measured peaks` 中的实际幅度。正常结束后，驱动将所选机械臂和夹爪回零，再禁用运动并请求阻尼。关节和轨迹的运动时间不含回零时间。再次运动前检查现场及诊断，然后重新使能。

### 终端 B：回零与停止

需要单独回零时执行：

```bash
./start.sh real demo --mode enable
```

```bash
./start.sh real demo --mode home
```

立即请求电机阻尼刹车并禁用控制，不执行回零路径：

```bash
./start.sh real demo --mode stop
```

</TabItem>
</Tabs>

| 参数 | 作用 | 范围或行为 |
| --- | --- | --- |
| `arms` | 启动驱动时选择机械臂，决定关节往返、多点轨迹及回零的作用范围 | `left`、`right` 或 `dual` |
| `--side` | 选择 IK 或夹爪操作侧 | `left` 或 `right`；所选侧须已由驱动启动 |
| `--amplitude` | 关节和轨迹例程的幅度 | `(0, 0.20]` rad |
| `--gripper` | 夹爪电机角度目标 | `[-0.2, 2.2]` rad |
| `--duration` | 关节和轨迹的运动时间，或状态和夹爪的观察时间 | 关节和轨迹不包含最终回零时间；IK 根据到位状态结束，不用此参数指定时长 |

双臂模式下，关节和轨迹例程同时控制两臂，右 J1 取反号。`--side` 仅选择 IK 或夹爪动作侧，例程结束后两臂及两侧夹爪都会回零。

</section>

<section className="section-card">

## RViz2 与无窗口运行

<div className="image-frame">

![T701-HT ROS 2 SDK 的 RViz2 模型与坐标系](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png)

</div>

| RViz2 设置 | 设置值或操作 | 用途 |
| --- | --- | --- |
| Fixed Frame | `base_link` | 使用机器人基座作为显示参考坐标系 |
| TF | 勾选启用 | 查看各坐标系 |
| RobotModel → Collision Enabled | 打开 | 查看碰撞网格 |

真机画面使用实际关节反馈，仿真画面使用模拟关节状态。

无图形桌面时，在终端 A 启动不带 RViz2 的驱动：

```bash
./start.sh sim arms:=dual rviz:=false
```

真机使用 `./start.sh real arms:=left rviz:=false`。驱动已运行时，可在另一终端单独打开 RViz2：

```bash
./start.sh sim run rviz2 rviz2 -d src/t701_ht_ros2/config/t701_ht.rviz
```

真机将前缀改为 `real`。出现 GLX/OpenGL 错误时，先关闭原驱动，再使用 `T701_HT_SOFTWARE_RENDERING=1 ./start.sh sim` 或对应的 `real` 命令重启。

驱动与 RViz2 分别运行在两台电脑时，两边使用相同的 SDK 模式和通信域，在启动前设置 `export ROS_LOCALHOST_ONLY=0`，并允许局域网 DDS 通信。只启动一个驱动。

</section>

<section className="section-card">

## 从 ROS 2 程序接入

### 常用接口

| 接口 | 消息类型 | 用途 |
| --- | --- | --- |
| `/joint_states` | `sensor_msgs/msg/JointState` | URDF 坐标下的状态，用于 TF 和 RViz2 |
| `/t701_ht/motor_states` | `sensor_msgs/msg/JointState` | 电机坐标下的关节位置、速度和力矩 |
| `/t701_ht/joint_command` | `sensor_msgs/msg/JointState` | 所选机械臂的完整关节目标 |
| `/t701_ht/follow_joint_trajectory` | `control_msgs/action/FollowJointTrajectory` | 多点轨迹、反馈、结果和取消 |
| `/t701_ht/left_tool_pose`、`/t701_ht/right_tool_pose` | `geometry_msgs/msg/PoseStamped` | 末端实际位姿 |
| `/t701_ht/left_target_pose`、`/t701_ht/right_target_pose` | `geometry_msgs/msg/PoseStamped` | QP 末端目标 |
| `/t701_ht/left_gripper`、`/t701_ht/right_gripper` | `std_msgs/msg/Float64` | 夹爪电机角度目标 |
| `/t701_ht/home`、`/t701_ht/stop` | `std_srvs/srv/Trigger` | 请求回零或立即阻尼刹车 |
| `/t701_ht/set_enabled` | `std_srvs/srv/SetBool` | 使能或禁用运动 |
| `/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` | 模式、使能、活动目标和错误状态 |

单臂模式只创建所选侧的末端和夹爪接口。电机位置、速度、力矩单位分别为 rad、rad/s、N·m；末端位置单位为 m。

:::note[电机坐标与模型坐标]

关节命令使用 `left_joint1`～`left_joint7` 和 `right_joint1`～`right_joint7`，必须包含所选侧的全部关节，双臂为 14 轴。V2 的 `/joint_states` 使用 `l_joint1`～`l_joint7`、`r_joint1`～`r_joint7`，末端帧为 `l_link7`、`r_link7`。两侧均已按 `[1, -1, -1, 1, -1, -1, 1]` 换算方向，不能直接将模型状态回填为电机命令。

:::

### 发送关节目标

以下示例只用于**左臂仿真驱动**。先关闭当前驱动，在终端 A 执行：

```bash
./start.sh sim arms:=left
```

在终端 B 发送七轴目标，默认平滑过渡时间为 2 秒：

```bash
./start.sh sim demo --mode enable
./start.sh sim topic pub --once /t701_ht/joint_command sensor_msgs/msg/JointState \
  '{name: [left_joint1, left_joint2, left_joint3, left_joint4, left_joint5, left_joint6, left_joint7], position: [0.10, 0, 0, 0, 0, 0, 0]}'
```

直接话题目标和轨迹 action 完成后保持终点，需要回零时再执行 `./start.sh sim demo --mode home`。双臂命令、轨迹 action 和 QP 位姿消息的完整示例见 [SDK README 的标准 ROS 指令](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README.md)。

位姿目标在 `base_link` 中表达，四元数顺序为 x、y、z、w，需归一化。一次只执行一个运动任务；当前接口不用于直接接收高频连续遥操目标。

</section>

<section className="section-card">

## 启动参数与退出

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `arms` | `dual` | `left`、`right` 或 `dual` |
| `gripper_model` | `auto` | 真机和双臂仿真默认使用可动夹指模型；`true` 显式启用，`false` 使用 V2 固定夹指模型 |
| `gravity_model` | `auto` | 真机重力前馈默认跟随控制模型；可显式选择 `standard` 或 `gripper` |
| `rviz` | `true` | 是否启动 RViz2 |
| `state_rate` | `50.0` | 控制与状态发布频率，范围为 5～100 Hz |
| `enable_on_start` | `false` | 真机是否在启动时使能；仿真自动使能 |

参数变更后重启驱动。无参数运行 `./start.sh` 默认启动仿真，例程会检查驱动模式。

| 模式 | 默认通信域 | 自定义环境变量 |
| --- | --- | --- |
| 仿真 | `20` | `T701_HT_SIM_DOMAIN_ID` |
| 真机 | `21` | `T701_HT_REAL_DOMAIN_ID` |

多机器人使用自定义通信域时，在相关终端设置相同的环境变量值。仿真与真机的值必须不同，范围为 0～232。

| 触发情况 | 驱动行为 | 注意事项 |
| --- | --- | --- |
| 关节、轨迹、IK 或夹爪例程正常完成 | 回零、禁用运动并请求阻尼 | 下次运动前重新使能 |
| 终端 B 第一次按 Ctrl+C | 请求结束当前运动并回零 | 保持终端 A 运行，等待收尾完成 |
| 终端 A 按 Ctrl+C | 条件满足时，回零并请求阻尼后退出 | 需控制已使能、反馈有效且回零路径通过检查 |
| 再次中断 | 立即请求阻尼刹车 | 不继续等待回零 |
| 显式停止或禁用 | 立即请求阻尼刹车 | 不执行回零 |
| 轨迹取消 | 结束原轨迹并请求回零 | 根据实际状态确认回零完成 |

回零服务返回 `success: true` 表示请求已受理。按 `home_id` 在 `/diagnostics` 中核对本次任务的 `home_phase=complete`，或运行 `demo --mode home` 等待结果。仿真可报告 `braked`。真机正常停止时报告 `brake_requested`，故障后停止会保留 `fault` 及原因。

回零时，驱动检查每个臂关节的位置误差不超过 `0.040 rad`、速度绝对值不超过 `0.080 rad/s`，并检查夹爪到位。真机请求阻尼后，所有所选电机还须在 `0.30 s` 内刷新反馈。6.1.1 没有写入确认，收到新反馈无法证明制动生效或设备静止。关节仍可能受重力移动，请在安全距离外观察。

默认几何检查覆盖所选机械臂自碰撞、与本体碰撞，以及双臂模式下的两臂互撞。带夹爪模型的检查覆盖机身、手臂和腕部壳体，四个可动夹指不参与碰撞检测。单臂模式不检查另一臂，线缆和外部障碍物也不在检测范围内；离散网格检查不代表实测制动距离。反馈失效、回零路径被拒绝或未到位时，驱动报告错误并尝试刹车，不报告回零成功。

</section>

<section className="section-card">

## 常见问题

| 现象 | 处理方式 |
| --- | --- |
| 找不到 `ros2` 或 `rclpy` | 检查 ROS 2 Humble 安装，使用本章的系统 Python 3.10 环境后重新构建 |
| NumPy 或 Python 扩展导入错误 | 使用 NumPy 1.x，不混用 Conda 与 ROS 原生库；在 SDK 根目录重新创建 `.venv` |
| `control is disabled` | 在相同模式的终端 B 先执行 `demo --mode enable`。每次例程回零刹车后都需要重新使能 |
| 例程找不到驱动或提示模式不匹配 | 终端 A 保持运行，核对双方的 `sim` / `real` 前缀和通信域 |
| 电机库、串口或 USB 身份错误 | 安装匹配架构的 wheel，检查接线、`board_serial` 和 `dialout` 权限 |
| RViz2 无模型或 TF 报错 | 检查 `/joint_states`、`/robot_description`，Fixed Frame 使用 `base_link` |
| 轨迹被拒绝或 QP 不收敛 | 检查关节名称、完整轴数、时间、限位、位姿坐标系和诊断；先运行本章的小幅例程 |

</section>

</div>
