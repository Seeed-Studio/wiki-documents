---
title: "Jetson 地图管理、重定位与导航地图接口"
description: "移动机器人全栈课程：5.5 地图管理、重定位与导航地图接口"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_map_management_relocalization_navigation_interface
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 5.5 地图管理、重定位与导航地图接口

在前面的课程中，我们使用 RTAB-Map 实现了 RGB-D SLAM，使用 Nvblox 构建了三维几何地图，并进一步学习了如何结合 AI 感知构建空间语义地图。但在实际机器人应用中，建图通常只需进行一次，而机器人需要反复使用已有地图。例如，机器人重启后，如何知道自己在地图上的位置？我们又该如何保存 SLAM 地图并将其提供给导航系统？

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-rtabmap-interface-overview.png" alt="RTAB-Map software interface: loop-closure image at top-left, odometry video stream at bottom-left, and the 3D map at top-right, showing how a robot explores the environment to build and optimize a map" /></div>

本课重点介绍地图保存、加载、重定位和导航接口。我们将使用 RTAB-Map 和 ROS 2 Nav2，在 Jetson 上完成从 SLAM 建图到导航地图准备的完整流程。

---

## 1. 从地图构建到地图使用

前面的课程主要关注机器人如何获取环境信息，而本课将介绍如何长期存储和重复使用这些信息。

实际移动机器人的运行通常分为两个阶段：

- **建图**：机器人探索环境，估计自身运动，并构建和优化地图。
- **定位**：机器人加载已有地图，并使用实时传感器数据确定自己在地图上的位置。

核心区别在于，建图需要持续扩展和更新地图，而定位主要使用已有地图计算当前位姿。

在 ROS 2 中，不同地图用于解决不同问题：

| 地图类型 | 主要内容 | 典型用途 |
| - | - | - |
| SLAM 数据库 | 关键帧、特征、位姿图、约束 | 回环检测和重定位 |
| 三维几何地图 | 点云、体素、TSDF、ESDF | 三维场景理解和避障 |
| 语义地图 | 物体类别、位置和空间关系 | 语义查询和目标导航 |
| 二维占据栅格 | 空闲、占据、未知区域 | Nav2 路径规划 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-types-comparison.png" alt="Comparison of four map types — SLAM database, 3D geometric map, semantic map and 2D occupancy grid — and their roles in robot applications" /></div>

这些地图并不相互排斥。例如，RTAB-Map 数据库用于视觉重定位，而二维占据栅格则告诉 Nav2 哪些区域可以通行。

---

## 2. 从 SLAM 地图到导航系统

在前面的课程中，我们使用 RTAB-Map 构建了环境地图。但仅有地图并不能实现自主导航。

例如，要从办公室入口移动到会议室，机器人需要两类信息：

- **环境地图**：哪些地方可以通行，障碍物在哪里？
- **机器人位置**：它当前位于地图上的什么位置？

导航系统必须结合这两类信息来规划运动路径。

### 2.1 二维占据栅格地图

前面介绍的 SLAM 地图包含运动轨迹、关键帧和三维空间信息。但对于在平坦地面上移动的机器人，路径规划通常只需要二维环境信息。因此，ROS 2 导航系统通常使用占据栅格来表示环境。占据栅格将环境划分为规则的栅格单元，每个单元表示对应区域的占据状态。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-occupancy-grid-map.png" alt="ROS 2 navigation Occupancy Grid map: white is free space, dark gray is occupied, light gray is unknown, and the blue circle marks the robot position" /></div>

在 ROS 2 中，占据栅格使用 `nav_msgs/msg/OccupancyGrid` 消息类型。主要占据状态为：`0` = 空闲，`100` = 占据，`-1` = 未知。

地图还包含分辨率、尺寸和原点。例如，当分辨率为 `0.05 m/cell` 时，每个栅格单元对应现实世界中 5 厘米 × 5 厘米的区域。RTAB-Map 可以将建图结果转换为二维占据栅格，供后续 Nav2 导航使用。占据栅格解决了“哪里可以通行”的问题，但机器人仍需要知道自己在地图上的位置。

### 2.2 地图坐标系、里程计坐标系和机器人坐标系

导航系统必须将机器人的实时位置与地图关联起来。ROS 2 使用 TF2 管理不同坐标系之间的变换。

在导航系统中，最重要的三个坐标系是：

- `map`：全局地图坐标系，表示机器人在已构建地图上的位置。
- `odom`：局部里程计坐标系，提供连续的运动估计，但可能逐渐产生漂移。
- `base_link`：机器人本体坐标系，通常定义在底盘上。

通过以下变换可以获得机器人在地图上的位姿：

$$T_{\mathrm{map}}^{\mathrm{base}} = T_{\mathrm{map}}^{\mathrm{odom}} \, T_{\mathrm{odom}}^{\mathrm{base}}$$

其中：

- $T_{\mathrm{map}}^{\mathrm{odom}}$ 由全局定位提供，用于校正里程计的累积漂移。
- $T_{\mathrm{odom}}^{\mathrm{base}}$ 由里程计系统提供，反映机器人的连续运动。

机器人重启后，可以加载已有的 RTAB-Map 数据库，并将当前相机图像与历史关键帧进行匹配，以恢复其在地图上的位置。这个过程称为**重定位**。

### 2.3 地图和定位如何为 Nav2 提供支持？

有了占据栅格和机器人在地图上的位姿，Nav2 就可以结合目标位置规划路径。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-nav2-pipeline.png" alt="Nav2 navigation pipeline: three inputs — Occupancy Grid, TF2 robot pose and Goal Pose — feed the Nav2 Path Planning module, whose output feeds Path Following and Motion Control" /></div>

至此，地图与定位之间的关系已经建立：占据栅格告诉机器人“哪里可以通行”，TF2 和重定位告诉它“自己在哪里”，而 Nav2 则规划“如何行进”。

接下来，我们将在 Jetson 上加载之前保存的 RTAB-Map 数据库，验证重定位，并将地图导出为 Nav2 支持的二维导航地图。

---

## 3. Jetson 实操：地图加载与重定位

在 M5.2 中，我们已经使用 Orbbec Gemini 2 和 RTAB-Map 完成了 RGB-D SLAM，并将建图结果保存为数据库。

本课将在已有地图的基础上完成三项任务：

1. **加载地图**：恢复之前构建的环境信息。
2. **重定位**：使用实时相机图像恢复机器人在地图上的位置。
3. **导出导航地图**：将 SLAM 地图转换为 Nav2 支持的二维格式。

### 3.1 准备工作

本实验沿用 M5.2 的软硬件环境。在 M5.2 的基础环境上安装地图管理组件：

```bash
sudo apt update
sudo apt install -y ros-humble-nav2-map-server ros-humble-rviz2
```

检查 M5.2 中保存的数据库：

```bash
ls -lh ~/slam_maps/m5_2_gemini2.db
```

为保留原始数据，创建一个实验副本：

```bash
mkdir -p ~/slam_maps/m5_5
cp ~/slam_maps/m5_2_gemini2.db ~/slam_maps/m5_5/localization.db
```

### 3.2 启动 RGB-D 相机

在终端 1 中启动 Gemini 2：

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

检查相机是否正常发布数据：

```bash
ros2 topic hz /camera/color/image_raw
ros2 topic hz /camera/depth/image_raw
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-camera-topic-hz.png" alt="Terminal output checking the publish rates of the Gemini 2 color and depth topics" /></div>

### 3.3 加载地图并启动重定位

在终端 2 中以定位模式启动 RTAB-Map：

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch rtabmap_launch rtabmap.launch.py \
  localization:=true \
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
  database_path:=$HOME/slam_maps/m5_5/localization.db \
  rtabmap_viz:=true \
  rviz:=false
```

与 M5.2 中的建图命令相比，关键变化是 `localization:=true`。该参数使 RTAB-Map 进入定位模式，在此模式下，它会与现有地图进行匹配，而不是继续正常的增量建图。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-rtabmap-localization-mode.png" alt="RTAB-Map running in localization mode: it loads the existing database and waits for the current image to match a historical keyframe" /></div>

### 3.4 验证重定位

RTAB-Map 启动后，将相机移动到 M5.2 中采集过的区域，并缓慢改变视角。

当当前图像成功匹配到历史关键帧时，RTAB-Map 会恢复相机在地图上的位姿。

在终端 3 中，检查 TF：

```bash
ros2 run tf2_ros tf2_echo map camera_link
```

建议重点检查以下几点：

- 现有地图是否成功加载。
- 当前图像是否能够与历史环境匹配。
- 是否能够查询到 `map → camera_link` 的有效变换，且其位置与真实环境相符。

> 注意：TF 查询成功并不保证重定位成功。还必须检查 RTAB-Map 的匹配状态和地图对齐结果。上述验证通过后，即表明机器人具备使用历史地图恢复自身位置的能力。

---

## 4. 导出二维导航地图

RTAB-Map 数据库适合存储关键帧和 SLAM 信息，但 Nav2 通常需要二维占据栅格作为静态导航地图。

接下来，将 RTAB-Map 生成的二维栅格地图保存为标准文件。

### 4.1 导出占据栅格

保持 RTAB-Map 运行，并检查二维地图话题：

```bash
ros2 topic list -t | grep OccupancyGrid
```

在本教程的默认 RTAB-Map 配置下，地图话题通常为 `/rtabmap/map`；请以实际输出为准。

检查地图数据：

```bash
ros2 topic echo /rtabmap/map --once --field info
```

确认地图正在发布后，运行：

```bash
mkdir -p ~/slam_maps/m5_5/nav2

ros2 run nav2_map_server map_saver_cli \
  -t /rtabmap/map \
  -f $HOME/slam_maps/m5_5/nav2/office_map
```

如果实际地图话题为 `/map`，请将 `-t` 替换为 `/map`。

### 4.2 检查导出结果

保存成功后，目录结构如下：

```text
~/slam_maps/m5_5/nav2/
├── office_map.pgm
└── office_map.yaml
```

这两个文件的用途不同：

| 文件 | 用途 |
| - | - |
| `office_map.pgm` | 存储二维占据栅格图像 |
| `office_map.yaml` | 描述地图分辨率、原点和占据阈值 |

查看 YAML 配置：

```bash
cat ~/slam_maps/m5_5/nav2/office_map.yaml
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-yaml-config.png" alt="Example office_map.yaml configuration: fields such as resolution, origin and image" /></div>

最重要的字段包括：

- `resolution`：每个像素代表的实际距离。
- `origin`：地图原点在 `map` 坐标系中的位姿。
- `image`：地图图像文件。

至此，我们已将 SLAM 建图结果转换为 Nav2 可以加载的地图文件。

> 如果二维栅格未能成功生成，请检查 RTAB-Map 是否启用了占据栅格生成，以及历史数据库是否包含所需的地图数据。

---

## 5. 使用 Nav2 加载并验证地图

获得二维导航地图后，我们可以通过 Nav2 地图服务器加载它，并在 RViz2 中检查结果。

本课仅验证地图接口，不启动完整的路径规划或底盘控制。

### 5.1 启动地图服务器

首先停止上一节中的 RTAB-Map 节点，避免两个节点同时发布 `/map`。

终端 1：

```bash
source /opt/ros/humble/setup.bash

ros2 run nav2_map_server map_server \
  --ros-args \
  -p yaml_filename:=$HOME/slam_maps/m5_5/nav2/office_map.yaml
```

地图服务器是一个 ROS 2 生命周期节点，启动后必须将其激活。

在终端 2 中运行：

```bash
ros2 lifecycle set /map_server configure
ros2 lifecycle set /map_server activate
```

检查节点状态：

```bash
ros2 lifecycle get /map_server
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-server-lifecycle.png" alt="Nav2 Map Server lifecycle node: output of the configure / activate state query" /></div>

激活后，地图服务器会在 `/map` 话题上发布地图数据。

### 5.2 在 RViz2 中查看地图

启动 RViz2：

```bash
rviz2
```

完成以下设置：

1. 将 `Fixed Frame` 设置为 `map`。
2. 点击 Add → Map。
3. 将 Topic 设置为 `/map`。

如果 RViz2 能够显示地图轮廓、墙壁和自由空间，则说明地图服务器已成功加载地图。

---

## 6. 总结

本课介绍了地图管理和重定位的基本原理，并使用 RTAB-Map 和 Nav2 完成了地图加载、机器人重定位以及二维导航地图的导出和验证。通过 M5，我们掌握了从运动估计、SLAM 建图和三维场景重建到地图保存与复用的完整流程。至此，机器人既能构建环境地图，也能利用现有地图确定自身位置。

---

## 参考资料

1. [RTAB-Map 文档：定位模式](https://rtabmap.readthedocs.io/en/latest/localization.html)
2. [ROS 2 nav2_map_server](https://docs.nav2.org/configuration/packages/configuring-map-server.html)
3. [ROS 2 nav_msgs/OccupancyGrid 消息定义](https://docs.ros.org/en/humble/p/nav_msgs/interfaces/msg/OccupancyGrid.html)
4. [ROS 2 TF2 坐标变换](https://docs.ros.org/en/humble/concepts/intermediate/tf2.html)
5. [OrbbecSDK_ROS2 驱动程序](https://github.com/orbbec/OrbbecSDK_ROS2)
6. [Nav2 文档](https://docs.nav2.org/)

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您使用产品的体验尽可能顺畅。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
