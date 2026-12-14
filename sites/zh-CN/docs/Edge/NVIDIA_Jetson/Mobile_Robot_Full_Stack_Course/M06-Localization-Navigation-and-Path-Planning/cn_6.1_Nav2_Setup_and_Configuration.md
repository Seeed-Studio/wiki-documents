---
title: "6.1 ROS 2 Nav2 安装与配置"
description: "移动机器人全栈课程：6.1 ROS 2 Nav2 安装与配置"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_nav_setup_configuration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 6.1 ROS 2 Nav2 安装与配置

[M6 概览](M06-Localization-Navigation-and-Path-Planning_index.md) | [下一节：路径规划](6.2_Global_and_Local_Path_Planning.md)

M3 建立了传感器、坐标变换和连续里程计的基础；M5 建立了 SLAM 的基础。本课将这些成果与导航相结合：获取激光观测数据，构建并保存地图，重启后使用 AMCL 重新定位，然后让 Nav2 规划路径并控制底盘。

已提供仿真程序和记录结果。实体机器人实验尚未开始；其实验记录表明确标记为待完成。

## 学习目标与先修要求

- 区分 SLAM、定位、全局规划和局部控制。
- 确定每条 TF 变换边的唯一发布者，并诊断时钟和变换错误。
- 完成建图、保存、重启、重新定位和导航。
- 解释 Nav2 生命周期激活和行为树恢复机制。
- 区分实测地图和预设地图的目标坐标。

| 先修内容 | 复用能力 |
| --- | --- |
| [M3.1 激光雷达集成](../M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md) | 点格式、量程、外参 |
| [M3.4 EKF](../M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md) | 轮速计与 IMU 融合及连续里程计 |
| [M5.1 运动估计](../M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md) | VO/VIO/LIO、Fast-LIO2 输入要求、连续里程计 |
| [M5.2 完整 SLAM](../M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md) | 回环检测、位姿图、全局地图优化 |
| [M5.5 地图管理与导航接口](../M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md) | 预留的衔接章节，课程正文待完成；本课提供可运行的二维工作流程 |

在准备充分的情况下，一个课时可涵盖架构、一次建图与导航运行以及复习。依赖下载和反复调参应在课前或后续工作中完成。

## A 部分：状态估计与导航

### 6.1.1 架构

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/navigation_architecture.png" alt="Sensors, localization, costmaps, and Nav2" /></div>

*图 6.1-1：课程架构。SLAM 和 AMCL 在不同阶段运行；同一时间只有一个负责 `map → odom`。*

| 组件 | 作用 | 实现方式 |
| --- | --- | --- |
| 局部估计 | 连续位姿和速度 | `robot_localization` EKF → `/odom` |
| SLAM | 扫描数据和里程计 → 观测地图 | SLAM Toolbox，仅用于建图 |
| 地图服务器 | 已保存的占据栅格 → `/map` | `.yaml + .pgm` |
| AMCL | 地图、扫描数据和里程计 → 全局定位 | 发布 `map → odom` |
| 规划服务器 | 起点、目标和全局代价地图 → 路径 | A*、Dijkstra、Theta* |
| 控制器服务器 | 路径、状态和局部代价地图 → 速度 | 默认使用 MPPI；也可使用 DWB 和 RPP |
| 行为树导航器 | 组织规划、跟踪和恢复 | `NavigateToPose` 和行为树 |
| 生命周期管理器 | 配置、激活和健康状态 | 定位检查通过后激活导航 |

Nav2 是导航框架；Gazebo 提供物理仿真。机器人描述、传感器和桥接仍需单独集成。J501 是计算平台，而本课程为特定的差速驱动底盘建模。

### 6.1.2 坐标系与时间

```text
map -- SLAM/AMCL --> odom -- EKF --> base_footprint -- URDF --> base_link --> laser_link
```

用 ${}^{A}T_B$ 表示从 B 到 A 的变换：

```math
{}^{map}T_{base}={}^{map}T_{odom}\,{}^{odom}T_{base}.
```

里程计在局部保持连续；地图定位可以修正累积漂移。SLAM/AMCL 调整 `map → odom`，而不重新定义短期里程计坐标系。

传感器点需要经过标定的外参：

```math
{}^{base}\mathbf p={}^{base}R_{laser}\,{}^{laser}\mathbf p+{}^{base}\mathbf t_{laser}.
```

错误的变换会使每次观测产生偏差。时间戳不匹配会导致运动时的扫描数据错位。在针对扭曲的墙面调整 SLAM 之前，请先检查这两项。

### 6.1.3 轮速计与 IMU 的 EKF

对于差速驱动：

```math
x_{k+1}=x_k+v_k\cos\theta_k\Delta t,\quad
y_{k+1}=y_k+v_k\sin\theta_k\Delta t,\quad
\theta_{k+1}=\theta_k+\omega_k\Delta t.
```

航向误差会累积为位置误差。仿真中的万向轮和车轮打滑也可能影响仅由编码器计算的航向。

[EKF 配置](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/ekf.yaml)融合了车轮前向速度、零横向速度和 IMU Z 轴角速度。它不使用车轮积分得到的位置和偏航角，也不使用 IMU 绝对姿态，从而避免重复使用同源信息以及依赖仿真世界中的航向初始化。

```math
P_k^-=F_kP_{k-1}F_k^T+Q_k,\qquad
K_k=P_k^-H_k^T(H_kP_k^-H_k^T+R_k)^{-1}.
```

默认的 `odometry_source:=ekf` 使 EKF 成为 `odom → base_footprint` 的唯一发布者。原始车轮 TF 保留在未桥接的 `/wheel/tf` 上。`odometry_source:=wheel` 是显式的对比模式。

### 6.1.4 AMCL 重新定位

AMCL 使用粒子近似表示位姿概率。里程计用于传播样本；扫描数据与地图的一致程度会改变粒子权重：

```math
\overline{x}_k^{(i)}\sim p(x_k\mid x_{k-1}^{(i)},u_k),\qquad
w_k^{(i)}\propto p(z_k\mid\overline{x}_k^{(i)},m)w_{k-1}^{(i)}.
```

进行归一化和重采样。**2D Pose Estimate** 提供近似初始位姿，但不能证明定位成功。

课程监测程序要求位置标准差低于 0.20 m、偏航角标准差低于 0.30 rad、至少 55% 的扫描端点与占据栅格一致、观测数据足够新，并且有五次不同的 AMCL 更新通过检查。TF 在扫描采集时刻进行查询。只有满足这些条件后才会激活导航。

这些教学阈值无法排除对称环境中协方差较低但定位错误的情况。应验证具有辨识度的几何结构和观测数据，而不是绕过检查。

### 6.1.5 行为树与生命周期

行为树节点返回 `SUCCESS`、`FAILURE` 或 `RUNNING`。顺序节点依次执行子节点；回退节点选择替代方案；恢复节点组织重试。

[课程行为树](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/behavior_trees/navigate.xml)选择规划器和控制器，定期计算路径并沿路径行驶。其中的 `RateController hz="0.5"` 将全局重新规划频率限制为 0.5 Hz，不同于控制器的 15 Hz。启动时会将 XML 模板中的默认控制器替换为指定的控制器。恢复操作包括清除代价地图、等待、旋转和后退；提供恢复操作并不保证一定成功。

生命周期状态包括 `unconfigured`、`inactive` 和 `active`。建图时不会启动 Nav2 导航节点。在导航模式下，未配置的节点可能正在按设计等待重新定位。

## B 部分：仿真平台

### 6.1.6 环境与传感器限制

| 项目 | 基准配置 |
| --- | --- |
| 操作系统 / ROS | Ubuntu 22.04 / ROS 2 Humble |
| 仿真器 / 导航 | 记录的运行使用 Fortress 6.16.0 / Nav2 1.1.20 |
| 底盘 | 基于 STEP 模型的差速驱动；保守估计的占地轮廓约为 0.49 × 0.49 m |
| 激光雷达 | Fortress `gpu_lidar`，720 × 32 条规则射线，10 Hz |
| 视场角 | 水平 360°，垂直 −7° 至 52° |
| 量程 | 传感器最大量程 12 m；处理感兴趣区域为 10 m |
| 建图 | 三维点云高度切片 → LaserScan → SLAM Toolbox |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/gazboo.png" alt="Actual Gazebo course world" /></div>

*图 6.1-2：墙壁、门口和货架使机器人需要绕行才能从起点到达目标。*

保持此 Gazebo 界面打开，以观察底盘的实际运动，同时在 RViz2 中查看扫描数据、地图和路径。使用实体树识别墙壁和货架。建图时，观察底盘穿过门口时地图如何扩展；导航时，检查底盘是否沿规划通道行驶。保持仿真运行，因为暂停 Gazebo 会停止仿真时间。

这不是完整的 MID-360 仿真器。提供的 [Livox 插件](https://github.com/Livox-SDK/livox_laser_simulation/tree/main)面向 ROS Melodic / Gazebo 9，无法直接在 Fortress 中加载。本课程近似模拟其视场角，但不具备原生非重复扫描、逐点计时、运动畸变校正或真实噪声。`/livox/lidar` 是 `PointCloud2`，而不是 `CustomMsg`。

本课复用 M5.1 的里程计和时间同步概念，以及 M5.2 的建图和回环检测原理，在 Fortress 中使用 SLAM Toolbox 实现可运行的二维方案。迁移 M5.1 的 Fast-LIO2 还需要经过验证的点类型和时间信息、IMU 同步以及外参。

### 6.1.7 文件与阶段

`docs/M06-Localization-Navigation-and-Path-Planning/modules/` 包含构建和环境配置辅助工具、建图和导航启动辅助工具、底盘描述以及导航包。该导航包包含配置、算法客户端、行为树、可视化内容和验证记录。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/mapping_workflow.png" alt="Mapping and relocalization phase flow" /></div>

*图 6.1-3：保存地图不会改变当前运行的启动模式。定位前请先停止建图。*

## C 部分：可执行工作流程

如果已有原始传感器数据包，请按照[数据包实验第 0 节](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)操作：将数据包目录传给 `ros2 bag play "$BAG"`，并运行 `replay.launch.py mode:=mapping` 进行离线建图。无需 Gazebo 或 `survey`。下文第 6.1.8–6.1.10 节介绍新的在线数据采集；数据包实验第 5 节提供离线地图保存命令。之后加载保存的地图，进行实时仿真或硬件导航验证。

### 6.1.8 构建并开始建图

停止之前同一域中的仿真。在终端 A 中：

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_mapping.sh
```

缺失的依赖项会下载并解压到 `build/m06_nav2_deps/`，不会更改系统安装。首次下载需要网络连接。添加 `headless:=true rviz:=false` 可仅在服务器端运行。

建图场景中不包含锥桶；导航时会将其恢复为已保存地图中不存在的障碍物。

终端 B：

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 topic info /livox/lidar
ros2 topic info /wheel/odometry
ros2 topic info /imu/data
ros2 topic info /odom
ros2 topic info /scan
ros2 run tf2_ros tf2_echo odom base_footprint
```

检查完成后，按 Ctrl+C 停止持续运行的 `tf2_echo` 命令。在每个执行命令的终端中加载工作空间环境。

### 勘测前录制建图数据包

按照[录制实验](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)检查输入和 QoS。在单独的终端 C 中运行：

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/mapping_sim_01/bag"
```

在 B 中运行 `survey` 之前，确认已订阅所需的输入。使用硬件时，应选择 `real` 并使用 M3 驱动，而不是使用此仿真启动程序。

### 6.1.9 勘测与回环闭合

```bash
ros2 run j501_navigation survey --output build/m06_results/survey.json
```

手动选定的 14 个航点组成的路线穿过门口，覆盖目标区域，然后返回起点附近。控制使用在线 SLAM 位姿和实时扫描数据，而不是预建地图或仿真器真值。这是教学勘测，而非自主探索。

检查地图扩展、墙体连续性和回环闭合情况。未知的灰色区域可能被遮挡或位于物体内部；不要为了美观将其填充为自由空间。更改匹配参数之前，先检查 IMU、里程计、TF 和采集时间。

### 6.1.10 保存占据栅格地图和位姿图

保持 A 运行并停止机器人。在 B 中：

```bash
ros2 run j501_navigation save_map --output build/m06_maps/office
```

| 输出 | 用途 |
| --- | --- |
| `office.pgm`, `office.yaml` | 供 Map Server、AMCL、Nav2 使用的观测占据栅格地图 |
| `office_posegraph.posegraph`, `.data` | 序列化的 SLAM 状态 |
| `office.metadata.json` | 仿真坐标系关系，仅用于评估 |

该工具保存实时 `/map` 并请求 SLAM 序列化；它不会将场景 YAML 栅格化来代替建图。共享时，将 `build/m06_maps/` 的输出复制到选定的持久化目录。停止 SLAM 之前先保存。

保存后，在 C 中按 Ctrl+C 并等待录制程序退出，然后运行 `ros2 bag info build/m06_sessions/mapping_sim_01/bag`。检查里程计、IMU、LiDAR 和静态 TF 的输入计数是否非零，以及是否覆盖完整勘测过程。重启仿真之前，归档参数、地图和位姿图。

### 6.1.11 重启并重新定位

在终端 A 中按 Ctrl+C，然后：

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh
```

默认读取 `build/m06_maps/office.yaml`；如果地图缺失，不会在未提示的情况下替换。要使用另一张已有的实测地图：

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh map:="$PWD/build/m06_maps/ekf/office.yaml"
```

该路径仅存在于保存过 EKF 地图的机器上。全新克隆的环境应执行本课的建图流程。

在 C 中开始录制新的导航数据包，并在 B 中重新定位之前确认输入：

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/navigation_sim_01/bag"
```

在 B 中：

```bash
ros2 run j501_navigation relocalize --pose 0 0 0 \
  --output build/m06_results/relocalization.json
```

等待出现 `"succeeded": true`。也可以使用 RViz 的 **2D Pose Estimate** 并缓慢旋转。`relocalize --global` 会请求全局初始化，但不保证收敛。

```bash
ros2 topic echo /localization/metrics --once
ros2 topic echo /localization_ready --once
ros2 lifecycle get /bt_navigator
```

导航状态应变为 `active`。不要手动激活导航来绕过定位失败。

### 6.1.12 导航并导出图像

```bash
ros2 run j501_navigation global_plan --planner astar --goal 9 5.7 0
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 9 5.7 0 --output build/m06_results/mapped_navigation.json
```

首次扫描地图中的目标坐标约为 `(9,5.7)`，而固定场景中的坐标为 `(4.5,2.7)`。两者的关系为：

```math
\mathbf p_{world}=R(\theta_0)\mathbf p_{map}+\mathbf t_0.
```

勘测从世界坐标系平移量 `(-4.5,-3)` 附近开始。如果首次扫描的位姿或朝向发生变化，需要在 RViz 中重新选择目标。

默认算法视图显示绿色的初始参考、蓝色的定位轨迹以及 LiDAR 点和检测框。导航结束后，保持 A 运行：

```bash
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

输出为 `build/m06_results/algorithm_view.png` 和 `.json`。轨迹表示估计定位结果；点和检测框来自一个带时间戳的检测帧。

导航结束后，停止运动，保存图像，然后关闭并检查 C 中的 `navigation_sim_01/bag`。提交两份数据包信息报告和设置。共享实验中的 `replay.launch.py` 可在不使用 Gazebo 的情况下，根据原始建图输入重新计算 EKF、检测和 SLAM。

## D 部分：结果与故障排查

### 6.1.13 解读结果

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/mapping_drift_comparison.png" alt="Encoder-only and EKF measured maps" /></div>

*图 6.1-4：分别运行得到的实测结果。EKF 改善了转弯先验，减少了倾斜或重复的墙体。*

[EKF 建图记录](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/environment.json)显示，占据栅格到已知场景表面的距离第 95 百分位数从约 0.400 米降至 0.075 米。这一离线单向指标不能衡量未知区域的完整性或全程位姿精度。场景几何信息不会输入 SLAM 或 EKF。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/lidar_workflow.png" alt="Recorded mapping-to-navigation workflow" /></div>

*图 6.1-5：此前记录的一次流程运行。不同的地图和配置版本必须保留各自的测量结果。*

[EKF 重新定位](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/relocalization.json)和[导航](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/navigation.json)记录提供了状态、误差和采样间隙。接触样本数为零不能证明全程安全，也不能作为硬件验收依据。

### 6.1.14 故障排查

| 现象 | 首先检查 | 处理方法 |
| --- | --- | --- |
| 没有导航器，但存在 SLAM | 是否仍处于建图模式？ | 保存、停止建图并启动导航 |
| 导航器未配置 | AMCL 初始位姿和检查结果 | 重新定位并检查指标 |
| `actual_trajectory_map: null` | 评估元数据和模式 | 不能作为定位有效的证据 |
| 墙体倾斜或重复 | IMU、里程计、TF、时间戳 | 恢复 EKF 基线并重新建图 |
| 目标位于地图之外 | 是否混用了固定场景和实测坐标 | 在当前地图中选择目标 |
| 未加载新地图 | 地图绝对路径和保存时间 | 使用显式 `map:=` 重启 |
| 没有蓝色轨迹 | 新启动、定位和运动情况 | 检查 `/lab/estimated_path` |

### 6.1.15 练习与待完成的硬件工作

绘制 TF 树，确保每个变换只有一个发布者；在定位前检查规划器状态；保存自己的地图和配置；比较两个初始位姿；测试三个可到达的目标，并记录实测结果或“未测试”。说明每个误差指标所用的坐标系及其局限性。

| 硬件记录 | 状态 |
| --- | --- |
| 底盘驱动、LiDAR、外参 | 待标定 |
| 车轮和 IMU 协方差及 EKF | 待采集 |
| 场地地图和重新定位 | 待建图 |
| 轨迹、停车、终点误差 | 待低速测试 |
| 照片、视频和故障记录 | 实验后添加 |

在硬件上运行时，禁用仿真时间，复用 M3 输入，避免重复发布 TF，并在导航前标定机器人轮廓、速度、制动距离和命令超时。

## 参考资料

- [Nav2 概念](https://docs.nav2.org/rolling/getting_started/navigation_concepts/)：检查与 Humble 的兼容性。
- [Nav2 Humble 启动配置](https://github.com/ros-navigation/navigation2/tree/humble/nav2_bringup)
- [SLAM Toolbox](https://github.com/SteveMacenski/slam_toolbox)
- [robot_localization](https://docs.ros.org/en/humble/p/robot_localization/)
- [Livox 仿真要求](https://github.com/Livox-SDK/livox_laser_simulation/tree/main)

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
