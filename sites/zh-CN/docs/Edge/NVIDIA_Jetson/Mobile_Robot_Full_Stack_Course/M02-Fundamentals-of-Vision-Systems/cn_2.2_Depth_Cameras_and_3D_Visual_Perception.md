---
title: "Jetson 深度相机与三维视觉感知基础"
description: "移动机器人全栈课程：2.2 深度相机与三维视觉感知"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_depth_cameras_d_visual_perception
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 2.2 深度相机与三维视觉感知

### 课程目标

完成本节后，你将能够将深度相机用作三维感知输入：首先判断不同深度技术适用的场景，然后启动官方 ROS 2 驱动以获取对齐的 RGB-D 数据和彩色点云，理解深度像素如何通过坐标变换成为三维点，并使用 RViz2 验证结果。完成必修部分后，你还可以进一步挑战手写同步点云节点、Open3D 可视化和深度滤波。

| 阶段 | 操作 | 可验证的结果 |
| --- | --- | --- |
| 连接 | 使用官方 ROS 2 驱动启动 Gemini 2 | 出现 RGB、深度和 CameraInfo 话题 |
| 对齐 | 启用深度到彩色图像的配准 | 深度边缘与彩色图像对齐 |
| 点云 | 启用官方彩色点云并在 RViz2 中检查 | 点云的坐标系、颜色和形状正确 |
| 进阶 | 理解反投影、同步和滤波 | 能够解释和修改自己编写的点云节点 |

### 硬件清单

| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/X4rubDsSdogV0hxOxH0cUOpCnif.png" alt="Orbbec Gemini 2" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/WDPJbqqEAo80bExmNa1cx4gXnyb.png" alt="reComputer Robotics J5012" /> |
| --- | --- |
| [Orbbec Gemini 2](https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html) | [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) |

- 深度相机：Orbbec Gemini 2（USB3 接口，采用主动红外双目深度技术，集成六轴 IMU，支持硬件 RGB-D 同步和深度对齐）。
- 计算平台：reComputer Robotics J5012（NVIDIA Jetson AGX Orin；或满足 ROS 2 Humble 及更高版本要求的同等 x86/ARM 计算平台）。
- 线缆：USB3.0 数据线（用于将 Gemini 2 连接到计算平台）。

官方文档：[OrbbecSDK_ROS2 Wrapper v2 文档](https://orbbec.github.io/OrbbecSDK_ROS2/)。驱动参数和话题会随版本变化；实际操作时，请以本机的 `ros2 topic list -t` 输出和当前官方文档为准。

### 前置知识

- ROS 2 基础：熟悉节点、话题、消息类型以及 `ros2 launch` 启动方式。
- 线性代数基础：齐次坐标以及旋转矩阵与平移向量的组合。

---

### 理论要点

#### 1. 深度感知技术对比

目前主流的消费级和工业级深度相机主要采用三种技术路线，各自在精度、测距范围、抗光干扰能力、成本和功耗方面有所取舍。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/JxILbxDM8oIEgBxeFgqcrAMYnDd.jpg" alt="Comparison of three depth technologies" /></div>

| 技术路线 | 核心原理 | 优点 | 局限性 |
| --- | --- | --- | --- |
| 结构光 | 投射已知编码的红外散斑或条纹图案，根据图案在物体表面的形变计算视差，再通过三角测量计算深度。 | 近距离精度高；适用于低纹理表面；功耗较低。 | 易受强光干扰；多设备同时运行时会产生图案串扰；测距范围通常 ≤ 3 米。 |
| 双目视觉 | 使用左右红外或可见光相机模拟人眼双目视差；通过立体匹配算法（SGBM、BM 等）计算视差图，再根据基线和焦距推算深度。 | 主动红外纹理可改善低纹理区域的匹配；测距范围广；通常在室内和半室外环境中表现良好。 | 无纹理区域难以匹配；计算复杂度高；精度随距离增加而下降。 |
| ToF（飞行时间） | 向场景发射调制红外光，根据光脉冲往返的相位差或飞行时间直接计算每个像素的距离。 | 无需立体匹配；不受纹理影响；可在紧凑模块中实现高帧率。 | 易受多路径干扰（MPI）影响；近距离精度中等；阳光直射下信噪比下降。 |

> 本节使用的硬件 Orbbec Gemini 2 采用主动红外双目方案：两个红外相机通过视差三角测量计算深度，主动红外纹理有助于匹配低纹理表面。它集成了六轴 IMU，支持硬件 RGB-D 同步和硬件 D2C 对齐；但强烈阳光、反光表面、遮挡和远距离仍会降低深度质量。

#### 2. 深度图像与彩色图像的外参对齐（配准）

深度相机通常包含两个独立的成像单元——深度传感器（IR/ToF）和彩色传感器（RGB）——它们的光心不重合，且具有固定的外参关系（旋转 `R` 和平移 `t`）。直接叠加深度图像和彩色图像会导致像素错位，因此需要进行深度对齐。

对齐目标：将深度图像的每个像素映射到彩色相机坐标系中，使深度值与 RGB 像素一一对应，生成对齐的 RGB-D 数据。

核心变换流程：

1. 对深度图像中的每个像素 `(u_d, v_d)`，结合深度值 `Z` 和深度相机内参 `K_d`，反投影得到深度相机坐标系中的三维点 `P_d = (X_d, Y_d, Z_d)`。
2. 使用深度→彩色外参 `(R_{d2c}, t_{d2c})` 将该点变换到彩色相机坐标系：`P_c = R_{d2c} · P_d + t_{d2c}`。
3. 使用彩色相机内参 `K_c` 将 `P_c` 投影到彩色图像平面，得到对应的像素坐标 `(u_c, v_c)`。
4. 将深度值 `Z_c = P_c.z` 写入对齐后深度图像的 `(u_c, v_c)` 位置；未填充的像素标记为无效（0 或 NaN）。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Uu6vbimB2oTW8AxixW1cKnnbnWd.jpg" alt="Depth alignment D2C" /></div>

> 外参标定精度直接影响对齐质量。出厂标定通常已足够；如果更换镜头或机械结构发生变形，请使用 Kalibr 或 MATLAB Stereo Camera Calibrator 重新标定。

#### 3. 点云生成：RGB-D → PointCloud2

点云是三维空间中离散点的集合；每个点至少包含三维坐标 `(x, y, z)`，还可以携带颜色、法向量和强度等附加属性。将 RGB-D 数据转换为点云，本质上是对深度图像逐像素进行反投影。

反投影公式（针孔模型）：对于对齐后深度图像中深度值为 `Z` 的像素 `(u, v)`，以及相机内参 `K = [[f_x, 0, c_x], [0, f_y, c_y], [0, 0, 1]]`，其三维坐标为：

`X = (u - c_x) · Z / f_x`
`Y = (v - c_y) · Z / f_y`
`Z = Z`（深度值，通常以米为单位）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Npa9berNHonc9txRidOcFjaTnJe.jpg" alt="Back-projection produces a point cloud" /></div>

ROS 2 `PointCloud2` 消息结构的要点：

- `header.frame_id`：点云的参考坐标系，通常是相机光学坐标系（例如 `camera_color_optical_frame`）。
- `height` / `width`：点云的布局。有序点云保留图像的二维结构，`height` 为图像行数；无序点云的 `height=1`。
- `fields`：字段描述；常见组合为 `x, y, z`（FLOAT32）+ `rgb`（FLOAT32，打包的 RGB 字节）或 `r, g, b`（UINT8）。
- `point_step` / `row_step`：单个点和单行的字节步长；`data` 是原始字节数组。

常用库：

- PCL（点云库）：最常用的点云处理 C++ 库；提供 `pcl::PointCloud<pcl::PointXYZRGB>` 与 ROS 2 消息之间的转换（`pcl_conversions`）。
- Open3D：同时支持 Python 和 C++，API 易用，适合快速原型开发和可视化。
- depth_image_proc（ROS 2 功能包）：通过启动配置将深度图像转换为点云，无需手写代码。

---

### 实践练习

> 本实验使用的计算平台为 reComputer Robotics J5012（NVIDIA Jetson AGX Orin），相机为 Orbbec Gemini 2，软件系统为 JetPack 6.2.1。请先检查你的环境是否一致——如果版本不同，可能需要相应调整下方的安装和启动命令。

#### 任务 1：连接深度相机并发布 ROS 2 PointCloud2 话题

目标：连接深度相机硬件，启动官方 ROS 2 驱动，获取对齐的 RGB-D 数据，并将其发布为 `sensor_msgs/PointCloud2` 话题。

步骤 A：硬件连接与驱动安装

Orbbec Gemini 2（USB3）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/XQj0bCCHXotbQgxEjJgcHjcsnoc.png" alt="Gemini 2 USB3 connection" /></div>

1. 使用 USB3.0 线缆将 Gemini 2 连接到 J5012 的 USB3.0 端口（注意区分 USB2.0 和 USB3.0——USB2.0 的带宽不足以同时传输深度流和彩色流）。
2. 从源码构建并安装 Orbbec ROS 2 驱动程序（克隆仓库、安装依赖、安装 udev 规则、构建并验证设备识别情况）：

```bash
mkdir -p ~/ros2_ws/src && cd ~/ros2_ws/src && git clone https://github.com/orbbec/OrbbecSDK_ROS2.git && sudo apt install libgflags-dev nlohmann-json3-dev ros-$ROS_DISTRO-image-transport ros-${ROS_DISTRO}-image-transport-plugins ros-${ROS_DISTRO}-compressed-image-transport ros-$ROS_DISTRO-image-publisher ros-${ROS_DISTRO}-camera-info-manager ros-$ROS_DISTRO-diagnostic-updater ros-$ROS_DISTRO-diagnostic-msgs ros-$ROS_DISTRO-statistics-msgs ros-${ROS_DISTRO}-backward-ros libdw-dev && cd ~/ros2_ws/src/OrbbecSDK_ROS2/orbbec_camera/scripts && sudo bash install_udev_rules.sh && sudo udevadm control --reload-rules && sudo udevadm trigger && cd ~/ros2_ws/ && colcon build --packages-select orbbec_camera --cmake-args -DCMAKE_BUILD_TYPE=Release -DOpenCV_DIR=/usr/lib/cmake/opencv4 && source ./install/setup.bash && ls /dev/video*
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/B0O9bezNToWUmZxDsbIctK52ncR.png" alt="Orbbec ROS2 build output" /></div>
<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/RuWrbanQdo4uh6xDqpRc9pGynpd.png" alt="Video device list" /></div>

步骤 B：启动相机驱动节点

启动 Gemini 2 相机节点，并启用深度对齐和彩色点云发布：

```bash
ros2 launch orbbec_camera gemini2.launch.py \
  depth_registration:=true \
  enable_point_cloud:=true \
  enable_colored_point_cloud:=true
```

启动后，使用以下命令验证话题：

```bash
ros2 topic list | grep camera
# 检查彩色图、深度图与点云话题
ros2 topic hz /camera/depth_registered/points
ros2 topic info /camera/depth_registered/points
ros2 topic echo /camera/color/camera_info --once
```

> `depth_registration:=true` 将深度图像对齐到彩色相机坐标系，因此在 `/camera/depth_registered/points` 上发布的彩色点云中的每个点都直接对应一个 RGB 像素。如果禁用对齐，点云将以深度相机坐标系表示，获取颜色需要额外的查找映射。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Xhvgb0LbHoy1wOxdOVPcO1FenWe.png" alt="Camera topic list" /></div>

步骤 C（进阶）：自行编写点云节点

预期结果：`pointcloud_utils` 订阅 RGB 图像、经过 D2C 对齐的深度图像以及彩色相机的 `CameraInfo`，并在 `/camera/points` 上实时发布彩色点云。

为什么要手动编写，而不是使用 `depth_image_proc`？`depth_image_proc` 无需编写代码即可将深度图像转换为点云，但本节特意手动编写节点，让你理解反投影和时间同步这两个关键步骤——它们正是后续调整参数、添加滤波器或进行多帧融合时需要修改的部分。

> 开始之前，请完成步骤 A 和 B，并确认官方的 `/camera/depth_registered/points` 正常发布。手写节点不能替代相机驱动程序；它将已经对齐的 RGB-D 数据转换为可供修改的 PointCloud2。
>
> 注意：上游仓库目前仅提供 `rgbd_to_pointcloud` 和 `open3d_viewer` 两个节点。仓库中没有启动文件，也没有 `start_orbbec_rviz.sh` 一键脚本。必须在三个独立的终端中手动启动相机节点、手写节点和 RViz2。

步骤 C1：克隆代码并构建

```bash
mkdir -p ~/ros2_ws/src

# 方式 A：拷贝本课程仓库随附的代码（已整理为 pointcloud_utils 单包，与上游 GitHub 同源）
cp -r docs/M02-Fundamentals-of-Vision-Systems/code/2.2_depth_camera/pointcloud_utils ~/ros2_ws/src/

# 方式 B：从上游 GitHub 克隆（规范源；仓库内还含其他包，只取 pointcloud_utils 子目录）
# git clone https://github.com/zibochen6/Mobile_Robot_Code.git
# cp -r Mobile_Robot_Code/pointcloud_utils ~/ros2_ws/src/

sudo apt update
sudo apt install -y ros-$ROS_DISTRO-cv-bridge ros-$ROS_DISTRO-vision-opencv ros-$ROS_DISTRO-sensor-msgs-py ros-$ROS_DISTRO-message-filters python3-numpy

cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
colcon build --packages-select pointcloud_utils
source install/setup.bash
```

如果 `~/ros2_ws/src/pointcloud_utils` 已存在，请先删除旧目录或使用本课程附带的版本覆盖，然后运行 `colcon build --packages-select pointcloud_utils`。

步骤 C2：运行并验证手写节点

```bash
cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
source install/setup.bash

ros2 run pointcloud_utils rgbd_to_pointcloud
```

`rgbd_to_pointcloud` 的参数及其默认值：

```bash
# registered_depth_topic := /camera/depth/image_raw   # D2C 对齐后的深度
# color_topic            := /camera/color/image_raw
# color_camera_info_topic:= /camera/color/camera_info
# output_topic           := /camera/points
# pixel_stride           := 2      # 采样步长，1 表示全分辨率
# sync_slop_sec          := 0.03   # 深度/彩色近似同步窗口（秒）
# depth_unit_m           := 0.001  # 16UC1 深度图每单位 = 1 mm

# 想要更密的点云，把 pixel_stride 降到 1：
ros2 run pointcloud_utils rgbd_to_pointcloud --ros-args -p pixel_stride:=1
```

手动配置 RViz2（仓库不提供一键启动功能，也没有内置的 `.rviz` 配置）：

```bash
ros2 run rviz2 rviz2
# Fixed Frame 设为 camera_color_optical_frame；
# Add → By topic → /camera/points → PointCloud2，Color Transformer 选 RGB8。
```

验收输出：

```bash
ros2 topic hz /camera/points --window 30
ros2 topic echo /camera/points --once --field header.frame_id
ros2 topic echo /camera/points --once --field fields
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/VITxb9RmPotDxUxQKbqcbsx4npg.png" alt="RViz colored point cloud" /></div>

成功标准：`/camera/points` 以稳定速率持续输出；`header.frame_id` 为 `camera_color_optical_frame`；`fields` 包含 `x`、`y`、`z` 和 `rgb`；并且在 RViz2 中可以看到覆盖场景深度范围的彩色点云。

#### 自行实现：两个关键部分

1. RGB 图像和深度图像必须成对输入。节点不会将“收到一张图像”视为一次迭代。对于 Gemini 2 的 D2C 流，仓库中的实现使用 `message_filters.ApproximateTimeSynchronizer`（时间容差为 0.03 秒）根据时间戳对帧进行近似配对；下面展示的回调是这一思路的简化版本。

```python
self.depth_sub = self.create_subscription(
    Image, depth_topic, self.depth_callback, qos_profile_sensor_data)
self.color_sub = self.create_subscription(
    Image, color_topic, self.color_callback, qos_profile_sensor_data)

# Orbbec Gemini 2 的 RGB/Depth stamp 可能有固定偏移；
# 对已 D2C 对齐的流，仓库默认用近似时间同步把最新帧配对。

def depth_callback(self, msg):
    self.latest_depth = msg
    self.maybe_publish()

def color_callback(self, msg):
    self.latest_color = msg
    self.maybe_publish()
```

2. 使用内参将像素反投影为三维点。对于每个有效深度 `Z`，通过彩色相机内参将像素坐标 `(u, v)` 转换为 `X=(u-cx)×Z/fx`、`Y=(v-cy)×Z/fy`。节点首先检查 RGB 图像、深度图像和 CameraInfo 的分辨率是否匹配；如果不匹配，则停止发布，以避免生成位置错误的点云。

```python
sampled_z = z[::stride, ::stride]
valid = np.isfinite(sampled_z) & (sampled_z > 0)
v, u = np.mgrid[0:z.shape[0]:stride, 0:z.shape[1]:stride]

points['x'] = (u[valid] - cx) * sampled_z[valid] / fx
points['y'] = (v[valid] - cy) * sampled_z[valid] / fy
points['z'] = sampled_z[valid]
points['rgb'] = (r << 16) | (g << 8) | b
```

节点默认使用 `pixel_stride=2`，并在 `/camera/points` 上发布点云。如需更密集的点云，请使用 `-p pixel_stride:=1`；如果 CPU 负载较高，可将其增大到 `4`。如果点云只是紧贴相机的一小团，请先检查深度图像的实际有效范围，不要急于启用空洞填充。

#### 任务 2：在 Open3D 中可视化点云流

此步骤为进阶选做内容。RViz2 足以完成本节要求的验证；只有在希望继续使用 Python 进行下采样、分割或融合时，才需要 Open3D。能否安装 Open3D 取决于 Python、Ubuntu 和 CPU 架构的组合；安装失败不影响验收。

实现要点：

- 使用 `open3d.geometry.PointCloud` 存储点和颜色。
- 在 ROS 2 回调中解析完整的点云帧，并在可视化主线程中刷新几何数据；不要假定颜色字段位于固定的字节偏移处。
- 线程安全：使用锁或 `copy.deepcopy` 隔离 ROS 2 回调和可视化主线程。

```python
import threading
import numpy as np

import rclpy
from rclpy.node import Node
from rclpy.qos import qos_profile_sensor_data
from sensor_msgs.msg import PointCloud2
from sensor_msgs_py import point_cloud2


class PointCloudViewer(Node):
    def __init__(self):
        import open3d as o3d
        super().__init__('open3d_viewer')
        self.declare_parameter('pointcloud_topic', '/camera/depth_registered/points')
        topic = self.get_parameter('pointcloud_topic').value
        self.sub = self.create_subscription(PointCloud2, topic, self.pc_callback, qos_profile_sensor_data)
        self.lock = threading.Lock()
        self.latest_xyz = None
        self.latest_colors = None
        self.vis = o3d.visualization.Visualizer()
        self.vis.create_window(window_name='RGB-D PointCloud', width=960, height=720)
        self.geometry = o3d.geometry.PointCloud()
        self.vis.add_geometry(self.geometry)

    def pc_callback(self, msg):
        names = {field.name for field in msg.fields}
        if not {'x', 'y', 'z'} <= names:
            self.get_logger().error('点云缺少 x/y/z 字段', throttle_duration_sec=2.0)
            return
        data = point_cloud2.read_points(msg, skip_nans=True)
        if data.size == 0:
            return
        xyz = np.column_stack((data['x'], data['y'], data['z'])).astype(np.float64)
        valid = np.isfinite(xyz).all(axis=1) & (xyz[:, 2] > 0)
        xyz = xyz[valid]
        if xyz.size == 0:
            return

        colors = None
        if 'rgb' in names:
            raw = np.asarray(data['rgb'][valid])
            packed = raw.view(np.uint32) if np.issubdtype(raw.dtype, np.floating) else raw.astype(np.uint32)
            colors = np.column_stack(((packed >> 16) & 255, (packed >> 8) & 255, packed & 255)) / 255.0
        elif {'r', 'g', 'b'} <= names:
            colors = np.column_stack((data['r'][valid], data['g'][valid], data['b'][valid])) / 255.0

        with self.lock:
            self.latest_xyz = xyz
            self.latest_colors = colors

    def run(self):
        while rclpy.ok():
            rclpy.spin_once(self, timeout_sec=0.01)
            with self.lock:
                if self.latest_xyz is not None:
                    self.geometry.points = o3d.utility.Vector3dVector(self.latest_xyz)
                    if self.latest_colors is not None:
                        self.geometry.colors = o3d.utility.Vector3dVector(self.latest_colors)
                    self.vis.update_geometry(self.geometry)
            self.vis.poll_events()
            self.vis.update_renderer()
        self.vis.destroy_window()


def main(args=None):
    rclpy.init(args=args)
    viewer = PointCloudViewer()
    try:
        viewer.run()
    finally:
        viewer.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

文件位置及运行方法：

这段代码位于仓库中的 `pointcloud_utils/pointcloud_utils/scripts/open3d_pointcloud_viewer.py` 文件；其入口点已在 `setup.py` 中注册：

```python
entry_points={
    "console_scripts": [
        "rgbd_to_pointcloud = pointcloud_utils.scripts.rgbd_to_pointcloud:main",
        "open3d_viewer = pointcloud_utils.scripts.open3d_pointcloud_viewer:main",
    ],
},
```

安装 Open3D 并运行（仅当当前平台有可用的 wheel 包时）：

```bash
# 隔离环境；--system-site-packages 让它复用 ROS 2 Python 包。
sudo apt install -y python3-venv
cd ~/ros2_ws
python3 -m venv --system-site-packages .venv-open3d
source .venv-open3d/bin/activate
python -m pip install --only-binary=:all: open3d
python -c "import open3d as o3d; print(o3d.__version__)"
```

在 Jetson 上实测：PyPI 上的 Open3D 0.19.0 仅提供 Linux x86_64 的 wheel 包，没有 ARM64 的 wheel 包；从本机请求 PyPI 时还出现了 TLS EOF 错误。因此，不要将其作为必需的主要方案，也不要执意在 Jetson 上从源码构建。如果无法安装，请使用 RViz2 或本节已验证的实时渲染图像进行验收。

运行前，确认点云话题正在发布：

```bash
ros2 topic list | grep points

# 官方彩色点云：/camera/depth_registered/points
# 手写节点输出：/camera/points
```

运行已注册的 `open3d_viewer`（需要图形桌面、显示器或 X11 转发）：

```bash
cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
source install/setup.bash
source .venv-open3d/bin/activate

# 默认订阅官方点云：
ros2 run pointcloud_utils open3d_viewer

# 切换到手写节点输出：
ros2 run pointcloud_utils open3d_viewer --ros-args -p pointcloud_topic:=/camera/points
```

也可以直接运行脚本（不通过 `ros2 run`）：

```bash
source .venv-open3d/bin/activate
python ~/ros2_ws/src/pointcloud_utils/pointcloud_utils/scripts/open3d_pointcloud_viewer.py \
  --ros-args -p pointcloud_topic:=/camera/depth_registered/points
```

> Open3D 可视化窗口需要图形界面。在 J5012 等无显示器设备上，启动脚本前请先使用 `ssh -X user@<device-IP>`（X11 转发），或连接显示器 / 使用 VNC；否则会出现与显示相关的错误。

> 要快速验证点云质量，请直接使用 RViz2（参见任务 1）。Open3D 的优势在于可以在同一个窗口中叠加显示点云处理结果（下采样、平面分割、聚类），有助于算法调试。

#### 任务 3：深度滤波与空洞填充

> 选择滤波器前先明确用途：避障和可视化可以优先考虑连续、平滑的输出；测量、抓取和建图则应始终保留原始深度和有效像素掩码。任何空洞填充值都是估计值，绝不能将其视为真实测量值。

目标：了解原始深度图像中噪声和空洞的来源，学习双边滤波和时域滤波的原理与实现，最终获得更平滑、更完整的深度图像。

背景：原始深度图像通常存在以下问题：

- 噪声：深度值随机抖动，在低纹理或远距离区域尤其明显。
- 空洞 / 数据缺失：深度为 0 或 NaN 的像素，由红外吸收（黑色物体）、镜面反射、超出测距范围或立体匹配失败（遮挡区域）造成。
- 飞点：物体边缘的深度值突变产生的孤立异常点。

方法 1：双边滤波——保留边缘的空间域降噪

双边滤波同时考虑两个因素：像素在空间上的距离（高斯空间核）和深度值的接近程度（高斯值域核）。这样既能平滑平坦区域的噪声，又能保留物体边缘。Open3D 和 OpenCV 都提供了现成的实现。

```python
import cv2
import numpy as np

def bilateral_filter_depth(depth_uint16, d=9, sigma_color=50, sigma_space=50):
    """
    对 uint16 深度图执行双边滤波。
    输入先转换为 float32；sigma 参数必须与深度单位和量级匹配。
    """
    # 转换为 float32 以获得更稳定的滤波效果
    depth_f = depth_uint16.astype(np.float32)
    # 仅对有效深度区域滤波，无效区域保持 0
    mask = depth_uint16 > 0
    filtered = cv2.bilateralFilter(depth_f, d, sigma_color, sigma_space)
    result = np.where(mask, filtered, 0).astype(np.uint16)
    return result

# 使用示例
# depth_raw = cv2.imread('depth_raw.png', cv2.IMREAD_UNCHANGED)
# depth_filtered = bilateral_filter_depth(depth_raw, d=9, sigma_color=80, sigma_space=80)
```

这个示例有一个陷阱：它先将无效像素恢复为 0，但双边滤波器本身并不知道“0 表示无效”。因此，它只适合在没有明显空洞时进行局部可视化平滑；一旦空洞较多，应优先使用相机端空间滤波或明确考虑掩码的算法，并同时保留原始深度。

方法 2：时域滤波——通过时间平滑抑制抖动

时域滤波利用相邻帧之间的深度一致性，对同一像素在不同时间的值应用指数移动平均（EMA）或中值滤波，以抑制帧间抖动。它最适合静态或缓慢移动的场景。

```python
import numpy as np

class TemporalFilter:
    def __init__(self, alpha=0.3, max_diff=50):
        """
        alpha: 平滑系数，越小越平滑但延迟越大（0~1）。
        max_diff: 单帧深度变化阈值（mm），超过则认为是运动物体，不参与平滑。
        """
        self.alpha = alpha
        self.max_diff = max_diff
        self.accumulated = None

    def apply(self, depth_uint16):
        if self.accumulated is None:
            self.accumulated = depth_uint16.astype(np.float32).copy()
            return depth_uint16.copy()

        current = depth_uint16.astype(np.float32)
        valid = depth_uint16 > 0
        # 计算与历史值的差异
        diff = np.abs(current - self.accumulated)
        # 仅对变化在阈值内的像素做 EMA（避免运动模糊）
        stable = valid & (diff < self.max_diff)
        self.accumulated[stable] = (
            self.alpha * current[stable] +
            (1 - self.alpha) * self.accumulated[stable]
        )
        # 新出现的有效像素直接赋值
        new_valid = valid & ~stable
        self.accumulated[new_valid] = current[new_valid]
        # 无效像素保持历史值（简单空洞填充）
        result = self.accumulated.copy()
        result[~valid] = self.accumulated[~valid]  # 保留历史填充
        return result.astype(np.uint16)

# 使用示例
# temporal_filter = TemporalFilter(alpha=0.3, max_diff=50)
# for frame in depth_stream:
#     smoothed = temporal_filter.apply(frame)
```

时域滤波会引入延迟，使用历史深度填充当前无效像素还可能留下“重影”。对于运动物体、抓取或快速避障，应缩短历史窗口，或者直接只使用当前帧的有效掩码。

方法 3：空洞填充

对于深度图像中的无效像素（0 / NaN），可以使用以下策略进行填充：

- 最近邻插值（图像修复）：可以将归一化后的可视化图像交给 cv2.inpaint() 处理后显示；不要直接将其输出视为真实可靠的深度测量值。
- 形态学闭运算：先膨胀再腐蚀，以填充小空洞并平滑边缘。
- 多帧累积：结合时域滤波，使用历史帧中对应位置的有效深度填充当前空洞。

```python
import cv2
import numpy as np

def fill_small_holes_for_visualization(depth_uint16, max_hole_area=9):
    """仅填补很小的 0 深度连通域，返回填充结果和原始有效掩码。
    不要将 filled 用于尺寸测量、抓取位姿或高精度建图。
    """
    valid_mask = depth_uint16 > 0
    holes = (~valid_mask).astype(np.uint8)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(holes, connectivity=8)
    dilated = cv2.dilate(depth_uint16, np.ones((3, 3), np.uint8))
    filled = depth_uint16.copy()

    for label in range(1, count):
        area = stats[label, cv2.CC_STAT_AREA]
        if area <= max_hole_area:
            filled[labels == label] = dilated[labels == label]
    return filled, valid_mask

# depth_visual, original_valid_mask = fill_small_holes_for_visualization(depth_raw)
```

空洞填充会引入估计值；在 3D 重建和机械臂抓取等高精度场景中应谨慎使用。分别保留一份原始深度图像和一份填充后的深度图像，并将它们提供给不同的下游模块。

---

### 交付物

完成本节练习后，请提交以下交付物：

1. 官方彩色点云验证（必需）：提交 Gemini 2 的启动参数、实际点云话题名称、RViz2 截图，以及点云 frame_id 和 CameraInfo 的检查结果。对于进阶交付物，还需提供启动命令 `ros2 run pointcloud_utils rgbd_to_pointcloud` 和手写代码生成的点云 `/camera/points` 的 RViz2 截图。
2. RViz2 可视化配置文件：一个 `.rviz` 配置文件，包含 Fixed Frame 设置（使用点云 header.frame_id 的实际值）、PointCloud2 显示插件（订阅点云话题，Color Transformer 设置为 RGB8），以及 Grid 和 TF 坐标轴显示。将其保存为可通过 `rviz2 -d config.rviz` 加载的文件。
3. 深度滤波实验报告：对比四组可视化结果——原始深度、双边滤波、时域滤波和空洞填充（深度图像伪彩色图 + 对应的点云截图）——并简要说明各滤波参数对结果的影响。

---

### 问题与拓展

1. 为什么结构光或主动立体视觉相机的深度质量在阳光下会下降？请从红外投射器功率和环境红外噪声的角度进行分析。
2. 将点云的 `frame_id` 从 `camera_color_optical_frame` 转换为 `base_link` 需要哪些 TF 变换？请画出 TF 树。
3. 分别增大双边滤波器的 `sigma_color` 和 `sigma_space` 时，它们会如何影响深度图像的平滑效果和边缘保留效果？
4. 尝试使用 PCL 的 `VoxelGrid` 对点云进行下采样，并比较处理前后的点数和可视化效果。
5. 延伸阅读：了解 NVIDIA Isaac ROS 中的 `nvblox` 或 Open3D 的 `TSDFVolume`，并思考如何将单帧 RGB-D 点云融合为全局三维重建地图。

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
