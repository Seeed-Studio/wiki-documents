---
title: "用于移动机器人状态估计的 Jetson EKF 传感器融合"
description: "移动机器人全栈课程：3.4 传感器融合：EKF 与状态估计简介"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_ekf_state_estimation
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 3.4 传感器融合：EKF 与状态估计简介

移动机器人需要的不仅仅是一组相互矛盾的传感器读数，还需要一条具有量化不确定性的连续状态轨迹，供控制和导航系统使用。本课介绍扩展卡尔曼滤波器（EKF），使用 ROS 2 的 `robot_localization` 融合轮式里程计和 IMU 数据，并介绍基于 GNSS 的全局定位标准架构。

## 学习目标

- 理解状态、预测、观测、协方差和卡尔曼增益；
- 为二维移动机器人配置 EKF；
- 选择正确的消息字段进行融合，避免重复使用来自同一来源的信息；
- 识别由协方差、时间戳和坐标系引起的融合问题；
- 设计包含连续局部估计和基于 GNSS 的全局估计的双层架构。

## 3.4.1 状态估计解决什么问题？

对于二维机器人，一种可能的状态向量为：

$$
\mathbf{x}=[x,y,\psi,v_x,v_y,\dot{\psi},a_x,a_y]^T
$$

其中，$x,y$ 表示位置，$\psi$ 表示偏航角，$v$ 表示速度，$\dot{\psi}$ 表示偏航角速度，$a$ 表示加速度。

一个 EKF 周期包含两个步骤：

1. **预测**：通过运动模型推算上一时刻的状态，并增加其不确定性；
2. **更新**：将传感器观测值与预测值进行比较，并根据其协方差修正状态。

简化公式如下：

$$
\hat{x}_{k|k-1}=f(\hat{x}_{k-1|k-1},u_k)
$$

$$
K_k=P_{k|k-1}H_k^T(H_kP_{k|k-1}H_k^T+R_k)^{-1}
$$

$$
\hat{x}_{k|k}=\hat{x}_{k|k-1}+K_k(z_k-h(\hat{x}_{k|k-1}))
$$

$P$ 是状态估计协方差，$R$ 是测量协方差，$K$ 是卡尔曼增益。测量协方差越小，滤波器对该测量值的信任程度就越高。因此，错误地将协方差设为零或不切实际的极小值，可能导致噪声较大的传感器主导整个估计结果。

## 3.4.2 本课使用的融合架构

首先，构建一条不依赖 GNSS 的局部融合流程：

```text
/wheel/odometry ─┐
                  ├─ EKF local ─→ /odometry/filtered ─→ odom → base_link
/imu/data ────────┘
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation/images/ekf_sensor_fusion.png" alt="Wheel speed, IMU, and GNSS fused by an EKF into a continuous state trajectory" /></div>

> 图 3.4：轮速、IMU 和 GNSS 测量值具有不同的精度和漂移特性。滤波器结合预测与观测，生成带有不确定性包络的连续轨迹。

选择原则：

- 轮式里程计提供机器人的前向速度 `vx`；
- IMU 提供偏航角速度 `vyaw`；
- 对于差速驱动底盘，启用 `two_d_mode` 以约束 `z/roll/pitch`；
- 在入门配置中，不要融合未经验证的基于磁力计的绝对航向；
- 不要将由同一组车轮编码器推导出的位置、速度和航向视为独立测量值。

## 3.4.3 安装与输入检查

```bash
sudo apt update
sudo apt install -y ros-humble-robot-localization

ros2 topic info /wheel/odometry --verbose
ros2 topic info /imu/data --verbose
ros2 topic hz /wheel/odometry
ros2 topic hz /imu/data
```

启动 EKF 之前，请确认以下所有事项：

- 两种消息都具有同一时间域内的有效时间戳；
- 存在静态的 `base_link → imu_link` 变换；
- 轮式里程计和 IMU 数据均遵循 `x` 轴向前、`y` 轴向左、`z` 轴向上的约定；
- 线速度和角速度的单位分别为 `m/s` 和 `rad/s`；
- 协方差非零，且与静态测量值的方差大致相符；
- 没有其他节点同时发布 `odom → base_link`。

## 3.4.4 最小可用 EKF 配置

创建 `config/ekf_local.yaml`：

```yaml
ekf_filter_node:
  ros__parameters:
    frequency: 30.0
    sensor_timeout: 0.2
    two_d_mode: true
    publish_tf: true
    print_diagnostics: true

    map_frame: map
    odom_frame: odom
    base_link_frame: base_link
    world_frame: odom

    odom0: /wheel/odometry
    odom0_config: [false, false, false,
                   false, false, false,
                   true,  false, false,
                   false, false, false,
                   false, false, false]
    odom0_queue_size: 10
    odom0_differential: false
    odom0_relative: false

    imu0: /imu/data
    imu0_config: [false, false, false,
                  false, false, false,
                  false, false, false,
                  false, false, true,
                  false, false, false]
    imu0_queue_size: 50
    imu0_differential: false
    imu0_relative: false
    imu0_remove_gravitational_acceleration: false

    process_noise_covariance: [
      0.05, 0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.05, 0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.06, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.03,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.03,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.06,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.025,0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.025,0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.04,0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.02,0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.015]
```

这 15 个布尔值依次对应 `x, y, z, roll, pitch, yaw, vx, vy, vz, vroll, vpitch, vyaw, ax, ay, az`。此示例仅融合由车轮数据得出的 `vx` 和 IMU 的 `vyaw`，建立一个易于诊断的基准配置。

`process_noise_covariance` 只是一个初始示例，并非适用于所有机器人的通用方案。实际应用中的参数应根据运动模型、控制周期和实测数据进行调整。

启动滤波器：

```bash
ros2 run robot_localization ekf_node --ros-args \
  --params-file ~/robot_ws/src/<your_package>/config/ekf_local.yaml
```

## 3.4.5 验证输出

```bash
ros2 topic hz /odometry/filtered
ros2 topic echo /odometry/filtered --once
ros2 run tf2_ros tf2_echo odom base_link
ros2 topic echo /diagnostics
```

按以下顺序进行测试：

1. **静止**：位置不应快速漂移，速度应保持接近零；
2. **直线行驶**：`x` 应沿正确方向增大，横向漂移应保持在较小范围内；
3. **原地旋转**：位置变化应很小，偏航角应保持连续；
4. **矩形路线**：最终位置误差应优于或至少不劣于原始车轮积分结果；
5. **短暂断开一个输入**：滤波器应在短时间内继续预测并报告诊断信息；恢复输入时不应出现大幅跳变。

在 RViz2 中同时显示原始轮式里程计路径和融合后的路径。不要仅评估轨迹是否看起来更平滑；还应比较终点误差、航向误差、延迟以及协方差的增长是否合理。

## 3.4.6 调整协方差

从测量入手：

1. 在机器人静止时记录 5–10 分钟的 IMU 数据；
2. 计算各轴的均值、方差和随时间变化的漂移；
3. 重复直线行驶和原地旋转测试，以估计轮式里程计误差；
4. 将测量方差填入消息的协方差字段，而不是仅凭感觉在 EKF 中调整；
5. 检查新息是否持续偏向某一方向。如果是，应首先排查系统误差。

常见错误：

- 将协方差设为零，使错误的测量值实际上获得无限信任；
- 仅为抑制噪声而将协方差设得极大，这相当于不融合该数据；
- 融合由同一组编码器推导出的位姿、速度和航向，却将它们视为独立数据；
- 试图使用 EKF 修正错误的单位、坐标轴、时间戳或外参。

## 3.4.7 在全局估计中加入 GNSS

GNSS 经纬度不能直接作为笛卡尔坐标输入局部 EKF。`navsat_transform_node` 通常接收：

- `/gps/fix`：`NavSatFix`；
- `/imu/data`：具有地球参考航向的 IMU 数据；
- `/odometry/filtered`：局部 EKF 的输出。

它将 GNSS 测量值转换为符合机器人世界坐标系约定的里程计数据，并将结果发送给全局滤波器。推荐架构如下：

```text
Wheel odometry + IMU ─→ EKF local (world=odom) ─→ odom → base_link
          │                         │
GNSS ─────┴─→ navsat_transform ─────→ /odometry/gps
                                         │
Wheel odometry + IMU + odometry/gps ─→ EKF global (world=map) ─→ map → odom
```

这样可以保持 `odom → base_link` 在局部范围内连续，同时将 GNSS 修正体现在 `map → odom` 中，防止 GPS 跳变时控制器的局部坐标突然改变。

使用前，请确认：

- IMU 航向参考采用东-北-天（ENU）、磁北还是真北，并正确设置磁偏角和 `yaw_offset`；
- GNSS 天线外参 `base_link → gps_link` 正确；
- 将 `/odometry/gps` 用作绝对测量值时，未将其配置为差分模式；
- 在室内或位置无效时，不会持续向全局滤波器输入零坐标或过期数据；
- 首次测试在开阔区域缓慢进行。

## 实验与验收标准

1. 首先仅使用轮式里程计，并保存基准轨迹；
2. 加入 IMU 角速度，并沿相同路线重复测试；
3. 比较静止漂移、转向响应和矩形闭环误差；
4. 有意停止 IMU 数据输入，观察超时诊断和恢复行为；
5. 仅在具备可靠的 GNSS 和绝对航向时构建全局 EKF；
6. 保存参数、rosbag、TF 树和结果截图。

验收标准：`/odometry/filtered` 的发布频率稳定；只有一个发布节点提供 `odom → base_link`；直行和转弯方向正确；融合输出没有持续振荡或无法解释的跳变；输入故障会触发诊断；能够解释每个已启用配置字段的来源和设置依据。

## 故障排除

| 现象 | 可能原因 | 纠正措施 |
| --- | --- | --- |
| 输出剧烈振荡 | 协方差过小、时钟未同步或数据源冲突 | 检查时间同步和坐标系，然后重新估计协方差 |
| 静止时航向漂移 | 陀螺仪偏置或缺少绝对航向约束 | 校准 IMU；必要时添加经过验证的绝对航向 |
| 原地旋转时位置轨迹呈圆形 | IMU 平移或旋转外参不正确，或车轮模型有误 | 检查 TF、轮距以及左右车轮的符号 |
| TF 重复或闪烁 | 原始里程计和 EKF 同时发布相同的变换 | 禁用其中一个 TF 发布节点 |
| 添加 GPS 后轨迹跳变 | 多路径效应、航向偏移、天线外参或协方差错误 | 先检查 GNSS 状态，再检查变换参数 |
| 日志报告队列或过期测量值问题 | 时间戳倒退、延迟过大或队列过小 | 修复时间源并检查链路延迟 |

## 总结

本课程完成了 M3 的最小状态估计闭环：轮速描述底盘平移，IMU 描述快速旋转，EKF 利用不确定性生成连续的 `odom → base_link` 变换。在此基础上，`navsat_transform_node` 和全局 EKF 可以融合 GNSS，同时提供局部连续性和全局精度。

## 参考资料

- [robot_localization 文档](https://docs.ros.org/en/rolling/p/robot_localization/)
- [navsat_transform_node 参数](https://docs.ros.org/en/lunar/api/robot_localization/html/navsat_transform_node.html)
- [ROS REP-105：移动平台坐标系](https://www.ros.org/reps/rep-0105.html)
- [ROS 2 Humble：里程计消息](https://docs.ros.org/en/humble/p/nav_msgs/msg/Odometry.html)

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
