---
title: "Jetson 多机器人协作与编队导航"
description: "移动机器人全栈课程：6.4 多机器人协作与编队导航"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_robot_collaboration_formation_navigation
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 6.4 多机器人协作与编队导航

[上一节：避障](/cn/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction) | [M6 概览](/cn/jetson_mobile_robot_m_localization_navigation_and_path_planning_overview)

多机器人系统在单机器人导航的基础上增加了通信、共享坐标、任务分配和局部故障处理。本课使用领航者-跟随者几何关系来建立这些基础。

本课提供通信说明和离线编队目标程序。**目前尚未提供双 J501/Fortress 编队启动配置、在线协调器或经过验证的双机器人导航结果。**下文的集成内容是设计方案，而非实测证据。

## 目标与准备

验证 DDS 话题通信和 QoS；区分命名空间与 TF 坐标系 ID；在共享地图中计算跟随者目标；比较编队方法；设计状态过期和取消操作的处理行为。

前置知识：6.1 定位与导航。跟踪扩展复用 M4.2 的内容；局部避障复用 6.3 的内容。一个课时涵盖原理、通信和几何关系；双机器人集成将在后续进行。

使用两台具有兼容 ROS 2 环境的计算机。后续物理测试还需要两套 J501 系统、底盘和传感器。同一主机上的两个终端可以演示进程间通信，但不能证明跨机器网络通信正常。

## A 部分：通信与坐标系

### 6.4.1 发现与数据

DDS 发现参与者并匹配话题、类型和 QoS。发现成功并不意味着所有数据路径都正常：防火墙、网络隔离、类型和可靠性策略仍可能阻止数据接收。

| 设置 | 含义 | 限制 |
| --- | --- | --- |
| `ROS_DOMAIN_ID` | 发现域划分 | 不会对齐地图或使网络互通 |
| `ROS_LOCALHOST_ONLY` | 仅限本机 | 跨机器运行时必须设为 `0` |
| RMW | ROS/DDS 实现 | 发现服务器的配置取决于具体实现 |
| 可靠性/持久性 | 传输/历史记录策略 | 话题名称相同不保证兼容 |
| 命名空间 | 节点、话题和动作的命名 | 不会改写消息中的 `frame_id` |

在小型网络中先使用组播。当组播受限或发现机制需要扩展时，可选用 Fast DDS 发现服务器。它不会中继所有导航用户数据，也不会同步时钟。

### 6.4.2 集中任务管理，局部控制

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/multi_robot.png" alt="Multi-robot architecture design" /></div>

*图 6.4-1：拟议的协调方案。每个机器人保留定位、Nav2 和局部故障处理功能。这不是双机器人运行结果截图。*

协调器分配目标；每个机器人保留里程计、感知、控制和超时停车功能。与交换完整点云相比，发送位姿和状态通常更容易验证。共享点云需要单独评估带宽、时间、压缩和丢包情况。

### 6.4.3 命名空间不会隔离 TF

即使节点名称使用 `/robot1` 和 `/robot2`，共享 TF 话题上的两个 `odom → base_footprint` 发布者仍会发生冲突。

| 方法 | 配置 | 协调器 |
| --- | --- | --- |
| 私有 TF 话题 | 为每个机器人重映射 `/tf` 和 `/tf_static` | 维护独立的缓冲区 |
| 唯一坐标系 | 使用 `robot1/odom`、`robot1/base_footprint` 等 | 读取前缀一致的共享坐标树 |

URDF、AMCL、代价地图和传感器消息头必须全部保持一致。当前单机器人仿真使用绝对话题和固定模型名称；仅添加 `namespace:=robot2` 并不足够。

### 6.4.4 共享地图

```math
{}^{map}T_{base_1}={}^{map}T_{odom_1}\,{}^{odom_1}T_{base_1},\qquad
{}^{map}T_{base_2}={}^{map}T_{odom_2}\,{}^{odom_2}T_{base_2}.
```

每个机器人独立进行重定位。检查图像、原点、方向、分辨率和坐标系。独立地图需要明确的地图间变换及其不确定性；两个 `(0,0)` 原点不会自动对应同一位置。

## B 部分：编队几何

### 6.4.5 编队方法

| 方法 | 思路 | 权衡 |
| --- | --- | --- |
| 领航者-跟随者 | 保持相对位姿 | 领航者状态的延迟会向后传递 |
| 虚拟结构 | 将编队视为刚体 | 几何布局在通道中可能不可行 |
| 基于行为 | 结合跟随、分离和避障 | 需要处理权重、振荡和验证问题 |

此处只有领航者-跟随者目标几何计算可以执行。

### 6.4.6 变换偏移量

领航者在共享地图中的位姿为 $(x_L,y_L,\theta_L)$。期望偏移量 $[\Delta x,\Delta y]^T$ 位于领航者机体坐标系中：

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

在后方保持跟随距离 $d$ 意味着 $\Delta x=-d,\Delta y=0$：

```math
x_{F}^{\star}=x_{L}-d\cos\theta_{L},\qquad
y_{F}^{\star}=y_{L}-d\sin\theta_{L}.
```

一种简单的目标朝向是 $\theta_{F}^{\star}=\theta_{L}$。此计算既不控制速度，也不检查目标位置是否无障碍。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/formation_geometry.png" alt="Formation geometry illustration" /></div>

*图 6.4-2：期望偏移量随领航者旋转，而不是始终沿地图 X 轴减去距离。*

### 6.4.7 误差与延迟

```math
\mathbf e=R(\theta_L)^T(\mathbf p_F-\mathbf p_L)-\Delta\mathbf p.
```

记录纵向和横向误差，而不只是机器人之间的距离。延迟 $\tau$ 会引入约 $`\lVert\mathbf{v}_{L}\rVert_{2}\tau`$ 的位置滞后，此估算不包括转弯和加速的影响。

在线协调器应根据位移、角度和时间阈值更新目标，而不是在每个传感器帧都取消并重新下发目标。应定义取消确认、目标不可达处理和保持行为。

### 6.4.8 避障可能改变编队形状

转弯的领航者后方的目标点可能位于墙内。目标几何计算无法解决多机器人碰撞规避问题。每个跟随者保留感知和控制功能，并可在狭窄通道中停车或改变编队。

```mermaid
stateDiagram-v2
  [*] --> WaitForState
  WaitForState --> Following: Localization and leader state valid
  Following --> Hold: Unreachable goal or insufficient separation
  Following --> Lost: Leader state stale
  Hold --> Following: Conditions revalidated
  Lost --> WaitForState: Cancel goal and request stop
```

这是一个待实现的协调器设计。当其他发布者或控制器仍在运行时，仅发送一条零速度消息无法保证持续停车；还需纳入仲裁、取消操作和驱动超时机制。

## C 部分：通信与几何练习

### 6.4.9 基础跨机器话题通信

示例地址：A 为 `192.168.10.10`，B 为 `192.168.10.11`。请替换为实际可达的地址。在 B 上执行：

```bash
ping -c 3 192.168.10.10
```

ICMP 可达并不意味着 DDS 运行正常。在每台机器的终端中执行：

```bash
source /opt/ros/humble/setup.bash
export ROS_DOMAIN_ID=42
export ROS_LOCALHOST_ONLY=0
export RMW_IMPLEMENTATION=rmw_fastrtps_cpp
```

两台机器都需要 `demo_nodes_cpp` 和 `rmw_fastrtps_cpp`。使用 `ros2 pkg prefix demo_nodes_cpp` 检查；如果缺失，请安装匹配的 Humble 软件包。

启动发布节点之前，将 C 配置为与两台机器相同的域、RMW 和网络，并使用系统时间记录通信话题：

```bash
mkdir -p build/m06_sessions
ros2 bag record -s sqlite3 -o build/m06_sessions/dds_status_01 /robot1/status
```

记录器会等待话题被发现。启动下方的发布者和监听者，然后确认记录器已订阅且消息持续到达。之后按 Ctrl+C 停止记录器，并使用 `ros2 bag info build/m06_sessions/dds_status_01` 检查消息数量。未来的双机器人工作需要明确配置带命名空间的传感器、TF 和同步记录；单机器人辅助工具不会自动适配这些接口。参见 [bag 实验](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)。离线几何计算本身不需要 bag。

A 发布：

```bash
ros2 run demo_nodes_cpp talker --ros-args \
  -r __ns:=/robot1 -r chatter:=status
```

B 接收：

```bash
ros2 run demo_nodes_cpp listener --ros-args \
  -r __ns:=/robot2 -r chatter:=/robot1/status
```

B 应持续打印 A 的字符串。这仅测试通信，不测试 TF 或导航。在另一个配置相同的终端中执行：

```bash
ros2 topic info /robot1/status --verbose
ros2 node list
```

如果更改环境变量后命令行图信息仍未更新，请停止本地 `ros2 daemon` 并重试。注意区分缓存的图信息与实际接收情况。

### 6.4.10 可选的 Fast DDS 发现服务器

先完成基础发现测试并停止发布节点和监听节点。使用 `command -v fastdds` 检查；在进行此可选实验之前，安装并配置兼容的命令行工具。

在 A 上：

```bash
fastdds discovery -i 0 -l 192.168.10.10 -p 11811
```

在两个 ROS 节点终端中：

```bash
export ROS_DISCOVERY_SERVER=192.168.10.10:11811
```

再次运行发布节点和监听节点。诊断终端需要一致的发现和 RMW 配置；完整图信息的可见性和超级客户端设置取决于 Fast DDS 版本。

此处不声称已取得双机网络测试记录。请记录发现时间、接收连续性、重连行为和环境。

### 6.4.11 离线目标程序

[formation_goal.py](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation/code/formation_goal.py) 不发布 ROS 消息，也不驱动任何机器人：

```bash
# Run from your course repository root / 在课程仓库根目录执行
/usr/bin/python3 docs/M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation/code/formation_goal.py \
  --leader 2 3 1.5707963267948966 --offset -1 0
```

对于位于 `(2,3)` 且朝向地图 +Y 方向的领航机器人，目标位置约为 `(2,2)`，偏航角为 `1.5708 rad`。分别在偏航角为 `0`、`π/2`、`π`、`−π/2` 时重复测试，然后按照 ROS 的 x 轴向前、y 轴向左约定测试正负横向偏移。

## D 部分：待完成的集成与验收

### 6.4.12 双机器人仿真计划

1. 将模型名称、指令/里程计/传感器话题及桥接配置参数化。
2. 使用完整的 TF 隔离方案，分别运行 EKF、AMCL 和 Nav2。
3. 在公共地图中分别对每个机器人重新定位并进行测试。
4. 将带时间戳的领航机器人位姿和状态发送给协调器。
5. 验证跟随机器人的 `NavigateToPose` 更新、取消和失败处理。
6. 添加可达性检查、状态过期看门狗和本地停止仲裁。
7. 完成上述步骤后，再测试直行、转弯、通道、障碍物和断连场景。

Humble 的多 TurtleBot3 示例展示了命名空间的用法，但其 Classic 启动文件并非基于 Fortress 的双 J501 实现。不要用两个固定名称的单机器人启动文件代替此适配工作。

### 6.4.13 记录与硬件占位项

| 项目 | 证据 | 状态 |
| --- | --- | --- |
| 离线目标几何计算 | 命令和预期值 | 已提供程序 |
| 跨机器 DDS | 环境/IP/接收日志 | 已提供说明；待测量 |
| TF/公共定位 | 两棵 TF 树及地图/初始位姿检查 | 待集成 |
| 编队/转弯误差 | 两条轨迹、纵向/横向误差、延迟 | 待仿真 |
| 通信中断 | 超时/取消/停止时间 | 待完成 |
| 双 J501 图像/视频 | 硬件/场地/设置 | 未开始 |

提交通信/TF 架构、几何检查结果和通信观测记录。实际编队结果在测量前应留空；单机器人锥桶演示不能作为双机器人运行的证据。

## 参考资料

- [ROS 2 Humble 环境](https://docs.ros.org/en/humble/Tutorials/Beginner-CLI-Tools/Configuring-ROS2-Environment.html)
- [发现服务器教程](https://docs.ros.org/en/humble/Tutorials/Advanced/Discovery-Server/Discovery-Server.html)
- [Humble 多机器人源代码](https://github.com/ros-navigation/navigation2/blob/humble/nav2_bringup/launch/cloned_multi_tb3_simulation_launch.py)
- [课程底盘软件包](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_chassis_description/README.md)

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
