---
title: "5.2 完整 SLAM：回环检测与全局地图优化"
description: "移动机器人全栈课程：5.2 完整 SLAM：回环检测与全局地图优化"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_complete_slam_loop_closure_optimization
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 5.2 完整 SLAM：回环检测与全局地图优化

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-optimized-map.png" alt="RTAB-Map map comparison before and after optimization: loop closure and global optimization significantly reduce error accumulation" /></div>

*图片来源：https://learn-udacity.top/udrb552921/Robotics%20Software%20Engineer%20v5.0.0/Part%2006-Module%2001-Lesson%2004_GraphSLAM/18.%20RTAB-Map%20Optimization%20and%20Output.html*

在上一课中，我们介绍了机器人运动估计的基础知识，并实现了实时位姿估计。然而，我们也发现了一个问题：虽然运动估计算法可以持续计算机器人的位置和朝向，但无法完全避免误差累积。例如，机器人沿着办公室走廊行驶一圈，最终回到起点。虽然机器人实际上已经回到原来的位置，但里程计估计的轨迹可能无法闭合。

那么，机器人能否识别之前到过的地方，并利用这些信息修正之前的轨迹呢？这是 SLAM（同步定位与建图）要解决的核心问题之一，也是本课的重点。本课将重点介绍回环检测和位姿图优化，并在 Jetson J501 上使用 RTAB-Map 实现完整的 RGB-D SLAM 建图流程。

本课学习目标：

- **理解完整的 SLAM 架构**：区分前端里程计和后端优化；
- **掌握回环检测**：了解机器人如何识别之前到过的地方；
- **理解位姿图优化**：了解如何修正全局轨迹和地图；
- **完成 RTAB-Map 实验**：实现回环检测、地图优化和结果验证。

## 1. 从里程计到 SLAM

无论使用 VO、VIO 还是 LIO，每次估计都可能包含误差。随着机器人不断移动，这些误差会逐渐累积。这种漂移会直接导致一个问题：当机器人在不同时间经过同一位置时，可能会错误地将同一个物体记录在地图的不同位置。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-loop-closure-path.png" alt="Closed-loop path illustration: the estimated trajectory (orange) and the true starting point (blue) do not precisely coincide" /></div>

为了减少这种累积误差，完整的 SLAM 系统通常不会仅依赖最近几帧的运动估计，而是将新的传感器观测与已构建的地图进行比较。当机器人再次经过之前到过的位置时，SLAM 就有机会发现当前位置与历史位置之间的关联。这个过程称为回环检测。

因此，与主要关注连续运动估计的里程计相比，完整的 SLAM 不仅估计机器人的运动，还利用历史观测修正轨迹，并维护全局一致性更好的环境地图。

## 2. 完整 SLAM 系统的核心工作流程

典型的 SLAM 系统不仅需要通过前端里程计估计机器人的运动，还需要记录历史观测、识别再次经过的场景，并利用这些信息优化机器人轨迹。整个过程可以概括为：

`Motion estimation` → `Pose graph construction` → `Loop closure` → `Global optimization` → `Map update`。

### 2.1 关键帧与位姿图构建

机器人移动时，前端里程计会持续估计新的位姿。完整的 SLAM 系统还需要记录这些位姿之间的关系。为了避免存储所有传感器数据带来的计算负担，许多 SLAM 算法会选择具有代表性的观测作为**关键帧**或地图节点。这些节点及其之间的关系构成了**位姿图**。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-pose-graph.png" alt="Pose graph example: nodes T0–T4 connected by odometry constraints" /></div>

在位姿图中：

- 节点：表示机器人在某一时刻的位姿；
- 边：表示两个位姿之间的相对运动约束。

最初，这些约束主要来自里程计。然而，由于里程计存在累积误差，仅靠相邻节点之间的约束仍无法保证整个地图的全局一致性。因此，SLAM 还需要根据历史观测构建额外的约束。

### 2.2 回环检测与约束构建

假设机器人从办公室出发，经过走廊后再次回到办公室。虽然两个时刻的里程计位置可能不同，但它们实际上对应同一个地方。回环检测的任务就是发现历史位置与当前位置之间的这种关联。

以 RTAB-Map 为例，它可以利用视觉特征和词袋模型检索与当前图像相似的历史观测，然后通过几何一致性检查确认是否真正发生了回环。

整个过程主要包括三个步骤：

1. **场景检索**：在历史观测中查找与当前场景相似的位置；
2. **几何验证**：利用特征匹配和几何关系排除错误匹配；
3. **回环约束**：在当前节点与历史节点之间构建新的位姿约束。

请注意，回环检测并不只是判断两张图像看起来是否相似。例如，两条外观相似的走廊不一定是同一个位置。如果错误地构建了回环约束，反而可能使整个地图发生扭曲。因此，可靠的几何验证非常重要。

### 2.3 位姿图优化与地图更新

回环检测成功后，SLAM 系统会向现有位姿图添加一个新的约束。此时可能出现矛盾：里程计认为机器人当前位置距离起点仍有一段距离，而回环检测发现机器人已经回到了起点附近。

位姿图优化的作用是综合这些约束，重新计算一组一致性更好的机器人位姿。

优化并不是简单地将终点移动到起点，而是综合考虑里程计约束、回环约束及其各自的不确定性，联合调整相关节点的位姿。位姿调整后，根据这些位姿生成的点云或其他地图数据也可以重新对齐，从而改善地图重影、墙面错位等问题。在 ROS 2 中，这种全局修正通常通过 `map → odom` 坐标变换体现。

这样，机器人既能保留连续的局部运动估计，又能利用 SLAM 获得修正后的全局地图位置。

## 3. 动手实践：使用 RTAB-Map 实现完整 SLAM

我们已经了解了完整 SLAM 系统的核心工作流程。接下来，我们将使用 Orbbec Gemini 2 相机和 RTAB-Map 实现关键帧建图、回环检测和全局地图优化。

本实验与上一课最大的区别在于：上一课只关注相机如何移动，而本课进一步利用历史观测修正轨迹，并构建具有全局一致性的环境地图。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-gemini2-dataflow.png" alt="Orbbec Gemini 2 and RTAB-Map data flow: RGB-D observations are used by both the odometry and the SLAM back-end" /></div>

### 3.1 准备软件环境

开始 SLAM 实验之前，我们需要确认 Jetson 已安装 ROS 2、Orbbec 相机驱动、RTAB-Map 和相关开发工具。如果某个软件已经安装，可以跳过相应的安装步骤，继续检查下一个组件，避免重复安装。

**检查 ROS 2 Humble**

ROS 2 是本实验的软件基础。Orbbec 相机驱动和 RTAB-Map 都需要在 ROS 2 环境中运行。

```bash
ls /opt/ros/
source /opt/ros/humble/setup.bash
echo $ROS_DISTRO
ros2 --help
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-ros2-humble-check.png" alt="Checking the ROS 2 Humble environment in a terminal" /></div>

如果输出 `humble`，且 `ros2 --help` 正常显示帮助信息，则说明 ROS 2 命令行环境可用。否则，请参考[初学者指南](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners)安装 ROS。

**检查构建工具和依赖管理工具**

Orbbec ROS 2 驱动可能需要从源码构建，因此需要 Git、CMake、Colcon 和 rosdep 等工具。

```bash
git --version
cmake --version
colcon version-check
rosdep --version
```

如果所有命令都正常输出版本信息，说明相关工具可用，可以继续检查 Orbbec 驱动。如果看到 `command not found`，请安装缺失的工具。

**检查 Orbbec Gemini 2 驱动**

确保已加载 ROS 2 环境。如果之前创建过 `~/ros2_ws` 工作空间，也请加载其环境：

```bash
source /opt/ros/humble/setup.bash

if [ -f ~/ros2_ws/install/setup.bash ]; then
  source ~/ros2_ws/install/setup.bash
fi

ros2 pkg prefix orbbec_camera
ls /etc/udev/rules.d/99-obsensor-libusb.rules
ros2 run orbbec_camera list_devices_node
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-orbbec-driver-check.png" alt="Checking the Orbbec Gemini 2 driver and device recognition in a terminal" /></div>

如果程序识别到 Gemini 2 并显示设备信息，说明相机连接和 SDK 访问正常。否则，请运行以下命令安装驱动。

```bash
# Download the source code
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
git clone -b v2-main https://github.com/orbbec/OrbbecSDK_ROS2.git
cd ~/ros2_ws

# Install the driver
sudo rosdep init
rosdep update
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --cmake-args -DCMAKE_BUILD_TYPE=Release
source ~/ros2_ws/install/setup.bash

# Configure permissions
cd ~/ros2_ws/src/OrbbecSDK_ROS2/orbbec_camera/scripts
sudo bash install_udev_rules.sh
sudo udevadm control --reload-rules
sudo udevadm trigger

# Check the environment
ros2 pkg prefix orbbec_camera
ls /etc/udev/rules.d/99-obsensor-libusb.rules
```

**安装 RTAB-Map**

RTAB-Map 为 ROS 2 Humble 提供了二进制软件包，可以直接使用 apt 安装：

```bash
sudo apt update
sudo apt install -y ros-humble-rtabmap-ros
ros2 pkg list | grep rtabmap
```

如果输出不为空，即可继续配置可视化环境。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-pkg-list.png" alt="Checking the installed RTAB-Map packages in a terminal" /></div>

**检查可视化和调试工具**

```bash
command -v rviz2
command -v rtabmap-databaseViewer
ros2 pkg prefix tf2_tools
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-tools-check.png" alt="Checking rviz2, rtabmap-databaseViewer and tf2_tools in a terminal" /></div>

如果找到了这三个工具，说明设备已具备后续实验所需的可视化工具。否则，请参考[初学者指南](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners)进行安装。

### 3.2 启动 RTAB-Map SLAM

#### 启动相机

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch orbbec_camera gemini2.launch.py \
  enable_color:=true \
  enable_depth:=true \
  depth_registration:=true \
  align_mode:=HW \
  enable_frame_sync:=true \
  depth_colorizer_mode:=none \
  enable_point_cloud:=false \
  enable_ir:=false
```

#### 启动 SLAM

```bash
ros2 launch rtabmap_launch rtabmap.launch.py \
  visual_odometry:=true \
  depth:=true \
  frame_id:=camera_link \
  vo_frame_id:=odom \
  odom_topic:=/odom \
  rgb_topic:=/camera/color/image_raw \
  depth_topic:=/camera/depth/image_raw \
  camera_info_topic:=/camera/color/camera_info \
  approx_sync:=true \
  qos:=2 \
  publish_tf_odom:=true \
  publish_tf_map:=true \
  database_path:=$HOME/slam_maps/m5_2_gemini2.db \
  rtabmap_viz:=true \
  rviz:=false
```

这些参数由 RTAB-Map 官方 ROS 2 启动文件提供。其中，`visual_odometry:=true` 会启动 RGB-D 里程计节点，因此无需单独运行 `rgbd_odometry`。

关键参数如下：

| 参数 | 说明 |
|-|-|
| `visual_odometry:=true` | 自动启动 RGB-D 视觉里程计 |
| `frame_id:=camera_link` | 使用相机机身作为运动参考 |
| `vo_frame_id:=odom` | 设置局部里程计坐标系 |
| `approx_sync:=true` | 使用近似时间同步 |
| `qos:=2` | 使用尽力而为 QoS 接收传感器数据 |
| `publish_tf_odom:=true` | 发布局部里程计 TF |
| `publish_tf_map:=true` | 发布全局地图校正 TF |
| `database_path` | SLAM 数据库的保存位置 |
| `rtabmap_viz:=true` | 启用 RTAB-Map 可视化界面 |

如果在无显示器环境中通过 SSH 运行，请将 `rtabmap_viz:=false`，以避免图形界面初始化失败。

首次实验时，请使用新的数据库文件名。如果已存在同名数据库，RTAB-Map 可能会加载并继续使用之前的地图。

### 3.3 观察实时 SLAM 建图

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-database-viewer-loop.png" alt="RTAB-Map Database Viewer: 3D map, odometry and loop closure views" /></div>

首先，将相机对准纹理清晰的区域，例如桌子、门框或墙上的海报，然后缓慢移动相机。正常情况下，地图会随着相机移动逐渐扩展，位姿图中也会不断添加新节点。

**为了验证回环检测和图优化，本实验需要让相机再次观察之前经过的位置。**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-map-labels.png" alt="RTAB-Map map visualization: Table, Cabinet, Equipment labels and a closed trajectory" /></div>

### 3.4 使用数据库查看器查看地图

实验结束后，在终端窗口中按 CTRL+C 停止 SLAM 程序，并等待地图保存完成。然后使用 RTAB-Map 专用的数据库查看器工具检查保存的 SLAM 地图。

在带有图形桌面的终端中运行：

```bash
rtabmap-databaseViewer ~/slam_maps/m5_2_gemini2.db
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-database-viewer-saved.png" alt="RTAB-Map Database Viewer: inspecting the saved SLAM database" /></div>

打开数据库后，建议检查历史位姿节点、回环约束、优化后的轨迹和点云地图是否与采集的环境一致。本课只要求保存和检查 SLAM 数据库。M5.5 将进一步介绍地图加载、重定位以及导出 Nav2 所需的二维导航地图。

## 4. 总结

本课学习了完整 SLAM 系统的核心工作原理，并在 Jetson 上使用 Orbbec Gemini 2 和 RTAB-Map 完成了 RGB-D SLAM 实验。

从系统工作流程来看：

- 视觉里程计持续估计相机运动并提供局部位姿信息；
- 位姿图管理历史位姿及其约束；
- 回环检测识别之前经过的场景，并建立新的历史位置约束；
- 全局优化根据这些约束调整相关位姿，提高轨迹和地图的全局一致性。

通过本实验，我们不仅实现了实时建图，还学习了如何检查回环检测结果、分析地图质量，以及保存和查看 SLAM 数据库。然而，SLAM 系统输出的轨迹、位姿图和点云无法直接解决机器人空间理解的所有问题。当机器人需要判断障碍物占据多大空间、机械臂末端距离桌面有多远，或者路径是否与障碍物保持安全距离时，就需要一种更适合空间计算的三维几何表示。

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
