---
title: "面向移动机器人的 Jetson LiDAR 与多传感器融合"
description: "移动机器人全栈课程：M03 感知层：激光雷达与多传感器融合"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_lidar_and_multi_sensor_fusion_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M03 感知层：激光雷达与多传感器融合

本模块面向运行 Ubuntu 22.04 和 ROS 2 Humble 的 reComputer Robotics J501，通过四节课程打通从传感器数据采集到机器人状态估计的基本闭环。

## 章节

1. [3.1 激光雷达集成与点云预处理](/jetson_mobile_robot_lidar_integration_point_cloud_preprocessing)
2. [3.2 IMU、GPS 和 CAN-FD 传感器集成](/jetson_mobile_robot_imu_gnss_can_fd_integration)
3. [3.3 多传感器时间同步与空间对齐](/jetson_mobile_robot_multi_sensor_time_synchronization_spatial)
4. [3.4 传感器融合：EKF 与状态估计简介](/jetson_mobile_robot_ekf_state_estimation)

## 学习成果

完成本模块后，你应该能够：

- 识别并验证 ROS 2 中的 `LaserScan`、`PointCloud2`、`Imu`、`NavSatFix` 和 `Odometry` 数据；
- 对点云进行裁剪、降采样、离群点去除和变换；
- 连接 IMU、GNSS/GPS 和 CAN-FD 传感器，并判断数据质量是否满足融合要求；
- 建立统一的时间基准和 TF 树，并识别时间戳和外参误差；
- 为二维移动机器人配置 `robot_localization` 的 EKF，融合轮式里程计和 IMU 数据；
- 理解 GNSS 参与全局定位时 `map`、`odom` 和 `base_link` 坐标系的作用。

> 本模块首先构建稳定且便于诊断的传感器数据处理流程。激光雷达/视觉 SLAM 和建图算法将在 M5 中介绍。

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您使用我们的产品时获得尽可能流畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
