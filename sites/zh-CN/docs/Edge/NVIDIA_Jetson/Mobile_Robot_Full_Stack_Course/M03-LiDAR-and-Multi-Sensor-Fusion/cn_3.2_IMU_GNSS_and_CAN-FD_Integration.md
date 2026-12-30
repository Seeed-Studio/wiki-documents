---
title: "Jetson IMU、GPS 与 CAN-FD 传感器集成"
description: "移动机器人全栈课程：3.2 集成 IMU、GPS 和 CAN-FD 传感器"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_imu_gnss_can_fd_integration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 3.2 集成 IMU、GPS 和 CAN-FD 传感器

仅凭激光雷达，机器人可以感知周围环境的几何形状，但无法可靠地确定自身姿态、短期运动或全局位置。本节课增加了三种互补的信息来源：IMU 提供高频角速度和加速度，GNSS/GPS 提供低频绝对位置，CAN-FD 则将底盘轮速、转向和设备状态传送至计算平台。

## 学习目标

- 了解 IMU、GNSS 和轮速数据的优势与局限；
- 验证 `Imu`、`NavSatFix` 和 `Odometry` 消息；
- 使用 Linux SocketCAN 启用并测试 CAN-FD；
- 根据 CAN 信号生成带协方差的轮式里程计数据；
- 为下一节课的时间同步和坐标对齐准备格式正确的数据。

## 3.2.1 三类传感器如何相互补充

| 数据源 | 典型频率 | 优势 | 主要误差 |
| --- | ---: | --- | --- |
| IMU | 100–1000 Hz | 响应快；测量旋转和短期加速度 | 零偏和温度漂移；积分漂移 |
| GNSS/GPS | 1–20 Hz | 提供绝对全局位置，不会累积长期漂移 | 遮挡、多路径效应、位置跳变和延迟 |
| 轮速/底盘 CAN | 20–200 Hz | 平面速度稳定，可直接连接控制回路 | 打滑、车轮半径误差和机械间隙 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_gnss_canfd_integration.png" alt="IMU, GNSS, and CAN-FD data integrated into the mobile robot computing platform" /></div>

> IMU 捕捉快速姿态变化，GNSS 提供全局位置，CAN-FD 报告底盘运动状态。三路数据流均进入车载计算平台。

融合并非简单求平均，而是利用测量不确定性，让每个传感器在其表现最佳的时间尺度上发挥作用。

## 3.2.2 IMU 集成与验证

### 坐标约定

尽可能使用右手机体坐标系：`x` 向前、`y` 向左、`z` 向上。IMU 厂商通常使用 NED（北、东、下）或其他坐标轴约定。驱动程序必须将其转换为 ROS 常用的 ENU/机体坐标约定。

标准的 `sensor_msgs/msg/Imu` 消息包含：

- `orientation`：以四元数表示的姿态；
- `angular_velocity`：角速度，单位为 `rad/s`；
- `linear_acceleration`：线加速度，单位为 `m/s²`；
- 三个 `3×3` 协方差矩阵。

如果设备不提供某项估计值，请按照消息规范将其标记为不可用。不要使用全零协方差来假装该估计值完全准确。

启动厂商驱动程序后，运行：

```bash
ros2 topic info /imu/data --verbose
ros2 topic hz /imu/data
ros2 topic echo /imu/data --once
```

静止测试应包括：

1. 将设备静置 60 秒；平均角速度应接近零；
2. 设备水平放置时，加速度大小应接近重力加速度，但具体对应哪个轴以及是否已去除重力取决于驱动程序；
3. 绕 `z` 轴逆时针旋转；根据右手定则，`angular_velocity.z` 应为正值；
4. 检查姿态四元数的范数是否接近 1；
5. 记录冷启动后零偏随温度的变化。

> 磁力计容易受到电机、电源线和钢结构的干扰。在完成磁校准并验证安装环境之前，不要盲目相信绝对航向。

### 实际示例：Livox MID-360 内置 IMU

以下示例使用 Livox MID-360 的内置 IMU，不仅确认话题是否存在，还验证其频率、时间戳、静态零偏、单位、姿态和协方差。

#### 1. 测试环境

| 项目 | 测试配置 |
| --- | --- |
| 计算平台 | reComputer Robotics J5011 |
| 操作系统 | Ubuntu 22.04.5 LTS，aarch64 |
| ROS 2 | Humble |
| 传感器 | Livox MID-360 内置 IMU |
| ROS 驱动程序 | Livox ROS Driver2 1.2.7 |
| Jetson 有线 IP | `192.168.1.5` |
| MID-360 IP | `192.168.1.3` |
| IMU 话题 | `/livox/imu` |
| 消息类型 | `sensor_msgs/msg/Imu` |
| 坐标系 | `livox_frame` |

有关 Livox-SDK2 安装、驱动程序编译和 MID-360 网络配置，请参阅第 3.1.4 节。本节以激光雷达已正常连接为起点：

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/launch_mid360.jpg" alt="Starting the Livox driver" /></div>

#### 2. 检查话题、发布者和 QoS

在第二个终端中运行：

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 topic list -t
ros2 topic info /livox/imu --verbose
```

参考结果：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_topic.jpg" alt="IMU topic" /></div>

这确认了消息类型、单个发布者和 QoS，但尚不能证明数值单位和姿态字段正确。

#### 3. 检查一条实际消息

```bash
ros2 topic echo /livox/imu --once
```

下面显示了一条静止时采集的参考消息：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_data.jpg" alt="IMU data" /></div>

单条消息只能反映格式，无法反映稳定性。请至少采集数秒的数据，并计算均值、标准差、时间间隔和延迟。

#### 4. 发布频率、时间戳和延迟

```bash
ros2 topic hz /livox/imu
```

命令行实测结果：

```text
average rate: 199.99 Hz
min: 0.004 s
max: 0.006 s
```

连续 2,000 条消息的统计结果：

| 指标 | 实测结果 |
| --- | ---: |
| 消息数量 | 2000 |
| 采集时长 | 9.998 s |
| 根据接收时间计算的频率 | 200.030 Hz |
| 根据消息时间戳计算的频率 | 199.984 Hz |
| 平均时间戳间隔 | 4.999808 ms |
| 时间戳间隔标准差 | 0.746762 ms |
| 最小/最大间隔 | 3.803991 / 6.085605 ms |
| 非递增时间戳数量 | 0 |
| 大于 7.5 ms 的间隔数量 | 0 |
| 平均消息延迟 | 0.700 ms |
| 最小/最大延迟 | 0.360 / 1.387 ms |

在本次测试中，`/livox/imu` 稳定在约 200 Hz，时间戳严格递增，未观察到明显的异常间隔。生产系统仍须持续监控这些指标；一次测试不能保证在所有网络和负载条件下的性能。

## 3.2.3 GNSS/GPS 集成与验证

GNSS 是卫星导航系统的统称；GPS 是其中一种系统。接收机通常通过 UART、USB 或以太网输出 NMEA、UBX 或厂商专有的二进制协议数据。驱动程序应将数据转换为 `sensor_msgs/msg/NavSatFix`。

reComputer Robotics J5011 预留了一个 M.2 Key B 接口，可在此安装具有 GPS 定位功能的 4G/5G 模块。详情请参阅：
https://wiki.seeedstudio.com/cn/ai_robotics_recomputer_j501_robotics_getting_started/#m2-key-b-4g5g-module

将接收机静置在开阔区域 5–10 分钟，记录位置散布、状态、卫星数量和协方差。使用 RTK 时，分别记录固定解、浮点解和单点定位状态。一次固定解观测并不意味着接收机在整个测试期间都保持了固定解。

## 3.2.4 CAN-FD 集成

与经典 CAN 相比，CAN-FD 可在数据阶段使用更高的比特率，每帧最多可承载 64 字节数据。总线两端应配备匹配的终端电阻。断电后，CAN-H 与 CAN-L 之间的电阻通常约为 60 Ω，具体取决于实际硬件设计。

安装工具并检查接口：

```bash
sudo apt update
sudo apt install -y can-utils
ip -details link show can0
```

以下示例使用 500 kbit/s 的仲裁速率和 2 Mbit/s 的数据速率。这些参数必须与总线上每个节点的参数一致：

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000 dbitrate 2000000 fd on restart-ms 100
sudo ip link set can0 up
ip -details -statistics link show can0
```

监控总线：

```bash
candump -tz can0
```

发送测试帧之前，请确认设备允许使用所选 ID，并采取安全措施固定实际机器人，例如将车轮架空、确保急停装置可用或采取同等安全措施。CAN-FD 帧示例：

```bash
cansend can0 123##1DEADBEEF
```

`##` 标记表示 CAN-FD；其后的第一个十六进制字符包含 FD 标志。切勿向协议未知的生产环境底盘发送任意帧。

### 使用虚拟 CAN 进行离线测试

没有硬件时，可使用 `vcan` 熟悉这些工具：

```bash
sudo modprobe vcan
sudo ip link add dev vcan0 type vcan
sudo ip link set vcan0 up

# Terminal A
candump vcan0
# Terminal B
cansend vcan0 123#11223344
```

`vcan` 只能验证软件收发路径，无法验证比特率、终端电阻、收发器或物理层。

### 实际示例：调试 reComputer Robotics J5011 双电机底盘

本示例验证一台连接到配备两个 DM-H65 电机的底盘的 reComputer Robotics J5011。J5011 的 `CAN0` 连接到共享电机总线。左侧电机使用 ID `0x01`，右侧电机使用 ID `0x02`。

> **首先区分 CAN 和 CAN-FD：** 本示例中的 DM-H65 电机使用 **1 Mbit/s 的经典 CAN**。`ip -details link show can0` 显示 MTU 为 16，且配置中既没有 `fd on`，也没有 `dbitrate`。不要将前面的 CAN-FD 配置应用于这些电机，否则通信将失败。

#### 1. 上电前检查

1. 抬起并固定底盘，确保车轮旋转时不会接触人员或物体。将急停装置或底盘电源断开装置放在触手可及的位置；
2. 确认 J5011、电机驱动器和电机供电系统共用可靠的接地，且 CAN-H 和 CAN-L 未接反；
3. 断电后，检查总线两端的终端电阻；
4. 本节中的检查均为只读操作，不会发出运动指令。首次运动测试需要单独进行现场安全确认。

#### 2. 检查系统服务和 CAN0

本项目提供用于 CAN 初始化、J5011 终端电阻配置和底盘 WebUI 的服务。首先检查其状态：

```bash
systemctl status dm-h65-can.service \
  dm-h65-can-termination.service \
  dm-h65-webui.service --no-pager

ip -details -statistics link show can0
```

如果尚未配置这些服务，请手动将接口启动为 1 Mbit/s 的经典 CAN：

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 1000000 berr-reporting on restart-ms 100
sudo ip link set can0 txqueuelen 1000
sudo ip link set can0 up
```

如果 `dm-h65-can.service` 已处于活动状态，请勿重复手动配置。实测接口状态如下：

| 检查项 | 实测结果 | 说明 |
| --- | --- | --- |
| 链路状态 | `UP, LOWER_UP` | 接口已启用 |
| 帧格式 | MTU 16，经典 CAN | 与 DM-H65 匹配 |
| 仲裁速率 | `1000000 bit/s` | 与两个电机均匹配 |
| 控制器状态 | `ERROR-ACTIVE` | 控制器当前可以参与总线通信 |
| 当前错误计数器 | `tx 0, rx 0` | 控制器当前未处于错误警告状态 |
| 自动重启 | `restart-ms 100` | 总线关闭后 100 ms 重启 |

#### 3. 通过只读抓包确认两个电机的响应

底盘 WebUI 会定期读取电机状态，因此 `candump` 可以被动观察通信流量，无需发送测试帧：

```bash
timeout 4s candump -L can0
```

测试中持续出现类似以下内容的请求和响应对：

```text
can0  7FF   [4]  01 00 33 3C
can0  000   [8]  01 00 33 3C ...
can0  7FF   [4]  02 00 33 3C
can0  000   [8]  02 00 33 3C ...
```

其中，CAN 仲裁 ID `0x7FF` 承载读取请求，`0x000` 承载响应。有效载荷的第一个字节 `01` 或 `02` 是电机 ID。驱动程序轮询以下寄存器：

| 寄存器 | 含义 |
| --- | --- |
| `0x3C` | 总线电压 |
| `0x3D` | 驱动器 PCB 温度 |
| `0x3E` | 电机温度 |
| `0x50` | 电机位置 |

两个电机 ID 的请求和响应持续出现，确认了 CAN0、线束和两个节点之间的双向通信。不要将响应仲裁 ID `0x000` 误认为电机 ID，也不要在不了解协议的情况下使用 `cansend` 猜测并发送控制帧。

#### 4. 读取解码后的实时状态

在浏览器中打开 `http://192.168.3.201:8765`，访问底盘调试控制台。也可以在 J5011 上本地查询 API，无需写入数据：

```bash
curl -s http://127.0.0.1:8765/api/state | python3 -m json.tool
```

2026 年 9 月 11 日静止硬件测试的结果：

| 项目 | 左轮 `0x01` | 右轮 `0x02` |
| --- | ---: | ---: |
| 在线状态 | 在线 | 在线 |
| 速度 | 0.0 rad/s | 0.0 rad/s |
| 总线电压 | 50.23 V | 50.45 V |
| 电机温度 | 24.0 °C | 24.0 °C |
| 驱动器 PCB 温度 | 49.79 °C | 50.86 °C |

接口运行在硬件模式下。两个电机均在线且处于静止状态，电压和温度值的解码结果一致。至此，在不转动车轮的情况下完成了通信闭环验证。

有关驱动程序、测试脚本和完整安全指南，请参阅 [`hardware/robot_drivers`](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README.md)。

## 3.2.5 将 CAN 车轮速度转换为里程计数据

对于差速驱动底盘，设左右车轮的线速度分别为 $v_l$ 和 $v_r$，轮距为 $b$：

$$
v = \frac{v_r+v_l}{2}, \qquad \omega = \frac{v_r-v_l}{b}
$$

通过离散积分可得到平面位姿：

$$
\theta_{k+1}=\theta_k+\omega\Delta t
$$

$$
x_{k+1}=x_k+v\cos\theta\Delta t, \qquad
y_{k+1}=y_k+v\sin\theta\Delta t
$$

CAN 解码节点应当：

1. 根据协议验证帧 ID、长度、字节序、符号位和缩放比例；
2. 使用接收时间或控制器提供的硬件时间戳；
3. 检测计数器停滞、超时和异常跳变；
4. 发布 `nav_msgs/msg/Odometry`，并设置 `frame_id=odom` 和 `child_frame_id=base_link`；
5. 填入合理的速度和位姿协方差；
6. 确保只有一个节点发布 `odom → base_link`，以防止 TF 冲突。

如果底盘 SDK 已提供左右车轮状态，请复用其协议解析和安全机制。ROS 2 适配层仅用于标准化消息格式。

## 故障排查

| 现象 | 可能原因 | 纠正措施 |
| --- | --- | --- |
| IMU 静止时仍报告持续旋转 | 零偏、温漂、单位不正确或轴向错误 | 预热并校准 IMU；验证 `rad/s` 和坐标约定 |
| GNSS 提供坐标，但轨迹发生跳变 | 多路径效应、定位结果无效或协方差不正确 | 移至开阔区域，检查定位状态和协方差 |
| CAN 接口进入总线关闭状态 | 比特率、终端电阻、接线或接地参考不正确 | 停止发送并检查物理层和错误计数器 |
| CAN 数值的数量级不正确 | 字节序、符号位或缩放系数不正确 | 根据协议和已知工况验证每个字段 |
| 里程计显示的转向方向错误 | 左右车轮映射或正方向约定错误 | 抬起车轮，低速测试并统一符号约定 |

## 总结

本课建立了 IMU、GNSS 和底盘 CAN-FD 数据通路，并将验证从“数据存在”推进到确保单位、坐标、时间戳和不确定度可信。下一课将对齐这些传感器的时钟和坐标系。

## 参考资料

- [ROS 2 Humble：Imu 消息](https://docs.ros.org/en/humble/p/sensor_msgs/msg/Imu.html)
- [ROS 2 Humble：NavSatFix 消息](https://docs.ros.org/en/humble/p/sensor_msgs/msg/NavSatFix.html)
- [Linux 内核：SocketCAN](https://docs.kernel.org/networking/can.html)
- [ROS REP-103：坐标和单位约定](https://www.ros.org/reps/rep-0103.html)
- [Livox MID-360 以太网通信协议](https://github.com/Livox-SDK/livox_wiki_en/blob/master/source/tutorials/new_product/mid360/livox_eth_protocol_mid360.md)
- [Livox ROS 驱动程序 2](https://github.com/Livox-SDK/livox_ros_driver2)

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
