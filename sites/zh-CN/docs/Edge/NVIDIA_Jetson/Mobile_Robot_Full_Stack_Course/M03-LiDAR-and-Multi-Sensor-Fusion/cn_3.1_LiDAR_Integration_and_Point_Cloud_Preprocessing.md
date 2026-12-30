---
title: "Jetson LiDAR 集成与点云预处理"
description: "移动机器人全栈课程：3.1 激光雷达集成与点云预处理"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_lidar_integration_point_cloud_preprocessing
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 3.1 激光雷达集成与点云预处理

激光雷达利用反射的激光测量物体距离。二维激光雷达通常输出一圈距离测量序列，而三维激光雷达生成空间点云。本课重点介绍如何使数据可视、可验证且干净，为定位、建图和避障提供稳定的输入。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/lidar_point_cloud_preprocessing.png" alt="LiDAR point cloud processing from raw acquisition through range cropping, robot-body removal, and downsampling" /></div>

> 原始点云经过空间裁剪、机器人本体区域移除和降采样处理。处理结果保留了清晰的环境结构，供下游算法使用。

## 学习目标

- 区分 `LaserScan` 和 `PointCloud2`；
- 将以太网或 USB 激光雷达与 J501 集成；
- 检查话题频率、带宽、时间戳、坐标系和 QoS；
- 应用范围裁剪、体素降采样和离群点移除；
- 使用 RViz2 和 rosbag 验证处理结果。

## 3.1.1 激光雷达数据模型

飞行时间测距可表示为 $d=c\Delta t/2$。光线往返于目标之间，因此传播距离需要除以二。

| ROS 2 消息 | 常见设备 | 内容 | 典型应用 |
| --- | --- | --- | --- |
| `sensor_msgs/msg/LaserScan` | 二维激光雷达 | 起始角度、角分辨率以及距离和强度数组 | 二维 SLAM 和平面避障 |
| `sensor_msgs/msg/PointCloud2` | 三维激光雷达和深度相机 | `x/y/z`，以及可选的强度、线束编号和逐点时间 | 三维 SLAM、检测和地面分割 |

`PointCloud2` 是一种结构化二进制消息。不同设备提供的字段并不完全相同，因此切勿假定 `intensity`、`ring` 或 `time` 一定存在。二维激光雷达的 `LaserScan` 也可能包含 NaN、Inf 或超出范围的值。下游节点必须使用消息中的 `range_min` 和 `range_max` 判断有效性。

## 3.1.2 硬件和网络准备

准备一台 J501、ROS 2 Humble、一台有 ROS 2 驱动支持的激光雷达、所需的数据线以及符合规格的独立电源。不要直接通过普通 USB 端口为高功率激光雷达供电。上电前，请检查电压、峰值电流、极性和接地。

### 以太网激光雷达

如果激光雷达地址为 `192.168.1.201/24`，其专用接口为 `eth1`，请按如下方式临时配置主机：

```bash
sudo ip addr flush dev eth1
sudo ip addr add 192.168.1.100/24 dev eth1
sudo ip link set eth1 up
ip -br addr show eth1
ping -c 4 192.168.1.201
```

请使用设备手册中的实际参数。如果多个接口位于同一子网，请运行 `ip route get 192.168.1.201`，确认数据包使用正确的接口。

### USB 或串口激光雷达

```bash
lsusb
ls -l /dev/ttyUSB* /dev/ttyACM* 2>/dev/null
sudo dmesg | grep -Ei 'usb|ttyUSB|ttyACM' | tail -50
```

使用 udev 规则创建持久设备名称，避免重新连接传感器时其 `/dev/ttyUSB*` 编号发生变化。通过 `dialout` 组管理串口访问权限，而不是永久使用 `chmod 777`。

### 启动厂商驱动

不同厂商的驱动包和参数各不相同。请先检查启动文件，然后按照以下通用方式启动：

```bash
source /opt/ros/humble/setup.bash
source ~/robot_ws/install/setup.bash
ros2 launch <lidar_driver_package> <driver_launch_file> \
  <connection_parameters> frame_id:=lidar_link
```

驱动至少应发布 `/scan` 或 `/points_raw`。如果同时发布厂商专用消息和标准消息，本课程后续内容将尽可能使用标准 ROS 2 消息。

## 3.1.3 RPLIDAR A1 集成演示

本节使用 SLAMTEC RPLIDAR A1 演示二维 USB 激光雷达从安装到可视化的完整流程。这只是一个具体示例；其他二维和三维激光雷达仍遵循上述通用集成方法。

> 继续之前，请按照[入门教程](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners)安装 ROS 2。
> 如果使用其他型号的激光雷达，请遵循制造商的手册。

### 演示环境

| 项目 | 测试配置 |
| --- | --- |
| 计算设备 | reComputer Robotics J5011 |
| 操作系统 | Ubuntu 22.04.5 LTS，aarch64 |
| ROS 2 | Humble |
| 激光雷达 | SLAMTEC RPLIDAR A1 |
| USB 转串口适配器 | Silicon Labs CP210x |
| ROS 驱动 | `rplidar_ros 2.1.4` |
| 驱动附带的 SDK | 2.0.0 |

### 安装驱动

```bash
source /opt/ros/humble/setup.bash
sudo apt update
sudo apt install -y ros-humble-rplidar-ros

ros2 pkg prefix rplidar_ros
ros2 pkg executables rplidar_ros
```

如果需要修改驱动，也可以从源码构建。请选择 APT 软件包或源码构建其中一种方式。避免工作空间中的软件包覆盖系统软件包而导致版本混淆。

### 检查设备

```bash
lsusb
ls -l /dev/rplidar /dev/ttyUSB0
```

正常情况下，CP210x 设备和持久串口符号链接显示如下：

```text
ID 10c4:ea60 Silicon Labs CP210x UART Bridge
/dev/rplidar -> ttyUSB0
```

驱动包将其 udev 规则安装在以下位置：

```text
/lib/udev/rules.d/60-ros-humble-rplidar-ros.rules
```

### 启动驱动并检查健康状态

```bash
source /opt/ros/humble/setup.bash
ros2 launch rplidar_ros rplidar_a1_launch.py \
  serial_port:=/dev/rplidar
```

A1 的默认波特率为 `115200`。成功启动后会生成以下日志：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/rplidar_launch.jpg" alt="Starting the LiDAR" /></div>

只有能够读取设备信息并出现 `health status: OK` 时，驱动与激光雷达控制器才算建立了通信。

### 查看 `/scan` 输出

```bash
ros2 node list
ros2 topic info /scan --verbose
ros2 topic hz /scan
ros2 topic echo /scan --once
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/check_topic.jpg" alt="Inspecting the topic" /></div>

参考测试结果：

| 数据项 | 测量结果 |
| --- | ---: |
| 消息类型 | `sensor_msgs/msg/LaserScan` |
| 坐标系 | `laser` |
| 每次扫描的采样点数 | 1080 |
| 距离值为有限数的采样点数 | 862 |
| 有效采样点比例 | 79.8% |
| 测得的最近距离 | 约 0.121 m |
| 测得的最远距离 | 约 9.768 m |
| 消息中配置的距离范围 | 0.15–12 m |
| 扫描覆盖范围 | 接近 360° |
| ROS 消息平均频率 | 约 7.55 Hz |

驱动报告的目标频率为 10 Hz，而测得的 ROS 消息频率约为 7.55 Hz。机械转速、扫描模式和角度补偿都可能影响结果。测得的 0.121 m 小于声明的 `range_min=0.15 m`；应用程序不得将该点视为可靠的障碍物。

同时启动驱动和 RViz2：

```bash
ros2 launch rplidar_ros view_rplidar_a1_launch.py \
  serial_port:=/dev/rplidar
```

或者，如果激光雷达驱动已经运行，则只启动 RViz2：

```bash
rviz2 -d /opt/ros/humble/share/rplidar_ros/rviz/rplidar_ros.rviz
```

常规启动文件运行时，不要运行可视化启动文件。可视化启动文件会启动第二个 `rplidar_node`，导致两个节点争用串口。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/rviz_rplidar.jpg" alt="RPLIDAR data in RViz2" /></div>

## 3.1.4 Livox MID-360 集成演示

本节使用 Livox MID-360 演示三维以太网激光雷达。RPLIDAR A1 通过 USB 串口发布二维 `LaserScan`，而 MID-360 通过有线网络传输三维点云，同时发布高频 IMU 数据。

### 演示环境和网络拓扑

| 项目 | 测试配置 |
| --- | --- |
| 计算设备 | reComputer Robotics J5011 |
| 操作系统 | Ubuntu 22.04.5 LTS，aarch64 |
| ROS 2 | Humble |
| 激光雷达 | Livox MID-360 |
| ROS 驱动 | Livox ROS Driver2 1.2.7 |
| Jetson 有线 IP | `192.168.1.5`（静态） |
| MID-360 IP | `192.168.1.3` |

测试使用了两个网络适配器：有线接口直接连接激光雷达，Wi-Fi 则保持外部网络访问。两个接口位于不同的子网，Wi-Fi 继续提供默认路由。

```bash
ip -br link
ip -br addr
ip route
```

参考配置：

```text
enP8p1s0   192.168.1.5/24       # Dedicated wired LiDAR interface
wlP1p1s0   192.168.3.188/24     # Wi-Fi external network
```

检查激光雷达连接：

```bash
ping -I enP8p1s0 -c 3 192.168.1.3
ip neigh show dev enP8p1s0
```

参考测试发送并接收了三个数据包，丢包率为 0%，平均延迟约为 1.6 ms。激光雷达接口不需要默认网关；添加默认网关可能会中断 Wi-Fi 连接。

### 安装 Livox-SDK2

```bash
cd ~
git clone https://github.com/Livox-SDK/Livox-SDK2.git
cd ~/Livox-SDK2
mkdir -p build
cd build
cmake ..
make -j$(nproc)
sudo make install
sudo ldconfig
```

安装完成后，SDK 共享库和头文件通常位于 `/usr/local/lib` 和 `/usr/local/include`。使用以下命令检查：

```bash
ls -l /usr/local/lib/liblivox_lidar_sdk_shared.so
ls -l /usr/local/include/livox_lidar_api.h
```

### 安装和构建 Livox ROS Driver2

```bash
mkdir -p ~/ws_livox/src
cd ~/ws_livox/src
git clone https://github.com/Livox-SDK/livox_ros_driver2.git

cd ~/ws_livox/src/livox_ros_driver2
source /opt/ros/humble/setup.bash
./build.sh humble
```

参考构建的输出如下：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/build_livox_sdk.jpg" alt="Livox driver build output" /></div>

加载并检查工作空间：

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 pkg prefix livox_ros_driver2
ros2 pkg executables livox_ros_driver2
```

### 配置主机和激光雷达的 IP 地址

编辑驱动配置：

```bash
nano ~/ws_livox/src/livox_ros_driver2/config/MID360_config.json
```

参考测试中的关键设置如下：

```json
{
  "MID360": {
    "host_net_info": {
      "cmd_data_ip": "192.168.1.5",
      "push_msg_ip": "192.168.1.5",
      "point_data_ip": "192.168.1.5",
      "imu_data_ip": "192.168.1.5"
    }
  },
  "lidar_configs": [
    {
      "ip": "192.168.1.3",
      "pcl_data_type": 1,
      "pattern_mode": 0
    }
  ]
}
```

每个 `host_*_ip` 值都必须使用主机上与 MID-360 处于同一子网的有线 IP 地址，而不是 Wi-Fi IP 地址。参考设备使用的控制、推送、点云、IMU 和日志端口位于 `56100–56501` 范围内。在不了解协议的情况下，请勿更改这些端口。

修改源目录中的配置后，重新构建：

```bash
cd ~/ws_livox/src/livox_ros_driver2
./build.sh humble
source ~/ws_livox/install/setup.bash
```

### 启动自定义点云和 IMU 输出

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

驱动连接成功后，参考日志包含以下内容：

```text
Livox Ros Driver2 Version: 1.2.7
Init lds lidar success!
successfully set lidar attitude, ip: 192.168.1.3
successfully change work mode
successfully enable Livox Lidar imu, ip: 192.168.1.3
livox/imu publish use imu format
livox/lidar publish use livox custom format
```

检查节点和话题：

```bash
ros2 node list
ros2 topic list -t
ros2 topic info /livox/lidar --verbose
ros2 topic info /livox/imu --verbose
```

参考输出：

```text
/livox_lidar_publisher
/livox/lidar [livox_ros_driver2/msg/CustomMsg]
/livox/imu [sensor_msgs/msg/Imu]
```

`CustomMsg` 存储帧时间基准、点数、设备标识符和点数组。每个点包含 `x/y/z`、反射率、标签、扫描线编号和相对时间 `offset_time`。每个点的相对时间对于运动畸变校正至关重要。

### 启动 PointCloud2 和 RViz2

要直接展示标准 `PointCloud2` 数据并打开 RViz2，请运行：

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 rviz_MID360_launch.py
```

将 RViz2 的 `Fixed Frame` 设置为 `livox_frame`，并添加驱动发布的 `PointCloud2` 话题。`msg_MID360_launch.py` 面向需要 Livox 逐点字段的算法，而 `rviz_MID360_launch.py` 更适合标准点云可视化和本课中的通用预处理流程。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/pointcloud2_view.jpg" alt="PointCloud2 view" /></div>

### 数据性能实测

```bash
ros2 topic echo /livox/lidar --once --field header.frame_id
ros2 topic echo /livox/lidar --once --field point_num
ros2 topic echo /livox/lidar --once --field lidar_id
ros2 topic hz /livox/lidar
ros2 topic hz /livox/imu
ros2 topic bw /livox/lidar
```

参考测试结果：

| 数据项 | 实测结果 |
| --- | ---: |
| 点云坐标系 | `livox_frame` |
| 每帧点数 | 19,968 |
| 平均点云频率 | 10.00 Hz |
| 点云周期范围 | 0.092–0.108 s |
| 平均 IMU 频率 | 199.99 Hz |
| IMU 周期范围 | 0.004–0.006 s |
| 点云带宽 | 约 3.8 MB/s |
| 点云消息大小 | 约 0.40 MB |

这一带宽表明原始点云需要稳定的有线连接。接下来检查网卡统计信息：

```bash
ip -s link show enP8p1s0
```

请特别关注接收和发送的 `errors`、`dropped`、`overrun` 和 `carrier`。参考测试中未观察到网卡错误、丢包、设备断连或驱动超时。

测试报告记录的设备静止时 IMU Z 轴线性加速度约为 `0.98`。由于 `sensor_msgs/msg/Imu` 线性加速度的标准单位是 `m/s²`，仅凭这一数值无法证明 IMU 数值正确。请确认驱动使用的单位、坐标轴以及是否包含重力，然后将加速度大小与约 `9.81 m/s²` 进行比较。

## 3.1.5 集成后检查清单

对于二维激光雷达：

```bash
ros2 topic info /scan --verbose
ros2 topic hz /scan
ros2 topic bw /scan
ros2 topic echo /scan --once --field header
```

对于三维激光雷达：

```bash
ros2 topic info /points_raw --verbose
ros2 topic hz /points_raw
ros2 topic bw /points_raw
ros2 topic echo /points_raw --once --field header
ros2 topic echo /points_raw --once --field fields
```

确认以下事项：

- 频率接近设备在当前模式下的稳定实测值；
- `header.stamp` 非零且随每帧递增；
- `header.frame_id` 指定了明确的传感器坐标系；
- `LaserScan` 的距离范围、角度覆盖范围和周期合理；
- `PointCloud2` 至少包含 `x/y/z`，且所有额外需要的字段均实际存在；
- 发布者和订阅者的 QoS 设置兼容。高频传感器通常使用尽力而为的传感器数据 QoS 配置。

## 3.1.6 数据预处理流程

### 二维 LaserScan

```text
/scan → Remove NaN/Inf → Filter by range_min/range_max
      → Apply range crop → Optional angle/robot-body mask → /scan_filtered
```

滤波期间保留原始的 `header.stamp`、`frame_id`、角度字段和时间字段。无效距离通常用正无穷表示，而不是零，以免下游算法将其解释为紧贴激光雷达的障碍物。

核心逻辑示例：

```python
import math

max_keep_range = min(8.0, msg.range_max)
filtered_ranges = [
    value
    if math.isfinite(value) and msg.range_min <= value <= max_keep_range
    else math.inf
    for value in msg.ranges
]
```

`8.0 m` 只是室内实验的初始值。请根据环境和导航代价地图范围进行调整。根据实际安装情况测量机器人本体遮罩范围；不要照搬其他机器人的角度。

### 三维 PointCloud2

```text
Raw cloud → Remove NaN/Inf → Crop range and robot-body region
          → Voxel downsampling → Outlier removal → Frame transform → Publish
```

范围裁剪仅保留算法所需的区域，并排除机器人自身的包围盒。体素下采样将空间划分为单元边长为 $l$ 的网格，并为每个体素保留一个代表点：

- 对于细节丰富的室内场景，从 `0.03–0.05 m` 开始；
- 对于室外或远距离场景，从 `0.10–0.20 m` 开始；
- 体素大小不得超过必须保留的最小障碍物尺寸。

统计离群点移除根据点与其邻域的平均距离剔除异常点。半径离群点移除要求给定半径内至少存在一定数量的邻点。两者的计算开销都很大；不要仅为了让可视化效果更整洁而过度滤波。

PCL 核心流程示例：

```cpp
pcl::CropBox<pcl::PointXYZI> crop;
crop.setInputCloud(input);
crop.setMin(Eigen::Vector4f(-10.0f, -10.0f, -0.3f, 1.0f));
crop.setMax(Eigen::Vector4f( 10.0f,  10.0f,  2.0f, 1.0f));
crop.filter(*cropped);

pcl::VoxelGrid<pcl::PointXYZI> voxel;
voxel.setInputCloud(cropped);
voxel.setLeafSize(0.05f, 0.05f, 0.05f);
voxel.filter(*downsampled);

pcl::StatisticalOutlierRemoval<pcl::PointXYZI> sor;
sor.setInputCloud(downsampled);
sor.setMeanK(20);
sor.setStddevMulThresh(1.0);
sor.filter(*output);
```

在整个转换过程中保留输入时间戳和 `frame_id`；否则，后续同步和 TF 查询将失败。

### 将 LaserScan 转换为点云

`laser_geometry` 将二维 `LaserScan` 转换为 `PointCloud2`，以便进行统一可视化或用于点云算法：

```bash
sudo apt install -y ros-humble-laser-geometry
```

转换需要正确的 TF。机器人移动时，完整扫描并非在同一时刻采集。请使用 `time_increment`、IMU 数据或里程计补偿运动畸变，详见第 3.3 节。

## 3.1.7 录制与复现

二维 A1 示例：

```bash
mkdir -p ~/bags/m3_rplidar_a1
ros2 bag record -o ~/bags/m3_rplidar_a1/raw \
  /scan /scan_filtered /tf /tf_static
```

三维激光雷达示例：

```bash
mkdir -p ~/bags/m3_lidar
ros2 bag record -o ~/bags/m3_lidar/raw \
  /points_raw /points_filtered /tf /tf_static
```

MID-360 自定义点云和 IMU 示例：

```bash
mkdir -p ~/bags/m3_mid360
ros2 bag record -o ~/bags/m3_mid360/raw \
  /livox/lidar /livox/imu /tf /tf_static
```

使用以下命令回放录制数据：

```bash
ros2 bag play <bag_directory>/raw/raw_0.db3 --clock
```

将处理节点和 RViz2 的 `use_sim_time` 设置为 `true`。混用系统时间和数据包时间通常会导致 TF 向过去或未来外推的错误。

## 故障排查

| 现象 | 可能原因 | 排查方法 |
| --- | --- | --- |
| USB 激光雷达未出现串口 | 数据线、端口、集线器、电源或 udev 问题 | 检查 `lsusb` 和 `dmesg`；更换数据线或使用其他端口 |
| 串口操作超时 | 重复节点争用端口，或激光雷达控制器无响应 | 检查 `pgrep`、`fuser` 和激光雷达通信线缆 |
| 以太网激光雷达响应 ping 但不发送数据 | 目标 IP/端口、防火墙或组播接口配置错误 | 检查启动参数、路由和驱动日志 |
| RViz2 不显示数据 | QoS、话题或固定坐标系不匹配 | 检查 `topic info --verbose` 和 TF |
| 移动时点云弯曲 | 扫描期间发生运动但未进行畸变校正 | 按第 3.3 节同步时间，并使用 IMU/里程计进行补偿 |
| CPU 使用率过高 | 点数过多或滤波顺序效率低 | 在邻域滤波前进行裁剪和下采样 |
| 近距离出现异常点 | 测量距离低于传感器可靠的最小量程 | 根据 `range_min` 进行滤波 |

## 总结

本课建立了适用于二维和三维激光雷达的通用集成、检查、预处理和回放工作流程。RPLIDAR A1 和 Livox MID-360 演示展示了 USB 二维激光雷达和以太网三维激光雷达的实际运行情况。下一课将集成 IMU、GNSS/GPS 和 CAN-FD 数据，为传感器融合提供姿态、全球位置和车轮速度信息。

## 参考资料

- [ROS 2 Humble：sensor_msgs](https://docs.ros.org/en/humble/p/sensor_msgs/)
- [ROS 2 Humble：LaserScan](https://docs.ros.org/en/humble/p/sensor_msgs/msg/LaserScan.html)
- [ROS 2 Humble：laser_geometry](https://docs.ros.org/en/humble/p/laser_geometry/)
- [SLAMTEC rplidar_ros ROS 2 分支](https://github.com/Slamtec/rplidar_ros/tree/ros2)
- [RPLIDAR A1 用户手册](https://bucket-download.slamtec.com/af084741a46129dfcf2b516110be558561d55767/LM108_SLAMTEC_rplidarkit_usermanual_A1M8_v2.2_en.pdf)
- [Livox-SDK2](https://github.com/Livox-SDK/Livox-SDK2)
- [Livox ROS Driver2](https://github.com/Livox-SDK/livox_ros_driver2)
- [点云库：滤波器](https://pointclouds.org/documentation/group__filters.html)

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
