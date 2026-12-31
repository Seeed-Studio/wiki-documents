---
title: "Jetson 机器人运动估计：视觉里程计与激光惯性里程计"
description: "移动机器人全栈课程：5.1 机器人运动估计：视觉里程计与激光惯性里程计"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_motion_estimation_vo_vio_lio
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 5.1 机器人运动估计：视觉里程计与激光惯性里程计

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rtabmap-motion-estimation-ui.png" alt="RTAB-Map software interface: 3D trajectory visualization for robot motion estimation" /></div>

*图片来源：https://limo-agx.github.io/navigation_rtabmap.html*

在前面的课程中，我们学习了如何将相机、激光雷达和 IMU 连接到 Jetson，以及如何获取图像、点云和惯性测量数据。然而，一旦机器人开始移动，仅仅获取传感器数据是不够的。机器人还必须回答一个非常基本的问题：我刚才移动了多远？朝哪个方向移动？我当前的位置和朝向是什么？

本课从这个问题出发，介绍机器人运动估计的基础知识。本课的学习目标是：

1. **理解 6DoF 位姿**：机器人如何表示位置和旋转；
2. **掌握里程计原理**：VO、VIO 和 LIO 的工作方式；
3. **了解典型算法**：RTAB-Map、ORB-SLAM3、FAST-LIO2；
4. **完成 ROS 2 实践实验**：实时输出里程计数据并观察运动。

## 1. 机器人运动估计

要让机器人在真实环境中自主移动，首先必须解决一个基本问题：**机器人如何知道自己移动了多远，以及当前朝向哪里？** 对人类而言，我们可以通过视觉、身体感觉和其他线索判断自身的运动。机器人没有这样的天然能力，必须依靠相机、IMU 和车轮编码器等传感器持续估计自身的运动状态。这个过程称为**机器人运动估计**。运动估计是机器人定位、建图、路径规划和自主导航的重要基础。下面以 RGB-D 相机为例，了解机器人如何从传感器数据中推断自身运动。

### 1.1 从环境变化推断机器人运动

假设我们在机器人上安装了一台 RGB-D 相机。在时刻 $t_0$，相机看到一张桌子；机器人向右移动一段距离后，在时刻 $t_1$ 再次看到同一张桌子。虽然桌子在世界坐标系中的位置没有改变，但它在相机图像中的位置发生了变化。通过分析这些视觉变化，我们就有机会推断相机自身的运动。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-motion-estimation-static-scene.png" alt="Static scene example for motion estimation: the robot's position relative to the same table at times t₀ and t₁" /></div>

这揭示了视觉运动估计的核心思想：**通过观察静态环境相对于相机的变化，推断相机自身的运动。**

典型的运动估计过程包含三个步骤：

1. **寻找共同的场景特征**：在 `t₀` 和 `t₁` 的两帧图像中，识别桌角、物体边缘等可重复观测的特征点，并建立对应关系。
2. **建立空间几何约束**：结合相机内参和深度信息，将匹配的图像特征转换为三维空间中的点，并分析它们在两个相机坐标系中的位置关系。
3. **计算相对位姿变换**：找到最能解释这些空间对应关系的旋转和平移，从而得到相机从 `t₀` 到 `t₁` 的相对运动。

最后，我们使用相对位姿变换 ΔT 来描述这一运动。

请注意，机器人在这里并没有直接测量自己在世界中的绝对位置，而是通过两次观测之间的几何关系，估计**相对于上一时刻移动和旋转了多少**。这就是视觉里程计（VO）的基本思想。

### 1.2 从相对运动到 6DoF 位姿

通过比较连续的两帧图像，我们可以估计相机如何移动。但如何用数学方法描述这一运动呢？对于在三维空间中移动的机器人，仅知道移动距离是不够的，还需要同时描述其位置和朝向。因此，一个完整的三维刚体位姿通常包含六个自由度（6DoF）。

三个平移自由度描述沿三个坐标轴的位置变化：沿 X 轴平移、沿 Y 轴平移和沿 Z 轴平移；三个旋转自由度描述绕三个轴的朝向变化：横滚、俯仰和偏航。

因此，**6DoF = 3 个平移自由度 + 3 个旋转自由度**。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-6dof-pose.png" alt="6DoF pose composition: 3 translational and 3 rotational degrees of freedom" /></div>

在 SLAM 和机器人技术中，通常使用 4×4 齐次变换矩阵统一描述三维刚体的位置和朝向：

$$T = \begin{bmatrix}R & t \\0_{1 \times 3} & 1\end{bmatrix}$$

其中：

- **R** 是一个 3×3 旋转矩阵，描述三维空间中的朝向；
- **t** 是一个 3×1 平移向量，描述位置；
- **T** 属于特殊欧几里得群 SE(3)，表示完整的三维刚体变换。

与分别存储位置和欧拉角相比，齐次变换矩阵便于进行坐标转换和连续运动的组合。

回到 RGB-D 相机的例子。假设机器人启动时，相机位于初始位置 `t₀`，我们暂时将该位置定义为参考坐标系的原点，初始位姿为 $T_0 = I_{4 \times 4}$。当机器人移动到 `t₁` 时，视觉运动估计算法计算出从 `t₀` 到 `t₁` 的相对位姿变换 ΔT₀。此时，相机在参考坐标系中的新位姿可表示为 $T_1 = T_0 \Delta T_0$。如果机器人继续移动到 `t₂`，则 $T_2 = T_1 \Delta T_1$。这一规律可以推广到任意两个连续时刻。

位姿通过右乘进行更新。通过持续估计连续时刻之间的运动并按顺序组合，我们可以得到机器人相对于初始位置的连续位姿及其轨迹。这就是**里程计**的基本工作原理。如果还知道连续两帧之间的时间间隔，就可以根据位姿变化估计机器人的平均线速度和角速度。

> 值得强调的是，视觉里程计直接估计的是相机运动。要获得机器人底盘本身的位姿，还必须考虑相机与底盘之间的固定安装变换。

### 1.3 为什么运动估计会产生漂移？

从上面的公式可以看出，机器人当前的位姿取决于此前所有时刻的运动估计。然而，在真实环境中，每次运动估计都可能包含误差。相对运动误差不断累积，使估计轨迹逐渐偏离真实轨迹的现象称为**里程计漂移**。误差有很多来源，例如：

- 图像模糊或纹理不足，导致特征匹配不准确；
- 深度相机的测量噪声导致三维点的位置不够准确；
- 场景中的运动物体干扰静态环境的几何估计；
- 相机快速旋转或振动，导致连续帧之间的匹配困难。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-odometry-drift.png" alt="Odometry drift illustration: the true trajectory (green) and the estimated trajectory (orange) gradually separate over motion" /></div>

这也揭示了仅依靠运动估计的一个重要局限：**运动估计可以告诉机器人“相对于上一时刻移动了多少”，但仅靠局部运动的累积无法保证长期的位置精度。**

因此，实际的 SLAM 系统通常需要地图中的稳定特征、历史观测、回环检测和全局优化等额外机制，来约束和修正累积的位姿误差。我们先建立一个基本认识：**运动估计解决连续时刻之间的相对运动问题；里程计通过按顺序组合这些运动估计来获得轨迹；SLAM 则进一步利用环境地图和多个时刻的观测，提高长期定位和建图的一致性。**

## 2. VO、VIO 和 LIO 的区别

机器人可以使用不同的传感器估计自身运动，但这些技术并不完全相同。

<table>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-vo-feature-matching.png" alt="Visual Odometry: ORB feature extraction and brute-force matching diagram" />
    </td>
    <td>
      <strong>VO — 视觉里程计</strong><br/>
      根据连续图像中的特征位置、光度信息和场景几何信息估计相机运动。<br/>
      适用于 RGB-D、双目相机或具有足够视觉纹理的环境。
    </td>
  </tr>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-vio-sensor-rig.png" alt="Visual-Inertial Odometry: sensor rig combining a camera and an IMU" />
    </td>
    <td>
      <strong>VIO — 视觉惯性里程计</strong><br/>
      使用相机和 IMU。视觉提供环境约束，IMU 提供高频惯性预测。<br/>
      适用于快速移动的机器人以及需要平滑位姿估计的场景。
    </td>
  </tr>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-lio-livox-mid360.png" alt="LiDAR-Inertial Odometry: Livox MID-360 point cloud and motion pose visualization" />
    </td>
    <td>
      <strong>LIO — 激光惯性里程计</strong><br/>
      使用激光雷达和 IMU，通过三维点云的几何匹配和惯性约束估计运动。<br/>
      不受环境光照影响，但在几何结构单一的环境中性能可能下降。
    </td>
  </tr>
</table>

**典型算法对比：**

| 算法 | 技术方案 | 主要特点 | 在本课中的作用 |
|-|-|-|-|
| ORB-SLAM3 | 基于特征的 SLAM，可融合 IMU | 回环检测、重定位、多地图 | 概念理解 |
| OpenVINS | 基于 MSCKF 滤波器的 VIO | 实时视觉惯性估计 | 拓展内容 |
| RTAB-Map 里程计 | RGB-D / 双目里程计 | 完整的 ROS 2 接口，便于实验 | 核心实践 |
| FAST-LIO2 | 激光雷达与 IMU 紧耦合 | 迭代 EKF 和 ikd-Tree | 拓展实验 |
| LIO-SAM | 激光雷达与 IMU 因子图 | 里程计与图优化 | 概念理解 |

本课选择 Fast-LIO2 作为运动估计算法。它利用 Livox MID-360 点云和 IMU 数据，实现实时激光惯性里程计（LIO）。实验重点观察机器人的位姿、轨迹和累积漂移，不涉及完整的 SLAM 回环优化。

## 3. ROS 2 如何表示机器人运动？

到目前为止介绍的都是理论。在实际工程中，不同运动估计算法的实现方式各不相同，而机器人系统中的建图、导航和路径规划等模块都需要这些算法输出的运动信息。如何让其他模块统一使用不同算法的结果？又如何关联相机、激光雷达和机器人本体的位置？

为了解决这些问题，ROS 2 提供了标准化的数据通信和坐标变换机制。我们需要理解两个核心概念：

- 里程计（里程计消息）：描述机器人当前的位置、朝向和运动速度；
- TF2（坐标变换系统）：管理机器人各个坐标系之间的位置和朝向关系。

### 3.1 里程计：机器人运动状态的统一表示

无论使用 RTAB-Map、FAST-LIO2 还是轮式编码器进行运动估计，最终都需要将结果提供给 ROS 2。ROS 2 为里程计信息定义了标准消息类型 `nav_msgs/msg/Odometry`，其中主要包含以下数据：

| 数据 | 含义 | 示例 |
|-|-|-|
| 位置 | 机器人当前的位置 | X=2m, Y=1m |
| 朝向 | 机器人当前的朝向 | 朝向 90° |
| 线速度 | 线速度 | 0.5 m/s |
| 角速度 | 角速度 | 0.2 rad/s |
| 协方差 | 估计值的不确定性 | 位姿和速度协方差 |

例如，当机器人向前移动时，运动估计算法会持续更新这些数据，并通过 ROS 2 话题发布。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-odom-architecture.png" alt="ROS 2 odometry architecture: the motion estimation algorithm publishes standard Odometry messages on the /odom topic to RViz2, state estimation and navigation modules" /></div>

这样，其他模块无需关心运动估计算法的内部实现，只需订阅相应话题即可获取机器人的运动状态，从而实现功能解耦。

### 3.2 TF2：统一机器人各部件的坐标系

里程计解决了运动数据如何传递的问题。但实际机器人还面临另一个问题：不同传感器的数据通常处于不同的坐标系中。例如，相机检测到相机前方 1 米处有一个物体，但机器人的导航系统需要知道该物体相对于底盘的位置。由于相机和底盘安装在不同位置，因此需要进行坐标变换。在 ROS 2 中，TF2 负责管理这些坐标关系。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-tf-coordinate-frames.png" alt="Coordinate frames of a mobile robot: map, odom, base_link and camera_link / lidar_link" /></div>

上图展示了移动机器人的常见坐标系。这里的关键是：里程计告诉我们机器人如何运动，而 TF2 告诉我们这些运动和传感器观测是相对于哪个坐标系表示的。

### 3.3 在 ROS 2 中查看运动信息

在 Jetson 上启动运动估计算法后，我们可以通过几个简单的命令查看结果。

1. **查看里程计消息及其更新频率：**

```bash
ros2 topic echo /odom --once
ros2 topic hz /odom
```

2. **查看坐标变换**

假设系统已经发布了 `odom → base_link`：

```bash
ros2 run tf2_ros tf2_echo odom base_link
```

该命令会持续输出机器人相对于里程计坐标系的平移和旋转。

3. **使用 RViz2 进行可视化**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rviz2-odometry.jpg" alt="Visualizing the robot motion state in RViz2: Odometry and TF displays" /></div>

在 RViz2 中，将 `Fixed Frame` 设置为 `odom`，添加 Odometry 和 TF 显示组件，即可直观地观察机器人的运动状态和坐标关系。请注意，不同的里程计算法可能使用不同的话题名称和坐标系配置，应始终以实际运行输出为准。

## 4. Jetson 实践

我们已经介绍了机器人运动估计的基本原理，以及 ROS 2 如何使用里程计和 TF2 表示机器人运动。接下来，我们将使用 Jetson 和 Livox MID-360 激光雷达部署 Fast-LIO2，根据点云和 IMU 数据实时估计机器人的位置和朝向，并在 RViz2 中观察轨迹。

本实验重点关注三个问题：

1. Fast-LIO2 如何接收激光雷达和 IMU 数据？
2. 如何通过 ROS 2 查看实时位置、朝向和轨迹？
3. 机器人运动过程中，里程计如何更新，为什么会产生漂移？

### 4.1 安装 Livox-SDK2

Livox-SDK2 是用于连接 Livox 激光雷达的底层软件开发工具包。首先，下载 SDK：

```bash
cd ~
git clone https://github.com/Livox-SDK/Livox-SDK2.git
```

进入目录，编译并安装：

```bash
cd ~/Livox-SDK2
mkdir build && cd build

cmake ..
make -j
sudo make install
```

安装完成后，可以使用 SDK 提供的示例程序检查其是否正常启动：

```bash
cd ~/Livox-SDK2/build/samples/livox_lidar_quick_start
./livox_lidar_quick_start /home/$USER/Livox-SDK2/samples/livox_lidar_quick_start/mid360_config.json
```

如果 SDK 正常启动，则底层软件安装基本完成。未连接激光雷达时，可能会出现与设备连接相关的消息。

### 4.2 安装 Livox ROS 2 驱动

安装 SDK 后，配置 ROS 2 驱动，使 MID-360 能够发布点云和 IMU 数据。

1. **下载驱动**

```bash
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
git clone https://github.com/Livox-SDK/livox_ros_driver2.git
```

2. **编译驱动**

```bash
cd ~/ros2_ws
colcon build --packages-select livox_ros_driver2 --cmake-args -DROS_EDITION=ROS2 -DDISTRO_ROS=humble
source install/setup.bash
```

### 4.3 配置 MID-360 网络并验证传感器数据

MID-360 通过以太网与 Jetson 通信。运行驱动之前，请将 Jetson 的有线网络接口配置到与激光雷达相同的子网。本实验使用以下网络配置：

| 项目 | 示例值 |
|-|-|
| Jetson 有线 IP | 192.168.1.5（静态） |
| 子网掩码 | 255.255.255.0 |
| 网关 | 192.168.1.1 |
| MID-360 IP | 默认值 |

还需要修改激光雷达配置文件：

```bash
...
"lidar_configs" : [
  {
    "ip" : "192.168.1.3",
    ...
  }
]
...
```

配置完成后，启动 MID-360 驱动：

```bash
cd ~/ros2_ws
source /opt/ros/humble/setup.bash
source install/setup.bash
ros2 launch livox_ros_driver2 rviz_MID360_launch.py
```

正常情况下，您应该能在 RViz2 中看到实时更新的三维点云。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rviz2-livox-pointcloud.png" alt="Real-time updating 3D point cloud in RViz2" /></div>

要进一步确认传感器数据正在发布，请打开一个新终端：

```bash
source ~/ros2_ws/install/setup.bash
ros2 topic list
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-topic-list-livox.png" alt="Running ros2 topic list in a terminal to view published topics" /></div>

检查点云和 IMU 话题：

```bash
ros2 topic hz /livox/lidar
ros2 topic hz /livox/imu
```

查看一条 IMU 消息：

```bash
ros2 topic echo /livox/imu --once
```

正常情况下，IMU 消息包含角速度 `angular_velocity`、线加速度 `linear_acceleration` 和时间戳 `header.stamp`。只有在点云和 IMU 数据均稳定发布后，才能继续部署 Fast-LIO2。

### 4.4 安装和配置 Fast-LIO2

Fast-LIO2 采用紧耦合的激光雷达惯性状态估计方法，将 IMU 的高频运动预测与点云几何匹配相结合，持续计算传感器的位置和姿态。

1. **安装依赖项**

```bash
sudo apt install -y libeigen3-dev libpcl-dev
sudo apt install -y ros-humble-pcl-conversions ros-humble-pcl-ros
```

2. **下载 Fast-LIO2 的 ROS 2 版本**

```bash
cd ~/ros2_ws/src
git clone --recursive https://github.com/Ericsii/FAST_LIO_ROS2.git
```

3. **构建 Fast-LIO2**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash
colcon build --packages-select fast_lio --symlink-install --cmake-args -DCMAKE_BUILD_TYPE=Release
source install/setup.bash
```

4. **配置 MID-360 参数**

打开 Fast-LIO2 配置文件：

```bash
vim ~/ros2_ws/src/FAST_LIO_ROS2/config/mid360.yaml
```

检查点云和 IMU 话题：

```yaml
common:
    lid_topic: "/livox/lidar"
    imu_topic: "/livox/imu"
```

同时检查激光雷达与 IMU 之间的外参配置。对于 MID-360 内置的 IMU，配置必须遵循设备和驱动的实际坐标关系。不要随意使用其他传感器的外参。

首次部署时，可以禁用在线外参估计：

```yaml
extrinsic_est_en: false
```

随后算法将使用配置文件中的固定外参。

### 4.6 启动 Fast-LIO2

配置完成后，在两个终端中分别启动驱动和算法。

**终端 A：启动 Livox 驱动**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash

ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-livox-driver-log.png" alt="Livox driver startup terminal log" /></div>

**终端 B：启动 Fast-LIO2**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash

ros2 launch fast_lio mapping.launch.py \
  config_file:=mid360.yaml \
  rviz:=true
```

启动后，先让 MID-360 保持静止约 5–10 秒，以便系统完成初始状态估计。然后缓慢移动激光雷达，在 RViz2 中观察实时更新的点云和轨迹。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-fastlio2-rviz2-trajectory.png" alt="Fast-LIO2 real-time updating point cloud and trajectory in RViz2" /></div>

### 4.7 查看实时里程计数据

在第 3 节中，我们介绍了 ROS 2 如何使用 `nav_msgs/msg/Odometry` 表示机器人的运动状态。现在，我们通过 Fast-LIO2 的实际输出验证这一机制。

打开第三个终端：

```bash
source ~/ros2_ws/install/setup.bash
ros2 topic list
```

找到 Fast-LIO2 发布的 `/Odometry` 话题。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-topic-list-odometry.png" alt="Locating the /Odometry topic in the ros2 topic list output" /></div>

首先检查其消息类型：

```bash
ros2 topic info /Odometry
```

然后查看一条实时消息：

```bash
ros2 topic echo /Odometry --once
```

正常情况下，可以看到 `pose` 等里程计字段，其中包含当前位置和姿态。

1. **观察位置变化**

```bash
ros2 topic echo /Odometry \
  --field pose.pose.position
```

保持激光雷达静止并记录初始位置。然后沿直线缓慢移动激光雷达，观察 X、Y 和 Z 坐标的变化。请注意，这些坐标描述的是传感器相对于参考坐标系的位置，不一定直接对应机器人底盘的前、后、左、右方向。

2. **观察姿态变化**

```bash
ros2 topic echo /Odometry \
  --field pose.pose.orientation
```

缓慢旋转激光雷达，检查四元数数据是否发生变化。这对应于前面介绍的 6DoF 位姿的三个旋转自由度。

3. **检查里程计更新频率**

```bash
ros2 topic hz /Odometry
```

如果频率信息持续输出，说明 Fast-LIO2 正在发布里程计数据。

### 4.8 使用 RViz2 观察轨迹

验证数据后，我们可以在 RViz2 中更直观地观察运动估计结果。保持 Fast-LIO2 运行，检查 RViz2 中的点云和轨迹显示，并根据实际发布的话题配置 Odometry、Path 和 TF 显示组件。首次实验时，请选择具有清晰几何结构的室内环境，例如包含墙壁、门框、柱子和走廊的环境。

正常情况下，Fast-LIO2 应随着设备移动持续更新传感器位姿。如果运动过程中出现轨迹跳变、点云拉伸或明显重影，请检查 IMU 数据、时间戳、激光雷达与 IMU 之间的外参，以及是否存在快速旋转或强烈振动。

## 5. 总结

本课介绍了机器人运动估计的基础知识、VO、VIO、LIO 和 ROS 2 里程计的工作原理，并使用 Fast-LIO2 实现了实时位姿估计和轨迹可视化。

**运动估计可以持续跟踪机器人的运动状态，但难以避免长期累积误差。**在下一课中，我们将学习 SLAM 技术，以构建环境地图并进行全局优化。

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您使用我们的产品时拥有尽可能顺畅的体验。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
