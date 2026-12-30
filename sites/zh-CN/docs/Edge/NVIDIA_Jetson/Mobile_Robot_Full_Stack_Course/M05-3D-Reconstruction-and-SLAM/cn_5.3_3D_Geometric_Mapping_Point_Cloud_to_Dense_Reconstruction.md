---
title: "Jetson 三维几何建图：从点云到稠密重建"
description: "移动机器人全栈课程：5.3 三维几何建图：从点云到稠密重建"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_d_geometric_mapping_point_cloud
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 5.3 三维几何建图：从点云到稠密重建

在上一课中，我们使用 RTAB-Map 实现了 RGB-D SLAM，完成了机器人运动估计、回环检测和全局地图优化。然而，对于自主导航和机械臂操作而言，仅知道自身位置还不够。机器人还需要了解**哪些空间被障碍物占据、障碍物有多远，以及如何利用这些信息进行运动规划。**为此，我们需要将 RGB-D 相机采集的深度数据与 SLAM 提供的位姿信息相结合，构建一张描述环境几何结构和障碍物距离的三维地图。

本课从三维点云出发，依次介绍**体素、TSDF、ESDF 和网格**的基本原理，并使用 **Isaac ROS Nvblox** 在 Jetson 上实现 GPU 加速的三维建图。

---

## 1. 从 SLAM 地图到三维几何地图

**SLAM 地图：**带有优化后轨迹的 RTAB-Map 地图示例，重点关注机器人位姿和地图的全局一致性。

**三维几何地图：**在 RViz 中可视化 Nvblox 三维表面和距离场的示例，重点关注环境形状和障碍物距离。

此前学习的 SLAM 系统主要解决定位和地图一致性问题，而本课的几何建图进一步描述环境中物体的形状和空间分布。两者之间的联系可概括为：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-rgbd-to-3d-map-pipeline.png" alt="The complete pipeline from an RGB-D camera to a 3D geometric map: SLAM pose + depth fusion → TSDF → Mesh / ESDF" /></div>

在这一流程中，RTAB-Map 提供空间位姿，而 Nvblox 根据深度数据和位姿构建几何地图。两者不能相互替代，而是承担不同的任务。

---

## 2. 三维空间地图的核心表示方式

### 2.1 稀疏点云与稠密点云

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-sparse-vs-dense-pointcloud.png" alt="Comparison of sparse and dense point clouds: differences in density, coverage and geometric detail" /></div>

点云是最直观的三维几何表示方式。每个点通常包含 XYZ 坐标，也可能包含 RGB 颜色信息。

| | 稀疏点云 | 稠密点云 |
|-|-|-|
| 数据来源 | 图像特征点 | 大量有效深度像素 |
| 点密度 | 低 | 高 |
| 主要用途 | SLAM 定位和特征匹配 | 三维空间重建 |
| 几何细节 | 不完整 | 相对丰富 |

例如，一张 640×480 的深度图像包含 307,200 个像素。如果所有像素的深度均有效，理论上最多可以反投影出约 30.7 万个三维点。然而，点云本身只是一组离散坐标。如果机器人要高效地进行碰撞检测和障碍物距离计算，就需要一种结构化程度更高的空间表示方式。

### 2.2 体素：将三维空间划分为小立方体

> 图：三维空间体素化示例。空间被离散化为许多小立方体，每个体素都可以存储局部地图信息。

体素可以理解为像素的三维版本。二维图像由像素组成，而三维体素地图由具有体积的小立方体组成。每个体素都可以记录占据状态、距离、颜色或语义信息。体素分辨率同时决定了地图的几何细节和资源消耗。随着体素分辨率提高，理论数据量会迅速增长。因此，必须在地图精度和 Jetson GPU 的计算资源之间取得平衡。

### 2.3 三种核心地图：占据地图、TSDF 和 ESDF

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-occupancy-tsdf-esdf.png" alt="Comparison of three map representations: Occupancy, TSDF and ESDF" /></div>

**占据栅格：障碍物在哪里？**

每个栅格单元或体素记录空闲、占据或未知状态，适合用于判断空间是否可通行。

**TSDF：物体表面在哪里？**

TSDF（截断有符号距离场）主要描述物体表面附近的有符号距离，并融合多次深度观测。在上图中，黑色虚线表示物体表面，周围的栅格单元使用有符号距离值表示表面两侧的空间。

**ESDF：距离障碍物有多远？**

ESDF（欧几里得有符号距离场）描述空间中某个位置到最近障碍物表面的欧几里得距离。

TSDF 和 ESDF 的关键区别：TSDF 的距离主要表示在物体表面周围有限的截断区域内，因此更适合表面重建；ESDF 关注空间位置到最近障碍物的距离，因此更适合安全距离查询和运动规划。

### 2.4 网格：将三维空间还原为连续表面

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-mesh-reconstruction.png" alt="Nvblox 3D space reconstruction result: the Mesh surface extracted from TSDF" /></div>

*图片来源：https://forums.developer.nvidia.com/t/isaac-ros-nvblox-2-1-with-live-realsense-camera/346703*

上面介绍的 TSDF 和 ESDF 都是基于体素的距离场表示方式。然而，如果我们想在屏幕上显示一个完整的三维房间，仅显示体素通常不是最直观的方法。因此，我们可以进一步从 TSDF 中提取网格（三角网格）。

一种常见的表面提取算法是移动立方体算法。它根据周围体素的距离值找到表面的零交叉位置，并构建三角形。这样，机器人就能获得更直观的三维几何表面模型。

---

## 3. Isaac ROS Nvblox：在 Jetson 上进行 GPU 加速的三维建图

在前面的章节中，我们了解了点云、体素、TSDF、ESDF 和网格等三维地图表示方式。其中，TSDF 可以融合深度观测并重建物体表面，而 ESDF 可以进一步提供机器人与障碍物之间的距离信息。那么，如何将这些理论应用到真实的机器人系统中呢？

在 M5.2 中，我们已经通过 RTAB-Map 获得了实时相机位姿。接下来，结合 RGB-D 相机采集的深度图像，我们可以将不同视角的空间观测融合到一张统一的三维地图中。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-core-workflow.png" alt="Isaac ROS Nvblox core workflow: perception → SLAM/localization → GPU 3D geometric mapping → outputs" /></div>

为了实现这一过程，本课使用 NVIDIA Isaac ROS Nvblox。它可以利用 Jetson GPU 加速深度融合、TSDF 地图更新、网格重建和 ESDF 计算，让机器人从轨迹估计迈向实时三维空间建图。

### 3.1 Nvblox 的核心工作流程

Isaac ROS Nvblox 是 NVIDIA 提供的三维重建和机器人空间地图计算组件。它接收深度图像、相机内参和位姿信息，使用 GPU 更新三维地图，并提供网格可视化和 ESDF 距离地图。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-warehouse-mapping.png" alt="Nvblox 3D mapping result: warehouse environment reconstruction, color image and depth mask image" /></div>

与上一课中 RTAB-Map 的关系：RTAB-Map 可以通过回环检测修正历史轨迹，但 Nvblox 在进行实时增量融合时，不会根据更新后的历史位姿自动重建已经融合的 TSDF 地图。因此，下面的实验首先使用连续的 `odom` 坐标系作为 Nvblox 的建图坐标系，以验证实时局部三维重建。大规模全局地图的重新融合和长期维护留作进一步研究的课题。

---

## 4. 动手实践：使用 Nvblox 进行实时三维网格重建

### 4.1 检查基础环境

首先，在 Jetson 主机上确认 ROS 2 和 RTAB-Map 可用：

```bash
source /opt/ros/humble/setup.bash

echo $ROS_DISTRO
ros2 pkg prefix rtabmap_launch
ros2 pkg prefix rtabmap_odom
ros2 pkg prefix orbbec_camera
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-ros2-env-check.png" alt="Checking the ROS 2 and RTAB-Map package paths in a terminal" /></div>

如果能够找到所有软件包，则环境满足后续实验的要求。否则，请参考前面的内容配置软件运行环境。

### 4.2 安装 Isaac ROS Nvblox

在 Jetson 设备上准备工作空间：

```bash
mkdir -p ~/workspaces/isaac_ros-dev/src
cd ~/workspaces/isaac_ros-dev/src

git clone -b release-3.2 https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common.git
cd ~/workspaces/isaac_ros-dev
./src/isaac_ros_common/scripts/run_dev.sh
```

> 如果 Jetson 设备尚未安装 Docker，请参考[初学者指南](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.7-Docker/README.md)安装 Docker。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-isaac-ros-container.png" alt="Isaac ROS development container creation: image pull and container startup logs" /></div>

在容器内安装 Nvblox：

```bash
source /opt/ros/humble/setup.bash
sudo apt update
sudo apt install -y ros-humble-isaac-ros-nvblox
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-pkg-prefix.png" alt="Querying the Nvblox package path inside the container" /></div>

### 4.3 启动相机和 SLAM

此阶段需要四个终端，构成以下运行结构：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-four-terminal-architecture.png" alt="Four-terminal runtime structure: the Gemini 2 camera and RTAB-Map SLAM feed the Nvblox container, which outputs RViz / Mesh / ESDF" /></div>

**终端 1：启动 Orbbec Gemini 2**

在 Jetson 主机上运行：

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

检查相机数据：

```bash
ros2 topic list | grep camera
ros2 topic hz /camera/depth/image_raw
ros2 topic echo /camera/depth/image_raw --once --field header
ros2 topic echo /camera/depth/image_raw --once --field encoding
```

Nvblox 支持以米为单位的浮点深度数据，也支持以毫米为单位的 OpenNI 格式 16 位深度图像。但相应的 CameraInfo 必须包含正确的相机内参。

**终端 2：启动 RTAB-Map**

按照 M5.2 的 SLAM 配置操作，并关闭可视化窗口：

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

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
    database_path:=$HOME/slam_maps/m5_3_gemini2.db \
    rtabmap_viz:=false \
    rviz:=false
```

检查 TF：

```bash
ros2 run tf2_ros tf2_echo \
  odom camera_link
```

还需要确认深度图像的 `header.frame_id` 对应的光学坐标系能够通过 TF 转换到 `odom`。

### 4.4 配置 Gemini 2 与 Nvblox 之间的接口

NVIDIA 官方提供了 RealSense 和 Isaac Sim 等示例，但本课使用 Gemini 2，因此必须设置自定义话题映射。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-gemini2-nvblox-interface.png" alt="Gemini 2 and Nvblox interface configuration: depth image, CameraInfo and TF/pose feed into Nvblox" /></div>

首先创建启动文件目录：

```bash
mkdir -p ~/workspaces/isaac_ros-dev/m5_3_launch
```

然后创建 `gemini2_nvblox.launch.py`，并使用以下示例配置：

```python
from launch import LaunchDescription
from launch_ros.actions import ComposableNodeContainer
from launch_ros.descriptions import ComposableNode


def generate_launch_description():

    nvblox = ComposableNode(
        package='nvblox_ros',
        plugin='nvblox::NvbloxNode',
        name='nvblox_node',

        remappings=[
            ('camera_0/depth/image',
             '/camera/depth/image_raw'),

            ('camera_0/depth/camera_info',
             '/camera/depth/camera_info'),

            ('camera_0/color/image',
             '/camera/color/image_raw'),

            ('camera_0/color/camera_info',
             '/camera/color/camera_info'),
        ],

        parameters=[{
            'global_frame': 'odom',
            'num_cameras': 1,
            'voxel_size': 0.05,
            'mapping_type': 'static_tsdf',
            'esdf_mode': '2d',

            'use_depth': True,
            'use_color': True,
            'use_lidar': False,

            'use_tf_transforms': True,
            'use_topic_transforms': False,
            'input_qos': 'SENSOR_DATA',

            'map_clearing_frame_id': 'camera_link',
            'map_clearing_radius_m': 0.0,

            'esdf_slice_bounds_visualization_attachment_frame_id':
                'camera_link',

            'static_mapper.esdf_slice_min_height': 0.0,
            'static_mapper.esdf_slice_max_height': 1.2,
            'static_mapper.esdf_slice_height': 0.5,
        }]
    )

    container = ComposableNodeContainer(
        name='nvblox_container',
        namespace='',
        package='rclcpp_components',
        executable='component_container_mt',
        composable_node_descriptions=[nvblox],
        output='screen'
    )

    return LaunchDescription([container])
```

其中，核心参数如下：

| 参数 | 含义 |
|-|-|
| `global_frame` | 三维地图的坐标系 |
| `voxel_size` | 体素边长，本例中为 5 厘米 |
| `mapping_type` | 静态 TSDF 建图 |
| `esdf_mode` | 二维 ESDF 距离切片 |
| `use_tf_transforms` | 通过 TF 获取位姿 |
| `map_clearing_radius_m` | 0 表示禁用基于半径的地图清除 |

参数名称和含义可参阅 NVIDIA 官方的 [Nvblox ROS 参数文档](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/isaac_ros_nvblox/api/parameters.html)。

有两点需要通过实际测试验证。

首先，Gemini 2 的对齐深度图像必须与提供给 Nvblox 的 CameraInfo 相匹配。如果驱动发布的深度图像已对齐到 RGB 坐标系，则必须根据实际图像尺寸、内参和帧 ID 验证 CameraInfo；不要盲目复用原始深度内参。

其次，二维 ESDF 默认沿地图坐标系的高度轴进行切片。如果 `odom` 的 Z 轴未与真实竖直方向正确对齐，距离切片可能与实际水平地面不匹配。在将其用于实际避障之前，必须确认相机朝向和坐标定义。

> 此自定义启动文件是根据官方接口编写的 Gemini 2 适配示例，尚未在真实的 J501 + Gemini 2 环境中验证。

### 4.5 启动 Nvblox

**终端 3：在 Jetson 主机上进入 Isaac ROS 容器**

```bash
cd ~/workspaces/isaac_ros-dev

./src/isaac_ros_common/scripts/run_dev.sh
```

在容器内运行：

```bash
source /opt/ros/humble/setup.bash

ros2 launch /workspaces/isaac_ros-dev/m5_3_launch/gemini2_nvblox.launch.py
```

如果节点成功启动，请检查它能否订阅 RGB-D 数据：

```bash
ros2 node list
ros2 topic info /camera/depth/image_raw -v
ros2 topic list | grep nvblox
```

正常情况下，会出现与 Nvblox 相关的网格和 ESDF 话题。

注意：由于相机和 RTAB-Map 在主机上运行，而 Nvblox 在 Docker 容器中运行，双方必须能够通过 ROS 2 DDS 通信。如果容器无法发现相机话题，请检查 ROS_DOMAIN_ID、网络模式和 DDS 配置。

### 4.6 在 RViz 中观察三维重建结果

**终端 4：在 Jetson 上启动 RViz2**

```bash
source /opt/ros/jazzy/setup.bash
rviz2
```

然后在 RViz 窗口中配置可视化内容。

**Global Options → Fixed Frame：`odom`**

**Add → By display type → nvblox_rviz_plugin → NvbloxMesh**

**Topic：`/nvblox_node/mesh`**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-mesh-rviz-config.png" alt="Configuring the NvbloxMesh display in RViz: Fixed Frame and Topic settings" /></div>

正常情况下，Nvblox 收到深度图像和有效的相机位姿后，环境的三维表面就会显示在 RViz 中。以下是我们在 Jetson AGX Thor 上运行得到的结果：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-rviz-mesh-result.png" alt="Real-time Nvblox 3D Mesh reconstruction result on the Jetson AGX Thor" /></div>

我们已经通过网格看到了物体的三维形状。接下来，进一步观察 ESDF，验证三维几何地图能否提供障碍物距离信息。

返回 RViz，在已添加网格的情况下，点击 `Add` 并添加一个 `PointCloud2` 显示项。将话题设置为：

```bash
/nvblox_node/static_esdf_pointcloud
```

建议暂时关闭 `NvbloxMesh`，仅显示 ESDF，以便区分这两种地图。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-esdf-rviz.png" alt="Mesh and ESDF overlaid in RViz: comparison of surface and distance information" /></div>

在这里可以观察到，网格表示障碍物表面，而 ESDF 表示机器人与障碍物之间的距离。

---

## 5. 总结

本课从 RGB-D 深度数据出发，介绍了点云、体素、占据栅格、TSDF、ESDF 和网格等三维地图表示方式，并使用 Isaac ROS Nvblox 在 Jetson 上实现了实时三维几何重建。

通过本实验，我们成功在 Jetson AGX Thor 上运行了 Nvblox，并在 RViz 中观察到了实时三维网格。接下来，通过检查相机运动与地图的联动、验证 ESDF 距离以及导出地图，可以进一步检验三维建图流程的完整性和输出结果。从地图表示的角度来看，TSDF 主要用于深度融合和表面重建，网格直观地表示环境的三维几何形状，而 ESDF 进一步提供到最近障碍物的距离，为避障和运动规划奠定基础。至此，机器人不仅能够估计自身运动，还能描述周围的三维空间结构。

---

## 参考资料

1. [NVIDIA Isaac ROS Nvblox 文档](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/index.html)
2. [OrbbecSDK_ROS2](https://github.com/orbbec/OrbbecSDK_ROS2)
3. [Robbyant/lingbot-map](https://github.com/Robbyant/lingbot-map)
4. [Seeed Wiki：deploy_nvblox_jetson_agx_orin](https://wiki.seeedstudio.com/cn/deploy_nvblox_jetson_agx_orin)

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
