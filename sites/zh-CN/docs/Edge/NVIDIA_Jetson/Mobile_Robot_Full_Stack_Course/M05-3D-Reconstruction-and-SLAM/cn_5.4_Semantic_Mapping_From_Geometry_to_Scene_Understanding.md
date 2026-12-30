---
title: "面向移动机器人场景理解的 Jetson 语义建图"
description: "移动机器人全栈课程：5.4 语义建图：从几何空间到场景理解"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_mapping_geometry_scene_understanding
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 5.4 语义建图：从几何空间到场景理解

> **硬件环境**：reComputer J501（AGX Orin 32GB），L4T 36.4.4 / JetPack 6.2.1
> **软件栈**：ROS 2 Humble、OpenCV 4.10（CUDA）、PCL / Open3D、TensorRT 10.x、RViz2

通过前面的课程，我们可以获得一张几何地图：哪里被占据、哪里可以通行、哪里有障碍物。但机器人仍然无法理解世界——它不知道“那一团障碍物是椅子还是门”，更不用说“会议室在哪里”。本课将 M4 的目标检测和语义分割接入三维地图，生成包含物体类别和空间位置的语义地图：机器人不仅知道这里有东西，还知道它是什么、能否通行以及是否值得记住。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-semantic-map-dataflow.jpg" alt="Semantic map system data flow: M4's three outputs (detections / tracks / semantic mask) and the depth image feed into the semantic_map node, which outputs three layers: static, drivable and dynamic" /></div>

## 1. 学完本课后你将能够

- 解释几何地图与语义地图的区别，以及为什么语义层要叠加在几何层上而不是取代它；
- 将二维语义标签（检测框、分割掩码）结合深度数据投影到三维地图坐标系中；
- 区分语义地图的三种粒度：语义点云、物体级地图和空间语义地标，以及各自服务的下游任务；
- 用三个独立的图层表示静态物体、动态物体和可行驶区域，防止动态目标污染长期地图；
- 交付一张融合 AI 感知与三维地图的语义地图，并在 RViz2 中叠加显示。

## 2. 硬件和软件清单

**硬件：**J501（MAXN 模式）、RGB-D 深度相机（Orbbec Gemini 2，已在 M2.2/5.2/5.3 中连接并完成 D2C 对齐）、激光雷达（M3.1）、移动底盘。

**软件：**

- M4 输出（三路）：`/perception/detections`（YOLO，`vision_msgs/Detection2DArray`）、`/perception/tracks`（ByteTrack，带有 `id`）、`/perception/semantic_mask`（19 个类别，uint8）+ `/perception/drivable_mask`（0/255 候选可行驶区域）；
- 三维地图：5.3 中的 Nvblox 三维几何地图（网格 / ESDF / 占据栅格）；
- 投影工具：Open3D / PCL、`tf2`、`cv_bridge`；
- 工作目录为 `/home/seeed/workspace/ros2_bev`，语义节点位于 `ros2_ws/src/semantic_map/`。

## 3. 前置条件

- M4.1：目标检测流程正常运行，`/perception/detections` 持续发布；
- M4.2：多目标跟踪正常运行，`/perception/tracks` 持续发布，每个检测框都有稳定的 `id`；
- M4.3：两路语义分割输出均正常运行——`/perception/semantic_mask`（Cityscapes 19 个类别，uint8，0–18）和 `/perception/drivable_mask`（由 `drivable_class_ids` 生成的候选可行驶区域掩码）；
- M2.2：深度相机与彩色图像已完成 D2C 对齐（配准）；深度图像和彩色图像具有相同的分辨率和一致的 `camera_info`；16UC1 深度值以毫米为单位读取，必须除以 1000；
- M3.3：相机→激光雷达→底盘的外参已知；
- 5.3：Nvblox 三维几何地图正常运行，且 TF 树（map→odom→base_link→camera_link）连续。

---

## 4. 必读：几何地图与语义地图有何不同

### 4.1 几何地图回答“我能通过吗？”，语义地图回答“它是什么？”

| 维度 | 几何地图（5.3） | 语义地图（本课） |
|-|-|-|
| 数据 | 栅格占据概率、点云坐标 | 坐标 + 类别标签 + 置信度 +（物体）ID |
| 典型问题 | “我能从这里通过吗？” | “那是门还是墙？桌子在哪里？” |
| 下游应用 | 路径规划、代价地图 | 物体检索、空间位置查询 |
| 更新频率 | 长期静态层，变化缓慢 | 静态层变化缓慢 + 动态层实时更新 |

关键认识：**语义地图不是另一张地图，而是叠加在几何地图上的语义层。**几何层负责判断能否通行，语义层负责判断“它是什么”，两层共享同一坐标系，并通过 TF 对齐。

### 4.2 二维语义标签如何落到三维空间中

AI 感知给出的是图像坐标系中的信息：YOLO 给出像素检测框，分割给出像素掩码。要将它们放入地图，需要经过三步投影：

1. **获取深度**：对于掩码或检测框内的每个像素 (u, v)，从深度图像中读取该点的距离 d；
2. **反投影到相机坐标系**：利用相机内参将像素还原为三维点：$X_c = (u - c_x) \cdot d / f_x$，Y 和 Z 同理；
3. **通过 TF 变换到地图**：沿 `camera_link → base_link → odom → map` 将点变换到地图坐标系，落到对应的栅格或点云上。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-2d-to-3d-projection.jpg" alt="Projection pipeline from 2D pixels to 3D map grids: read depth d → back-project to the camera frame with camera intrinsics → land on the map grid via TF" /></div>

完整的反投影需要四个内参（来自 `camera_info`，已由 M2.2 的标定给出）：`fx, fy, cx, cy`。对于深度图像上每个深度值为 `d`（单位为米）的有效像素 `(u, v)`：

$$\begin{bmatrix} x_c \\ y_c \\ z_c \end{bmatrix} = \begin{bmatrix} (u - c_x)\,d / f_x \\ (v - c_y)\,d / f_y \\ d \end{bmatrix}$$

然后使用 TF 将相机坐标系中的点变换到地图中：$p_{map} = T_{map}^{camera} \cdot [x_c,\, y_c,\, z_c,\, 1]^\top$，其中 `T` 通过 `tf2` 在线查询。三个实践要点：

- 深度 `d` 是以毫米为单位的 16UC1 读数，必须先用 `d / 1000.0` 转换为米，否则点会聚集在相机附近；
- 直接跳过 `d <= 0` 或超出相机量程的像素（Gemini 2 官方量程为 0.15–10 米，理想范围为 0.2–5 米；室内通常采用较保守的 0.4–10 米范围）；
- 掩码和深度图像必须具有相同的分辨率和主点；如果不一致，先使用 `cv_bridge` + `image_proc` 将它们对齐。

这个流程中最常出错的不是数学计算，而是**对齐**：掩码与深度图像的分辨率是否相同、时间戳是否来自同一帧、相机外参是否为最新。任何一步未对齐都会导致标签整体偏移——参见故障排查。

### 4.3 三种语义粒度对应三类下游任务

| 粒度 | 内容 | 服务对象 |
|-|-|-|
| **语义点云** | 每个点都带有类别标签（地面为绿色、障碍物为红色、人员为黄色） | 可视化、可行驶区域分析 |
| **物体级地图** | 每个物体对应一条记录：ID、类别、三维位置/边界框、置信度 | 物体检索、抓取定位 |
| **空间语义地标** | 将持久存在的物体（门、桌子、电器）注册为具名地标 | 按名称或类别查询位置，支持高层任务指令 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-semantic-granularity.png" alt="Comparison of three semantic granularities: left is a semantic point cloud (colored by category), middle is an object-level map (3D bounding boxes), right is spatial semantic landmarks (topological nodes)" /></div>

### 4.4 用三个图层表示静态物体、动态物体和可行驶区域

- **静态物体**（墙、门、桌子、椅子、电器）：在多帧中稳定出现，并写入长期语义地图；
- **动态物体**（行人、移动的推车）：属于实时层，**绝不写入静态地图**——否则地图会被人员“污染”，下次建图时就会出现大量重影；
- **可行驶区域**：直接使用 M4.3 的 `/perception/drivable_mask`（候选可行驶区域，默认仅包含道路类别），并将其投影到地图的可导航层。注意，这只是“候选可行驶区域”，**并不代表无碰撞**——只有与 5.3 的几何障碍物层叠加后，才能确定真正可通行的区域。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-three-layer-map.png" alt="Three-layer semantic map overlay: the bottom layer is the geometric Occupancy Grid, the middle layer is static semantic objects (table/door/obstacle), the top layer is dynamic pedestrians (yellow dashed outlines)" /></div>

**一句话总结：**几何层负责判断“能不能走”，语义层负责判断“它是什么”；动态目标始终位于实时层，静态地图只保存持久存在的物体。

---

## 5. 动手实践：从感知到语义地图

即将推出……


## 参考资料

1. [ROS 2 TF2 坐标变换文档](https://index.ros.org/p/tf2/)
2. [ROS 2 cv_bridge：图像与 OpenCV 转换](https://index.ros.org/p/cv_bridge/)
3. [ROS 2 message_filters：时间同步（ApproximateTimeSynchronizer）](https://index.ros.org/p/message_filters/)
4. [vision_msgs：Detection2DArray 及其他消息定义](https://index.ros.org/p/vision_msgs/)
5. [Orbbec ROS 2 驱动程序（Gemini 2 驱动程序和话题）](https://github.com/orbbec/OrbbecSDK_ROS2)
6. [Cityscapes 数据集：语义分割 19 类标签定义](https://www.cityscapes-dataset.com/)
7. [PCL 点云库](https://pointclouds.org/) / [Open3D](https://www.open3d.org/)
8. [NVIDIA Isaac ROS Nvblox：5.3 中的上游三维几何地图](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/index.html)

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您顺利使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
