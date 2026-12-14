---
title: "M6 决策层：定位、导航与路径规划"
description: "移动机器人全栈课程：M6 决策层：定位、导航与路径规划（4 课时）"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_localization_navigation_and_path_planning_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M6 决策层：定位、导航与路径规划

M3 提供传感器和连续里程计数据；M5 建立地图；M6 利用它们进行导航决策。使用课程底盘仿真，按照**启动数据源 → 录制 rosbag → LiDAR 建图 → 保存 → 重定位 → 全局规划 → 障碍物检测/局部避障 → 多机器人基础**的流程操作，为后续 J501 硬件实践做好准备。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/navigation_architecture.png" alt="Navigation architecture" /></div>

*图 M6-1：感知、估计、定位、规划和控制各有不同的接口与验收标准。*

## 课程与目标

| 课程 | 原理 | 实践/交付成果 |
| --- | --- | --- |
| [6.1 Nav2 设置](6.1_Nav2_Setup_and_Configuration.md) | TF、EKF、AMCL、生命周期、行为树 | 实时建图、保存/重新加载、以重定位为前提的导航 |
| [6.2 规划算法](6.2_Global_and_Local_Path_Planning.md) | Dijkstra/A*/Theta*、DWB/MPPI/RPP、代价地图 | 固定场景对比、独立局部控制、失败情况 |
| [6.3 障碍物与预测](6.3_Dynamic_Obstacle_Avoidance_and_Pedestrian_Prediction.md) | 地面 RANSAC、聚类、跟踪/预测理论 | 检测点/边界框和轨迹可视化；预测扩展 |
| [6.4 多机器人基础](6.4_Multi-Robot_Collaboration_and_Formation_Navigation.md) | DDS、命名空间/TF、领航者-跟随者、故障处理 | 通信和离线目标几何计算；双机器人集成待完成 |

每节课安排一课时，需提前做好准备。下载、反复调参、完整预测评估和硬件实践应在课前或课后完成。四节课的内容均包含原理、公式、插图、操作说明和评估标准，不会将计划中的集成工作当作实测结果。

## 前置知识与环境

- [M1.4 ROS 2](../M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md)：节点/话题/动作/启动。
- [M3.1 LiDAR](../M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md)：点格式/外参。
- [M3.4 EKF](../M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md)：轮速/IMU 融合。
- [M5.1 运动估计](../M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md)：VO/VIO/LIO、Fast-LIO2 和里程计；此处不运行 Fast-LIO2。
- [M5.2 完整 SLAM](../M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md)：回环闭合、位姿图和全局优化。
- [M5.5 地图管理与导航接口](../M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md)：预留的课程衔接章节，课程内容待补充；本模块提供可运行的二维工作流程。
- [M4.2 跟踪](../M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking.md)：可选的视觉/多目标扩展。

| 项目 | 课程基准环境 |
| --- | --- |
| 操作系统/ROS | Ubuntu 22.04 / Humble |
| 仿真 | Fortress 6.16.0 / 基于 STEP 模型的差速底盘 |
| 导航 | 已记录的 Nav2 1.1.20 环境；AMCL + MPPI 基准配置 |
| 里程计 | `robot_localization`、编码器前向速度和 IMU 偏航角速度 |
| LiDAR | 近似 MID-360 视场角的规则射线三维传感器，并非原生 Livox 扫描 |
| 地图 | 实时 SLAM 观测；预构建的测试地图仅用于明确的对比 |
| 硬件 | 用于仿真的开发电脑；后续使用 J501/底盘/LiDAR，编队需要两套 |

ROS 2 不是物理仿真器。本课程使用 Fortress 和 `ros_gz_bridge`；Classic 示例命令不能直接替代。真实 Livox CustomMsg/逐点时间信息/Fast-LIO 需要单独适配。

## 仿真界面与观察要点

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/gazboo.png" alt="J501 chassis, multi-room Gazebo world, and entity tree" /></div>

*图 M6-2：实际的 Gazebo 界面。三维视口显示底盘、墙壁、门口和货架；Entity Tree 列出场景实体。此截图使用导航场景。建图使用相同的静态布局，但不包含为后续避障添加的锥桶。*

启动下方工作流程后，结合使用以下视图：

| 视图 | 观察要点 | 实验 |
| --- | --- | --- |
| 上图所示的 Gazebo | 底盘的实际运动、门口、障碍物和接触情况；在实体树中检查墙壁和货架 | 6.1 建图勘测、6.2 房间绕行、6.3 锥桶避障 |
| RViz2 | `/map`、扫描数据、TF、全局路径、局部代价地图和聚类边界框 | 将感知和规划输出与物理场景对应起来 |
| 导出的算法图 | 初始参考路径、估计轨迹和一个带时间戳的检测帧 | 保存对比结果并检查失败情况 |

保持 Gazebo 仿真运行：暂停会使 `/clock` 停止，导致建图/导航无法正常进行。检查可见物体是否也在 RViz 中产生预期的扫描和代价地图响应。三维场景本身不是 SLAM 地图。

## 共同前提：先录制数据

按照 [rosbag 实验](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)处理仿真和物理输入：检查数据源、运动前录制、停止后检查，然后回放。建图和导航使用独立的数据包。实验提供时钟/QoS 设置，以及分别用于原始输入和已录制输出的回放命令。历史图表和验证 JSON 不包含原始数据包；今后采集时请一并保存。

**已有录制的数据包？**请按照[第 0 节中的双终端命令](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)操作。终端 A 启动 `replay.launch.py`；终端 B 设置 `BAG="/your/data/path/bag"`，然后运行 `ros2 bag info "$BAG"`，并使用输入白名单运行 `ros2 bag play "$BAG"`。请提供包含 `metadata.yaml` 和所有数据分段的目录。`replay.launch.py` 没有 `bag:=` 参数。离线建图/检测可以直接使用现有输入；实时导航使用由此保存的地图。

## 主要工作流程

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/mapping_workflow.png" alt="Mapping-to-navigation phases" /></div>

*图 M6-3：保存不会自动停止 SLAM 或启动 AMCL。*

终端 A：

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_mapping.sh
```

首先在单独的终端 C 中开始录制；等待输入订阅建立后，再在终端 B 中进行勘测：

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/mapping_sim_01/bag"
```

终端 B：

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 run j501_navigation survey --output build/m06_results/survey.json
ros2 run j501_navigation save_map --output build/m06_maps/office
```

首先在终端 C 中按 Ctrl+C 关闭并检查建图数据包，然后停止终端 A 并启动导航：

```bash
# C
ros2 bag info build/m06_sessions/mapping_sim_01/bag
# A: Ctrl+C, then
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh
```

导航启动后，在终端 C 中录制新的数据包并确认输入，然后在终端 B 中进行重定位/导航：

```bash
# C
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/navigation_sim_01/bag"
```

在终端 B 中：

```bash
ros2 run j501_navigation relocalize --pose 0 0 0
# Wait for succeeded=true before navigation
ros2 run j501_navigation navigate --planner astar --controller MPPI --goal 9 5.7 0
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

检查、坐标系和故障排查方法参见 6.1。`build/m06_maps/` 是本地输出目录；新克隆的仓库必须进行勘测。可以使用 `map:="$PWD/build/m06_maps/ekf/office.yaml"` 选择现有的本地 EKF 地图。测试地图的目标点 `(4.5,2.7)` 与实测地图的目标点 `(9,5.7)` 不同。

导航结束后，停止运动并导出结果，然后在终端 C 中按 Ctrl+C 并运行 `ros2 bag info build/m06_sessions/navigation_sim_01/bag`。

## 共享接口

| 接口 | 归属 |
| --- | --- |
| `/wheel/odometry`、`/imu/data` | 仿真输入；使用 M3 硬件驱动替换 |
| `/odom`、`odom → base_footprint` | EKF，唯一的 TF 发布者 |
| `/livox/lidar` | PointCloud2；名称不代表原生 MID-360 仿真 |
| `/scan` | 用于 SLAM/AMCL/清除的高度投影 |
| `/perception/obstacles` | 在局部代价地图中标记障碍物的非地面点 |
| `/perception/boxes`、`/perception/detections` | 几何信息，不包含持久 ID 或语义类别 |
| `/map`、`map → odom` | 建图期间由 SLAM 提供；之后由地图服务器/AMCL 提供 |
| `/cmd_vel` | 此 Humble 基准配置中从控制器发送到驱动端的 Twist 消息 |
| `/clock` | 仿真时间；硬件使用系统时间 |

## 实验依据与剩余工作

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view.png" alt="Measured trajectory and LiDAR cluster output" /></div>

*图 M6-4：估计轨迹及一帧带时间戳的检测结果，附三维聚类的正交投影。*

程序、配置和独立记录位于[导航包](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/README.md)和[验证目录](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation)中。不同场景和配置版本必须分别评估，不能合并为通用性能排名。

待完成：原生 MID-360/Fast-LIO 适配、多帧跟踪、两秒预测、预测控制、在线多机器人协同和实体实验。第 6.3/6.4 课提供理论、接口和练习，结果仍待验证。

硬件表格尚待补充实测型号、外参、协方差、场地、速度、轨迹、照片、视频和故障记录。仿真中的质量、摩擦和悬架参数仍为估计值。请提交地图和图表、版本和设置、定位记录、规划和控制记录、检测器图示及故障分析。未开展的硬件工作应相应标注。

[图像目录](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/images/README.md)包含可编辑的 draw.io 源文件、SVG/PNG 插图和重新生成代码；实测截图保存在配套包中。

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
